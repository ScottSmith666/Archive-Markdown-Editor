<script setup>
import {useTabManStore} from "../../store/tab-man";
import {useI18nStore} from "../../store/i18n";
import {useSettingsManStore} from "../../store/settings-man";
import {computed, onBeforeUnmount, onMounted, ref, watch} from "vue";

// 「编辑区主题设置」右侧的示例预览是一枚真实的 Monaco Editor 实例。
// monaco 本体和随包语言表在 Editor.vue、tool-editor-core.js 里已经 import 过，ESM 下是同一个模块
// 实例，这里再 import 不会重复初始化，只保证「启动后直接进设置页」时语言和主题都已就绪
import * as monaco from "../../../../../libs/third_party/monaco-editor/esm/vs/editor/editor.api.js";
import "../../../../../libs/third_party/monaco-editor/esm/vs/basic-languages/monaco.contribution.js";
import {registerBuiltinEditorThemes} from "../../monaco-builtin-editor-themes.js";
import {editorSampleCode, editorSampleLanguages} from "./editor-theme-samples.js";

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
 * 设置渲染区主题：ame_viewer_theme: "default" || "vue" || "lapis" || "notion" || "gitbook" ||
 * "mist" || "purple" || "solarized" || "dracula" || "one-dark" || "nord" || "latex" || "devtech"
 * （主题名为英文；内置CSS见 src/main/themes/default-viewer-theme.js，强调色表见 root_vars.js。
 *   选中某项时右侧给出示例预览，取值变化即时生效于渲染区、导出PDF与导出HTML。
 *   下拉里除了这13个内置名，还会列出「主题编辑器」存下来的自定义主题名，
 *   那份名单由主进程枚举 ~/.ame_conf/themes/viewer-theme.*.css 得到，本文件不写死第二份）
 * 设置编辑区主题：ame_editor_theme: "vs" || "atom-light" || "github-light" ||
 * "material-light" || "vs-dark" || "darcula" || "material-dark" || "atom-dark" ||
 * "github-dark" || "one-dark-pro" || "monokai-pro" <- 前面这11个均为内置，后面的选项为自定义
 * （11个内置名同时用于左侧下拉与右侧示例预览；vs 与 vs-dark 由 Monaco 自带，其余9个在
 *   src/renderer/src/monaco-builtin-editor-themes.js 里注册。选中某项时右侧用一枚真实的只读
 *   Monaco 实例给出示例预览，示例语言见 components/main/editor-theme-samples.js，
 *   「编辑器」栏的字号/行号等设置也同步反映到这份示例上）
 * 设置主题模式：ame_theme_mode: <string>，"light" || "dark", 初始化默认为"light"
 * -----外观-----
 * 设置主题色：ame_theme_color: <string>，'#rrggbb'，初始化默认为"#42b983"（Vue绿）
 * 预设色走下拉列表，最后一项是"custom"（自定义）：选中后右侧出现一个带固定井号前缀的输入框，
 * 里面只填六位（或三位短写）十六进制，井号由界面画好、写回设置时才补上
 * 生效范围：菜单、标签页、按钮、弹窗、图标、界面里选中的文字等；
 * 编辑器（Monaco）、渲染区（viewer主题与打印页）以及welcome页「设置...」「退出AME」两处高亮不参与。
 * 带透明度的配色只换色相、不透明度原样保留，口径见 assets/base.css 的「主题色」注释块。取值变化即时生效
 * 界面字体放大倍数：ui_font_scale: <number>，1~3，支持1.5这样的小数倍，初始化默认为1
 * 除编辑区（Monaco）与渲染区（viewer主题）外的界面字体与配套的间距、尺寸按该倍数放大，取值变化即时生效
 * 界面空白处颜色：ui_blank_color: <string>，'#rrggbb'，初始化默认为"#ffffff"（白色）
 * 预设两项是白色与黑夜模式常用的黑灰"#1e1e1e"，最后一项同样是"custom"（自定义），写法与上面「主题色」一致。
 * 生效范围：菜单条、下拉菜单、标签栏、各处弹窗、输入框与最底层的界面底色；
 * 编辑器（Monaco）与渲染区不参与（渲染区那一格的底色由预览区主题声明的 --viewer-pane-bg 决定）。取值变化即时生效
 * 界面默认文字颜色：ui_text_color: <string>，'#rrggbb'，初始化默认为"#000000"（黑色）
 * 预设两项是黑色与白色，最后一项同样是"custom"（自定义）。只作用于「没有单独指定颜色」的文字
 * （写明颜色的各档灰、红蓝提示、主题色高亮一概不动）；编辑器与渲染区同样不参与。取值变化即时生效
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

// 「外观→主题色」的预设色。option 的 value 直接就是颜色码，选中即写进 ame_theme_color，
// 这样下拉框的取值和设置项存的是同一个东西，不用再另记一份「当前选了哪个预设」。
// 顺序与 i18n 里 settings.appearance.subCaptions.themeColorOptions 的前八条一一对应，最后一项是自定义
const themeColorPresets = ["#42b983", "#3b82f6", "#7c4dff", "#e0457b", "#ef5350", "#f5a623", "#16a085", "#64748b"];

// 去掉可能粘进来的井号并统一小写，输入框内外都靠它归一
const normalizeThemeColorHex = (value) => String(value === undefined || value === null ? "" : value).trim().toLowerCase().replace(/^#/, "");

// 预设模式 / 自定义模式，必须由这里自己记住，不能拿当前颜色去反推：
// 反推的话，只要当前色恰好是某个预设色（比如默认的 Vue 绿），下拉框就永远回不到「自定义」，
// 那个颜色输入框也就永远出不来
const themeColorCustomMode = ref(!themeColorPresets.includes(settingsManStore.ameThemeColor));

const ame_theme_color_preset = computed({
    get: () => {
        if (themeColorCustomMode.value) {
            return "custom";
        }
        // 比的是 store 规范过的 ameThemeColor（脏值已经退回默认绿），不是原始存储值，
        // 否则手改过 localStorage 时下拉框会显示成一个名单外的选项
        const current = settingsManStore.ameThemeColor;
        return themeColorPresets.includes(current) ? current : themeColorPresets[0];
    },
    set: (newValue) => {
        if (newValue === "custom") {
            // 选「自定义」只切模式并露出输入框，颜色本身保持不动，等用户在框里改
            themeColorCustomMode.value = true;
            return;
        }
        themeColorCustomMode.value = false;
        settingsManStore.changeUserSettings(['ame_theme_color', newValue]);
    }
});

// 自定义输入框：井号是画在框前的固定前缀，所以里面只有十六进制部分，写回设置时才补井号
const themeColorHexInput = ref(settingsManStore.ameThemeColor.slice(1));

// 从预设下拉、「恢复默认设置」等处改色时同步输入框。
// 自己打字触发的那次不覆盖：六位打满时新颜色正好等于输入框内容，比较相等就不会打断打字
watch(() => settingsManStore.ameThemeColor, (newColor) => {
    if (normalizeThemeColorHex(themeColorHexInput.value) !== newColor.slice(1)) {
        themeColorHexInput.value = newColor.slice(1);
    }
});

const applyThemeColorHex = () => {
    const hex = normalizeThemeColorHex(themeColorHexInput.value);
    // 只认六位，凑够六位才实时应用。三位短写留到失焦时再展开，
    // 否则打字打到一半（比如 "f0a"）就被当成合法颜色回写输入框，用户会发现字被打断
    if (!/^[0-9a-f]{6}$/.test(hex)) {
        return;
    }
    settingsManStore.changeUserSettings(['ame_theme_color', '#' + hex]);
};

// 失焦收尾：接受 "f0a" 这类三位短写，按 CSS 规则展开成六位并回填；
// 顺手把 "#ff8800" 这种连着井号粘进来的内容清成 "ff8800"（井号已经画在框前了），
// 六位以外的脏内容则回填成当前真正生效的颜色
const normalizeThemeColorHexInput = () => {
    const hex = normalizeThemeColorHex(themeColorHexInput.value);
    if (/^[0-9a-f]{3}$/.test(hex)) {
        const expanded = hex.split("").map((char) => char + char).join("");
        themeColorHexInput.value = expanded;
        settingsManStore.changeUserSettings(['ame_theme_color', '#' + expanded]);
        return;
    }
    themeColorHexInput.value = /^[0-9a-f]{6}$/.test(hex) ? hex : settingsManStore.ameThemeColor.slice(1);
};

// =====「界面空白处颜色」「界面默认文字颜色」两项
// 写法与上面「主题色」逐项对应（预设下拉的 value 直接就是颜色码；自定义模式必须由这里自己记住，
// 不能拿当前颜色反推；井号画在框前、框里只填十六进制；失焦时把三位短写按 CSS 规则展开成六位），
// 只是把「存哪个键、预设有哪些、读哪个规范值」抽成参数，两项共用同一份实现。
// 「主题色」那一项原样保留没有改：它先落地、行为已经过实测，不为省几十行去动它
const uiColorItem = (settingsKey, presetColors, canonicalGetter) => {
    const customMode = ref(!presetColors.includes(settingsManStore[canonicalGetter]));

    const preset = computed({
        get: () => {
            if (customMode.value) {
                return "custom";
            }
            // 比的是 store 规范过的颜色（脏值已退回各自默认色），不是原始存储值
            const current = settingsManStore[canonicalGetter];
            return presetColors.includes(current) ? current : presetColors[0];
        },
        set: (newValue) => {
            if (newValue === "custom") {
                // 选「自定义」只切模式并露出输入框，颜色本身保持不动，等用户在框里改
                customMode.value = true;
                return;
            }
            customMode.value = false;
            settingsManStore.changeUserSettings([settingsKey, newValue]);
        }
    });

    const hexInput = ref(settingsManStore[canonicalGetter].slice(1));

    // 从预设下拉、「恢复默认设置」等处改色时同步输入框；自己打字触发的那次不覆盖（同「主题色」那条）
    watch(() => settingsManStore[canonicalGetter], (newColor) => {
        if (normalizeThemeColorHex(hexInput.value) !== newColor.slice(1)) {
            hexInput.value = newColor.slice(1);
        }
    });

    // 六位打满才实时应用，三位短写留到失焦再展开，免得打字打到一半就被回写打断
    const applyHex = () => {
        const hex = normalizeThemeColorHex(hexInput.value);
        if (!/^[0-9a-f]{6}$/.test(hex)) {
            return;
        }
        settingsManStore.changeUserSettings([settingsKey, '#' + hex]);
    };

    const normalizeHexInput = () => {
        const hex = normalizeThemeColorHex(hexInput.value);
        if (/^[0-9a-f]{3}$/.test(hex)) {
            const expanded = hex.split("").map((char) => char + char).join("");
            hexInput.value = expanded;
            settingsManStore.changeUserSettings([settingsKey, '#' + expanded]);
            return;
        }
        hexInput.value = /^[0-9a-f]{6}$/.test(hex) ? hex : settingsManStore[canonicalGetter].slice(1);
    };

    return { preset, customMode, hexInput, applyHex, normalizeHexInput };
};

// 预设色：界面空白处给白色与黑夜模式常用的那档黑灰；界面默认文字给黑与白。
// 顺序与 i18n 里 uiBlankColorOptions / uiTextColorOptions 的前两条一一对应，最后一项是自定义
const uiBlankColorPresets = ["#ffffff", "#1e1e1e"];
const uiTextColorPresets = ["#000000", "#ffffff"];

const {
    preset: ui_blank_color_preset,
    customMode: uiBlankColorCustomMode,
    hexInput: ui_blank_color_hex_input,
    applyHex: applyUiBlankColorHex,
    normalizeHexInput: normalizeUiBlankColorHexInput
} = uiColorItem('ui_blank_color', uiBlankColorPresets, 'uiBlankColor');

const {
    preset: ui_text_color_preset,
    customMode: uiTextColorCustomMode,
    hexInput: ui_text_color_hex_input,
    applyHex: applyUiTextColorHex,
    normalizeHexInput: normalizeUiTextColorHexInput
} = uiColorItem('ui_text_color', uiTextColorPresets, 'uiTextColor');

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

// 内置预览区主题名单。每个名字对应 src/main/themes/default-viewer-theme.js 里一个
// export const xxxViewerTheme，以及启动时落盘的 ~/.ame_conf/themes/viewer-theme.<名字>.css
// （编辑器主题那一栏也是这么写死的，两处口径相同）
const builtinViewerThemeOptions = [
    "default", "vue", "lapis", "notion", "gitbook", "mist", "purple",
    "solarized", "dracula", "one-dark", "nord", "latex", "devtech",
    "aemeath", "aemeath-dark",
];

/* 用户在「主题编辑器」里存下来的自定义主题名（内置那批由主进程滤掉，不会重复出现）。
   下拉框 = 内置 + 自定义：存好之后回到这一栏就能选到，因为两边取的都是同一个磁盘文件
   （Viewer.vue、导出PDF、导出HTML都是按名字现取那份CSS） */
const customViewerThemeOptions = ref([]);

const viewerThemeOptions = computed(() => builtinViewerThemeOptions.concat(customViewerThemeOptions.value));

const loadCustomViewerThemeOptions = async () => {
    customViewerThemeOptions.value = await window.themesManPreload.getAllCustomViewerThemeName();
};

// 组件没有keep-alive，切回设置页就是重新挂载，所以每次挂载重读一次，清单不会过期
loadCustomViewerThemeOptions();

/* 示例预览里的样张：一份覆盖全元素的静态HTML（标题三级、行内标记、列表、任务列表、
   引用、五种 markdown-alert、表格、代码块、分隔线），用来把两套主题的差异一次性摆出来。
   中英各一句是必要的——衬线/首行缩进这类中文排版向的主题（latex、mist）只有汉字才看得出效果。
   这是样式样张不是界面文案，所以不进 i18n；界面文案（“示例预览”那行）在 i18n 里。 */
const viewerThemePreviewSample = `
    <h1>Heading One</h1>
    <p>渲染区的观感差异，主要看标题、引用、代码块与表格这四块。The quick brown fox jumps over the lazy dog.</p>
    <h2>Heading Two</h2>
    <p>支持 <strong>加粗</strong>、<em>斜体</em>、<code>inline code</code>、<mark>高亮</mark>、<s>删除</s> 与 <a href="#top">链接</a>。</p>
    <ul>
        <li>无序列表第一项</li>
        <li>无序列表第二项</li>
    </ul>
    <ol>
        <li>有序列表第一项</li>
        <li>有序列表第二项</li>
    </ol>
    <p><input type="checkbox" checked> 任务列表已完成项</p>
    <p><input type="checkbox"> 任务列表未完成项</p>
    <blockquote>引用块：The best way to predict the future is to invent it.</blockquote>
    <div class="markdown-alert markdown-alert-note"><p class="markdown-alert-title">Note</p><p>一种 markdown-alert 配色。</p></div>
    <div class="markdown-alert markdown-alert-warning"><p class="markdown-alert-title">Warning</p><p>另一种 markdown-alert 配色。</p></div>
    <table>
        <thead><tr><th>字段</th><th>说明</th></tr></thead>
        <tbody>
            <tr><td><code>ame_viewer_theme</code></td><td>当前选中的预览区主题</td></tr>
            <tr><td><code>--viewer-main-color</code></td><td>该主题的强调色</td></tr>
        </tbody>
    </table>
    <pre class="language-js"><code class="language-js"><span class="token keyword">const</span> greet <span class="token operator">=</span> <span class="token punctuation">(</span>name<span class="token punctuation">)</span> <span class="token operator">=></span> <span class="token string">"hi "</span> <span class="token operator">+</span> name<span class="token punctuation">;</span>
<span class="token comment">// 代码块与四个 token 配色</span></code></pre>
    <hr>
    <h3>Heading Three</h3>
    <p>把鼠标移到标题、段落、表格单元格和图片上，能看出各主题的动效差别。</p>
`;

// 预览用的整份文档。iframe 用 srcdoc 装这份独立文档：主题CSS（可能是用户在「前往自定义主题...」
// 里手写的文件）在这里只是一份样式表，读不到设置页，也改不了界面
const buildViewerThemePreviewDoc = (rootVars, themeCss) => `<!doctype html>
<html lang="zh">
<head>
    <meta charset="UTF-8"/>
    <style>
        ${rootVars}
        ${themeCss}
        html, body {
            margin: 0;
            padding: 0;
            background-color: var(--viewer-pane-bg, #ffffff);
            /* 底纹也照屏幕上的样子给（示例样张比屏幕短，看不出滚动差别就够了） */
            background-image: var(--viewer-pane-bg-image, none);
            background-attachment: local;
        }
        #viewer-content {
            padding-top: 16px;
            padding-bottom: 16px;
            box-sizing: border-box;
        }
    </style>
</head>
<body>
    <div id="viewer-content">${viewerThemePreviewSample}</div>
</body>
</html>
`;

const viewerThemePreviewHtml = ref("");

const loadViewerThemePreview = async () => {
    const preview = await window.themesManPreload.getViewerThemePreview(ame_viewer_theme.value);
    viewerThemePreviewHtml.value = buildViewerThemePreviewDoc(preview.rootVars, preview.themeCss);
};

// 换主题立刻重出示例；首屏 setup 阶段先取一次，进设置页就能看到当前主题的样张
watch(ame_viewer_theme, loadViewerThemePreview);
loadViewerThemePreview();

const ame_editor_theme = computed({
    get: () => settingsManStore.userSettings.ame_editor_theme,
    set: (newValue) => {
        settingsManStore.changeUserSettings(['ame_editor_theme', newValue]);
    }
});

// 内置编辑器主题名单，左侧下拉框和右侧示例预览共用这一份，两处不会走偏。
// vs 与 vs-dark 是 Monaco 自带、随包就注册好的，其余 9 个来自 monaco-builtin-editor-themes.js
const editorThemeOptions = [
    "vs", "atom-light", "github-light", "material-light",
    "vs-dark", "darcula", "material-dark", "atom-dark",
    "github-dark", "one-dark-pro", "monokai-pro",
];

// 示例预览当前展示的示例语言，样张见 editor-theme-samples.js（markdown 打头，AME 用户最关心它）
const editorSampleLanguage = ref(editorSampleLanguages[0].value);

// 示例预览的编辑器实例与容器。预览只是给眼睛看的，组件卸载时必须 dispose：
// 不然它的 automaticLayout 会一直盯着一个已经不存在的 DOM 节点
let editorThemePreviewInstance = null;
const editorThemePreviewHost = ref(null);

/* 和真实编辑器同口径的那几项（主题、字号、制表符、行号、折叠、自动换行、缩略图、滚动条）：
   「编辑器」那一栏改任何一项，示例预览立刻跟着变，两栏的设置才都看得见效果。
   注意字号取 editor_font_size 且不乘 --ui-font-scale —— 界面字体放大倍数按设计就不管编辑器 */
const editorThemePreviewOptions = () => {
    const userSettings = settingsManStore.userSettings;
    return {
        theme: userSettings.ame_editor_theme,
        fontSize: Number(userSettings.editor_font_size),
        tabSize: Number(userSettings.editor_tab_size),
        lineNumbers: userSettings.enable_line_num,
        folding: userSettings.enable_code_fold === 1,
        wordWrap: userSettings.enable_auto_wrap_line,
        minimap: {
            enabled: userSettings.display_code_scale === 1,
        },
        scrollbar: {
            "vertical": userSettings.display_vertical_scrollbar,
            "horizontal": userSettings.display_horizon_scrollbar,
        },
    };
};

onMounted(() => {
    // 从欢迎页直接进设置页时 Editor.vue 还没挂载过，主题可能没注册，这里补一次（自带once守卫）
    registerBuiltinEditorThemes(monaco.editor);
    editorThemePreviewInstance = monaco.editor.create(editorThemePreviewHost.value, {
        ...editorThemePreviewOptions(),
        value: editorSampleCode[editorSampleLanguage.value],
        language: editorSampleLanguage.value,
        // 只读且禁 DOM 编辑：预览里的字改不动，也就不会有「改了却存不下来」的误会
        readOnly: true,
        domReadOnly: true,
        // 预览框会随窗口宽度换行、随字体倍数变高，尺寸得让它自己盯着
        automaticLayout: true,
        scrollBeyondLastLine: false,
        renderLineHighlight: "none",
        // 样张不值得弹补全，别在预览里抢设置页的焦点
        quickSuggestions: false,
    });
});

onBeforeUnmount(() => {
    if (editorThemePreviewInstance) {
        editorThemePreviewInstance.dispose();
        editorThemePreviewInstance = null;
    }
});

// 换示例语言：换正文顺带换语言，Monaco 按新语言的词法器重新着色
watch(editorSampleLanguage, (language) => {
    if (!editorThemePreviewInstance) {
        return;
    }
    editorThemePreviewInstance.setValue(editorSampleCode[language]);
    monaco.editor.setModelLanguage(editorThemePreviewInstance.getModel(), language);
});

// 主题与「编辑器」那几项一改，示例预览立刻照办
watch(() => [
    settingsManStore.userSettings.ame_editor_theme,
    settingsManStore.userSettings.editor_font_size,
    settingsManStore.userSettings.editor_tab_size,
    settingsManStore.userSettings.enable_line_num,
    settingsManStore.userSettings.enable_code_fold,
    settingsManStore.userSettings.enable_auto_wrap_line,
    settingsManStore.userSettings.display_code_scale,
    settingsManStore.userSettings.display_vertical_scrollbar,
    settingsManStore.userSettings.display_horizon_scrollbar,
], () => {
    if (editorThemePreviewInstance) {
        editorThemePreviewInstance.updateOptions(editorThemePreviewOptions());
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
                    <div class="viewer-theme-row">
                        <select class="input viewer-theme-select" v-model="ame_viewer_theme">
                            <option v-for="themeName in viewerThemeOptions" :key="themeName" :value="themeName">
                                {{ themeName }}
                            </option>
                        </select>
                        <div class="viewer-theme-preview">
                            <div class="viewer-theme-preview-caption">
                                {{ i18nStore.langPackage[settingsManStore.lang].settings.theme.subCaptions.viewerThemePreview }}
                            </div>
                            <!-- sandbox 只保留 allow-same-origin，不给 allow-scripts：主题CSS（可能是用户在
                                 「前往自定义主题...」里手写的文件）在这里没有脚本能力。实测空 sandbox 会让
                                 about:srcdoc 文档在这个自定义协议(ame-app://)下根本不加载，预览只剩一片白 -->
                            <iframe class="viewer-theme-preview-frame" sandbox="allow-same-origin"
                                  title="preview" :srcdoc="viewerThemePreviewHtml"></iframe>
                        </div>
                    </div>
                    <div style="height: calc(10px * var(--ui-font-scale));"></div>
                    <div class="viewer-theme-custom">
                        <!--按钮走全局的实心按钮样式（自动跟着主题色），点击即以「CSS」语言的
                            标签页打开「主题编辑器」；工具页按toolkind去重，同类工具只会开一个-->
                        <div class="confirm-dialog-confirm-button" @click="tabManStore.addTabPage(
                            {
                                'pageType': 'tools',
                                'pageTitle': i18nStore.langPackage[settingsManStore.lang].toolsPage.themeEditor.tabTitle,
                                'toolKind': 'themeEditor',
                                'pageLanguage': 'css'
                            })">
                            {{ i18nStore.langPackage[settingsManStore.lang].settings.theme.subCaptions.customViewerThemes }}
                        </div>
                    </div>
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
                    <div class="editor-theme-row">
                        <select class="input editor-theme-select" v-model="ame_editor_theme">
                            <option v-for="themeName in editorThemeOptions" :key="themeName" :value="themeName">
                                {{ themeName }}
                            </option>
                        </select>
                        <div class="editor-theme-preview">
                            <div class="editor-theme-preview-caption">
                                <span>{{ i18nStore.langPackage[settingsManStore.lang].settings.theme.subCaptions.editorThemePreview }}</span>
                                <!-- 语言名是专有名词，三种界面语言下写法一致，所以不进 i18n -->
                                <select class="input editor-theme-sample-select" v-model="editorSampleLanguage">
                                    <option v-for="sampleLanguage in editorSampleLanguages" :key="sampleLanguage.value"
                                            :value="sampleLanguage.value">
                                        {{ sampleLanguage.label }}
                                    </option>
                                </select>
                            </div>
                            <!-- 这里放的是真实的 Monaco Editor 实例（只读），不是截图也不是拼色块，
                                 所以主题改完立刻所见即所得，「编辑器」栏的字号、行号等设置也一并照出来 -->
                            <div class="editor-theme-preview-host" ref="editorThemePreviewHost"></div>
                        </div>
                    </div>
                </div>
            </div>
            <div style="height: calc(15px * var(--ui-font-scale));"></div>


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
                    <div class="settings-description">{{ i18nStore.langPackage[settingsManStore.lang].settings.appearance.subCaptions.themeColor }}</div>
                    <div style="height: calc(10px * var(--ui-font-scale));"></div>
                    <div class="theme-color-row">
                        <select class="input theme-color-select" v-model="ame_theme_color_preset">
                            <option value="#42b983">{{ i18nStore.langPackage[settingsManStore.lang].settings.appearance.subCaptions.themeColorOptions[0] }}</option>
                            <option value="#3b82f6">{{ i18nStore.langPackage[settingsManStore.lang].settings.appearance.subCaptions.themeColorOptions[1] }}</option>
                            <option value="#7c4dff">{{ i18nStore.langPackage[settingsManStore.lang].settings.appearance.subCaptions.themeColorOptions[2] }}</option>
                            <option value="#e0457b">{{ i18nStore.langPackage[settingsManStore.lang].settings.appearance.subCaptions.themeColorOptions[3] }}</option>
                            <option value="#ef5350">{{ i18nStore.langPackage[settingsManStore.lang].settings.appearance.subCaptions.themeColorOptions[4] }}</option>
                            <option value="#f5a623">{{ i18nStore.langPackage[settingsManStore.lang].settings.appearance.subCaptions.themeColorOptions[5] }}</option>
                            <option value="#16a085">{{ i18nStore.langPackage[settingsManStore.lang].settings.appearance.subCaptions.themeColorOptions[6] }}</option>
                            <option value="#64748b">{{ i18nStore.langPackage[settingsManStore.lang].settings.appearance.subCaptions.themeColorOptions[7] }}</option>
                            <option value="custom">{{ i18nStore.langPackage[settingsManStore.lang].settings.appearance.subCaptions.themeColorOptions[8] }}</option>
                        </select>
                        <div class="theme-color-custom" v-if="themeColorCustomMode">
                            <!--井号是固定前缀，输入框里只填十六进制-->
                            <span class="theme-color-sharp">#</span>
                            <input class="input theme-color-hex" type="text" maxlength="7" spellcheck="false"
                                   autocomplete="off" v-model="themeColorHexInput"
                                   @input="applyThemeColorHex" @blur="normalizeThemeColorHexInput"/>
                        </div>
                        <!--当前真正生效的颜色-->
                        <div class="theme-color-swatch" :style="{ backgroundColor: settingsManStore.ameThemeColor }"></div>
                    </div>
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
                    <div class="settings-description">{{ i18nStore.langPackage[settingsManStore.lang].settings.appearance.subCaptions.uiBlankColor }}</div>
                    <div style="height: calc(10px * var(--ui-font-scale));"></div>
                    <div class="theme-color-row">
                        <select class="input theme-color-select" v-model="ui_blank_color_preset">
                            <option value="#ffffff">{{ i18nStore.langPackage[settingsManStore.lang].settings.appearance.subCaptions.uiBlankColorOptions[0] }}</option>
                            <option value="#1e1e1e">{{ i18nStore.langPackage[settingsManStore.lang].settings.appearance.subCaptions.uiBlankColorOptions[1] }}</option>
                            <option value="custom">{{ i18nStore.langPackage[settingsManStore.lang].settings.appearance.subCaptions.uiBlankColorOptions[2] }}</option>
                        </select>
                        <div class="theme-color-custom" v-if="uiBlankColorCustomMode">
                            <!--井号是固定前缀，输入框里只填十六进制-->
                            <span class="theme-color-sharp">#</span>
                            <input class="input theme-color-hex" type="text" maxlength="7" spellcheck="false"
                                   autocomplete="off" v-model="ui_blank_color_hex_input"
                                   @input="applyUiBlankColorHex" @blur="normalizeUiBlankColorHexInput"/>
                        </div>
                        <!--当前真正生效的颜色-->
                        <div class="theme-color-swatch" :style="{ backgroundColor: settingsManStore.uiBlankColor }"></div>
                    </div>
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
                    <div class="settings-description">{{ i18nStore.langPackage[settingsManStore.lang].settings.appearance.subCaptions.uiTextColor }}</div>
                    <div style="height: calc(10px * var(--ui-font-scale));"></div>
                    <div class="theme-color-row">
                        <select class="input theme-color-select" v-model="ui_text_color_preset">
                            <option value="#000000">{{ i18nStore.langPackage[settingsManStore.lang].settings.appearance.subCaptions.uiTextColorOptions[0] }}</option>
                            <option value="#ffffff">{{ i18nStore.langPackage[settingsManStore.lang].settings.appearance.subCaptions.uiTextColorOptions[1] }}</option>
                            <option value="custom">{{ i18nStore.langPackage[settingsManStore.lang].settings.appearance.subCaptions.uiTextColorOptions[2] }}</option>
                        </select>
                        <div class="theme-color-custom" v-if="uiTextColorCustomMode">
                            <!--井号是固定前缀，输入框里只填十六进制-->
                            <span class="theme-color-sharp">#</span>
                            <input class="input theme-color-hex" type="text" maxlength="7" spellcheck="false"
                                   autocomplete="off" v-model="ui_text_color_hex_input"
                                   @input="applyUiTextColorHex" @blur="normalizeUiTextColorHexInput"/>
                        </div>
                        <!--当前真正生效的颜色-->
                        <div class="theme-color-swatch" :style="{ backgroundColor: settingsManStore.uiTextColor }"></div>
                    </div>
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
