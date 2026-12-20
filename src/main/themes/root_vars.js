// 打印页（导出PDF）与导出HTML是各自独立的文档，界面里那套 --main-color 变量在这里既拿不到
// 也不该拿到，所以渲染区要用的变量必须在这里自带一份，取值和 app 内 assets/base.css 的 :root
// 逐位一致，否则就成了「屏幕上按渲染区的颜色、纸上按另一个颜色」。
//
// 分工：这里只有「与主题无关」的公共变量。
// - 每个内置预览区主题自己的强调色、底色、正文色，写在各自那份CSS开头的 :root 里
//   （src/main/themes/default-viewer-theme.js），随 ~/.ame_conf/themes/viewer-theme.<名>.css
//   一起落盘、一起注入，用户改那个文件就能连颜色一起改；
// - 注入顺序是「这份公共变量在前、主题CSS在后」（print/index.js 与 export_html_template.js
//   同一口径），所以主题自己声明过的变量一定盖得过这里的兜底值；
// - 用户在「前往自定义主题...」里自建的、没写 --viewer-* 变量的主题文件，由这里兜住，
//   不会渲染成浏览器默认色。
//
// markdown-alert 的十个变量与各主题无关，跟着这份一起给。
export const rootVars = `
:root {
    --viewer-main-color: #42b983;
    --viewer-main-color-R: 66;
    --viewer-main-color-G: 185;
    --viewer-main-color-B: 131;

    /* 旧变量：用户在「前往自定义主题...」里写的主题文件是按 --main-color 写的（内置主题改名前的写法），
       这里继续给一份定值，那些主题文件在 app 内、打印页、导出HTML三处的表现才和改名前完全一致 */
    --main-color: #42b983;
    --main-color-R: 66;
    --main-color-G: 185;
    --main-color-B: 131;

    --markdown-alert-note-color: rgba(47, 129, 247, 1);
    --markdown-alert-note-bg-color: rgba(47, 129, 247, 0.06);
    --markdown-alert-tip-color: rgba(63, 185, 80, 1);
    --markdown-alert-tip-bg-color: rgba(63, 185, 80, 0.06);
    --markdown-alert-important-color: rgba(163, 113, 247, 1);
    --markdown-alert-important-bg-color: rgba(163, 113, 247, 0.06);
    --markdown-alert-warning-color: rgba(210, 153, 34, 1);
    --markdown-alert-warning-bg-color: rgba(210, 153, 34, 0.06);
    --markdown-alert-caution-color: rgba(248, 81, 73, 1);
    --markdown-alert-caution-bg-color: rgba(248, 81, 73, 0.06);
}
`;
