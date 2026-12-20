import {ipcMain, shell} from "electron";
import path from "path";
import fs from "fs";
import {setOpenedFileHistory, getNow, stox} from "./common";
import {XLSX, iconv} from "./env";
import {
    getFileEncodingCandidates,
    normalizeFileEncoding,
    resolveFileEncoding
} from "../../encodings";

// 「文件打开字符集」在 sqlite 设置键值表（AME_SETTINGS）里的键名
const FILE_OPEN_ENCODING_KEY = "file_open_encoding";
import {extractMdzContent, mdzWorkDirPath, removeStaleMdzMainMd,
    MDZ_CONTENTS_DIR, MDZ_MAIN_MD_NAME} from "./mdzPackage";

// 打开/保存对话框、文件与 mdz 包内容的读取、文件内容的落盘、xlsx 与纯文本的取用
export const fileIpc = (dialogs, sqliteMan) => {
    ipcMain.handle("activate-open-file-dialog", (event, title, content) => {
        // 打开“选择打开文件”的操作系统组件，以向渲染端（前端）返回计划打开的文件路径
        let filePath = dialogs.openFileDialog(title);  // 获得打开的文件路径
        if (!filePath) {
            // 用户中途取消打开文件，直接关闭了openFileDialog
            return {'success': false, 'message': content};
        }
        return {
            'success': true,
            'filePath': filePath[0].replaceAll("\\", "/"),
            'fileName': filePath[0].replaceAll("\\", "/").split("/").pop()
        };
    });

    ipcMain.handle("activate-save-file-dialog", (event, title, btLabel) => {
        // 打开“选择保存文件到某地”的操作系统组件，以向渲染端（前端）返回计划保存的文件路径
        let filePath = dialogs.saveFileDialog(title, btLabel);  // 获得打开的文件路径
        if (!filePath) {
            // 用户中途取消打开文件，直接关闭了openFileDialog
            return {'success': false};
        }
        return {'success': true, 'savePath': filePath[0].replaceAll("\\", "/")};
    });

    ipcMain.handle("load-encrypted-mdz-content", async (event, filePath, password) => {
        // 单独解压加密的mdz文件并获得其内容
        let filePathArray = filePath.split("/");
        let fileName = filePathArray.pop();
        let fileNameArray = fileName.split(".");
        fileNameArray.pop();
        let pureFileName = fileNameArray.join(".");

        // 解压加密mdz文件并读取文件内容
        try {
            let mainMdPath
                = await extractMdzContent(filePath, filePathArray.join(path.sep), pureFileName, password);
            // mdz 里的主 md 与 md/txt 同规则：按「编辑→文件打开字符集」勾中并固化在 sqlite 里的编码解码
            const fileEncoding = resolveFileEncoding(sqliteMan.getSetting(FILE_OPEN_ENCODING_KEY));
            let fileContent = iconv.decode(await fs.promises.readFile(mainMdPath), fileEncoding);
            setOpenedFileHistory(sqliteMan, fileName, filePath, getNow());
            // encoding 一并回传：渲染端记在标签页上，之后“保存”按这个编码原样写回包里
            return {
                success: true, content: fileContent, name: fileName, path: filePath,
                encrypted: true, encoding: fileEncoding
            };
        } catch (e) {
            // 如果判断出是解压密码错误，那就返回特殊字符串
            if (e.message.includes('A password is required but none was provided')
                || e.message.includes('wrong password')) {
                return {success: false, message: "WRONG_PASSWORD_ERROR"};
            }
            return {success: false, message: (e.name + ": " + e.message)};
        }
    });

    ipcMain.handle("load-file-content", async (event, filePath, content) => {
        // 根据渲染端传过来的filePath，异步加载文件内容
        // 这里要判断文件类型了，到底是txt、md还是mdz
        let filePathArray = filePath.split("/");
        let fileName = filePathArray.pop();

        let fileNameArray = fileName.split(".");
        let extensionTail = fileNameArray.pop();
        let pureFileName = fileNameArray.join(".");
        if (extensionTail === 'md' || extensionTail === 'txt') {
            // 直接读取文件就行
            try {
                // 按「编辑→文件打开字符集」勾选并固化到 sqlite 的那个编码来解码（库里没有记录就是 UTF-8）。
                // 先读成 Buffer 再交给 iconv：非 UTF-8 的文本按 UTF-8 读会得到一串乱码，而且坏字节会被
                // 静默替换成 U+FFFD 之类，再也还原不回去。UTF-8 在 iconv 里是 bomAware 的，
                // 带 BOM 的文件不会再往正文里混进一个 U+FEFF
                const fileEncoding = resolveFileEncoding(sqliteMan.getSetting(FILE_OPEN_ENCODING_KEY));
                let fileContent = iconv.decode(await fs.promises.readFile(filePath), fileEncoding);
                setOpenedFileHistory(sqliteMan, fileName, filePath, getNow());
                // encoding 一并回传：渲染端把它记在这个标签页上，之后「保存」按这个编码原样写回
                return {
                    success: true, content: fileContent, name: fileName, path: filePath,
                    encrypted: false, encoding: fileEncoding
                };
            } catch (e) {
                return {success: false, message: (e.name + ": " + e.message)};
            }
        } else if (extensionTail === 'mdz') {
            // 不能直接读取，需要经历解压等步骤拿到真正的md文件路径
            // mdz文件（以/path/to/test.mdz为例）打开后的文件结构：
            // ._mdz_content.test/    # 解包目录名格式："._mdz_content." + 当前mdz文件名去掉ext
            //          |             # 在posix平台，开头为“.”的文件和文件夹本身不可见（除非设置显示隐藏项目）
            //          V             # win32平台需要额外运行命令：attrib +h /path/to/._mdz_content.test 以使文件夹不可见
            //    mdz_contents/       # 这里的文件夹固定为“mdz_contents”
            //     |         |
            //     V         V
            // content.md  media_src/ # 主md文件名固定为“content.md”（与外层mdz文件名无关），同级文件夹固定为“media_src”
            //               |
            //               V
            // *.jpg, *.mp4, *.mp3... # 固定在mdz文件内的多媒体文件，在mdz格式下，![...](path)语句括号内的path格式为：$MDZ_MEDIA/多媒体文件名
            //                        # 渲染器会将其自动解释为：/path/to/._mdz_content.test/mdz_contents/media_src/多媒体文件名
            // 因此/path/to/test.mdz文件的实际文件路径是：/path/to/._mdz_content.test/mdz_contents/content.md
            // 包内条目名与解包目录名都不依赖打包时的文件名，故重命名mdz文件后仍可正常打开；
            // 历史包（内部md名等于mdz文件名）由 extractMdzContent 归一化目录名 + findMdzMainMdPath 回退旧名继续支持
            // 解压mdz文件并读取文件内容
            try {
                let mainMdPath
                    = await extractMdzContent(filePath, filePathArray.join(path.sep), pureFileName, "");
                // 同上：mdz 里的主 md 也按「文件打开字符集」解码（库里没有记录就是 UTF-8）
                const fileEncoding = resolveFileEncoding(sqliteMan.getSetting(FILE_OPEN_ENCODING_KEY));
                let fileContent = iconv.decode(await fs.promises.readFile(mainMdPath), fileEncoding);
                setOpenedFileHistory(sqliteMan, fileName, filePath, getNow());
                return {
                    success: true, content: fileContent, name: fileName, path: filePath,
                    encrypted: false, encoding: fileEncoding
                };
            } catch (e) {
                if (e.message.includes('password is required but none was provided') ||
                    e.message.includes('wrong password')) {
                    return {success: false, message: "PASSWORD_REQUIRED", encMdzPath: filePath};  // 返回“PASSWORD_REQUIRED”用于前端判断弹出输入密码框
                }
                if (e.message.includes('No such file or directory')) {
                    return {success: false, message: "FILE_NOT_FOUND", encMdzPath: filePath};
                }
                return {success: false, message: (e.name + ": " + e.message)};
            }
        } else {
            return {success: false, message: content};
        }
    });

    ipcMain.handle("save-file-content", async (event, purePath, pureFileName, content, ext, fileEncoding) => {
        try {
            if (ext === "mdz") {
                // 内部主md文件名固定为 content.md，不再要求与外层mdz文件名一致。
                // 包里的主 md 也按界面选的编码存（“保存”用这个文件打开时的编码，“另存为”用弹窗里选的），
                // 和 md/txt 完全同一套规则；媒体文件是二进制，原样打包，不参与编码
                const encoding = resolveFileEncoding(fileEncoding);
                const contentsDir = path.join(mdzWorkDirPath(purePath, pureFileName), MDZ_CONTENTS_DIR);
                await fs.promises.writeFile(
                    path.join(contentsDir, MDZ_MAIN_MD_NAME), iconv.encode(content, encoding)
                );
                await removeStaleMdzMainMd(contentsDir);
            } else if (ext === "md" || ext === "txt") {
                // 「保存」传的是这个文件当初被打开时用的编码（标签页上记的那份），
                // 「另存为」传的是弹窗里选的编码；没传（老调用点）或这个编码当前这版 iconv 不认，
                // 都按 UTF-8 落盘，与改动前逐字节一致
                const encoding = resolveFileEncoding(fileEncoding);
                await fs.promises.writeFile(
                    purePath + path.sep + pureFileName + `.${ext}`,
                    iconv.encode(content, encoding)
                );
            }
            return {"success": true, "message": "写入文件成功"};
        } catch (e) {
            return {"success": false, message: `${e.name}: ${e.message}`};
        }
    });

    ipcMain.handle("get-file-buffer",  (event, path, isXlsx) => {
        const bufferSize = 64 * 1024;
        return new Promise((resolve, reject) => {
            const stream = fs.createReadStream(path, { highWaterMark: bufferSize });
            const chunks = [];
            stream.on('data', chunk => chunks.push(chunk));
            stream.on('end', () => {
                const buffer = Buffer.concat(chunks);
                if (!isXlsx) {
                    resolve(buffer);
                } else {
                    const workbook = XLSX.read(buffer);
                    resolve(stox(XLSX, workbook));
                }
            });
            stream.on('error', reject);
        });
    });

    ipcMain.handle("get-file-as-txt",  async (event, path) => {
        try {
            let fileContent = await fs.promises.readFile(path, 'utf8');
            return {"success": true, "message": fileContent.substring(0, 10000)};  // 截取前10000个字，以免卡死
        } catch (e) {
            return {"success": false, "message": e};
        }
    });

    ipcMain.handle("get-file-properties", async (event, filePath) => {
        // “文件属性”弹窗要的磁盘信息：字节数与最后修改时间。
        // 这里只回原始值，KiB 换算和 yyyy-mm-dd hh:mm:ss 排版都放在渲染端，跟界面语言走
        try {
            let stats = await fs.promises.stat(filePath);
            return {
                "success": true,
                "fileName": filePath.replaceAll("\\", "/").split("/").pop(),
                "fileSize": stats.size,
                "modifiedTime": stats.mtimeMs
            };
        } catch (e) {
            // 文件在AME里开着却被外部移走或删掉了，这里读不到，交给渲染端提示
            return {"success": false, "message": `${e.name}: ${e.message}`};
        }
    });

    // ===== 「文件打开字符集」（菜单栏「编辑」） =====
    // 勾选即固化进 sqlite 的 AME_SETTINGS 表，之后每次打开文件都按这个编码解码；
    // 库里没有记录（没设置过 / 老库刚升级上来）时按 UTF-8，也就是菜单里默认勾中的那一项。
    // 「另存为」里的保存编码不走这里：那是一次性的选择，不入库
    ipcMain.handle("get-file-open-encoding", (event) => {
        return {
            "success": true,
            "encoding": resolveFileEncoding(sqliteMan.getSetting(FILE_OPEN_ENCODING_KEY))
        };
    });

    ipcMain.handle("set-file-open-encoding", (event, encoding) => {
        const normalized = normalizeFileEncoding(encoding);
        if (normalized === "") {
            // 界面只会递候选清单里的 id 过来，走到这里说明有人绕过界面直接调通道，拒掉而不是存脏值
            return {"success": false, "message": `不支持的字符集编码：${encoding}`};
        }
        sqliteMan.setSetting(FILE_OPEN_ENCODING_KEY, normalized);
        return {"success": true, "encoding": normalized};
    });

    ipcMain.handle("get-file-encoding-candidates", (event) => {
        // iconv-lite 支持的全部文本编码，连同默认项一起给界面。
        // 名单只有一份来源（src/main/encodings.js），菜单与另存为的下拉都从这里取，
        // 免得出现「菜单里能选、主进程不认」或者反过来
        return {
            "success": true,
            "candidates": getFileEncodingCandidates(),
            // 当前生效的打开编码（库里没有记录时就是 UTF-8），菜单据此画勾
            "openEncoding": resolveFileEncoding(sqliteMan.getSetting(FILE_OPEN_ENCODING_KEY))
        };
    });

    ipcMain.handle("open-file-directory", async (event, filePath) => {
        // “打开路径”：优先让系统文件管理器定位并选中该文件；
        // HarmonyOS 移植版可能没实现定位，失败则退回打开它所在的目录，两条路都不通才报失败。
        // 渲染端传进来的路径统一是正斜杠，交给操作系统之前先按平台习惯转成分隔符（win32 要反斜杠）
        let nativeFilePath = path.normalize(filePath);
        try {
            shell.showItemInFolder(nativeFilePath);
            return {"success": true};
        } catch (e) {
            try {
                // openPath 约定：成功返回空串，失败返回错误描述
                let errorMessage = await shell.openPath(path.dirname(nativeFilePath));
                return errorMessage ? {"success": false, "message": errorMessage} : {"success": true};
            } catch (fallbackError) {
                return {"success": false, "message": `${fallbackError.name}: ${fallbackError.message}`};
            }
        }
    });
};
