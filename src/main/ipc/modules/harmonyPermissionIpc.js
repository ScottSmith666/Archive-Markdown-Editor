import {ipcMain, systemPreferences, app} from "electron";

export const harmonyPermissionIpc = () => {
    ipcMain.handle("get-rw-permission", async (event) => {
        // 如果是鸿蒙系统，则申请用户文档、下载和桌面的读写权限（查-获一体，既可以获取权限，也可以检查是否获取权限）
        if (process.platform === "openharmony") {
            const documentsPath = app.getPath('documents');
            const downloadsPath = app.getPath('downloads');
            const desktopPath = app.getPath('desktop');
            let isGetPasteboardPermission = await systemPreferences.requestSystemPermission('pasteboard');
            let isGetDocumentsPathRwPermission = await systemPreferences.requestDirectoryPermission(documentsPath);
            let isGetDownloadPathRwPermission = await systemPreferences.requestDirectoryPermission(downloadsPath);
            let isGetDesktopPathRwPermission = await systemPreferences.requestDirectoryPermission(desktopPath);
            console.log(isGetPasteboardPermission, isGetDocumentsPathRwPermission, isGetDownloadPathRwPermission, isGetDesktopPathRwPermission);
            return isGetPasteboardPermission && isGetDocumentsPathRwPermission && isGetDownloadPathRwPermission && isGetDesktopPathRwPermission;
        } else {
            return true;
        }
    });

    ipcMain.handle("get-os",  (event) => process.platform);
};
