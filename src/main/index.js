import {app, dialog, Tray} from "electron";
import path from "path";
import {ipc} from "./ipc";
import {menu, trayMenu} from "./menu";
import {mainWindow} from "./window";
import {revealMainAfterSplash, splashWindow} from "./window/splash";
import os from "os";
import fs from "fs";
import {builtinViewerThemes} from "./themes/default-viewer-theme";
import {registerMediaProtocolHandler, registerPrivilegedSchemes} from "./media-protocol";

let Sqlite3;
let tray;

// 自定义协议必须在 app.whenReady() 之前声明为特权协议，否则窗口创建之后再注册不生效
registerPrivilegedSchemes();

if (!app.isPackaged) {
    // 在开发环境
    Sqlite3 = process.platform === 'openharmony'
        ? require(path.join(__dirname, `..${path.sep}..${path.sep}node_modules${path.sep}better-sqlite3`))
        : require("better-sqlite3");
} else {
    // 在生产环境
    const unpackedRoot = path.join(process.resourcesPath, 'app.asar.unpacked');
    Sqlite3 = process.platform === 'openharmony'
        ? require(path.join(__dirname, `..${path.sep}..${path.sep}node_modules${path.sep}better-sqlite3`))
        : require(path.join(unpackedRoot, `node_modules${path.sep}better-sqlite3`));
}

// 内置预览区主题落盘：一主题一个 viewer-theme.<主题名>.css，内容就是
// src/main/themes/default-viewer-theme.js 里那份常量。只在文件不存在时写，所以用户改过的主题
// 不会被覆盖回去；删掉的会在下次启动重新落回来（与原来 viewer-theme.default.css 的行为一致）。
// 之后 app内预览、导出PDF的打印页、导出HTML、设置页示例预览取的都是这些磁盘文件，
// 用户在「前往自定义主题...」里自建的主题和内置主题走的是同一条路（见 ipc/modules/themesIpc.js）
const writeMissingBuiltinViewerThemes = (themesDirPath) => {
    for (let themeName of Object.keys(builtinViewerThemes)) {
        let themeFile = path.join(themesDirPath, `viewer-theme.${themeName}.css`);
        if (!fs.existsSync(themeFile)) {
            fs.writeFileSync(themeFile, builtinViewerThemes[themeName], "utf8");
        }
    }
};

let main;
let splash;
let firstLaunch = true;
// 当应用启动前双击文件时，app.on("open-file")会比app.whenReady()先运行
// 因此设置了这个全局变量，以备储存打开文件的路径
let globalFilePath;
if (process.platform === 'darwin' || process.platform === 'openharmony') {
    // macOS平台双击文件类型打开默认应用
    app.on("open-file", (event, filePath) => {
        event.preventDefault();
        console.log("打开的文件路径", filePath);
        if (main && main.webContents) {
            // 针对HarmonyOS，不管是冷启动还是热启动，app.whenReady()永远比app.on("open-file")先启动
            if (process.platform === 'openharmony') {
                if (!firstLaunch) {
                    main.webContents.send("default-open-file", filePath);
                } else {
                    globalFilePath = filePath;
                }
            } else {
                // 如果窗口准备就绪，就发送打开文件信号
                // 针对热启动
                main.webContents.send("default-open-file", filePath);
            }
        } else {
            // 当应用启动前（即冷启动）双击文件时，app.on("open-file")会比app.whenReady()先运行
            // 因此先把文件路径存进一个全局变量
            globalFilePath = filePath;
        }
    });
}

// 应用单实例，将多余的实例杀掉，并将参数自动传递给已存在的实例
const gotTheLock = app.requestSingleInstanceLock();
if (!gotTheLock) {  // 当前打开多个实例
    app.quit();
} else {
    app.on('second-instance', (event, commandLine) => {
        let fPath;
        for (let i = 0; i < commandLine.length; i++) {
            let arg = commandLine[i];
            if (arg.indexOf("--direct-open-file=") !== -1) {
                // 将获得的路径传入全局变量
                fPath = arg.replace("--direct-open-file=", "").replaceAll("\\", "/");
                break;
            }
        }
        if (fPath && main) {
            if (main.isMinimized()) {
                main.restore();
            }
            main.focus();
            main.webContents.send("default-open-file", fPath);
        }
    });

    app.whenReady().then(() => {
        const unpackedRoot = path.join(process.resourcesPath, 'app.asar.unpacked');
        // 托盘只有 ~22px，用小尺寸专用档 icon_tray.png（字形加粗、拉链收成一条带），
        // 大档 icon.png 在托盘尺寸下细笔画会被灰链切断而糊掉
        let trayIconPath = process.platform === "openharmony"
            ? path.join(__dirname, `..${path.sep}..${path.sep}resources${path.sep}icon_tray.png`)
            : (
                !app.isPackaged
                    ? path.join(__dirname, `..${path.sep}..${path.sep}resources${path.sep}icon_tray.png`)
                    : path.join(unpackedRoot, `resources`, `icon_tray.png`)
            );
        tray = new Tray(trayIconPath);
        tray.setContextMenu(trayMenu());
        // 创建一个Sqlite连接
        let settings_dir_path = process.platform === 'openharmony'
            ? path.join(app.getPath('appData'), ".ame_conf")  // 鸿蒙系统只能存在appData目录内，其他地方没有权限
            : path.join(os.homedir(), ".ame_conf");  // 其它系统内，配置文件置于$HOME目录的.ame_conf隐藏文件夹内
        try {
            const stats = fs.statSync(settings_dir_path);
            if (!stats.isDirectory()) {  // 确认路径存在，但不是文件夹
                dialog.showMessageBox({
                    type: 'error',  // 图标类型: info, error, question, none
                    title: 'AME启动出错',
                    message: `路径“${ os.homedir() }”内有“.ame_conf”文件残留，请将它删除，否则AME无法启动！`,  // 主内容
                    buttons: ['退出AME'] // 按钮文字数组
                }).then(result => {
                    if (result.response === 0) {
                        app.quit();
                    }
                });
            }

            const themeStats = fs.statSync(path.join(settings_dir_path, "themes"));
            if (themeStats.isDirectory()) {  // 确认主题路径存在
                writeMissingBuiltinViewerThemes(path.join(settings_dir_path, "themes"));
            }
        } catch (e) {  // 没有该路径，就创建文件夹
            fs.mkdirSync(path.join(settings_dir_path, "themes"), { recursive: true });
            // 生成内置主题
            writeMissingBuiltinViewerThemes(path.join(settings_dir_path, "themes"));
        }

        menu();

        ipc(Sqlite3, path.join(settings_dir_path, "ame.sqlite"));

        // 命令行参数指定文件路径（仅支持绝对路径）打开文件
        // 也是设置Windows和Linux默认打开的方法
        // --direct-open-file=/path/to/file.md(z)
        let args = process.argv;
        for (let i = 0; i < args.length; i++) {
            let arg = args[i];
            if (arg.indexOf("--direct-open-file=") !== -1) {
                // 将获得的路径传入全局变量
                globalFilePath = arg.replace("--direct-open-file=", "");
                break;
            }
        }

        // 协议处理器必须在创建窗口之前注册，否则首页与首屏媒体请求会直接失败
        registerMediaProtocolHandler();

        // 启动屏：先把屏幕正中那块小无边框窗亮出来，它自己停留 2 秒后让位。
        // 必须在主窗口之前创建，才能盖住主界面（Vue + Monaco）初始化那段白屏等待；
        // 也必须在 registerMediaProtocolHandler() 之后，它和主窗口一样走应用外壳协议
        splash = splashWindow();

        // 有启动屏接管首屏时，主窗口不再在 ready-to-show 里自己显示
        main = mainWindow(Sqlite3, path.join(settings_dir_path, "ame.sqlite"), !splash);

        // 启动屏到点 + 主窗口首帧就绪，两者都满足才显示主窗口并关掉启动屏
        revealMainAfterSplash(main, splash);

        // 针对冷启动打开文件
        main.webContents.on('did-finish-load', () => {
            firstLaunch = false;
            if (globalFilePath) {
                main.webContents.send("default-open-file", globalFilePath.replaceAll("\\", "/"));
                globalFilePath = null;
            }
        });
    });
}

app.on("window-all-closed", () => {
    app.quit();
});
