// Monaco 浮层（补全弹窗）跟着「设置 → 外观 → 界面字体放大倍数」放大时需要的尺寸换算。
//
// 【为什么只有补全弹窗要走 JS 选项】
// 补全弹窗的列表行高、行字号、右侧详情面板字号，是 Monaco 在 JS 里算好之后直接写成行内样式的
// （行元素上是 style="height:19px; line-height:19px; font-size:14px"），页面 CSS 抢不过行内样式，
// 所以只能用它自己的 suggestFontSize / suggestLineHeight 两个选项来放大。
// 对比一下：查找框（Ctrl+F）的字号、按钮、间距都是随包的 CSS，可以在 CSS 里乘倍数；
// 右键菜单在 Monaco 自己 attachShadow 出来的 shadow root 里，只能靠自定义属性继承进去
// （见 base.css 的 --ame-monaco-menu-font-size）。
//
// 【这里的行比例从哪来】
// 编辑器没有显式设置 lineHeight，Monaco 会按它自己的 GOLDEN_LINE_HEIGHT_RATIO 算行高
// （mac 1.5，其他系统 1.35，见 monaco-editor/esm/vs/editor/common/config/fontInfo.js）。
// 这里跟着同一个比例算，是为了让「放大倍数 = 1」时算出来的值就是 Monaco 原本的默认值，不改动现状。
const GOLDEN_LINE_HEIGHT_RATIO = navigator.userAgent.includes("Mac") ? 1.5 : 1.35;

// 编辑器字号（editor_font_size）与界面放大倍数 → 补全弹窗用的字号与行高
export const getSuggestMetrics = (editorFontSize, uiFontScale) => {
    return {
        "suggestFontSize": Math.round(editorFontSize * uiFontScale),
        // Monaco 把补全项行高夹在 8~1000，这里下限对齐，避免极端设置下算出 0
        "suggestLineHeight": Math.max(8, Math.round(editorFontSize * GOLDEN_LINE_HEIGHT_RATIO * uiFontScale))
    };
};
