<script setup>
import {useTabManStore} from "../../store/tab-man";
import {useI18nStore} from "../../store/i18n";
import {useSettingsManStore} from "../../store/settings-man";
import {computed, ref} from "vue";

const tabManStore = useTabManStore();
const i18nStore = useI18nStore();
const settingsManStore = useSettingsManStore();

/**
 * ----设置表----
 * -----语言-----
 * 界面显示语言：surface_lang："zh-CN" || "zh-TW" || "en"，"zh-CN"代表简体中文，"zh-TW"代表繁体中文，"en"代表英语
 * 根据用户的操作系统语言自行切换，如果用户操作系统语言不是这三种语言，则默认切换为英文
 * 语言无需自己设置
 * -----主题-----
 * 设置渲染区主题：ame_viewer_theme: "default" || "red" || "orange" || "yellow" || "light-blue" ||
 * "dark-blue" || "purple"
 * 设置编辑区主题：ame_editor_theme: "vs" || "atom-light" || "github-light" ||
 * "material-light" || "vs-dark" || "darcula" || "material-dark" || "atom-dark" ||
 * "github-dark" || "one-dark-pro" || "monokai-pro" <- 前面这11个均为内置，后面的选项为自定义
 * 设置主题色：ame_theme_color: <string>，初始化默认为"#42b983"
 * 设置主题模式：ame_theme_mode: <string>，"light" || "dark", 初始化默认为"light"
 * -----外观-----
 * 界面字体放大倍数：ui_font_scale: <number>，1~3，支持1.5这样的小数倍，初始化默认为1
 * 除编辑区（Monaco）与渲染区（viewer主题）外的界面字体与配套的间距、尺寸按该倍数放大，取值变化即时生效
 * -----编辑器-----
 * 编辑区Tab缩进长度：editor_tab_size: <number>，初始化默认为4
 * 编辑区字体大小：editor_font_size: <number>，初始化默认为14
 * 开启行号：enable_line_num: "on" || "off"，初始化默认为"on"
 * 开启代码折叠：enable_code_fold: 1 || 0，1代表true，0代表false，初始化默认为1
 * 开启自动折行：enable_auto_wrap_line: "on" || "off"，初始化默认为"on"
 * 开启自动输入闭合引号/括号和成对删除引号/括号: enable_auto_closure: "always" || "never"，初始化默认为"always"
 * 显示垂直滚动条：display_vertical_scrollbar: "visible" || "auto" || "hidden"，初始化默认为"visible"
 * 显示水平滚动条：display_horizon_scrollbar: "visible" || "auto" || "hidden"，初始化默认为"visible"
 * 显示代码缩略图：display_code_scale: 1 || 0，1代表true，0代表false，初始化默认为1
 * 启用编辑器动画效果：display_editor_animation:  1 || 0，1代表true，0代表false，初始化默认为1
 * -----渲染器-----
 * 渲染模式：render_mode: "quality" || "performance"，初始化默认为"performance"
 * -----安全-----
 * 安全模式：safe_mode：1 || 0，1代表开启，0代表关闭，初始化默认为0
 */

const showResetConfirm = ref(false);

const ame_theme_color = computed({
    get: () => settingsManStore.userSettings.ame_theme_color,
    set: (newValue) => {
        settingsManStore.changeUserSettings(['ame_theme_color', newValue]);
    }
});

const ame_theme_mode = computed({
    get: () => settingsManStore.userSettings.ame_theme_mode,
    set: (newValue) => {
        settingsManStore.changeUserSettings(['ame_theme_mode', newValue]);
    }
});

const ame_viewer_theme = computed({
    get: () => settingsManStore.userSettings.ame_viewer_theme,
    set: (newValue) => {
        settingsManStore.changeUserSettings(['ame_viewer_theme', newValue]);
    }
});

const ame_editor_theme = computed({
    get: () => settingsManStore.userSettings.ame_editor_theme,
    set: (newValue) => {
        settingsManStore.changeUserSettings(['ame_editor_theme', newValue]);
    }
});

const ui_font_scale = computed({
    get: () => settingsManStore.userSettings.ui_font_scale,
    set: (newValue) => {
        settingsManStore.changeUserSettings(['ui_font_scale', newValue]);
    }
});

const editor_tab_size = computed({
    get: () => settingsManStore.userSettings.editor_tab_size,
    set: (newValue) => {
        settingsManStore.changeUserSettings(['editor_tab_size', newValue]);
    }
});

const editor_font_size = computed({
    get: () => settingsManStore.userSettings.editor_font_size,
    set: (newValue) => {
        settingsManStore.changeUserSettings(['editor_font_size', newValue]);
    }
});

const enable_line_num = computed({
    get: () => settingsManStore.userSettings.enable_line_num,
    set: (newValue) => {
        settingsManStore.changeUserSettings(['enable_line_num', newValue]);
    }
});

const enable_code_fold = computed({
    get: () => settingsManStore.userSettings.enable_code_fold,
    set: (newValue) => {
        settingsManStore.changeUserSettings(['enable_code_fold', newValue]);
    }
});

const enable_auto_wrap_line = computed({
    get: () => settingsManStore.userSettings.enable_auto_wrap_line,
    set: (newValue) => {
        settingsManStore.changeUserSettings(['enable_auto_wrap_line', newValue]);
    }
});

const enable_auto_closure = computed({
    get: () => settingsManStore.userSettings.enable_auto_closure,
    set: (newValue) => {
        settingsManStore.changeUserSettings(['enable_auto_closure', newValue]);
    }
});

const display_vertical_scrollbar = computed({
    get: () => settingsManStore.userSettings.display_vertical_scrollbar,
    set: (newValue) => {
        settingsManStore.changeUserSettings(['display_vertical_scrollbar', newValue]);
    }
});

const display_horizon_scrollbar = computed({
    get: () => settingsManStore.userSettings.display_horizon_scrollbar,
    set: (newValue) => {
        settingsManStore.changeUserSettings(['display_horizon_scrollbar', newValue]);
    }
});

const display_code_scale = computed({
    get: () => settingsManStore.userSettings.display_code_scale,
    set: (newValue) => {
        settingsManStore.changeUserSettings(['display_code_scale', newValue]);
    }
});

const display_editor_animation = computed({
    get: () => settingsManStore.userSettings.display_editor_animation,
    set: (newValue) => {
        settingsManStore.changeUserSettings(['display_editor_animation', newValue]);
    }
});

const render_mode = computed({
    get: () => settingsManStore.userSettings.render_mode,
    set: (newValue) => {
        settingsManStore.changeUserSettings(['render_mode', newValue]);
    }
});
</script>

<template>
    <div class="settings-container fonts">
        <div class="settings">
            <div class="title1">
                <div class="title1-block"></div>
                <div style="width: calc(8px * var(--ui-font-scale))"></div>
                <h1>
                    {{ i18nStore.langPackage[settingsManStore.lang].settings.title }}
                </h1>
            </div>

            <div class="wrapper-info fonts-info info-border info-bg">
                <svg style="width: calc(36px * var(--ui-font-scale)); height: calc(36px * var(--ui-font-scale));" t="1661061891516" class="icon"
                     viewBox="0 0 1024 1024"
                     version="1.1"
                     xmlns="http://www.w3.org/2000/svg"
                     p-id="2381" xmlns:xlink="http://www.w3.org/1999/xlink" width="200" height="200">
                    <path d="M512 512m-448 0a448 448 0 1 0 896 0 448 448 0 1 0-896 0Z" fill="#2196F3"
                          p-id="2382"></path>
                    <path d="M469.333333 469.333333h85.333334v234.666667h-85.333334z" fill="#FFFFFF"
                          p-id="2383"></path>
                    <path
                        d="M512 352m-53.333333 0a53.333333 53.333333 0 1 0 106.666666 0 53.333333 53.333333 0 1 0-106.666666 0Z"
                        fill="#FFFFFF" p-id="2384"></path>
                </svg>
                <div id="info-donate-explain" style="margin-left: calc(5px * var(--ui-font-scale));">
                    {{ i18nStore.langPackage[settingsManStore.lang].settings.attention }}
                </div>
            </div>

            <div class="title2">
                <div class="title2-block"></div>
                <div style="width: calc(8px * var(--ui-font-scale))"></div>
                <h2>{{ i18nStore.langPackage[settingsManStore.lang].settings.theme.mainCaption }}</h2>
            </div>

<!--            <div class="settings-item">-->
<!--                <div class="settings-icon">-->
<!--                    <svg t="1775365018449" class="icon tab-icon" viewBox="0 0 1024 1024" version="1.1"-->
<!--                         xmlns="http://www.w3.org/2000/svg" p-id="11404" width="200" height="200">-->
<!--                        <path-->
<!--                            d="M793.6 430.08h-56.32c-10.24 0-15.36-5.12-20.48-10.24s-5.12-20.48 5.12-25.6l40.96-40.96c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-51.2-51.2c-10.24-10.24-35.84-10.24-46.08 0l-40.96 40.96c-10.24 5.12-15.36 5.12-20.48 5.12s-10.24-5.12-15.36-5.12c-5.12-5.12-5.12-10.24-5.12-15.36v-61.44c0-20.48-15.36-30.72-30.72-30.72h-71.68c-20.48 0-30.72 15.36-30.72 30.72v56.32c0 15.36-10.24 20.48-20.48 20.48-5.12 0-10.24 0-15.36-5.12l-46.08-40.96c-10.24-10.24-35.84-10.24-46.08 0l-51.2 51.2c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l40.96 40.96c5.12 5.12 10.24 15.36 5.12 25.6s-10.24 10.24-20.48 10.24h-56.32c-20.48 0-30.72 15.36-30.72 30.72v71.68c0 20.48 15.36 30.72 30.72 30.72h56.32c10.24 0 15.36 5.12 20.48 10.24 5.12 10.24 5.12 20.48-5.12 25.6l-40.96 40.96c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l51.2 51.2c10.24 10.24 35.84 10.24 46.08 0l40.96-40.96c5.12-5.12 10.24-5.12 15.36-5.12 10.24 0 20.48 10.24 20.48 20.48V768c0 20.48 15.36 30.72 30.72 30.72h71.68c20.48 0 30.72-15.36 30.72-30.72v-51.2c0-15.36 10.24-20.48 20.48-20.48 5.12 0 10.24 0 15.36 5.12l40.96 40.96c10.24 10.24 35.84 10.24 46.08 0l51.2-51.2c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-35.84-40.96c-5.12-5.12-10.24-15.36-5.12-25.6s10.24-10.24 20.48-10.24h56.32c20.48 0 30.72-15.36 30.72-30.72v-71.68c5.12-25.6-10.24-40.96-25.6-40.96z m-199.68 71.68c0 40.96-35.84 81.92-81.92 81.92-40.96 0-81.92-35.84-81.92-81.92 0-40.96 35.84-81.92 81.92-81.92 46.08 0 81.92 35.84 81.92 81.92z"-->
<!--                            p-id="11405" data-spm-anchor-id="a313x.search_index.0.i9.75d53a81ELi9GL"-->
<!--                            class="selected" fill="#42b883"></path>-->
<!--                    </svg>-->
<!--                </div>-->
<!--                <div class="settings-content">-->
<!--                    <div class="settings-description">{{ i18nStore.langPackage[settingsManStore.lang].settings.theme.subCaptions.themeColor }}</div>-->
<!--                    <div style="height: 10px;"></div>-->
<!--                    <input class="input" type="text" v-model="ame_theme_color" />-->
<!--                </div>-->
<!--            </div>-->
<!--            <div style="height: 15px;"></div>-->

<!--            <div class="settings-item">-->
<!--                <div class="settings-icon">-->
<!--                    <svg t="1775365018449" class="icon tab-icon" viewBox="0 0 1024 1024" version="1.1"-->
<!--                         xmlns="http://www.w3.org/2000/svg" p-id="11404" width="200" height="200">-->
<!--                        <path-->
<!--                            d="M793.6 430.08h-56.32c-10.24 0-15.36-5.12-20.48-10.24s-5.12-20.48 5.12-25.6l40.96-40.96c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-51.2-51.2c-10.24-10.24-35.84-10.24-46.08 0l-40.96 40.96c-10.24 5.12-15.36 5.12-20.48 5.12s-10.24-5.12-15.36-5.12c-5.12-5.12-5.12-10.24-5.12-15.36v-61.44c0-20.48-15.36-30.72-30.72-30.72h-71.68c-20.48 0-30.72 15.36-30.72 30.72v56.32c0 15.36-10.24 20.48-20.48 20.48-5.12 0-10.24 0-15.36-5.12l-46.08-40.96c-10.24-10.24-35.84-10.24-46.08 0l-51.2 51.2c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l40.96 40.96c5.12 5.12 10.24 15.36 5.12 25.6s-10.24 10.24-20.48 10.24h-56.32c-20.48 0-30.72 15.36-30.72 30.72v71.68c0 20.48 15.36 30.72 30.72 30.72h56.32c10.24 0 15.36 5.12 20.48 10.24 5.12 10.24 5.12 20.48-5.12 25.6l-40.96 40.96c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l51.2 51.2c10.24 10.24 35.84 10.24 46.08 0l40.96-40.96c5.12-5.12 10.24-5.12 15.36-5.12 10.24 0 20.48 10.24 20.48 20.48V768c0 20.48 15.36 30.72 30.72 30.72h71.68c20.48 0 30.72-15.36 30.72-30.72v-51.2c0-15.36 10.24-20.48 20.48-20.48 5.12 0 10.24 0 15.36 5.12l40.96 40.96c10.24 10.24 35.84 10.24 46.08 0l51.2-51.2c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-35.84-40.96c-5.12-5.12-10.24-15.36-5.12-25.6s10.24-10.24 20.48-10.24h56.32c20.48 0 30.72-15.36 30.72-30.72v-71.68c5.12-25.6-10.24-40.96-25.6-40.96z m-199.68 71.68c0 40.96-35.84 81.92-81.92 81.92-40.96 0-81.92-35.84-81.92-81.92 0-40.96 35.84-81.92 81.92-81.92 46.08 0 81.92 35.84 81.92 81.92z"-->
<!--                            p-id="11405" data-spm-anchor-id="a313x.search_index.0.i9.75d53a81ELi9GL"-->
<!--                            class="selected" fill="#42b883"></path>-->
<!--                    </svg>-->
<!--                </div>-->
<!--                <div class="settings-content">-->
<!--                    <div class="settings-description">{{ i18nStore.langPackage[settingsManStore.lang].settings.theme.subCaptions.themeMode }}</div>-->
<!--                    <div style="height: 10px;"></div>-->
<!--                    <select class="input" style="flex: 1; min-width: 150px;" v-model="ame_theme_mode">-->
<!--                        <option value="light">{{ i18nStore.langPackage[settingsManStore.lang].settings.theme.subCaptions.themeModeOptions[0] }}</option>-->
<!--                        <option value="dark">{{ i18nStore.langPackage[settingsManStore.lang].settings.theme.subCaptions.themeModeOptions[1] }}</option>-->
<!--                    </select>-->
<!--                </div>-->
<!--            </div>-->
<!--            <div style="height: 15px;"></div>-->

            <div class="settings-item">
                <div class="settings-icon">
                    <svg t="1775365018449" class="icon tab-icon" viewBox="0 0 1024 1024" version="1.1"
                         xmlns="http://www.w3.org/2000/svg" p-id="11404" width="200" height="200">
                        <path
                            d="M793.6 430.08h-56.32c-10.24 0-15.36-5.12-20.48-10.24s-5.12-20.48 5.12-25.6l40.96-40.96c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-51.2-51.2c-10.24-10.24-35.84-10.24-46.08 0l-40.96 40.96c-10.24 5.12-15.36 5.12-20.48 5.12s-10.24-5.12-15.36-5.12c-5.12-5.12-5.12-10.24-5.12-15.36v-61.44c0-20.48-15.36-30.72-30.72-30.72h-71.68c-20.48 0-30.72 15.36-30.72 30.72v56.32c0 15.36-10.24 20.48-20.48 20.48-5.12 0-10.24 0-15.36-5.12l-46.08-40.96c-10.24-10.24-35.84-10.24-46.08 0l-51.2 51.2c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l40.96 40.96c5.12 5.12 10.24 15.36 5.12 25.6s-10.24 10.24-20.48 10.24h-56.32c-20.48 0-30.72 15.36-30.72 30.72v71.68c0 20.48 15.36 30.72 30.72 30.72h56.32c10.24 0 15.36 5.12 20.48 10.24 5.12 10.24 5.12 20.48-5.12 25.6l-40.96 40.96c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l51.2 51.2c10.24 10.24 35.84 10.24 46.08 0l40.96-40.96c5.12-5.12 10.24-5.12 15.36-5.12 10.24 0 20.48 10.24 20.48 20.48V768c0 20.48 15.36 30.72 30.72 30.72h71.68c20.48 0 30.72-15.36 30.72-30.72v-51.2c0-15.36 10.24-20.48 20.48-20.48 5.12 0 10.24 0 15.36 5.12l40.96 40.96c10.24 10.24 35.84 10.24 46.08 0l51.2-51.2c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-35.84-40.96c-5.12-5.12-10.24-15.36-5.12-25.6s10.24-10.24 20.48-10.24h56.32c20.48 0 30.72-15.36 30.72-30.72v-71.68c5.12-25.6-10.24-40.96-25.6-40.96z m-199.68 71.68c0 40.96-35.84 81.92-81.92 81.92-40.96 0-81.92-35.84-81.92-81.92 0-40.96 35.84-81.92 81.92-81.92 46.08 0 81.92 35.84 81.92 81.92z"
                            p-id="11405" data-spm-anchor-id="a313x.search_index.0.i9.75d53a81ELi9GL"
                            class="selected" fill="#42b883"></path>
                    </svg>
                </div>
                <div class="settings-content">
                    <div class="settings-description">{{ i18nStore.langPackage[settingsManStore.lang].settings.theme.subCaptions.viewerThemes }}</div>
                    <div style="height: calc(10px * var(--ui-font-scale));"></div>
                    <select class="input" style="flex: 1; min-width: calc(150px * var(--ui-font-scale));" v-model="ame_viewer_theme">
                        <option value="default">default</option>
<!--                        <option value="red">red</option>-->
<!--                        <option value="orange">orange</option>-->
<!--                        <option value="yellow">yellow</option>-->
<!--                        <option value="light-blue">light-blue</option>-->
<!--                        <option value="dark-blue">dark-blue</option>-->
<!--                        <option value="purple">purple</option>-->
<!--                        <option value="dark">dark</option>-->
                    </select>
                </div>
            </div>
            <div style="height: calc(15px * var(--ui-font-scale));"></div>

            <div class="settings-item">
                <div class="settings-icon">
                    <svg t="1775365018449" class="icon tab-icon" viewBox="0 0 1024 1024" version="1.1"
                         xmlns="http://www.w3.org/2000/svg" p-id="11404" width="200" height="200">
                        <path
                            d="M793.6 430.08h-56.32c-10.24 0-15.36-5.12-20.48-10.24s-5.12-20.48 5.12-25.6l40.96-40.96c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-51.2-51.2c-10.24-10.24-35.84-10.24-46.08 0l-40.96 40.96c-10.24 5.12-15.36 5.12-20.48 5.12s-10.24-5.12-15.36-5.12c-5.12-5.12-5.12-10.24-5.12-15.36v-61.44c0-20.48-15.36-30.72-30.72-30.72h-71.68c-20.48 0-30.72 15.36-30.72 30.72v56.32c0 15.36-10.24 20.48-20.48 20.48-5.12 0-10.24 0-15.36-5.12l-46.08-40.96c-10.24-10.24-35.84-10.24-46.08 0l-51.2 51.2c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l40.96 40.96c5.12 5.12 10.24 15.36 5.12 25.6s-10.24 10.24-20.48 10.24h-56.32c-20.48 0-30.72 15.36-30.72 30.72v71.68c0 20.48 15.36 30.72 30.72 30.72h56.32c10.24 0 15.36 5.12 20.48 10.24 5.12 10.24 5.12 20.48-5.12 25.6l-40.96 40.96c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l51.2 51.2c10.24 10.24 35.84 10.24 46.08 0l40.96-40.96c5.12-5.12 10.24-5.12 15.36-5.12 10.24 0 20.48 10.24 20.48 20.48V768c0 20.48 15.36 30.72 30.72 30.72h71.68c20.48 0 30.72-15.36 30.72-30.72v-51.2c0-15.36 10.24-20.48 20.48-20.48 5.12 0 10.24 0 15.36 5.12l40.96 40.96c10.24 10.24 35.84 10.24 46.08 0l51.2-51.2c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-35.84-40.96c-5.12-5.12-10.24-15.36-5.12-25.6s10.24-10.24 20.48-10.24h56.32c20.48 0 30.72-15.36 30.72-30.72v-71.68c5.12-25.6-10.24-40.96-25.6-40.96z m-199.68 71.68c0 40.96-35.84 81.92-81.92 81.92-40.96 0-81.92-35.84-81.92-81.92 0-40.96 35.84-81.92 81.92-81.92 46.08 0 81.92 35.84 81.92 81.92z"
                            p-id="11405" data-spm-anchor-id="a313x.search_index.0.i9.75d53a81ELi9GL"
                            class="selected" fill="#42b883"></path>
                    </svg>
                </div>
                <div class="settings-content">
                    <div class="settings-description">{{ i18nStore.langPackage[settingsManStore.lang].settings.theme.subCaptions.editorThemes }}</div>
                    <div style="height: calc(10px * var(--ui-font-scale));"></div>
                    <select class="input" style="flex: 1; min-width: calc(150px * var(--ui-font-scale));" v-model="ame_editor_theme">
                        <option value="vs">vs</option>
                        <option value="atom-light">atom-light</option>
                        <option value="github-light">github-light</option>
                        <option value="material-light">material-light</option>
                        <option value="vs-dark">vs-dark</option>
                        <option value="darcula">darcula</option>
                        <option value="material-dark">material-dark</option>
                        <option value="atom-dark">atom-dark</option>
                        <option value="github-dark">github-dark</option>
                        <option value="one-dark-pro">one-dark-pro</option>
                        <option value="monokai-pro">monokai-pro</option>
                    </select>
                </div>
            </div>
            <div style="height: calc(15px * var(--ui-font-scale));"></div>

<!--            <div class="confirm-dialog-confirm-button" style="width: 200px;" @click="tabManStore.addTabPage(-->
<!--                {-->
<!--                    'pageType': 'tools',-->
<!--                    'pageTitle': i18nStore.langPackage[settingsManStore.lang].toolsPage.mdzMediaMan.tabTitle,-->
<!--                    'toolKind': 'themeEditor'-->
<!--                });">-->
<!--                {{ i18nStore.langPackage[settingsManStore.lang].settings.theme.subCaptions.customThemes }}-->
<!--            </div>-->
<!--            <div style="height: 15px;"></div>-->

            <div class="title2">
                <div class="title2-block"></div>
                <div style="width: calc(8px * var(--ui-font-scale))"></div>
                <h2>{{ i18nStore.langPackage[settingsManStore.lang].settings.appearance.mainCaption }}</h2>
            </div>

            <div class="settings-item">
                <div class="settings-icon">
                    <svg t="1775365018449" class="icon tab-icon" viewBox="0 0 1024 1024" version="1.1"
                         xmlns="http://www.w3.org/2000/svg" p-id="11404" width="200" height="200">
                        <path
                            d="M793.6 430.08h-56.32c-10.24 0-15.36-5.12-20.48-10.24s-5.12-20.48 5.12-25.6l40.96-40.96c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-51.2-51.2c-10.24-10.24-35.84-10.24-46.08 0l-40.96 40.96c-10.24 5.12-15.36 5.12-20.48 5.12s-10.24-5.12-15.36-5.12c-5.12-5.12-5.12-10.24-5.12-15.36v-61.44c0-20.48-15.36-30.72-30.72-30.72h-71.68c-20.48 0-30.72 15.36-30.72 30.72v56.32c0 15.36-10.24 20.48-20.48 20.48-5.12 0-10.24 0-15.36-5.12l-46.08-40.96c-10.24-10.24-35.84-10.24-46.08 0l-51.2 51.2c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l40.96 40.96c5.12 5.12 10.24 15.36 5.12 25.6s-10.24 10.24-20.48 10.24h-56.32c-20.48 0-30.72 15.36-30.72 30.72v71.68c0 20.48 15.36 30.72 30.72 30.72h56.32c10.24 0 15.36 5.12 20.48 10.24 5.12 10.24 5.12 20.48-5.12 25.6l-40.96 40.96c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l51.2 51.2c10.24 10.24 35.84 10.24 46.08 0l40.96-40.96c5.12-5.12 10.24-5.12 15.36-5.12 10.24 0 20.48 10.24 20.48 20.48V768c0 20.48 15.36 30.72 30.72 30.72h71.68c20.48 0 30.72-15.36 30.72-30.72v-51.2c0-15.36 10.24-20.48 20.48-20.48 5.12 0 10.24 0 15.36 5.12l40.96 40.96c10.24 10.24 35.84 10.24 46.08 0l51.2-51.2c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-35.84-40.96c-5.12-5.12-10.24-15.36-5.12-25.6s10.24-10.24 20.48-10.24h56.32c20.48 0 30.72-15.36 30.72-30.72v-71.68c5.12-25.6-10.24-40.96-25.6-40.96z m-199.68 71.68c0 40.96-35.84 81.92-81.92 81.92-40.96 0-81.92-35.84-81.92-81.92 0-40.96 35.84-81.92 81.92-81.92 46.08 0 81.92 35.84 81.92 81.92z"
                            p-id="11405" data-spm-anchor-id="a313x.search_index.0.i9.75d53a81ELi9GL"
                            class="selected" fill="#42b883"></path>
                    </svg>
                </div>
                <div class="settings-content">
                    <div class="settings-description">{{ i18nStore.langPackage[settingsManStore.lang].settings.appearance.subCaptions.uiFontScale }}</div>
                    <div style="height: calc(10px * var(--ui-font-scale));"></div>
                    <input v-model="ui_font_scale" class="input" type="number" min="1" max="3" step="0.5" />
                </div>
            </div>
            <div style="height: calc(15px * var(--ui-font-scale));"></div>

            <div class="title2">
                <div class="title2-block"></div>
                <div style="width: calc(8px * var(--ui-font-scale))"></div>
                <h2>{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.mainCaption }}</h2>
            </div>

            <div class="settings-item">
                <div class="settings-icon">
                    <svg t="1775365018449" class="icon tab-icon" viewBox="0 0 1024 1024" version="1.1"
                         xmlns="http://www.w3.org/2000/svg" p-id="11404" width="200" height="200">
                        <path
                            d="M793.6 430.08h-56.32c-10.24 0-15.36-5.12-20.48-10.24s-5.12-20.48 5.12-25.6l40.96-40.96c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-51.2-51.2c-10.24-10.24-35.84-10.24-46.08 0l-40.96 40.96c-10.24 5.12-15.36 5.12-20.48 5.12s-10.24-5.12-15.36-5.12c-5.12-5.12-5.12-10.24-5.12-15.36v-61.44c0-20.48-15.36-30.72-30.72-30.72h-71.68c-20.48 0-30.72 15.36-30.72 30.72v56.32c0 15.36-10.24 20.48-20.48 20.48-5.12 0-10.24 0-15.36-5.12l-46.08-40.96c-10.24-10.24-35.84-10.24-46.08 0l-51.2 51.2c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l40.96 40.96c5.12 5.12 10.24 15.36 5.12 25.6s-10.24 10.24-20.48 10.24h-56.32c-20.48 0-30.72 15.36-30.72 30.72v71.68c0 20.48 15.36 30.72 30.72 30.72h56.32c10.24 0 15.36 5.12 20.48 10.24 5.12 10.24 5.12 20.48-5.12 25.6l-40.96 40.96c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l51.2 51.2c10.24 10.24 35.84 10.24 46.08 0l40.96-40.96c5.12-5.12 10.24-5.12 15.36-5.12 10.24 0 20.48 10.24 20.48 20.48V768c0 20.48 15.36 30.72 30.72 30.72h71.68c20.48 0 30.72-15.36 30.72-30.72v-51.2c0-15.36 10.24-20.48 20.48-20.48 5.12 0 10.24 0 15.36 5.12l40.96 40.96c10.24 10.24 35.84 10.24 46.08 0l51.2-51.2c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-35.84-40.96c-5.12-5.12-10.24-15.36-5.12-25.6s10.24-10.24 20.48-10.24h56.32c20.48 0 30.72-15.36 30.72-30.72v-71.68c5.12-25.6-10.24-40.96-25.6-40.96z m-199.68 71.68c0 40.96-35.84 81.92-81.92 81.92-40.96 0-81.92-35.84-81.92-81.92 0-40.96 35.84-81.92 81.92-81.92 46.08 0 81.92 35.84 81.92 81.92z"
                            p-id="11405" data-spm-anchor-id="a313x.search_index.0.i9.75d53a81ELi9GL"
                            class="selected" fill="#42b883"></path>
                    </svg>
                </div>
                <div class="settings-content">
                    <div class="settings-description">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.fontSize }}</div>
                    <div style="height: calc(10px * var(--ui-font-scale));"></div>
                    <input v-model="editor_font_size" class="input" type="number" min="10" max="100" />
                </div>
            </div>
            <div style="height: calc(15px * var(--ui-font-scale));"></div>

            <div class="settings-item">
                <div class="settings-icon">
                    <svg t="1775365018449" class="icon tab-icon" viewBox="0 0 1024 1024" version="1.1"
                         xmlns="http://www.w3.org/2000/svg" p-id="11404" width="200" height="200">
                        <path
                            d="M793.6 430.08h-56.32c-10.24 0-15.36-5.12-20.48-10.24s-5.12-20.48 5.12-25.6l40.96-40.96c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-51.2-51.2c-10.24-10.24-35.84-10.24-46.08 0l-40.96 40.96c-10.24 5.12-15.36 5.12-20.48 5.12s-10.24-5.12-15.36-5.12c-5.12-5.12-5.12-10.24-5.12-15.36v-61.44c0-20.48-15.36-30.72-30.72-30.72h-71.68c-20.48 0-30.72 15.36-30.72 30.72v56.32c0 15.36-10.24 20.48-20.48 20.48-5.12 0-10.24 0-15.36-5.12l-46.08-40.96c-10.24-10.24-35.84-10.24-46.08 0l-51.2 51.2c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l40.96 40.96c5.12 5.12 10.24 15.36 5.12 25.6s-10.24 10.24-20.48 10.24h-56.32c-20.48 0-30.72 15.36-30.72 30.72v71.68c0 20.48 15.36 30.72 30.72 30.72h56.32c10.24 0 15.36 5.12 20.48 10.24 5.12 10.24 5.12 20.48-5.12 25.6l-40.96 40.96c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l51.2 51.2c10.24 10.24 35.84 10.24 46.08 0l40.96-40.96c5.12-5.12 10.24-5.12 15.36-5.12 10.24 0 20.48 10.24 20.48 20.48V768c0 20.48 15.36 30.72 30.72 30.72h71.68c20.48 0 30.72-15.36 30.72-30.72v-51.2c0-15.36 10.24-20.48 20.48-20.48 5.12 0 10.24 0 15.36 5.12l40.96 40.96c10.24 10.24 35.84 10.24 46.08 0l51.2-51.2c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-35.84-40.96c-5.12-5.12-10.24-15.36-5.12-25.6s10.24-10.24 20.48-10.24h56.32c20.48 0 30.72-15.36 30.72-30.72v-71.68c5.12-25.6-10.24-40.96-25.6-40.96z m-199.68 71.68c0 40.96-35.84 81.92-81.92 81.92-40.96 0-81.92-35.84-81.92-81.92 0-40.96 35.84-81.92 81.92-81.92 46.08 0 81.92 35.84 81.92 81.92z"
                            p-id="11405" data-spm-anchor-id="a313x.search_index.0.i9.75d53a81ELi9GL"
                            class="selected" fill="#42b883"></path>
                    </svg>
                </div>
                <div class="settings-content">
                    <div class="settings-description">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.tabSize }}</div>
                    <div style="height: calc(10px * var(--ui-font-scale));"></div>
                    <select v-model="editor_tab_size" class="input" style="flex: 1; min-width: calc(150px * var(--ui-font-scale));">
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="8">8</option>
                    </select>
                </div>
            </div>
            <div style="height: calc(15px * var(--ui-font-scale));"></div>

            <div class="settings-item">
                <div class="settings-icon">
                    <svg t="1775365018449" class="icon tab-icon" viewBox="0 0 1024 1024" version="1.1"
                         xmlns="http://www.w3.org/2000/svg" p-id="11404" width="200" height="200">
                        <path
                            d="M793.6 430.08h-56.32c-10.24 0-15.36-5.12-20.48-10.24s-5.12-20.48 5.12-25.6l40.96-40.96c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-51.2-51.2c-10.24-10.24-35.84-10.24-46.08 0l-40.96 40.96c-10.24 5.12-15.36 5.12-20.48 5.12s-10.24-5.12-15.36-5.12c-5.12-5.12-5.12-10.24-5.12-15.36v-61.44c0-20.48-15.36-30.72-30.72-30.72h-71.68c-20.48 0-30.72 15.36-30.72 30.72v56.32c0 15.36-10.24 20.48-20.48 20.48-5.12 0-10.24 0-15.36-5.12l-46.08-40.96c-10.24-10.24-35.84-10.24-46.08 0l-51.2 51.2c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l40.96 40.96c5.12 5.12 10.24 15.36 5.12 25.6s-10.24 10.24-20.48 10.24h-56.32c-20.48 0-30.72 15.36-30.72 30.72v71.68c0 20.48 15.36 30.72 30.72 30.72h56.32c10.24 0 15.36 5.12 20.48 10.24 5.12 10.24 5.12 20.48-5.12 25.6l-40.96 40.96c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l51.2 51.2c10.24 10.24 35.84 10.24 46.08 0l40.96-40.96c5.12-5.12 10.24-5.12 15.36-5.12 10.24 0 20.48 10.24 20.48 20.48V768c0 20.48 15.36 30.72 30.72 30.72h71.68c20.48 0 30.72-15.36 30.72-30.72v-51.2c0-15.36 10.24-20.48 20.48-20.48 5.12 0 10.24 0 15.36 5.12l40.96 40.96c10.24 10.24 35.84 10.24 46.08 0l51.2-51.2c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-35.84-40.96c-5.12-5.12-10.24-15.36-5.12-25.6s10.24-10.24 20.48-10.24h56.32c20.48 0 30.72-15.36 30.72-30.72v-71.68c5.12-25.6-10.24-40.96-25.6-40.96z m-199.68 71.68c0 40.96-35.84 81.92-81.92 81.92-40.96 0-81.92-35.84-81.92-81.92 0-40.96 35.84-81.92 81.92-81.92 46.08 0 81.92 35.84 81.92 81.92z"
                            p-id="11405" data-spm-anchor-id="a313x.search_index.0.i9.75d53a81ELi9GL"
                            class="selected" fill="#42b883"></path>
                    </svg>
                </div>
                <div class="settings-content">
                    <div class="settings-description">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.lineNum.title }}</div>
                    <div style="height: calc(10px * var(--ui-font-scale));"></div>
                    <select v-model="enable_line_num" class="input" style="flex: 1; min-width: calc(150px * var(--ui-font-scale));">
                        <option value="on">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.lineNum.options.enable }}</option>
                        <option value="off">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.lineNum.options.disable }}</option>
                    </select>
                </div>
            </div>
            <div style="height: calc(15px * var(--ui-font-scale));"></div>

            <div class="settings-item">
                <div class="settings-icon">
                    <svg t="1775365018449" class="icon tab-icon" viewBox="0 0 1024 1024" version="1.1"
                         xmlns="http://www.w3.org/2000/svg" p-id="11404" width="200" height="200">
                        <path
                            d="M793.6 430.08h-56.32c-10.24 0-15.36-5.12-20.48-10.24s-5.12-20.48 5.12-25.6l40.96-40.96c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-51.2-51.2c-10.24-10.24-35.84-10.24-46.08 0l-40.96 40.96c-10.24 5.12-15.36 5.12-20.48 5.12s-10.24-5.12-15.36-5.12c-5.12-5.12-5.12-10.24-5.12-15.36v-61.44c0-20.48-15.36-30.72-30.72-30.72h-71.68c-20.48 0-30.72 15.36-30.72 30.72v56.32c0 15.36-10.24 20.48-20.48 20.48-5.12 0-10.24 0-15.36-5.12l-46.08-40.96c-10.24-10.24-35.84-10.24-46.08 0l-51.2 51.2c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l40.96 40.96c5.12 5.12 10.24 15.36 5.12 25.6s-10.24 10.24-20.48 10.24h-56.32c-20.48 0-30.72 15.36-30.72 30.72v71.68c0 20.48 15.36 30.72 30.72 30.72h56.32c10.24 0 15.36 5.12 20.48 10.24 5.12 10.24 5.12 20.48-5.12 25.6l-40.96 40.96c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l51.2 51.2c10.24 10.24 35.84 10.24 46.08 0l40.96-40.96c5.12-5.12 10.24-5.12 15.36-5.12 10.24 0 20.48 10.24 20.48 20.48V768c0 20.48 15.36 30.72 30.72 30.72h71.68c20.48 0 30.72-15.36 30.72-30.72v-51.2c0-15.36 10.24-20.48 20.48-20.48 5.12 0 10.24 0 15.36 5.12l40.96 40.96c10.24 10.24 35.84 10.24 46.08 0l51.2-51.2c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-35.84-40.96c-5.12-5.12-10.24-15.36-5.12-25.6s10.24-10.24 20.48-10.24h56.32c20.48 0 30.72-15.36 30.72-30.72v-71.68c5.12-25.6-10.24-40.96-25.6-40.96z m-199.68 71.68c0 40.96-35.84 81.92-81.92 81.92-40.96 0-81.92-35.84-81.92-81.92 0-40.96 35.84-81.92 81.92-81.92 46.08 0 81.92 35.84 81.92 81.92z"
                            p-id="11405" data-spm-anchor-id="a313x.search_index.0.i9.75d53a81ELi9GL"
                            class="selected" fill="#42b883"></path>
                    </svg>
                </div>
                <div class="settings-content">
                    <div class="settings-description">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.codeFold.title }}</div>
                    <div style="height: calc(10px * var(--ui-font-scale));"></div>
                    <select v-model="enable_code_fold" class="input" style="flex: 1; min-width: calc(150px * var(--ui-font-scale));">
                        <option value="1">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.codeFold.options.enable }}</option>
                        <option value="0">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.codeFold.options.disable }}</option>
                    </select>
                </div>
            </div>
            <div style="height: calc(15px * var(--ui-font-scale));"></div>

            <div class="settings-item">
                <div class="settings-icon">
                    <svg t="1775365018449" class="icon tab-icon" viewBox="0 0 1024 1024" version="1.1"
                         xmlns="http://www.w3.org/2000/svg" p-id="11404" width="200" height="200">
                        <path
                            d="M793.6 430.08h-56.32c-10.24 0-15.36-5.12-20.48-10.24s-5.12-20.48 5.12-25.6l40.96-40.96c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-51.2-51.2c-10.24-10.24-35.84-10.24-46.08 0l-40.96 40.96c-10.24 5.12-15.36 5.12-20.48 5.12s-10.24-5.12-15.36-5.12c-5.12-5.12-5.12-10.24-5.12-15.36v-61.44c0-20.48-15.36-30.72-30.72-30.72h-71.68c-20.48 0-30.72 15.36-30.72 30.72v56.32c0 15.36-10.24 20.48-20.48 20.48-5.12 0-10.24 0-15.36-5.12l-46.08-40.96c-10.24-10.24-35.84-10.24-46.08 0l-51.2 51.2c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l40.96 40.96c5.12 5.12 10.24 15.36 5.12 25.6s-10.24 10.24-20.48 10.24h-56.32c-20.48 0-30.72 15.36-30.72 30.72v71.68c0 20.48 15.36 30.72 30.72 30.72h56.32c10.24 0 15.36 5.12 20.48 10.24 5.12 10.24 5.12 20.48-5.12 25.6l-40.96 40.96c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l51.2 51.2c10.24 10.24 35.84 10.24 46.08 0l40.96-40.96c5.12-5.12 10.24-5.12 15.36-5.12 10.24 0 20.48 10.24 20.48 20.48V768c0 20.48 15.36 30.72 30.72 30.72h71.68c20.48 0 30.72-15.36 30.72-30.72v-51.2c0-15.36 10.24-20.48 20.48-20.48 5.12 0 10.24 0 15.36 5.12l40.96 40.96c10.24 10.24 35.84 10.24 46.08 0l51.2-51.2c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-35.84-40.96c-5.12-5.12-10.24-15.36-5.12-25.6s10.24-10.24 20.48-10.24h56.32c20.48 0 30.72-15.36 30.72-30.72v-71.68c5.12-25.6-10.24-40.96-25.6-40.96z m-199.68 71.68c0 40.96-35.84 81.92-81.92 81.92-40.96 0-81.92-35.84-81.92-81.92 0-40.96 35.84-81.92 81.92-81.92 46.08 0 81.92 35.84 81.92 81.92z"
                            p-id="11405" data-spm-anchor-id="a313x.search_index.0.i9.75d53a81ELi9GL"
                            class="selected" fill="#42b883"></path>
                    </svg>
                </div>
                <div class="settings-content">
                    <div class="settings-description">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.autoWrap.title }}</div>
                    <div style="height: calc(10px * var(--ui-font-scale));"></div>
                    <select v-model="enable_auto_wrap_line" class="input" style="flex: 1; min-width: calc(150px * var(--ui-font-scale));">
                        <option value="on">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.autoWrap.options.enable }}</option>
                        <option value="off">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.autoWrap.options.disable }}</option>
                    </select>
                </div>
            </div>
            <div style="height: calc(15px * var(--ui-font-scale));"></div>

            <div class="settings-item">
                <div class="settings-icon">
                    <svg t="1775365018449" class="icon tab-icon" viewBox="0 0 1024 1024" version="1.1"
                         xmlns="http://www.w3.org/2000/svg" p-id="11404" width="200" height="200">
                        <path
                            d="M793.6 430.08h-56.32c-10.24 0-15.36-5.12-20.48-10.24s-5.12-20.48 5.12-25.6l40.96-40.96c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-51.2-51.2c-10.24-10.24-35.84-10.24-46.08 0l-40.96 40.96c-10.24 5.12-15.36 5.12-20.48 5.12s-10.24-5.12-15.36-5.12c-5.12-5.12-5.12-10.24-5.12-15.36v-61.44c0-20.48-15.36-30.72-30.72-30.72h-71.68c-20.48 0-30.72 15.36-30.72 30.72v56.32c0 15.36-10.24 20.48-20.48 20.48-5.12 0-10.24 0-15.36-5.12l-46.08-40.96c-10.24-10.24-35.84-10.24-46.08 0l-51.2 51.2c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l40.96 40.96c5.12 5.12 10.24 15.36 5.12 25.6s-10.24 10.24-20.48 10.24h-56.32c-20.48 0-30.72 15.36-30.72 30.72v71.68c0 20.48 15.36 30.72 30.72 30.72h56.32c10.24 0 15.36 5.12 20.48 10.24 5.12 10.24 5.12 20.48-5.12 25.6l-40.96 40.96c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l51.2 51.2c10.24 10.24 35.84 10.24 46.08 0l40.96-40.96c5.12-5.12 10.24-5.12 15.36-5.12 10.24 0 20.48 10.24 20.48 20.48V768c0 20.48 15.36 30.72 30.72 30.72h71.68c20.48 0 30.72-15.36 30.72-30.72v-51.2c0-15.36 10.24-20.48 20.48-20.48 5.12 0 10.24 0 15.36 5.12l40.96 40.96c10.24 10.24 35.84 10.24 46.08 0l51.2-51.2c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-35.84-40.96c-5.12-5.12-10.24-15.36-5.12-25.6s10.24-10.24 20.48-10.24h56.32c20.48 0 30.72-15.36 30.72-30.72v-71.68c5.12-25.6-10.24-40.96-25.6-40.96z m-199.68 71.68c0 40.96-35.84 81.92-81.92 81.92-40.96 0-81.92-35.84-81.92-81.92 0-40.96 35.84-81.92 81.92-81.92 46.08 0 81.92 35.84 81.92 81.92z"
                            p-id="11405" data-spm-anchor-id="a313x.search_index.0.i9.75d53a81ELi9GL"
                            class="selected" fill="#42b883"></path>
                    </svg>
                </div>
                <div class="settings-content">
                    <div class="settings-description">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.autoClosure.title }}</div>
                    <div style="height: calc(10px * var(--ui-font-scale));"></div>
                    <select v-model="enable_auto_closure" class="input" style="flex: 1; min-width: calc(150px * var(--ui-font-scale));">
                        <option value="always">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.autoClosure.options.enable }}</option>
                        <option value="never">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.autoClosure.options.disable }}</option>
                    </select>
                </div>
            </div>
            <div style="height: calc(15px * var(--ui-font-scale));"></div>

            <div class="settings-item">
                <div class="settings-icon">
                    <svg t="1775365018449" class="icon tab-icon" viewBox="0 0 1024 1024" version="1.1"
                         xmlns="http://www.w3.org/2000/svg" p-id="11404" width="200" height="200">
                        <path
                            d="M793.6 430.08h-56.32c-10.24 0-15.36-5.12-20.48-10.24s-5.12-20.48 5.12-25.6l40.96-40.96c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-51.2-51.2c-10.24-10.24-35.84-10.24-46.08 0l-40.96 40.96c-10.24 5.12-15.36 5.12-20.48 5.12s-10.24-5.12-15.36-5.12c-5.12-5.12-5.12-10.24-5.12-15.36v-61.44c0-20.48-15.36-30.72-30.72-30.72h-71.68c-20.48 0-30.72 15.36-30.72 30.72v56.32c0 15.36-10.24 20.48-20.48 20.48-5.12 0-10.24 0-15.36-5.12l-46.08-40.96c-10.24-10.24-35.84-10.24-46.08 0l-51.2 51.2c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l40.96 40.96c5.12 5.12 10.24 15.36 5.12 25.6s-10.24 10.24-20.48 10.24h-56.32c-20.48 0-30.72 15.36-30.72 30.72v71.68c0 20.48 15.36 30.72 30.72 30.72h56.32c10.24 0 15.36 5.12 20.48 10.24 5.12 10.24 5.12 20.48-5.12 25.6l-40.96 40.96c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l51.2 51.2c10.24 10.24 35.84 10.24 46.08 0l40.96-40.96c5.12-5.12 10.24-5.12 15.36-5.12 10.24 0 20.48 10.24 20.48 20.48V768c0 20.48 15.36 30.72 30.72 30.72h71.68c20.48 0 30.72-15.36 30.72-30.72v-51.2c0-15.36 10.24-20.48 20.48-20.48 5.12 0 10.24 0 15.36 5.12l40.96 40.96c10.24 10.24 35.84 10.24 46.08 0l51.2-51.2c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-35.84-40.96c-5.12-5.12-10.24-15.36-5.12-25.6s10.24-10.24 20.48-10.24h56.32c20.48 0 30.72-15.36 30.72-30.72v-71.68c5.12-25.6-10.24-40.96-25.6-40.96z m-199.68 71.68c0 40.96-35.84 81.92-81.92 81.92-40.96 0-81.92-35.84-81.92-81.92 0-40.96 35.84-81.92 81.92-81.92 46.08 0 81.92 35.84 81.92 81.92z"
                            p-id="11405" data-spm-anchor-id="a313x.search_index.0.i9.75d53a81ELi9GL"
                            class="selected" fill="#42b883"></path>
                    </svg>
                </div>
                <div class="settings-content">
                    <div class="settings-description">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.verticalScrollbarStatus.title }}</div>
                    <div style="height: calc(10px * var(--ui-font-scale));"></div>
                    <select v-model="display_vertical_scrollbar" class="input" style="flex: 1; min-width: calc(150px * var(--ui-font-scale));">
                        <option value="visible">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.verticalScrollbarStatus.options.always }}</option>
                        <option value="auto">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.verticalScrollbarStatus.options.untilMouseIn }}</option>
                        <option value="hidden">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.verticalScrollbarStatus.options.hidden }}</option>
                    </select>
                </div>
            </div>
            <div style="height: calc(15px * var(--ui-font-scale));"></div>

            <div class="settings-item">
                <div class="settings-icon">
                    <svg t="1775365018449" class="icon tab-icon" viewBox="0 0 1024 1024" version="1.1"
                         xmlns="http://www.w3.org/2000/svg" p-id="11404" width="200" height="200">
                        <path
                            d="M793.6 430.08h-56.32c-10.24 0-15.36-5.12-20.48-10.24s-5.12-20.48 5.12-25.6l40.96-40.96c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-51.2-51.2c-10.24-10.24-35.84-10.24-46.08 0l-40.96 40.96c-10.24 5.12-15.36 5.12-20.48 5.12s-10.24-5.12-15.36-5.12c-5.12-5.12-5.12-10.24-5.12-15.36v-61.44c0-20.48-15.36-30.72-30.72-30.72h-71.68c-20.48 0-30.72 15.36-30.72 30.72v56.32c0 15.36-10.24 20.48-20.48 20.48-5.12 0-10.24 0-15.36-5.12l-46.08-40.96c-10.24-10.24-35.84-10.24-46.08 0l-51.2 51.2c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l40.96 40.96c5.12 5.12 10.24 15.36 5.12 25.6s-10.24 10.24-20.48 10.24h-56.32c-20.48 0-30.72 15.36-30.72 30.72v71.68c0 20.48 15.36 30.72 30.72 30.72h56.32c10.24 0 15.36 5.12 20.48 10.24 5.12 10.24 5.12 20.48-5.12 25.6l-40.96 40.96c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l51.2 51.2c10.24 10.24 35.84 10.24 46.08 0l40.96-40.96c5.12-5.12 10.24-5.12 15.36-5.12 10.24 0 20.48 10.24 20.48 20.48V768c0 20.48 15.36 30.72 30.72 30.72h71.68c20.48 0 30.72-15.36 30.72-30.72v-51.2c0-15.36 10.24-20.48 20.48-20.48 5.12 0 10.24 0 15.36 5.12l40.96 40.96c10.24 10.24 35.84 10.24 46.08 0l51.2-51.2c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-35.84-40.96c-5.12-5.12-10.24-15.36-5.12-25.6s10.24-10.24 20.48-10.24h56.32c20.48 0 30.72-15.36 30.72-30.72v-71.68c5.12-25.6-10.24-40.96-25.6-40.96z m-199.68 71.68c0 40.96-35.84 81.92-81.92 81.92-40.96 0-81.92-35.84-81.92-81.92 0-40.96 35.84-81.92 81.92-81.92 46.08 0 81.92 35.84 81.92 81.92z"
                            p-id="11405" data-spm-anchor-id="a313x.search_index.0.i9.75d53a81ELi9GL"
                            class="selected" fill="#42b883"></path>
                    </svg>
                </div>
                <div class="settings-content">
                    <div class="settings-description">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.horizonalScrollbarStatus.title }}</div>
                    <div style="height: calc(10px * var(--ui-font-scale));"></div>
                    <select v-model="display_horizon_scrollbar" class="input" style="flex: 1; min-width: calc(150px * var(--ui-font-scale));">
                        <option value="visible">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.horizonalScrollbarStatus.options.always }}</option>
                        <option value="auto">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.horizonalScrollbarStatus.options.untilMouseIn }}</option>
                        <option value="hidden">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.horizonalScrollbarStatus.options.hidden }}</option>
                    </select>
                </div>
            </div>
            <div style="height: calc(15px * var(--ui-font-scale));"></div>

            <div class="settings-item">
                <div class="settings-icon">
                    <svg t="1775365018449" class="icon tab-icon" viewBox="0 0 1024 1024" version="1.1"
                         xmlns="http://www.w3.org/2000/svg" p-id="11404" width="200" height="200">
                        <path
                            d="M793.6 430.08h-56.32c-10.24 0-15.36-5.12-20.48-10.24s-5.12-20.48 5.12-25.6l40.96-40.96c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-51.2-51.2c-10.24-10.24-35.84-10.24-46.08 0l-40.96 40.96c-10.24 5.12-15.36 5.12-20.48 5.12s-10.24-5.12-15.36-5.12c-5.12-5.12-5.12-10.24-5.12-15.36v-61.44c0-20.48-15.36-30.72-30.72-30.72h-71.68c-20.48 0-30.72 15.36-30.72 30.72v56.32c0 15.36-10.24 20.48-20.48 20.48-5.12 0-10.24 0-15.36-5.12l-46.08-40.96c-10.24-10.24-35.84-10.24-46.08 0l-51.2 51.2c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l40.96 40.96c5.12 5.12 10.24 15.36 5.12 25.6s-10.24 10.24-20.48 10.24h-56.32c-20.48 0-30.72 15.36-30.72 30.72v71.68c0 20.48 15.36 30.72 30.72 30.72h56.32c10.24 0 15.36 5.12 20.48 10.24 5.12 10.24 5.12 20.48-5.12 25.6l-40.96 40.96c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l51.2 51.2c10.24 10.24 35.84 10.24 46.08 0l40.96-40.96c5.12-5.12 10.24-5.12 15.36-5.12 10.24 0 20.48 10.24 20.48 20.48V768c0 20.48 15.36 30.72 30.72 30.72h71.68c20.48 0 30.72-15.36 30.72-30.72v-51.2c0-15.36 10.24-20.48 20.48-20.48 5.12 0 10.24 0 15.36 5.12l40.96 40.96c10.24 10.24 35.84 10.24 46.08 0l51.2-51.2c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-35.84-40.96c-5.12-5.12-10.24-15.36-5.12-25.6s10.24-10.24 20.48-10.24h56.32c20.48 0 30.72-15.36 30.72-30.72v-71.68c5.12-25.6-10.24-40.96-25.6-40.96z m-199.68 71.68c0 40.96-35.84 81.92-81.92 81.92-40.96 0-81.92-35.84-81.92-81.92 0-40.96 35.84-81.92 81.92-81.92 46.08 0 81.92 35.84 81.92 81.92z"
                            p-id="11405" data-spm-anchor-id="a313x.search_index.0.i9.75d53a81ELi9GL"
                            class="selected" fill="#42b883"></path>
                    </svg>
                </div>
                <div class="settings-content">
                    <div class="settings-description">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.codeScale.title }}</div>
                    <div style="height: calc(10px * var(--ui-font-scale));"></div>
                    <select v-model="display_code_scale" class="input" style="flex: 1; min-width: calc(150px * var(--ui-font-scale));">
                        <option value="1">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.codeScale.options.enable }}</option>
                        <option value="0">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.codeScale.options.disable }}</option>
                    </select>
                </div>
            </div>
            <div style="height: calc(15px * var(--ui-font-scale));"></div>

            <div class="settings-item">
                <div class="settings-icon">
                    <svg t="1775365018449" class="icon tab-icon" viewBox="0 0 1024 1024" version="1.1"
                         xmlns="http://www.w3.org/2000/svg" p-id="11404" width="200" height="200">
                        <path
                            d="M793.6 430.08h-56.32c-10.24 0-15.36-5.12-20.48-10.24s-5.12-20.48 5.12-25.6l40.96-40.96c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-51.2-51.2c-10.24-10.24-35.84-10.24-46.08 0l-40.96 40.96c-10.24 5.12-15.36 5.12-20.48 5.12s-10.24-5.12-15.36-5.12c-5.12-5.12-5.12-10.24-5.12-15.36v-61.44c0-20.48-15.36-30.72-30.72-30.72h-71.68c-20.48 0-30.72 15.36-30.72 30.72v56.32c0 15.36-10.24 20.48-20.48 20.48-5.12 0-10.24 0-15.36-5.12l-46.08-40.96c-10.24-10.24-35.84-10.24-46.08 0l-51.2 51.2c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l40.96 40.96c5.12 5.12 10.24 15.36 5.12 25.6s-10.24 10.24-20.48 10.24h-56.32c-20.48 0-30.72 15.36-30.72 30.72v71.68c0 20.48 15.36 30.72 30.72 30.72h56.32c10.24 0 15.36 5.12 20.48 10.24 5.12 10.24 5.12 20.48-5.12 25.6l-40.96 40.96c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l51.2 51.2c10.24 10.24 35.84 10.24 46.08 0l40.96-40.96c5.12-5.12 10.24-5.12 15.36-5.12 10.24 0 20.48 10.24 20.48 20.48V768c0 20.48 15.36 30.72 30.72 30.72h71.68c20.48 0 30.72-15.36 30.72-30.72v-51.2c0-15.36 10.24-20.48 20.48-20.48 5.12 0 10.24 0 15.36 5.12l40.96 40.96c10.24 10.24 35.84 10.24 46.08 0l51.2-51.2c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-35.84-40.96c-5.12-5.12-10.24-15.36-5.12-25.6s10.24-10.24 20.48-10.24h56.32c20.48 0 30.72-15.36 30.72-30.72v-71.68c5.12-25.6-10.24-40.96-25.6-40.96z m-199.68 71.68c0 40.96-35.84 81.92-81.92 81.92-40.96 0-81.92-35.84-81.92-81.92 0-40.96 35.84-81.92 81.92-81.92 46.08 0 81.92 35.84 81.92 81.92z"
                            p-id="11405" data-spm-anchor-id="a313x.search_index.0.i9.75d53a81ELi9GL"
                            class="selected" fill="#42b883"></path>
                    </svg>
                </div>
                <div class="settings-content">
                    <div class="settings-description">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.editorAnimation.title }}</div>
                    <div style="height: calc(10px * var(--ui-font-scale));"></div>
                    <select v-model="display_editor_animation" class="input" style="flex: 1; min-width: calc(150px * var(--ui-font-scale));">
                        <option value="1">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.editorAnimation.options.enable }}</option>
                        <option value="0">{{ i18nStore.langPackage[settingsManStore.lang].settings.editor.subCaptions.editorAnimation.options.disable }}</option>
                    </select>
                </div>
            </div>
            <div style="height: calc(15px * var(--ui-font-scale));"></div>

            <div class="title2">
                <div class="title2-block"></div>
                <div style="width: calc(8px * var(--ui-font-scale))"></div>
                <h2>{{ i18nStore.langPackage[settingsManStore.lang].settings.render.mainCaption }}</h2>
            </div>
            <div class="settings-item">
                <div class="settings-icon">
                    <svg t="1775365018449" class="icon tab-icon" viewBox="0 0 1024 1024" version="1.1"
                         xmlns="http://www.w3.org/2000/svg" p-id="11404" width="200" height="200">
                        <path
                            d="M793.6 430.08h-56.32c-10.24 0-15.36-5.12-20.48-10.24s-5.12-20.48 5.12-25.6l40.96-40.96c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-51.2-51.2c-10.24-10.24-35.84-10.24-46.08 0l-40.96 40.96c-10.24 5.12-15.36 5.12-20.48 5.12s-10.24-5.12-15.36-5.12c-5.12-5.12-5.12-10.24-5.12-15.36v-61.44c0-20.48-15.36-30.72-30.72-30.72h-71.68c-20.48 0-30.72 15.36-30.72 30.72v56.32c0 15.36-10.24 20.48-20.48 20.48-5.12 0-10.24 0-15.36-5.12l-46.08-40.96c-10.24-10.24-35.84-10.24-46.08 0l-51.2 51.2c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l40.96 40.96c5.12 5.12 10.24 15.36 5.12 25.6s-10.24 10.24-20.48 10.24h-56.32c-20.48 0-30.72 15.36-30.72 30.72v71.68c0 20.48 15.36 30.72 30.72 30.72h56.32c10.24 0 15.36 5.12 20.48 10.24 5.12 10.24 5.12 20.48-5.12 25.6l-40.96 40.96c-5.12 5.12-10.24 15.36-10.24 20.48 0 10.24 5.12 15.36 10.24 20.48l51.2 51.2c10.24 10.24 35.84 10.24 46.08 0l40.96-40.96c5.12-5.12 10.24-5.12 15.36-5.12 10.24 0 20.48 10.24 20.48 20.48V768c0 20.48 15.36 30.72 30.72 30.72h71.68c20.48 0 30.72-15.36 30.72-30.72v-51.2c0-15.36 10.24-20.48 20.48-20.48 5.12 0 10.24 0 15.36 5.12l40.96 40.96c10.24 10.24 35.84 10.24 46.08 0l51.2-51.2c5.12-5.12 10.24-15.36 10.24-20.48 0-10.24-5.12-15.36-10.24-20.48l-35.84-40.96c-5.12-5.12-10.24-15.36-5.12-25.6s10.24-10.24 20.48-10.24h56.32c20.48 0 30.72-15.36 30.72-30.72v-71.68c5.12-25.6-10.24-40.96-25.6-40.96z m-199.68 71.68c0 40.96-35.84 81.92-81.92 81.92-40.96 0-81.92-35.84-81.92-81.92 0-40.96 35.84-81.92 81.92-81.92 46.08 0 81.92 35.84 81.92 81.92z"
                            p-id="11405" data-spm-anchor-id="a313x.search_index.0.i9.75d53a81ELi9GL"
                            class="selected" fill="#42b883"></path>
                    </svg>
                </div>
                <div class="settings-content">
                    <div class="settings-description">{{ i18nStore.langPackage[settingsManStore.lang].settings.render.subCaptions.renderMode.title }}</div>
                    <div style="height: calc(10px * var(--ui-font-scale));"></div>
                    <select v-model="render_mode" class="input" style="flex: 1; min-width: calc(150px * var(--ui-font-scale));">
                        <option value="performance">{{ i18nStore.langPackage[settingsManStore.lang].settings.render.subCaptions.renderMode.options.performance }}</option>
                        <option value="quality">{{ i18nStore.langPackage[settingsManStore.lang].settings.render.subCaptions.renderMode.options.quality }}</option>
                    </select>
                </div>
            </div>

            <div style="height: calc(15px * var(--ui-font-scale));"></div>
            <div v-if="!showResetConfirm" class="confirm-dialog-confirm-button fonts" style="width: calc(70px * var(--ui-font-scale));"
                 @click="showResetConfirm = true;">
                {{ i18nStore.langPackage[settingsManStore.lang].settings.resetButton }}
            </div>
            <div
                style="display: flex; flex-direction: row; justify-content: space-around; align-items: center;"
                v-else>
                <div>{{ i18nStore.langPackage[settingsManStore.lang].settings.confirmReset.question }}</div>
                <div class="confirm-dialog-confirm-button" @click="settingsManStore.forceResetUserSettings(); showResetConfirm = false;">
                    {{ i18nStore.langPackage[settingsManStore.lang].settings.confirmReset.yes }}
                </div>
                <div class="confirm-dialog-cancel-button" @click="showResetConfirm = false;">
                    {{ i18nStore.langPackage[settingsManStore.lang].settings.confirmReset.no }}
                </div>
            </div>
            <div style="height: calc(40px * var(--ui-font-scale));"></div>
        </div>
    </div>
</template>

<style scoped>
@import "./styles/settings.css";
</style>
