import {ipcMain} from "electron";
import path from "path";
import fs from "fs";
import {docRootPath} from "./env";

// 内置文档（使用指南、Markdown/LaTeX/Mermaid 语法教程、关于页）的正文读取。
// 这些 md 随应用打包，不是用户文件，所以单独一条通道按 docName 取，不走文件打开那套权限与历史记录。
export const docIpc = () => {
    ipcMain.handle("doc-loader", async (event, fileName) => {
        const filePath = docRootPath + path.sep + fileName + '.md';
        try {
            let docContent = await fs.promises.readFile(filePath, 'utf8');
            return {success: true, content: docContent, root: docRootPath + path.sep + 'media'};
        } catch (e) {
            return {success: false, message: (e.name + ": " + e.message)};
        }
    });
};
