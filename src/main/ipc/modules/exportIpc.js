import {ipcMain} from "electron";
import os from "os";
import path from "path";
import {copyOnHarmony} from "./common";
import {exportHtmlTemplate} from "../../themes/export_html_template";
import {prepareExportAssets} from "../../themes/export_assets";
import {defaultViewerTheme} from "../../themes/default-viewer-theme";
import {rootVars} from "../../themes/root_vars";
import fs from "fs";

const copyExport = process.platform === "openharmony"
    ? copyOnHarmony
    : fs.promises.copyFile;

export const exportIpc = (dialogs) => {
    ipcMain.handle("get-export-name-and-folder", (event, type, title, failed) => {
        let savePath = dialogs.saveMediaDialog(
            title,
            (os.homedir() + path.sep + `export.${type}`),
            true
        );  // 获得打开的文件路径
        if (savePath) {
            return {"success": true, "message": savePath.replaceAll("\\", "/")};
        } else {
            return {"success": false, "message": failed};
        }
    });

    ipcMain.handle("set-finished-export-files", async (
        event,
        copyPasteMediaPathArray,
        exportHtmlFullPath,
        exportHtmlMediaFolderPath,
        exportHtmlContent,
        // viewerThemeCss：用户在「预览区主题设置」里选中的那一份主题CSS，由渲染进程走
        // get-viewer-theme 取来（读的是 ~/.ame_conf/themes/viewer-theme.<名>.css，内置主题与
        // 用户自建主题同一来源）。以前导出HTML固定用内置默认主题，屏幕上一种观感、导出的文件
        // 又是另一种；现在和导出PDF同一口径。没传或传空时落回内置默认主题，与以前一致
        viewerThemeCss) => {
        try {
            if (copyPasteMediaPathArray.length !== 0) {
                await fs.promises.mkdir(exportHtmlMediaFolderPath);
                for (let i = 0; i < copyPasteMediaPathArray.length; i++) {
                    await copyExport(decodeURI(copyPasteMediaPathArray[i][0]), decodeURI(copyPasteMediaPathArray[i][1]));
                }
            }
            // 把mermaid与prism的js/css一并复制进多媒体的“导出文件名.media_dir”，
            // 让导出的html不依赖CDN，离线也能高亮代码、渲染流程图
            const exportAssets = await prepareExportAssets(exportHtmlMediaFolderPath);
            const themeCss = (typeof viewerThemeCss === "string" && viewerThemeCss.trim() !== "")
                ? viewerThemeCss
                : defaultViewerTheme;
            await fs.promises.writeFile(exportHtmlFullPath, exportHtmlTemplate(
                rootVars,
                themeCss,
                exportHtmlContent,
                exportAssets
            ));
            return {"success": true};
        } catch (e) {
            console.log(e);
            return {"success": false, "message": e.name};
        }
    });
};
