<script setup>
import {useAmeLifecycleManStore} from "../../store/ame-lifecycle-man";
import {useI18nStore} from "../../store/i18n";
import {useSettingsManStore} from "../../store/settings-man";

const ameLifecycleManStore = useAmeLifecycleManStore();
const i18nStore = useI18nStore();
const settingsManStore = useSettingsManStore();

const props = defineProps({
    exportType: {
        type: String,
        default: () => {
            return "HTML";
        }
    },
    isExporting: {
        type: Boolean,
        default: () => {
            return false;
        }
    },
});

const emit = defineEmits(['terminate-export']);
</script>

<template>
<div class="footer-container">
    <div class="footer-version fonts">
        {{ i18nStore.langPackage[settingsManStore.lang].footerBar.version }}{{ ameLifecycleManStore.appVersion }}
    </div>
    <div v-if="props.isExporting" class="footer-export-loading fonts" @dblclick="emit('terminate-export')">
        <div>
            <svg style="width: calc(12px * var(--ui-font-scale)); height: calc(12px * var(--ui-font-scale));" width="100" height="100" viewBox="0 0 100 100"
                 xmlns="http://w3.org">
                <!-- 外层容器控制整体匀速旋转 -->
                <g>
                    <animateTransform
                        attributeName="transform"
                        type="rotate"
                        from="0 50 50"
                        to="360 50 50"
                        dur="2s"
                        repeatCount="indefinite"
                    />

                    <!-- 内部圆环控制长度伸缩 -->
                    <circle
                        cx="50" cy="50" r="40"
                        stroke="#ffffff" stroke-width="8"
                        stroke-linecap="round"
                        fill="none"
                        stroke-dasharray="1, 251"
                        stroke-dashoffset="0"
                    >
                        <!-- 核心优化：让 stroke-dasharray 在 1 到 200 之间循环，产生拉伸感 -->
                        <animate
                            attributeName="stroke-dasharray"
                            values="1, 251; 150, 251; 1, 251"
                            keyTimes="0; 0.5; 1"
                            dur="1.5s"
                            repeatCount="indefinite"
                        />
                        <!-- 配合位移，消除“断点” -->
                        <animate
                            attributeName="stroke-dashoffset"
                            values="0; -100; -251"
                            keyTimes="0; 0.5; 1"
                            dur="1.5s"
                            repeatCount="indefinite"
                        />
                    </circle>
                </g>
            </svg>
        </div>
        <div style="width: calc(5px * var(--ui-font-scale));"></div>
        <div>{{ i18nStore.langPackage[settingsManStore.lang].footerBar.exporting }}{{ props.exportType }}...{{ i18nStore.langPackage[settingsManStore.lang].footerBar.description }}</div>
    </div>
    <div class="footer-export-loading fonts" v-else></div>
</div>
</template>

<style scoped>
.footer-container {
    padding: calc(5px * var(--ui-font-scale));
    width: 100%;
    /* 原来的 height:15px 是 content-box，加上下各 5px padding 实际占 25px 高，
       宽度同理被 padding 顶出 10px（实测状态条右边缘 = 视口宽 + 10，640/800/1280/2560
       四档全部复现，页面因此在任何宽度下都多出 10px 横向溢出）。
       改成 border-box + height:25px：内容盒仍是 15px、总高仍是 25px，
       与 workspace-page.css 等处 calc(100vh - ... - 15px - 5px * 2) 扣掉的 25px 对得上，
       状态条外观一像素不变，只是不再溢出 */
    box-sizing: border-box;
    height: calc(25px * var(--ui-font-scale));
    font-size: calc(1rem * var(--ui-font-scale));
    background-color: var(--main-color);
    position: fixed;
    bottom: 0;
    left: 0;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
}

.footer-export-loading {
    /* 固定 300px + 状态条不许换行，英文那条「Exporting …(Double click to terminate export)」
       实测要 350px 左右，会竖着溢出到绿色状态条外面。
       改成可收缩的 300px 基准 + 单行省略号：宽窗口下与原来一样宽，
       文案长了或窗口窄了就截断，不再顶破状态条 */
    flex: 0 1 calc(300px * var(--ui-font-scale));
    min-width: 0;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    overflow: hidden;
}

.footer-export-loading div, .footer-version {
    font-weight: bold;
    color: white;
    font-size: calc(0.8rem * var(--ui-font-scale));
}

.footer-export-loading > div:last-child {
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
}
</style>
