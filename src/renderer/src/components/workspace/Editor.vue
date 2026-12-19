<script setup>
// init monaco editor i18n
import '../../../../../libs/third_party/monaco-editor/esm/vs/nls/lang/switch-lang.js';

// init monaco editor
import * as monaco from '../../../../../libs/third_party/monaco-editor/esm/vs/editor/editor.api.js';
import '../../../../../libs/third_party/monaco-editor/esm/vs/basic-languages/monaco.contribution.js';
import '../../../../../libs/third_party/monaco-editor/esm/vs/editor/contrib/contextmenu/browser/contextmenu.js';
import '../../../../../libs/third_party/monaco-editor/esm/vs/editor/contrib/clipboard/browser/clipboard.js';
import '../../../../../libs/third_party/monaco-editor/esm/vs/editor/contrib/inlineCompletions/browser/inlineCompletions.contribution.js';
import '../../../../../libs/third_party/monaco-editor/esm/vs/editor/contrib/find/browser/findController.js';
import './suggestions.js';

// import monaco editor themes
import Themes from "../../../../../libs/third_party/monaco-editor-themes";

// get Vue API
import {nextTick, onMounted, ref, watch} from "vue";
import {useTabManStore} from "../../store/tab-man";
import {useI18nStore} from "../../store/i18n";
import {useSettingsManStore} from "../../store/settings-man";
import {useFileManStore} from "../../store/file-man";
import {useRoute, onBeforeRouteUpdate} from 'vue-router';

import {exampleContent} from "./example.js";

// 数学片段的反斜杠预处理，与内置文档页共用同一份实现
import {processLatex} from "../../latex-preprocess.js";
import {getSuggestMetrics} from "../../monaco-widget-scale.js";

const route = useRoute();
const tabManStore = useTabManStore();
const i18nStore = useI18nStore();
const settingsManStore = useSettingsManStore();
const fileManStore = useFileManStore();

let monacoInstance;

// emit
const emit = defineEmits(['update', 'top', 'bottom']);

const updateMonacoEditorTheme = (monacoInstance) => {
    // 补全弹窗的字号和行高是 Monaco 在 JS 里算好后写成行内样式的，CSS 顶不动，只能用选项跟着界面倍数放大
    const suggestMetrics = getSuggestMetrics(
        Number(settingsManStore.userSettings.editor_font_size),
        settingsManStore.uiFontScale
    );
    monacoInstance.updateOptions({
        // 基础属性，固定不变
        contextmenu: true,
        language: 'markdown',
        automaticLayout: true,
        scrollBeyondLastLine: false,
        autoIndent: "advanced",
        formatOnPaste: true,
        dragAndDrop: false,

        // 可调节属性
        tabSize: Number(settingsManStore.userSettings.editor_tab_size),
        fontSize: Number(settingsManStore.userSettings.editor_font_size),
        ...suggestMetrics,
        lineNumbers: settingsManStore.userSettings.enable_line_num,
        folding: settingsManStore.userSettings.enable_code_fold === 1,
        wordWrap: settingsManStore.userSettings.enable_auto_wrap_line,
        autoClosingBrackets: settingsManStore.userSettings.enable_auto_closure,
        autoClosingDelete: settingsManStore.userSettings.enable_auto_closure,
        autoClosingQuotes: settingsManStore.userSettings.enable_auto_closure,
        scrollbar: {
            "vertical": settingsManStore.userSettings.display_vertical_scrollbar,
            "horizontal": settingsManStore.userSettings.display_horizon_scrollbar,
        },
        minimap: {
            enabled: settingsManStore.userSettings.display_code_scale === 1,
        },
        cursorSmoothCaretAnimation: settingsManStore.userSettings.display_editor_animation === 1,
        theme: settingsManStore.userSettings.ame_editor_theme,
    });
};

// 界面放大倍数一改，补全弹窗立刻跟着变：它是浮层，归界面管，不该等切换标签页时那次统一刷新
watch(() => settingsManStore.uiFontScale, () => {
    monacoInstance.updateOptions(getSuggestMetrics(
        Number(settingsManStore.userSettings.editor_font_size),
        settingsManStore.uiFontScale
    ));
});

// 菜单栏「编辑 → 查找」：信号量每自增一次，就给当前标签页对应的编辑器弹出Monaco查找工具栏
watch(() => settingsManStore.editorFindWidgetSignal, () => {
    monacoInstance.focus();
    // actions.find 由本文件顶部 import 的 findController.js 注册，取不到就不动作
    const findAction = monacoInstance.getAction("actions.find");
    if (findAction) {
        findAction.run();
    }
});

onBeforeRouteUpdate((to, from) => {
    // 页面变动时存储上一个旧页面的state
    tabManStore.changePropsOfTab(
        from.query.pageid,
        'viewState',
        monacoInstance.saveViewState()
    );
    // 页面变动时切换Monaco Editor Model
    let model = tabManStore.tabList.get(to.query.pageid).get('monacoEditorModel');
    updateMonacoEditorTheme(monacoInstance);
    monacoInstance.setModel(model);

    // 加载新编辑器页面的state
    monacoInstance.restoreViewState(tabManStore.tabList.get(to.query.pageid).get("viewState"));
    monacoInstance.focus();
    update(monacoInstance, to.query.pageid);
});

onMounted(() => {

    let monacoEditorObj = monaco.editor;

    // 注册编辑器样式
    Themes.register("github-light", Themes.themes.light.github, monacoEditorObj);
    Themes.register("atom-light", Themes.themes.light.atom, monacoEditorObj);
    Themes.register("material-light", Themes.themes.light.material, monacoEditorObj);

    Themes.register("darcula", Themes.themes.dark.darcula, monacoEditorObj);
    Themes.register("material-dark", Themes.themes.dark.material, monacoEditorObj);
    Themes.register("atom-dark", Themes.themes.dark.atom, monacoEditorObj);
    Themes.register("github-dark", Themes.themes.dark.github, monacoEditorObj);
    Themes.register("one-dark-pro", Themes.themes.dark["one-dark-pro"], monacoEditorObj);
    Themes.register("monokai-pro", Themes.themes.dark["monokai-pro"], monacoEditorObj);

    monacoInstance = monacoEditorObj.create(document.getElementById("editor"), {
        automaticLayout: true,
    });
    updateMonacoEditorTheme(monacoInstance);

    // 加载页面对应的model
    let model = tabManStore.tabList.get(route.query.pageid).get('monacoEditorModel');
    monacoInstance.setModel(model);
    // 加载对应编辑器页面的state
    monacoInstance.restoreViewState(tabManStore.tabList.get(route.query.pageid).get("viewState"));

    // 自动聚焦
    monacoInstance.focus();

    // 添加撤销、重做
    monacoInstance.addAction({
        // 唯一 ID
        id: 'custom-undo',
        // 菜单上显示的文字
        label: i18nStore.langPackage[settingsManStore.lang].contextMenu.inEditor.undo,
        // 指定快捷键 (可选)
        keybindings: [
            monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyZ,
        ],
        // 控制菜单项显示在哪个分组 (可选)
        // navigation 是顶部，modification 是中间，9_cutcopypaste 是剪贴板组
        contextMenuGroupId: 'navigation',
        // 点击后执行的逻辑
        run: function () {
            monacoInstance.trigger('source', 'undo');
            return null;
        }
    });
    monacoInstance.addAction({
        id: 'custom-redo',
        label: i18nStore.langPackage[settingsManStore.lang].contextMenu.inEditor.redo,
        keybindings: [
            monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyY,
        ],
        contextMenuGroupId: 'navigation',
        run: function () {
            monacoInstance.trigger('source', 'redo');
            return null;
        }
    });

    // 在 9_cutcopypaste 组添加“添加示例语句”
    monacoInstance.addAction({
        id: 'add-example',
        label: i18nStore.langPackage[settingsManStore.lang].contextMenu.inEditor.addExample,
        contextMenuGroupId: '9_cutcopypaste',
        run: function () {
            const selection = monacoInstance.getSelection();

            monacoInstance.executeEdits('example', [
                {
                    // 如果使用 selection，当有文本被选中时会替换它；否则在光标处插入
                    range: selection,
                    text: exampleContent,
                    forceMoveMarkers: true // 通常设置为 true
                }
            ]);

            // 让编辑器重新获得焦点，确保光标可见
            monacoInstance.focus();
            return null;
        }
    });

    // 在 9_cutcopypaste 组添加“粘贴多媒体”
    monacoInstance.addAction({
        id: 'paste-other-media',
        label: i18nStore.langPackage[settingsManStore.lang].contextMenu.inEditor.pasteMedia,
        keybindings: [
            monaco.KeyMod.CtrlCmd | monaco.KeyMod.Alt | monaco.KeyCode.KeyV,
        ],
        contextMenuGroupId: '9_cutcopypaste',
        run: async function () {
            let mediaMdFromClipboard = await window.clipboardPreload
                .mediaPaster(i18nStore.langPackage[settingsManStore.lang].editorPlace.pasteErrorMsg);
            const selection = monacoInstance.getSelection();
            monacoInstance.executeEdits('media-md', [
                {
                    range: selection,
                    text: mediaMdFromClipboard,
                    forceMoveMarkers: true
                }
            ]);
            monacoInstance.focus();
            return null;
        }
    });

    // 剪切快捷键
    monacoInstance.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyX, () => {
        monacoInstance.trigger('source', 'editor.action.clipboardCutAction');
    });

    // 复制快捷键
    monacoInstance.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyC, () => {
        monacoInstance.trigger('source', 'editor.action.clipboardCopyAction');
    });

    // 粘贴快捷键
    monacoInstance.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyV, () => {
        monacoInstance.trigger('source', 'editor.action.clipboardPasteAction');
    });

    // 监测内容改变事件
    monacoInstance.onDidChangeModelContent((event) => {
        if (fileManStore.isListenFileChange) {
            debounceChange()(() => {
                // 将标签上的关闭按钮换成圆形
                tabManStore.changePropsOfTab(
                    route.query.pageid,
                    'saved',
                    false
                );
                getPlanPiece(monacoInstance, route.query.pageid);
            });
        }
    });

    // Monaco Editor滚动事件
    // 滚动事件触发后，将从Monaco Editor中间行号开始，向两边各截取n/2倍Monaco Editor可视行数的文本传进渲染器
    monacoInstance.onDidScrollChange((event) => {
        if (route.query.pageid === tabManStore.currentOpenedPageId) {
            // 由于Monaco Editor切换Model时会自动执行onDidScrollChange事件，因此需要判断route param是否与打开的页面id相同
            let isUp = monacoInstance.getVisibleRanges().length === 0
                ? true
                : (monacoInstance.getVisibleRanges()[0].startLineNumber === 1);
            let isDown = monacoInstance.getVisibleRanges().length === 0
                ? true
                : (monacoInstance.getVisibleRanges()[0].endLineNumber
                    === tabManStore.tabList.get(route.query.pageid).get('monacoEditorModel').getLineCount());
            if (isUp) {  // Editor是否到顶
                emit('top');
            }

            if (isDown) {  // Editor是否到底
                emit('bottom');
            }

            debounceScroll()(() => {
                // 设置页面滚动、光标位置等状态
                // 页面滚动时存储本页面的state
                tabManStore.changePropsOfTab(
                    route.query.pageid,
                    'viewState',
                    monacoInstance.saveViewState()
                );
                getPlanPiece(monacoInstance, route.query.pageid);
            });
        }
    });

    nextTick(() => {
        let isUp = monacoInstance.getVisibleRanges().length === 0
            ? true
            : (monacoInstance.getVisibleRanges()[0].startLineNumber === 1);
        if (isUp) {  // Editor是否到顶
            emit('top');
        }
    });

    update(monacoInstance, route.query.pageid);
});

// methods
const debounceScroll = (delay = 15) => {
    // 滚动防抖
    let timeout = null;
    return function (fn) {
        if (timeout) clearTimeout(timeout);
        timeout = setTimeout(fn, delay);
    };
};

const debounceChange = (delay = 100) => {
    // 编辑防抖
    let timeout = null;
    return function (fn) {
        if (timeout) clearTimeout(timeout);
        timeout = setTimeout(fn, delay);
    };
};

// 数据及视图更新
const update = (monacoInstance, pageId) => {
    monacoInstance.focus();
    getPlanPiece(monacoInstance, pageId);
};

const getContentOfLineRange = (startLine, endLine, pageId) => {
    return tabManStore.tabList.get(pageId).get('monacoEditorModel').getValueInRange({
        startLineNumber: startLine,
        startColumn: 1,
        endLineNumber: endLine,
        endColumn: tabManStore.tabList.get(pageId).get('monacoEditorModel').getLineMaxColumn(endLine) // 获取该行最后一个字符的列号
    });
}

const getLineNumsOfVisualPage = (editor) => {
    const visibleRanges = editor.getVisibleRanges();
    if (visibleRanges.length > 0) {
        const startLine = visibleRanges[0].startLineNumber;
        const endLine = visibleRanges[0].endLineNumber;
        const middleLine = Math.floor((startLine + endLine - 1) / 2 + 0.5);
        return {
            'linesInVisualPage': (endLine - startLine + 1),  // 可视页面行数
            'lineNumAtPageTop': startLine,  // 可视页面第一行行数
            'lineNumAtPageCenter': middleLine,  // 可视页面中间行行数
            'lineNumAtPageBottom': endLine,  // 可视页面最后一行行数
        };
    } else {
        return {
            'linesInVisualPage': 1,
            'lineNumAtPageTop': 1,
            'lineNumAtPageCenter': 1,
            'lineNumAtPageBottom': 1,
        };
    }
};

const getPlanPiece = (monacoInstance, pageId) => {
    let fileTotalLines = tabManStore.tabList.get(pageId).get('monacoEditorModel').getLineCount();  // 编辑器内的文本总行数
    let vt = getLineNumsOfVisualPage(monacoInstance);
    let planCutContentLines = vt.linesInVisualPage * settingsManStore.renderDistance;  // 选区总长度，即可视页面行数与渲染距离之积
    let rangeFirstLineNumber = 1;  // 选区第一行行数
    let rangeLastLineNumber = fileTotalLines;  // 选区最后一行行数

    // 这里的逻辑是：
    // 0. 如果设置中开启了质量模式，则默认渲染编辑器内所有内容，下面的规则全部失效
    // 1. 如果编辑器内的文本行数小于等于可视页面行数与渲染距离之积，那就直接获取编辑器内所有内容
    // 2. 如果编辑器内的文本行数大于可视页面行数与渲染距离之积，则又分为3种情况：
    //    这里为了保证体验，则以可视页面中间行为基准向两边扩散截取内容。
    //     2.1. 如果(文本总行数 - 可视页面中间行行数 + 1)小于等于可视页面行数与渲染距离之积的一半，则获取编辑器内第(最后一行 - 可视页面行数与渲染距离之积 + 1)行至最后一行的内容
    //     2.2. 如果(可视页面中间行行数)小于等于可视页面行数与渲染距离之积的一半，则获取编辑器内第1行至第(可视页面行数与渲染距离之积)行的内容
    //     2.3. 如果(文本总行数 - 可视页面中间行行数 + 1)和(可视页面中间行行数)均大于可视页面行数与渲染距离之积的一半
    //        则获取编辑器内第(可视页面中间行行数 - 可视页面行数与渲染距离之积的一半 + 1)行至第(可视页面中间行行数 + 可视页面行数与渲染距离之积的一半)行的内容
    let pieceContent;
    // 分支0，开启质量模式
    if (settingsManStore.userSettings.render_mode === 'quality') {
        pieceContent = tabManStore.tabList.get(pageId).get('monacoEditorModel').getValue();
    } else if (settingsManStore.userSettings.render_mode === 'performance'
        || !settingsManStore.userSettings.render_mode  // 当旧版软件没有“渲染模式”这个设置选项时，默认无（undefined）则为性能模式
    ) {
        // 开启性能模式
        if (fileTotalLines <= planCutContentLines) {
            // 分支1
            pieceContent = tabManStore.tabList.get(pageId).get('monacoEditorModel').getValue();
        } else {
            if ((fileTotalLines - vt.lineNumAtPageCenter + 1) <= Math.floor(planCutContentLines / 2 + 0.5)) {
                // 分支2.1
                rangeFirstLineNumber = fileTotalLines - planCutContentLines + 1;
                rangeLastLineNumber = fileTotalLines;
            }
            if (vt.lineNumAtPageCenter <= Math.floor(planCutContentLines / 2 + 0.5)) {
                // 分支2.2
                rangeFirstLineNumber = 1;
                rangeLastLineNumber = planCutContentLines;
            }
            if ((fileTotalLines - vt.lineNumAtPageCenter + 1) > Math.floor(planCutContentLines / 2 + 0.5) &&
                vt.lineNumAtPageCenter > Math.floor(planCutContentLines / 2 + 0.5)) {
                // 分支2.3
                rangeFirstLineNumber = vt.lineNumAtPageCenter - Math.floor(planCutContentLines / 2 + 0.5) + 1;
                rangeLastLineNumber = vt.lineNumAtPageCenter + Math.floor(planCutContentLines / 2 + 0.5);
            }
            pieceContent = getContentOfLineRange(rangeFirstLineNumber, rangeLastLineNumber, pageId);
        }
    }
    emit('update', [
        processLatex(pieceContent), // 传内容片段过去，并处理latex时所需
        rangeFirstLineNumber,  // 传选区第一行数据，目的是通过这个来计算HTML片段内实际对应原始Markdown代码第几行
        vt.lineNumAtPageCenter,  // 传可视页面中间行数，目的是通过滚动编辑区使渲染区内容自动滚到对应编辑区的内容等高位置
    ]);
};
</script>

<template>
    <div class="editor">
        <div id="editor" class='code-editor'></div>
    </div>
</template>

<style scoped>
@import "./styles/editor.css";
</style>
<style>
/* 强制行号数字在一行显示，不准折行 */
/* 强制行号数字在一行显示，不准折行 */
.monaco-editor .line-numbers {
    white-space: nowrap !important;
}

/* ---- 补全弹窗与查找框（Ctrl+F）跟随「界面字体放大倍数」----
   补全弹窗的字号、行高由 monaco-widget-scale.js 走 Monaco 选项（那几项是 JS 写的行内样式，CSS 抢不过），
   这里只补它的外壳宽度和图标；查找框整块都是随包 CSS，直接在 CSS 里乘倍数。
   选择器统一带上 .editor-widget 抬一档特异性，压过 Monaco 自己的 .monaco-editor .xxx 规则——
   随包 CSS 之间的先后顺序不可控，抬特异性比到处写 !important 干净 */

/* 补全弹窗：外壳宽度是 JS 写的行内样式，用 min-width 顶过去（min-width 恒压过 width，不需要 !important，
   也不妨碍 Monaco 自己按视口收窄） */
.monaco-editor .editor-widget.suggest-widget {
    min-width: calc(430px * var(--ui-font-scale));
}
.monaco-editor .suggest-details {
    min-width: calc(330px * var(--ui-font-scale));
}
.monaco-editor .editor-widget.suggest-widget .monaco-list .monaco-list-row {
    padding-right: calc(10px * var(--ui-font-scale));
    background-position: calc(2px * var(--ui-font-scale)) calc(2px * var(--ui-font-scale));
}
.monaco-editor .editor-widget.suggest-widget .monaco-list .monaco-list-row > .contents {
    padding-left: calc(2px * var(--ui-font-scale));
}
.monaco-editor .editor-widget.suggest-widget .monaco-list .monaco-list-row .icon {
    width: calc(16px * var(--ui-font-scale));
    height: calc(16px * var(--ui-font-scale));
    margin-left: calc(2px * var(--ui-font-scale));
}
.monaco-editor .editor-widget.suggest-widget .monaco-list .monaco-list-row .suggest-icon {
    margin-right: calc(4px * var(--ui-font-scale));
    /* 类型图标是 codicon，字号被 codicon.css 写死 16px，不乘的话放大后只剩左边一小点 */
    font-size: calc(16px * var(--ui-font-scale));
}
.monaco-editor .editor-widget.suggest-widget > .message {
    padding-left: calc(22px * var(--ui-font-scale));
}
.monaco-editor .suggest-details > .monaco-scrollable-element > .body > .header > .type {
    margin: 0 calc(24px * var(--ui-font-scale)) 0 0;
    padding: calc(4px * var(--ui-font-scale)) 0 calc(4px * var(--ui-font-scale)) calc(5px * var(--ui-font-scale));
}
.monaco-editor .suggest-details > .monaco-scrollable-element > .body > .docs {
    padding: calc(4px * var(--ui-font-scale)) calc(5px * var(--ui-font-scale));
}

/* 查找框：整体高度是 Monaco 用 _getHeight() 量完输入框高度、再加几个不缩水的常数算出来写成行内样式的，
   所以只放大输入框自身（min-height）让 JS 跟着把框撑高，.find-part/.replace-part 的 margin-top 保持 3px 不乘，
   否则框的高度赶不上内容，底部会被裁掉 */
.monaco-editor .editor-widget.find-widget {
    /* 倍数大了以后按倍数撑宽；再用 min() 兜住编辑器宽度。260px 这条经验值 = 条子自身的右偏（随滚动条、
       小地图变化，实测最宽 148，开小地图还要再加）+ Monaco 自己预留的 43px，
       兜紧一点宁可输入框短一截，也别顶出编辑器左边界裁掉半截 */
    min-width: min(calc(419px * var(--ui-font-scale)), calc(100% - 260px));
    line-height: calc(19px * var(--ui-font-scale));
    padding: 0 calc(4px * var(--ui-font-scale)) 0 calc(9px * var(--ui-font-scale));
}
.monaco-editor .editor-widget.find-widget > .find-part,
.monaco-editor .editor-widget.find-widget > .replace-part {
    margin: 3px calc(25px * var(--ui-font-scale)) 0 calc(17px * var(--ui-font-scale));
    font-size: calc(12px * var(--ui-font-scale));
}
.monaco-editor .editor-widget.find-widget > .find-part .monaco-inputbox,
.monaco-editor .editor-widget.find-widget > .replace-part .monaco-inputbox {
    min-height: calc(25px * var(--ui-font-scale));
    font-size: calc(13px * var(--ui-font-scale));
}
.monaco-editor .editor-widget.find-widget .monaco-findInput .input {
    font-size: calc(13px * var(--ui-font-scale));
}
.monaco-editor .editor-widget.find-widget > .find-part .monaco-inputbox > .ibwrapper > .input,
.monaco-editor .editor-widget.find-widget > .find-part .monaco-inputbox > .ibwrapper > .mirror,
.monaco-editor .editor-widget.find-widget > .replace-part .monaco-inputbox > .ibwrapper > .input,
.monaco-editor .editor-widget.find-widget > .replace-part .monaco-inputbox > .ibwrapper > .mirror {
    padding-top: calc(2px * var(--ui-font-scale));
    padding-bottom: calc(2px * var(--ui-font-scale));
}
/* 输入框右边三个开关（区分大小写/全词/正则）的宽度是 Monaco 在 JS 里按每个 22px 硬算的，
   行内写成 width: calc(100% - 66px)，不跟着放大就会让文字压在开关底下，这里同步留位。
   只作用于 .find-part，替换输入框没有开关，不该扣这块；70px 比它硬算的 66px 多留点余量，免得文字末端贴着开关 */
.monaco-editor .editor-widget.find-widget > .find-part .monaco-inputbox > .ibwrapper > .input,
.monaco-editor .editor-widget.find-widget > .find-part .monaco-inputbox > .ibwrapper > .mirror {
    width: calc(100% - calc(70px * var(--ui-font-scale))) !important;
}
.monaco-editor .find-widget .monaco-findInput > .controls {
    top: calc(3px * var(--ui-font-scale));
    right: calc(2px * var(--ui-font-scale));
}
.monaco-editor .find-widget .monaco-custom-toggle {
    width: calc(20px * var(--ui-font-scale));
    height: calc(20px * var(--ui-font-scale));
    padding: calc(1px * var(--ui-font-scale));
    margin-left: calc(2px * var(--ui-font-scale));
    font-size: calc(16px * var(--ui-font-scale));
}
.monaco-editor .editor-widget.find-widget > .find-part .find-actions,
.monaco-editor .editor-widget.find-widget > .replace-part .replace-actions {
    height: calc(25px * var(--ui-font-scale));
}
.monaco-editor .editor-widget.find-widget .matchesCount {
    margin: 0 0 0 calc(3px * var(--ui-font-scale));
    padding: calc(2px * var(--ui-font-scale)) 0 0 calc(2px * var(--ui-font-scale));
    height: calc(25px * var(--ui-font-scale));
    line-height: calc(23px * var(--ui-font-scale));
}
.monaco-editor .editor-widget.find-widget .button {
    width: calc(16px * var(--ui-font-scale));
    height: calc(16px * var(--ui-font-scale));
    padding: calc(3px * var(--ui-font-scale));
    margin-left: calc(3px * var(--ui-font-scale));
    font-size: calc(16px * var(--ui-font-scale));
}
/* 下面几条是 Monaco 对 .button 的变体写的特殊尺寸，特异性会和上面那条打平，
   所以在这里按同样的写法重写一遍并乘上倍数，谁在前谁在后都不影响结果 */
.monaco-editor .editor-widget.find-widget .codicon-find-selection {
    width: calc(22px * var(--ui-font-scale));
    height: calc(22px * var(--ui-font-scale));
    padding: calc(3px * var(--ui-font-scale));
    font-size: calc(16px * var(--ui-font-scale));
}
.monaco-editor .editor-widget.find-widget .button.left {
    margin: calc(4px * var(--ui-font-scale)) 0 calc(4px * var(--ui-font-scale)) calc(5px * var(--ui-font-scale));
}
.monaco-editor .editor-widget.find-widget .button.wide {
    width: auto;
    padding: 1px calc(6px * var(--ui-font-scale));
    top: calc(-1px * var(--ui-font-scale));
}
.monaco-editor .editor-widget.find-widget .button.toggle {
    width: calc(18px * var(--ui-font-scale));
}
.monaco-editor .editor-widget.find-widget > .button.codicon-widget-close {
    top: calc(5px * var(--ui-font-scale));
    right: calc(4px * var(--ui-font-scale));
}
</style>
