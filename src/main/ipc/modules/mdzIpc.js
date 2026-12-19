import {dialog, ipcMain} from "electron";
import path from "path";
import fs from "fs";
import {rm} from "fs/promises";
import os from "os";
import {copyOnHarmony, execCommand} from "./common";
import {mdzUtils} from "./env";
import {pathExists, mdzWorkDirPath, MDZ_CONTENTS_DIR, MDZ_MEDIA_DIR, MDZ_CACHE_EXT} from "./mdzPackage";

// mdz 包本身的生命周期：建工作目录与媒体目录、拷入媒体、清理摊开的包、压缩成 mdz、
// 以及在 mdz 内部另存一份文件
export const mdzIpc = (dialogs) => {
    ipcMain.handle("make-mdz-directory", async (event, purePath, pureFileName) => {
        const workDir = mdzWorkDirPath(purePath, pureFileName);
        try {
            await fs.promises.mkdir(path.join(workDir, MDZ_CONTENTS_DIR, MDZ_MEDIA_DIR), {recursive: true});
            if (process.platform === "win32") {
                // Windows平台运行 attrib +h "X:/path/to/folder" 命令隐藏文件夹
                await execCommand(`attrib +h "${workDir}"`);
            }
            return {"success": true, "message": "创建文件夹成功"};
        } catch (e) {
            return {"success": false, message: `${e.name}: ${e.message}`};
        }
    });

    ipcMain.handle("make-md-media-directory", async (event, purePath, pureFileName) => {
        try {
            await fs.promises.mkdir(purePath + path.sep + pureFileName + ".media_dir", {recursive: true});
            return {"success": true, "message": "创建文件夹成功"};
        } catch (e) {
            return {"success": false, message: `${e.name}: ${e.message}`};
        }
    });

    ipcMain.handle("copy-mdz-media-files", async (event, filePathArray) => {
        for (let i = 0; i < filePathArray.length; i++) {
            try {
                if (process.platform === 'openharmony') {
                    await copyOnHarmony(decodeURI(filePathArray[i][0]), decodeURI(filePathArray[i][1]));
                } else {
                    await fs.promises.copyFile(decodeURI(filePathArray[i][0]), decodeURI(filePathArray[i][1]));
                }
            } catch (e) {
                // 有时候用户写的Markdown文档中会发现找不到媒体文件，就跳过拷贝这个文件
                if (!e.message.includes('ENOENT: no such file or directory, copyfile')) {
                    return {"success": false, message: `${e.name}: ${e.message}`};
                }
            }
        }
        return {"success": true, "message": "拷贝媒体成功"};
    });

    ipcMain.handle('clean-mdz-folder', async (event, cleanPath) => {
        try {
            await rm(cleanPath, {recursive: true, force: true});
            return {"success": true, "message": "清理成功"};
        } catch (e) {
            return {"success": false, message: `${e.name}: ${e.message}`};
        }
    });

    ipcMain.on("save-file-in-mdz", async (event, title, filePath) => {
        // 打开“选择打开文件”的操作系统组件，以向渲染端（前端）返回计划打开的文件路径
        filePath = decodeURI(filePath.replace("file://", ""));
        let fileName = filePath.split("/").pop();
        let savePath = dialogs.saveMediaDialog(title, (os.homedir() + path.sep + fileName));  // 获得打开的文件路径
        if (savePath) {
            // 开始保存文件
            try {
                if (process.platform === 'openharmony') {
                    await copyOnHarmony(filePath, savePath);
                } else {
                    await fs.promises.copyFile(filePath, savePath);
                }
                dialog.showMessageBoxSync({
                    type: 'info',
                    message: '保存成功 Save successfully!',
                    buttons: ['OK'],
                    defaultId: 0,
                });
                return 0;
            } catch (err) {
                dialog.showMessageBoxSync({
                    type: 'error',
                    message: '保存失败 Save failed!',
                    buttons: ['OK'],
                    defaultId: 0,
                });
                return -1;
            }
        } else {
            // 用户中途取消打开文件，直接关闭了saveFileDialog
            dialog.showMessageBoxSync({
                type: 'warning',
                message: '用户取消保存 User save canceled!',
                buttons: ['OK'],
                defaultId: 0,
            });
            return -1;
        }
    });

    ipcMain.handle("compress-to-mdz", async (event, purePath, pureFileName, password, backupOldMdz) => {
        const mdzPath = purePath + path.sep + pureFileName + ".mdz";
        const cachePath = purePath + path.sep + pureFileName + MDZ_CACHE_EXT;
        try {
            if (backupOldMdz) {
                // “保存”（就地覆盖）：先把原包改名留底，压缩出新包成功后才删除留底。
                // 这样压缩报错、磁盘写满、进程被强杀等情况下原mdz不会被丢弃。
                if (await pathExists(cachePath)) {
                    // 上一次保存被强杀留下的留底文件，可能已经是这篇文档仅存的内容，不能静默覆盖
                    return {
                        "success": false,
                        "message": `EXISTS: 同目录下还留着上次保存中断产生的 '${pureFileName}${MDZ_CACHE_EXT}'，`
                            + `确认其内容后请手动删除再保存`
                    };
                }
                if (await pathExists(mdzPath)) {
                    await fs.promises.rename(mdzPath, cachePath);
                }
            } else {
                // “另存为”：保持原来的直接删除再覆盖行为
                await rm(mdzPath, {recursive: true, force: true});
            }
            try {
                // 再压缩产生新的
                await mdzUtils.genOrDecompressMdz(
                    mdzWorkDirPath(purePath, pureFileName),
                    mdzPath,
                    "compress",
                    password,
                    ""
                );
            } catch (compressError) {
                // 打包没成功：把留底改回原名，让原mdz回到保存之前的状态
                if (backupOldMdz && await pathExists(cachePath)) {
                    try {
                        await fs.promises.rename(cachePath, mdzPath);
                    } catch (rollbackError) {
                        throw new Error(`${compressError.name}: ${compressError.message}`
                            + `；原包留在 '${pureFileName}${MDZ_CACHE_EXT}'，把它的扩展名改回 .mdz 即可找回`);
                    }
                }
                throw compressError;
            }
            // 只有打包成功，才删除留底；删除本身失败不影响本次保存结果
            if (backupOldMdz) {
                await rm(cachePath, {recursive: true, force: true});
            }
            return {"success": true, "message": "保存成功"};
        } catch (e) {
            return {"success": false, message: `${e.name}: ${e.message}`};
        }
    });
};
