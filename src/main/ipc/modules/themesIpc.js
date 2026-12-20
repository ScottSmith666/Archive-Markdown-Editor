import {app, ipcMain} from "electron";
import path from "path";
import os from "os";
import fs from "fs";
import {rootVars} from "../../themes/root_vars";
import {builtinViewerThemes} from "../../themes/default-viewer-theme";

let themesDir = (process.platform === 'openharmony'
    ? path.join(app.getPath('appData'), ".ame_conf", "themes")  // 鸿蒙系统只能存在appData目录内，其他地方没有权限
    : path.join(os.homedir(), ".ame_conf", "themes"));  // 其它系统内，配置文件置于$HOME目录的.ame_conf隐藏文件夹内

let themeFilePath = (themeName, themeType) =>
    path.join(themesDir, `${themeType}-theme.${themeName}.${themeType === 'viewer' ? 'css' : 'json'}`);

// 内置预览区主题名，来自 src/main/themes/default-viewer-theme.js 里那份汇总表，
// 与启动时落盘的 viewer-theme.<名字>.css 一一对应。自定义主题不许撞这些名字：
// 撞名等于把内置CSS覆盖掉，而且Windows下文件名不分大小写，"Vue" 和 "vue" 本来就是同一个文件，
// 所以比较一律先转小写
const builtinViewerThemeNames = Object.keys(builtinViewerThemes);

const isBuiltinViewerThemeName = (themeName) =>
    builtinViewerThemeNames.some((name) => name.toLowerCase() === String(themeName).toLowerCase());

// 主题名会被拼进文件名 viewer-theme.<名字>.css，这里把字符集卡死成「字母或数字开头，
// 后接字母数字与 . _ -，最长64个字符」：路径分隔符、冒号、盘符全都进不来，
// ../ 这类穿越自然也拼不出来。渲染端传的字符串一律先过这一关再落盘
const THEME_NAME_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/;

const badThemeName = (themeName) => (typeof themeName !== "string" || !THEME_NAME_PATTERN.test(themeName));

// 取某个名字的预览区主题CSS：只认磁盘上的 viewer-theme.<名字>.css。
// 内置主题在启动时已经全部落盘（见 src/main/index.js 的 writeMissingBuiltinViewerThemes），
// 用户在「主题编辑器」里自建的主题也是同一份文件，两者这里没有区别。
// 名字没对上（或根本不成形）就落回 default 那份文件，与内置主题扩充前完全一致。
const readViewerThemeCss = async (themeName) => {
    if (badThemeName(themeName)) {
        // 名字根本不成形（含路径分隔符、盘符、空串……）就不去拼那个路径，直接用default兜底。
        // 主题名一路从渲染端的设置里来，这里是它进 path.join 前的最后一道闸
        console.error(`bad viewer theme name: ${String(themeName).slice(0, 80)}`);
        return await fs.promises.readFile(themeFilePath("default", "viewer"), "utf8");
    }
    try {
        return await fs.promises.readFile(themeFilePath(themeName, "viewer"), "utf8");
    } catch (e) {
        console.error(e);
        return await fs.promises.readFile(themeFilePath("default", "viewer"), "utf8");
    }
};

export const themesIpc = () => {
    ipcMain.handle("get-viewer-theme", async (event, themeName) => readViewerThemeCss(themeName));

    // 设置页「预览区主题设置」右侧那份示例预览要一次性拿到两样东西：主题CSS（和app内预览、
    // 导出PDF、导出HTML取的是同一个文件）与打印页/导出HTML注入的公共 :root（示例里有
    // markdown-alert，缺了那几个变量就是裸色）。主题自己的强调色写在各主题CSS的 :root 里，
    // 注入顺序是公共变量在前、主题CSS在后，所以主题一定盖得过兜底值
    ipcMain.handle("get-viewer-theme-preview", async (event, themeName) => {
        return {
            "themeCss": await readViewerThemeCss(themeName),
            "rootVars": rootVars,
        };
    });

    // ===== 以下四个通道为「主题编辑器」工具页服务 =====
    // 与上面的 get-viewer-theme 不同，这里的读取是「严格」的：读不到就报失败，
    // 绝不悄悄落回 default 那份。否则编辑器会把内置主题当成用户自己的自定义主题来改

    // 严格读取单个主题的CSS：{success, css} / {success: false, message}
    ipcMain.handle("read-viewer-theme-css", async (event, themeName) => {
        if (badThemeName(themeName)) {
            return {"success": false, "message": "BAD_THEME_NAME"};
        }
        try {
            return {"success": true, "css": await fs.promises.readFile(themeFilePath(themeName, "viewer"), "utf8")};
        } catch (e) {
            return {"success": false, "message": `${e.name}: ${e.message}`};
        }
    });

    // 「管理」下拉框的数据源：磁盘上的预览区主题减掉内置那批，只列用户自己存下来的
    ipcMain.handle("get-all-custom-viewer-theme-name", async () => {
        let fullFileList = [];
        try {
            fullFileList = fs.readdirSync(themesDir);
        } catch (e) {
            // 主题目录还没建出来（首启动、或鸿蒙下没有权限）时按「还没有自定义主题」处理
            return [];
        }
        return fullFileList
            .filter((file) => file.startsWith("viewer-theme.") && file.endsWith(".css"))
            .map((file) => file.slice("viewer-theme.".length, -".css".length))
            .filter((name) => name !== "" && !isBuiltinViewerThemeName(name))
            .sort((nameLeft, nameRight) => nameLeft.localeCompare(nameRight));
    });

    // 存成 viewer-theme.<名字>.css：同名即覆盖（从「管理」里载入再改回来保存，就是编辑流程本身）
    ipcMain.handle("save-viewer-theme", async (event, themeName, themeCss) => {
        if (badThemeName(themeName)) {
            return {"success": false, "message": "BAD_THEME_NAME"};
        }
        if (isBuiltinViewerThemeName(themeName)) {
            return {"success": false, "message": "BUILT_IN_THEME_NAME"};
        }
        if (typeof themeCss !== "string") {
            return {"success": false, "message": "BAD_THEME_CSS"};
        }
        try {
            await fs.promises.mkdir(themesDir, {recursive: true});
            await fs.promises.writeFile(themeFilePath(themeName, "viewer"), themeCss, "utf8");
            return {"success": true, "message": "保存成功"};
        } catch (e) {
            return {"success": false, "message": `${e.name}: ${e.message}`};
        }
    });

    // 删的永远是单个 .css 文件（校验过名字、拼不出目录），不带 recursive
    ipcMain.handle("delete-viewer-theme", async (event, themeName) => {
        if (badThemeName(themeName)) {
            return {"success": false, "message": "BAD_THEME_NAME"};
        }
        if (isBuiltinViewerThemeName(themeName)) {
            return {"success": false, "message": "BUILT_IN_THEME_NAME"};
        }
        try {
            await fs.promises.rm(themeFilePath(themeName, "viewer"), {force: true});
            return {"success": true, "message": "删除成功"};
        } catch (e) {
            return {"success": false, "message": `${e.name}: ${e.message}`};
        }
    });

    ipcMain.handle("get-all-theme-name", async (event, themeType) => {
        // themeType的值分为："viewer"和"editor"，分别对应：viewer-theme.xxx.css和editor-theme.xxx.json
        let fullFileList = fs.readdirSync(themesDir);
        return fullFileList.filter(file => {
            return file.startsWith(`${themeType}-theme.`);
        });
    });
};
