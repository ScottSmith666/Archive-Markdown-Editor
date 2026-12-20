/*
 * ===== HarmonyOS 导出PDF（与 src/main/print/index.js 完全独立的另一套方法）=====
 *
 * 为什么单独一套：OpenHarmony 的 Electron 移植版没有 webContents.printToPDF() 的后端，
 * index.js 那条链路在鸿蒙上第一步就印不出东西。这里改成“排版照旧、出图方式换掉”：
 * 仍旧开隐藏窗口加载包内打印页 ame-print.html，仍旧由主进程单向注入“正文HTML + 主题CSS”，
 * 但分页改由打印页自己算（print.js 里的 __AME_PRINT_SET_PAGE_PLAN__ / __AME_PRINT_PAGINATION__），
 * 主进程逐页 webContents.capturePage() 拿整页位图，最后交给
 * src/main/print/harmony_pdf_writer.js 拼成PDF。
 *
 * 隐藏抓图窗口的两条实测脾气，整个设计都是绕着它们转的：
 * 1) capturePage() 交回来的不是“此刻的画面”，而是上一次抓图请求之后第一次绘制时留下的
 *    快照：第一次请求拿到的因此是很早以前的旧帧（实测第1页要么缺页脚要么整页空白）。
 *    所以正式逐页抓之前先丢一张催机（warmUpCapture）；并且要印进画面的东西
 *    （含每一页的页脚）全部在 START 收尾那一帧里就位，之后逐页只改 #viewer-content 的
 *    transform，不依赖任何一次抓图的时机。CDP 的 Page.captureScreenshot 在这种窗口上挂死。
 * 2) 挂在 body 上的元素（absolute、fixed 都试了）在隐藏窗口的抓图里根本不出现，
 *    只有 #viewer-content 里的东西每页都抓得出来 —— 页脚因此挂进 #viewer-content。
 *
 * 与 index.js 的关系：两条链路只共用同一个打印页与同一份注入协议，主进程代码互不引用、
 * 各自持有一套纸张/页边距常量与校验逻辑。改这里不会波及另一条链路，反之也一样。
 * 由谁被调用在渲染进程按 harmonyOSPermsStore.isHarmonyOS 分流（见 App.vue 的 exportPdfDocument）。
 *
 * 位图链路的固有限制（UI 上要讲清楚，见 dialog.exportPdfForm.harmonyTip）：
 * PDF里文字不可选、不可搜索，体积比矢量PDF大；页边距是“排版留白”而不是Chromium的margins；
 * printBackground 与 outline 两个选项没有对应能力，界面上直接不给（不是给了不生效）。
 *
 * 安全边界与 index.js 同一套口径：打印页不注入preload、不持任何IPC、拒绝新开窗口与导航；
 * 正文在渲染进程已经过 DOMPurify 净化（App.vue 的 exportPdfDocument）；
 * 页脚只有日期与标题两个字符串过界，页码由打印页自己编号；页码范围只认“1-5, 8, 11-13”这种形状；
 * 同一时刻只允许一个任务。
 */

import {BrowserWindow, ipcMain, screen} from "electron";
import fs from "fs";
import path from "path";
import {APP_SHELL_PROTOCOL} from "../media-protocol";
import {rootVars} from "../themes/root_vars";
import {buildRasterPdf} from "./harmony_pdf_writer";

const PRINT_PAGE_URL = `${APP_SHELL_PROTOCOL}://bundle/ame-print.html`;

// 注入分片与各类超时，口径与 index.js 保持一致（数字各自持有，不共享常量）
const INJECT_CHUNK_CHARS = 200 * 1024;
const LOAD_TIMEOUT_MS = 30 * 1000;
const RENDER_TIMEOUT_MS = 90 * 1000;
const CAPTURE_TIMEOUT_MS = 30 * 1000;
const POLL_INTERVAL_MS = 120;
// 每页抓图之间留给合成器的时间：translate 位移是即时的，但合成一帧需要时间
const PAINT_SETTLE_MS = 80;
// resize 之后等视口尺寸落定再回读
const VIEW_SETTLE_MS = 150;
// 回读 innerWidth/innerHeight 的容差：分页前文档还可能有滚动条，宽度上会差出一条滚动条
const VIEW_FIT_TOLERANCE_PX = 26;
// 隐藏窗口没有渲染源时改为短暂显形抓图，这里是显形后的等待
const SHOW_SETTLE_MS = 400;
const THEME_CSS_MAX_CHARS = 2 * 1024 * 1024;

// 纸张尺寸（英寸）。与 index.js 各自持有一份，理由见文件头
const PAPER_INCHES = {
    A3: [11.69, 16.54],
    A4: [8.27, 11.69],
    A5: [5.83, 8.27],
    A6: [4.13, 5.83],
    Letter: [8.5, 11],
    Legal: [8.5, 14],
    Tabloid: [11, 17],
    Ledger: [17, 11],
};
const DEFAULT_PAGE_SIZE = "A4";
// 排版用的CSS基准：96CSS px = 1英寸，所以抓回来的位图天然对得上纸张比例
const CSS_PX_PER_INCH = 96;
// PDF内部坐标一律用pt：72pt = 1英寸
const PDF_POINTS_PER_INCH = 72;
const MARGIN_PRESETS = {
    none: 0,
    narrow: 0.4,
    standard: 0.6,
    wide: 1.0,
};
// 开启页脚时从每页正文高度里扣掉的留白，避免正文压住页脚
const FOOTER_RESERVE_CSS_PX = 34;

// 抓图窗口的像素宽度上限：抓图像素 = CSS宽 × zoomFactor × devicePixelRatio，
// 超过这个宽度就降 zoomFactor，宁可少点锐度也不把窗口撑出屏幕
const MAX_CAPTURE_WIDTH_PX = 2600;
const ZOOM_CANDIDATES = [3, 2, 1];
const JPEG_QUALITY = 92;
// 页数上限：抓图与内存都吃这个数，超了直接拒绝，比OOM好
const MAX_PAGES = 300;

const PAGE_RANGES_PATTERN = /^[0-9]+(?:\s*-\s*[0-9]+)?(?:\s*,\s*[0-9]+(?:\s*-\s*[0-9]+)?)*$/;

// 引擎能力缺失时回给渲染进程的前缀，渲染进程按它挑本地化文案（App.vue）
export const HARMONY_PDF_UNSUPPORTED = "AME_HARMONY_PDF_UNSUPPORTED";

let jobRunning = false;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const toBool = (value, fallback) => (value === undefined ? fallback : Boolean(value));

// 与 src/main/print/index.js 同口径的夹取，只用来管字号倍数
const toClampedNumber = (value, min, max, fallback) => {
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) {
        return fallback;
    }
    return Math.min(Math.max(parsed, min), max);
};

const normalizeOptions = (raw) => {
    const input = raw && typeof raw === "object" ? raw : {};
    const pageSize = Object.prototype.hasOwnProperty.call(PAPER_INCHES, input.pageSize)
        ? input.pageSize
        : DEFAULT_PAGE_SIZE;
    const marginKey = Object.prototype.hasOwnProperty.call(MARGIN_PRESETS, input.margins)
        ? input.margins
        : "standard";
    const rawRanges = typeof input.pageRanges === "string" ? input.pageRanges.trim().slice(0, 200) : "";
    return {
        pageSize,
        landscape: toBool(input.landscape, false),
        marginInches: MARGIN_PRESETS[marginKey],
        footer: toBool(input.footer, false),
        pageRanges: PAGE_RANGES_PATTERN.test(rawRanges) ? rawRanges.replace(/\s+/g, "") : "",
        // 渲染区字体放大倍数。位图链路里它不进 printToPDF 的参数，
        // 而是交给打印页给正文容器加 CSS zoom：抓图窗口尺寸和 zoomFactor 都不变（清晰度不变），
        // 只是正文变大、每页装的内容变少、页数变多，观感与 printToPDF 那条链路一致
        viewerFontScale: toClampedNumber(input.viewerFontScale, 1, 3, 1),
    };
    // 刻意不接受 index.js 认的 scale / printBackground / outline：
    // scale 在位图链路里等于改排版宽度（清晰度由 zoomFactor 管），
    // printBackground 抓的就是屏幕上真实画出来的东西，outline 没有矢量大纲可生成
};

// 纸张与可排内容区的尺寸。抓图窗口按“可排内容区”开，页边距于是表现为正文四周的留白，
// 拼PDF时再把整张位图铺满整页 —— 观感与 printToPDF 的 margins 一致
const layoutOf = (options) => {
    const [shortEdge, longEdge] = PAPER_INCHES[options.pageSize];
    const widthInches = options.landscape ? longEdge : shortEdge;
    const heightInches = options.landscape ? shortEdge : longEdge;
    const usableWidthInches = Math.max(widthInches - options.marginInches * 2, 0.5);
    const usableHeightInches = Math.max(heightInches - options.marginInches * 2, 0.5);
    return {
        pageWidthInches: widthInches,
        pageHeightInches: heightInches,
        usableWidthInches,
        usableHeightInches,
        marginInches: options.marginInches,
        // 抓图窗口的排版视口（CSS px），恒等于可印区
        contentWidthCss: Math.round(usableWidthInches * CSS_PX_PER_INCH),
        contentHeightCss: Math.round(usableHeightInches * CSS_PX_PER_INCH),
    };
};

// 位图在页面上的落位 = 可印区。PDF坐标原点在页面左下角，所以左右下上四个边距
// 直接就是落位的 x / y。页边距因此在PDF里是真正的“留白”，和 printToPDF 的 margins 同口径
const imageBoxPointsOf = (layout) => {
    const marginPoints = layout.marginInches * PDF_POINTS_PER_INCH;
    return {
        x: marginPoints,
        y: marginPoints,
        width: layout.usableWidthInches * PDF_POINTS_PER_INCH,
        height: layout.usableHeightInches * PDF_POINTS_PER_INCH,
    };
};

/*
 * 取打印页 body 真正画出来的底色，用来填PDF页边距那一条。
 *
 * 抓回来的位图本身就是“纸张减去页边距”的可印区，底色已经是主题的 --viewer-pane-bg，
 * 但位图外面那一圈边距带是PDF自己的白纸——暗色主题就成了「深底正文飘在白边上」。
 * 这里不解析主题CSS，直接问渲染结果：主题没写底色时算出来就是白的，返回 null 不画矩形，
 * 浅色主题的PDF于是和以前逐字节一致。只认 rgb()/rgba() 与 #rrggbb 两种形状。
 */
const readPageBackgroundColor = async (contents) => {
    const raw = await contents.executeJavaScript(
        "(function () { try { return String(getComputedStyle(document.body).backgroundColor); }"
        + " catch (e) { return \"\"; } })()"
    );
    const text = String(raw).trim();
    let channels = null;
    const rgb = text.match(/^rgba?\(([^)]+)\)$/i);
    if (rgb) {
        const parts = rgb[1].split(",").map((part) => Number(part.trim()));
        const alpha = parts.length >= 4 ? parts[3] : 1;
        if (parts.length >= 3 && parts.slice(0, 3).every(Number.isFinite)
            && Number.isFinite(alpha) && alpha > 0) {
            // rgba 的底色要按压在白纸上算，全透明的边距带本来就该是白的
            channels = parts.slice(0, 3).map((value) => value * alpha + 255 * (1 - alpha));
        }
    }
    const hex = text.match(/^#([0-9a-fA-F]{6})$/);
    if (hex) {
        channels = [0, 2, 4].map((offset) => parseInt(hex[1].slice(offset, offset + 2), 16));
    }
    if (channels === null) {
        return null;
    }
    return channels.every((value) => value >= 250) ? null : channels.map((value) => value / 255);
};

// 像素预算内的抓图倍率候选（从大到小）。极端情况下（超大纸张 + 超高DPR）
// 三个候选都超预算，那就退回最低倍率，靠下面的实测回读决定是否真能用
const zoomCandidates = (contentWidthCss, devicePixelRatio) => {
    const dpr = Number.isFinite(devicePixelRatio) && devicePixelRatio > 0 ? devicePixelRatio : 1;
    const affordable = ZOOM_CANDIDATES.filter(
        (zoom) => contentWidthCss * zoom * dpr <= MAX_CAPTURE_WIDTH_PX
    );
    return affordable.length !== 0 ? affordable : [ZOOM_CANDIDATES[ZOOM_CANDIDATES.length - 1]];
};

// setZoomFactor 在移植版上可能没有；缺了就当倍率恒为1，靠 fitViewSize 的回读自然收敛
const setZoomFactorSafely = async (contents, zoom) => {
    try {
        await contents.setZoomFactor(zoom);
        return true;
    } catch (e) {
        console.warn(`setZoomFactor(${zoom}) failed`, e);
        return false;
    }
};

// Chromium 的页面缩放是“按站点记”的，而 session 级 HostZoomMap 会把它交给同 host 的
// 新 WebContents —— 打印页和应用窗口同属 ame-app://bundle，上一个任务留在 3 倍，
// 新开的抓图窗口一出生 devicePixelRatio 就是 3（实测踩过），倍率候选会被算成只剩 1。
// 所以量 DPR 之前、以及任务收尾之前，都必须把倍率归回 1，绝不让它外溢给应用窗口。
const measureDevicePixelRatio = async (contents) => {
    await setZoomFactorSafely(contents, 1);
    await sleep(VIEW_SETTLE_MS);
    const dpr = Number(await contents.executeJavaScript("window.devicePixelRatio || 1"));
    return Number.isFinite(dpr) && dpr > 0 ? dpr : 1;
};

// 抓图窗口必须满足“内容区 = 可印区 × 倍率”：这样排版视口的CSS宽高等于可印区的CSS尺寸，
// MathJax断行与mermaid出图量出来的就是纸张可印宽度，抓回来的像素正好是它的倍率倍。
// 倍率必须实测回读来定：窗口一旦被屏幕尺寸夹掉（A4竖版2倍就有2000多CSS px高），
// 抓回来的图和可印区比例就对不上，拼出来的整本PDF会压扁 —— 宁可降倍率也不能压扁。
// setZoomFactor 在移植版上可能没有或不生效，那时内层尺寸对不上会自动降到 1 倍。
const fitViewSize = async (printWindow, contents, layout) => {
    const devicePixelRatio = await measureDevicePixelRatio(contents);
    const candidates = zoomCandidates(layout.contentWidthCss, devicePixelRatio);
    let lastView = null;
    for (const zoom of candidates) {
        await setZoomFactorSafely(contents, zoom);
        const wantedWidth = Math.round(layout.contentWidthCss * zoom);
        const wantedHeight = Math.round(layout.contentHeightCss * zoom);
        printWindow.setContentSize(wantedWidth, wantedHeight);
        await sleep(VIEW_SETTLE_MS);
        lastView = await contents.executeJavaScript("({w: window.innerWidth, h: window.innerHeight})");
        const fitted = Boolean(lastView)
            && Math.abs(lastView.w - layout.contentWidthCss) <= VIEW_FIT_TOLERANCE_PX
            && Math.abs(lastView.h - layout.contentHeightCss) <= VIEW_FIT_TOLERANCE_PX;
        // 鸿蒙上没有 devtools，这几行是排查“为什么清晰度掉到1倍”“窗口被屏幕夹掉”的唯一线索
        const bounds = printWindow.getContentBounds();
        console.log(
            `[AME harmony-pdf] viewport probe zoom=${zoom}`
            + ` wantContent=${wantedWidth}x${wantedHeight}`
            + ` bounds=${bounds.width}x${bounds.height}`
            + ` inner=${lastView ? `${Math.round(lastView.w)}x${Math.round(lastView.h)}` : "null"}`
            + ` wantCss=${layout.contentWidthCss}x${layout.contentHeightCss}`
            + ` dpr=${devicePixelRatio} display=${JSON.stringify(screen.getPrimaryDisplay().workAreaSize)}`
            + ` ok=${fitted}`
        );
        if (fitted) {
            return zoom;
        }
    }
    throw new Error(
        `抓图窗口连${candidates[candidates.length - 1]}倍率都放不下`
        + `（需要约${layout.contentWidthCss}x${layout.contentHeightCss}CSS px，实测`
        + `${lastView ? `${lastView.w}x${lastView.h}` : "未知"}），请换更小的纸张或页边距`
        + "/the capture window does not fit the printable area"
    );
};

// 页脚的原料。页码编号由打印页负责（它在第一次抓图之前就要把每页的页脚摆好，
// 见 print.js 鸿蒙那节），所以这里只给日期和标题，不给页码
const footerSpecOf = (options, title) => {
    if (!options.footer) {
        return null;
    }
    return {dateText: new Date().toLocaleDateString(), title};
};

// 页码范围 → 要抓的页序号（0起）。位图链路里没印上的页干脆连抓都不抓，省时间也省内存
const resolvePageNumbers = (pageRanges, totalPages) => {
    const all = Array.from({length: totalPages}, (unused, index) => index);
    if (!pageRanges) {
        return all;
    }
    const wanted = new Set();
    for (const piece of pageRanges.split(",")) {
        const [fromText, toText] = piece.split("-");
        const from = Number(fromText);
        const to = toText === undefined ? from : Number(toText);
        if (!Number.isInteger(from) || !Number.isInteger(to) || from <= 0 || to < from) {
            continue;
        }
        for (let page = Math.max(from, 1); page <= Math.min(to, totalPages); page++) {
            wanted.add(page - 1);
        }
    }
    const picked = all.filter((index) => wanted.has(index));
    return picked.length !== 0 ? picked : all;
};

const withTimeout = (promise, ms, message) => {
    let timer = null;
    const guard = new Promise((resolve, reject) => {
        timer = setTimeout(() => reject(new Error(message)), ms);
    });
    return Promise.race([promise, guard]).finally(() => clearTimeout(timer));
};

const waitForPrintPage = async (contents) => {
    const deadline = Date.now() + LOAD_TIMEOUT_MS;
    while (Date.now() < deadline) {
        const loaded = await contents.executeJavaScript("window.__AME_PRINT_PAGE_LOADED__ === true");
        if (loaded) {
            return;
        }
        await sleep(POLL_INTERVAL_MS);
    }
    throw new Error("打印页加载超时/print page load timeout");
};

const injectBody = async (contents, htmlContent) => {
    for (let offset = 0; offset < htmlContent.length; offset += INJECT_CHUNK_CHARS) {
        await contents.executeJavaScript(
            `window.__AME_PRINT_APPEND_BODY__(${JSON.stringify(htmlContent.slice(offset, offset + INJECT_CHUNK_CHARS))})`
        );
    }
};

const waitForRendered = async (contents) => {
    // 故意不 await START() 本身：让 executeJavaScript 等它就等于放弃了下面的超时控制
    await contents.executeJavaScript("window.__AME_PRINT_START__(); true;");
    const deadline = Date.now() + RENDER_TIMEOUT_MS;
    let state = null;
    while (Date.now() < deadline) {
        state = await contents.executeJavaScript(
            "({ready: window.__AME_PRINT_READY__ === true, error: window.__AME_PRINT_ERROR__ || null})"
        );
        if (state && state.ready) {
            break;
        }
        await sleep(POLL_INTERVAL_MS);
    }
    if (!state || !state.ready) {
        throw new Error("正文排版超时/content rendering timeout");
    }
    if (state.error) {
        throw new Error(`正文排版失败/content rendering failed: ${state.error}`);
    }
};

const imageIsEmpty = (image) => (typeof image.isEmpty === "function" ? image.isEmpty() : false);

const imageToPageBitmap = (image) => {
    if (typeof image.toJPEG !== "function" || typeof image.getSize !== "function") {
        throw new Error(
            `${HARMONY_PDF_UNSUPPORTED}: 当前系统的 Electron 不支持整页抓图(NativeImage.toJPEG/getSize 缺失)`
        );
    }
    const size = image.getSize();
    return {
        encoding: "JPEG",
        buffer: image.toJPEG(JPEG_QUALITY),
        width: size.width,
        height: size.height,
    };
};

// 每页只改打印页里 #viewer-content 的 transform，不再改任何绘制属性：
// 隐藏抓图窗口首帧之后不再发重绘，改了也不会进抓图（实测），页脚因此在分页时就摆好
const showPage = async (contents, pageIndex) => {
    await contents.executeJavaScript(`window.__AME_PRINT_SHOW_PAGE__(${pageIndex})`);
};

const captureOnePage = async (printWindow, contents, pageIndex) => {
    await showPage(contents, pageIndex);
    await sleep(PAINT_SETTLE_MS);
    const image = await withTimeout(
        printWindow.webContents.capturePage(),
        CAPTURE_TIMEOUT_MS,
        "抓图超时/capturePage timeout"
    );
    return image;
};

// 隐藏窗口的第一次 capturePage() 交回来的是很早以前的旧快照，不是当前画面
// （实测：第一次抓到的要么是页脚还没进DOM时的正文，要么干脆整页空白）。
// 所以正式逐页抓之前先丢一张，把出图管线催起来，之后每一张才是当前画面
const warmUpCapture = async (printWindow, contents) => {
    await showPage(contents, 0);
    await withTimeout(
        printWindow.webContents.capturePage(),
        CAPTURE_TIMEOUT_MS,
        "首次抓图超时/warm-up capturePage timeout"
    );
    await sleep(PAINT_SETTLE_MS);
};

const capturePages = async (printWindow, contents, wantedPages) => {
    const bitmaps = [];
    let paintingWindowShown = false;
    await warmUpCapture(printWindow, contents);
    for (const pageIndex of wantedPages) {
        let image = await captureOnePage(printWindow, contents, pageIndex);
        // 隐藏窗口在部分移植版上根本没有渲染源，抓回来的是空图。
        // 第一页先探一次：空就把窗口短暂显形再抓，之后整批都按显形的方式跑，避免逐页反复试探
        if (!paintingWindowShown && imageIsEmpty(image)) {
            console.warn("capturePage returned an empty image on hidden window, retrying with a visible window");
            printWindow.show();
            await sleep(SHOW_SETTLE_MS);
            paintingWindowShown = true;
            image = await captureOnePage(printWindow, contents, pageIndex);
        }
        if (imageIsEmpty(image)) {
            throw new Error(`${HARMONY_PDF_UNSUPPORTED}: 抓回来的是空图，当前系统无法逐页截图`);
        }
        bitmaps.push(imageToPageBitmap(image));
    }
    return bitmaps;
};

const writePdf = async (pdfBuffer, targetPath) => {
    // 刻意不做 temp + rename：鸿蒙沙箱里跨步的原子替换没有把握，
    // 与 src/main/ipc/modules/common.js 的 copyOnHarmony 用同一手法 —— 直接流式写目标文件
    const directory = path.dirname(targetPath);
    await fs.promises.mkdir(directory, {recursive: true});
    await new Promise((resolve, reject) => {
        const stream = fs.createWriteStream(targetPath);
        stream.on("error", reject);
        stream.on("finish", resolve);
        stream.end(pdfBuffer);
    });
};

const runHarmonyExport = async (htmlContent, rawOptions, exportPdfFullPath, themeCss) => {
    if (jobRunning) {
        throw new Error("已有PDF任务在运行/a PDF job is already running");
    }
    if (typeof htmlContent !== "string" || htmlContent.length === 0) {
        throw new Error("正文为空/empty content");
    }
    if (typeof exportPdfFullPath !== "string" || exportPdfFullPath.includes("\u0000")) {
        throw new Error("保存路径非法/illegal save path");
    }
    const targetPath = path.normalize(exportPdfFullPath);
    if (!path.isAbsolute(targetPath) || path.extname(targetPath).toLowerCase() !== ".pdf") {
        throw new Error("保存路径必须是.pdf结尾的绝对路径/save path must be an absolute .pdf path");
    }
    const cssText = typeof themeCss === "string" ? themeCss.slice(0, THEME_CSS_MAX_CHARS) : "";
    const options = normalizeOptions(rawOptions);
    const layout = layoutOf(options);
    const docTitle = path.basename(targetPath, path.extname(targetPath));

    jobRunning = true;
    let printWindow = null;
    try {
        printWindow = new BrowserWindow({
            show: false,
            // 先按 1 倍开，量到 devicePixelRatio 之后再 resize（见 fitViewSize）
            width: layout.contentWidthCss,
            height: layout.contentHeightCss,
            useContentSize: true,
            skipTaskbar: true,
            resizable: false,
            movable: false,
            minimizable: false,
            maximizable: false,
            fullscreenable: false,
            backgroundColor: "#ffffff",
            webPreferences: {
                sandbox: true,
                contextIsolation: true,
                nodeIntegration: false,
                // 隐藏窗口不能被降频，否则排版与抓图都会停摆
                backgroundThrottling: false,
                // 不打开这个，隐藏窗口连渲染源都没有，抓图必然是空
                paintWhenInitiallyHidden: true,
                // 这里刻意不配 preload：打印页不需要IPC，主进程单向注入就够了
            },
        });

        printWindow.webContents.setWindowOpenHandler(() => ({action: "deny"}));
        printWindow.webContents.on("will-navigate", (event) => event.preventDefault());

        const contents = printWindow.webContents;
        await withTimeout(
            printWindow.loadURL(PRINT_PAGE_URL),
            LOAD_TIMEOUT_MS,
            "打印页加载超时/print page load timeout"
        );
        await waitForPrintPage(contents);

        // DPR 决定抓图的实际像素，先量再定倍率，并且必须实测回读（见 fitViewSize）
        const zoomFactor = await fitViewSize(printWindow, contents, layout);

        // 主题与标题先落地，MathJax与字体测量要用到
        await contents.executeJavaScript(
            `window.__AME_PRINT_SET_THEME__(${JSON.stringify(`${rootVars}\n${cssText}`)})`
        );
        await contents.executeJavaScript(
            `window.__AME_PRINT_SET_TITLE__(${JSON.stringify(docTitle)})`
        );
        // 页边距带的底色要在主题落地之后取：抓图带的是主题底色，缺的是位图外面那一圈边距带
        const pageBackgroundColor = await readPageBackgroundColor(contents);

        // 字号倍数要在排版计划之前落地：分页量的是“已经放大”的文档坐标，
        // 顺序反了就会拿放大前的位置去抓放大后的画面
        await contents.executeJavaScript(
            `window.__AME_PRINT_SET_SCALE__(${JSON.stringify(options.viewerFontScale)})`
        );

        // 排版计划要在 START 之前交给打印页：分页位置和每页页脚都得跟正文进同一帧，
        // 隐藏抓图窗口不吃“首帧之后的重绘”（实测，见 print.js 鸿蒙那节的说明）
        const pageContentHeightCss = Math.max(
            layout.contentHeightCss - (options.footer ? FOOTER_RESERVE_CSS_PX : 0),
            200
        );
        await contents.executeJavaScript(
            "window.__AME_PRINT_SET_PAGE_PLAN__(" + JSON.stringify({
                pageContentHeightPx: Math.round(pageContentHeightCss),
                footerSpec: footerSpecOf(options, docTitle),
            }) + ")"
        );

        await injectBody(contents, htmlContent);
        await waitForRendered(contents);

        const pagination = await contents.executeJavaScript(
            "window.__AME_PRINT_PAGINATION__ || null"
        );
        const totalPages = Number(pagination && pagination.count) || 0;
        if (totalPages <= 0) {
            throw new Error("正文排版后没有内容/no content after layout");
        }
        if (totalPages > MAX_PAGES) {
            throw new Error(`正文共${totalPages}页，超过本方法的${MAX_PAGES}页上限，请用页码范围分批导出`);
        }
        const wantedPages = resolvePageNumbers(options.pageRanges, totalPages);

        // 鸿蒙上没有 devtools，抓图耗时是判断“慢在排版还是慢在抓图”的唯一依据
        const captureStartedAt = Date.now();
        const bitmaps = await capturePages(printWindow, contents, wantedPages);
        const captureMs = Date.now() - captureStartedAt;
        console.log(`[AME harmony-pdf] captured ${bitmaps.length}/${totalPages} pages in ${captureMs}ms`
            + ` (${Math.round(captureMs / Math.max(bitmaps.length, 1))}ms per page, zoom=${zoomFactor})`);
        const pdfBuffer = buildRasterPdf({
            pages: bitmaps,
            pageWidthInches: layout.pageWidthInches,
            pageHeightInches: layout.pageHeightInches,
            imageBoxPoints: imageBoxPointsOf(layout),
            // 页边距那一条按主题底色来填（null = 白纸，不画矩形）
            pageBackgroundColor,
            title: docTitle,
        });
        if (!pdfBuffer || pdfBuffer.length < 1024 || pdfBuffer.subarray(0, 5).toString("latin1") !== "%PDF-") {
            throw new Error("拼出来的不是有效的PDF/invalid PDF data");
        }
        await writePdf(pdfBuffer, targetPath);
        return `${targetPath}|pages=${totalPages}|written=${bitmaps.length}|zoom=${zoomFactor}`;
    } finally {
        jobRunning = false;
        if (printWindow && !printWindow.isDestroyed()) {
            // 把站点缩放归位再销毁，免得本次任务的倍率留给下一个窗口（含应用主窗口）
            await setZoomFactorSafely(printWindow.webContents, 1).catch(() => true);
            printWindow.destroy();
        }
    }
};

export const exportPdfHarmonyIpc = () => {
    ipcMain.handle(
        "export-pdf-harmony",
        async (event, htmlContent, pdfOptions, exportPdfFullPath, themeCss) => {
            try {
                const savedPath = await runHarmonyExport(htmlContent, pdfOptions, exportPdfFullPath, themeCss);
                return {"success": true, "message": savedPath};
            } catch (e) {
                console.error(e);
                return {"success": false, "message": String((e && e.message) || e.name)};
            }
        }
    );
};
