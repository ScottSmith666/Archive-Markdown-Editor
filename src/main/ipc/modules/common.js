import fs from "fs";
import path from "path";

// main 层唯一一处系统命令：Windows 下给 mdz 解包目录加 attrib +h 隐藏属性。
// 这里统一包成 promise 供 mdzPackage / mdzIpc 共用；沿用 require 写法，
// 与 electron-vite 打出来的 CJS 产物一致（main 层没有 "type": "module"）。
const util = require("util");
const execFileCommand = util.promisify(require("child_process").execFile);

// 给目录加 Windows 隐藏属性，非 win32 平台为空操作。
// 刻意用 execFile + 参数数组而不是 exec + 模板字符串拼命令：execFile 不经过 cmd.exe，
// 命令名与参数直接交给 CreateProcess 按 Windows 参数转义规则传递，目录名里出现
// 双引号、& | > ^ ` $(...) 等字符时只会当成路径本身，不会被拼成额外的命令执行。
export const hideDirOnWindows = async (dirPath) => {
    if (process.platform !== "win32") return;
    await execFileCommand("attrib", ["+h", dirPath]);
};

export const setOpenedFileHistory = (sqliteMan, fileName, filePath, openTime) => {
    // 成功打开文件后，将一条记录写入sqlite，一条记录包括：文件名、文件路径和打开时间str
    let uuid = crypto.randomUUID();
    sqliteMan.setHistory(uuid, fileName, filePath, openTime);
};

export const getNow = () => {
    const now = new Date();
    return now.toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false  // 使用24小时制
    }).replace(/\//g, '-');
};

export const stox = (XLSX, wb) => {
    let out = [];
    wb.SheetNames.forEach(function (name) {
        let o = { name: name, rows: {} };
        let ws = wb.Sheets[name];
        if(!ws || !ws["!ref"]) return;
        let range = XLSX.utils.decode_range(ws['!ref']);
        // sheet_to_json will lost empty row and col at begin as default
        range.s = { r: 0, c: 0 };
        let aoa = XLSX.utils.sheet_to_json(ws, {
            raw: false,
            header: 1,
            range: range
        });

        aoa.forEach(function (r, i) {
            let cells = {};
            r.forEach(function (c, j) {
                cells[j] = { text: c || String(c) };

                let cellRef = XLSX.utils.encode_cell({ r: i, c: j });

                if ( ws[cellRef] != null && ws[cellRef].f != null) {
                    cells[j].text = "=" + ws[cellRef].f;
                }
            });
            o.rows[i] = { cells: cells };
        });
        o.rows.len = aoa.length;

        o.merges = [];
        (ws["!merges"]||[]).forEach(function (merge, i) {
            //Needed to support merged cells with empty content
            if (o.rows[merge.s.r] == null) {
                o.rows[merge.s.r] = { cells: {} };
            }
            if (o.rows[merge.s.r].cells[merge.s.c] == null) {
                o.rows[merge.s.r].cells[merge.s.c] = {};
            }

            o.rows[merge.s.r].cells[merge.s.c].merge = [
                merge.e.r - merge.s.r,
                merge.e.c - merge.s.c
            ];

            o.merges[i] = XLSX.utils.encode_range(merge);
        });

        out.push(o);
    });

    return out;
}

export const copyOnHarmony = async (src, dest) => {
    // 开始流式写入
    return new Promise((resolve) => {
        // 使用 Node.js 的 Stream (文件流) 异步分块写入
        const readStream = fs.createReadStream(src);
        const writeStream = fs.createWriteStream(dest);

        readStream.on('error', (err) => {
            resolve({ success: false, message: `读取失败: ${err.message}` }); // 用 resolve 代替 return
        });

        writeStream.on('error', (err) => {
            resolve({ success: false, message: `写入失败: ${err.message}` });
        });

        writeStream.on('finish', () => {
            resolve({
                success: true,
                message: '写入成功',
            });
        });

        readStream.pipe(writeStream);
    });
};

export const copyFolderOnHarmony = async (srcDir, destDir) => {
    // 鸿蒙沙箱下 fs.cp 不可用：仅用「建目录 + 流式单文件拷贝」递归搬运整棵树
    let entries;
    try {
        entries = await fs.promises.readdir(srcDir, { withFileTypes: true });
    } catch (err) {
        return { success: false, message: `读取目录失败: ${err.message}` };
    }

    try {
        // recursive: true 保证中间层与空目录都能建出来；destDir 已存在时不报错（合并覆盖语义）
        await fs.promises.mkdir(destDir, { recursive: true });
    } catch (err) {
        return { success: false, message: `创建目录失败: ${err.message}` };
    }

    for (const entry of entries) {
        const srcPath = path.join(srcDir, entry.name);
        const destPath = path.join(destDir, entry.name);

        // 自拷贝保护：源与目标是同一路径时跳过，否则 createWriteStream 会把源文件截断成 0 字节
        if (path.resolve(srcPath) === path.resolve(destPath)) continue;

        if (entry.isDirectory()) {
            const result = await copyFolderOnHarmony(srcPath, destPath);
            if (!result.success) return result;   // 上抛第一条失败，保留原始 errno 文案供上层分类
        } else if (entry.isFile()) {
            const result = await copyOnHarmony(srcPath, destPath);
            if (!result.success) return result;
        }
        // 其余类型（软链接、设备文件等）在鸿蒙沙箱内不会出现，跳过以免 createReadStream 挂死
    }

    return { success: true, message: '写入成功' };
};

export const fileNameIsContainsIllegalChar = (fileName) => {
    const fileForbiddenChars = [">", "<", ":", "'", "|", "*", "?", "(", ")"];
    for (let i = 0; i < fileForbiddenChars.length; i++) {
        if (fileName.includes(fileForbiddenChars[i])) {
            return true;
        }
    }
    return false;
};

export const getCurrentDateTime = () => {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}
