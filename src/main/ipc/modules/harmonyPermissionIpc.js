import {ipcMain, systemPreferences, BrowserWindow} from "electron";

// HarmonyOS 的4项必需权限。移植层的 systemPreferences 没有「只查不弹」的接口，
// 而目录权限本身就有按名字申请的枚举值，所以这里一律走 requestSystemPermission。
// 不再用 requestDirectoryPermission(app.getPath(...))：沙箱路径和用户真正授权的目录对不上，
// 会出现「系统面板点了同意、promise 仍然 resolve false」。
const REQUIRED_PERMISSIONS = [
    "pasteboard",
    "user-document-dir",
    "user-download-dir",
    "user-desktop-dir",
];

// 「本机至少发起过一次权限请求」的闩，存在 AME_SETTINGS 里。
// 移植层文档保证：已请求过的权限再调 request* 不会再弹系统面板，只返回现有状态。
// 这一行 KV 的作用是把「从未请求」（必弹面板）从「已拒绝」（静默 false）里区分出来，
// 渲染端启动时只有闩已置位才敢去查权限。
const HARMONY_PERMS_FIRST_REQUESTED_KEY = "harmony_perms_first_requested";
const HARMONY_PERMS_REQUESTED_VALUE = "1";

// 授权面板要挂在一个可见窗口上当宿主。宿主都没有时面板弹不出来，这种请求不能算数，
// 不能拿它去置闩——否则之后每次启动的静默复查都会稳定读到 false，用户被永久锁死。
const hasVisibleWindow = () => {
    return BrowserWindow.getAllWindows().some((win) => !win.isDestroyed() && win.isVisible());
};

export const harmonyPermissionIpc = (sqliteMan) => {
    ipcMain.handle("get-rw-permission", async (event) => {
        // 申请HarmonyOS的4项必需权限（查-获一体：已授权的静默返回 true，缺项才弹系统面板）
        if (process.platform !== "openharmony") {
            return true;
        }
        const hadVisibleWindow = hasVisibleWindow();
        const grantedList = [];
        for (const permission of REQUIRED_PERMISSIONS) {
            try {
                // 逐项 try/catch：某一项接口异常只算这一项没拿到。
                // 不能整条 invoke reject——渲染端的 catch 只会笼统记成「全部未授权」，看不出坏在哪一项
                grantedList.push(await systemPreferences.requestSystemPermission(permission) === true);
            } catch (e) {
                console.error(`[harmony-perms] 请求权限 ${permission} 异常：`, e);
                grantedList.push(false);
            }
        }
        // 逐项结果一律落日志：判定翻车时能一眼看出是接口没给 true，还是权限名字取错了
        console.log(`[harmony-perms] ${REQUIRED_PERMISSIONS
            .map((permission, index) => `${permission}=${grantedList[index]}`).join(" ")}`);
        const isAllGranted = grantedList.every(Boolean);  // every 出来的是真布尔，渲染端才敢按 === true 判
        if (hadVisibleWindow
            && sqliteMan.getSetting(HARMONY_PERMS_FIRST_REQUESTED_KEY) !== HARMONY_PERMS_REQUESTED_VALUE) {
            // 拒授权也要置闩：置闩之后每次启动的复查才是静默且准确的，也才知道该引导用户去系统设置
            sqliteMan.setSetting(HARMONY_PERMS_FIRST_REQUESTED_KEY, HARMONY_PERMS_REQUESTED_VALUE);
        }
        return isAllGranted;
    });

    // 查闩：渲染端靠它决定「这次能不能安全地查权限」。非鸿蒙直接当作可以查，那边根本没有系统面板
    ipcMain.handle("get-harmony-perms-first-requested", (event) => {
        if (process.platform !== "openharmony") {
            return true;
        }
        return sqliteMan.getSetting(HARMONY_PERMS_FIRST_REQUESTED_KEY) === HARMONY_PERMS_REQUESTED_VALUE;
    });

    // 系统授权弹窗只会弹出一次，误拒之后只能去系统设置里手动放行，这里替用户跳到应用信息页
    ipcMain.handle("open-harmony-app-info-entry", async (event) => {
        if (process.platform !== "openharmony") {
            return false;
        }
        try {
            await systemPreferences.openApplicationInfoEntry();
            return true;
        } catch (e) {
            console.error("[harmony-perms] 打开系统设置应用信息页失败：", e);
            return false;
        }
    });

    ipcMain.handle("get-os",  (event) => process.platform);
};
