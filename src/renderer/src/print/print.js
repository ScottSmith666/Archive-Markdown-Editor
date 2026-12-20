/*
 * 导出PDF专用打印页的脚本（只服务 src/renderer/ame-print.html）。
 *
 * 职责边界很窄：主进程用 webContents.executeJavaScript 单向注入
 * “正文HTML + 主题CSS + 文档标题”，本文件负责把它排好版，
 * 全部就绪后置位 window.__AME_PRINT_READY__，由主进程轮询到之后调用 printToPDF()。
 *
 * 这里没有Vue、没有pinia、没有任何IPC，也不读用户数据。
 * 注入进来的正文在渲染进程已经过 DOMPurify 净化（见 App.vue 的 exportTo），
 * 本文件直接 innerHTML 的前提就是那句话。
 */

// Prism 的配色主题只是样式，没有求值顺序问题，正常从npm包引；
// 必须排在 print.css 之前，让打印页自己的覆盖规则在后面。
import "prismjs/themes/prism.css";
import "./print.css";

import mermaid from "mermaid";

// Prism 的 js 由 ame-print.html 用有序的经典 <script> 直接挂到全局（原因见
// src/renderer/libs/Prism/README.md），这里只是取用；没挂上就跳过高亮而不是整体失败。
const Prism = window.Prism;

const root = document.getElementById("viewer-content");
// 正文真正的容器。它是 #viewer-content 里唯一的一层，「渲染区字体放大倍数」只加在它身上，
// 所以 root 自己不缩放：鸿蒙链路的页脚 top 与翻页 transform 都写在 root 这一层的坐标系里
const printBody = document.getElementById("ame-print-body");
const themeStyleTag = document.getElementById("ame-print-user-theme");

// 正文分片到达的缓冲区。主进程是串行 await 注入的，顺序有保证，这里只负责拼接。
let bodyHtml = "";
let started = false;

// 单个图片的等待上限。图片挂了（协议被扩展名白名单拒绝、文件被删）不能让整份PDF卡死。
const PER_IMAGE_TIMEOUT_MS = 8000;
// MathJax 主构建是 async 加载的，等它出现的上限
const MATHJAX_APPEAR_TIMEOUT_MS = 20000;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const setTheme = (cssText) => {
    themeStyleTag.textContent = String(cssText);
    // 挪到 head 末尾再生效：vite 会把打包出来的基础样式注到 head 尾部，
    // 用户主题必须排在它们后面才盖得住（app 内预览的 #viewer-theme-style 同理）
    document.head.appendChild(themeStyleTag);
    return true;
};

const setTitle = (titleText) => {
    // 页脚模板里的 <span class="title"> 取的就是 document.title
    document.title = String(titleText);
    return true;
};

// 渲染区字体放大倍数（用户设置项 viewer_font_scale）。主进程在 START 之前注入，
// 排版和分页因此都在“已经放大”的坐标系里量，纸面上的字号、每页装的内容与屏幕上一致。
// 落地方式是 print.css 里 #ame-print-body{zoom:var(--ame-print-font-scale)}，这里只写变量
let fontScale = 1;

const setScale = (scale) => {
    if (started) {
        throw new Error("scale arrived after start");
    }
    const parsed = Number(scale);
    fontScale = Number.isFinite(parsed) ? Math.min(Math.max(parsed, 1), 3) : 1;
    document.documentElement.style.setProperty("--ame-print-font-scale", String(fontScale));
    return true;
};

// 页边距（英寸由主进程换算成CSS px 之后交过来，理由见 src/main/print/index.js 的
// pagePaddingCssOf）。打印页的 body 拿它当内垫，边距于是是“画”出来的而不是 Chromium 留白，
// 主题底色才能连边距带铺满整张纸。默认 0：鸿蒙位图链路刻意不注入这个，那边页边距由
// PDF 拼版画，这里再垫一层就成了双倍边距
const setPagePadding = (pixels) => {
    if (started) {
        throw new Error("page padding arrived after start");
    }
    const parsed = Number(pixels);
    const safe = Number.isFinite(parsed) ? Math.min(Math.max(parsed, 0), 1024) : 0;
    document.documentElement.style.setProperty("--ame-print-page-padding", `${safe}px`);
    return true;
};

const appendBody = (chunk) => {
    if (started) {
        throw new Error("print body arrived after start");
    }
    bodyHtml += String(chunk);
    return true;
};

const waitForImages = async () => {
    const images = Array.from(root.querySelectorAll("img"));
    await Promise.all(images.map(async (image) => {
        if (image.complete) {
            return;
        }
        await Promise.race([
            new Promise((resolve) => {
                image.addEventListener("load", resolve, {once: true});
                image.addEventListener("error", resolve, {once: true});
            }),
            sleep(PER_IMAGE_TIMEOUT_MS),
        ]);
    }));
};

const waitForMathJax = async () => {
    const deadline = Date.now() + MATHJAX_APPEAR_TIMEOUT_MS;
    while (!(window.MathJax && window.MathJax.startup && window.MathJax.startup.promise)) {
        if (Date.now() > deadline) {
            return null;
        }
        await sleep(80);
    }
    return window.MathJax;
};

const render = async () => {
    // 注入进来的正文已在渲染进程净化过
    printBody.innerHTML = bodyHtml;

    if (Prism) {
        Prism.highlightAllUnder(root);
    }

    const diagrams = root.querySelectorAll(".mermaid");
    if (diagrams.length !== 0) {
        // 必须 startOnLoad:false + 手动 run()。用 startOnLoad 的话 mermaid 会在
        // 正文注入之前就去扫空文档，扫不到任何东西。
        mermaid.initialize({startOnLoad: false});
        await mermaid.run({nodes: diagrams});
    }

    const mathJax = await waitForMathJax();
    if (mathJax) {
        await mathJax.startup.promise;
        await mathJax.typesetPromise([root]);
    }

    await waitForImages();
    // MathJax 的 CHTML 字体和主题字体都是 @font-face，等它们就位再印，
    // 否则 printToPDF 可能赶上字体未加载，PDF 里公式变成豆腐块
    await document.fonts.ready;
};

const start = async () => {
    if (started) {
        return true;
    }
    started = true;
    try {
        await render();
        if (harmonyPlan) {
            // 鸿蒙位图链路：分页位置与每页页脚必须在“正文排完的那一帧”里一起画好，
            // 事后再往DOM里加东西，隐藏抓图窗口不会把它送进抓图（见本节开头那条硬约束）
            window.__AME_PRINT_PAGINATION__ = harmonyPaginate(
                harmonyPlan.pageContentHeightPx, harmonyPlan.footerSpec
            );
        }
    } catch (e) {
        // 排版失败也要置位 READY，让主进程能立刻拿到 __AME_PRINT_ERROR__ 报错，
        // 而不是干等到超时
        window.__AME_PRINT_ERROR__ = String((e && e.message) || e);
    }
    window.__AME_PRINT_READY__ = true;
    return true;
};

// ===== 鸿蒙位图分页（只服务 src/main/print/harmony_pdf.js）=====
// OpenHarmony 的 Electron 移植版没有 printToPDF 后端，那边改成“这里算分页位置、
// 主进程逐页抓图再拼PDF”。排版仍然是上面那一套，所以整段只加不改：
// printToPDF 链路从不调用这两个函数，一个字节都不受影响。
//
// 一条从实测里挖出来的硬约束：隐藏抓图窗口里 capturePage() 交回来的不是“此刻的画面”，
// 而是上一次抓图请求之后第一次绘制时留下的快照 —— 第一次请求拿到的因此是很早以前的旧帧
// （实测：第1页要么缺页脚要么整页空白，第2页往后都对；主进程那边靠一次“丢一张”催机解决，
// 见 harmony_pdf.js 的 warmUpCapture。CDP 的 Page.captureScreenshot 在这种窗口上直接挂死）。
// 所以这里把每一页的页脚在 START 收尾时一次全部画好，之后逐页只改 transform：
// 要被印进去的东西早就在画面里，不依赖任何一次抓图的时机。

// 每页在文档坐标系里的 y 起点（CSS px）。null 表示还没算过分页
let harmonyPageTops = null;
// 一次性画好的页脚与遮罩元素，下标即页号；抓哪一页才掀开哪一条
let harmonyFooterEls = [];
let harmonyMaskEls = [];
// 上一次显示的是第几页。-1 表示还没显示过，此时两组元素都按 CSS 初始的 hidden 待着
let harmonyShownPage = -1;
// 主进程在 START 之前塞进来的排版计划：{pageContentHeightPx, footerSpec}
let harmonyPlan = null;

const setHarmonyPlan = (plan) => {
    if (started) {
        throw new Error("page plan arrived after start");
    }
    harmonyPlan = plan && typeof plan === "object" ? plan : null;
    return true;
};

// 页脚离视口底的留白与行高，与 print.css 里 .ame-harmony-footer 同口径
const HARMONY_FOOTER_BOTTOM_PX = 6;
const HARMONY_FOOTER_HEIGHT_PX = 16;

// 页脚不是 Chromium 的 displayHeaderFooter，而是我们自己画的一条，信息量对齐
// printToPDF 的 footerTemplate：日期 标题 当前页/总页数。
// 一次给每一页各摆一条，位置在“这一页视口的底部”，之后靠 transform 走位。
// 必须挂进 #viewer-content 而不是 body：实测挂在 body 上的元素（不论 absolute 还是
// fixed）在隐藏窗口的抓图里根本不出现，而 #viewer-content 里的正文连深处的页都抓得出来，
// 只有跟着正文待在同一层里才可能被印进去
const harmonyAppendFooters = (tops, footerSpec, contentTop) => {
    const spec = footerSpec && typeof footerSpec === "object" ? footerSpec : null;
    if (!spec) {
        return 0;
    }
    const dateText = String(spec.dateText || "");
    const titleText = String(spec.title || "");
    const viewportHeight = window.innerHeight;
    const fragment = document.createDocumentFragment();
    tops.forEach((top, index) => {
        const line = document.createElement("div");
        line.className = "ame-harmony-footer";
        // absolute 而不是 fixed：fixed 元素在隐藏窗口的抓图里根本不出现（实测）。
        // top 按 #viewer-content 自己的坐标系算（print.css 里给它上了 position:relative）
        line.style.top = `${top - contentTop + viewportHeight
            - HARMONY_FOOTER_HEIGHT_PX - HARMONY_FOOTER_BOTTOM_PX}px`;
        line.textContent = `${dateText}    ${titleText}    ${index + 1} / ${tops.length}`;
        harmonyFooterEls.push(line);
        fragment.appendChild(line);
    });
    root.appendChild(fragment);
    return tops.length;
};

// 纸面底色：用户主题可以把背景换成深色，遮罩得跟它同色才盖得住，取不到兜白
const harmonyPageBackground = () => {
    const opaqueOf = (element) => {
        const color = window.getComputedStyle(element).backgroundColor;
        if (!color || color === "transparent" || color === "rgba(0, 0, 0, 0)") {
            return "";
        }
        return color;
    };
    return opaqueOf(document.body) || opaqueOf(document.documentElement) || "#ffffff";
};

// 每一页正文结束之后一直到“本页视口底部”的那一段，画面里其实是下一页的开头：
// capturePage() 交回来的是整个视口（innerHeight 高），而每页只预算了 usable 高的正文，
// 块边界提前换页时多出的那一截更长。抓图给不了裁剪矩形，所以在排版时给每页铺一条
// 与页面同底的不透明遮罩，逐页抓图时只掀开本页那一条 —— 本页最后一行不少，
// 下一页第一行也不重复。挂进 root、分页时就摆好，理由与页脚那两条实测结论一样
const harmonyAppendMasks = (tops, bottoms, contentTop) => {
    const viewportHeight = window.innerHeight;
    const background = harmonyPageBackground();
    const fragment = document.createDocumentFragment();
    harmonyMaskEls = tops.map((top, index) => {
        const mask = document.createElement("div");
        mask.className = "ame-harmony-mask";
        // top 与页脚同一口径：换算成 #viewer-content 自己的坐标系
        mask.style.top = `${bottoms[index] - contentTop}px`;
        mask.style.height = `${Math.max(top + viewportHeight - bottoms[index], 0)}px`;
        mask.style.backgroundColor = background;
        fragment.appendChild(mask);
        return mask;
    });
    root.appendChild(fragment);
    return harmonyMaskEls.length;
};

const harmonyPaginate = (pageContentHeightPx, footerSpec) => {
    const usable = Math.max(Number(pageContentHeightPx) || 0, 200);
    // 抓图时不许出现滚动条，样式开关见 print.css 的 ame-harmony-mode
    document.documentElement.classList.add("ame-harmony-mode");

    const rootRect = root.getBoundingClientRect();
    const contentTop = rootRect.top + window.scrollY;
    const contentBottom = rootRect.bottom + window.scrollY;
    const tops = [];
    const bottoms = [];
    // 按 #ame-print-body 的顶层块来装页：#viewer-content 自己只剩这一层包装，
    // 而且它不缩放，rootRect 与 block rect 都在同一套“视觉px”里，页脚和翻页位移不用再乘倍数
    const blocks = Array.from(printBody.children)
        .map((block) => {
            const rect = block.getBoundingClientRect();
            return {top: rect.top + window.scrollY, bottom: rect.bottom + window.scrollY};
        })
        .filter((block) => block.bottom > block.top);

    // 贪心装页：按 #viewer-content 的顶层块依次装，某个块会把当前页撑爆就在它之前换页，
    // 块自己就比一页高（超长代码块、长表格、长图）只能沿页高硬切 —— 位图模式下没有第二个选择
    // bottoms 与 tops 同步 push，记的是“这一页的正文到哪儿就真的没了”，遮罩按它铺
    let pageTop = contentTop;
    let pageBottom = contentTop;
    for (const block of blocks) {
        if (block.bottom - pageTop > usable && pageBottom > pageTop) {
            tops.push(pageTop);
            // 在块边界提前收工：正文到 pageBottom 就没了，但也不许越过预算线
            bottoms.push(Math.min(pageBottom, pageTop + usable));
            pageTop = block.top > pageTop ? block.top : pageBottom;
            if (pageTop <= tops[tops.length - 1]) {
                // 块与上一页起点重合（负 margin 之类），至少往前挪 1px，保证不会原地打转
                pageTop = tops[tops.length - 1] + 1;
            }
            pageBottom = pageTop;
        }
        while (block.bottom - pageTop > usable) {
            tops.push(pageTop);
            // 超长块沿页高硬切：这一页是满的，正文一直铺到预算线
            bottoms.push(pageTop + usable);
            pageTop += usable;
            pageBottom = pageTop;
        }
        pageBottom = Math.max(pageBottom, block.bottom);
    }
    tops.push(pageTop);
    bottoms.push(Math.min(pageBottom, pageTop + usable));

    harmonyPageTops = tops;
    // 页脚和遮罩都要在第一次抓图之前进画面，见本节开头那条硬约束
    const footers = harmonyAppendFooters(tops, footerSpec, contentTop);
    const masks = harmonyAppendMasks(tops, bottoms, contentTop);
    return {
        count: tops.length,
        usableHeightPx: usable,
        footers,
        masks,
        contentTop,
        contentBottom,
    };
};

// 只翻“上一页”和“本页”的页脚与遮罩：两组元素都是分页时一次全画好的，
// 同时可见就会串进邻页的画面（页脚顶边离视口底 22px，相邻两页的位移差小于页高就会被一起抓走）
const harmonyRevealPage = (index) => {
    if (index === harmonyShownPage) {
        return;
    }
    [harmonyShownPage, index].forEach((page) => {
        if (page < 0) {
            return;
        }
        const visibility = page === index ? "visible" : "hidden";
        if (harmonyFooterEls[page]) {
            harmonyFooterEls[page].style.visibility = visibility;
        }
        if (harmonyMaskEls[page]) {
            harmonyMaskEls[page].style.visibility = visibility;
        }
    });
    harmonyShownPage = index;
};

const harmonyShowPage = (pageIndex) => {
    if (harmonyPageTops === null) {
        throw new Error("必须先调用 window.__AME_PRINT_SET_PAGE_PLAN__ 并等排版完成才能取页");
    }
    const index = Math.min(Math.max(Number(pageIndex) || 0, 0), harmonyPageTops.length - 1);
    // 用位移而不是 scrollTo：抓图窗口自己不滚动，滚动条与 scroll anchoring 都进不了画面
    root.style.transform = `translate3d(0, ${-harmonyPageTops[index]}px, 0)`;
    // 位移只管把这一页抬进视口，抬进来之后还得靠遮罩和页脚把“顺带进来的下一页开头”盖掉
    harmonyRevealPage(index);
    return {index, total: harmonyPageTops.length};
};

window.__AME_PRINT_SET_THEME__ = setTheme;
window.__AME_PRINT_SET_TITLE__ = setTitle;
// 渲染区字体放大倍数：两条导出链路都在 START 之前注入
window.__AME_PRINT_SET_SCALE__ = setScale;
// 页边距内垫：只有 printToPDF 那条链路注入（鸿蒙位图链路的边距由PDF拼版画）
window.__AME_PRINT_SET_PAGE_PADDING__ = setPagePadding;
window.__AME_PRINT_APPEND_BODY__ = appendBody;
window.__AME_PRINT_START__ = start;
// 鸿蒙位图链路专用：先给排版计划，再 START；分页结果在 __AME_PRINT_PAGINATION__ 里
window.__AME_PRINT_SET_PAGE_PLAN__ = setHarmonyPlan;
window.__AME_PRINT_SHOW_PAGE__ = harmonyShowPage;
// 主进程在 did-finish-load 之后先确认这个标志，再开始注入，
// 避免抢在本模块（type=module，天然defer）执行之前调用还不存在的函数
window.__AME_PRINT_PAGE_LOADED__ = true;
