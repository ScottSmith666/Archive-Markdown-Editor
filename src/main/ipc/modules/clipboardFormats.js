// Electron 45 剪贴板适配层：纯格式解析，不碰 ipcMain，也不碰 electron.clipboard。
// 「读剪贴板里的文件/图片」这件事在四个平台上暴露的私有格式都不一样，
// 差异全部消化在这里，mediaIpc 只管按候选格式取内容。
// pickFormat / readTextByFormats / OS_CLIPBOARD_FORMAT_PREFIX 是本模块内部实现，不导出。

// ===== Electron 45 剪贴板适配层 =====
// Electron 45 起主进程 clipboard 改为「异步 + 基于 MIME」：
//   clipboard.read() -> Promise<ClipboardItem[]>，item.types: string[]，item.getType(mime) -> Promise<Blob>
// 旧的 availableFormats() / read(format) / readBuffer(format) / readImage() 已整体删除。
// 平台私有格式可能以裸名（FileNameW）或 osclipboard 命名空间形式
// （electron application/osclipboard;format="FileNameW"）出现在 item.types 里，这里两种都认。

const OS_CLIPBOARD_FORMAT_PREFIX = "electron application/osclipboard;format=";

// 把 item.types 里的键归一化成裸格式名（小写），便于跨平台比对
export const normalizedFormat = (type) => {
    let lower = String(type).toLowerCase();
    if (lower.startsWith(OS_CLIPBOARD_FORMAT_PREFIX)) {
        lower = lower.slice(OS_CLIPBOARD_FORMAT_PREFIX.length).replace(/^"+|"+$/g, "");
    }
    return lower;
};

// 在候选格式名里，返回该条目实际暴露的那个 types 键（找不到返回空串）
const pickFormat = (item, candidates) => {
    const wanted = candidates.map((name) => name.toLowerCase());
    for (const type of item.types) {
        if (wanted.includes(normalizedFormat(type))) {
            return type;
        }
    }
    return "";
};

// 任一条目暴露了候选格式之一即为命中
export const hasFormat = (items, candidates) => {
    const wanted = candidates.map((name) => name.toLowerCase());
    return items.some((item) => item.types.some((type) => wanted.includes(normalizedFormat(type))));
};

// 按候选格式读取文本内容，读不到返回空串
const readTextByFormats = async (item, candidates) => {
    const type = pickFormat(item, candidates);
    if (!type) {
        return "";
    }
    try {
        return await (await item.getType(type)).text();
    } catch (e) {
        return "";
    }
};

// 按候选格式读取原始字节，读不到返回 null
export const readBufferByFormats = async (item, candidates) => {
    const type = pickFormat(item, candidates);
    if (!type) {
        return null;
    }
    try {
        return Buffer.from(await (await item.getType(type)).arrayBuffer());
    } catch (e) {
        return null;
    }
};

// 遍历所有条目，返回第一个非空的文本
export const readFirstText = async (items, candidates) => {
    for (const item of items) {
        const text = await readTextByFormats(item, candidates);
        if (text.trim() !== "") {
            return text;
        }
    }
    return "";
};

// 把 text/uri-list / public.file-url / x-special/gnome-copied-files 这类
// 「一行一个 URI」的文本转成绝对路径数组；顺带丢掉空行、
// RFC 2483 的 # 注释行，以及 gnome-copied-files 的首行动作标记（copy/cut）
export const uriListToPaths = (raw) => raw.split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line !== "" && !line.startsWith("#"))
    .filter((line) => line.startsWith("file://"))
    .map((line) => line.replace("file://", ""));

// 各平台“在文件管理器里复制了文件”时暴露的私有格式（按优先级）
export const FILE_URL_FORMATS = {
    win32: ["FileNameW", "FileGroupDescriptorW", "text/uri-list"],
    darwin: ["public.file-url", "text/uri-list"],
    linux: ["x-special/gnome-copied-files", "text/uri-list"],
    openharmony: ["text/uri-list"],
};
export const ALL_FILE_URL_FORMATS = Array.from(new Set(Object.values(FILE_URL_FORMATS).flat()));
