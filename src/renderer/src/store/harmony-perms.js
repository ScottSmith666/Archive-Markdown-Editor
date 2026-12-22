import {defineStore} from "pinia";

export const useHarmonyOSPermsStore = defineStore("harmony-os-perms", {
    state: () => {
        return {
            isHarmonyOS: false,  // 默认按“非HarmonyOS”处理，等 getOS() 回来再定，避免其他系统启动时误弹权限窗
            isPermitted: false,
            isPermsRequested: false,  // 用户是否主动点过申请入口：只有主动申请过且仍未通过，才允许弹权限说明窗
            isPermsRequestAllowed: false,  // sqlite 闩：本机确实发起过权限请求。没闩时查权限必弹系统面板，一律不许查
            isCheckingPerms: false,  // 权限接口在途标记，防启动复查与按钮点击并发触发两轮系统权限面板
        };
    },
    getters: {
        // 弹窗判定：HarmonyOS 且用户主动申请过、这一轮请求已返回、仍未拿全必需权限。
        // !isCheckingPerms 不可省：系统面板还挂着时不叠自己的说明窗，免得两个面板同屏
        shouldAskPerms(state) {
            return state.isHarmonyOS && state.isPermsRequested && !state.isCheckingPerms && !state.isPermitted;
        },
    },
    actions: {
        async requestHarmonyPerms() {
            if (this.isCheckingPerms) return this.isPermitted;  // 已有请求在途，直接复用当前结果，不重复弹面板
            this.isCheckingPerms = true;
            try {
                const isAllGranted = await window.permissionsPreload.getPermissions();
                // 主进程那边已经用 every() 归一成布尔了，这里保留严格比较：
                // 契约一旦破裂宁可判成“未授权”多弹一次说明窗，也不把没到手的权限当成通过
                this.isPermitted = isAllGranted === true;
            } catch (e) {
                console.error("[harmony-perms] 获取必需权限失败：", e);
                // 接口异常一律按“未拿全权限”处理，宁可多弹一次说明窗，也不把权限判定误置为通过
                this.isPermitted = false;
            } finally {
                this.isCheckingPerms = false;
            }
            return this.isPermitted;
        },
        async getHarmonyPerms() {
            // 真人点击的唯一入口（新建/打开/历史文件/说明窗按钮）：先记下“用户主动申请过”，
            // 权限说明窗只在这个标记置位之后才允许出现。
            // 而且此刻主窗口必然可见，系统授权面板才有窗口可当宿主
            this.isPermsRequested = true;
            // 「获取必需权限」按钮入口：真正向系统发起申请（已授权的项会静默通过）
            return this.requestHarmonyPerms();
        },
        async loadPermsRequestLatch() {
            // 读主进程 sqlite 里的闩：有闩才说明 request* 现在只是静默查询，不会再弹面板
            this.isPermsRequestAllowed = await window.permissionsPreload.getPermsFirstRequested() === true;
            return this.isPermsRequestAllowed;
        },
        async initHarmonyPerms() {
            // 启动流程：只读闩，被闩放行的才做静默复查。
            // 对“从未请求过”的权限调 request* 必弹系统面板（会盖在启动屏上），所以首启绝不走到那一步
            if (!this.isHarmonyOS) {
                return false;
            }
            await this.loadPermsRequestLatch();
            if (!this.isPermsRequestAllowed) {
                return false;
            }
            return this.requestHarmonyPerms();
        },
        async setIsHarmonyOS() {
            let osType = await window.permissionsPreload.getOS();
            this.isHarmonyOS = (osType === "openharmony");
        }
    }
});
