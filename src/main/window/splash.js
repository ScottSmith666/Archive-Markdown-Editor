import {app, BrowserWindow} from "electron";
import path from "path";
import {APP_SHELL_PROTOCOL} from "../media-protocol";

// 启动屏最短停留时长：从启动屏画出来开始计时，到点且主窗口首帧就绪才放行。
// 只有 2 秒，作用是盖住主窗口（Vue + Monaco）那一段白屏等待，不是给用户的进度页
const SPLASH_DURATION_MS = 2000;
// 兜底上限：主窗口迟迟不 ready（渲染进程崩了、协议出错）时也不能把人永久关在启动屏外面
const SPLASH_MAX_WAIT_MS = 10000;

const SPLASH_WIDTH = 560;
const SPLASH_HEIGHT = 340;

// 启动屏自身的窗口。刻意做到最小权限：不给 preload、不给菜单、不给任何交互能力，
// 版本号由主进程加载完成后单向注入（见 splash.html 里的 __AME_SPLASH_SET_VERSION__）
export const splashWindow = () => {
    const splash = new BrowserWindow({
        width: SPLASH_WIDTH,
        height: SPLASH_HEIGHT,
        // 无边框 + 固定尺寸 + 屏幕正中：启动屏不该有可拖动的标题栏，也不该出现在任务栏里
        frame: false,
        useContentSize: true,
        center: true,
        resizable: false,
        movable: false,
        minimizable: false,
        maximizable: false,
        fullscreenable: false,
        skipTaskbar: true,
        autoHideMenuBar: true,
        show: false,
        backgroundColor: "#f7fafd",
        webPreferences: {
            sandbox: true,
            contextIsolation: true,
            nodeIntegration: false,
            // show:false 时不打开这个，ready-to-show 不会触发，Chromium 也不保证有渲染源
            paintWhenInitiallyHidden: true,
            // 这里刻意不配 preload：启动屏不需要 IPC，主窗口能做的事它一件都做不了
        },
    });

    splash.webContents.setWindowOpenHandler(() => ({action: "deny"}));
    splash.webContents.on("will-navigate", (event) => event.preventDefault());

    // 与主窗口同一套加载口径：electron-vite dev 走开发服务器，否则走应用外壳协议。
    // 不能用 loadFile：splash.html 要经 ame-splash-logo 插件内联 logo，产物只存在于渲染产物目录
    const splashUrl = (!app.isPackaged && process.env["ELECTRON_RENDERER_URL"])
        ? `${process.env["ELECTRON_RENDERER_URL"]}/splash.html`
        : `${APP_SHELL_PROTOCOL}://bundle/splash.html`;

    splash.webContents.once("did-finish-load", () => {
        if (splash.isDestroyed()) {
            return;
        }
        // 版本号只有 package.json 一份来源（app.getVersion()），由这里注入，页面自己不抄
        splash.webContents.executeJavaScript(
            `window.__AME_SPLASH_SET_VERSION__(${JSON.stringify(app.getVersion())})`
        ).catch(() => {
            // 注入失败最多是版本那行空着，不该影响启动屏显示，更不该拦住主窗口放行
        });
    });

    splash.once("ready-to-show", () => {
        splash.show();
    });

    splash.loadURL(splashUrl).catch(() => {
        // 加载失败交给 revealMainAfterSplash 的 did-fail-load 兜底，这里不重复处理
    });

    return splash;
};

// 接管主窗口的“第一次显示”：启动屏到点 + 主窗口首帧就绪，两个条件都满足才放行，
// 放行后立刻关掉启动屏。只在 mainWindow 传了 showOnReady=false 时调用
export const revealMainAfterSplash = (main, splash) => {
    if (!splash || splash.isDestroyed()) {
        return;
    }
    let splashElapsed = false;
    let mainReady = false;
    let revealed = false;

    const reveal = () => {
        if (revealed) {
            return;
        }
        revealed = true;
        // 启动阶段为了让隐藏的主窗口不被降频而关掉了节流，放行后恢复默认
        if (!main.isDestroyed()) {
            main.webContents.setBackgroundThrottling(true);
            main.show();
            main.focus();
        }
        if (!splash.isDestroyed()) {
            splash.close();
        }
    };

    const check = () => {
        if (splashElapsed && mainReady) {
            reveal();
        }
    };

    // 隐藏窗口会被 Chromium 降频，不关掉的话主界面的启动会被这 2 秒拖得更久
    main.webContents.setBackgroundThrottling(false);

    main.once("ready-to-show", () => {
        mainReady = true;
        check();
    });

    setTimeout(() => {
        splashElapsed = true;
        check();
    }, SPLASH_DURATION_MS);

    setTimeout(reveal, SPLASH_MAX_WAIT_MS);

    // 启动屏自己出问题时立刻放行，它挡路的成本远高于少一块启动动画
    splash.webContents.on("did-fail-load", () => {
        splashElapsed = true;
        check();
    });
    // 用户提前把启动屏关掉（比如 Alt+F4）也不该连主界面都看不着
    splash.on("closed", () => {
        splashElapsed = true;
        check();
    });
    main.on("closed", () => {
        if (!splash.isDestroyed()) {
            splash.destroy();
        }
    });
};
