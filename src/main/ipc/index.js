import {SqliteMan} from "../sqlite-man";
import {Dialogs} from "../dialogs";
import {sqliteIpc} from "./modules/sqliteipc.js";
import {harmonyPermissionIpc} from "./modules/harmonyPermissionIpc.js";
import {themesIpc} from "./modules/themesIpc";
import {appVersionIpc} from "./modules/appVersionIpc";
import {exportIpc} from "./modules/exportIpc";
import {fileIpc} from "./modules/fileIpc";
import {mdzIpc} from "./modules/mdzIpc";
import {mediaIpc} from "./modules/mediaIpc";
import {docIpc} from "./modules/docIpc";
import {systemIpc} from "./modules/systemIpc";
import {exportPdfIpc} from "../print";
import {exportPdfHarmonyIpc} from "../print/harmony_pdf";

// ipc 入口只做装配：建库、建对话框对象，再把各功能域的注册函数依次叫起来。
// 每个通道（ipcMain.handle/on 的 channel 名）都在 ./modules 下的同名功能域里注册，
// 本文件不再挂具体实现——通道与 preload 的对应关系不变，只是位置挪了。
export const ipc = (Sqlite3, dbPath) => {
    const sqliteMan = new SqliteMan(Sqlite3, dbPath);
    sqliteMan.init();  // 检查相关sqlite表是否存在，如不存在就新建

    const dialogs = new Dialogs();

    // 打开/保存对话框、文件与mdz内容读取、文件写入、xlsx与纯文本读取
    fileIpc(dialogs, sqliteMan);

    // mdz包本身：建目录、拷媒体、清理、压缩、包内另存
    mdzIpc(dialogs);

    // 媒体：剪贴板粘贴、列表、导入、删除
    mediaIpc(dialogs);

    // 内置文档（使用指南、语法教程、关于页）
    docIpc();

    // 系统相关：外链交给默认程序、探测系统语言
    systemIpc();

    // sqlite ipc
    sqliteIpc(Sqlite3, dbPath);

    // get harmony os permissions（要读写 sqlite 里的「已发起过请求」闩，传 sqliteMan）
    harmonyPermissionIpc(sqliteMan);

    // get themes
    themesIpc();

    // get app version
    appVersionIpc();

    // export
    exportIpc(dialogs);

    // export pdf
    exportPdfIpc();

    // export pdf（HarmonyOS 专用：移植版没有 printToPDF 后端，走逐页抓图自己拼PDF）
    exportPdfHarmonyIpc();
};
