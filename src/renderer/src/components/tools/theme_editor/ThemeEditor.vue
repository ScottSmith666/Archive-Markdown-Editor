<script setup>
/**
 * ----工具页：主题编辑器----
 * 左半边复用Monaco Editor（语言为css），写的是预览区主题的CSS本体；
 * 右半边是这份自定义主题的「主题名称」输入框，下面并排「管理」「保存」两枚按钮。
 *
 * 存档格式与内置主题完全一致：~/.ame_conf/themes/viewer-theme.<主题名>.css
 * （鸿蒙下落在appData里，具体位置与读写都由 src/main/ipc/modules/themesIpc.js 决定），
 * 所以存好之后「设置 > 主题 > 预览区主题设置」的下拉框里直接就能选到它。
 *
 * 「管理」下拉里只列磁盘上已存在的自定义主题（内置那13套不列），点一条就把它的内容灌回编辑器；
 * 每条自带删除：先把 .ame_conf/themes 里那个css文件删掉，再把这一条从下拉里摘掉。
 *
 * CSS正文常驻在标签页的editor model上，切标签页不会丢；但也仅止于不丢——
 * 没点「保存」就关页面或退出程序，改动一定丢，页面顶部那条警告说的就是这件事
 */
import {onBeforeUnmount, onMounted, ref} from "vue";
import {useRoute} from "vue-router";
import {useTabManStore} from "../../../store/tab-man";
import {useI18nStore} from "../../../store/i18n";
import {useSettingsManStore} from "../../../store/settings-man";
import {useAmeLifecycleManStore} from "../../../store/ame-lifecycle-man";
import {acquireToolEditor} from "../tool-editor-core";

const route = useRoute();
const tabManStore = useTabManStore();
const i18nStore = useI18nStore();
const settingsManStore = useSettingsManStore();
const ameLifecycleManStore = useAmeLifecycleManStore();

const pageId = route.query.pageid;
const editorMount = ref(null);

// 首次打开时预填进编辑器的示例：内置vue主题。它是一份完整的预览区主题（:root配色 +
// 标题/表格/代码块各项样式 + hover动效），照它的骨架改最不容易漏掉要写的东西
const sampleThemeName = "vue";

// 与 src/main/ipc/modules/themesIpc.js 的返回码一字对应：撞内置名、名字不合法
const builtInNameCode = "BUILT_IN_THEME_NAME";
const badNameCode = "BAD_THEME_NAME";

const toolText = () => i18nStore.langPackage[settingsManStore.lang].toolsPage.themeEditor;

const themeName = ref("");
const customThemeNames = ref([]);
const showManagePanel = ref(false);
// 只在「已经点过这条的删除」时等于那条的名字，用于把删除展开成「确认删除？是/否」
const confirmingDeleteName = ref("");

let editor = null;
let releaseEditor = null;

const getModel = () => {
    const tab = tabManStore.tabList.get(pageId);
    return tab ? tab.get("monacoEditorModel") : null;
};

const showTip = (tipLevel, content) => {
    ameLifecycleManStore.autoTips({
        wantToOpen: true,
        kind: "tip",
        tipLevel: tipLevel,
        content: content
    });
};

const refreshCustomThemeNames = async () => {
    customThemeNames.value = await window.themesManPreload.getAllCustomViewerThemeName();
};

/* 编辑器还是空的（第一次打开这个标签页）才灌示例CSS。
   非空说明内容属于用户（切回来的标签页，或他刚清空过又准备重写），一个字符都不能动 */
const fillSampleCss = async () => {
    const model = getModel();
    if (!model || model.getValue() !== "") {
        return;
    }
    const readResult = await window.themesManPreload.readViewerThemeCss(sampleThemeName);
    if (readResult.success) {
        model.setValue(readResult.css);
    }
};

const toggleManagePanel = async () => {
    showManagePanel.value = !showManagePanel.value;
    confirmingDeleteName.value = "";
    if (showManagePanel.value) {
        // 每次展开都重读一遍磁盘：在设置页那边删过、或手动往 .ame_conf/themes 里塞过文件，
        // 这里都不会拿到一份过期的清单
        await refreshCustomThemeNames();
    }
};

const loadCustomTheme = async (themeItemName) => {
    const model = getModel();
    if (!model) {
        return;
    }
    const readResult = await window.themesManPreload.readViewerThemeCss(themeItemName);
    if (!readResult.success) {
        showTip("fail", `${toolText().loadFail}${readResult.message}`);
        return;
    }
    // setValue会进撤销栈，载入错了还能Ctrl+Z回原来的内容
    model.setValue(readResult.css);
    themeName.value = themeItemName;
    showManagePanel.value = false;
    confirmingDeleteName.value = "";
    showTip("success", `${toolText().loadSuccess}${themeItemName}`);
    if (editor) {
        editor.focus();
    }
};

const saveCustomTheme = async () => {
    const model = getModel();
    if (!model) {
        return;
    }
    const wantName = themeName.value.trim();
    if (wantName === "") {
        showTip("fail", toolText().namePrompt);
        return;
    }
    // 磁盘上已有同名（文件名不分大小写的平台上按小写比）就是覆盖更新，提示文案区分开
    const isUpdate = customThemeNames.value.some(
        (themeItem) => themeItem.toLowerCase() === wantName.toLowerCase()
    );
    const saveResult = await window.themesManPreload.saveViewerTheme(wantName, model.getValue());
    if (!saveResult.success) {
        if (saveResult.message === builtInNameCode) {
            showTip("fail", toolText().nameConflict);
        } else if (saveResult.message === badNameCode) {
            showTip("fail", toolText().nameInvalid);
        } else {
            showTip("fail", `${toolText().saveFail}${saveResult.message}`);
        }
        return;
    }
    await refreshCustomThemeNames();
    showTip("success", `${isUpdate ? toolText().saveUpdateSuccess : toolText().saveSuccess}${wantName}`);
};

const askDeleteTheme = (themeItemName) => {
    confirmingDeleteName.value = themeItemName;
};

const cancelDeleteTheme = () => {
    confirmingDeleteName.value = "";
};

const deleteCustomTheme = async (themeItemName) => {
    const deleteResult = await window.themesManPreload.deleteViewerTheme(themeItemName);
    confirmingDeleteName.value = "";
    if (!deleteResult.success) {
        if (deleteResult.message === builtInNameCode) {
            showTip("fail", toolText().nameConflict);
        } else {
            showTip("fail", `${toolText().deleteFail}${deleteResult.message}`);
        }
        return;
    }
    // 文件确实删掉了才让下拉里少这一条（顺序反过来的话，删除失败就成了“假装删掉了”）
    customThemeNames.value = customThemeNames.value.filter((themeItem) => themeItem !== themeItemName);
    if (settingsManStore.userSettings.ame_viewer_theme === themeItemName) {
        // 正在渲染区用的就是这份主题：文件已经没了，把设置收回default，
        // 免得渲染区拿着一个不存在的名字反复落回兜底CSS、设置里还显示着它
        settingsManStore.changeUserSettings(['ame_viewer_theme', 'default']);
    }
    showTip("success", `${toolText().deleteSuccess}${themeItemName}`);
};

onMounted(() => {
    const model = getModel();
    if (!model || !editorMount.value) {
        return;
    }
    const handle = acquireToolEditor({
        language: "css",
        container: editorMount.value,
        model: model,
        pageid: pageId,
        isPageAlive: (checkId) => tabManStore.tabList.has(checkId)
    });
    editor = handle.editor;
    releaseEditor = handle.release;

    refreshCustomThemeNames();
    fillSampleCss();
});

onBeforeUnmount(() => {
    if (releaseEditor) {
        releaseEditor();
        releaseEditor = null;
    }
    editor = null;
});
</script>

<template>
    <div class="tool-editor-container fonts">
        <div class="tool-editor">
            <div class="title1">
                <div class="title1-block"></div>
                <div style="width: calc(8px * var(--ui-font-scale))"></div>
                <h1>
                    {{ i18nStore.langPackage[settingsManStore.lang].toolsPage.themeEditor.tabTitle }}
                </h1>
            </div>

            <div class="block-line"></div>

            <div class="theme-warning">
                {{ i18nStore.langPackage[settingsManStore.lang].toolsPage.themeEditor.warning }}
            </div>

            <div class="editor-preview-group">
                <div class="editor-side">
                    <div class="side-toolbar">
                        <div class="title2">
                            <div class="title2-block"></div>
                            <div style="width: calc(8px * var(--ui-font-scale))"></div>
                            <h2>{{ i18nStore.langPackage[settingsManStore.lang].toolsPage.themeEditor.cssTitle }}</h2>
                        </div>
                    </div>
                    <div ref="editorMount" class="editor-mount code-editor"></div>
                </div>

                <div class="preview-side">
                    <div class="side-toolbar">
                        <div class="title2">
                            <div class="title2-block"></div>
                            <div style="width: calc(8px * var(--ui-font-scale))"></div>
                            <h2>{{ i18nStore.langPackage[settingsManStore.lang].toolsPage.themeEditor.nameTitle }}</h2>
                        </div>
                    </div>
                    <div class="theme-form">
                        <input class="theme-name-input" type="text" maxlength="64" spellcheck="false"
                               autocomplete="off"
                               :placeholder="i18nStore.langPackage[settingsManStore.lang].toolsPage.themeEditor.namePlaceholder"
                               v-model="themeName"/>
                        <div class="theme-button-group">
                            <div class="theme-manage-button" :class="{'theme-manage-button-selected': showManagePanel}"
                                 @click="toggleManagePanel">
                                {{ i18nStore.langPackage[settingsManStore.lang].toolsPage.themeEditor.manageButton }}
                            </div>
                            <div style="width: calc(15px * var(--ui-font-scale))"></div>
                            <div class="confirm-dialog-confirm-button theme-save-button" @click="saveCustomTheme">
                                {{ i18nStore.langPackage[settingsManStore.lang].toolsPage.themeEditor.saveButton }}
                            </div>
                        </div>

                        <!--点「管理」展开：里面只有用户自己存下来的主题，内置主题不参与-->
                        <div class="theme-manage-panel" v-if="showManagePanel">
                            <div class="theme-manage-empty" v-if="customThemeNames.length === 0">
                                {{ i18nStore.langPackage[settingsManStore.lang].toolsPage.themeEditor.manageEmpty }}
                            </div>
                            <div class="theme-manage-item" v-for="customThemeName in customThemeNames"
                                 :key="customThemeName">
                                <div class="theme-manage-name" @click="loadCustomTheme(customThemeName)">
                                    {{ customThemeName }}
                                </div>
                                <div class="theme-delete-button" v-if="confirmingDeleteName !== customThemeName"
                                     @click="askDeleteTheme(customThemeName)">
                                    {{ i18nStore.langPackage[settingsManStore.lang].toolsPage.themeEditor.deleteButton }}
                                </div>
                                <div class="theme-delete-confirm" v-else>
                                    <span class="theme-delete-question">
                                        {{ i18nStore.langPackage[settingsManStore.lang].toolsPage.themeEditor.deleteConfirm.question }}
                                    </span>
                                    <div class="theme-delete-yes" @click="deleteCustomTheme(customThemeName)">
                                        {{ i18nStore.langPackage[settingsManStore.lang].toolsPage.themeEditor.deleteConfirm.yes }}
                                    </div>
                                    <div style="width: calc(8px * var(--ui-font-scale))"></div>
                                    <div class="theme-delete-no" @click="cancelDeleteTheme">
                                        {{ i18nStore.langPackage[settingsManStore.lang].toolsPage.themeEditor.deleteConfirm.no }}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
@import "../styles/tool-editor.css";
@import "../styles/theme-editor.css";
</style>
