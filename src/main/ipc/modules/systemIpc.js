import {app, ipcMain} from "electron";
import {openExternalSafe} from "../../external-url";

// 操作系统相关：把外链交给系统默认程序、探测系统语言以挑选 i18n 包
export const systemIpc = () => {
    ipcMain.on('open-url', (event, url) => {
        // URL 来自渲染端，源头是 markdown 正文里的链接，必须过协议白名单才能交给系统
        openExternalSafe(url);
    });

    ipcMain.handle('get-system-lang', (event) => {
        // 检测操作系统的语言设置并返回
        let locale = process.platform === 'openharmony'
            ? app.getPreferredSystemLanguages()[0]
            : app.getLocale();
        if (['zh-CN', 'zh', 'zh-Hans'].includes(locale)) {
            // 加载简体中文
            return 'zh-CN';
        } else if (['zh-TW', 'zh-HK', 'zh-MO', 'zh-Hant'].includes(locale)) {
            // 这些地区统一加载繁体中文
            return 'zh-TW';
        } else if (locale.startsWith('en')) {
            return 'en';
        } else {
            // 其他语言，默认英文
            return 'en';
        }
    });
};
