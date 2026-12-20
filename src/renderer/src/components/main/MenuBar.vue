<script setup>
import {nextTick, onMounted, ref} from "vue";
import {useSettingsManStore} from "../../store/settings-man";
import {useFileManStore} from "../../store/file-man";
import {useAmeLifecycleManStore} from "../../store/ame-lifecycle-man";
import {useMainMenuManStore} from "../../store/main-menu-man";
import {useTabManStore} from "../../store/tab-man";
import {useHarmonyOSPermsStore} from "../../store/harmony-perms";
import {useI18nStore} from "../../store/i18n";
import {latexSample, mermaidSample} from "../tools/tool_editor_samples";

const ameLifecycleManStore = useAmeLifecycleManStore();
const mainMenuManStore = useMainMenuManStore();
const tabManStore = useTabManStore();
const harmonyOSPermsStore = useHarmonyOSPermsStore();
const i18nStore = useI18nStore();
const settingsManStore = useSettingsManStore();
const fileManStore = useFileManStore();

// methods
const closeCurrentPage = () => {
    let currentPage = tabManStore.tabList.get(tabManStore.currentOpenedPageId);
    tabManStore.closeTabPage({'pageId': tabManStore.currentOpenedPageId, 'model': currentPage.get('monacoEditorModel')});
};

// 两级子菜单（「帮助文档」「文件打开字符集」共用一条口径）的开向与落位：
// 默认贴着父菜单右沿向外开，顶到视口右沿就整份翻到左边开；翻过去还是放不下
// （大倍数 + 窄窗口）就再挪一点把框拉回视口内，纵向按量到的父菜单项顶沿把限高压进视口。
// 只能量出来再定，CSS 断点猜不准：菜单项是 max-content 取宽，父菜单离视口右沿还剩多少，
// 同时受「界面字体放大倍数」和当前语言文案长度影响
// （实测 2 倍 + 900px 宽窗口子菜单会顶出右沿 296px，3 倍 + 1280px 宽窗口顶出 511px，
// 编码那一档 3 倍 + 640px 宽窗口更是要顶出左沿 541px、下沿 93px）
const placeSubMenuFlyout = (flyout, subMenuItem) => {
    const itemBox = subMenuItem.getBoundingClientRect();
    const flyoutWidth = flyout.getBoundingClientRect().width;
    // CSS 里 .sub-menu-expand 用 4px * 倍数 的负外边距让两级菜单咬合成一套，这里按同一个值算框
    const overlap = 4 * (Number(getComputedStyle(document.documentElement).getPropertyValue("--ui-font-scale")) || 1);
    // 溢出量按“这一边缺多少”算：向外开看右沿超出视口右沿多少，向内开看左边缺多少。
    // 之前写的是 itemBox.left - flyoutWidth，符号是反的：放得下时它算出 0、真放不下时也算 0，
    // 于是两边都比出 0 溢出，永远选不到该翻的那一边
    const overflowRight = Math.max(0, itemBox.right + flyoutWidth - window.innerWidth);
    const overflowLeft = Math.max(0, flyoutWidth - itemBox.left);
    const openLeft = overflowLeft < overflowRight;
    const boxLeft = openLeft ? itemBox.left + overlap - flyoutWidth : itemBox.right - overlap;
    // 左右各留 8px，别贴死视口边沿。位移先夹进「左沿不出屏」与「右沿不出屏」的交集，
    // 宽到交集为空（比视口还宽）就以左沿为准，多出来的宽度本来由 .menu 的 max-width 收掉
    const edge = 8;
    const minShift = edge - boxLeft;
    const maxShift = window.innerWidth - edge - boxLeft - flyoutWidth;
    let shift = Math.min(Math.max(0, minShift), maxShift);
    if (shift < minShift) {
        shift = minShift;
    }
    // 位移只用外边距加，不碰 left/right，也不用 transform：
    // left/right 是类里那套 100% 语义，改了得连定位父级一起重算；transform 会和 slide-fade 的入场位移打架
    flyout.style.marginLeft = openLeft ? "0px" : `${Math.round(-overlap + shift)}px`;
    flyout.style.marginRight = openLeft ? `${Math.round(-overlap - shift)}px` : "0px";
    // 限高同样按量到的父菜单项顶沿来算。CSS 里 calc(100vh - 80px) 那个 80px 不跟倍数放大，
    // 3 倍下顶栏连同父菜单一起变高，只按视口高度限就会多出一截滚不到的尾巴
    flyout.style.maxHeight = `${Math.max(120, Math.floor(window.innerHeight - itemBox.top - edge))}px`;
    // 限高必须配滚动才成立。编码那一档 CSS 里本来就有 overflow-y，这一句对它是重申；
    // 「帮助文档」那档只有 4 项、限高根本用不满，多写这一句也不会凭空长出滚动条
    flyout.style.overflowY = "auto";
    return openLeft;
};

// 「帮助文档」子菜单的开向（口径与算法见上面那条）
const helpDocsSubMenuOpenLeft = ref(false);

const helpDocsMenuClick = async () => {
    mainMenuManStore.helpDocsMenuClick();
    if (!mainMenuManStore.helpDocsMenuStyleStatus) {
        return;
    }
    await nextTick();
    const flyout = document.getElementById("help-docs-expand");
    const subMenuItem = document.getElementById("help-docs");
    if (!flyout || !subMenuItem) {
        return;
    }
    // 故意不看子菜单自己的框：它此刻还带着 slide-fade 的 translateX(10px)，量出来偏外 10px
    helpDocsSubMenuOpenLeft.value = placeSubMenuFlyout(flyout, subMenuItem);
};

// 「编辑 → 文件打开字符集」子菜单的开向（口径与算法见上面那条）。这一份比「帮助文档」更宽
// （最长的是 ISO-8859-1（Latin-1）这类编码名）、也高得多（iconv-lite 支持的编码有上百项），
// 顶到视口边沿的机会更大，是上面那套「先翻边、再拉回视口、最后限高」主要伺候的对象
const fileEncodingSubMenuOpenLeft = ref(false);

const fileEncodingMenuClick = async () => {
    mainMenuManStore.fileEncodingMenuClick();
    if (!mainMenuManStore.fileEncodingMenuStyleStatus) {
        return;
    }
    await nextTick();
    const flyout = document.getElementById("file-encoding-expand");
    const subMenuItem = document.getElementById("edit-file-encoding");
    if (!flyout || !subMenuItem) {
        return;
    }
    // 同样只量子菜单项自己的框和子菜单的宽，不看子菜单自己的框（它带着 slide-fade 的位移）
    fileEncodingSubMenuOpenLeft.value = placeSubMenuFlyout(flyout, subMenuItem);
};

const openOfficialWebsite = () => {
    // https://scottsmith666.github.io/
    window.openURLPreload.openURL('https://archive-markdown-editor-ss.pages.dev/#/archive-markdown-editor');
};

const save = () => {
    // 检测当前打开的是不是已存在文件，如果不是，则说明是新建文件，直接调用另存为逻辑
    if (!tabManStore.tabList.get(tabManStore.currentOpenedPageId).get("isExistFile")) {
        ameLifecycleManStore.toggleModal({'wantToOpen': true, 'kind': 'save-as'});
    } else {
        fileManStore.directSaveAction();
    }
};

const openUsageByHotkey = (e) => {
    let currentPage = tabManStore.tabList.get(tabManStore.currentOpenedPageId);
    // Ctrl/Command + Shift + H打开Archive Markdown Editor使用指南
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'h' || e.key === 'H')) {
        e.preventDefault(); // 阻止浏览器默认保存行为
        tabManStore.addTabPage({
            'pageType': 'document',
            'pageTitle': i18nStore.langPackage[settingsManStore.lang].tabBar.usage,
            'isExistFile': false, 'docName': `usage${settingsManStore.lang === 'zh-CN' ? '' : '-' + settingsManStore.lang}`
        });
    }
    // Ctrl/Command + N新建文件
    if ((e.ctrlKey || e.metaKey) && (e.key === 'n' || e.key === 'N')) {
        e.preventDefault();
        tabManStore.addTabPage({
            'pageType': 'file',
            'pageTitle': i18nStore.langPackage[settingsManStore.lang].tabBar.untitled, 'isExistFile': false
        });
    }
    // Ctrl/Command + O打开文件
    if ((e.ctrlKey || e.metaKey) && (e.key === 'o' || e.key === 'O')) {
        e.preventDefault();
        harmonyOSPermsStore.getHarmonyPerms();
        fileManStore.activateOpenFileDialogAction();
    }

    if (currentPage.get("type") === "file") {  // 只有文件页面才能保存
        // Ctrl/Command + S保存文件
        if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) {
            e.preventDefault();
            save();
        }
    }

    // Ctrl/Command + W关闭页面
    if ((e.ctrlKey || e.metaKey) && (e.key === 'w' || e.key === 'W')) {
        e.preventDefault();
        closeCurrentPage();
    }

    // Ctrl/Command + Q退出应用
    if ((e.ctrlKey || e.metaKey) && (e.key === 'q' || e.key === 'Q')) {
        e.preventDefault();
        window.confirmPreload.tryClose();
    }

    // Ctrl/Command + ,打开设置
    if ((e.ctrlKey || e.metaKey) && e.code === 'Comma') {
        e.preventDefault();
        tabManStore.addTabPage({
            'pageType': 'settings',
            'pageTitle': i18nStore.langPackage[settingsManStore.lang].tabBar.settings,
            'isExistFile': false
        });
    }
};

onMounted(() => {
    // 设置快捷键事件
    window.addEventListener('keydown', openUsageByHotkey);
});

</script>

<template>
    <div class="keep-head nav" id="nav">
        <div class="nav-inner">
        <div class="nav-ico-position">
            <div class="nav-ico-wrap">
                <svg class="icon nav-ico" xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
                    <rect width="1024" height="1024" rx="230" fill="#FFFFFF"/>
                    <path fill-rule="evenodd" fill="#16181A" d="M288 712 L466 206 L558 206 L736 712 L644 712 L617 636 L407 636 L380 712 Z M428 576 L596 576 L512 337 Z"/>
                    <rect x="230" y="134" width="412" height="32" rx="16" fill="#A9B3BB"/>
                    <rect x="118" y="234" width="288" height="32" rx="16" fill="#A9B3BB"/>
                    <rect x="617" y="234" width="289" height="32" rx="16" fill="#A9B3BB"/>
                    <rect x="118" y="330" width="254" height="32" rx="16" fill="#A9B3BB"/>
                    <rect x="651" y="330" width="255" height="32" rx="16" fill="#A9B3BB"/>
                    <rect x="118" y="426" width="220" height="32" rx="16" fill="#A9B3BB"/>
                    <rect x="685" y="426" width="221" height="32" rx="16" fill="#A9B3BB"/>
                    <rect x="118" y="522" width="187" height="32" rx="16" fill="#A9B3BB"/>
                    <rect x="718" y="522" width="188" height="32" rx="16" fill="#A9B3BB"/>
                    <rect x="118" y="618" width="153" height="32" rx="16" fill="#A9B3BB"/>
                    <rect x="752" y="618" width="154" height="32" rx="16" fill="#A9B3BB"/>
                    <rect x="118" y="746" width="586" height="32" rx="16" fill="#A9B3BB"/>
                    <rect x="118" y="842" width="442" height="32" rx="16" fill="#A9B3BB"/>
                    <g fill="#42B883"><rect x="118" y="133" width="64" height="13" rx="6"/><rect x="118" y="154" width="64" height="13" rx="6"/><rect x="133" y="118" width="13" height="64" rx="6"/><rect x="154" y="118" width="13" height="64" rx="6"/></g>
                    <g transform="translate(334,712) rotate(-70.62)"><rect x="4" y="-28" width="526.3953765647127" height="12" fill="#DDE2E6"/><rect x="4" y="-28" width="526.3953765647127" height="4" fill="#BFC7CD"/><rect x="4" y="16" width="526.3953765647127" height="12" fill="#DDE2E6"/><rect x="4" y="16" width="526.3953765647127" height="4" fill="#BFC7CD"/><rect x="2" y="-17" width="530.3953765647127" height="34" fill="#98A3AA"/><rect x="3" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="24" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="45" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="66" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="87" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="108" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="129" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="150" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="171" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="192" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="213" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="234" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="255" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="276" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="297" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="318" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="339" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="360" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="381" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="402" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="423" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="444" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="465" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="486" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="507" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="528" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="2" y="-1.5" width="530.3953765647127" height="3" fill="#6F7A81"/><rect x="-9" y="-30" width="16" height="60" rx="6" fill="#BFC7CD"/></g>
                    <g transform="translate(690,712) rotate(-109.38)"><rect x="4" y="-28" width="526.3953765647127" height="12" fill="#DDE2E6"/><rect x="4" y="-28" width="526.3953765647127" height="4" fill="#BFC7CD"/><rect x="4" y="16" width="526.3953765647127" height="12" fill="#DDE2E6"/><rect x="4" y="16" width="526.3953765647127" height="4" fill="#BFC7CD"/><rect x="2" y="-17" width="530.3953765647127" height="34" fill="#98A3AA"/><rect x="3" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="24" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="45" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="66" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="87" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="108" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="129" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="150" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="171" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="192" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="213" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="234" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="255" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="276" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="297" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="318" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="339" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="360" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="381" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="402" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="423" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="444" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="465" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="486" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="507" y="-16" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="528" y="1" width="18" height="15" rx="4" fill="#F4F7F9"/><rect x="2" y="-1.5" width="530.3953765647127" height="3" fill="#6F7A81"/><rect x="-9" y="-30" width="16" height="60" rx="6" fill="#BFC7CD"/></g>
                    <path d="M474 204 L512 248 L550 204" fill="none" stroke="#98A3AA" stroke-width="20" stroke-linejoin="round" stroke-linecap="round"/>
                    <path d="M483 206 L512 240 L541 206" fill="none" stroke="#DDE2E6" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
                    <rect x="494" y="192" width="36" height="20" rx="9" fill="#A6B0B7"/>
                    <g transform="translate(690,712) rotate(-109.38)"><rect x="191" y="-34" width="112" height="68" rx="16" fill="#82B5AC"/><rect x="191" y="-34" width="112" height="16" rx="8" fill="#6A9C93"/><rect x="231" y="-18" width="32" height="38" rx="9" fill="#6A9C93"/></g><rect x="597" y="541" width="22" height="34" rx="7" fill="#82B5AC"/><path d="M584 615 v-26 a24 24 0 0 1 48 0 v26" fill="none" stroke="#42B883" stroke-width="14"/><rect x="568" y="609" width="80" height="72" rx="15" fill="#42B883"/><circle cx="608" cy="635" r="10" fill="#FFFFFF"/><rect x="602" y="639" width="12" height="22" rx="6" fill="#FFFFFF"/>
                </svg>
            </div>
            <div class="break"></div>
            <div class="bar-menu-position">
                <div class="bar-menu-element lower">
                    <div id="file" class="bar-menu-element-txt fonts" @click="mainMenuManStore.mainManuClick('file')">
                        {{ i18nStore.langPackage[settingsManStore.lang].menuBar.file.mainCaption }}
                    </div>
                    <Transition name="slide-fade">
                        <div id="file-expand" class="upper menu"
                             v-if="mainMenuManStore.fileMenuStyleStatus">
                            <div class="menu-element" id="main-menu-new"
                                 @click="tabManStore.addTabPage(
                                 {'pageType': 'file',
                                 'pageTitle': i18nStore.langPackage[settingsManStore.lang].tabBar.untitled, 'isExistFile': false});
                                 harmonyOSPermsStore.getHarmonyPerms();
                                 mainMenuManStore.mainManuAllHide();">
                                <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.file.subCaptions.new }}</p>
                            </div>
                            <div class="menu-element" id="main-menu-open"
                                 @click="fileManStore.activateOpenFileDialogAction();
                                 harmonyOSPermsStore.getHarmonyPerms();
                                 mainMenuManStore.mainManuAllHide();">
                                <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.file.subCaptions.open }}</p>
                            </div>
                            <template v-if="tabManStore.tabList.get(tabManStore.currentOpenedPageId)
                                ? tabManStore.tabList.get(tabManStore.currentOpenedPageId).get('type') === 'file'
                                : false">
                                <div class="menu-element" id="main-menu-save"
                                     @click="save(); mainMenuManStore.mainManuAllHide();">
                                    <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.file.subCaptions.save }}</p>
                                </div>
                                <div class="menu-element" id="main-menu-save-as"
                                     @click="ameLifecycleManStore.toggleModal({'wantToOpen': true, 'kind': 'save-as'});
                                     mainMenuManStore.mainManuAllHide();">
                                    <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.file.subCaptions.saveAs }}</p>
                                </div>
                                <div class="menu-element" id="main-menu-export"
                                     @click="ameLifecycleManStore.toggleModal({'wantToOpen': true, 'kind': 'export'});
                                     mainMenuManStore.mainManuAllHide();">
                                    <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.file.subCaptions.export }}</p>
                                </div>
                            </template>

                            <template v-if="tabManStore.tabList.size !== 0">
                                <div class="menu-element" id="main-menu-close"
                                     @click="closeCurrentPage(); mainMenuManStore.mainManuAllHide();">
                                    <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.file.subCaptions.close }}</p>
                                </div>
                            </template>
                            <div class="menu-element" id="app-quit" @click="ameLifecycleManStore.quitApp()">
                                <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.file.subCaptions.exitAME }}</p>
                            </div>
                            <template v-if="tabManStore.tabList.get(tabManStore.currentOpenedPageId)
                                ? tabManStore.tabList.get(tabManStore.currentOpenedPageId).get('type') === 'file'
                                : false">
                                <div class="menu-element" id="main-menu-file-properties"
                                     @click="fileManStore.showFilePropertiesAction(); mainMenuManStore.mainManuAllHide();">
                                    <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.file.subCaptions.fileProperties }}</p>
                                </div>
                            </template>
                        </div>
                    </Transition>
                </div>

                <div class="main-menu-separator"></div>

                <div class="bar-menu-element lower">
                    <div id="edit" class="bar-menu-element-txt fonts"
                         @click="mainMenuManStore.mainManuClick('edit')">
                        {{ i18nStore.langPackage[settingsManStore.lang].menuBar.edit.mainCaption }}
                    </div>
                    <Transition name="slide-fade">
                        <div id="edit-expand" class="upper menu"
                             v-if="mainMenuManStore.editMenuStyleStatus">
                            <div class="menu-element" id="settings"
                                 @click="tabManStore.addTabPage(
                                 {'pageType': 'settings',
                                 'pageTitle': i18nStore.langPackage[settingsManStore.lang].tabBar.settings, 'isExistFile': false});
                                 mainMenuManStore.mainManuAllHide();">
                                <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.edit.subCaptions.settings }}</p>
                            </div>
                            <div class="sub-menu-parent">
                                <div class="menu-element sub-menu-item" id="edit-file-encoding"
                                     @click="fileEncodingMenuClick()">
                                    <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.edit.subCaptions.fileEncoding }}</p>
                                    <span class="sub-menu-arrow">&#8250;</span>
                                </div>
                                <Transition name="slide-fade">
                                    <div id="file-encoding-expand" class="menu sub-menu-expand encoding-menu-expand"
                                         :class="{ 'sub-menu-expand-left': fileEncodingSubMenuOpenLeft }"
                                         v-if="mainMenuManStore.fileEncodingMenuStyleStatus">
                                        <!--候选来自 iconv-lite 支持的全部文本编码（src/main/encodings.js），
                                            编码名是正式名称，不进 i18n。点一项即固化进 sqlite 并收起菜单-->
                                        <div class="menu-element encoding-item"
                                             v-for="encoding in fileManStore.fileEncodingCandidates"
                                             :key="encoding.id"
                                             @click="fileManStore.changeFileOpenEncodingAction(encoding.id); mainMenuManStore.mainManuAllHide();">
                                            <!--勾的是当前生效的打开编码，颜色跟主题色走；
                                                没勾的几项用 visibility 占位而不是删掉，编码名才对得齐-->
                                            <span class="encoding-check"
                                                  :class="{ 'encoding-check-on': encoding.id === fileManStore.fileOpenEncoding }">&#10003;</span>
                                            <p class="fonts">{{ encoding.label }}</p>
                                        </div>
                                    </div>
                                </Transition>
                            </div>
                            <template v-if="tabManStore.tabList.get(tabManStore.currentOpenedPageId)
                                ? tabManStore.tabList.get(tabManStore.currentOpenedPageId).get('type') === 'file'
                                : false">
                                <div class="menu-element" id="edit-menu-find"
                                     @click="settingsManStore.showEditorFindWidget(); mainMenuManStore.mainManuAllHide();">
                                    <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.edit.subCaptions.find }}</p>
                                </div>
                            </template>
                        </div>
                    </Transition>
                </div>

                <template v-if="tabManStore.tabList.get(tabManStore.currentOpenedPageId)
                    ? tabManStore.tabList.get(tabManStore.currentOpenedPageId).get('type') === 'file'
                    : false">
                    <div class="main-menu-separator"></div>

                    <div class="bar-menu-element lower">
                    <div id="view" class="bar-menu-element-txt fonts"
                             @click="mainMenuManStore.mainManuClick('view')">
                            {{ i18nStore.langPackage[settingsManStore.lang].menuBar.view.mainCaption }}
                        </div>
                        <Transition name="slide-fade">
                            <div id="view-expand" class="upper menu"
                                 v-if="mainMenuManStore.viewMenuStyleStatus">
                                <div class="menu-element" id="preview-mode"
                                     @click="settingsManStore.changeEditorMode('preview'); mainMenuManStore.mainManuAllHide();">
                                    <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.view.subCaptions.viewMode }}</p>
                                </div>
                                <div class="menu-element" id="edit-mode"
                                     @click="settingsManStore.changeEditorMode('edit'); mainMenuManStore.mainManuAllHide();">
                                    <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.view.subCaptions.editMode }}</p>
                                </div>
                                <div class="menu-element" id="mix-mode"
                                     @click="settingsManStore.changeEditorMode('mix'); mainMenuManStore.mainManuAllHide();">
                                    <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.view.subCaptions.mixMode }}</p>
                                </div>
                            </div>
                        </Transition>
                    </div>
                </template>

                <div class="main-menu-separator"></div>

                <div class="bar-menu-element lower">
                    <div id="tool" class="bar-menu-element-txt fonts"
                             @click="mainMenuManStore.mainManuClick('tool')">
                            {{ i18nStore.langPackage[settingsManStore.lang].menuBar.tools.mainCaption }}
                        </div>
                        <Transition name="slide-fade">
                            <div id="tool-expand" class="upper menu"
                                 v-if="mainMenuManStore.toolMenuStyleStatus">
                                <div class="menu-element" id="mdz-media-man"
                                     @click="tabManStore.addTabPage(
                                        {
                                            'pageType': 'tools',
                                            'pageTitle': i18nStore.langPackage[settingsManStore.lang].toolsPage.mdzMediaMan.tabTitle,
                                            'toolKind': 'mdzMediaMan'
                                        }); mainMenuManStore.mainManuAllHide();">
                                    <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.tools.subCaptions.mdzMediaMan }}</p>
                                </div>
                                <div class="menu-element" id="formula-editor"
                                     @click="tabManStore.addTabPage(
                                        {
                                            'pageType': 'tools',
                                            'pageTitle': i18nStore.langPackage[settingsManStore.lang].toolsPage.formulaEditor.tabTitle,
                                            'toolKind': 'formulaEditor',
                                            'pageLanguage': 'latex',
                                            'pageInitContent': latexSample
                                        }); mainMenuManStore.mainManuAllHide();">
                                    <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.tools.subCaptions.formulaEditor }}</p>
                                </div>
                                <div class="menu-element" id="mermaid-editor"
                                     @click="tabManStore.addTabPage(
                                        {
                                            'pageType': 'tools',
                                            'pageTitle': i18nStore.langPackage[settingsManStore.lang].toolsPage.mermaidEditor.tabTitle,
                                            'toolKind': 'mermaidEditor',
                                            'pageLanguage': 'mermaid',
                                            'pageInitContent': mermaidSample
                                        }); mainMenuManStore.mainManuAllHide();">
                                    <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.tools.subCaptions.mermaidEditor }}</p>
                                </div>
                                <div class="menu-element" id="theme-editor"
                                     @click="tabManStore.addTabPage(
                                        {
                                            'pageType': 'tools',
                                            'pageTitle': i18nStore.langPackage[settingsManStore.lang].toolsPage.themeEditor.tabTitle,
                                            'toolKind': 'themeEditor',
                                            'pageLanguage': 'css'
                                        }); mainMenuManStore.mainManuAllHide();">
                                    <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.tools.subCaptions.themeEditor }}</p>
                                </div>
                            </div>
                        </Transition>
                    </div>

                <div class="main-menu-separator"></div>

                <div class="bar-menu-element lower">
                    <div id="help" class="bar-menu-element-txt fonts" @click="mainMenuManStore.mainManuClick('help')">
                        {{ i18nStore.langPackage[settingsManStore.lang].menuBar.help.mainCaption }}
                    </div>
                    <Transition name="slide-fade">
                        <div id="help-expand" class="upper menu"
                             v-if="mainMenuManStore.helpMenuStyleStatus">
                            <div class="menu-element"
                                 @click="tabManStore.addTabPage({'pageType': 'welcome',
                                 'pageTitle': i18nStore.langPackage[settingsManStore.lang].tabBar.welcome, 'isExistFile': false}); mainMenuManStore.mainManuAllHide();">
                                <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.help.subCaptions.welcome }}</p>
                            </div>
                            <div class="menu-element" id="about"
                                 @click="tabManStore.addTabPage({'pageType': 'document',
                                 'pageTitle': i18nStore.langPackage[settingsManStore.lang].tabBar.about, 'isExistFile': false,
                                 'docName': `about${settingsManStore.lang === 'zh-CN' ? '' : '-' + settingsManStore.lang}`}); mainMenuManStore.mainManuAllHide();">
                                <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.help.subCaptions.about }}</p>
                            </div>
                            <div class="sub-menu-parent">
                                <div class="menu-element sub-menu-item" id="help-docs"
                                     @click="helpDocsMenuClick()">
                                    <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.help.subCaptions.helpDocs }}</p>
                                    <span class="sub-menu-arrow">&#8250;</span>
                                </div>
                                <Transition name="slide-fade">
                                    <div id="help-docs-expand" class="menu sub-menu-expand"
                                         :class="{ 'sub-menu-expand-left': helpDocsSubMenuOpenLeft }"
                                         v-if="mainMenuManStore.helpDocsMenuStyleStatus">
                                        <div class="menu-element" id="usage"
                                         @click="tabManStore.addTabPage({'pageType': 'document',
                                         'pageTitle': i18nStore.langPackage[settingsManStore.lang].tabBar.usage, 'isExistFile': false,
                                         'docName': `usage${settingsManStore.lang === 'zh-CN' ? '' : '-' + settingsManStore.lang}`}); mainMenuManStore.mainManuAllHide();">
                                        <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.help.subCaptions.usage }}</p>
                                    </div>
                                    <div class="menu-element" id="syntax"
                                         @click="tabManStore.addTabPage({'pageType': 'document',
                                         'pageTitle': i18nStore.langPackage[settingsManStore.lang].tabBar.syntax, 'isExistFile': false,
                                         'docName': `syntax${settingsManStore.lang === 'zh-CN' ? '' : '-' + settingsManStore.lang}`}); mainMenuManStore.mainManuAllHide();">
                                        <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.help.subCaptions.syntax }}</p>
                                    </div>
                                    <div class="menu-element" id="latex-syntax"
                                         @click="tabManStore.addTabPage({'pageType': 'document',
                                         'pageTitle': i18nStore.langPackage[settingsManStore.lang].tabBar.latexSyntax, 'isExistFile': false,
                                         'docName': `latex-syntax${settingsManStore.lang === 'zh-CN' ? '' : '-' + settingsManStore.lang}`}); mainMenuManStore.mainManuAllHide();">
                                        <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.help.subCaptions.latexSyntax }}</p>
                                    </div>
                                    <div class="menu-element" id="mermaid-syntax"
                                         @click="tabManStore.addTabPage({'pageType': 'document',
                                         'pageTitle': i18nStore.langPackage[settingsManStore.lang].tabBar.mermaidSyntax, 'isExistFile': false,
                                         'docName': `mermaid-syntax${settingsManStore.lang === 'zh-CN' ? '' : '-' + settingsManStore.lang}`}); mainMenuManStore.mainManuAllHide();">
                                        <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.help.subCaptions.mermaidSyntax }}</p>
                                    </div>
                                    </div>
                                </Transition>
                            </div>
                            <div class="menu-element" id="donate"
                                 @click="ameLifecycleManStore.toggleModal({'wantToOpen': true, 'kind': 'donate'}); mainMenuManStore.mainManuAllHide();">
                                <p class="fonts" style="color: red;">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.help.subCaptions.donate }}</p>
                            </div>
                            <div class="menu-element" id="learn-more"
                                 @click="openOfficialWebsite(); mainMenuManStore.mainManuAllHide();">
                                <p class="fonts">{{ i18nStore.langPackage[settingsManStore.lang].menuBar.help.subCaptions.officialSite }}</p>
                            </div>
                        </div>
                    </Transition>
                </div>
            </div>
        </div>
        <div class="preview-edit-toggle-toolbar" v-if="tabManStore.tabList.get(tabManStore.currentOpenedPageId)
                        ? tabManStore.tabList.get(tabManStore.currentOpenedPageId).get('type') === 'file'
                        : false">
            <div class="preview" @click="settingsManStore.changeEditorMode('preview');">
                <svg style="width: calc(30px * var(--ui-font-scale)); height: calc(19px * var(--ui-font-scale));" t="1784782063682" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="7462" width="200" height="200"><path d="M810.666667 128H213.333333a85.333333 85.333333 0 0 0-85.333333 85.333333v597.333334a85.333333 85.333333 0 0 0 85.333333 85.333333h597.333334c46.933333 0 85.333333-38.4 85.333333-85.333333V213.333333a85.333333 85.333333 0 0 0-85.333333-85.333333z m0 682.666667H213.333333V298.666667h597.333334v512z m-234.666667-256c0 35.413333-28.586667 64-64 64s-64-28.586667-64-64 28.586667-64 64-64 64 28.586667 64 64zM512 384c-116.48 0-215.893333 70.826667-256 170.666667 40.106667 99.84 139.52 170.666667 256 170.666666s215.893333-70.826667 256-170.666666c-40.106667-99.84-139.52-170.666667-256-170.666667z m0 277.333333a106.666667 106.666667 0 0 1 0-213.333333 106.666667 106.666667 0 0 1 0 213.333333z" p-id="7463" data-spm-anchor-id="a313x.search_index.0.i3.4bf33a815TC9fn" class="selected" fill="#707070"></path></svg>
            </div>
            <div class="edit" @click="settingsManStore.changeEditorMode('edit');">
                <svg style="width: calc(30px * var(--ui-font-scale)); height: calc(19px * var(--ui-font-scale));" t="1784781999914" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5590" width="200" height="200"><path d="M768 160l-32 0L736 128c0-19.2-12.8-32-32-32s-32 12.8-32 32l0 32-128 0L544 128c0-19.2-12.8-32-32-32s-32 12.8-32 32l0 32-128 0L352 128c0-19.2-12.8-32-32-32S288 108.8 288 128l0 32L256 160C220.8 160 192 188.8 192 224l0 640c0 35.2 28.8 64 64 64l512 0c35.2 0 64-28.8 64-64L832 224C832 188.8 803.2 160 768 160zM768 864 256 864 256 224l512 0L768 864z" p-id="5591" fill="#8a8a8a"></path><path d="M672 352 352 352c-19.2 0-32 12.8-32 32s12.8 32 32 32l320 0c19.2 0 32-12.8 32-32S691.2 352 672 352z" p-id="5592" fill="#8a8a8a"></path><path d="M672 512 352 512c-19.2 0-32 12.8-32 32s12.8 32 32 32l320 0c19.2 0 32-12.8 32-32S691.2 512 672 512z" p-id="5593" fill="#8a8a8a"></path><path d="M672 672 352 672c-19.2 0-32 12.8-32 32s12.8 32 32 32l320 0c19.2 0 32-12.8 32-32S691.2 672 672 672z" p-id="5594" fill="#8a8a8a"></path></svg>
            </div>
            <div class="preview-edit" @click="settingsManStore.changeEditorMode('mix');">
                <svg style="width: calc(30px * var(--ui-font-scale)); height: calc(19px * var(--ui-font-scale));" t="1784782119406" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="8756" width="200" height="200"><path d="M512 0C230.912 0 0 228.864 0 508.928s230.912 508.928 512 508.928 512-228.864 512-508.928S794.112 0 512 0z m0 933.376c-234.496 0-427.008-190.464-427.008-424.448S276.48 84.992 512 84.992s427.008 190.464 427.008 424.448-192.512 423.936-427.008 423.936z" p-id="8757" fill="#8a8a8a"></path><path d="M511.488 53.248v927.744L814.08 870.4l128.512-265.216V296.96L742.4 107.008 511.488 53.248z" p-id="8758" fill="#8a8a8a"></path></svg>
            </div>
        </div>
        </div>
    </div>
</template>
<style scoped>
@import "./styles/menu-bar.css";

/* animations */
/*
  进入和离开动画可以使用不同
  持续时间和速度曲线。
*/
.slide-fade-enter-active {
    transition: all 0.2s ease-out;
}

.slide-fade-leave-active {
    transition: all 0.2s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-fade-enter-from,
.slide-fade-leave-to {
    transform: translateX(10px);
    opacity: 0;
}
</style>
