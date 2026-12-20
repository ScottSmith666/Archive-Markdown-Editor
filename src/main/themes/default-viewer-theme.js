/*
 * AME 内置的「预览区主题」CSS 集合（设置 > 主题 > 预览区主题设置）。
 *
 * 一主题一常量，每个常量都是一份完整、独立的CSS：AME 首次启动（或该主题文件还不存在）时，
 * src/main/index.js 把它们逐个落成 ~/.ame_conf/themes/viewer-theme.<主题名>.css
 * （鸿蒙落在 appData 下的 .ame_conf 里）。之后 app 内预览、导出PDF的打印页、导出HTML 拿到的
 * 都是磁盘上那份文件（见 src/main/ipc/modules/themesIpc.js 的 get-viewer-theme），
 * 用户改那个 css 文件就能改观感；改这里只影响“首次落盘”的内容。
 *
 * 主题CSS的生效边界（12 个内置主题都守这条，用户自定义主题建议照做）：
 * 只在 :root 上声明 --viewer-* 前缀的变量，只挑 #viewer-content 子树里的元素写样式，
 * 绝不写 body / 界面类名。渲染区那一格的底色由 AME 自己的样式读 --viewer-pane-bg、
 * 底纹读 --viewer-pane-bg-image（viewer.css 的 .viewer-area、print.css 的 html/body、
 * export_html_template.js 的 body），主题自己写 body 会把整个应用界面染掉。界面配色走 --main-color，与渲染区互不干扰，
 * 口径见 src/renderer/src/assets/base.css 的「主题色」与「渲染区」两块注释。
 *
 * 关于来源：以下主题均为本仓库按各风格的公开观感（配色倾向、字体气质、标题与引用的处理方式、
 * 代码块明暗）自行编写的同风格样式，不复制任何上游主题文件的代码；名字沿用社区通用英文名。
 *
 * 加一个内置主题三步：① 在这里补一个 export const xxxViewerTheme = `完整CSS`；
 * ② 补进文件末尾的 builtinViewerThemes（键即主题名，也是磁盘文件名里那一段）；
 * ③ 在 Settings.vue 的 viewerThemeOptions 里补上这个英文名。
 */

export const defaultViewerTheme = `
#viewer-content {
    max-width: 90%;
    margin: 0 auto;
}

.md-block {
    overflow-x: scroll;
    padding-top: 5px;
    padding-bottom: 5px;
}

.md-block::-webkit-scrollbar {
    display: none;
}

.table-container {
    overflow-x: scroll;
}

#viewer-content > p {
    word-spacing: 0.1rem;
    line-height: 1.9rem;
    margin: 3px;
}

#viewer-content ol li {
    padding-left: 0.5rem;
}

#viewer-content > h5.md-focus:before {
    top: 2px;
}

::-moz-selection {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.5);
}

::selection {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.5);
}

/* h1-h3 */
#viewer-content > h1,
#viewer-content > h2,
#viewer-content > h3 {
    font-style: normal;
}

#viewer-content > h1,
#viewer-content > h2 {
    /*text-align: center;*/
    text-align: left;
    margin-top: 2rem;
    margin-bottom: 1rem;
}

#viewer-content > h1 {
    font-size: 2.4rem;
    position: relative;
    overflow: hidden;
    transition: transform 0.4s ease;
    transform-origin: left;  /* 加上这条，文字就会从右往左缩小 */
}

#viewer-content > h1:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, #e8f4ee, #e8f4ee30);
    transition: transform 0.4s ease;
    transform: scaleX(0);
    transform-origin: left;
    z-index: -1;
}

#viewer-content > h1:hover {
    transform: scale(1.1);
}

#viewer-content > h1:hover {  /* 修改文字放大动效 */
    transform: scale(1.1);
    transform-origin: left;  /* 设置起点 */
}

#viewer-content > h1:hover:before {
    transform: scaleX(1);
}

#viewer-content > h2 {
    font-size: 1.8rem;
    position: relative;
    padding-bottom: 0;
    font-weight: bold;
    margin-bottom: 0;
    transition: transform 0.3s ease;
    transform-origin: left;  /* 设置起点 */
}

#viewer-content > h2:after {
    content: "";
    display: block;
    /*width: 30rem;*/
    width: 100%;
    height: 2.5px;
    margin: 0.5rem auto 0;
    margin-left: 0 !important;
    background: linear-gradient(90deg, var(--viewer-main-color), #e8f4ee30);
    border-radius: 10px;
    transform: scaleX(0);
    transition: transform 0.4s ease, background 0.4s ease;
    transform-origin: left;  /* 设置起点 */
}

#viewer-content > h2:hover:after {
    transform: scaleX(1);
    transform-origin: left;  /* 设置起点 */
}

#viewer-content > h2:hover {
    transform: scale(1.1);
    transform-origin: left;  /* 设置起点 */
}

#viewer-content > h3 {
    font-size: 1.6rem;
    transform-origin: left;  /* 设置起点 */
}

#viewer-content > h4 {
    font-size: 1.4rem;
    transform-origin: left;  /* 设置起点 */
}

#viewer-content > h5 {
    font-size: 1.2rem;
    transform-origin: left;  /* 设置起点 */
}

#viewer-content > h6 {
    font-size: 1rem;
    transform-origin: left;  /* 设置起点 */
}

#viewer-content > h3,
#viewer-content > h4,
#viewer-content > h5,
#viewer-content > h6 {
    position: relative;
    margin-top: 1.0rem;
    margin-bottom: 0.5rem;
    transition: transform 0.3s ease;
    transform-origin: left;  /* 设置起点 */
}

#viewer-content > h3:hover,
#viewer-content > h4:hover,
#viewer-content > h5:hover,
#viewer-content > h6:hover {
    transform: scale(1.1);
    transform-origin: left;  /* 设置起点 */
}

/* image */
#viewer-content p img, #viewer-content p video {
    border-radius: 10px;
    max-width: 100%;
    display: block;
    margin: 1em auto;
    transition: transform 0.15s ease, border-radius 0.15s ease;
}

@media(min-width: 1200px) {
    #viewer-content p img, #viewer-content p video {
        border-radius: 10px;
        max-width: 55%;
        display: block;
        margin: 1em auto;
        transition: transform 0.15s ease, border-radius 0.15s ease;
    }
}

#viewer-content p img:hover, #viewer-content p video:hover {
    transform: scale(1.01);
    border-radius: 0;
}

/* paragraph */
#viewer-content > p {
    font-size: 1rem;
    padding: 0 0.3rem;
    transition: all 0.25s ease;
}

#viewer-content > p:not(:has(img)):hover {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.1);
}

#viewer-content > p.md-toc-content:hover {
    padding-left: 20px;
}

/* ul ol */
#viewer-content > ul,
#viewer-content > ol {
    padding-left: 1.5rem;
}

#viewer-content > ul:first-child,
#viewer-content > ol:first-child {
    margin-top: 0;
}

#viewer-content > ul:last-child,
#viewer-content > ol:last-child {
    margin-bottom: 0;
}

/* blockquote */
#viewer-content > blockquote {
    padding: 0.5rem 1rem;
    border-left: 8px solid var(--viewer-main-color);
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.1);
    border-radius: 7px;
    transition: box-shadow 0.3s ease, border-radius 0.3s ease, border-left 0.3s ease;
}

#viewer-content > blockquote {
    margin-left: 0 !important;
    margin-right: 0 !important;
}

#viewer-content > blockquote:hover {
    border-left: 9px solid var(--viewer-main-color);
    box-shadow: 1px 2px 6px rgba(0, 0, 0, 0.15);
    border-radius: 15px;
}

#viewer-content blockquote table .table-container thead tr th,
#viewer-content blockquote .md-table-fig .md-table thead tr th {
    background-color: var(--viewer-main-color);
    color: white;
}

#viewer-content > blockquote .table-container::-webkit-scrollbar {
    display: none;
}

/* 四大特殊blockquote */
.markdown-alert {
  padding: 8px 16px;
  margin-bottom: 16px;
  color: inherit;
  border-left: 0.25em solid;
}
.markdown-alert > :first-child {
  margin-top: 0;
}
.markdown-alert > :last-child {
  margin-bottom: 0;
}
.markdown-alert .markdown-alert-title {
  display: flex;
  font-weight: var(--base-text-weight-medium, 500);
  align-items: center;
  position: relative;
}
.markdown-alert .markdown-alert-title:before {
  content: " ";
  width: 16px;
  height: 16px;
  margin-right: 8px;
  background-position: left;
  background-repeat: no-repeat;
}
@media print {
  .markdown-alert .markdown-alert-title:before {
    display: none;
  }
}
#viewer-content .markdown-alert.markdown-alert-note {
  border-left-color: #2f81f7;
}
#viewer-content .markdown-alert.markdown-alert-note .markdown-alert-title {
  color: #2f81f7;
}
#viewer-content .markdown-alert.markdown-alert-note .markdown-alert-title::before {
  background-image: url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='%232f81f7' d='M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8-6.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM6.5 7.75A.75.75 0 0 1 7.25 7h1a.75.75 0 0 1 .75.75v2.75h.25a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5h.25v-2h-.25a.75.75 0 0 1-.75-.75ZM8 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z'/%3E%3C/svg%3E");
}
#viewer-content .markdown-alert.markdown-alert-important {
  border-left-color: #a371f7;
}
#viewer-content .markdown-alert.markdown-alert-important .markdown-alert-title {
  color: #a371f7;
}
#viewer-content .markdown-alert.markdown-alert-important .markdown-alert-title::before {
  background-image: url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='%23a371f7' d='M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v9.5A1.75 1.75 0 0 1 14.25 13H8.06l-2.573 2.573A1.458 1.458 0 0 1 3 14.543V13H1.75A1.75 1.75 0 0 1 0 11.25Zm1.75-.25a.25.25 0 0 0-.25.25v9.5c0 .138.112.25.25.25h2a.75.75 0 0 1 .75.75v2.19l2.72-2.72a.749.749 0 0 1 .53-.22h6.5a.25.25 0 0 0 .25-.25v-9.5a.25.25 0 0 0-.25-.25Zm7 2.25v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 9a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z'/%3E%3C/svg%3E");
}
#viewer-content .markdown-alert.markdown-alert-tip {
  border-left-color: #3fb950;
}
#viewer-content .markdown-alert.markdown-alert-tip .markdown-alert-title {
  color: #3fb950;
}
#viewer-content .markdown-alert.markdown-alert-tip .markdown-alert-title::before {
  background-image: url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='%233fb950' d='M8 1.5c-2.363 0-4 1.69-4 3.75 0 .984.424 1.625.984 2.304l.214.253c.223.264.47.556.673.848.284.411.537.896.621 1.49a.75.75 0 0 1-1.484.211c-.04-.282-.163-.547-.37-.847a8.456 8.456 0 0 0-.542-.68c-.084-.1-.173-.205-.268-.32C3.201 7.75 2.5 6.766 2.5 5.25 2.5 2.31 4.863 0 8 0s5.5 2.31 5.5 5.25c0 1.516-.701 2.5-1.328 3.259-.095.115-.184.22-.268.319-.207.245-.383.453-.541.681-.208.3-.33.565-.37.847a.751.751 0 0 1-1.485-.212c.084-.593.337-1.078.621-1.489.203-.292.45-.584.673-.848.075-.088.147-.173.213-.253.561-.679.985-1.32.985-2.304 0-2.06-1.637-3.75-4-3.75ZM5.75 12h4.5a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1 0-1.5ZM6 15.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 0 1.5h-2.5a.75.75 0 0 1-.75-.75Z'/%3E%3C/svg%3E");
}
#viewer-content .markdown-alert.markdown-alert-warning {
  border-left-color: #d29922;
}
#viewer-content .markdown-alert.markdown-alert-warning .markdown-alert-title {
  color: #d29922;
}
#viewer-content .markdown-alert.markdown-alert-warning .markdown-alert-title::before {
  background-image: url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='%23d29922' d='M6.457 1.047c.659-1.234 2.427-1.234 3.086 0l6.082 11.378A1.75 1.75 0 0 1 14.082 15H1.918a1.75 1.75 0 0 1-1.543-2.575Zm1.763.707a.25.25 0 0 0-.44 0L1.698 13.132a.25.25 0 0 0 .22.368h12.164a.25.25 0 0 0 .22-.368Zm.53 3.996v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z'/%3E%3C/svg%3E");
}
#viewer-content .markdown-alert.markdown-alert-caution {
  border-left-color: #f85149;
}
#viewer-content .markdown-alert.markdown-alert-caution .markdown-alert-title {
  color: #f85149;
}
#viewer-content .markdown-alert.markdown-alert-caution .markdown-alert-title::before {
  background-image: url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='%23f85149' d='M4.47.22A.749.749 0 0 1 5 0h6c.199 0 .389.079.53.22l4.25 4.25c.141.14.22.331.22.53v6a.749.749 0 0 1-.22.53l-4.25 4.25A.749.749 0 0 1 11 16H5a.749.749 0 0 1-.53-.22L.22 11.53A.749.749 0 0 1 0 11V5c0-.199.079-.389.22-.53Zm.84 1.28L1.5 5.31v5.38l3.81 3.81h5.38l3.81-3.81V5.31L10.69 1.5ZM8 4a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 8 4Zm0 8a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z'/%3E%3C/svg%3E");
}

#viewer-content > .markdown-alert-note {
    background-color: var(--markdown-alert-note-bg-color);
}

#viewer-content > .markdown-alert-tip {
    background-color: var(--markdown-alert-tip-bg-color);
}

#viewer-content > .markdown-alert-important {
    background-color: var(--markdown-alert-important-bg-color);
}

#viewer-content > .markdown-alert-warning {
    background-color: var(--markdown-alert-warning-bg-color);
}

#viewer-content > .markdown-alert-caution {
    background-color: var(--markdown-alert-caution-bg-color);
}

#viewer-content .markdown-alert-note .table-container table thead tr th {
    background-color: var(--markdown-alert-note-color);
    color: white;
}

#viewer-content .markdown-alert-tip .table-container table thead tr th {
    background-color: var(--markdown-alert-tip-color);
    color: white;
}

#viewer-content .markdown-alert-important .table-container table thead tr th {
    background-color: var(--markdown-alert-important-color);
    color: white;
}

#viewer-content .markdown-alert-warning .table-container table thead tr th {
    background-color: var(--markdown-alert-warning-color);
    color: white;
}

#viewer-content .markdown-alert-caution .table-container table thead tr th {
    background-color: var(--markdown-alert-caution-color);
    color: white;
}

#viewer-content .markdown-alert-note .table-container::-webkit-scrollbar,
#viewer-content .markdown-alert-tip .table-container::-webkit-scrollbar,
#viewer-content .markdown-alert-important .table-container::-webkit-scrollbar,
#viewer-content .markdown-alert-warning .table-container::-webkit-scrollbar,
#viewer-content .markdown-alert-caution .table-container ::-webkit-scrollbar {
    display: none;
}

/* horizontal line */
#viewer-content > hr {
    position: relative;
    margin-top: 2rem;
    margin-bottom: 2rem;
    border: none;
    border-top: 0.8px solid transparent;
    background-image: linear-gradient(90deg, var(--viewer-main-color));
    height: 1.5px;
    overflow: visible;
    color: #abb2bf;
    opacity: 0.8;
    border-radius: 5px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.15);
    animation: dashAnimation 0.5s ease-in-out;

    transition: transform 0.3s ease, background-position 0.3s ease, height 0.3s ease;
    background-size: 200% 100%;
    background-position: 0 0;
    background-color: var(--viewer-main-color);
}

#viewer-content > hr:hover {
    background-position: 100%, 0;
    transform: scale(1.02);
    height: 2.5px;
}

@keyframes dashAnimation {
    0% {
        width: 0;
        opacity: 0;
    }

    100% {
        width: 100%;
        opacity: 1;
    }
}

/* table */
#viewer-content > .table-container table,
#viewer-content > table,
#viewer-content .md-table-fig .md-table {
    border: 1px solid #e0e0e0;
    border-collapse: separate;
    overflow: hidden;
    width: 100%;
    padding-top: 0;
    padding-bottom: 0;
}

#viewer-content > .table-container::-webkit-scrollbar,
#viewer-content > table::-webkit-scrollbar,
#viewer-content > div table::-webkit-scrollbar {
    display: none; /* 或者高度设为0 */
}

#viewer-content .table-container table thead tr th,
#viewer-content .table-container table tbody tr td,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content .md-table-fig .md-table tbody tr td,
#viewer-content table th,
#viewer-content table td,
#viewer-content div table th,
#viewer-content div table td {
    padding: 10px 16px;
    border: 0.5px solid #e0e0e0;
    transition: all 0.3s ease;
}

#viewer-content .table-container table thead tr th,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content table thead tr th,
#viewer-content div table thead tr th {
    border-bottom: 1px solid #e0e0e0;
    border-top: 0;
}

#viewer-content .table-container table tbody tr td:hover,
#viewer-content .md-table-fig .md-table tbody tr td:hover,
#viewer-content table tbody tr td:hover,
#viewer-content table tr td:hover,
#viewer-content div table tbody tr td:hover,
#viewer-content div table tr td:hover {
    background: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.1);
    transition: all 0.3s ease;
}

#viewer-content .table-container table thead,
#viewer-content .md-table-fig .md-table thead,
#viewer-content table thead,
#viewer-content div table thead,
#viewer-content table tr th,
#viewer-content div table tr th {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.1);
    color: hsl(from var(--viewer-main-color) h s calc(l - 20));
}

/* strong */
#viewer-content strong {
    font-weight: bold;
    color: var(--viewer-main-color);
    font-size: 1.05rem;
    transition: font-size 0.3s ease, padding 0.3s ease;
    display: inline-block;
    margin: 0 2px;
}

#viewer-content strong:hover {
    font-size: 1.1rem;
    padding: 3px;
}

/* emphasis */
#viewer-content em {
    background-color: inherit;
    color: black;
    transition: all 0.3s ease;
    padding-left: 1px;
    padding-right: 1px;
}

#viewer-content em:hover {
    color: var(--viewer-main-color);
    font-weight: 600;
    padding-left: 3px;
    padding-right: 3px;
}

/* underline */
#viewer-content u {
    background-color: inherit;
    color: inherit;
    text-decoration: none;
    border-bottom: 2px solid var(--viewer-main-color);
    padding-bottom: 2.5px;
    transition: all 0.3s ease;
}

#viewer-content u:hover {
    border: 2px solid var(--viewer-main-color);
    margin: 4px;
    border-radius: 7px;
    border-bottom: 2px solid var(--viewer-main-color);
    padding: 4px 4px 3px;
}

/* strike */
#viewer-content p s {
    color: rgba(50, 100, 50, 0.5);
    text-decoration: line-through;
    text-decoration-color: rgba(76, 175, 80, 0.7);
    text-decoration-thickness: 1.5px;
    font-style: italic;
    opacity: 0.8;
    transition: color 0.3s ease, opacity 0.3s ease;
}

#viewer-content p s:hover {
    color: rgba(50, 100, 50, 1);
    opacity: 1;
    text-decoration-color: var(rgba(76, 175, 80, 1));
}

/* highlight */
#viewer-content mark {
    font-weight: 500;
    background-color: var(--viewer-main-color);
    color: white;
    margin: 0 2px;
    padding: 3px 3px 2.5px;
    border-radius: 0;
    transition: all 0.3s ease
}

#viewer-content mark:hover {
    border-radius: 7px;
    padding: 3px 3px 4px;
}

/* hyperlink */
#viewer-content a {
    background-color: inherit;
    color: var(--viewer-main-color);
    text-decoration: none;
    transition: color 0.3s ease;
}

#viewer-content a:hover {
    text-decoration: underline;
    color: hsl(from var(--viewer-main-color) h s calc(l - 20));
}

#viewer-content a img {
    border: none;
}

/* 行内代码样式（适用于 <code> 标签，且不影响 <pre><code> 代码块） */
code {
    /* 字体：优先使用等宽字体 */
    font-family: 'SF Mono', 'JetBrains Mono', 'Fira Code', 'Cascadia Code', 'Roboto Mono', monospace;

    /* 背景与文字颜色（亮色主题） */
    background-color: #f6f8fa;
    color: #e83e8c;

    /* 内边距与圆角 */
    padding: 0.2em 0.4em;
    border-radius: 6px;

    /* 字号略小于正文 */
    font-size: 0.875em;

    /* 长代码自动换行，避免溢出 */
    white-space: normal;
    word-break: break-word;

    /* 可选：平滑过渡效果（不影响功能） */
    transition: background-color 0.1s ease;
}

/* 鼠标悬停时稍微加深背景，提升交互感（可选） */
code:hover {
    background-color: #e9ecef;
}

/* 重置代码块（<pre><code>）内的样式，确保代码块保持原始格式 */
pre code {
    background-color: transparent;
    padding: 0;
    border-radius: 0;
    font-size: inherit;
    color: inherit;
    white-space: pre; /* 保留代码缩进与换行 */
    word-break: normal; /* 避免代码块内单词折断 */
}
`;
// 参照社区里的 Vue 文档风主题：Vue 绿做标题与强调色，行内代码偏暖橙，一级标题左侧一道竖条
export const vueViewerTheme = `/*
 * AME 内置预览区主题：vue
 * 参照社区里的 Vue 文档风主题：Vue 绿做标题与强调色，行内代码偏暖橙，一级标题左侧一道竖条。
 * 想微调就改这个文件：配色与排版的取值全部集中在开头 :root 里那串 --viewer-* 变量上，
 * 下面的规则只读这些变量。（本文件由 AME 首次启动时落盘，样式为 AME 自行编写。）
 */
:root {
    --viewer-main-color: #42b883;
    --viewer-main-color-R: 66;
    --viewer-main-color-G: 184;
    --viewer-main-color-B: 131;
    --viewer-pane-bg: #ffffff;
    --viewer-content-max-width: 85%;
    --viewer-content-bg: transparent;
    --viewer-text-color: #34495e;
    --viewer-heading-color: #2c3e50;
    --viewer-muted-color: #8a97a3;
    --viewer-link-color: #42b883;
    --viewer-font-family: 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --viewer-heading-font-family: 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --viewer-mono-font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
    --viewer-font-size: 1rem;
    --viewer-line-height: 1.9rem;
    --viewer-letter-spacing: 0;
    --viewer-side-padding: 0.3rem;
    --viewer-content-radius: 0;
    --viewer-radius: 10px;
    --viewer-shadow: none;
    --viewer-paragraph-margin: 3px;
    --viewer-paragraph-indent: 0;
    --viewer-text-align: left;
    --viewer-paragraph-hover-bg: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.1);
    --viewer-selection-alpha: 0.5;
    --viewer-heading-weight: bold;
    --viewer-heading-letter-spacing: 0;
    --viewer-heading-transform: none;
    --viewer-heading-align: left;
    --viewer-heading-margin-top: 1.6rem;
    --viewer-heading-margin-bottom: 0.8rem;
    --viewer-quote-bg: #f6f6f6;
    --viewer-quote-border: 5px solid #42b883;
    --viewer-quote-radius: 0 6px 6px 0;
    --viewer-quote-color: inherit;
    --viewer-hr-height: 1px;
    --viewer-hr-background: linear-gradient(90deg, var(--viewer-main-color), rgba(180, 190, 200, 0.15));
    --viewer-table-border: #eaecef;
    --viewer-table-head-bg: #f5f7f9;
    --viewer-table-stripe-bg: transparent;
    --viewer-table-hover-bg: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.12);
    --viewer-table-radius: 6px;
    --viewer-strong-color: #42b883;
    --viewer-em-color: inherit;
    --viewer-inline-code-color: #e96900;
    --viewer-inline-code-bg: #f8f8f8;
    --viewer-inline-code-radius: 4px;
    --viewer-code-bg: #f8f8f8;
    --viewer-code-color: #2e3440;
    --viewer-code-border: transparent;
    --viewer-code-radius: 8px;
    --viewer-code-token-comment: #a0a1a7;
    --viewer-code-token-keyword: #a626a4;
    --viewer-code-token-string: #50a14f;
    --viewer-code-token-other: #c18401;
    --viewer-motion-duration: 0.25s;
    --viewer-media-hover-scale: 1.01;
}

/* ===== 版面 ===== */
#viewer-content {
    max-width: var(--viewer-content-max-width);
    margin: 0 auto;
    background-color: var(--viewer-content-bg);
    color: var(--viewer-text-color);
    font-family: var(--viewer-font-family);
    font-size: var(--viewer-font-size);
    line-height: var(--viewer-line-height);
    letter-spacing: var(--viewer-letter-spacing);
    padding-left: var(--viewer-side-padding);
    padding-right: var(--viewer-side-padding);
    border-radius: var(--viewer-content-radius);
}

.md-block {
    overflow-x: scroll;
    padding-top: 5px;
    padding-bottom: 5px;
}

.md-block::-webkit-scrollbar,
.table-container::-webkit-scrollbar {
    display: none;
}

.table-container {
    overflow-x: scroll;
}

/* ===== 选区与滚动条：跟着主题走 ===== */
#viewer-content ::selection {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), var(--viewer-selection-alpha));
}

/* ===== 标题 ===== */
#viewer-content > h1,
#viewer-content > h2,
#viewer-content > h3,
#viewer-content > h4,
#viewer-content > h5,
#viewer-content > h6 {
    font-family: var(--viewer-heading-font-family);
    color: var(--viewer-heading-color);
    font-weight: var(--viewer-heading-weight);
    letter-spacing: var(--viewer-heading-letter-spacing);
    text-transform: var(--viewer-heading-transform);
    line-height: 1.4;
    margin-top: var(--viewer-heading-margin-top);
    margin-bottom: var(--viewer-heading-margin-bottom);
    text-align: var(--viewer-heading-align);
}

#viewer-content > h1 {
    font-size: 2.4rem;
}

#viewer-content > h2 {
    font-size: 1.8rem;
}

#viewer-content > h3 {
    font-size: 1.6rem;
}

#viewer-content > h4 {
    font-size: 1.4rem;
}

#viewer-content > h5 {
    font-size: 1.2rem;
}

#viewer-content > h6 {
    font-size: 1rem;
    color: var(--viewer-muted-color);
}

/* ===== 正文段落 ===== */
#viewer-content > p {
    margin: var(--viewer-paragraph-margin);
    padding: 0 0.3rem;
    text-align: var(--viewer-text-align);
    text-indent: var(--viewer-paragraph-indent);
    transition: background-color var(--viewer-motion-duration) ease, color var(--viewer-motion-duration) ease;
}

#viewer-content > p:not(:has(img)):hover {
    background-color: var(--viewer-paragraph-hover-bg);
}

/* ===== 列表 ===== */
#viewer-content > ul,
#viewer-content > ol {
    padding-left: 1.5rem;
}

#viewer-content ol li,
#viewer-content ul li {
    line-height: var(--viewer-line-height);
    padding-left: 0.3rem;
}

#viewer-content li::marker {
    color: var(--viewer-main-color);
    font-weight: bold;
}

#viewer-content li input[type="checkbox"] {
    accent-color: var(--viewer-main-color);
    margin-right: 0.4rem;
}

/* ===== 引用块与五种 markdown-alert ===== */
#viewer-content > blockquote {
    margin: 1rem 0;
    padding: 0.6rem 1rem;
    background-color: var(--viewer-quote-bg);
    border-left: var(--viewer-quote-border);
    border-radius: var(--viewer-quote-radius);
    color: var(--viewer-quote-color);
    transition: border-color var(--viewer-motion-duration) ease, background-color var(--viewer-motion-duration) ease;
}

#viewer-content > blockquote:hover {
    border-left-color: var(--viewer-main-color);
}

.markdown-alert {
    margin: 1rem 0;
    padding: 0.7rem 1rem;
    border-left: var(--viewer-quote-border);
    border-radius: var(--viewer-quote-radius);
}

.markdown-alert > :first-child {
    margin-top: 0;
}

.markdown-alert > :last-child {
    margin-bottom: 0;
}

.markdown-alert .markdown-alert-title {
    font-weight: bold;
    margin-bottom: 0.3rem;
}

#viewer-content .markdown-alert.markdown-alert-note {
    background-color: var(--markdown-alert-note-bg-color);
    border-left-color: var(--markdown-alert-note-color);
}

#viewer-content .markdown-alert.markdown-alert-note .markdown-alert-title {
    color: var(--markdown-alert-note-color);
}

#viewer-content .markdown-alert.markdown-alert-tip {
    background-color: var(--markdown-alert-tip-bg-color);
    border-left-color: var(--markdown-alert-tip-color);
}

#viewer-content .markdown-alert.markdown-alert-tip .markdown-alert-title {
    color: var(--markdown-alert-tip-color);
}

#viewer-content .markdown-alert.markdown-alert-important {
    background-color: var(--markdown-alert-important-bg-color);
    border-left-color: var(--markdown-alert-important-color);
}

#viewer-content .markdown-alert.markdown-alert-important .markdown-alert-title {
    color: var(--markdown-alert-important-color);
}

#viewer-content .markdown-alert.markdown-alert-warning {
    background-color: var(--markdown-alert-warning-bg-color);
    border-left-color: var(--markdown-alert-warning-color);
}

#viewer-content .markdown-alert.markdown-alert-warning .markdown-alert-title {
    color: var(--markdown-alert-warning-color);
}

#viewer-content .markdown-alert.markdown-alert-caution {
    background-color: var(--markdown-alert-caution-bg-color);
    border-left-color: var(--markdown-alert-caution-color);
}

#viewer-content .markdown-alert.markdown-alert-caution .markdown-alert-title {
    color: var(--markdown-alert-caution-color);
}

/* ===== 分隔线 ===== */
#viewer-content > hr {
    border: none;
    height: var(--viewer-hr-height);
    margin: 1.6rem 0;
    background: var(--viewer-hr-background);
}

/* ===== 表格 ===== */
#viewer-content > .table-container table,
#viewer-content > table,
#viewer-content .md-table-fig .md-table {
    width: 100%;
    border-collapse: collapse;
    border: 1px solid var(--viewer-table-border);
    overflow: hidden;
    border-radius: var(--viewer-table-radius);
}

#viewer-content .table-container table thead tr th,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content table th {
    background-color: var(--viewer-table-head-bg);
    color: var(--viewer-heading-color);
    font-weight: bold;
}

#viewer-content .table-container table tbody tr:nth-child(even) td,
#viewer-content .md-table-fig .md-table tbody tr:nth-child(even) td,
#viewer-content table tbody tr:nth-child(even) td {
    background-color: var(--viewer-table-stripe-bg);
}

#viewer-content .table-container table tbody tr td:hover,
#viewer-content .md-table-fig .md-table tbody tr td:hover,
#viewer-content table tbody tr td:hover {
    background-color: var(--viewer-table-hover-bg);
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content .table-container table thead tr th,
#viewer-content .table-container table tbody tr td,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content .md-table-fig .md-table tbody tr td,
#viewer-content table th,
#viewer-content table td {
    border: 1px solid var(--viewer-table-border);
    padding: 0.5rem 0.75rem;
}

/* ===== 行内标记 ===== */
#viewer-content strong {
    color: var(--viewer-strong-color);
    font-weight: bold;
}

#viewer-content em {
    color: var(--viewer-em-color);
    font-style: italic;
}

#viewer-content u {
    text-decoration-color: var(--viewer-main-color);
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
}

#viewer-content p s {
    color: var(--viewer-muted-color);
}

#viewer-content mark {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.28);
    color: inherit;
    padding: 0 2px;
    border-radius: 3px;
}

#viewer-content a {
    color: var(--viewer-link-color);
    text-decoration: none;
    border-bottom: 1px solid transparent;
    transition: border-color var(--viewer-motion-duration) ease, color var(--viewer-motion-duration) ease;
}

#viewer-content a:hover {
    border-bottom-color: var(--viewer-link-color);
}

#viewer-content a img {
    border: none;
}

/* ===== 行内代码 ===== */
#viewer-content code {
    color: var(--viewer-inline-code-color);
    background-color: var(--viewer-inline-code-bg);
    border-radius: var(--viewer-inline-code-radius);
    padding: 0.1em 0.35em;
    font-family: var(--viewer-mono-font-family);
    font-size: 0.92em;
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content code:hover {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.2);
}

/* ===== 代码块（含 Prism 的 token 配色，暗色主题靠这四个变量翻明暗） ===== */
#viewer-content pre,
#viewer-content pre[class*="language-"] {
    background: var(--viewer-code-bg);
    color: var(--viewer-code-color);
    border: 1px solid var(--viewer-code-border);
    border-radius: var(--viewer-code-radius);
    padding: 0.9rem 1rem;
    overflow-x: auto;
    line-height: 1.6;
}

#viewer-content pre code {
    background: none;
    color: inherit;
    border: none;
    padding: 0;
    font-family: var(--viewer-mono-font-family);
    font-size: 0.92rem;
}

#viewer-content .token.comment,
#viewer-content .token.prolog,
#viewer-content .token.doctype,
#viewer-content .token.cdata {
    color: var(--viewer-code-token-comment);
}

#viewer-content .token.keyword,
#viewer-content .token.selector,
#viewer-content .token.tag,
#viewer-content .token.operator,
#viewer-content .token.important,
#viewer-content .token.atrule {
    color: var(--viewer-code-token-keyword);
}

#viewer-content .token.string,
#viewer-content .token.char,
#viewer-content .token.attr-value,
#viewer-content .token.regex {
    color: var(--viewer-code-token-string);
}

#viewer-content .token.function,
#viewer-content .token.number,
#viewer-content .token.boolean,
#viewer-content .token.variable,
#viewer-content .token.attr-name,
#viewer-content .token.property {
    color: var(--viewer-code-token-other);
}

#viewer-content .token.punctuation {
    color: var(--viewer-code-color);
}

/* ===== 图片与视频 ===== */
#viewer-content p img,
#viewer-content p video {
    display: block;
    margin: 1em auto;
    max-width: 100%;
    border-radius: var(--viewer-radius);
    box-shadow: var(--viewer-shadow);
    transition: transform var(--viewer-motion-duration) ease, border-radius var(--viewer-motion-duration) ease;
}

#viewer-content p img:hover,
#viewer-content p video:hover {
    transform: scale(var(--viewer-media-hover-scale));
}

/* ===== 目录（Markdown 的 [TOC] 渲染成 .md-toc-content） ===== */
#viewer-content .md-toc-content a {
    color: var(--viewer-link-color);
}

#viewer-content > p.md-toc-content:hover {
    padding-left: 20px;
}

#viewer-content > h1,
#viewer-content > h2 {
    padding-left: 11px;
    border-left: 4px solid #42b883;
}

#viewer-content > h2 {
    padding-bottom: 0.4rem;
    border-bottom: 1px solid #eaecef;
}

#viewer-content > h3:hover,
#viewer-content > h4:hover {
    color: #42b883;
}

#viewer-content > h1,
#viewer-content > h2,
#viewer-content > h3,
#viewer-content > h4 {
    transition: color 0.25s ease, border-left-color 0.25s ease;
}
`;

// 参照社区里的 lapis 风主题：青金石蓝做强调，标题收紧、分隔线细成一条，整体是安静的学术气
export const lapisViewerTheme = `/*
 * AME 内置预览区主题：lapis
 * 参照社区里的 lapis 风主题：青金石蓝做强调，标题收紧、分隔线细成一条，整体是安静的学术气。
 * 想微调就改这个文件：配色与排版的取值全部集中在开头 :root 里那串 --viewer-* 变量上，
 * 下面的规则只读这些变量。（本文件由 AME 首次启动时落盘，样式为 AME 自行编写。）
 */
:root {
    --viewer-main-color: #4a6fa5;
    --viewer-main-color-R: 74;
    --viewer-main-color-G: 111;
    --viewer-main-color-B: 165;
    --viewer-pane-bg: #ffffff;
    --viewer-content-max-width: 52rem;
    --viewer-content-bg: transparent;
    --viewer-text-color: #3b4a5a;
    --viewer-heading-color: #243b55;
    --viewer-muted-color: #8a97a3;
    --viewer-link-color: #2b5d8c;
    --viewer-font-family: 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --viewer-heading-font-family: 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --viewer-mono-font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
    --viewer-font-size: 1rem;
    --viewer-line-height: 1.9rem;
    --viewer-letter-spacing: 0;
    --viewer-side-padding: 0.3rem;
    --viewer-content-radius: 0;
    --viewer-radius: 10px;
    --viewer-shadow: none;
    --viewer-paragraph-margin: 3px;
    --viewer-paragraph-indent: 0;
    --viewer-text-align: left;
    --viewer-paragraph-hover-bg: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.1);
    --viewer-selection-alpha: 0.5;
    --viewer-heading-weight: bold;
    --viewer-heading-letter-spacing: 0;
    --viewer-heading-transform: none;
    --viewer-heading-align: left;
    --viewer-heading-margin-top: 1.6rem;
    --viewer-heading-margin-bottom: 0.8rem;
    --viewer-quote-bg: #f2f6fb;
    --viewer-quote-border: 4px solid #4a6fa5;
    --viewer-quote-radius: 0 6px 6px 0;
    --viewer-quote-color: inherit;
    --viewer-hr-height: 1px;
    --viewer-hr-background: linear-gradient(90deg, #4a6fa5, rgba(74, 111, 165, 0.05));
    --viewer-table-border: #d8e2ec;
    --viewer-table-head-bg: #eef3f9;
    --viewer-table-stripe-bg: transparent;
    --viewer-table-hover-bg: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.12);
    --viewer-table-radius: 6px;
    --viewer-strong-color: #2b5d8c;
    --viewer-em-color: inherit;
    --viewer-inline-code-color: var(--viewer-main-color);
    --viewer-inline-code-bg: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.12);
    --viewer-inline-code-radius: 4px;
    --viewer-code-bg: #f4f7fa;
    --viewer-code-color: #2e3440;
    --viewer-code-border: transparent;
    --viewer-code-radius: 8px;
    --viewer-code-token-comment: #a0a1a7;
    --viewer-code-token-keyword: #a626a4;
    --viewer-code-token-string: #50a14f;
    --viewer-code-token-other: #c18401;
    --viewer-motion-duration: 0.25s;
    --viewer-media-hover-scale: 1.01;
}

/* ===== 版面 ===== */
#viewer-content {
    max-width: var(--viewer-content-max-width);
    margin: 0 auto;
    background-color: var(--viewer-content-bg);
    color: var(--viewer-text-color);
    font-family: var(--viewer-font-family);
    font-size: var(--viewer-font-size);
    line-height: var(--viewer-line-height);
    letter-spacing: var(--viewer-letter-spacing);
    padding-left: var(--viewer-side-padding);
    padding-right: var(--viewer-side-padding);
    border-radius: var(--viewer-content-radius);
}

.md-block {
    overflow-x: scroll;
    padding-top: 5px;
    padding-bottom: 5px;
}

.md-block::-webkit-scrollbar,
.table-container::-webkit-scrollbar {
    display: none;
}

.table-container {
    overflow-x: scroll;
}

/* ===== 选区与滚动条：跟着主题走 ===== */
#viewer-content ::selection {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), var(--viewer-selection-alpha));
}

/* ===== 标题 ===== */
#viewer-content > h1,
#viewer-content > h2,
#viewer-content > h3,
#viewer-content > h4,
#viewer-content > h5,
#viewer-content > h6 {
    font-family: var(--viewer-heading-font-family);
    color: var(--viewer-heading-color);
    font-weight: var(--viewer-heading-weight);
    letter-spacing: var(--viewer-heading-letter-spacing);
    text-transform: var(--viewer-heading-transform);
    line-height: 1.4;
    margin-top: var(--viewer-heading-margin-top);
    margin-bottom: var(--viewer-heading-margin-bottom);
    text-align: var(--viewer-heading-align);
}

#viewer-content > h1 {
    font-size: 2.4rem;
}

#viewer-content > h2 {
    font-size: 1.8rem;
}

#viewer-content > h3 {
    font-size: 1.6rem;
}

#viewer-content > h4 {
    font-size: 1.4rem;
}

#viewer-content > h5 {
    font-size: 1.2rem;
}

#viewer-content > h6 {
    font-size: 1rem;
    color: var(--viewer-muted-color);
}

/* ===== 正文段落 ===== */
#viewer-content > p {
    margin: var(--viewer-paragraph-margin);
    padding: 0 0.3rem;
    text-align: var(--viewer-text-align);
    text-indent: var(--viewer-paragraph-indent);
    transition: background-color var(--viewer-motion-duration) ease, color var(--viewer-motion-duration) ease;
}

#viewer-content > p:not(:has(img)):hover {
    background-color: var(--viewer-paragraph-hover-bg);
}

/* ===== 列表 ===== */
#viewer-content > ul,
#viewer-content > ol {
    padding-left: 1.5rem;
}

#viewer-content ol li,
#viewer-content ul li {
    line-height: var(--viewer-line-height);
    padding-left: 0.3rem;
}

#viewer-content li::marker {
    color: var(--viewer-main-color);
    font-weight: bold;
}

#viewer-content li input[type="checkbox"] {
    accent-color: var(--viewer-main-color);
    margin-right: 0.4rem;
}

/* ===== 引用块与五种 markdown-alert ===== */
#viewer-content > blockquote {
    margin: 1rem 0;
    padding: 0.6rem 1rem;
    background-color: var(--viewer-quote-bg);
    border-left: var(--viewer-quote-border);
    border-radius: var(--viewer-quote-radius);
    color: var(--viewer-quote-color);
    transition: border-color var(--viewer-motion-duration) ease, background-color var(--viewer-motion-duration) ease;
}

#viewer-content > blockquote:hover {
    border-left-color: var(--viewer-main-color);
}

.markdown-alert {
    margin: 1rem 0;
    padding: 0.7rem 1rem;
    border-left: var(--viewer-quote-border);
    border-radius: var(--viewer-quote-radius);
}

.markdown-alert > :first-child {
    margin-top: 0;
}

.markdown-alert > :last-child {
    margin-bottom: 0;
}

.markdown-alert .markdown-alert-title {
    font-weight: bold;
    margin-bottom: 0.3rem;
}

#viewer-content .markdown-alert.markdown-alert-note {
    background-color: var(--markdown-alert-note-bg-color);
    border-left-color: var(--markdown-alert-note-color);
}

#viewer-content .markdown-alert.markdown-alert-note .markdown-alert-title {
    color: var(--markdown-alert-note-color);
}

#viewer-content .markdown-alert.markdown-alert-tip {
    background-color: var(--markdown-alert-tip-bg-color);
    border-left-color: var(--markdown-alert-tip-color);
}

#viewer-content .markdown-alert.markdown-alert-tip .markdown-alert-title {
    color: var(--markdown-alert-tip-color);
}

#viewer-content .markdown-alert.markdown-alert-important {
    background-color: var(--markdown-alert-important-bg-color);
    border-left-color: var(--markdown-alert-important-color);
}

#viewer-content .markdown-alert.markdown-alert-important .markdown-alert-title {
    color: var(--markdown-alert-important-color);
}

#viewer-content .markdown-alert.markdown-alert-warning {
    background-color: var(--markdown-alert-warning-bg-color);
    border-left-color: var(--markdown-alert-warning-color);
}

#viewer-content .markdown-alert.markdown-alert-warning .markdown-alert-title {
    color: var(--markdown-alert-warning-color);
}

#viewer-content .markdown-alert.markdown-alert-caution {
    background-color: var(--markdown-alert-caution-bg-color);
    border-left-color: var(--markdown-alert-caution-color);
}

#viewer-content .markdown-alert.markdown-alert-caution .markdown-alert-title {
    color: var(--markdown-alert-caution-color);
}

/* ===== 分隔线 ===== */
#viewer-content > hr {
    border: none;
    height: var(--viewer-hr-height);
    margin: 1.6rem 0;
    background: var(--viewer-hr-background);
}

/* ===== 表格 ===== */
#viewer-content > .table-container table,
#viewer-content > table,
#viewer-content .md-table-fig .md-table {
    width: 100%;
    border-collapse: collapse;
    border: 1px solid var(--viewer-table-border);
    overflow: hidden;
    border-radius: var(--viewer-table-radius);
}

#viewer-content .table-container table thead tr th,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content table th {
    background-color: var(--viewer-table-head-bg);
    color: var(--viewer-heading-color);
    font-weight: bold;
}

#viewer-content .table-container table tbody tr:nth-child(even) td,
#viewer-content .md-table-fig .md-table tbody tr:nth-child(even) td,
#viewer-content table tbody tr:nth-child(even) td {
    background-color: var(--viewer-table-stripe-bg);
}

#viewer-content .table-container table tbody tr td:hover,
#viewer-content .md-table-fig .md-table tbody tr td:hover,
#viewer-content table tbody tr td:hover {
    background-color: var(--viewer-table-hover-bg);
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content .table-container table thead tr th,
#viewer-content .table-container table tbody tr td,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content .md-table-fig .md-table tbody tr td,
#viewer-content table th,
#viewer-content table td {
    border: 1px solid var(--viewer-table-border);
    padding: 0.5rem 0.75rem;
}

/* ===== 行内标记 ===== */
#viewer-content strong {
    color: var(--viewer-strong-color);
    font-weight: bold;
}

#viewer-content em {
    color: var(--viewer-em-color);
    font-style: italic;
}

#viewer-content u {
    text-decoration-color: var(--viewer-main-color);
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
}

#viewer-content p s {
    color: var(--viewer-muted-color);
}

#viewer-content mark {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.28);
    color: inherit;
    padding: 0 2px;
    border-radius: 3px;
}

#viewer-content a {
    color: var(--viewer-link-color);
    text-decoration: none;
    border-bottom: 1px solid transparent;
    transition: border-color var(--viewer-motion-duration) ease, color var(--viewer-motion-duration) ease;
}

#viewer-content a:hover {
    border-bottom-color: var(--viewer-link-color);
}

#viewer-content a img {
    border: none;
}

/* ===== 行内代码 ===== */
#viewer-content code {
    color: var(--viewer-inline-code-color);
    background-color: var(--viewer-inline-code-bg);
    border-radius: var(--viewer-inline-code-radius);
    padding: 0.1em 0.35em;
    font-family: var(--viewer-mono-font-family);
    font-size: 0.92em;
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content code:hover {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.2);
}

/* ===== 代码块（含 Prism 的 token 配色，暗色主题靠这四个变量翻明暗） ===== */
#viewer-content pre,
#viewer-content pre[class*="language-"] {
    background: var(--viewer-code-bg);
    color: var(--viewer-code-color);
    border: 1px solid var(--viewer-code-border);
    border-radius: var(--viewer-code-radius);
    padding: 0.9rem 1rem;
    overflow-x: auto;
    line-height: 1.6;
}

#viewer-content pre code {
    background: none;
    color: inherit;
    border: none;
    padding: 0;
    font-family: var(--viewer-mono-font-family);
    font-size: 0.92rem;
}

#viewer-content .token.comment,
#viewer-content .token.prolog,
#viewer-content .token.doctype,
#viewer-content .token.cdata {
    color: var(--viewer-code-token-comment);
}

#viewer-content .token.keyword,
#viewer-content .token.selector,
#viewer-content .token.tag,
#viewer-content .token.operator,
#viewer-content .token.important,
#viewer-content .token.atrule {
    color: var(--viewer-code-token-keyword);
}

#viewer-content .token.string,
#viewer-content .token.char,
#viewer-content .token.attr-value,
#viewer-content .token.regex {
    color: var(--viewer-code-token-string);
}

#viewer-content .token.function,
#viewer-content .token.number,
#viewer-content .token.boolean,
#viewer-content .token.variable,
#viewer-content .token.attr-name,
#viewer-content .token.property {
    color: var(--viewer-code-token-other);
}

#viewer-content .token.punctuation {
    color: var(--viewer-code-color);
}

/* ===== 图片与视频 ===== */
#viewer-content p img,
#viewer-content p video {
    display: block;
    margin: 1em auto;
    max-width: 100%;
    border-radius: var(--viewer-radius);
    box-shadow: var(--viewer-shadow);
    transition: transform var(--viewer-motion-duration) ease, border-radius var(--viewer-motion-duration) ease;
}

#viewer-content p img:hover,
#viewer-content p video:hover {
    transform: scale(var(--viewer-media-hover-scale));
}

/* ===== 目录（Markdown 的 [TOC] 渲染成 .md-toc-content） ===== */
#viewer-content .md-toc-content a {
    color: var(--viewer-link-color);
}

#viewer-content > p.md-toc-content:hover {
    padding-left: 20px;
}

#viewer-content > h2 {
    position: relative;
    padding: 0.2rem 0.6rem;
    border-radius: 4px;
    background: linear-gradient(90deg, rgba(74, 111, 165, 0.18), rgba(74, 111, 165, 0));
    background-size: 100% 100%;
    transition: background-size 0.45s ease, color 0.45s ease;
}

#viewer-content > h2:hover {
    color: #1d3557;
    background-size: 180% 100%;
}

#viewer-content > h1 {
    border-bottom: 3px double #4a6fa5;
    padding-bottom: 0.5rem;
}

#viewer-content > blockquote {
    font-style: italic;
}
`;

// 参照社区里的 notion 风主题：克制的灰蓝强调、正文栏更窄、表格与代码块去掉装饰只留必要的线
export const notionViewerTheme = `/*
 * AME 内置预览区主题：notion
 * 参照社区里的 notion 风主题：克制的灰蓝强调、正文栏更窄、表格与代码块去掉装饰只留必要的线。
 * 想微调就改这个文件：配色与排版的取值全部集中在开头 :root 里那串 --viewer-* 变量上，
 * 下面的规则只读这些变量。（本文件由 AME 首次启动时落盘，样式为 AME 自行编写。）
 */
:root {
    --viewer-main-color: #2383e2;
    --viewer-main-color-R: 35;
    --viewer-main-color-G: 131;
    --viewer-main-color-B: 226;
    --viewer-pane-bg: #ffffff;
    --viewer-content-max-width: 46rem;
    --viewer-content-bg: transparent;
    --viewer-text-color: #37352f;
    --viewer-heading-color: #191919;
    --viewer-muted-color: #9b9a97;
    --viewer-link-color: #2383e2;
    --viewer-font-family: 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --viewer-heading-font-family: 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --viewer-mono-font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
    --viewer-font-size: 1rem;
    --viewer-line-height: 1.8rem;
    --viewer-letter-spacing: 0.01em;
    --viewer-side-padding: 0.3rem;
    --viewer-content-radius: 0;
    --viewer-radius: 4px;
    --viewer-shadow: none;
    --viewer-paragraph-margin: 0.55rem 0;
    --viewer-paragraph-indent: 0;
    --viewer-text-align: left;
    --viewer-paragraph-hover-bg: rgba(120, 119, 116, 0.08);
    --viewer-selection-alpha: 0.25;
    --viewer-heading-weight: bold;
    --viewer-heading-letter-spacing: 0;
    --viewer-heading-transform: none;
    --viewer-heading-align: left;
    --viewer-heading-margin-top: 1.9rem;
    --viewer-heading-margin-bottom: 0.5rem;
    --viewer-quote-bg: #f7f6f3;
    --viewer-quote-border: 3px solid #2383e2;
    --viewer-quote-radius: 0 6px 6px 0;
    --viewer-quote-color: #4b4a47;
    --viewer-hr-height: 1px;
    --viewer-hr-background: #e9e7e4;
    --viewer-table-border: #e9e7e4;
    --viewer-table-head-bg: #fbfbfa;
    --viewer-table-stripe-bg: transparent;
    --viewer-table-hover-bg: rgba(120, 119, 116, 0.07);
    --viewer-table-radius: 6px;
    --viewer-strong-color: #191919;
    --viewer-em-color: inherit;
    --viewer-inline-code-color: #eb5757;
    --viewer-inline-code-bg: #f1f1f0;
    --viewer-inline-code-radius: 4px;
    --viewer-code-bg: #f7f6f3;
    --viewer-code-color: #37352f;
    --viewer-code-border: transparent;
    --viewer-code-radius: 8px;
    --viewer-code-token-comment: #9b9a97;
    --viewer-code-token-keyword: #b56f00;
    --viewer-code-token-string: #0f8050;
    --viewer-code-token-other: #2383e2;
    --viewer-motion-duration: 0.12s;
    --viewer-media-hover-scale: 1;
}

/* ===== 版面 ===== */
#viewer-content {
    max-width: var(--viewer-content-max-width);
    margin: 0 auto;
    background-color: var(--viewer-content-bg);
    color: var(--viewer-text-color);
    font-family: var(--viewer-font-family);
    font-size: var(--viewer-font-size);
    line-height: var(--viewer-line-height);
    letter-spacing: var(--viewer-letter-spacing);
    padding-left: var(--viewer-side-padding);
    padding-right: var(--viewer-side-padding);
    border-radius: var(--viewer-content-radius);
}

.md-block {
    overflow-x: scroll;
    padding-top: 5px;
    padding-bottom: 5px;
}

.md-block::-webkit-scrollbar,
.table-container::-webkit-scrollbar {
    display: none;
}

.table-container {
    overflow-x: scroll;
}

/* ===== 选区与滚动条：跟着主题走 ===== */
#viewer-content ::selection {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), var(--viewer-selection-alpha));
}

/* ===== 标题 ===== */
#viewer-content > h1,
#viewer-content > h2,
#viewer-content > h3,
#viewer-content > h4,
#viewer-content > h5,
#viewer-content > h6 {
    font-family: var(--viewer-heading-font-family);
    color: var(--viewer-heading-color);
    font-weight: var(--viewer-heading-weight);
    letter-spacing: var(--viewer-heading-letter-spacing);
    text-transform: var(--viewer-heading-transform);
    line-height: 1.4;
    margin-top: var(--viewer-heading-margin-top);
    margin-bottom: var(--viewer-heading-margin-bottom);
    text-align: var(--viewer-heading-align);
}

#viewer-content > h1 {
    font-size: 2.4rem;
}

#viewer-content > h2 {
    font-size: 1.8rem;
}

#viewer-content > h3 {
    font-size: 1.6rem;
}

#viewer-content > h4 {
    font-size: 1.4rem;
}

#viewer-content > h5 {
    font-size: 1.2rem;
}

#viewer-content > h6 {
    font-size: 1rem;
    color: var(--viewer-muted-color);
}

/* ===== 正文段落 ===== */
#viewer-content > p {
    margin: var(--viewer-paragraph-margin);
    padding: 0 0.3rem;
    text-align: var(--viewer-text-align);
    text-indent: var(--viewer-paragraph-indent);
    transition: background-color var(--viewer-motion-duration) ease, color var(--viewer-motion-duration) ease;
}

#viewer-content > p:not(:has(img)):hover {
    background-color: var(--viewer-paragraph-hover-bg);
}

/* ===== 列表 ===== */
#viewer-content > ul,
#viewer-content > ol {
    padding-left: 1.5rem;
}

#viewer-content ol li,
#viewer-content ul li {
    line-height: var(--viewer-line-height);
    padding-left: 0.3rem;
}

#viewer-content li::marker {
    color: var(--viewer-main-color);
    font-weight: bold;
}

#viewer-content li input[type="checkbox"] {
    accent-color: var(--viewer-main-color);
    margin-right: 0.4rem;
}

/* ===== 引用块与五种 markdown-alert ===== */
#viewer-content > blockquote {
    margin: 1rem 0;
    padding: 0.6rem 1rem;
    background-color: var(--viewer-quote-bg);
    border-left: var(--viewer-quote-border);
    border-radius: var(--viewer-quote-radius);
    color: var(--viewer-quote-color);
    transition: border-color var(--viewer-motion-duration) ease, background-color var(--viewer-motion-duration) ease;
}

#viewer-content > blockquote:hover {
    border-left-color: var(--viewer-main-color);
}

.markdown-alert {
    margin: 1rem 0;
    padding: 0.7rem 1rem;
    border-left: var(--viewer-quote-border);
    border-radius: var(--viewer-quote-radius);
}

.markdown-alert > :first-child {
    margin-top: 0;
}

.markdown-alert > :last-child {
    margin-bottom: 0;
}

.markdown-alert .markdown-alert-title {
    font-weight: bold;
    margin-bottom: 0.3rem;
}

#viewer-content .markdown-alert.markdown-alert-note {
    background-color: var(--markdown-alert-note-bg-color);
    border-left-color: var(--markdown-alert-note-color);
}

#viewer-content .markdown-alert.markdown-alert-note .markdown-alert-title {
    color: var(--markdown-alert-note-color);
}

#viewer-content .markdown-alert.markdown-alert-tip {
    background-color: var(--markdown-alert-tip-bg-color);
    border-left-color: var(--markdown-alert-tip-color);
}

#viewer-content .markdown-alert.markdown-alert-tip .markdown-alert-title {
    color: var(--markdown-alert-tip-color);
}

#viewer-content .markdown-alert.markdown-alert-important {
    background-color: var(--markdown-alert-important-bg-color);
    border-left-color: var(--markdown-alert-important-color);
}

#viewer-content .markdown-alert.markdown-alert-important .markdown-alert-title {
    color: var(--markdown-alert-important-color);
}

#viewer-content .markdown-alert.markdown-alert-warning {
    background-color: var(--markdown-alert-warning-bg-color);
    border-left-color: var(--markdown-alert-warning-color);
}

#viewer-content .markdown-alert.markdown-alert-warning .markdown-alert-title {
    color: var(--markdown-alert-warning-color);
}

#viewer-content .markdown-alert.markdown-alert-caution {
    background-color: var(--markdown-alert-caution-bg-color);
    border-left-color: var(--markdown-alert-caution-color);
}

#viewer-content .markdown-alert.markdown-alert-caution .markdown-alert-title {
    color: var(--markdown-alert-caution-color);
}

/* ===== 分隔线 ===== */
#viewer-content > hr {
    border: none;
    height: var(--viewer-hr-height);
    margin: 1.6rem 0;
    background: var(--viewer-hr-background);
}

/* ===== 表格 ===== */
#viewer-content > .table-container table,
#viewer-content > table,
#viewer-content .md-table-fig .md-table {
    width: 100%;
    border-collapse: collapse;
    border: 1px solid var(--viewer-table-border);
    overflow: hidden;
    border-radius: var(--viewer-table-radius);
}

#viewer-content .table-container table thead tr th,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content table th {
    background-color: var(--viewer-table-head-bg);
    color: var(--viewer-heading-color);
    font-weight: bold;
}

#viewer-content .table-container table tbody tr:nth-child(even) td,
#viewer-content .md-table-fig .md-table tbody tr:nth-child(even) td,
#viewer-content table tbody tr:nth-child(even) td {
    background-color: var(--viewer-table-stripe-bg);
}

#viewer-content .table-container table tbody tr td:hover,
#viewer-content .md-table-fig .md-table tbody tr td:hover,
#viewer-content table tbody tr td:hover {
    background-color: var(--viewer-table-hover-bg);
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content .table-container table thead tr th,
#viewer-content .table-container table tbody tr td,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content .md-table-fig .md-table tbody tr td,
#viewer-content table th,
#viewer-content table td {
    border: 1px solid var(--viewer-table-border);
    padding: 0.5rem 0.75rem;
}

/* ===== 行内标记 ===== */
#viewer-content strong {
    color: var(--viewer-strong-color);
    font-weight: bold;
}

#viewer-content em {
    color: var(--viewer-em-color);
    font-style: italic;
}

#viewer-content u {
    text-decoration-color: var(--viewer-main-color);
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
}

#viewer-content p s {
    color: var(--viewer-muted-color);
}

#viewer-content mark {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.28);
    color: inherit;
    padding: 0 2px;
    border-radius: 3px;
}

#viewer-content a {
    color: var(--viewer-link-color);
    text-decoration: none;
    border-bottom: 1px solid transparent;
    transition: border-color var(--viewer-motion-duration) ease, color var(--viewer-motion-duration) ease;
}

#viewer-content a:hover {
    border-bottom-color: var(--viewer-link-color);
}

#viewer-content a img {
    border: none;
}

/* ===== 行内代码 ===== */
#viewer-content code {
    color: var(--viewer-inline-code-color);
    background-color: var(--viewer-inline-code-bg);
    border-radius: var(--viewer-inline-code-radius);
    padding: 0.1em 0.35em;
    font-family: var(--viewer-mono-font-family);
    font-size: 0.92em;
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content code:hover {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.2);
}

/* ===== 代码块（含 Prism 的 token 配色，暗色主题靠这四个变量翻明暗） ===== */
#viewer-content pre,
#viewer-content pre[class*="language-"] {
    background: var(--viewer-code-bg);
    color: var(--viewer-code-color);
    border: 1px solid var(--viewer-code-border);
    border-radius: var(--viewer-code-radius);
    padding: 0.9rem 1rem;
    overflow-x: auto;
    line-height: 1.6;
}

#viewer-content pre code {
    background: none;
    color: inherit;
    border: none;
    padding: 0;
    font-family: var(--viewer-mono-font-family);
    font-size: 0.92rem;
}

#viewer-content .token.comment,
#viewer-content .token.prolog,
#viewer-content .token.doctype,
#viewer-content .token.cdata {
    color: var(--viewer-code-token-comment);
}

#viewer-content .token.keyword,
#viewer-content .token.selector,
#viewer-content .token.tag,
#viewer-content .token.operator,
#viewer-content .token.important,
#viewer-content .token.atrule {
    color: var(--viewer-code-token-keyword);
}

#viewer-content .token.string,
#viewer-content .token.char,
#viewer-content .token.attr-value,
#viewer-content .token.regex {
    color: var(--viewer-code-token-string);
}

#viewer-content .token.function,
#viewer-content .token.number,
#viewer-content .token.boolean,
#viewer-content .token.variable,
#viewer-content .token.attr-name,
#viewer-content .token.property {
    color: var(--viewer-code-token-other);
}

#viewer-content .token.punctuation {
    color: var(--viewer-code-color);
}

/* ===== 图片与视频 ===== */
#viewer-content p img,
#viewer-content p video {
    display: block;
    margin: 1em auto;
    max-width: 100%;
    border-radius: var(--viewer-radius);
    box-shadow: var(--viewer-shadow);
    transition: transform var(--viewer-motion-duration) ease, border-radius var(--viewer-motion-duration) ease;
}

#viewer-content p img:hover,
#viewer-content p video:hover {
    transform: scale(var(--viewer-media-hover-scale));
}

/* ===== 目录（Markdown 的 [TOC] 渲染成 .md-toc-content） ===== */
#viewer-content .md-toc-content a {
    color: var(--viewer-link-color);
}

#viewer-content > p.md-toc-content:hover {
    padding-left: 20px;
}

#viewer-content > h2 {
    border-bottom: 1px solid #e9e7e4;
    padding-bottom: 0.35rem;
}

#viewer-content a {
    text-decoration: underline;
    text-decoration-color: rgba(35, 131, 226, 0.45);
    text-underline-offset: 2px;
}

#viewer-content a:hover {
    text-decoration-color: #2383e2;
}
`;

// 参照社区里的 gitbook 风主题：亮蓝强调、卡片式代码块与圆角，标题带一条浅色下划线
export const gitbookViewerTheme = `/*
 * AME 内置预览区主题：gitbook
 * 参照社区里的 gitbook 风主题：亮蓝强调、卡片式代码块与圆角，标题带一条浅色下划线。
 * 想微调就改这个文件：配色与排版的取值全部集中在开头 :root 里那串 --viewer-* 变量上，
 * 下面的规则只读这些变量。（本文件由 AME 首次启动时落盘，样式为 AME 自行编写。）
 */
:root {
    --viewer-main-color: #3b82f6;
    --viewer-main-color-R: 59;
    --viewer-main-color-G: 130;
    --viewer-main-color-B: 246;
    --viewer-pane-bg: #ffffff;
    --viewer-content-max-width: 50rem;
    --viewer-content-bg: transparent;
    --viewer-text-color: #3b3b3b;
    --viewer-heading-color: #0b1727;
    --viewer-muted-color: #8a97a3;
    --viewer-link-color: #2563eb;
    --viewer-font-family: 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --viewer-heading-font-family: 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --viewer-mono-font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
    --viewer-font-size: 1rem;
    --viewer-line-height: 1.9rem;
    --viewer-letter-spacing: 0;
    --viewer-side-padding: 0.3rem;
    --viewer-content-radius: 0;
    --viewer-radius: 12px;
    --viewer-shadow: 0 6px 18px rgba(11, 23, 39, 0.08);
    --viewer-paragraph-margin: 3px;
    --viewer-paragraph-indent: 0;
    --viewer-text-align: left;
    --viewer-paragraph-hover-bg: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.1);
    --viewer-selection-alpha: 0.5;
    --viewer-heading-weight: bold;
    --viewer-heading-letter-spacing: 0;
    --viewer-heading-transform: none;
    --viewer-heading-align: left;
    --viewer-heading-margin-top: 1.6rem;
    --viewer-heading-margin-bottom: 0.8rem;
    --viewer-quote-bg: #f2f7ff;
    --viewer-quote-border: 4px solid #3b82f6;
    --viewer-quote-radius: 0 6px 6px 0;
    --viewer-quote-color: inherit;
    --viewer-hr-height: 1px;
    --viewer-hr-background: linear-gradient(90deg, var(--viewer-main-color), rgba(180, 190, 200, 0.15));
    --viewer-table-border: #dfe5ec;
    --viewer-table-head-bg: #f6f8fa;
    --viewer-table-stripe-bg: transparent;
    --viewer-table-hover-bg: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.12);
    --viewer-table-radius: 6px;
    --viewer-strong-color: #0b1727;
    --viewer-em-color: inherit;
    --viewer-inline-code-color: var(--viewer-main-color);
    --viewer-inline-code-bg: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.12);
    --viewer-inline-code-radius: 4px;
    --viewer-code-bg: #0f1b2d;
    --viewer-code-color: #dbe6f5;
    --viewer-code-border: transparent;
    --viewer-code-radius: 10px;
    --viewer-code-token-comment: #6b7f99;
    --viewer-code-token-keyword: #ff79c6;
    --viewer-code-token-string: #9ce2ae;
    --viewer-code-token-other: #ffd479;
    --viewer-motion-duration: 0.25s;
    --viewer-media-hover-scale: 1.01;
}

/* ===== 版面 ===== */
#viewer-content {
    max-width: var(--viewer-content-max-width);
    margin: 0 auto;
    background-color: var(--viewer-content-bg);
    color: var(--viewer-text-color);
    font-family: var(--viewer-font-family);
    font-size: var(--viewer-font-size);
    line-height: var(--viewer-line-height);
    letter-spacing: var(--viewer-letter-spacing);
    padding-left: var(--viewer-side-padding);
    padding-right: var(--viewer-side-padding);
    border-radius: var(--viewer-content-radius);
}

.md-block {
    overflow-x: scroll;
    padding-top: 5px;
    padding-bottom: 5px;
}

.md-block::-webkit-scrollbar,
.table-container::-webkit-scrollbar {
    display: none;
}

.table-container {
    overflow-x: scroll;
}

/* ===== 选区与滚动条：跟着主题走 ===== */
#viewer-content ::selection {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), var(--viewer-selection-alpha));
}

/* ===== 标题 ===== */
#viewer-content > h1,
#viewer-content > h2,
#viewer-content > h3,
#viewer-content > h4,
#viewer-content > h5,
#viewer-content > h6 {
    font-family: var(--viewer-heading-font-family);
    color: var(--viewer-heading-color);
    font-weight: var(--viewer-heading-weight);
    letter-spacing: var(--viewer-heading-letter-spacing);
    text-transform: var(--viewer-heading-transform);
    line-height: 1.4;
    margin-top: var(--viewer-heading-margin-top);
    margin-bottom: var(--viewer-heading-margin-bottom);
    text-align: var(--viewer-heading-align);
}

#viewer-content > h1 {
    font-size: 2.4rem;
}

#viewer-content > h2 {
    font-size: 1.8rem;
}

#viewer-content > h3 {
    font-size: 1.6rem;
}

#viewer-content > h4 {
    font-size: 1.4rem;
}

#viewer-content > h5 {
    font-size: 1.2rem;
}

#viewer-content > h6 {
    font-size: 1rem;
    color: var(--viewer-muted-color);
}

/* ===== 正文段落 ===== */
#viewer-content > p {
    margin: var(--viewer-paragraph-margin);
    padding: 0 0.3rem;
    text-align: var(--viewer-text-align);
    text-indent: var(--viewer-paragraph-indent);
    transition: background-color var(--viewer-motion-duration) ease, color var(--viewer-motion-duration) ease;
}

#viewer-content > p:not(:has(img)):hover {
    background-color: var(--viewer-paragraph-hover-bg);
}

/* ===== 列表 ===== */
#viewer-content > ul,
#viewer-content > ol {
    padding-left: 1.5rem;
}

#viewer-content ol li,
#viewer-content ul li {
    line-height: var(--viewer-line-height);
    padding-left: 0.3rem;
}

#viewer-content li::marker {
    color: var(--viewer-main-color);
    font-weight: bold;
}

#viewer-content li input[type="checkbox"] {
    accent-color: var(--viewer-main-color);
    margin-right: 0.4rem;
}

/* ===== 引用块与五种 markdown-alert ===== */
#viewer-content > blockquote {
    margin: 1rem 0;
    padding: 0.6rem 1rem;
    background-color: var(--viewer-quote-bg);
    border-left: var(--viewer-quote-border);
    border-radius: var(--viewer-quote-radius);
    color: var(--viewer-quote-color);
    transition: border-color var(--viewer-motion-duration) ease, background-color var(--viewer-motion-duration) ease;
}

#viewer-content > blockquote:hover {
    border-left-color: var(--viewer-main-color);
}

.markdown-alert {
    margin: 1rem 0;
    padding: 0.7rem 1rem;
    border-left: var(--viewer-quote-border);
    border-radius: var(--viewer-quote-radius);
}

.markdown-alert > :first-child {
    margin-top: 0;
}

.markdown-alert > :last-child {
    margin-bottom: 0;
}

.markdown-alert .markdown-alert-title {
    font-weight: bold;
    margin-bottom: 0.3rem;
}

#viewer-content .markdown-alert.markdown-alert-note {
    background-color: var(--markdown-alert-note-bg-color);
    border-left-color: var(--markdown-alert-note-color);
}

#viewer-content .markdown-alert.markdown-alert-note .markdown-alert-title {
    color: var(--markdown-alert-note-color);
}

#viewer-content .markdown-alert.markdown-alert-tip {
    background-color: var(--markdown-alert-tip-bg-color);
    border-left-color: var(--markdown-alert-tip-color);
}

#viewer-content .markdown-alert.markdown-alert-tip .markdown-alert-title {
    color: var(--markdown-alert-tip-color);
}

#viewer-content .markdown-alert.markdown-alert-important {
    background-color: var(--markdown-alert-important-bg-color);
    border-left-color: var(--markdown-alert-important-color);
}

#viewer-content .markdown-alert.markdown-alert-important .markdown-alert-title {
    color: var(--markdown-alert-important-color);
}

#viewer-content .markdown-alert.markdown-alert-warning {
    background-color: var(--markdown-alert-warning-bg-color);
    border-left-color: var(--markdown-alert-warning-color);
}

#viewer-content .markdown-alert.markdown-alert-warning .markdown-alert-title {
    color: var(--markdown-alert-warning-color);
}

#viewer-content .markdown-alert.markdown-alert-caution {
    background-color: var(--markdown-alert-caution-bg-color);
    border-left-color: var(--markdown-alert-caution-color);
}

#viewer-content .markdown-alert.markdown-alert-caution .markdown-alert-title {
    color: var(--markdown-alert-caution-color);
}

/* ===== 分隔线 ===== */
#viewer-content > hr {
    border: none;
    height: var(--viewer-hr-height);
    margin: 1.6rem 0;
    background: var(--viewer-hr-background);
}

/* ===== 表格 ===== */
#viewer-content > .table-container table,
#viewer-content > table,
#viewer-content .md-table-fig .md-table {
    width: 100%;
    border-collapse: collapse;
    border: 1px solid var(--viewer-table-border);
    overflow: hidden;
    border-radius: var(--viewer-table-radius);
}

#viewer-content .table-container table thead tr th,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content table th {
    background-color: var(--viewer-table-head-bg);
    color: var(--viewer-heading-color);
    font-weight: bold;
}

#viewer-content .table-container table tbody tr:nth-child(even) td,
#viewer-content .md-table-fig .md-table tbody tr:nth-child(even) td,
#viewer-content table tbody tr:nth-child(even) td {
    background-color: var(--viewer-table-stripe-bg);
}

#viewer-content .table-container table tbody tr td:hover,
#viewer-content .md-table-fig .md-table tbody tr td:hover,
#viewer-content table tbody tr td:hover {
    background-color: var(--viewer-table-hover-bg);
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content .table-container table thead tr th,
#viewer-content .table-container table tbody tr td,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content .md-table-fig .md-table tbody tr td,
#viewer-content table th,
#viewer-content table td {
    border: 1px solid var(--viewer-table-border);
    padding: 0.5rem 0.75rem;
}

/* ===== 行内标记 ===== */
#viewer-content strong {
    color: var(--viewer-strong-color);
    font-weight: bold;
}

#viewer-content em {
    color: var(--viewer-em-color);
    font-style: italic;
}

#viewer-content u {
    text-decoration-color: var(--viewer-main-color);
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
}

#viewer-content p s {
    color: var(--viewer-muted-color);
}

#viewer-content mark {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.28);
    color: inherit;
    padding: 0 2px;
    border-radius: 3px;
}

#viewer-content a {
    color: var(--viewer-link-color);
    text-decoration: none;
    border-bottom: 1px solid transparent;
    transition: border-color var(--viewer-motion-duration) ease, color var(--viewer-motion-duration) ease;
}

#viewer-content a:hover {
    border-bottom-color: var(--viewer-link-color);
}

#viewer-content a img {
    border: none;
}

/* ===== 行内代码 ===== */
#viewer-content code {
    color: var(--viewer-inline-code-color);
    background-color: var(--viewer-inline-code-bg);
    border-radius: var(--viewer-inline-code-radius);
    padding: 0.1em 0.35em;
    font-family: var(--viewer-mono-font-family);
    font-size: 0.92em;
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content code:hover {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.2);
}

/* ===== 代码块（含 Prism 的 token 配色，暗色主题靠这四个变量翻明暗） ===== */
#viewer-content pre,
#viewer-content pre[class*="language-"] {
    background: var(--viewer-code-bg);
    color: var(--viewer-code-color);
    border: 1px solid var(--viewer-code-border);
    border-radius: var(--viewer-code-radius);
    padding: 0.9rem 1rem;
    overflow-x: auto;
    line-height: 1.6;
}

#viewer-content pre code {
    background: none;
    color: inherit;
    border: none;
    padding: 0;
    font-family: var(--viewer-mono-font-family);
    font-size: 0.92rem;
}

#viewer-content .token.comment,
#viewer-content .token.prolog,
#viewer-content .token.doctype,
#viewer-content .token.cdata {
    color: var(--viewer-code-token-comment);
}

#viewer-content .token.keyword,
#viewer-content .token.selector,
#viewer-content .token.tag,
#viewer-content .token.operator,
#viewer-content .token.important,
#viewer-content .token.atrule {
    color: var(--viewer-code-token-keyword);
}

#viewer-content .token.string,
#viewer-content .token.char,
#viewer-content .token.attr-value,
#viewer-content .token.regex {
    color: var(--viewer-code-token-string);
}

#viewer-content .token.function,
#viewer-content .token.number,
#viewer-content .token.boolean,
#viewer-content .token.variable,
#viewer-content .token.attr-name,
#viewer-content .token.property {
    color: var(--viewer-code-token-other);
}

#viewer-content .token.punctuation {
    color: var(--viewer-code-color);
}

/* ===== 图片与视频 ===== */
#viewer-content p img,
#viewer-content p video {
    display: block;
    margin: 1em auto;
    max-width: 100%;
    border-radius: var(--viewer-radius);
    box-shadow: var(--viewer-shadow);
    transition: transform var(--viewer-motion-duration) ease, border-radius var(--viewer-motion-duration) ease;
}

#viewer-content p img:hover,
#viewer-content p video:hover {
    transform: scale(var(--viewer-media-hover-scale));
}

/* ===== 目录（Markdown 的 [TOC] 渲染成 .md-toc-content） ===== */
#viewer-content .md-toc-content a {
    color: var(--viewer-link-color);
}

#viewer-content > p.md-toc-content:hover {
    padding-left: 20px;
}

#viewer-content > h1:after,
#viewer-content > h2:after {
    content: "";
    display: block;
    width: 46px;
    height: 4px;
    margin-top: 0.45rem;
    border-radius: 4px;
    background: linear-gradient(90deg, #3b82f6, #67c3f3);
    transform: scaleX(0.35);
    transform-origin: left;
    transition: transform 0.4s ease;
}

#viewer-content > h1:hover:after,
#viewer-content > h2:hover:after {
    transform: scaleX(1);
}
`;

// 参照社区里的 mist 风主题：雾霭灰蓝配衬线正文，字号距偏大，分隔线与表格线细成发丝
export const mistViewerTheme = `/*
 * AME 内置预览区主题：mist
 * 参照社区里的 mist 风主题：雾霭灰蓝配衬线正文，字号距偏大，分隔线与表格线细成发丝。
 * 想微调就改这个文件：配色与排版的取值全部集中在开头 :root 里那串 --viewer-* 变量上，
 * 下面的规则只读这些变量。（本文件由 AME 首次启动时落盘，样式为 AME 自行编写。）
 */
:root {
    --viewer-main-color: #5f7d95;
    --viewer-main-color-R: 95;
    --viewer-main-color-G: 125;
    --viewer-main-color-B: 149;
    --viewer-pane-bg: #ffffff;
    --viewer-content-max-width: 48rem;
    --viewer-content-bg: transparent;
    --viewer-text-color: #4a4a4a;
    --viewer-heading-color: #37474f;
    --viewer-muted-color: #a7b0b6;
    --viewer-link-color: #4f6d7a;
    --viewer-font-family: 'Source Han Serif SC', 'Noto Serif SC', 'Songti SC', 'SimSun', serif;
    --viewer-heading-font-family: 'Source Han Serif SC', 'Noto Serif SC', 'Songti SC', 'SimSun', serif;
    --viewer-mono-font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
    --viewer-font-size: 1rem;
    --viewer-line-height: 2.05rem;
    --viewer-letter-spacing: 0.03em;
    --viewer-side-padding: 0.3rem;
    --viewer-content-radius: 0;
    --viewer-radius: 2px;
    --viewer-shadow: none;
    --viewer-paragraph-margin: 0.7rem 0;
    --viewer-paragraph-indent: 0;
    --viewer-text-align: left;
    --viewer-paragraph-hover-bg: rgba(95, 125, 149, 0.06);
    --viewer-selection-alpha: 0.3;
    --viewer-heading-weight: 600;
    --viewer-heading-letter-spacing: 0.12em;
    --viewer-heading-transform: none;
    --viewer-heading-align: center;
    --viewer-heading-margin-top: 1.6rem;
    --viewer-heading-margin-bottom: 0.8rem;
    --viewer-quote-bg: transparent;
    --viewer-quote-border: none;
    --viewer-quote-radius: 0 6px 6px 0;
    --viewer-quote-color: #6b7880;
    --viewer-hr-height: 0;
    --viewer-hr-background: none;
    --viewer-table-border: #e3e8ea;
    --viewer-table-head-bg: #f6f8f9;
    --viewer-table-stripe-bg: transparent;
    --viewer-table-hover-bg: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.12);
    --viewer-table-radius: 6px;
    --viewer-strong-color: #37474f;
    --viewer-em-color: inherit;
    --viewer-inline-code-color: #5f7d95;
    --viewer-inline-code-bg: #f3f5f6;
    --viewer-inline-code-radius: 4px;
    --viewer-code-bg: #f7f9fa;
    --viewer-code-color: #2e3440;
    --viewer-code-border: transparent;
    --viewer-code-radius: 8px;
    --viewer-code-token-comment: #a0a1a7;
    --viewer-code-token-keyword: #a626a4;
    --viewer-code-token-string: #50a14f;
    --viewer-code-token-other: #c18401;
    --viewer-motion-duration: 0.35s;
    --viewer-media-hover-scale: 1;
}

/* ===== 版面 ===== */
#viewer-content {
    max-width: var(--viewer-content-max-width);
    margin: 0 auto;
    background-color: var(--viewer-content-bg);
    color: var(--viewer-text-color);
    font-family: var(--viewer-font-family);
    font-size: var(--viewer-font-size);
    line-height: var(--viewer-line-height);
    letter-spacing: var(--viewer-letter-spacing);
    padding-left: var(--viewer-side-padding);
    padding-right: var(--viewer-side-padding);
    border-radius: var(--viewer-content-radius);
}

.md-block {
    overflow-x: scroll;
    padding-top: 5px;
    padding-bottom: 5px;
}

.md-block::-webkit-scrollbar,
.table-container::-webkit-scrollbar {
    display: none;
}

.table-container {
    overflow-x: scroll;
}

/* ===== 选区与滚动条：跟着主题走 ===== */
#viewer-content ::selection {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), var(--viewer-selection-alpha));
}

/* ===== 标题 ===== */
#viewer-content > h1,
#viewer-content > h2,
#viewer-content > h3,
#viewer-content > h4,
#viewer-content > h5,
#viewer-content > h6 {
    font-family: var(--viewer-heading-font-family);
    color: var(--viewer-heading-color);
    font-weight: var(--viewer-heading-weight);
    letter-spacing: var(--viewer-heading-letter-spacing);
    text-transform: var(--viewer-heading-transform);
    line-height: 1.4;
    margin-top: var(--viewer-heading-margin-top);
    margin-bottom: var(--viewer-heading-margin-bottom);
    text-align: var(--viewer-heading-align);
}

#viewer-content > h1 {
    font-size: 2.4rem;
}

#viewer-content > h2 {
    font-size: 1.8rem;
}

#viewer-content > h3 {
    font-size: 1.6rem;
}

#viewer-content > h4 {
    font-size: 1.4rem;
}

#viewer-content > h5 {
    font-size: 1.2rem;
}

#viewer-content > h6 {
    font-size: 1rem;
    color: var(--viewer-muted-color);
}

/* ===== 正文段落 ===== */
#viewer-content > p {
    margin: var(--viewer-paragraph-margin);
    padding: 0 0.3rem;
    text-align: var(--viewer-text-align);
    text-indent: var(--viewer-paragraph-indent);
    transition: background-color var(--viewer-motion-duration) ease, color var(--viewer-motion-duration) ease;
}

#viewer-content > p:not(:has(img)):hover {
    background-color: var(--viewer-paragraph-hover-bg);
}

/* ===== 列表 ===== */
#viewer-content > ul,
#viewer-content > ol {
    padding-left: 1.5rem;
}

#viewer-content ol li,
#viewer-content ul li {
    line-height: var(--viewer-line-height);
    padding-left: 0.3rem;
}

#viewer-content li::marker {
    color: var(--viewer-main-color);
    font-weight: bold;
}

#viewer-content li input[type="checkbox"] {
    accent-color: var(--viewer-main-color);
    margin-right: 0.4rem;
}

/* ===== 引用块与五种 markdown-alert ===== */
#viewer-content > blockquote {
    margin: 1rem 0;
    padding: 0.6rem 1rem;
    background-color: var(--viewer-quote-bg);
    border-left: var(--viewer-quote-border);
    border-radius: var(--viewer-quote-radius);
    color: var(--viewer-quote-color);
    transition: border-color var(--viewer-motion-duration) ease, background-color var(--viewer-motion-duration) ease;
}

#viewer-content > blockquote:hover {
    border-left-color: var(--viewer-main-color);
}

.markdown-alert {
    margin: 1rem 0;
    padding: 0.7rem 1rem;
    border-left: var(--viewer-quote-border);
    border-radius: var(--viewer-quote-radius);
}

.markdown-alert > :first-child {
    margin-top: 0;
}

.markdown-alert > :last-child {
    margin-bottom: 0;
}

.markdown-alert .markdown-alert-title {
    font-weight: bold;
    margin-bottom: 0.3rem;
}

#viewer-content .markdown-alert.markdown-alert-note {
    background-color: var(--markdown-alert-note-bg-color);
    border-left-color: var(--markdown-alert-note-color);
}

#viewer-content .markdown-alert.markdown-alert-note .markdown-alert-title {
    color: var(--markdown-alert-note-color);
}

#viewer-content .markdown-alert.markdown-alert-tip {
    background-color: var(--markdown-alert-tip-bg-color);
    border-left-color: var(--markdown-alert-tip-color);
}

#viewer-content .markdown-alert.markdown-alert-tip .markdown-alert-title {
    color: var(--markdown-alert-tip-color);
}

#viewer-content .markdown-alert.markdown-alert-important {
    background-color: var(--markdown-alert-important-bg-color);
    border-left-color: var(--markdown-alert-important-color);
}

#viewer-content .markdown-alert.markdown-alert-important .markdown-alert-title {
    color: var(--markdown-alert-important-color);
}

#viewer-content .markdown-alert.markdown-alert-warning {
    background-color: var(--markdown-alert-warning-bg-color);
    border-left-color: var(--markdown-alert-warning-color);
}

#viewer-content .markdown-alert.markdown-alert-warning .markdown-alert-title {
    color: var(--markdown-alert-warning-color);
}

#viewer-content .markdown-alert.markdown-alert-caution {
    background-color: var(--markdown-alert-caution-bg-color);
    border-left-color: var(--markdown-alert-caution-color);
}

#viewer-content .markdown-alert.markdown-alert-caution .markdown-alert-title {
    color: var(--markdown-alert-caution-color);
}

/* ===== 分隔线 ===== */
#viewer-content > hr {
    border: none;
    height: var(--viewer-hr-height);
    margin: 1.6rem 0;
    background: var(--viewer-hr-background);
}

/* ===== 表格 ===== */
#viewer-content > .table-container table,
#viewer-content > table,
#viewer-content .md-table-fig .md-table {
    width: 100%;
    border-collapse: collapse;
    border: 1px solid var(--viewer-table-border);
    overflow: hidden;
    border-radius: var(--viewer-table-radius);
}

#viewer-content .table-container table thead tr th,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content table th {
    background-color: var(--viewer-table-head-bg);
    color: var(--viewer-heading-color);
    font-weight: bold;
}

#viewer-content .table-container table tbody tr:nth-child(even) td,
#viewer-content .md-table-fig .md-table tbody tr:nth-child(even) td,
#viewer-content table tbody tr:nth-child(even) td {
    background-color: var(--viewer-table-stripe-bg);
}

#viewer-content .table-container table tbody tr td:hover,
#viewer-content .md-table-fig .md-table tbody tr td:hover,
#viewer-content table tbody tr td:hover {
    background-color: var(--viewer-table-hover-bg);
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content .table-container table thead tr th,
#viewer-content .table-container table tbody tr td,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content .md-table-fig .md-table tbody tr td,
#viewer-content table th,
#viewer-content table td {
    border: 1px solid var(--viewer-table-border);
    padding: 0.5rem 0.75rem;
}

/* ===== 行内标记 ===== */
#viewer-content strong {
    color: var(--viewer-strong-color);
    font-weight: bold;
}

#viewer-content em {
    color: var(--viewer-em-color);
    font-style: italic;
}

#viewer-content u {
    text-decoration-color: var(--viewer-main-color);
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
}

#viewer-content p s {
    color: var(--viewer-muted-color);
}

#viewer-content mark {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.28);
    color: inherit;
    padding: 0 2px;
    border-radius: 3px;
}

#viewer-content a {
    color: var(--viewer-link-color);
    text-decoration: none;
    border-bottom: 1px solid transparent;
    transition: border-color var(--viewer-motion-duration) ease, color var(--viewer-motion-duration) ease;
}

#viewer-content a:hover {
    border-bottom-color: var(--viewer-link-color);
}

#viewer-content a img {
    border: none;
}

/* ===== 行内代码 ===== */
#viewer-content code {
    color: var(--viewer-inline-code-color);
    background-color: var(--viewer-inline-code-bg);
    border-radius: var(--viewer-inline-code-radius);
    padding: 0.1em 0.35em;
    font-family: var(--viewer-mono-font-family);
    font-size: 0.92em;
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content code:hover {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.2);
}

/* ===== 代码块（含 Prism 的 token 配色，暗色主题靠这四个变量翻明暗） ===== */
#viewer-content pre,
#viewer-content pre[class*="language-"] {
    background: var(--viewer-code-bg);
    color: var(--viewer-code-color);
    border: 1px solid var(--viewer-code-border);
    border-radius: var(--viewer-code-radius);
    padding: 0.9rem 1rem;
    overflow-x: auto;
    line-height: 1.6;
}

#viewer-content pre code {
    background: none;
    color: inherit;
    border: none;
    padding: 0;
    font-family: var(--viewer-mono-font-family);
    font-size: 0.92rem;
}

#viewer-content .token.comment,
#viewer-content .token.prolog,
#viewer-content .token.doctype,
#viewer-content .token.cdata {
    color: var(--viewer-code-token-comment);
}

#viewer-content .token.keyword,
#viewer-content .token.selector,
#viewer-content .token.tag,
#viewer-content .token.operator,
#viewer-content .token.important,
#viewer-content .token.atrule {
    color: var(--viewer-code-token-keyword);
}

#viewer-content .token.string,
#viewer-content .token.char,
#viewer-content .token.attr-value,
#viewer-content .token.regex {
    color: var(--viewer-code-token-string);
}

#viewer-content .token.function,
#viewer-content .token.number,
#viewer-content .token.boolean,
#viewer-content .token.variable,
#viewer-content .token.attr-name,
#viewer-content .token.property {
    color: var(--viewer-code-token-other);
}

#viewer-content .token.punctuation {
    color: var(--viewer-code-color);
}

/* ===== 图片与视频 ===== */
#viewer-content p img,
#viewer-content p video {
    display: block;
    margin: 1em auto;
    max-width: 100%;
    border-radius: var(--viewer-radius);
    box-shadow: var(--viewer-shadow);
    transition: transform var(--viewer-motion-duration) ease, border-radius var(--viewer-motion-duration) ease;
}

#viewer-content p img:hover,
#viewer-content p video:hover {
    transform: scale(var(--viewer-media-hover-scale));
}

/* ===== 目录（Markdown 的 [TOC] 渲染成 .md-toc-content） ===== */
#viewer-content .md-toc-content a {
    color: var(--viewer-link-color);
}

#viewer-content > p.md-toc-content:hover {
    padding-left: 20px;
}

#viewer-content > hr {
    height: auto;
    text-align: center;
    overflow: visible;
}

#viewer-content > hr:after {
    content: "· · ·";
    display: inline-block;
    color: #a7b0b6;
    font-size: 1.2rem;
    letter-spacing: 0.5em;
    background: var(--viewer-content-bg);
    padding: 0 0.6rem;
}

#viewer-content > blockquote {
    text-align: center;
    font-style: italic;
    border-top: 1px solid #e3e8ea;
    border-bottom: 1px solid #e3e8ea;
    border-left: none;
    border-radius: 0;
    padding: 1rem 0.5rem;
}

#viewer-content > h2 {
    text-transform: none;
    border-bottom: 1px solid #e3e8ea;
    padding-bottom: 0.5rem;
    transition: letter-spacing 0.35s ease;
}

#viewer-content > h2:hover {
    letter-spacing: 0.18em;
}
`;

// 参照社区里的 purple 风主题：紫罗兰强调配渐变标题，圆角卡片与更明显的悬停反馈
export const purpleViewerTheme = `/*
 * AME 内置预览区主题：purple
 * 参照社区里的 purple 风主题：紫罗兰强调配渐变标题，圆角卡片与更明显的悬停反馈。
 * 想微调就改这个文件：配色与排版的取值全部集中在开头 :root 里那串 --viewer-* 变量上，
 * 下面的规则只读这些变量。（本文件由 AME 首次启动时落盘，样式为 AME 自行编写。）
 */
:root {
    --viewer-main-color: #7c4dff;
    --viewer-main-color-R: 124;
    --viewer-main-color-G: 77;
    --viewer-main-color-B: 255;
    --viewer-pane-bg: #ffffff;
    --viewer-content-max-width: 52rem;
    --viewer-content-bg: transparent;
    --viewer-text-color: #3c3646;
    --viewer-heading-color: #4b2e83;
    --viewer-muted-color: #8a97a3;
    --viewer-link-color: #7c4dff;
    --viewer-font-family: 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --viewer-heading-font-family: 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --viewer-mono-font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
    --viewer-font-size: 1rem;
    --viewer-line-height: 1.9rem;
    --viewer-letter-spacing: 0;
    --viewer-side-padding: 0.3rem;
    --viewer-content-radius: 0;
    --viewer-radius: 10px;
    --viewer-shadow: none;
    --viewer-paragraph-margin: 3px;
    --viewer-paragraph-indent: 0;
    --viewer-text-align: left;
    --viewer-paragraph-hover-bg: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.1);
    --viewer-selection-alpha: 0.5;
    --viewer-heading-weight: bold;
    --viewer-heading-letter-spacing: 0;
    --viewer-heading-transform: none;
    --viewer-heading-align: left;
    --viewer-heading-margin-top: 1.6rem;
    --viewer-heading-margin-bottom: 0.8rem;
    --viewer-quote-bg: #f6f2ff;
    --viewer-quote-border: 4px solid #7c4dff;
    --viewer-quote-radius: 0 6px 6px 0;
    --viewer-quote-color: inherit;
    --viewer-hr-height: 1px;
    --viewer-hr-background: linear-gradient(90deg, var(--viewer-main-color), rgba(180, 190, 200, 0.15));
    --viewer-table-border: #e2d9f7;
    --viewer-table-head-bg: #f3eeff;
    --viewer-table-stripe-bg: transparent;
    --viewer-table-hover-bg: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.12);
    --viewer-table-radius: 6px;
    --viewer-strong-color: #5e35b1;
    --viewer-em-color: inherit;
    --viewer-inline-code-color: #5e35b1;
    --viewer-inline-code-bg: #f2ecff;
    --viewer-inline-code-radius: 4px;
    --viewer-code-bg: #faf8ff;
    --viewer-code-color: #3c3646;
    --viewer-code-border: transparent;
    --viewer-code-radius: 8px;
    --viewer-code-token-comment: #a89fbd;
    --viewer-code-token-keyword: #8e24aa;
    --viewer-code-token-string: #00897b;
    --viewer-code-token-other: #f9a825;
    --viewer-motion-duration: 0.25s;
    --viewer-media-hover-scale: 1.01;
}

/* ===== 版面 ===== */
#viewer-content {
    max-width: var(--viewer-content-max-width);
    margin: 0 auto;
    background-color: var(--viewer-content-bg);
    color: var(--viewer-text-color);
    font-family: var(--viewer-font-family);
    font-size: var(--viewer-font-size);
    line-height: var(--viewer-line-height);
    letter-spacing: var(--viewer-letter-spacing);
    padding-left: var(--viewer-side-padding);
    padding-right: var(--viewer-side-padding);
    border-radius: var(--viewer-content-radius);
}

.md-block {
    overflow-x: scroll;
    padding-top: 5px;
    padding-bottom: 5px;
}

.md-block::-webkit-scrollbar,
.table-container::-webkit-scrollbar {
    display: none;
}

.table-container {
    overflow-x: scroll;
}

/* ===== 选区与滚动条：跟着主题走 ===== */
#viewer-content ::selection {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), var(--viewer-selection-alpha));
}

/* ===== 标题 ===== */
#viewer-content > h1,
#viewer-content > h2,
#viewer-content > h3,
#viewer-content > h4,
#viewer-content > h5,
#viewer-content > h6 {
    font-family: var(--viewer-heading-font-family);
    color: var(--viewer-heading-color);
    font-weight: var(--viewer-heading-weight);
    letter-spacing: var(--viewer-heading-letter-spacing);
    text-transform: var(--viewer-heading-transform);
    line-height: 1.4;
    margin-top: var(--viewer-heading-margin-top);
    margin-bottom: var(--viewer-heading-margin-bottom);
    text-align: var(--viewer-heading-align);
}

#viewer-content > h1 {
    font-size: 2.4rem;
}

#viewer-content > h2 {
    font-size: 1.8rem;
}

#viewer-content > h3 {
    font-size: 1.6rem;
}

#viewer-content > h4 {
    font-size: 1.4rem;
}

#viewer-content > h5 {
    font-size: 1.2rem;
}

#viewer-content > h6 {
    font-size: 1rem;
    color: var(--viewer-muted-color);
}

/* ===== 正文段落 ===== */
#viewer-content > p {
    margin: var(--viewer-paragraph-margin);
    padding: 0 0.3rem;
    text-align: var(--viewer-text-align);
    text-indent: var(--viewer-paragraph-indent);
    transition: background-color var(--viewer-motion-duration) ease, color var(--viewer-motion-duration) ease;
}

#viewer-content > p:not(:has(img)):hover {
    background-color: var(--viewer-paragraph-hover-bg);
}

/* ===== 列表 ===== */
#viewer-content > ul,
#viewer-content > ol {
    padding-left: 1.5rem;
}

#viewer-content ol li,
#viewer-content ul li {
    line-height: var(--viewer-line-height);
    padding-left: 0.3rem;
}

#viewer-content li::marker {
    color: var(--viewer-main-color);
    font-weight: bold;
}

#viewer-content li input[type="checkbox"] {
    accent-color: var(--viewer-main-color);
    margin-right: 0.4rem;
}

/* ===== 引用块与五种 markdown-alert ===== */
#viewer-content > blockquote {
    margin: 1rem 0;
    padding: 0.6rem 1rem;
    background-color: var(--viewer-quote-bg);
    border-left: var(--viewer-quote-border);
    border-radius: var(--viewer-quote-radius);
    color: var(--viewer-quote-color);
    transition: border-color var(--viewer-motion-duration) ease, background-color var(--viewer-motion-duration) ease;
}

#viewer-content > blockquote:hover {
    border-left-color: var(--viewer-main-color);
}

.markdown-alert {
    margin: 1rem 0;
    padding: 0.7rem 1rem;
    border-left: var(--viewer-quote-border);
    border-radius: var(--viewer-quote-radius);
}

.markdown-alert > :first-child {
    margin-top: 0;
}

.markdown-alert > :last-child {
    margin-bottom: 0;
}

.markdown-alert .markdown-alert-title {
    font-weight: bold;
    margin-bottom: 0.3rem;
}

#viewer-content .markdown-alert.markdown-alert-note {
    background-color: var(--markdown-alert-note-bg-color);
    border-left-color: var(--markdown-alert-note-color);
}

#viewer-content .markdown-alert.markdown-alert-note .markdown-alert-title {
    color: var(--markdown-alert-note-color);
}

#viewer-content .markdown-alert.markdown-alert-tip {
    background-color: var(--markdown-alert-tip-bg-color);
    border-left-color: var(--markdown-alert-tip-color);
}

#viewer-content .markdown-alert.markdown-alert-tip .markdown-alert-title {
    color: var(--markdown-alert-tip-color);
}

#viewer-content .markdown-alert.markdown-alert-important {
    background-color: var(--markdown-alert-important-bg-color);
    border-left-color: var(--markdown-alert-important-color);
}

#viewer-content .markdown-alert.markdown-alert-important .markdown-alert-title {
    color: var(--markdown-alert-important-color);
}

#viewer-content .markdown-alert.markdown-alert-warning {
    background-color: var(--markdown-alert-warning-bg-color);
    border-left-color: var(--markdown-alert-warning-color);
}

#viewer-content .markdown-alert.markdown-alert-warning .markdown-alert-title {
    color: var(--markdown-alert-warning-color);
}

#viewer-content .markdown-alert.markdown-alert-caution {
    background-color: var(--markdown-alert-caution-bg-color);
    border-left-color: var(--markdown-alert-caution-color);
}

#viewer-content .markdown-alert.markdown-alert-caution .markdown-alert-title {
    color: var(--markdown-alert-caution-color);
}

/* ===== 分隔线 ===== */
#viewer-content > hr {
    border: none;
    height: var(--viewer-hr-height);
    margin: 1.6rem 0;
    background: var(--viewer-hr-background);
}

/* ===== 表格 ===== */
#viewer-content > .table-container table,
#viewer-content > table,
#viewer-content .md-table-fig .md-table {
    width: 100%;
    border-collapse: collapse;
    border: 1px solid var(--viewer-table-border);
    overflow: hidden;
    border-radius: var(--viewer-table-radius);
}

#viewer-content .table-container table thead tr th,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content table th {
    background-color: var(--viewer-table-head-bg);
    color: var(--viewer-heading-color);
    font-weight: bold;
}

#viewer-content .table-container table tbody tr:nth-child(even) td,
#viewer-content .md-table-fig .md-table tbody tr:nth-child(even) td,
#viewer-content table tbody tr:nth-child(even) td {
    background-color: var(--viewer-table-stripe-bg);
}

#viewer-content .table-container table tbody tr td:hover,
#viewer-content .md-table-fig .md-table tbody tr td:hover,
#viewer-content table tbody tr td:hover {
    background-color: var(--viewer-table-hover-bg);
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content .table-container table thead tr th,
#viewer-content .table-container table tbody tr td,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content .md-table-fig .md-table tbody tr td,
#viewer-content table th,
#viewer-content table td {
    border: 1px solid var(--viewer-table-border);
    padding: 0.5rem 0.75rem;
}

/* ===== 行内标记 ===== */
#viewer-content strong {
    color: var(--viewer-strong-color);
    font-weight: bold;
}

#viewer-content em {
    color: var(--viewer-em-color);
    font-style: italic;
}

#viewer-content u {
    text-decoration-color: var(--viewer-main-color);
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
}

#viewer-content p s {
    color: var(--viewer-muted-color);
}

#viewer-content mark {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.28);
    color: inherit;
    padding: 0 2px;
    border-radius: 3px;
}

#viewer-content a {
    color: var(--viewer-link-color);
    text-decoration: none;
    border-bottom: 1px solid transparent;
    transition: border-color var(--viewer-motion-duration) ease, color var(--viewer-motion-duration) ease;
}

#viewer-content a:hover {
    border-bottom-color: var(--viewer-link-color);
}

#viewer-content a img {
    border: none;
}

/* ===== 行内代码 ===== */
#viewer-content code {
    color: var(--viewer-inline-code-color);
    background-color: var(--viewer-inline-code-bg);
    border-radius: var(--viewer-inline-code-radius);
    padding: 0.1em 0.35em;
    font-family: var(--viewer-mono-font-family);
    font-size: 0.92em;
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content code:hover {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.2);
}

/* ===== 代码块（含 Prism 的 token 配色，暗色主题靠这四个变量翻明暗） ===== */
#viewer-content pre,
#viewer-content pre[class*="language-"] {
    background: var(--viewer-code-bg);
    color: var(--viewer-code-color);
    border: 1px solid var(--viewer-code-border);
    border-radius: var(--viewer-code-radius);
    padding: 0.9rem 1rem;
    overflow-x: auto;
    line-height: 1.6;
}

#viewer-content pre code {
    background: none;
    color: inherit;
    border: none;
    padding: 0;
    font-family: var(--viewer-mono-font-family);
    font-size: 0.92rem;
}

#viewer-content .token.comment,
#viewer-content .token.prolog,
#viewer-content .token.doctype,
#viewer-content .token.cdata {
    color: var(--viewer-code-token-comment);
}

#viewer-content .token.keyword,
#viewer-content .token.selector,
#viewer-content .token.tag,
#viewer-content .token.operator,
#viewer-content .token.important,
#viewer-content .token.atrule {
    color: var(--viewer-code-token-keyword);
}

#viewer-content .token.string,
#viewer-content .token.char,
#viewer-content .token.attr-value,
#viewer-content .token.regex {
    color: var(--viewer-code-token-string);
}

#viewer-content .token.function,
#viewer-content .token.number,
#viewer-content .token.boolean,
#viewer-content .token.variable,
#viewer-content .token.attr-name,
#viewer-content .token.property {
    color: var(--viewer-code-token-other);
}

#viewer-content .token.punctuation {
    color: var(--viewer-code-color);
}

/* ===== 图片与视频 ===== */
#viewer-content p img,
#viewer-content p video {
    display: block;
    margin: 1em auto;
    max-width: 100%;
    border-radius: var(--viewer-radius);
    box-shadow: var(--viewer-shadow);
    transition: transform var(--viewer-motion-duration) ease, border-radius var(--viewer-motion-duration) ease;
}

#viewer-content p img:hover,
#viewer-content p video:hover {
    transform: scale(var(--viewer-media-hover-scale));
}

/* ===== 目录（Markdown 的 [TOC] 渲染成 .md-toc-content） ===== */
#viewer-content .md-toc-content a {
    color: var(--viewer-link-color);
}

#viewer-content > p.md-toc-content:hover {
    padding-left: 20px;
}

#viewer-content > h1,
#viewer-content > h2 {
    position: relative;
    padding-bottom: 0.4rem;
}

#viewer-content > h1:after,
#viewer-content > h2:after {
    content: "";
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 3px;
    border-radius: 3px;
    background: linear-gradient(90deg, #7c4dff, rgba(124, 77, 255, 0.1));
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.4s ease;
}

#viewer-content > h1:hover:after,
#viewer-content > h2:hover:after {
    transform: scaleX(1);
}

#viewer-content > h1 {
    background: linear-gradient(90deg, rgba(124, 77, 255, 0.12), rgba(124, 77, 255, 0));
    padding: 0.2rem 0.6rem;
    border-radius: 6px;
}
`;

// 参照社区里的 solarized light 风主题：暖米色底、低对比正文、蓝色强调，长时间读不刺眼
export const solarizedViewerTheme = `/*
 * AME 内置预览区主题：solarized
 * 参照社区里的 solarized light 风主题：暖米色底、低对比正文、蓝色强调，长时间读不刺眼。
 * 想微调就改这个文件：配色与排版的取值全部集中在开头 :root 里那串 --viewer-* 变量上，
 * 下面的规则只读这些变量。（本文件由 AME 首次启动时落盘，样式为 AME 自行编写。）
 */
:root {
    --viewer-main-color: #268bd2;
    --viewer-main-color-R: 38;
    --viewer-main-color-G: 139;
    --viewer-main-color-B: 210;
    --viewer-pane-bg: #eee8d5;
    --viewer-content-max-width: 50rem;
    --viewer-content-bg: #fdf6e3;
    --viewer-text-color: #586e75;
    --viewer-heading-color: #073642;
    --viewer-muted-color: #93a1a1;
    --viewer-link-color: #268bd2;
    --viewer-font-family: 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --viewer-heading-font-family: 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --viewer-mono-font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
    --viewer-font-size: 1rem;
    --viewer-line-height: 1.9rem;
    --viewer-letter-spacing: 0;
    --viewer-side-padding: 0.3rem;
    --viewer-content-radius: 0;
    --viewer-radius: 10px;
    --viewer-shadow: inset 0 0 0 1px rgba(88, 110, 117, 0.08);
    --viewer-paragraph-margin: 3px;
    --viewer-paragraph-indent: 0;
    --viewer-text-align: left;
    --viewer-paragraph-hover-bg: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.1);
    --viewer-selection-alpha: 0.5;
    --viewer-heading-weight: bold;
    --viewer-heading-letter-spacing: 0;
    --viewer-heading-transform: none;
    --viewer-heading-align: left;
    --viewer-heading-margin-top: 1.6rem;
    --viewer-heading-margin-bottom: 0.8rem;
    --viewer-quote-bg: rgba(203, 75, 22, 0.06);
    --viewer-quote-border: 4px solid #cb4b16;
    --viewer-quote-radius: 0 6px 6px 0;
    --viewer-quote-color: inherit;
    --viewer-hr-height: 1px;
    --viewer-hr-background: linear-gradient(90deg, #93a1a1, rgba(147, 161, 161, 0.1));
    --viewer-table-border: #e4dcc3;
    --viewer-table-head-bg: #eee8d5;
    --viewer-table-stripe-bg: rgba(88, 110, 117, 0.04);
    --viewer-table-hover-bg: rgba(38, 139, 210, 0.1);
    --viewer-table-radius: 6px;
    --viewer-strong-color: #cb4b16;
    --viewer-em-color: inherit;
    --viewer-inline-code-color: #d33682;
    --viewer-inline-code-bg: #eee8d5;
    --viewer-inline-code-radius: 4px;
    --viewer-code-bg: #eee8d5;
    --viewer-code-color: #586e75;
    --viewer-code-border: #e4dcc3;
    --viewer-code-radius: 8px;
    --viewer-code-token-comment: #93a1a1;
    --viewer-code-token-keyword: #859900;
    --viewer-code-token-string: #2aa198;
    --viewer-code-token-other: #b58900;
    --viewer-motion-duration: 0.3s;
    --viewer-media-hover-scale: 1.01;
}

/* ===== 版面 ===== */
#viewer-content {
    max-width: var(--viewer-content-max-width);
    margin: 0 auto;
    background-color: var(--viewer-content-bg);
    color: var(--viewer-text-color);
    font-family: var(--viewer-font-family);
    font-size: var(--viewer-font-size);
    line-height: var(--viewer-line-height);
    letter-spacing: var(--viewer-letter-spacing);
    padding-left: var(--viewer-side-padding);
    padding-right: var(--viewer-side-padding);
    border-radius: var(--viewer-content-radius);
}

.md-block {
    overflow-x: scroll;
    padding-top: 5px;
    padding-bottom: 5px;
}

.md-block::-webkit-scrollbar,
.table-container::-webkit-scrollbar {
    display: none;
}

.table-container {
    overflow-x: scroll;
}

/* ===== 选区与滚动条：跟着主题走 ===== */
#viewer-content ::selection {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), var(--viewer-selection-alpha));
}

/* ===== 标题 ===== */
#viewer-content > h1,
#viewer-content > h2,
#viewer-content > h3,
#viewer-content > h4,
#viewer-content > h5,
#viewer-content > h6 {
    font-family: var(--viewer-heading-font-family);
    color: var(--viewer-heading-color);
    font-weight: var(--viewer-heading-weight);
    letter-spacing: var(--viewer-heading-letter-spacing);
    text-transform: var(--viewer-heading-transform);
    line-height: 1.4;
    margin-top: var(--viewer-heading-margin-top);
    margin-bottom: var(--viewer-heading-margin-bottom);
    text-align: var(--viewer-heading-align);
}

#viewer-content > h1 {
    font-size: 2.4rem;
}

#viewer-content > h2 {
    font-size: 1.8rem;
}

#viewer-content > h3 {
    font-size: 1.6rem;
}

#viewer-content > h4 {
    font-size: 1.4rem;
}

#viewer-content > h5 {
    font-size: 1.2rem;
}

#viewer-content > h6 {
    font-size: 1rem;
    color: var(--viewer-muted-color);
}

/* ===== 正文段落 ===== */
#viewer-content > p {
    margin: var(--viewer-paragraph-margin);
    padding: 0 0.3rem;
    text-align: var(--viewer-text-align);
    text-indent: var(--viewer-paragraph-indent);
    transition: background-color var(--viewer-motion-duration) ease, color var(--viewer-motion-duration) ease;
}

#viewer-content > p:not(:has(img)):hover {
    background-color: var(--viewer-paragraph-hover-bg);
}

/* ===== 列表 ===== */
#viewer-content > ul,
#viewer-content > ol {
    padding-left: 1.5rem;
}

#viewer-content ol li,
#viewer-content ul li {
    line-height: var(--viewer-line-height);
    padding-left: 0.3rem;
}

#viewer-content li::marker {
    color: var(--viewer-main-color);
    font-weight: bold;
}

#viewer-content li input[type="checkbox"] {
    accent-color: var(--viewer-main-color);
    margin-right: 0.4rem;
}

/* ===== 引用块与五种 markdown-alert ===== */
#viewer-content > blockquote {
    margin: 1rem 0;
    padding: 0.6rem 1rem;
    background-color: var(--viewer-quote-bg);
    border-left: var(--viewer-quote-border);
    border-radius: var(--viewer-quote-radius);
    color: var(--viewer-quote-color);
    transition: border-color var(--viewer-motion-duration) ease, background-color var(--viewer-motion-duration) ease;
}

#viewer-content > blockquote:hover {
    border-left-color: var(--viewer-main-color);
}

.markdown-alert {
    margin: 1rem 0;
    padding: 0.7rem 1rem;
    border-left: var(--viewer-quote-border);
    border-radius: var(--viewer-quote-radius);
}

.markdown-alert > :first-child {
    margin-top: 0;
}

.markdown-alert > :last-child {
    margin-bottom: 0;
}

.markdown-alert .markdown-alert-title {
    font-weight: bold;
    margin-bottom: 0.3rem;
}

#viewer-content .markdown-alert.markdown-alert-note {
    background-color: var(--markdown-alert-note-bg-color);
    border-left-color: var(--markdown-alert-note-color);
}

#viewer-content .markdown-alert.markdown-alert-note .markdown-alert-title {
    color: var(--markdown-alert-note-color);
}

#viewer-content .markdown-alert.markdown-alert-tip {
    background-color: var(--markdown-alert-tip-bg-color);
    border-left-color: var(--markdown-alert-tip-color);
}

#viewer-content .markdown-alert.markdown-alert-tip .markdown-alert-title {
    color: var(--markdown-alert-tip-color);
}

#viewer-content .markdown-alert.markdown-alert-important {
    background-color: var(--markdown-alert-important-bg-color);
    border-left-color: var(--markdown-alert-important-color);
}

#viewer-content .markdown-alert.markdown-alert-important .markdown-alert-title {
    color: var(--markdown-alert-important-color);
}

#viewer-content .markdown-alert.markdown-alert-warning {
    background-color: var(--markdown-alert-warning-bg-color);
    border-left-color: var(--markdown-alert-warning-color);
}

#viewer-content .markdown-alert.markdown-alert-warning .markdown-alert-title {
    color: var(--markdown-alert-warning-color);
}

#viewer-content .markdown-alert.markdown-alert-caution {
    background-color: var(--markdown-alert-caution-bg-color);
    border-left-color: var(--markdown-alert-caution-color);
}

#viewer-content .markdown-alert.markdown-alert-caution .markdown-alert-title {
    color: var(--markdown-alert-caution-color);
}

/* ===== 分隔线 ===== */
#viewer-content > hr {
    border: none;
    height: var(--viewer-hr-height);
    margin: 1.6rem 0;
    background: var(--viewer-hr-background);
}

/* ===== 表格 ===== */
#viewer-content > .table-container table,
#viewer-content > table,
#viewer-content .md-table-fig .md-table {
    width: 100%;
    border-collapse: collapse;
    border: 1px solid var(--viewer-table-border);
    overflow: hidden;
    border-radius: var(--viewer-table-radius);
}

#viewer-content .table-container table thead tr th,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content table th {
    background-color: var(--viewer-table-head-bg);
    color: var(--viewer-heading-color);
    font-weight: bold;
}

#viewer-content .table-container table tbody tr:nth-child(even) td,
#viewer-content .md-table-fig .md-table tbody tr:nth-child(even) td,
#viewer-content table tbody tr:nth-child(even) td {
    background-color: var(--viewer-table-stripe-bg);
}

#viewer-content .table-container table tbody tr td:hover,
#viewer-content .md-table-fig .md-table tbody tr td:hover,
#viewer-content table tbody tr td:hover {
    background-color: var(--viewer-table-hover-bg);
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content .table-container table thead tr th,
#viewer-content .table-container table tbody tr td,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content .md-table-fig .md-table tbody tr td,
#viewer-content table th,
#viewer-content table td {
    border: 1px solid var(--viewer-table-border);
    padding: 0.5rem 0.75rem;
}

/* ===== 行内标记 ===== */
#viewer-content strong {
    color: var(--viewer-strong-color);
    font-weight: bold;
}

#viewer-content em {
    color: var(--viewer-em-color);
    font-style: italic;
}

#viewer-content u {
    text-decoration-color: var(--viewer-main-color);
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
}

#viewer-content p s {
    color: var(--viewer-muted-color);
}

#viewer-content mark {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.28);
    color: inherit;
    padding: 0 2px;
    border-radius: 3px;
}

#viewer-content a {
    color: var(--viewer-link-color);
    text-decoration: none;
    border-bottom: 1px solid transparent;
    transition: border-color var(--viewer-motion-duration) ease, color var(--viewer-motion-duration) ease;
}

#viewer-content a:hover {
    border-bottom-color: var(--viewer-link-color);
}

#viewer-content a img {
    border: none;
}

/* ===== 行内代码 ===== */
#viewer-content code {
    color: var(--viewer-inline-code-color);
    background-color: var(--viewer-inline-code-bg);
    border-radius: var(--viewer-inline-code-radius);
    padding: 0.1em 0.35em;
    font-family: var(--viewer-mono-font-family);
    font-size: 0.92em;
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content code:hover {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.2);
}

/* ===== 代码块（含 Prism 的 token 配色，暗色主题靠这四个变量翻明暗） ===== */
#viewer-content pre,
#viewer-content pre[class*="language-"] {
    background: var(--viewer-code-bg);
    color: var(--viewer-code-color);
    border: 1px solid var(--viewer-code-border);
    border-radius: var(--viewer-code-radius);
    padding: 0.9rem 1rem;
    overflow-x: auto;
    line-height: 1.6;
}

#viewer-content pre code {
    background: none;
    color: inherit;
    border: none;
    padding: 0;
    font-family: var(--viewer-mono-font-family);
    font-size: 0.92rem;
}

#viewer-content .token.comment,
#viewer-content .token.prolog,
#viewer-content .token.doctype,
#viewer-content .token.cdata {
    color: var(--viewer-code-token-comment);
}

#viewer-content .token.keyword,
#viewer-content .token.selector,
#viewer-content .token.tag,
#viewer-content .token.operator,
#viewer-content .token.important,
#viewer-content .token.atrule {
    color: var(--viewer-code-token-keyword);
}

#viewer-content .token.string,
#viewer-content .token.char,
#viewer-content .token.attr-value,
#viewer-content .token.regex {
    color: var(--viewer-code-token-string);
}

#viewer-content .token.function,
#viewer-content .token.number,
#viewer-content .token.boolean,
#viewer-content .token.variable,
#viewer-content .token.attr-name,
#viewer-content .token.property {
    color: var(--viewer-code-token-other);
}

#viewer-content .token.punctuation {
    color: var(--viewer-code-color);
}

/* ===== 图片与视频 ===== */
#viewer-content p img,
#viewer-content p video {
    display: block;
    margin: 1em auto;
    max-width: 100%;
    border-radius: var(--viewer-radius);
    box-shadow: var(--viewer-shadow);
    transition: transform var(--viewer-motion-duration) ease, border-radius var(--viewer-motion-duration) ease;
}

#viewer-content p img:hover,
#viewer-content p video:hover {
    transform: scale(var(--viewer-media-hover-scale));
}

/* ===== 目录（Markdown 的 [TOC] 渲染成 .md-toc-content） ===== */
#viewer-content .md-toc-content a {
    color: var(--viewer-link-color);
}

#viewer-content > p.md-toc-content:hover {
    padding-left: 20px;
}

#viewer-content > blockquote {
    border-radius: 6px;
    font-style: italic;
}

#viewer-content > h1 {
    border-bottom: 2px solid #b58900;
    padding-bottom: 0.4rem;
}

#viewer-content pre {
    transition: box-shadow 0.3s ease;
}

#viewer-content pre:hover {
    box-shadow: 0 0 0 1px #b58900;
}
`;

// 参照社区里的 dracula 风主题：暗底紫粉强调，标题渐变与暗色代码块配色
export const draculaViewerTheme = `/*
 * AME 内置预览区主题：dracula
 * 参照社区里的 dracula 风主题：暗底紫粉强调，标题渐变与暗色代码块配色。
 * 想微调就改这个文件：配色与排版的取值全部集中在开头 :root 里那串 --viewer-* 变量上，
 * 下面的规则只读这些变量。（本文件由 AME 首次启动时落盘，样式为 AME 自行编写。）
 */
:root {
    --viewer-main-color: #bd93f9;
    --viewer-main-color-R: 189;
    --viewer-main-color-G: 147;
    --viewer-main-color-B: 249;
    --viewer-pane-bg: #282a36;
    --viewer-content-max-width: 54rem;
    --viewer-content-bg: transparent;
    --viewer-text-color: #f8f8f2;
    --viewer-heading-color: #f8f8f2;
    --viewer-muted-color: #6272a4;
    --viewer-link-color: #8be9fd;
    --viewer-font-family: 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --viewer-heading-font-family: 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --viewer-mono-font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
    --viewer-font-size: 1rem;
    --viewer-line-height: 1.9rem;
    --viewer-letter-spacing: 0;
    --viewer-side-padding: 0.3rem;
    --viewer-content-radius: 12px;
    --viewer-radius: 12px;
    --viewer-shadow: 0 10px 26px rgba(0, 0, 0, 0.45);
    --viewer-paragraph-margin: 3px;
    --viewer-paragraph-indent: 0;
    --viewer-text-align: left;
    --viewer-paragraph-hover-bg: rgba(139, 233, 253, 0.08);
    --viewer-selection-alpha: 0.4;
    --viewer-heading-weight: bold;
    --viewer-heading-letter-spacing: 0;
    --viewer-heading-transform: none;
    --viewer-heading-align: left;
    --viewer-heading-margin-top: 1.6rem;
    --viewer-heading-margin-bottom: 0.8rem;
    --viewer-quote-bg: rgba(189, 147, 249, 0.12);
    --viewer-quote-border: 4px solid #bd93f9;
    --viewer-quote-radius: 0 6px 6px 0;
    --viewer-quote-color: #e0d6ff;
    --viewer-hr-height: 1px;
    --viewer-hr-background: linear-gradient(90deg, #ff79c6, rgba(255, 121, 198, 0.05));
    --viewer-table-border: #44475a;
    --viewer-table-head-bg: #44475a;
    --viewer-table-stripe-bg: rgba(68, 71, 90, 0.4);
    --viewer-table-hover-bg: rgba(189, 147, 249, 0.18);
    --viewer-table-radius: 6px;
    --viewer-strong-color: #ffb86c;
    --viewer-em-color: #f1fa8c;
    --viewer-inline-code-color: #ffb86c;
    --viewer-inline-code-bg: rgba(255, 184, 108, 0.16);
    --viewer-inline-code-radius: 4px;
    --viewer-code-bg: #1e1f29;
    --viewer-code-color: #f8f8f2;
    --viewer-code-border: #44475a;
    --viewer-code-radius: 8px;
    --viewer-code-token-comment: #6272a4;
    --viewer-code-token-keyword: #ff79c6;
    --viewer-code-token-string: #f1fa8c;
    --viewer-code-token-other: #50fa7b;
    --viewer-motion-duration: 0.25s;
    --viewer-media-hover-scale: 1.01;
}

/* ===== 版面 ===== */
#viewer-content {
    max-width: var(--viewer-content-max-width);
    margin: 0 auto;
    background-color: var(--viewer-content-bg);
    color: var(--viewer-text-color);
    font-family: var(--viewer-font-family);
    font-size: var(--viewer-font-size);
    line-height: var(--viewer-line-height);
    letter-spacing: var(--viewer-letter-spacing);
    padding-left: var(--viewer-side-padding);
    padding-right: var(--viewer-side-padding);
    border-radius: var(--viewer-content-radius);
}

.md-block {
    overflow-x: scroll;
    padding-top: 5px;
    padding-bottom: 5px;
}

.md-block::-webkit-scrollbar,
.table-container::-webkit-scrollbar {
    display: none;
}

.table-container {
    overflow-x: scroll;
}

/* ===== 选区与滚动条：跟着主题走 ===== */
#viewer-content ::selection {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), var(--viewer-selection-alpha));
}

/* ===== 标题 ===== */
#viewer-content > h1,
#viewer-content > h2,
#viewer-content > h3,
#viewer-content > h4,
#viewer-content > h5,
#viewer-content > h6 {
    font-family: var(--viewer-heading-font-family);
    color: var(--viewer-heading-color);
    font-weight: var(--viewer-heading-weight);
    letter-spacing: var(--viewer-heading-letter-spacing);
    text-transform: var(--viewer-heading-transform);
    line-height: 1.4;
    margin-top: var(--viewer-heading-margin-top);
    margin-bottom: var(--viewer-heading-margin-bottom);
    text-align: var(--viewer-heading-align);
}

#viewer-content > h1 {
    font-size: 2.4rem;
}

#viewer-content > h2 {
    font-size: 1.8rem;
}

#viewer-content > h3 {
    font-size: 1.6rem;
}

#viewer-content > h4 {
    font-size: 1.4rem;
}

#viewer-content > h5 {
    font-size: 1.2rem;
}

#viewer-content > h6 {
    font-size: 1rem;
    color: var(--viewer-muted-color);
}

/* ===== 正文段落 ===== */
#viewer-content > p {
    margin: var(--viewer-paragraph-margin);
    padding: 0 0.3rem;
    text-align: var(--viewer-text-align);
    text-indent: var(--viewer-paragraph-indent);
    transition: background-color var(--viewer-motion-duration) ease, color var(--viewer-motion-duration) ease;
}

#viewer-content > p:not(:has(img)):hover {
    background-color: var(--viewer-paragraph-hover-bg);
}

/* ===== 列表 ===== */
#viewer-content > ul,
#viewer-content > ol {
    padding-left: 1.5rem;
}

#viewer-content ol li,
#viewer-content ul li {
    line-height: var(--viewer-line-height);
    padding-left: 0.3rem;
}

#viewer-content li::marker {
    color: var(--viewer-main-color);
    font-weight: bold;
}

#viewer-content li input[type="checkbox"] {
    accent-color: var(--viewer-main-color);
    margin-right: 0.4rem;
}

/* ===== 引用块与五种 markdown-alert ===== */
#viewer-content > blockquote {
    margin: 1rem 0;
    padding: 0.6rem 1rem;
    background-color: var(--viewer-quote-bg);
    border-left: var(--viewer-quote-border);
    border-radius: var(--viewer-quote-radius);
    color: var(--viewer-quote-color);
    transition: border-color var(--viewer-motion-duration) ease, background-color var(--viewer-motion-duration) ease;
}

#viewer-content > blockquote:hover {
    border-left-color: var(--viewer-main-color);
}

.markdown-alert {
    margin: 1rem 0;
    padding: 0.7rem 1rem;
    border-left: var(--viewer-quote-border);
    border-radius: var(--viewer-quote-radius);
}

.markdown-alert > :first-child {
    margin-top: 0;
}

.markdown-alert > :last-child {
    margin-bottom: 0;
}

.markdown-alert .markdown-alert-title {
    font-weight: bold;
    margin-bottom: 0.3rem;
}

#viewer-content .markdown-alert.markdown-alert-note {
    background-color: var(--markdown-alert-note-bg-color);
    border-left-color: var(--markdown-alert-note-color);
}

#viewer-content .markdown-alert.markdown-alert-note .markdown-alert-title {
    color: var(--markdown-alert-note-color);
}

#viewer-content .markdown-alert.markdown-alert-tip {
    background-color: var(--markdown-alert-tip-bg-color);
    border-left-color: var(--markdown-alert-tip-color);
}

#viewer-content .markdown-alert.markdown-alert-tip .markdown-alert-title {
    color: var(--markdown-alert-tip-color);
}

#viewer-content .markdown-alert.markdown-alert-important {
    background-color: var(--markdown-alert-important-bg-color);
    border-left-color: var(--markdown-alert-important-color);
}

#viewer-content .markdown-alert.markdown-alert-important .markdown-alert-title {
    color: var(--markdown-alert-important-color);
}

#viewer-content .markdown-alert.markdown-alert-warning {
    background-color: var(--markdown-alert-warning-bg-color);
    border-left-color: var(--markdown-alert-warning-color);
}

#viewer-content .markdown-alert.markdown-alert-warning .markdown-alert-title {
    color: var(--markdown-alert-warning-color);
}

#viewer-content .markdown-alert.markdown-alert-caution {
    background-color: var(--markdown-alert-caution-bg-color);
    border-left-color: var(--markdown-alert-caution-color);
}

#viewer-content .markdown-alert.markdown-alert-caution .markdown-alert-title {
    color: var(--markdown-alert-caution-color);
}

/* ===== 分隔线 ===== */
#viewer-content > hr {
    border: none;
    height: var(--viewer-hr-height);
    margin: 1.6rem 0;
    background: var(--viewer-hr-background);
}

/* ===== 表格 ===== */
#viewer-content > .table-container table,
#viewer-content > table,
#viewer-content .md-table-fig .md-table {
    width: 100%;
    border-collapse: collapse;
    border: 1px solid var(--viewer-table-border);
    overflow: hidden;
    border-radius: var(--viewer-table-radius);
}

#viewer-content .table-container table thead tr th,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content table th {
    background-color: var(--viewer-table-head-bg);
    color: var(--viewer-heading-color);
    font-weight: bold;
}

#viewer-content .table-container table tbody tr:nth-child(even) td,
#viewer-content .md-table-fig .md-table tbody tr:nth-child(even) td,
#viewer-content table tbody tr:nth-child(even) td {
    background-color: var(--viewer-table-stripe-bg);
}

#viewer-content .table-container table tbody tr td:hover,
#viewer-content .md-table-fig .md-table tbody tr td:hover,
#viewer-content table tbody tr td:hover {
    background-color: var(--viewer-table-hover-bg);
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content .table-container table thead tr th,
#viewer-content .table-container table tbody tr td,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content .md-table-fig .md-table tbody tr td,
#viewer-content table th,
#viewer-content table td {
    border: 1px solid var(--viewer-table-border);
    padding: 0.5rem 0.75rem;
}

/* ===== 行内标记 ===== */
#viewer-content strong {
    color: var(--viewer-strong-color);
    font-weight: bold;
}

#viewer-content em {
    color: var(--viewer-em-color);
    font-style: italic;
}

#viewer-content u {
    text-decoration-color: var(--viewer-main-color);
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
}

#viewer-content p s {
    color: var(--viewer-muted-color);
}

#viewer-content mark {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.28);
    color: inherit;
    padding: 0 2px;
    border-radius: 3px;
}

#viewer-content a {
    color: var(--viewer-link-color);
    text-decoration: none;
    border-bottom: 1px solid transparent;
    transition: border-color var(--viewer-motion-duration) ease, color var(--viewer-motion-duration) ease;
}

#viewer-content a:hover {
    border-bottom-color: var(--viewer-link-color);
}

#viewer-content a img {
    border: none;
}

/* ===== 行内代码 ===== */
#viewer-content code {
    color: var(--viewer-inline-code-color);
    background-color: var(--viewer-inline-code-bg);
    border-radius: var(--viewer-inline-code-radius);
    padding: 0.1em 0.35em;
    font-family: var(--viewer-mono-font-family);
    font-size: 0.92em;
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content code:hover {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.2);
}

/* ===== 代码块（含 Prism 的 token 配色，暗色主题靠这四个变量翻明暗） ===== */
#viewer-content pre,
#viewer-content pre[class*="language-"] {
    background: var(--viewer-code-bg);
    color: var(--viewer-code-color);
    border: 1px solid var(--viewer-code-border);
    border-radius: var(--viewer-code-radius);
    padding: 0.9rem 1rem;
    overflow-x: auto;
    line-height: 1.6;
}

#viewer-content pre code {
    background: none;
    color: inherit;
    border: none;
    padding: 0;
    font-family: var(--viewer-mono-font-family);
    font-size: 0.92rem;
}

#viewer-content .token.comment,
#viewer-content .token.prolog,
#viewer-content .token.doctype,
#viewer-content .token.cdata {
    color: var(--viewer-code-token-comment);
}

#viewer-content .token.keyword,
#viewer-content .token.selector,
#viewer-content .token.tag,
#viewer-content .token.operator,
#viewer-content .token.important,
#viewer-content .token.atrule {
    color: var(--viewer-code-token-keyword);
}

#viewer-content .token.string,
#viewer-content .token.char,
#viewer-content .token.attr-value,
#viewer-content .token.regex {
    color: var(--viewer-code-token-string);
}

#viewer-content .token.function,
#viewer-content .token.number,
#viewer-content .token.boolean,
#viewer-content .token.variable,
#viewer-content .token.attr-name,
#viewer-content .token.property {
    color: var(--viewer-code-token-other);
}

#viewer-content .token.punctuation {
    color: var(--viewer-code-color);
}

/* ===== 图片与视频 ===== */
#viewer-content p img,
#viewer-content p video {
    display: block;
    margin: 1em auto;
    max-width: 100%;
    border-radius: var(--viewer-radius);
    box-shadow: var(--viewer-shadow);
    transition: transform var(--viewer-motion-duration) ease, border-radius var(--viewer-motion-duration) ease;
}

#viewer-content p img:hover,
#viewer-content p video:hover {
    transform: scale(var(--viewer-media-hover-scale));
}

/* ===== 目录（Markdown 的 [TOC] 渲染成 .md-toc-content） ===== */
#viewer-content .md-toc-content a {
    color: var(--viewer-link-color);
}

#viewer-content > p.md-toc-content:hover {
    padding-left: 20px;
}

#viewer-content > h1,
#viewer-content > h2,
#viewer-content > h3 {
    background: linear-gradient(90deg, #bd93f9, #ff79c6, #8be9fd);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    -webkit-text-fill-color: transparent;
    transition: filter 0.35s ease;
}

#viewer-content > h1:hover,
#viewer-content > h2:hover,
#viewer-content > h3:hover {
    filter: brightness(1.2);
}

#viewer-content > blockquote {
    border-radius: 0 10px 10px 0;
}
`;

// 参照社区里的 one dark 风主题：深灰底配蓝青强调，代码块沿用 one dark 的 token 配色
export const oneDarkViewerTheme = `/*
 * AME 内置预览区主题：one-dark
 * 参照社区里的 one dark 风主题：深灰底配蓝青强调，代码块沿用 one dark 的 token 配色。
 * 想微调就改这个文件：配色与排版的取值全部集中在开头 :root 里那串 --viewer-* 变量上，
 * 下面的规则只读这些变量。（本文件由 AME 首次启动时落盘，样式为 AME 自行编写。）
 */
:root {
    --viewer-main-color: #61afef;
    --viewer-main-color-R: 97;
    --viewer-main-color-G: 175;
    --viewer-main-color-B: 239;
    --viewer-pane-bg: #282c34;
    --viewer-content-max-width: 54rem;
    --viewer-content-bg: transparent;
    --viewer-text-color: #abb2bf;
    --viewer-heading-color: #e6afaf;
    --viewer-muted-color: #5c6370;
    --viewer-link-color: #61afef;
    --viewer-font-family: 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --viewer-heading-font-family: 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --viewer-mono-font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
    --viewer-font-size: 1rem;
    --viewer-line-height: 1.9rem;
    --viewer-letter-spacing: 0;
    --viewer-side-padding: 0.3rem;
    --viewer-content-radius: 0;
    --viewer-radius: 10px;
    --viewer-shadow: 0 8px 22px rgba(0, 0, 0, 0.4);
    --viewer-paragraph-margin: 3px;
    --viewer-paragraph-indent: 0;
    --viewer-text-align: left;
    --viewer-paragraph-hover-bg: rgba(97, 175, 239, 0.08);
    --viewer-selection-alpha: 0.35;
    --viewer-heading-weight: bold;
    --viewer-heading-letter-spacing: 0;
    --viewer-heading-transform: none;
    --viewer-heading-align: left;
    --viewer-heading-margin-top: 1.6rem;
    --viewer-heading-margin-bottom: 0.8rem;
    --viewer-quote-bg: rgba(127, 132, 142, 0.14);
    --viewer-quote-border: 4px solid #61afef;
    --viewer-quote-radius: 0 6px 6px 0;
    --viewer-quote-color: #b8c0cc;
    --viewer-hr-height: 1px;
    --viewer-hr-background: linear-gradient(90deg, #5c6370, rgba(92, 99, 112, 0.05));
    --viewer-table-border: #3b4048;
    --viewer-table-head-bg: #2f343d;
    --viewer-table-stripe-bg: rgba(59, 64, 72, 0.5);
    --viewer-table-hover-bg: rgba(97, 175, 239, 0.14);
    --viewer-table-radius: 6px;
    --viewer-strong-color: #e5c07b;
    --viewer-em-color: #98c379;
    --viewer-inline-code-color: #e5c07b;
    --viewer-inline-code-bg: rgba(229, 192, 123, 0.14);
    --viewer-inline-code-radius: 4px;
    --viewer-code-bg: #21252b;
    --viewer-code-color: #abb2bf;
    --viewer-code-border: #3b4048;
    --viewer-code-radius: 8px;
    --viewer-code-token-comment: #7f848e;
    --viewer-code-token-keyword: #c678dd;
    --viewer-code-token-string: #98c379;
    --viewer-code-token-other: #d19a66;
    --viewer-motion-duration: 0.25s;
    --viewer-media-hover-scale: 1.01;
}

/* ===== 版面 ===== */
#viewer-content {
    max-width: var(--viewer-content-max-width);
    margin: 0 auto;
    background-color: var(--viewer-content-bg);
    color: var(--viewer-text-color);
    font-family: var(--viewer-font-family);
    font-size: var(--viewer-font-size);
    line-height: var(--viewer-line-height);
    letter-spacing: var(--viewer-letter-spacing);
    padding-left: var(--viewer-side-padding);
    padding-right: var(--viewer-side-padding);
    border-radius: var(--viewer-content-radius);
}

.md-block {
    overflow-x: scroll;
    padding-top: 5px;
    padding-bottom: 5px;
}

.md-block::-webkit-scrollbar,
.table-container::-webkit-scrollbar {
    display: none;
}

.table-container {
    overflow-x: scroll;
}

/* ===== 选区与滚动条：跟着主题走 ===== */
#viewer-content ::selection {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), var(--viewer-selection-alpha));
}

/* ===== 标题 ===== */
#viewer-content > h1,
#viewer-content > h2,
#viewer-content > h3,
#viewer-content > h4,
#viewer-content > h5,
#viewer-content > h6 {
    font-family: var(--viewer-heading-font-family);
    color: var(--viewer-heading-color);
    font-weight: var(--viewer-heading-weight);
    letter-spacing: var(--viewer-heading-letter-spacing);
    text-transform: var(--viewer-heading-transform);
    line-height: 1.4;
    margin-top: var(--viewer-heading-margin-top);
    margin-bottom: var(--viewer-heading-margin-bottom);
    text-align: var(--viewer-heading-align);
}

#viewer-content > h1 {
    font-size: 2.4rem;
}

#viewer-content > h2 {
    font-size: 1.8rem;
}

#viewer-content > h3 {
    font-size: 1.6rem;
}

#viewer-content > h4 {
    font-size: 1.4rem;
}

#viewer-content > h5 {
    font-size: 1.2rem;
}

#viewer-content > h6 {
    font-size: 1rem;
    color: var(--viewer-muted-color);
}

/* ===== 正文段落 ===== */
#viewer-content > p {
    margin: var(--viewer-paragraph-margin);
    padding: 0 0.3rem;
    text-align: var(--viewer-text-align);
    text-indent: var(--viewer-paragraph-indent);
    transition: background-color var(--viewer-motion-duration) ease, color var(--viewer-motion-duration) ease;
}

#viewer-content > p:not(:has(img)):hover {
    background-color: var(--viewer-paragraph-hover-bg);
}

/* ===== 列表 ===== */
#viewer-content > ul,
#viewer-content > ol {
    padding-left: 1.5rem;
}

#viewer-content ol li,
#viewer-content ul li {
    line-height: var(--viewer-line-height);
    padding-left: 0.3rem;
}

#viewer-content li::marker {
    color: var(--viewer-main-color);
    font-weight: bold;
}

#viewer-content li input[type="checkbox"] {
    accent-color: var(--viewer-main-color);
    margin-right: 0.4rem;
}

/* ===== 引用块与五种 markdown-alert ===== */
#viewer-content > blockquote {
    margin: 1rem 0;
    padding: 0.6rem 1rem;
    background-color: var(--viewer-quote-bg);
    border-left: var(--viewer-quote-border);
    border-radius: var(--viewer-quote-radius);
    color: var(--viewer-quote-color);
    transition: border-color var(--viewer-motion-duration) ease, background-color var(--viewer-motion-duration) ease;
}

#viewer-content > blockquote:hover {
    border-left-color: var(--viewer-main-color);
}

.markdown-alert {
    margin: 1rem 0;
    padding: 0.7rem 1rem;
    border-left: var(--viewer-quote-border);
    border-radius: var(--viewer-quote-radius);
}

.markdown-alert > :first-child {
    margin-top: 0;
}

.markdown-alert > :last-child {
    margin-bottom: 0;
}

.markdown-alert .markdown-alert-title {
    font-weight: bold;
    margin-bottom: 0.3rem;
}

#viewer-content .markdown-alert.markdown-alert-note {
    background-color: var(--markdown-alert-note-bg-color);
    border-left-color: var(--markdown-alert-note-color);
}

#viewer-content .markdown-alert.markdown-alert-note .markdown-alert-title {
    color: var(--markdown-alert-note-color);
}

#viewer-content .markdown-alert.markdown-alert-tip {
    background-color: var(--markdown-alert-tip-bg-color);
    border-left-color: var(--markdown-alert-tip-color);
}

#viewer-content .markdown-alert.markdown-alert-tip .markdown-alert-title {
    color: var(--markdown-alert-tip-color);
}

#viewer-content .markdown-alert.markdown-alert-important {
    background-color: var(--markdown-alert-important-bg-color);
    border-left-color: var(--markdown-alert-important-color);
}

#viewer-content .markdown-alert.markdown-alert-important .markdown-alert-title {
    color: var(--markdown-alert-important-color);
}

#viewer-content .markdown-alert.markdown-alert-warning {
    background-color: var(--markdown-alert-warning-bg-color);
    border-left-color: var(--markdown-alert-warning-color);
}

#viewer-content .markdown-alert.markdown-alert-warning .markdown-alert-title {
    color: var(--markdown-alert-warning-color);
}

#viewer-content .markdown-alert.markdown-alert-caution {
    background-color: var(--markdown-alert-caution-bg-color);
    border-left-color: var(--markdown-alert-caution-color);
}

#viewer-content .markdown-alert.markdown-alert-caution .markdown-alert-title {
    color: var(--markdown-alert-caution-color);
}

/* ===== 分隔线 ===== */
#viewer-content > hr {
    border: none;
    height: var(--viewer-hr-height);
    margin: 1.6rem 0;
    background: var(--viewer-hr-background);
}

/* ===== 表格 ===== */
#viewer-content > .table-container table,
#viewer-content > table,
#viewer-content .md-table-fig .md-table {
    width: 100%;
    border-collapse: collapse;
    border: 1px solid var(--viewer-table-border);
    overflow: hidden;
    border-radius: var(--viewer-table-radius);
}

#viewer-content .table-container table thead tr th,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content table th {
    background-color: var(--viewer-table-head-bg);
    color: var(--viewer-heading-color);
    font-weight: bold;
}

#viewer-content .table-container table tbody tr:nth-child(even) td,
#viewer-content .md-table-fig .md-table tbody tr:nth-child(even) td,
#viewer-content table tbody tr:nth-child(even) td {
    background-color: var(--viewer-table-stripe-bg);
}

#viewer-content .table-container table tbody tr td:hover,
#viewer-content .md-table-fig .md-table tbody tr td:hover,
#viewer-content table tbody tr td:hover {
    background-color: var(--viewer-table-hover-bg);
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content .table-container table thead tr th,
#viewer-content .table-container table tbody tr td,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content .md-table-fig .md-table tbody tr td,
#viewer-content table th,
#viewer-content table td {
    border: 1px solid var(--viewer-table-border);
    padding: 0.5rem 0.75rem;
}

/* ===== 行内标记 ===== */
#viewer-content strong {
    color: var(--viewer-strong-color);
    font-weight: bold;
}

#viewer-content em {
    color: var(--viewer-em-color);
    font-style: italic;
}

#viewer-content u {
    text-decoration-color: var(--viewer-main-color);
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
}

#viewer-content p s {
    color: var(--viewer-muted-color);
}

#viewer-content mark {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.28);
    color: inherit;
    padding: 0 2px;
    border-radius: 3px;
}

#viewer-content a {
    color: var(--viewer-link-color);
    text-decoration: none;
    border-bottom: 1px solid transparent;
    transition: border-color var(--viewer-motion-duration) ease, color var(--viewer-motion-duration) ease;
}

#viewer-content a:hover {
    border-bottom-color: var(--viewer-link-color);
}

#viewer-content a img {
    border: none;
}

/* ===== 行内代码 ===== */
#viewer-content code {
    color: var(--viewer-inline-code-color);
    background-color: var(--viewer-inline-code-bg);
    border-radius: var(--viewer-inline-code-radius);
    padding: 0.1em 0.35em;
    font-family: var(--viewer-mono-font-family);
    font-size: 0.92em;
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content code:hover {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.2);
}

/* ===== 代码块（含 Prism 的 token 配色，暗色主题靠这四个变量翻明暗） ===== */
#viewer-content pre,
#viewer-content pre[class*="language-"] {
    background: var(--viewer-code-bg);
    color: var(--viewer-code-color);
    border: 1px solid var(--viewer-code-border);
    border-radius: var(--viewer-code-radius);
    padding: 0.9rem 1rem;
    overflow-x: auto;
    line-height: 1.6;
}

#viewer-content pre code {
    background: none;
    color: inherit;
    border: none;
    padding: 0;
    font-family: var(--viewer-mono-font-family);
    font-size: 0.92rem;
}

#viewer-content .token.comment,
#viewer-content .token.prolog,
#viewer-content .token.doctype,
#viewer-content .token.cdata {
    color: var(--viewer-code-token-comment);
}

#viewer-content .token.keyword,
#viewer-content .token.selector,
#viewer-content .token.tag,
#viewer-content .token.operator,
#viewer-content .token.important,
#viewer-content .token.atrule {
    color: var(--viewer-code-token-keyword);
}

#viewer-content .token.string,
#viewer-content .token.char,
#viewer-content .token.attr-value,
#viewer-content .token.regex {
    color: var(--viewer-code-token-string);
}

#viewer-content .token.function,
#viewer-content .token.number,
#viewer-content .token.boolean,
#viewer-content .token.variable,
#viewer-content .token.attr-name,
#viewer-content .token.property {
    color: var(--viewer-code-token-other);
}

#viewer-content .token.punctuation {
    color: var(--viewer-code-color);
}

/* ===== 图片与视频 ===== */
#viewer-content p img,
#viewer-content p video {
    display: block;
    margin: 1em auto;
    max-width: 100%;
    border-radius: var(--viewer-radius);
    box-shadow: var(--viewer-shadow);
    transition: transform var(--viewer-motion-duration) ease, border-radius var(--viewer-motion-duration) ease;
}

#viewer-content p img:hover,
#viewer-content p video:hover {
    transform: scale(var(--viewer-media-hover-scale));
}

/* ===== 目录（Markdown 的 [TOC] 渲染成 .md-toc-content） ===== */
#viewer-content .md-toc-content a {
    color: var(--viewer-link-color);
}

#viewer-content > p.md-toc-content:hover {
    padding-left: 20px;
}

#viewer-content > h2 {
    padding-left: 0.6rem;
    border-left: 4px solid #e06c75;
    transition: border-color 0.25s ease, transform 0.25s ease;
    transform-origin: left;
}

#viewer-content > h2:hover {
    border-left-color: #61afef;
    transform: translateX(4px);
}

#viewer-content > h1 {
    color: #61afef;
    border-bottom: 1px dashed #3b4048;
    padding-bottom: 0.4rem;
}
`;

// 参照社区里的 nord 风主题：北极色板的冷色暗底，霜蓝强调，代码块沿用 nord 的 token 配色
export const nordViewerTheme = `/*
 * AME 内置预览区主题：nord
 * 参照社区里的 nord 风主题：北极色板的冷色暗底，霜蓝强调，代码块沿用 nord 的 token 配色。
 * 想微调就改这个文件：配色与排版的取值全部集中在开头 :root 里那串 --viewer-* 变量上，
 * 下面的规则只读这些变量。（本文件由 AME 首次启动时落盘，样式为 AME 自行编写。）
 */
:root {
    --viewer-main-color: #88c0d0;
    --viewer-main-color-R: 136;
    --viewer-main-color-G: 192;
    --viewer-main-color-B: 208;
    --viewer-pane-bg: #2e3440;
    --viewer-content-max-width: 52rem;
    --viewer-content-bg: transparent;
    --viewer-text-color: #d8dee9;
    --viewer-heading-color: #eceff4;
    --viewer-muted-color: #616e88;
    --viewer-link-color: #88c0d0;
    --viewer-font-family: 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --viewer-heading-font-family: 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --viewer-mono-font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
    --viewer-font-size: 1rem;
    --viewer-line-height: 1.9rem;
    --viewer-letter-spacing: 0;
    --viewer-side-padding: 0.3rem;
    --viewer-content-radius: 0;
    --viewer-radius: 10px;
    --viewer-shadow: 0 8px 22px rgba(0, 0, 0, 0.35);
    --viewer-paragraph-margin: 3px;
    --viewer-paragraph-indent: 0;
    --viewer-text-align: left;
    --viewer-paragraph-hover-bg: rgba(136, 192, 208, 0.08);
    --viewer-selection-alpha: 0.35;
    --viewer-heading-weight: bold;
    --viewer-heading-letter-spacing: 0;
    --viewer-heading-transform: none;
    --viewer-heading-align: left;
    --viewer-heading-margin-top: 1.6rem;
    --viewer-heading-margin-bottom: 0.8rem;
    --viewer-quote-bg: rgba(94, 129, 172, 0.14);
    --viewer-quote-border: 4px solid #81a1c1;
    --viewer-quote-radius: 0 6px 6px 0;
    --viewer-quote-color: #c8d2e0;
    --viewer-hr-height: 1px;
    --viewer-hr-background: linear-gradient(90deg, #4c566a, rgba(76, 86, 106, 0.05));
    --viewer-table-border: #434c5e;
    --viewer-table-head-bg: #3b4252;
    --viewer-table-stripe-bg: rgba(67, 76, 94, 0.5);
    --viewer-table-hover-bg: rgba(136, 192, 208, 0.14);
    --viewer-table-radius: 6px;
    --viewer-strong-color: #81a1c1;
    --viewer-em-color: #a3be8c;
    --viewer-inline-code-color: #a3be8c;
    --viewer-inline-code-bg: rgba(163, 190, 140, 0.16);
    --viewer-inline-code-radius: 4px;
    --viewer-code-bg: #3b4252;
    --viewer-code-color: #d8dee9;
    --viewer-code-border: #434c5e;
    --viewer-code-radius: 8px;
    --viewer-code-token-comment: #616e88;
    --viewer-code-token-keyword: #81a1c1;
    --viewer-code-token-string: #a3be8c;
    --viewer-code-token-other: #ebcb8b;
    --viewer-motion-duration: 0.25s;
    --viewer-media-hover-scale: 1.01;
}

/* ===== 版面 ===== */
#viewer-content {
    max-width: var(--viewer-content-max-width);
    margin: 0 auto;
    background-color: var(--viewer-content-bg);
    color: var(--viewer-text-color);
    font-family: var(--viewer-font-family);
    font-size: var(--viewer-font-size);
    line-height: var(--viewer-line-height);
    letter-spacing: var(--viewer-letter-spacing);
    padding-left: var(--viewer-side-padding);
    padding-right: var(--viewer-side-padding);
    border-radius: var(--viewer-content-radius);
}

.md-block {
    overflow-x: scroll;
    padding-top: 5px;
    padding-bottom: 5px;
}

.md-block::-webkit-scrollbar,
.table-container::-webkit-scrollbar {
    display: none;
}

.table-container {
    overflow-x: scroll;
}

/* ===== 选区与滚动条：跟着主题走 ===== */
#viewer-content ::selection {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), var(--viewer-selection-alpha));
}

/* ===== 标题 ===== */
#viewer-content > h1,
#viewer-content > h2,
#viewer-content > h3,
#viewer-content > h4,
#viewer-content > h5,
#viewer-content > h6 {
    font-family: var(--viewer-heading-font-family);
    color: var(--viewer-heading-color);
    font-weight: var(--viewer-heading-weight);
    letter-spacing: var(--viewer-heading-letter-spacing);
    text-transform: var(--viewer-heading-transform);
    line-height: 1.4;
    margin-top: var(--viewer-heading-margin-top);
    margin-bottom: var(--viewer-heading-margin-bottom);
    text-align: var(--viewer-heading-align);
}

#viewer-content > h1 {
    font-size: 2.4rem;
}

#viewer-content > h2 {
    font-size: 1.8rem;
}

#viewer-content > h3 {
    font-size: 1.6rem;
}

#viewer-content > h4 {
    font-size: 1.4rem;
}

#viewer-content > h5 {
    font-size: 1.2rem;
}

#viewer-content > h6 {
    font-size: 1rem;
    color: var(--viewer-muted-color);
}

/* ===== 正文段落 ===== */
#viewer-content > p {
    margin: var(--viewer-paragraph-margin);
    padding: 0 0.3rem;
    text-align: var(--viewer-text-align);
    text-indent: var(--viewer-paragraph-indent);
    transition: background-color var(--viewer-motion-duration) ease, color var(--viewer-motion-duration) ease;
}

#viewer-content > p:not(:has(img)):hover {
    background-color: var(--viewer-paragraph-hover-bg);
}

/* ===== 列表 ===== */
#viewer-content > ul,
#viewer-content > ol {
    padding-left: 1.5rem;
}

#viewer-content ol li,
#viewer-content ul li {
    line-height: var(--viewer-line-height);
    padding-left: 0.3rem;
}

#viewer-content li::marker {
    color: var(--viewer-main-color);
    font-weight: bold;
}

#viewer-content li input[type="checkbox"] {
    accent-color: var(--viewer-main-color);
    margin-right: 0.4rem;
}

/* ===== 引用块与五种 markdown-alert ===== */
#viewer-content > blockquote {
    margin: 1rem 0;
    padding: 0.6rem 1rem;
    background-color: var(--viewer-quote-bg);
    border-left: var(--viewer-quote-border);
    border-radius: var(--viewer-quote-radius);
    color: var(--viewer-quote-color);
    transition: border-color var(--viewer-motion-duration) ease, background-color var(--viewer-motion-duration) ease;
}

#viewer-content > blockquote:hover {
    border-left-color: var(--viewer-main-color);
}

.markdown-alert {
    margin: 1rem 0;
    padding: 0.7rem 1rem;
    border-left: var(--viewer-quote-border);
    border-radius: var(--viewer-quote-radius);
}

.markdown-alert > :first-child {
    margin-top: 0;
}

.markdown-alert > :last-child {
    margin-bottom: 0;
}

.markdown-alert .markdown-alert-title {
    font-weight: bold;
    margin-bottom: 0.3rem;
}

#viewer-content .markdown-alert.markdown-alert-note {
    background-color: var(--markdown-alert-note-bg-color);
    border-left-color: var(--markdown-alert-note-color);
}

#viewer-content .markdown-alert.markdown-alert-note .markdown-alert-title {
    color: var(--markdown-alert-note-color);
}

#viewer-content .markdown-alert.markdown-alert-tip {
    background-color: var(--markdown-alert-tip-bg-color);
    border-left-color: var(--markdown-alert-tip-color);
}

#viewer-content .markdown-alert.markdown-alert-tip .markdown-alert-title {
    color: var(--markdown-alert-tip-color);
}

#viewer-content .markdown-alert.markdown-alert-important {
    background-color: var(--markdown-alert-important-bg-color);
    border-left-color: var(--markdown-alert-important-color);
}

#viewer-content .markdown-alert.markdown-alert-important .markdown-alert-title {
    color: var(--markdown-alert-important-color);
}

#viewer-content .markdown-alert.markdown-alert-warning {
    background-color: var(--markdown-alert-warning-bg-color);
    border-left-color: var(--markdown-alert-warning-color);
}

#viewer-content .markdown-alert.markdown-alert-warning .markdown-alert-title {
    color: var(--markdown-alert-warning-color);
}

#viewer-content .markdown-alert.markdown-alert-caution {
    background-color: var(--markdown-alert-caution-bg-color);
    border-left-color: var(--markdown-alert-caution-color);
}

#viewer-content .markdown-alert.markdown-alert-caution .markdown-alert-title {
    color: var(--markdown-alert-caution-color);
}

/* ===== 分隔线 ===== */
#viewer-content > hr {
    border: none;
    height: var(--viewer-hr-height);
    margin: 1.6rem 0;
    background: var(--viewer-hr-background);
}

/* ===== 表格 ===== */
#viewer-content > .table-container table,
#viewer-content > table,
#viewer-content .md-table-fig .md-table {
    width: 100%;
    border-collapse: collapse;
    border: 1px solid var(--viewer-table-border);
    overflow: hidden;
    border-radius: var(--viewer-table-radius);
}

#viewer-content .table-container table thead tr th,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content table th {
    background-color: var(--viewer-table-head-bg);
    color: var(--viewer-heading-color);
    font-weight: bold;
}

#viewer-content .table-container table tbody tr:nth-child(even) td,
#viewer-content .md-table-fig .md-table tbody tr:nth-child(even) td,
#viewer-content table tbody tr:nth-child(even) td {
    background-color: var(--viewer-table-stripe-bg);
}

#viewer-content .table-container table tbody tr td:hover,
#viewer-content .md-table-fig .md-table tbody tr td:hover,
#viewer-content table tbody tr td:hover {
    background-color: var(--viewer-table-hover-bg);
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content .table-container table thead tr th,
#viewer-content .table-container table tbody tr td,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content .md-table-fig .md-table tbody tr td,
#viewer-content table th,
#viewer-content table td {
    border: 1px solid var(--viewer-table-border);
    padding: 0.5rem 0.75rem;
}

/* ===== 行内标记 ===== */
#viewer-content strong {
    color: var(--viewer-strong-color);
    font-weight: bold;
}

#viewer-content em {
    color: var(--viewer-em-color);
    font-style: italic;
}

#viewer-content u {
    text-decoration-color: var(--viewer-main-color);
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
}

#viewer-content p s {
    color: var(--viewer-muted-color);
}

#viewer-content mark {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.28);
    color: inherit;
    padding: 0 2px;
    border-radius: 3px;
}

#viewer-content a {
    color: var(--viewer-link-color);
    text-decoration: none;
    border-bottom: 1px solid transparent;
    transition: border-color var(--viewer-motion-duration) ease, color var(--viewer-motion-duration) ease;
}

#viewer-content a:hover {
    border-bottom-color: var(--viewer-link-color);
}

#viewer-content a img {
    border: none;
}

/* ===== 行内代码 ===== */
#viewer-content code {
    color: var(--viewer-inline-code-color);
    background-color: var(--viewer-inline-code-bg);
    border-radius: var(--viewer-inline-code-radius);
    padding: 0.1em 0.35em;
    font-family: var(--viewer-mono-font-family);
    font-size: 0.92em;
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content code:hover {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.2);
}

/* ===== 代码块（含 Prism 的 token 配色，暗色主题靠这四个变量翻明暗） ===== */
#viewer-content pre,
#viewer-content pre[class*="language-"] {
    background: var(--viewer-code-bg);
    color: var(--viewer-code-color);
    border: 1px solid var(--viewer-code-border);
    border-radius: var(--viewer-code-radius);
    padding: 0.9rem 1rem;
    overflow-x: auto;
    line-height: 1.6;
}

#viewer-content pre code {
    background: none;
    color: inherit;
    border: none;
    padding: 0;
    font-family: var(--viewer-mono-font-family);
    font-size: 0.92rem;
}

#viewer-content .token.comment,
#viewer-content .token.prolog,
#viewer-content .token.doctype,
#viewer-content .token.cdata {
    color: var(--viewer-code-token-comment);
}

#viewer-content .token.keyword,
#viewer-content .token.selector,
#viewer-content .token.tag,
#viewer-content .token.operator,
#viewer-content .token.important,
#viewer-content .token.atrule {
    color: var(--viewer-code-token-keyword);
}

#viewer-content .token.string,
#viewer-content .token.char,
#viewer-content .token.attr-value,
#viewer-content .token.regex {
    color: var(--viewer-code-token-string);
}

#viewer-content .token.function,
#viewer-content .token.number,
#viewer-content .token.boolean,
#viewer-content .token.variable,
#viewer-content .token.attr-name,
#viewer-content .token.property {
    color: var(--viewer-code-token-other);
}

#viewer-content .token.punctuation {
    color: var(--viewer-code-color);
}

/* ===== 图片与视频 ===== */
#viewer-content p img,
#viewer-content p video {
    display: block;
    margin: 1em auto;
    max-width: 100%;
    border-radius: var(--viewer-radius);
    box-shadow: var(--viewer-shadow);
    transition: transform var(--viewer-motion-duration) ease, border-radius var(--viewer-motion-duration) ease;
}

#viewer-content p img:hover,
#viewer-content p video:hover {
    transform: scale(var(--viewer-media-hover-scale));
}

/* ===== 目录（Markdown 的 [TOC] 渲染成 .md-toc-content） ===== */
#viewer-content .md-toc-content a {
    color: var(--viewer-link-color);
}

#viewer-content > p.md-toc-content:hover {
    padding-left: 20px;
}

#viewer-content > h1,
#viewer-content > h2,
#viewer-content > h3 {
    position: relative;
}

#viewer-content > h1:before,
#viewer-content > h2:before,
#viewer-content > h3:before {
    content: "";
    position: absolute;
    left: -18px;
    top: 0.35em;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #88c0d0;
    transform: scale(0);
    transition: transform 0.3s ease;
}

#viewer-content > h1:hover:before,
#viewer-content > h2:hover:before,
#viewer-content > h3:hover:before {
    transform: scale(1);
}
`;

// 参照 LaTeX 论文的排印：正文衬线、标题居中带层级编号、段落首行缩进、间距按版式来
export const latexViewerTheme = `/*
 * AME 内置预览区主题：latex
 * 参照 LaTeX 论文的排印：正文衬线、标题居中带层级编号、段落首行缩进、间距按版式来。
 * 想微调就改这个文件：配色与排版的取值全部集中在开头 :root 里那串 --viewer-* 变量上，
 * 下面的规则只读这些变量。（本文件由 AME 首次启动时落盘，样式为 AME 自行编写。）
 */
:root {
    --viewer-main-color: #1a1a1a;
    --viewer-main-color-R: 26;
    --viewer-main-color-G: 26;
    --viewer-main-color-B: 26;
    --viewer-pane-bg: #ffffff;
    --viewer-content-max-width: 48rem;
    --viewer-content-bg: transparent;
    --viewer-text-color: #1a1a1a;
    --viewer-heading-color: #1a1a1a;
    --viewer-muted-color: #666666;
    --viewer-link-color: #1a1a1a;
    --viewer-font-family: 'Latin Modern Roman', 'Computer Modern Serif', 'Source Han Serif SC', 'Noto Serif SC', 'Songti SC', 'SimSun', serif;
    --viewer-heading-font-family: 'Latin Modern Roman', 'Computer Modern Serif', 'Source Han Serif SC', 'Noto Serif SC', 'Songti SC', 'SimSun', serif;
    --viewer-mono-font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
    --viewer-font-size: 1.05rem;
    --viewer-line-height: 1.95;
    --viewer-letter-spacing: 0;
    --viewer-side-padding: 0.3rem;
    --viewer-content-radius: 0;
    --viewer-radius: 0;
    --viewer-shadow: none;
    --viewer-paragraph-margin: 0.35rem 0;
    --viewer-paragraph-indent: 2em;
    --viewer-text-align: justify;
    --viewer-paragraph-hover-bg: transparent;
    --viewer-selection-alpha: 0.25;
    --viewer-heading-weight: bold;
    --viewer-heading-letter-spacing: 0.02em;
    --viewer-heading-transform: none;
    --viewer-heading-align: center;
    --viewer-heading-margin-top: 1.6rem;
    --viewer-heading-margin-bottom: 0.8rem;
    --viewer-quote-bg: transparent;
    --viewer-quote-border: none;
    --viewer-quote-radius: 0 6px 6px 0;
    --viewer-quote-color: #333333;
    --viewer-hr-height: 1px;
    --viewer-hr-background: #1a1a1a;
    --viewer-table-border: #1a1a1a;
    --viewer-table-head-bg: transparent;
    --viewer-table-stripe-bg: transparent;
    --viewer-table-hover-bg: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.12);
    --viewer-table-radius: 0;
    --viewer-strong-color: #1a1a1a;
    --viewer-em-color: inherit;
    --viewer-inline-code-color: #1a1a1a;
    --viewer-inline-code-bg: #f2f2f2;
    --viewer-inline-code-radius: 4px;
    --viewer-code-bg: #f7f7f7;
    --viewer-code-color: #1a1a1a;
    --viewer-code-border: #dddddd;
    --viewer-code-radius: 8px;
    --viewer-code-token-comment: #8c8c8c;
    --viewer-code-token-keyword: #00008b;
    --viewer-code-token-string: #006400;
    --viewer-code-token-other: #8b4500;
    --viewer-motion-duration: 0s;
    --viewer-media-hover-scale: 1;
}

/* ===== 版面 ===== */
#viewer-content {
    max-width: var(--viewer-content-max-width);
    margin: 0 auto;
    background-color: var(--viewer-content-bg);
    color: var(--viewer-text-color);
    font-family: var(--viewer-font-family);
    font-size: var(--viewer-font-size);
    line-height: var(--viewer-line-height);
    letter-spacing: var(--viewer-letter-spacing);
    padding-left: var(--viewer-side-padding);
    padding-right: var(--viewer-side-padding);
    border-radius: var(--viewer-content-radius);
}

.md-block {
    overflow-x: scroll;
    padding-top: 5px;
    padding-bottom: 5px;
}

.md-block::-webkit-scrollbar,
.table-container::-webkit-scrollbar {
    display: none;
}

.table-container {
    overflow-x: scroll;
}

/* ===== 选区与滚动条：跟着主题走 ===== */
#viewer-content ::selection {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), var(--viewer-selection-alpha));
}

/* ===== 标题 ===== */
#viewer-content > h1,
#viewer-content > h2,
#viewer-content > h3,
#viewer-content > h4,
#viewer-content > h5,
#viewer-content > h6 {
    font-family: var(--viewer-heading-font-family);
    color: var(--viewer-heading-color);
    font-weight: var(--viewer-heading-weight);
    letter-spacing: var(--viewer-heading-letter-spacing);
    text-transform: var(--viewer-heading-transform);
    line-height: 1.4;
    margin-top: var(--viewer-heading-margin-top);
    margin-bottom: var(--viewer-heading-margin-bottom);
    text-align: var(--viewer-heading-align);
}

#viewer-content > h1 {
    font-size: 2.4rem;
}

#viewer-content > h2 {
    font-size: 1.8rem;
}

#viewer-content > h3 {
    font-size: 1.6rem;
}

#viewer-content > h4 {
    font-size: 1.4rem;
}

#viewer-content > h5 {
    font-size: 1.2rem;
}

#viewer-content > h6 {
    font-size: 1rem;
    color: var(--viewer-muted-color);
}

/* ===== 正文段落 ===== */
#viewer-content > p {
    margin: var(--viewer-paragraph-margin);
    padding: 0 0.3rem;
    text-align: var(--viewer-text-align);
    text-indent: var(--viewer-paragraph-indent);
    transition: background-color var(--viewer-motion-duration) ease, color var(--viewer-motion-duration) ease;
}

#viewer-content > p:not(:has(img)):hover {
    background-color: var(--viewer-paragraph-hover-bg);
}

/* ===== 列表 ===== */
#viewer-content > ul,
#viewer-content > ol {
    padding-left: 1.5rem;
}

#viewer-content ol li,
#viewer-content ul li {
    line-height: var(--viewer-line-height);
    padding-left: 0.3rem;
}

#viewer-content li::marker {
    color: var(--viewer-main-color);
    font-weight: bold;
}

#viewer-content li input[type="checkbox"] {
    accent-color: var(--viewer-main-color);
    margin-right: 0.4rem;
}

/* ===== 引用块与五种 markdown-alert ===== */
#viewer-content > blockquote {
    margin: 1rem 0;
    padding: 0.6rem 1rem;
    background-color: var(--viewer-quote-bg);
    border-left: var(--viewer-quote-border);
    border-radius: var(--viewer-quote-radius);
    color: var(--viewer-quote-color);
    transition: border-color var(--viewer-motion-duration) ease, background-color var(--viewer-motion-duration) ease;
}

#viewer-content > blockquote:hover {
    border-left-color: var(--viewer-main-color);
}

.markdown-alert {
    margin: 1rem 0;
    padding: 0.7rem 1rem;
    border-left: var(--viewer-quote-border);
    border-radius: var(--viewer-quote-radius);
}

.markdown-alert > :first-child {
    margin-top: 0;
}

.markdown-alert > :last-child {
    margin-bottom: 0;
}

.markdown-alert .markdown-alert-title {
    font-weight: bold;
    margin-bottom: 0.3rem;
}

#viewer-content .markdown-alert.markdown-alert-note {
    background-color: var(--markdown-alert-note-bg-color);
    border-left-color: var(--markdown-alert-note-color);
}

#viewer-content .markdown-alert.markdown-alert-note .markdown-alert-title {
    color: var(--markdown-alert-note-color);
}

#viewer-content .markdown-alert.markdown-alert-tip {
    background-color: var(--markdown-alert-tip-bg-color);
    border-left-color: var(--markdown-alert-tip-color);
}

#viewer-content .markdown-alert.markdown-alert-tip .markdown-alert-title {
    color: var(--markdown-alert-tip-color);
}

#viewer-content .markdown-alert.markdown-alert-important {
    background-color: var(--markdown-alert-important-bg-color);
    border-left-color: var(--markdown-alert-important-color);
}

#viewer-content .markdown-alert.markdown-alert-important .markdown-alert-title {
    color: var(--markdown-alert-important-color);
}

#viewer-content .markdown-alert.markdown-alert-warning {
    background-color: var(--markdown-alert-warning-bg-color);
    border-left-color: var(--markdown-alert-warning-color);
}

#viewer-content .markdown-alert.markdown-alert-warning .markdown-alert-title {
    color: var(--markdown-alert-warning-color);
}

#viewer-content .markdown-alert.markdown-alert-caution {
    background-color: var(--markdown-alert-caution-bg-color);
    border-left-color: var(--markdown-alert-caution-color);
}

#viewer-content .markdown-alert.markdown-alert-caution .markdown-alert-title {
    color: var(--markdown-alert-caution-color);
}

/* ===== 分隔线 ===== */
#viewer-content > hr {
    border: none;
    height: var(--viewer-hr-height);
    margin: 1.6rem 0;
    background: var(--viewer-hr-background);
}

/* ===== 表格 ===== */
#viewer-content > .table-container table,
#viewer-content > table,
#viewer-content .md-table-fig .md-table {
    width: 100%;
    border-collapse: collapse;
    border: 1px solid var(--viewer-table-border);
    overflow: hidden;
    border-radius: var(--viewer-table-radius);
}

#viewer-content .table-container table thead tr th,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content table th {
    background-color: var(--viewer-table-head-bg);
    color: var(--viewer-heading-color);
    font-weight: bold;
}

#viewer-content .table-container table tbody tr:nth-child(even) td,
#viewer-content .md-table-fig .md-table tbody tr:nth-child(even) td,
#viewer-content table tbody tr:nth-child(even) td {
    background-color: var(--viewer-table-stripe-bg);
}

#viewer-content .table-container table tbody tr td:hover,
#viewer-content .md-table-fig .md-table tbody tr td:hover,
#viewer-content table tbody tr td:hover {
    background-color: var(--viewer-table-hover-bg);
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content .table-container table thead tr th,
#viewer-content .table-container table tbody tr td,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content .md-table-fig .md-table tbody tr td,
#viewer-content table th,
#viewer-content table td {
    border: 1px solid var(--viewer-table-border);
    padding: 0.5rem 0.75rem;
}

/* ===== 行内标记 ===== */
#viewer-content strong {
    color: var(--viewer-strong-color);
    font-weight: bold;
}

#viewer-content em {
    color: var(--viewer-em-color);
    font-style: italic;
}

#viewer-content u {
    text-decoration-color: var(--viewer-main-color);
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
}

#viewer-content p s {
    color: var(--viewer-muted-color);
}

#viewer-content mark {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.28);
    color: inherit;
    padding: 0 2px;
    border-radius: 3px;
}

#viewer-content a {
    color: var(--viewer-link-color);
    text-decoration: none;
    border-bottom: 1px solid transparent;
    transition: border-color var(--viewer-motion-duration) ease, color var(--viewer-motion-duration) ease;
}

#viewer-content a:hover {
    border-bottom-color: var(--viewer-link-color);
}

#viewer-content a img {
    border: none;
}

/* ===== 行内代码 ===== */
#viewer-content code {
    color: var(--viewer-inline-code-color);
    background-color: var(--viewer-inline-code-bg);
    border-radius: var(--viewer-inline-code-radius);
    padding: 0.1em 0.35em;
    font-family: var(--viewer-mono-font-family);
    font-size: 0.92em;
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content code:hover {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.2);
}

/* ===== 代码块（含 Prism 的 token 配色，暗色主题靠这四个变量翻明暗） ===== */
#viewer-content pre,
#viewer-content pre[class*="language-"] {
    background: var(--viewer-code-bg);
    color: var(--viewer-code-color);
    border: 1px solid var(--viewer-code-border);
    border-radius: var(--viewer-code-radius);
    padding: 0.9rem 1rem;
    overflow-x: auto;
    line-height: 1.6;
}

#viewer-content pre code {
    background: none;
    color: inherit;
    border: none;
    padding: 0;
    font-family: var(--viewer-mono-font-family);
    font-size: 0.92rem;
}

#viewer-content .token.comment,
#viewer-content .token.prolog,
#viewer-content .token.doctype,
#viewer-content .token.cdata {
    color: var(--viewer-code-token-comment);
}

#viewer-content .token.keyword,
#viewer-content .token.selector,
#viewer-content .token.tag,
#viewer-content .token.operator,
#viewer-content .token.important,
#viewer-content .token.atrule {
    color: var(--viewer-code-token-keyword);
}

#viewer-content .token.string,
#viewer-content .token.char,
#viewer-content .token.attr-value,
#viewer-content .token.regex {
    color: var(--viewer-code-token-string);
}

#viewer-content .token.function,
#viewer-content .token.number,
#viewer-content .token.boolean,
#viewer-content .token.variable,
#viewer-content .token.attr-name,
#viewer-content .token.property {
    color: var(--viewer-code-token-other);
}

#viewer-content .token.punctuation {
    color: var(--viewer-code-color);
}

/* ===== 图片与视频 ===== */
#viewer-content p img,
#viewer-content p video {
    display: block;
    margin: 1em auto;
    max-width: 100%;
    border-radius: var(--viewer-radius);
    box-shadow: var(--viewer-shadow);
    transition: transform var(--viewer-motion-duration) ease, border-radius var(--viewer-motion-duration) ease;
}

#viewer-content p img:hover,
#viewer-content p video:hover {
    transform: scale(var(--viewer-media-hover-scale));
}

/* ===== 目录（Markdown 的 [TOC] 渲染成 .md-toc-content） ===== */
#viewer-content .md-toc-content a {
    color: var(--viewer-link-color);
}

#viewer-content > p.md-toc-content:hover {
    padding-left: 20px;
}

/* 标题自动编号：LaTeX 风的 1 / 1.1 / 1.1.1，计数器挂在 #viewer-content 上，
   正文重排（morphdom 整段换掉）后自然从头计 */
#viewer-content {
    counter-reset: latex-h1;
}

#viewer-content > h1 {
    counter-reset: latex-h2;
    counter-increment: latex-h1;
    font-size: 1.6rem;
    margin-top: 2.2rem;
}

#viewer-content > h1:before {
    content: counter(latex-h1) "  ";
}

#viewer-content > h2 {
    counter-reset: latex-h3;
    counter-increment: latex-h2;
    font-size: 1.28rem;
}

#viewer-content > h2:before {
    content: counter(latex-h1) "." counter(latex-h2) "  ";
}

#viewer-content > h3 {
    counter-increment: latex-h3;
    font-size: 1.12rem;
}

#viewer-content > h3:before {
    content: counter(latex-h1) "." counter(latex-h2) "." counter(latex-h3) "  ";
}

#viewer-content > h4,
#viewer-content > h5,
#viewer-content > h6 {
    font-style: italic;
    font-weight: normal;
}

#viewer-content > blockquote {
    margin-left: 2.5rem;
    margin-right: 2.5rem;
    font-style: italic;
}

/* 表格按 LaTeX 的三线表：只留上下的粗线与表头下的细线，竖线全去掉 */
#viewer-content .table-container table thead tr th,
#viewer-content .table-container table tbody tr td,
#viewer-content table th,
#viewer-content table td {
    border-left: none;
    border-right: none;
}

#viewer-content > .table-container table,
#viewer-content > table {
    border-top: 2px solid #1a1a1a;
    border-bottom: 2px solid #1a1a1a;
}

#viewer-content .table-container table thead tr th,
#viewer-content table th {
    border-bottom: 1px solid #1a1a1a;
}
`;

// 参照现代开发者工具（markdown 编辑器类站点）的排印：冷灰白底、半厘米见方的方格纸底纹、蓝色强调、紧凑的表格与代码块、克制的悬停动效
export const devtechViewerTheme = `/*
 * AME 内置预览区主题：devtech
 * 参照现代开发者工具（markdown 编辑器类站点）的排印：冷灰白底、半厘米见方的方格纸底纹、蓝色强调、紧凑的表格与代码块、克制的悬停动效。
 * 方格纸是 --viewer-pane-bg-image 那一条，删掉它（或改成 none）就是纯底色。
 * 想微调就改这个文件：配色与排版的取值全部集中在开头 :root 里那串 --viewer-* 变量上，
 * 下面的规则只读这些变量。（本文件由 AME 首次启动时落盘，样式为 AME 自行编写。）
 */
:root {
    --viewer-main-color: #2f6feb;
    --viewer-main-color-R: 47;
    --viewer-main-color-G: 111;
    --viewer-main-color-B: 235;
    --viewer-pane-bg: #fbfbfd;
    /* 方格纸底纹：0.5cm 见方的细线，靠两层 repeating-linear-gradient 自带格距，
       不需要额外的 background-size。底色由上一行铺，这一层由 AME 自己的样式当
       background-image 读（见 viewer.css 的 .viewer-area），嫌显眼就调低那两个 alpha，
       想换格距就改那两处 0.5cm */
    --viewer-pane-bg-image: repeating-linear-gradient(to right, rgba(47, 111, 235, 0.06) 0 1px, transparent 1px 0.5cm), repeating-linear-gradient(to bottom, rgba(47, 111, 235, 0.06) 0 1px, transparent 1px 0.5cm);
    --viewer-content-max-width: 52rem;
    --viewer-content-bg: transparent;
    --viewer-text-color: #24292f;
    --viewer-heading-color: #0b1220;
    --viewer-muted-color: #8c959f;
    --viewer-link-color: #2f6feb;
    --viewer-font-family: 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --viewer-heading-font-family: 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --viewer-mono-font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
    --viewer-font-size: 1rem;
    --viewer-line-height: 1.85rem;
    --viewer-letter-spacing: 0;
    --viewer-side-padding: 0.3rem;
    --viewer-content-radius: 0;
    --viewer-radius: 12px;
    --viewer-shadow: 0 8px 24px rgba(11, 18, 32, 0.10);
    --viewer-paragraph-margin: 0.6rem 0;
    --viewer-paragraph-indent: 0;
    --viewer-text-align: left;
    --viewer-paragraph-hover-bg: rgba(47, 111, 235, 0.05);
    --viewer-selection-alpha: 0.22;
    --viewer-heading-weight: bold;
    --viewer-heading-letter-spacing: 0;
    --viewer-heading-transform: none;
    --viewer-heading-align: left;
    --viewer-heading-margin-top: 2rem;
    --viewer-heading-margin-bottom: 0.8rem;
    --viewer-quote-bg: rgba(47, 111, 235, 0.07);
    --viewer-quote-border: 4px solid #2f6feb;
    --viewer-quote-radius: 8px;
    --viewer-quote-color: inherit;
    --viewer-hr-height: 1px;
    --viewer-hr-background: linear-gradient(90deg, rgba(47, 111, 235, 0.6), rgba(47, 111, 235, 0.02));
    --viewer-table-border: #e6e8ee;
    --viewer-table-head-bg: #f3f5f9;
    --viewer-table-stripe-bg: #fafbfd;
    --viewer-table-hover-bg: rgba(47, 111, 235, 0.08);
    --viewer-table-radius: 10px;
    --viewer-strong-color: #0b1220;
    --viewer-em-color: inherit;
    --viewer-inline-code-color: #2f6feb;
    --viewer-inline-code-bg: rgba(47, 111, 235, 0.1);
    --viewer-inline-code-radius: 6px;
    --viewer-code-bg: #12181f;
    --viewer-code-color: #e6edf3;
    --viewer-code-border: transparent;
    --viewer-code-radius: 12px;
    --viewer-code-token-comment: #7d8590;
    --viewer-code-token-keyword: #ff7b72;
    --viewer-code-token-string: #a5d6ff;
    --viewer-code-token-other: #7ee787;
    --viewer-motion-duration: 0.25s;
    --viewer-media-hover-scale: 1.01;
}

/* ===== 版面 ===== */
#viewer-content {
    max-width: var(--viewer-content-max-width);
    margin: 0 auto;
    background-color: var(--viewer-content-bg);
    color: var(--viewer-text-color);
    font-family: var(--viewer-font-family);
    font-size: var(--viewer-font-size);
    line-height: var(--viewer-line-height);
    letter-spacing: var(--viewer-letter-spacing);
    padding-left: var(--viewer-side-padding);
    padding-right: var(--viewer-side-padding);
    border-radius: var(--viewer-content-radius);
}

.md-block {
    overflow-x: scroll;
    padding-top: 5px;
    padding-bottom: 5px;
}

.md-block::-webkit-scrollbar,
.table-container::-webkit-scrollbar {
    display: none;
}

.table-container {
    overflow-x: scroll;
}

/* ===== 选区与滚动条：跟着主题走 ===== */
#viewer-content ::selection {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), var(--viewer-selection-alpha));
}

/* ===== 标题 ===== */
#viewer-content > h1,
#viewer-content > h2,
#viewer-content > h3,
#viewer-content > h4,
#viewer-content > h5,
#viewer-content > h6 {
    font-family: var(--viewer-heading-font-family);
    color: var(--viewer-heading-color);
    font-weight: var(--viewer-heading-weight);
    letter-spacing: var(--viewer-heading-letter-spacing);
    text-transform: var(--viewer-heading-transform);
    line-height: 1.4;
    margin-top: var(--viewer-heading-margin-top);
    margin-bottom: var(--viewer-heading-margin-bottom);
    text-align: var(--viewer-heading-align);
}

#viewer-content > h1 {
    font-size: 2.4rem;
}

#viewer-content > h2 {
    font-size: 1.8rem;
}

#viewer-content > h3 {
    font-size: 1.6rem;
}

#viewer-content > h4 {
    font-size: 1.4rem;
}

#viewer-content > h5 {
    font-size: 1.2rem;
}

#viewer-content > h6 {
    font-size: 1rem;
    color: var(--viewer-muted-color);
}

/* ===== 正文段落 ===== */
#viewer-content > p {
    margin: var(--viewer-paragraph-margin);
    padding: 0 0.3rem;
    text-align: var(--viewer-text-align);
    text-indent: var(--viewer-paragraph-indent);
    transition: background-color var(--viewer-motion-duration) ease, color var(--viewer-motion-duration) ease;
}

#viewer-content > p:not(:has(img)):hover {
    background-color: var(--viewer-paragraph-hover-bg);
}

/* ===== 列表 ===== */
#viewer-content > ul,
#viewer-content > ol {
    padding-left: 1.5rem;
}

#viewer-content ol li,
#viewer-content ul li {
    line-height: var(--viewer-line-height);
    padding-left: 0.3rem;
}

#viewer-content li::marker {
    color: var(--viewer-main-color);
    font-weight: bold;
}

#viewer-content li input[type="checkbox"] {
    accent-color: var(--viewer-main-color);
    margin-right: 0.4rem;
}

/* ===== 引用块与五种 markdown-alert ===== */
#viewer-content > blockquote {
    margin: 1rem 0;
    padding: 0.6rem 1rem;
    background-color: var(--viewer-quote-bg);
    border-left: var(--viewer-quote-border);
    border-radius: var(--viewer-quote-radius);
    color: var(--viewer-quote-color);
    transition: border-color var(--viewer-motion-duration) ease, background-color var(--viewer-motion-duration) ease;
}

#viewer-content > blockquote:hover {
    border-left-color: var(--viewer-main-color);
}

.markdown-alert {
    margin: 1rem 0;
    padding: 0.7rem 1rem;
    border-left: var(--viewer-quote-border);
    border-radius: var(--viewer-quote-radius);
}

.markdown-alert > :first-child {
    margin-top: 0;
}

.markdown-alert > :last-child {
    margin-bottom: 0;
}

.markdown-alert .markdown-alert-title {
    font-weight: bold;
    margin-bottom: 0.3rem;
}

#viewer-content .markdown-alert.markdown-alert-note {
    background-color: var(--markdown-alert-note-bg-color);
    border-left-color: var(--markdown-alert-note-color);
}

#viewer-content .markdown-alert.markdown-alert-note .markdown-alert-title {
    color: var(--markdown-alert-note-color);
}

#viewer-content .markdown-alert.markdown-alert-tip {
    background-color: var(--markdown-alert-tip-bg-color);
    border-left-color: var(--markdown-alert-tip-color);
}

#viewer-content .markdown-alert.markdown-alert-tip .markdown-alert-title {
    color: var(--markdown-alert-tip-color);
}

#viewer-content .markdown-alert.markdown-alert-important {
    background-color: var(--markdown-alert-important-bg-color);
    border-left-color: var(--markdown-alert-important-color);
}

#viewer-content .markdown-alert.markdown-alert-important .markdown-alert-title {
    color: var(--markdown-alert-important-color);
}

#viewer-content .markdown-alert.markdown-alert-warning {
    background-color: var(--markdown-alert-warning-bg-color);
    border-left-color: var(--markdown-alert-warning-color);
}

#viewer-content .markdown-alert.markdown-alert-warning .markdown-alert-title {
    color: var(--markdown-alert-warning-color);
}

#viewer-content .markdown-alert.markdown-alert-caution {
    background-color: var(--markdown-alert-caution-bg-color);
    border-left-color: var(--markdown-alert-caution-color);
}

#viewer-content .markdown-alert.markdown-alert-caution .markdown-alert-title {
    color: var(--markdown-alert-caution-color);
}

/* ===== 分隔线 ===== */
#viewer-content > hr {
    border: none;
    height: var(--viewer-hr-height);
    margin: 1.6rem 0;
    background: var(--viewer-hr-background);
}

/* ===== 表格 ===== */
#viewer-content > .table-container table,
#viewer-content > table,
#viewer-content .md-table-fig .md-table {
    width: 100%;
    border-collapse: collapse;
    border: 1px solid var(--viewer-table-border);
    overflow: hidden;
    border-radius: var(--viewer-table-radius);
}

#viewer-content .table-container table thead tr th,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content table th {
    background-color: var(--viewer-table-head-bg);
    color: var(--viewer-heading-color);
    font-weight: bold;
}

#viewer-content .table-container table tbody tr:nth-child(even) td,
#viewer-content .md-table-fig .md-table tbody tr:nth-child(even) td,
#viewer-content table tbody tr:nth-child(even) td {
    background-color: var(--viewer-table-stripe-bg);
}

#viewer-content .table-container table tbody tr td:hover,
#viewer-content .md-table-fig .md-table tbody tr td:hover,
#viewer-content table tbody tr td:hover {
    background-color: var(--viewer-table-hover-bg);
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content .table-container table thead tr th,
#viewer-content .table-container table tbody tr td,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content .md-table-fig .md-table tbody tr td,
#viewer-content table th,
#viewer-content table td {
    border: 1px solid var(--viewer-table-border);
    padding: 0.5rem 0.75rem;
}

/* ===== 行内标记 ===== */
#viewer-content strong {
    color: var(--viewer-strong-color);
    font-weight: bold;
}

#viewer-content em {
    color: var(--viewer-em-color);
    font-style: italic;
}

#viewer-content u {
    text-decoration-color: var(--viewer-main-color);
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
}

#viewer-content p s {
    color: var(--viewer-muted-color);
}

#viewer-content mark {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.28);
    color: inherit;
    padding: 0 2px;
    border-radius: 3px;
}

#viewer-content a {
    color: var(--viewer-link-color);
    text-decoration: none;
    border-bottom: 1px solid transparent;
    transition: border-color var(--viewer-motion-duration) ease, color var(--viewer-motion-duration) ease;
}

#viewer-content a:hover {
    border-bottom-color: var(--viewer-link-color);
}

#viewer-content a img {
    border: none;
}

/* ===== 行内代码 ===== */
#viewer-content code {
    color: var(--viewer-inline-code-color);
    background-color: var(--viewer-inline-code-bg);
    border-radius: var(--viewer-inline-code-radius);
    padding: 0.1em 0.35em;
    font-family: var(--viewer-mono-font-family);
    font-size: 0.92em;
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content code:hover {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.2);
}

/* ===== 代码块（含 Prism 的 token 配色，暗色主题靠这四个变量翻明暗） ===== */
#viewer-content pre,
#viewer-content pre[class*="language-"] {
    background: var(--viewer-code-bg);
    color: var(--viewer-code-color);
    border: 1px solid var(--viewer-code-border);
    border-radius: var(--viewer-code-radius);
    padding: 0.9rem 1rem;
    overflow-x: auto;
    line-height: 1.6;
}

#viewer-content pre code {
    background: none;
    color: inherit;
    border: none;
    padding: 0;
    font-family: var(--viewer-mono-font-family);
    font-size: 0.92rem;
}

#viewer-content .token.comment,
#viewer-content .token.prolog,
#viewer-content .token.doctype,
#viewer-content .token.cdata {
    color: var(--viewer-code-token-comment);
}

#viewer-content .token.keyword,
#viewer-content .token.selector,
#viewer-content .token.tag,
#viewer-content .token.operator,
#viewer-content .token.important,
#viewer-content .token.atrule {
    color: var(--viewer-code-token-keyword);
}

#viewer-content .token.string,
#viewer-content .token.char,
#viewer-content .token.attr-value,
#viewer-content .token.regex {
    color: var(--viewer-code-token-string);
}

#viewer-content .token.function,
#viewer-content .token.number,
#viewer-content .token.boolean,
#viewer-content .token.variable,
#viewer-content .token.attr-name,
#viewer-content .token.property {
    color: var(--viewer-code-token-other);
}

#viewer-content .token.punctuation {
    color: var(--viewer-code-color);
}

/* ===== 图片与视频 ===== */
#viewer-content p img,
#viewer-content p video {
    display: block;
    margin: 1em auto;
    max-width: 100%;
    border-radius: var(--viewer-radius);
    box-shadow: var(--viewer-shadow);
    transition: transform var(--viewer-motion-duration) ease, border-radius var(--viewer-motion-duration) ease;
}

#viewer-content p img:hover,
#viewer-content p video:hover {
    transform: scale(var(--viewer-media-hover-scale));
}

/* ===== 目录（Markdown 的 [TOC] 渲染成 .md-toc-content） ===== */
#viewer-content .md-toc-content a {
    color: var(--viewer-link-color);
}

#viewer-content > p.md-toc-content:hover {
    padding-left: 20px;
}

#viewer-content > h2,
#viewer-content > h3 {
    position: relative;
    padding-left: 14px;
    transition: transform 0.28s ease, color 0.28s ease;
    transform-origin: left center;
}

#viewer-content > h2:before,
#viewer-content > h3:before {
    content: "";
    position: absolute;
    left: 0;
    top: 0.18em;
    width: 5px;
    height: 0.95em;
    border-radius: 5px;
    background: linear-gradient(180deg, #2f6feb, #6ea8fe);
    transform: scaleY(0.55);
    transform-origin: top;
    transition: transform 0.28s ease;
}

#viewer-content > h2:hover,
#viewer-content > h3:hover {
    transform: translateX(3px);
}

#viewer-content > h2:hover:before,
#viewer-content > h3:hover:before {
    transform: scaleY(1);
}

#viewer-content > h1 {
    letter-spacing: 0.01em;
    border-bottom: 1px solid #e6e8ee;
    padding-bottom: 0.5rem;
}

#viewer-content pre {
    transition: box-shadow 0.28s ease, transform 0.28s ease;
}

#viewer-content pre:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 30px rgba(11, 18, 32, 0.18);
}
`;

/*
 * 主题名 -> 内置CSS。主题名同时是磁盘文件名 viewer-theme.<名>.css、设置项 ame_viewer_theme
 * 的取值、Settings.vue 下拉的 option，三处必须一致。
 * 落盘只在“文件不存在”时写，用户改过的、删掉过的都不会被覆盖回去（见 src/main/index.js）
 */
export const builtinViewerThemes = {
    "default": defaultViewerTheme,
    "vue": vueViewerTheme,
    "lapis": lapisViewerTheme,
    "notion": notionViewerTheme,
    "gitbook": gitbookViewerTheme,
    "mist": mistViewerTheme,
    "purple": purpleViewerTheme,
    "solarized": solarizedViewerTheme,
    "dracula": draculaViewerTheme,
    "one-dark": oneDarkViewerTheme,
    "nord": nordViewerTheme,
    "latex": latexViewerTheme,
    "devtech": devtechViewerTheme,
};
