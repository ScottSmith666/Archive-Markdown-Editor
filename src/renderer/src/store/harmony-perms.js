import {defineStore} from "pinia";

export const useHarmonyOSPermsStore = defineStore("harmony-os-perms", {
    state: () => {
        return {
            isHarmonyOS: false,  // 默认按“非HarmonyOS”处理，等 getOS() 回来再定，避免其他系统启动时误弹权限窗
            isPermitted: false,
            isPermsChecked: false,  // 启动检测是否已出结果：未出结果前不弹权限窗，避免已授权用户看到弹窗闪现
            isCheckingPerms: false,  // 权限接口在途标记，防启动检测与按钮点击并发触发两轮系统权限面板
        };
    },
    getters: {
        // 弹窗唯一判定条件：HarmonyOS 且尚未拿全必需权限
        shouldAskPerms(state) {
            return state.isHarmonyOS && state.isPermsChecked && !state.isPermitted;
        },
    },
    actions: {
        async requestHarmonyPerms() {
            if (this.isCheckingPerms) return this.isPermitted;  // 已有请求在途，直接复用当前结果，不重复弹面板
            this.isCheckingPerms = true;
            try {
                const isAllGranted = await window.permissionsPreload.getPermissions();
                this.isPermitted = isAllGranted === true;
            } catch (e) {
                // 接口异常一律按“未拿全权限”处理，宁可多弹一次说明窗，也不把权限判定误置为通过
                this.isPermitted = false;
            } finally {
                this.isCheckingPerms = false;
                this.isPermsChecked = true;  // 无论成败都算“检测过了”，让弹窗判定尽早稳定下来
            }
            return this.isPermitted;
        },
        async getHarmonyPerms() {
            // 「获取必需权限」按钮入口：真正向系统发起申请（已授权的项会静默通过）
            return this.requestHarmonyPerms();
        },
        async checkHarmonyPerms() {
            // 启动时检测4项必需权限是否都已写入：HarmonyOS 的 request* 权限接口查-获一体，
            // 此前已全部授予则直接返回 true 且不弹系统面板，有缺项才弹面板并让权限说明窗留在原地
            if (!this.isHarmonyOS) {
                this.isPermsChecked = true;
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
