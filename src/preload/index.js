import {contextBridge, ipcRenderer, webUtils} from 'electron';

// Custom APIs for renderer
const api = {
    'docLoaderPreload': {
        docLoader: (fileName) => ipcRenderer.invoke('doc-loader', fileName),
    },
    'openURLPreload': {
        openURL: (url) => ipcRenderer.send('open-url', url),
    },
    'loadLangPreload': {
        loadLang: () => ipcRenderer.invoke('get-system-lang'),
    },
    'sqliteDataManPreload': {
        getRecentOpenedHistory: () => ipcRenderer.invoke('get-recent-opened-history'),
        setRecentOpenedHistory: (fileName, filePath, openTime) => ipcRenderer.invoke('set-recent-opened-history', fileName, filePath, openTime),
        deleteRecentOpenedHistory: (hsId) => ipcRenderer.invoke('delete-recent-opened-history', hsId),
    },
    "clipboardPreload": {
        mediaPaster: (errorMsg) => ipcRenderer.invoke('media-paster', errorMsg),
    },
    'fileManPreload': {
        activateOpenFileDialog: (title, content) => ipcRenderer.invoke('activate-open-file-dialog', title, content),
        loadFileContent: (filePath, content) => ipcRenderer.invoke('load-file-content', filePath, content),
        loadEncryptedMdzFileContent: (filePath, password) => ipcRenderer.invoke('load-encrypted-mdz-content', filePath, password),
        cleanMdzFolder: (cleanPath) => ipcRenderer.invoke('clean-mdz-folder', cleanPath),
        saveFileInMdz: (title, filePathOrURL) => ipcRenderer.send('save-file-in-mdz', title, filePathOrURL),
        getSavePath: (title, btLabel) => ipcRenderer.invoke('activate-save-file-dialog', title, btLabel),
        makeMdzDirectory: (purePath, pureFileName) => ipcRenderer.invoke('make-mdz-directory', purePath, pureFileName),
        makeMdMediaDirectory: (purePath, pureFileName) => ipcRenderer.invoke('make-md-media-directory', purePath, pureFileName),
        copyMdzMediaFiles: (filePathArray) => ipcRenderer.invoke('copy-mdz-media-files', filePathArray),
        defaultOpenFile: (callback) => ipcRenderer.on('default-open-file', (event, value) => callback(value)),
        // fileEncoding：这次写入用的字符集编码。「保存」传这个文件打开时的编码，
        // 「另存为」传弹窗里选的编码；不传主进程按 UTF-8 落盘
        saveFileContent: (purePath, pureFileName, content, ext, fileEncoding) => ipcRenderer.invoke('save-file-content', purePath, pureFileName, content, ext, fileEncoding),
        // 字符集编码：候选清单（iconv-lite 支持的全部编码）、当前固化的打开编码、勾选后写库
        getFileEncodingCandidates: () => ipcRenderer.invoke('get-file-encoding-candidates'),
        getFileOpenEncoding: () => ipcRenderer.invoke('get-file-open-encoding'),
        setFileOpenEncoding: (encoding) => ipcRenderer.invoke('set-file-open-encoding', encoding),
        compressToMdz: (purePath, pureFileName, password, backupOldMdz) => ipcRenderer.invoke('compress-to-mdz', purePath, pureFileName, password, backupOldMdz),
        getMdzMediaList: (mediaHomePath) => ipcRenderer.invoke('get-media-list-in-mdz', mediaHomePath),
        getFileBuffer: (filePath, isXlsx = false) => ipcRenderer.invoke('get-file-buffer', filePath, isXlsx),
        getFileAsText: (filePath) => ipcRenderer.invoke('get-file-as-txt', filePath),
        getFileProperties: (filePath) => ipcRenderer.invoke('get-file-properties', filePath),
        openFileDirectory: (filePath) => ipcRenderer.invoke('open-file-directory', filePath),
        deleteMediaInMdz: (mediaPath) => ipcRenderer.invoke('delete-media-in-mdz', mediaPath),
        importMediaIntoMdz: (title, destinationPath, errorMsg) => ipcRenderer.invoke('import-media-into-mdz', title, destinationPath, errorMsg),
    },
    'exportPreload': {
        getExportNameAndFolder: (type, title, failed) => ipcRenderer.invoke('get-export-name-and-folder', type, title, failed),
        // viewerThemeCss：当前预览区主题的CSS本体（和 exportToPdf 的 themeCss 同一来源），
        // 让导出的HTML和屏幕上、PDF里是同一套观感；内置主题与用户自建主题都能带上
        setFinishedExportFiles: (copyPasteMediaPathArray, exportHtmlFullPath, exportHtmlMediaFolderPath, exportHtmlContent, viewerThemeCss) => {
            return ipcRenderer.invoke('set-finished-export-files', copyPasteMediaPathArray, exportHtmlFullPath, exportHtmlMediaFolderPath, exportHtmlContent, viewerThemeCss);
        },
        // 导出PDF：正文必须先在渲染进程净化过，这里只是把已经净化好的HTML交给主进程去印
        exportToPdf: (htmlContent, pdfOptions, exportPdfFullPath, themeCss) => {
            return ipcRenderer.invoke('export-pdf', htmlContent, pdfOptions, exportPdfFullPath, themeCss);
        },
        // 导出PDF（HarmonyOS 专用）：那边没有 printToPDF 后端，主进程换成逐页抓图再拼PDF。
        // 交给哪条链路由渲染进程按 harmonyOSPermsStore.isHarmonyOS 决定（见 App.vue）
        exportToPdfOnHarmony: (htmlContent, pdfOptions, exportPdfFullPath, themeCss) => {
            return ipcRenderer.invoke('export-pdf-harmony', htmlContent, pdfOptions, exportPdfFullPath, themeCss);
        },
    },
    'confirmPreload': {
        onAskForClose: (callback) => ipcRenderer.on('ask-for-close', callback),
        confirmClose: (canClose, mdzPaths) => ipcRenderer.send('confirm-close', canClose, mdzPaths),
        tryClose: () => ipcRenderer.send('try-close'),
    },
    'permissionsPreload': {
        getPermissions: (callback) => ipcRenderer.invoke('get-rw-permission'),
        getOS: () => ipcRenderer.invoke('get-os'),
        // 查「本机至少发起过一次权限请求」的闩：没闩时查权限必弹系统面板，渲染端据此挡住启动自检
        getPermsFirstRequested: () => ipcRenderer.invoke('get-harmony-perms-first-requested'),
        // 拒授权后系统面板不会再次弹出，只能引导用户去系统设置手动放行
        openAppInfoEntry: () => ipcRenderer.invoke('open-harmony-app-info-entry'),
    },
    'windowManPreload': {
        getWindowWhAndPos: () => ipcRenderer.invoke('get-window-wh-and-pos'),
        setWindowWhAndPos: (whXyArray) => ipcRenderer.send('set-window-wh-and-pos', whXyArray),
    },
    'themesManPreload': {
        getViewerTheme: (themeName) => ipcRenderer.invoke('get-viewer-theme', themeName),
        getViewerThemePreview: (themeName) => ipcRenderer.invoke('get-viewer-theme-preview', themeName),
        // 以下四个通道给「主题编辑器」工具页用。readViewerThemeCss 是严格读取
        // （读不到就报失败，不像 getViewerTheme 那样落回 default），
        // 自定义主题的枚举/存盘/删除都只认 viewer-theme.<名字>.css 这一种文件
        readViewerThemeCss: (themeName) => ipcRenderer.invoke('read-viewer-theme-css', themeName),
        getAllCustomViewerThemeName: () => ipcRenderer.invoke('get-all-custom-viewer-theme-name'),
        saveViewerTheme: (themeName, themeCss) => ipcRenderer.invoke('save-viewer-theme', themeName, themeCss),
        deleteViewerTheme: (themeName) => ipcRenderer.invoke('delete-viewer-theme', themeName),
    },
    'appVersionPreload': {
        getAppVersion: () => ipcRenderer.invoke('get-app-version'),
    },
    // 拖放打开文件：File 对象只能留在渲染进程里，取它的绝对路径必须走 webUtils
    // （Electron 33 起 File.path 这个私有属性已经没有了）
    'fileDropPreload': {
        getPathForFile: (file) => webUtils.getPathForFile(file),
    },
};

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
    try {
        // AME内部文件（about、usage等）加载
        contextBridge.exposeInMainWorld('docLoaderPreload', api.docLoaderPreload);
        // 用外部默认浏览器打开链接
        contextBridge.exposeInMainWorld('openURLPreload', api.openURLPreload);
        // Sqlite数据读写
        contextBridge.exposeInMainWorld('sqliteDataManPreload', api.sqliteDataManPreload);
        // 文件管理相关
        contextBridge.exposeInMainWorld('fileManPreload', api.fileManPreload);
        // 导出相关
        contextBridge.exposeInMainWorld('exportPreload', api.exportPreload);
        // 关闭前确认
        contextBridge.exposeInMainWorld('confirmPreload', api.confirmPreload);
        // 加载语言
        contextBridge.exposeInMainWorld('loadLangPreload', api.loadLangPreload);
        // 剪切板相关
        contextBridge.exposeInMainWorld('clipboardPreload', api.clipboardPreload);
        // 权限申请相关（仅鸿蒙系统）
        contextBridge.exposeInMainWorld('permissionsPreload', api.permissionsPreload);
        // 加载窗口属性
        contextBridge.exposeInMainWorld('windowManPreload', api.windowManPreload);
        // 加载主题
        contextBridge.exposeInMainWorld('themesManPreload', api.themesManPreload);
        // 获得app版本
        contextBridge.exposeInMainWorld('appVersionPreload', api.appVersionPreload);
        // 拖放打开文件
        contextBridge.exposeInMainWorld('fileDropPreload', api.fileDropPreload);
    } catch (error) {
        console.error(error);
    }
} else {
    window.api = api;
}
