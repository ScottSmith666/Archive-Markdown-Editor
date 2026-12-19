import {clipboard, ipcMain, nativeImage} from "electron";
import path from "path";
import fs from "fs";
import {rm} from "fs/promises";
import {copyOnHarmony, fileNameIsContainsIllegalChar} from "./common";
import {ALL_FILE_URL_FORMATS, FILE_URL_FORMATS, hasFormat, normalizedFormat,
    readBufferByFormats, readFirstText, uriListToPaths} from "./clipboardFormats";

// 媒体的进出：从系统剪贴板粘贴媒体、列出 mdz 内已有媒体、从文件选择框导入媒体、删除媒体
export const mediaIpc = (dialogs) => {
    ipcMain.handle("media-paster", async (event, errorMsg) => {
        let items;
        try {
            items = await clipboard.read();
        } catch (e) {
            // 剪贴板不可用或无内容时按“没有可粘贴内容”处理，别把异常抛给编辑器
            return "";
        }
        let fileURLs, type;
        // 常见视频文件的扩展名
        const videoExts = ["mp4", "mov", "webm", "avi", "wmv", "flv", "mkv", "m4v", "mpeg", "ts"];
        // 常见音频文件的扩展名
        const audioExts = ["mp3", "wav", "flac", "ogg", "wma", "aac", "m4a"];
        // 常见图片文件的扩展名
        const imageExts = ["jpg", "jpeg", "tif", "tiff", "gif", "bmp", "svg", "png", "webp"];
        // 优先检查是否存在文件专用格式
        // 只要存在，说明最近一次操作绝对是“复制了文件”
        const platformFormats = FILE_URL_FORMATS[process.platform] || ALL_FILE_URL_FORMATS;
        let isFile = hasFormat(items, platformFormats);
        if (!isFile) {
            // 兜底：桌面环境五花八门，格式名没命中时，只要内容里出现 file:// 也算复制了文件
            isFile = (await readFirstText(items, ALL_FILE_URL_FORMATS)).includes("file://");
        }
        // 如果直接复制已有多媒体文件，则返回文件路径
        if (isFile) {
            if (process.platform === 'win32') {
                // 必须优先检查 FileNameW 格式
                // 它是 MULTI_SZ（UTF-16LE 编码），按 ucs2 解码才能正确处理中文/特殊字符路径
                let fileNameBuffer = null;
                for (const item of items) {
                    fileNameBuffer = await readBufferByFormats(item, ["FileNameW"]);
                    if (fileNameBuffer) {
                        break;
                    }
                }
                if (fileNameBuffer) {
                    // 多个文件路径以 \0 分隔，结尾会有两个 \0，过滤掉空字符串即可
                    const raw = fileNameBuffer.toString('ucs2').replaceAll("\\", "/");
                    fileURLs = raw.split('\0').filter(p => p.length > 0);
                } else {
                    // 少数文件管理器只提供 text/uri-list
                    fileURLs = uriListToPaths(await readFirstText(items, ["text/uri-list"]));
                }
            } else if (process.platform === 'darwin') {
                // macOS 复制多个文件时，路径通常以换行符 \n 分隔
                fileURLs = uriListToPaths(await readFirstText(items, ["public.file-url"]));
                if (fileURLs.length === 0) {
                    fileURLs = uriListToPaths(await readFirstText(items, ["text/uri-list"]));
                }
            } else if (process.platform === 'linux') {
                // 注意这个mime不是通用的，不同的发行版可能有不同的mime，后续开发注意补充
                // 首行是 copy/cut 动作标记，uriListToPaths 会因为不以 file:// 开头而丢弃
                fileURLs = uriListToPaths(await readFirstText(items, ["x-special/gnome-copied-files"]));
                if (fileURLs.length === 0) {
                    fileURLs = uriListToPaths(await readFirstText(items, ["text/uri-list"]));
                }
            } else if (process.platform === 'openharmony') {
                fileURLs = uriListToPaths(await readFirstText(items, ["text/uri-list"]));
            } else {
                // 未知平台：避免 fileURLs 为 undefined 时下面取 length 直接抛错
                fileURLs = [];
            }

            let result = "";
            for (let i = 0; i < fileURLs.length; i++) {
                if (fileNameIsContainsIllegalChar(fileURLs[i].split("/").pop())) {
                    result = result + `${errorMsg}\n`;
                } else {
                    let fileURL = encodeURI(fileURLs[i]);
                    let ext = fileURL.split(".").pop().toLowerCase();
                    if (videoExts.includes(ext)) {
                        type = "${video}:";
                    } else if (audioExts.includes(ext)) {
                        type = "${audio}:";
                    } else if (imageExts.includes(ext)) {
                        type = "";
                    } else {
                        type = "${file}:";
                    }
                    result = result + ("![" + type + "](" + fileURL + ")\n");
                }
            }
            return result;
        }
        // 剪贴板内为图片的具体内容，则返回base64编码的内容
        for (const item of items) {
            const imageTypes = item.types.filter((format) => normalizedFormat(format).startsWith("image/"));
            for (const imageType of imageTypes) {
                let imageBuffer;
                try {
                    imageBuffer = Buffer.from(await (await item.getType(imageType)).arrayBuffer());
                } catch (e) {
                    continue;
                }
                if (imageBuffer.length === 0) {
                    continue;
                }
                // 与旧的 clipboard.readImage().toDataURL() 保持一致：统一输出 PNG 的 data URL
                const image = nativeImage.createFromBuffer(imageBuffer);
                if (!image.isEmpty()) {
                    return `![](${image.toDataURL()})`;
                }
                // nativeImage 解不出来（少见的位图容器）时，按原始 MIME 直接兜底
                return `![](data:${normalizedFormat(imageType)};base64,${imageBuffer.toString("base64")})`;
            }
        }
        return "";
    });

    ipcMain.handle("get-media-list-in-mdz", async (event, mediaHomePath) => {
        try {
            let mediaList = await fs.promises.readdir(mediaHomePath);
            return {"success": true, "message": {"homeDir": mediaHomePath, "nameList": mediaList}}
        } catch (e) {
            return {"success": false, "message": e};
        }
    });

    ipcMain.handle("import-media-into-mdz", async (event, title, destinationPath, errorMsg) => {
        // 打开“选择打开文件”的操作系统组件，以向渲染端（前端）返回计划打开的文件路径
        let mediaFilePaths = dialogs.openFileDialog(title, true);  // 获得打开的文件路径
        if (!mediaFilePaths) {
            // 用户中途取消打开文件，直接关闭了openFileDialog
            return {'success': false, 'message': ["用户已取消导入媒体/User Canceled"]};
        }
        let mediaFilePath = decodeURI(mediaFilePaths[0]);
        let mediaFileName = mediaFilePath.split(path.sep).pop();
        if (fileNameIsContainsIllegalChar(mediaFileName)) {
            return {"success": false, "message": [errorMsg]};
        }
        try {
            if (process.platform === 'openharmony') {
                await copyOnHarmony(mediaFilePath, `${destinationPath}/${mediaFileName}`);
            } else {
                await fs.promises.copyFile(mediaFilePath, `${destinationPath}/${mediaFileName}`);
            }
            return {
                'success': true,
                'message': ["媒体导入成功/Successfully Imported", mediaFileName],
            };
        } catch (e) {
            return {'success': false, 'message': [e.name]};
        }
    });

    ipcMain.handle("delete-media-in-mdz",  async (event, mediaPath) => {
        try {
            await rm(mediaPath, {recursive: true, force: true});
            return {"success": true, "message": "删除成功/Delete Successfully"};
        } catch (e) {
            return {"success": false, "message": "删除失败/Delete Failed"};
        }
    });
};
