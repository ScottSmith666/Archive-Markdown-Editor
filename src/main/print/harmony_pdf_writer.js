/*
 * 鸿蒙PDF拼装器（HarmonyOS 导出PDF专用）。
 *
 * OpenHarmony 的 Electron 移植版没有 webContents.printToPDF() 的后端，
 * 所以 src/main/print/harmony_pdf.js 改成“逐页抓图 → 自己拼一份PDF”。
 * 这里就是最后那一步：把若干张已经编码好的整页位图塞进一个最小可用的PDF。
 *
 * 刻意做到：
 * 1) 纯函数，不碰 electron / fs / 网络，输入输出全是 Buffer 与数字，可在 Node 里直接单测；
 * 2) 不引第三方依赖，产物只用到PDF 1.4 就有的对象：Catalog / Pages / Page /
 *    内容流（可选一条整页底色矩形 + 一条 cm + Do）/ 图像 XObject（/DCTDecode 直接嵌JPEG字节流）；
 * 3) 不做矢量文字、不做outline、不做字体子集 —— 位图模式下这些统统不存在，
 *    想要矢量正文请用另一条链路 src/main/print/index.js（printToPDF）。
 */

// 每英寸的PDF点数（PDF内部坐标一律用pt：A4 = 595.28 x 841.89）
const POINTS_PER_INCH = 72;
const XREF_OFFSET_DIGITS = 10;
const PDF_HEADER = "%PDF-1.4\n%\xE2\xE3\xCF\xD3\n";
const PRODUCER = "Archive Markdown Editor";
// 单页位图的像素上限，超了就直接拒绝：这是抓图侧的责任，这里只做兜底拒绝脏输入
const MAX_IMAGE_EDGE_PX = 20000;
// 页码上限，防止调用方把上千页塞进一份文件
const MAX_PAGES = 2000;

// PDF 里括号字符串只能放可打印 ASCII，并且要转义 \ ( )
const pdfAsciiString = (text) => {
    const cleaned = String(text)
        .replace(/[^\x20-\x7E]/g, "")
        .replace(/\\/g, "\\\\")
        .replace(/\(/g, "\\(")
        .replace(/\)/g, "\\)");
    return `(${cleaned})`;
};

// CJK 标题必须走 UTF-16BE + BOM 的十六进制串，PDF 规范认这个写法。
// Node 的 utf16le 是小端，所以要手工两两交换字节。
const pdfUnicodeString = (text) => {
    const littleEndian = Buffer.from(`\uFEFF${String(text)}`, "utf16le");
    const bigEndian = Buffer.alloc(littleEndian.length);
    for (let i = 0; i < littleEndian.length; i += 2) {
        bigEndian[i] = littleEndian[i + 1];
        bigEndian[i + 1] = littleEndian[i];
    }
    return `<${bigEndian.toString("hex")}>`;
};

// 数值落到PDF坐标精度即可，避免 595.2800000000001 这种噪音写进文件
const pdfNumber = (value) => {
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) {
        return "0";
    }
    return String(Math.round(parsed * 100) / 100);
};

const imageXObject = (pageImage) => {
    const {encoding, buffer, width, height} = pageImage;
    if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
        throw new Error("页面位图为空/empty page image");
    }
    if (!Number.isInteger(width) || !Number.isInteger(height)
        || width <= 0 || height <= 0
        || width > MAX_IMAGE_EDGE_PX || height > MAX_IMAGE_EDGE_PX) {
        throw new Error(`页面位图尺寸非法/invalid page image size: ${width}x${height}`);
    }
    const header = `<< /Type /XObject /Subtype /Image`
        + ` /Width ${width} /Height ${height}`
        + ` /ColorSpace /DeviceRGB /BitsPerComponent 8`
        + ` /Filter ${encoding === "PNG" ? "/FlateDecode" : "/DCTDecode"}`
        + ` /Length ${buffer.length} >>`;
    return {header, buffer};
};

// PDF 的颜色分量只认 0~1 的十进制，三位小数对纯色足够
const pdfColor = (value) => {
    const parsed = Number(value);
    const safe = Number.isFinite(parsed) ? Math.min(Math.max(parsed, 0), 1) : 0;
    return safe.toFixed(3);
};

// 内容流：先把整页填成底色，再把图像 XObject 摆到它在页面上的位置。
// 底色矩形排在前面 = PDF 的绘制顺序里它在最底下，正文与代码块的底色照常盖在上面。
// 缺这一条的话页边距那一带就是纸白：抓回来的位图只覆盖“纸张减去页边距”的可印区，
// 暗色主题的PDF会露出白边（底色由 harmony_pdf.js 从打印页的实际计算值取回来，
// 浅色/没写底色的主题传 null，不画矩形，产物和以前逐字节一致）。
// 图像 XObject 的单位方块是 1x1，所以由 CTM 的四个数完成“平移到可印区左下角 + 拉到可印区宽高”。
// 刻意不是铺满整页：抓回来的位图本身就是“纸张减去页边距”的可印区，
// 铺满整页等于把页边距挤掉、还会因为长宽比不同把内容拉变形。
const pageContentStream = (imageBox, background, widthPoints, heightPoints) => {
    const {x, y, width, height} = imageBox;
    const backgroundFill = (Array.isArray(background) && background.length === 3)
        ? `${pdfColor(background[0])} ${pdfColor(background[1])} ${pdfColor(background[2])} rg`
            + ` 0 0 ${pdfNumber(widthPoints)} ${pdfNumber(heightPoints)} re f\n`
        : "";
    return Buffer.from(
        backgroundFill
        + `q ${pdfNumber(width)} 0 0 ${pdfNumber(height)} ${pdfNumber(x)} ${pdfNumber(y)} cm /Im0 Do Q\n`,
        "latin1"
    );
};

// 抓回来的位图与可印区的长宽比必须一致，否则说明抓图窗口的尺寸被平台改过
// （比如窗口被屏幕尺寸夹掉），这时候宁可直接报错，也不能悄悄交出一份压扁的PDF
const ASPECT_TOLERANCE = 0.05;
const assertImageBoxAspect = (pageImage, imageBox) => {
    const imageAspect = pageImage.width / pageImage.height;
    const boxAspect = imageBox.width / imageBox.height;
    if (Math.abs(imageAspect / boxAspect - 1) > ASPECT_TOLERANCE) {
        throw new Error(
            `第${pageImage.pageNumber}页的抓图比例${imageAspect.toFixed(3)}与可印区比例`
            + `${boxAspect.toFixed(3)}对不上，抓图窗口尺寸被改过`
            + "/captured page aspect does not match the printable area"
        );
    }
};

/**
 * 把整页位图拼成PDF。
 *
 * @param {Object} params
 * @param {Array<{encoding: "JPEG"|"PNG", buffer: Buffer, width: number, height: number}>} params.pages
 *        按页序排列的整页位图，encoding 缺省按 JPEG 处理
 * @param {number} params.pageWidthInches  纸张宽（英寸）
 * @param {number} params.pageHeightInches 纸张高（英寸）
 * @param {{x:number,y:number,width:number,height:number}} params.imageBoxPoints
 *        可印区在页面上的位置与尺寸（单位pt，原点=页面左下角）。位图就是按这个尺寸抓回来的
 * @param {number[]|null} [params.pageBackgroundColor]
 *        整页底色 [r,g,b]（分量取 0~1），用来填位图之外的页边距带；
 *        null / 缺省 = 不画底色矩形（白纸，产物与不带这条时逐字节一致）
 * @param {string} [params.title]          文档标题，进 /Info /Title
 * @returns {Buffer} 完整PDF字节流
 */
export const buildRasterPdf = ({
    pages,
    pageWidthInches,
    pageHeightInches,
    imageBoxPoints,
    pageBackgroundColor = null,
    title = "",
}) => {
    if (!Array.isArray(pages) || pages.length === 0) {
        throw new Error("没有可写入的页面/no pages to write");
    }
    if (pages.length > MAX_PAGES) {
        throw new Error(`页数超过${MAX_PAGES}页上限/page count exceeds the limit`);
    }
    const widthInches = Number(pageWidthInches);
    const heightInches = Number(pageHeightInches);
    if (!Number.isFinite(widthInches) || !Number.isFinite(heightInches)
        || widthInches <= 0 || heightInches <= 0) {
        throw new Error("纸张尺寸非法/invalid paper size");
    }
    const widthPoints = widthInches * POINTS_PER_INCH;
    const heightPoints = heightInches * POINTS_PER_INCH;
    const box = imageBoxPoints || {};
    const imageBox = {
        x: Number(box.x),
        y: Number(box.y),
        width: Number(box.width),
        height: Number(box.height),
    };
    if (![imageBox.x, imageBox.y, imageBox.width, imageBox.height].every(Number.isFinite)
        || imageBox.width <= 0 || imageBox.height <= 0
        || imageBox.x < 0 || imageBox.y < 0
        || imageBox.x + imageBox.width > widthPoints
        || imageBox.y + imageBox.height > heightPoints) {
        throw new Error("可印区落在纸张之外/invalid printable area");
    }

    // 对象编号从一开始就定死，Pages 对象要提前引用后面的页对象：
    // 1=Catalog 2=Pages 3=Info，此后每页三个对象：Page / 内容流 / 图像
    const catalogRef = 1;
    const pagesRef = 2;
    const infoRef = 3;
    const firstPageRef = 4;
    const pageRefOf = (index) => firstPageRef + index * 3;
    const contentRefOf = (index) => firstPageRef + index * 3 + 1;
    const imageRefOf = (index) => firstPageRef + index * 3 + 2;
    const objectCount = firstPageRef + pages.length * 3 - 1;

    const objects = [];
    // 1 Catalog
    objects.push(Buffer.from(`1 0 obj\n<< /Type /Catalog /Pages ${pagesRef} 0 R >>\nendobj\n`, "latin1"));
    // 2 Pages（MediaBox 放在这里由所有页继承，页对象里就不重复写了）
    const kids = pages.map((unused, index) => `${pageRefOf(index)} 0 R`).join(" ");
    objects.push(Buffer.from(
        `2 0 obj\n<< /Type /Pages /Kids [${kids}] /Count ${pages.length}`
        + ` /MediaBox [0 0 ${pdfNumber(widthPoints)} ${pdfNumber(heightPoints)}] >>\nendobj\n`,
        "latin1"
    ));
    // 3 Info
    const titleEntry = String(title).trim() === "" ? "" : ` /Title ${pdfUnicodeString(String(title).trim())}`;
    objects.push(Buffer.from(
        `3 0 obj\n<< /Producer ${pdfAsciiString(PRODUCER)} /Creator ${pdfAsciiString(PRODUCER)}${titleEntry} >>\nendobj\n`,
        "latin1"
    ));
    // 每页三个对象
    pages.forEach((rawPageImage, index) => {
        const pageImage = {pageNumber: index + 1, ...rawPageImage};
        assertImageBoxAspect(pageImage, imageBox);
        objects.push(Buffer.from(
            `${pageRefOf(index)} 0 obj\n<< /Type /Page /Parent ${pagesRef} 0 R`
            + ` /Resources << /XObject << /Im0 ${imageRefOf(index)} 0 R >> >>`
            + ` /Contents ${contentRefOf(index)} 0 R >>\nendobj\n`,
            "latin1"
        ));
        const content = pageContentStream(imageBox, pageBackgroundColor, widthPoints, heightPoints);
        objects.push(Buffer.concat([
            Buffer.from(`${contentRefOf(index)} 0 obj\n<< /Length ${content.length} >>\nstream\n`, "latin1"),
            content,
            Buffer.from("\nendstream\nendobj\n", "latin1"),
        ]));
        const image = imageXObject({encoding: "JPEG", ...pageImage});
        objects.push(Buffer.concat([
            Buffer.from(`${imageRefOf(index)} 0 obj\n${image.header}\nstream\n`, "latin1"),
            image.buffer,
            Buffer.from("\nendstream\nendobj\n", "latin1"),
        ]));
    });

    // 交叉引用表：偏移量是每个对象在文件里的绝对字节位置，必须逐个对象累加算准
    const head = Buffer.from(PDF_HEADER, "latin1");
    const xrefEntries = ["0000000000 65535 f \n"];
    let cursor = head.length;
    for (const objectBuffer of objects) {
        xrefEntries.push(`${String(cursor).padStart(XREF_OFFSET_DIGITS, "0")} 00000 n \n`);
        cursor += objectBuffer.length;
    }
    const xrefOffset = cursor;
    const xref = Buffer.from(
        `xref\n0 ${objects.length + 1}\n${xrefEntries.join("")}`,
        "latin1"
    );
    // /ID 要两个一致的十六进制串。这里没有随机源可用（同一份输入应当产出同一份文件），
    // 就用页数与内容总长凑一个稳定的指纹，读者只要求它存在
    const fingerprint = Buffer.from(`${pages.length}:${pages.reduce((sum, page) => sum + page.buffer.length, 0)}`)
        .toString("hex");
    const trailer = Buffer.from(
        `trailer\n<< /Size ${objects.length + 1} /Root ${catalogRef} 0 R /Info ${infoRef} 0 R`
        + ` /ID [<${fingerprint}> <${fingerprint}>] >>\nstartxref\n${xrefOffset}\n%%EOF\n`,
        "latin1"
    );

    return Buffer.concat([head, ...objects, xref, trailer]);
};

export const HARMONY_PDF_WRITER_DEFAULTS = {
    POINTS_PER_INCH,
    MAX_PAGES,
    MAX_IMAGE_EDGE_PX,
};
