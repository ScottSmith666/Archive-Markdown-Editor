/*
 * AME 内置的「预览区主题」CSS 集合（设置 > 主题 > 预览区主题设置）。
 *
 * 一主题一常量，每个常量都是一份完整、独立的CSS：AME 首次启动（或该主题文件还不存在）时，
 * src/main/index.js 把它们逐个落成 ~/.ame_conf/themes/viewer-theme.<主题名>.css
 * （鸿蒙落在 appData 下的 .ame_conf 里）。之后 app 内预览、导出PDF的打印页、导出HTML 拿到的
 * 都是磁盘上那份文件（见 src/main/ipc/modules/themesIpc.js 的 get-viewer-theme），
 * 用户改那个 css 文件就能改观感；改这里只影响“首次落盘”的内容。
 *
 * 主题CSS的生效边界（除文件末尾 aemeath / aemeath-dark 这两例，内置与自定义主题都守这条）：
 *
 * aemeath 两例是这套边界唯一的例外，为的是「渲染区背景铺角色立绘＋半透明雪绒在窗口里飘」：
 * - 雪绒要靠 @keyframes 动 background-position，而 AME 读 --viewer-pane-bg-image 那几处样式没有动画，
 *   所以这两例直接写了 .viewer-area。app 里那条是 Vue scoped 编译出的 .viewer-area[data-v-xxxxxxxx]
 *   （权重 0,2,0，见 out/renderer/assets/index-*.css），普通 .viewer-area（0,1,0）会被整条盖掉，
 *   因此写成 .viewer-area.viewer-area.viewer-area（0,3,0）压过它，且不去引用每次构建都会变的 data-v 散列。
 * - 打印页 / 导出HTML / 设置页示例预览都是 body > #viewer-content 的独立文档，所以用
 *   body:has(> #viewer-content) 只给这三处铺立绘；应用界面是 body > #app，匹配不到，界面底色不受影响。
 * 以后要加带背景动画的主题照这两例抄；纯排版主题仍然只写 :root 变量 + #viewer-content 子树。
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

// 爱弥斯（Aemeath）：粉发当强调色、流光冰蓝当副强调、藏青与金饰边当代码块色；渲染区背景是角色立绘，另有五只「飞行雪绒」在窗口里飘
export const aemeathViewerTheme = `/*
 * AME 内置预览区主题：aemeath（爱弥斯 明亮主题）
 *
 * 素材：角色立绘与「飞行雪绒」飞行动画由用户提供，均已 base64 内嵌进本文件（立绘是静态 WebP，
 * 雪绒是8帧动态 WebP；两张图都保留源图自己的 alpha，遮不遮正文交给 --viewer-pane-bg-veil）。
 * 角色素材属第三方作品，安装包对外分发前需要确认授权范围。
 *
 * 明亮版。角色特征取色：粉发＝强调色，流光冰蓝＝副强调，藏青与金饰边＝代码块和饰线。
 * 背景＝爱弥斯立绘（静态 WebP，base64 直接内嵌）；窗口里飘荡的小人＝「飞行雪绒」8 帧飞行动画
 * （动态 WebP，base64 直接内嵌）。两张图都保持源图自己的 alpha（立绘不透明、雪绒是不透明像素），
 * 遮不遮正文交给 --viewer-pane-bg-veil 那层薄纱调；GIF 只能全透或全不透，存不了半透明，因此转成动态 WebP。
 * 雪绒靠 background-position 位移飘动，背景图永远不带旋转，所以小人方向始终是正的。
 *
 * 立绘浓淡想微调：只改 :root 里 --viewer-pane-bg-veil 那两个 alpha（变大更含蓄、变小更醒目）。
 * 雪绒想关掉：把下面 .viewer-area 那条规则的 animation 与前三行 background-size/position 里的雪绒删掉即可。
 *
 * 背景的三个落点（AME 主题边界：只染渲染区，不染界面）：
 * - app 内渲染区：.viewer-area 那一格（立绘 + 5 只雪绒，钉在窗口上，正文从底下滚过）
 * - 导出PDF打印页 / 导出HTML / 设置页示例预览：都是 body > #viewer-content 的独立文档，
 *   由 body:has(> #viewer-content) 那条铺（只铺立绘，纸上不飘小人）
 * - 应用界面是 body > #app，永远匹配不到上面那条，界面底色不受影响
 */

:root {
    /* 强调色＝爱弥斯的粉发；副强调＝流光冰蓝；金色＝装束上的金属饰边 */
    --viewer-main-color: #ee6f9f;
    --viewer-main-color-R: 238;
    --viewer-main-color-G: 111;
    --viewer-main-color-B: 159;
    --viewer-accent-color: #3fbfd4;
    --viewer-accent-color-R: 63;
    --viewer-accent-color-G: 191;
    --viewer-accent-color-B: 212;
    --viewer-gold-color: #d5a54c;

    --viewer-pane-bg: #fff6f9;
    /* 第 1 层是盖在立绘上的薄纱（就是 --viewer-pane-bg 那个颜色加不透明度）：
       嫌背景抢正文就调大那个 alpha，嫌背景太淡就调小；改成 0 就是完全不加纱 */
    --viewer-pane-bg-veil: linear-gradient(rgba(255, 246, 249, 0), rgba(255, 246, 249, 0));
    /* 第 2 层是立绘本体，这版完全不透明（薄纱上面那层已设成 0，等于不遮）。
       嫌它抢正文就把上一行的两个 alpha 调大，图层数别动（下面背景层有 7 个位置/尺寸要对着数） */
    --viewer-pane-bg-image: var(--viewer-pane-bg-veil), url("data:image/webp;base64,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");
    /* 飘荡的小雪绒：8 帧飞行动画的动态 WebP，已烘进 70% 透明度（GIF 只能全透/全不透，存不了半透明） */
    --viewer-sprite-image: url("data:image/webp;base64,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");

    --viewer-content-max-width: 47rem;
    --viewer-content-bg: rgba(255, 255, 255, 0.72);
    --viewer-content-border: rgba(238, 111, 159, 0.16);
    --viewer-content-radius: 22px;
    --viewer-content-shadow: 0 16px 44px rgba(176, 96, 132, 0.16);
    --viewer-text-color: #4a3f58;
    --viewer-heading-color: #2b3a67;
    --viewer-muted-color: #a294ac;
    --viewer-link-color: #e0578d;
    --viewer-font-family: 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --viewer-heading-font-family: 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --viewer-mono-font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
    --viewer-font-size: 1.02rem;
    --viewer-line-height: 1.95rem;
    --viewer-letter-spacing: 0.01em;
    --viewer-side-padding: 2.2rem;
    --viewer-paragraph-margin: 0.62rem 0;
    --viewer-paragraph-indent: 0;
    --viewer-text-align: left;
    --viewer-paragraph-hover-bg: rgba(238, 111, 159, 0.07);
    --viewer-selection-alpha: 0.28;
    --viewer-heading-weight: bold;
    --viewer-heading-letter-spacing: 0.01em;
    --viewer-heading-align: left;
    --viewer-heading-gradient: linear-gradient(96deg, #ee6f9f 0%, #b48ce0 46%, #3fbfd4 100%);
    --viewer-heading-margin-top: 2rem;
    --viewer-heading-margin-bottom: 0.85rem;
    --viewer-quote-bg: rgba(238, 111, 159, 0.08);
    --viewer-quote-radius: 14px;
    --viewer-quote-color: inherit;
    --viewer-hr-height: 2px;
    --viewer-hr-background: linear-gradient(90deg, rgba(238, 111, 159, 0), #ee6f9f 22%, #3fbfd4 78%, rgba(63, 191, 212, 0));
    --viewer-table-border: rgba(238, 111, 159, 0.18);
    --viewer-table-head-bg: rgba(63, 191, 212, 0.12);
    --viewer-table-stripe-bg: rgba(238, 111, 159, 0.05);
    --viewer-table-hover-bg: rgba(63, 191, 212, 0.14);
    --viewer-table-radius: 14px;
    --viewer-strong-color: #2b3a67;
    --viewer-em-color: inherit;
    --viewer-mark-bg: rgba(63, 191, 212, 0.36);
    --viewer-mark-color: #22304f;
    --viewer-inline-code-color: #c9457c;
    --viewer-inline-code-bg: rgba(63, 191, 212, 0.16);
    --viewer-inline-code-radius: 7px;
    --viewer-code-bg: #1c2444;
    --viewer-code-color: #e7ecfb;
    --viewer-code-border: rgba(63, 191, 212, 0.22);
    --viewer-code-radius: 16px;
    --viewer-code-token-comment: #8a92b8;
    --viewer-code-token-keyword: #ff9dbb;
    --viewer-code-token-string: #8fe3f2;
    --viewer-code-token-other: #f0c67a;
    --viewer-motion-duration: 0.28s;
    --viewer-media-hover-scale: 1.02;

    --markdown-alert-note-color: rgba(63, 191, 212, 1);
    --markdown-alert-note-bg-color: rgba(63, 191, 212, 0.08);
    --markdown-alert-tip-color: rgba(238, 111, 159, 1);
    --markdown-alert-tip-bg-color: rgba(238, 111, 159, 0.08);
    --markdown-alert-important-color: rgba(180, 140, 224, 1);
    --markdown-alert-important-bg-color: rgba(180, 140, 224, 0.10);
    --markdown-alert-warning-color: rgba(213, 165, 76, 1);
    --markdown-alert-warning-bg-color: rgba(213, 165, 76, 0.10);
    --markdown-alert-caution-color: rgba(242, 112, 95, 1);
    --markdown-alert-caution-bg-color: rgba(242, 112, 95, 0.10);
}

/* ===== 版面：正文坐在一张半透明卡片上，立绘与雪绒才敢大胆铺在底下 ===== */
#viewer-content {
    max-width: var(--viewer-content-max-width);
    margin: 1.2rem auto;
    box-sizing: border-box;
    background-color: var(--viewer-content-bg);
    border: 1px solid var(--viewer-content-border);
    border-radius: var(--viewer-content-radius);
    box-shadow: var(--viewer-content-shadow);
    color: var(--viewer-text-color);
    font-family: var(--viewer-font-family);
    font-size: var(--viewer-font-size);
    line-height: var(--viewer-line-height);
    letter-spacing: var(--viewer-letter-spacing);
    padding: 2.2rem var(--viewer-side-padding) 2.6rem;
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

/* ===== 选区 ===== */
::selection {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), var(--viewer-selection-alpha));
}

::-moz-selection {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), var(--viewer-selection-alpha));
}

/* ===== 标题：h1 走粉→紫→冰蓝的流光渐变，h2/h3 挂一道渐变竖条 ===== */
#viewer-content > h1,
#viewer-content > h2,
#viewer-content > h3,
#viewer-content > h4,
#viewer-content > h5,
#viewer-content > h6 {
    color: var(--viewer-heading-color);
    font-family: var(--viewer-heading-font-family);
    font-weight: var(--viewer-heading-weight);
    letter-spacing: var(--viewer-heading-letter-spacing);
    margin-top: var(--viewer-heading-margin-top);
    margin-bottom: var(--viewer-heading-margin-bottom);
    scroll-margin-top: 2rem;
}

#viewer-content > h1 {
    text-align: var(--viewer-heading-align);
    background-image: var(--viewer-heading-gradient);
    background-size: 220% 100%;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    -webkit-text-fill-color: transparent;
    animation: aemeath-shimmer 14s ease-in-out infinite alternate;
}

#viewer-content > h2,
#viewer-content > h3 {
    position: relative;
    padding-left: 0.85rem;
}

#viewer-content > h2:before,
#viewer-content > h3:before {
    content: "";
    position: absolute;
    left: 0;
    top: 0.18em;
    bottom: 0.18em;
    width: 4px;
    border-radius: 4px;
    background-image: var(--viewer-heading-gradient);
    transition: transform var(--viewer-motion-duration) ease;
    transform-origin: top;
}

#viewer-content > h2:hover:before,
#viewer-content > h3:hover:before {
    transform: scaleY(1.16);
}

#viewer-content > h4,
#viewer-content > h5,
#viewer-content > h6 {
    letter-spacing: 0.04em;
}

/* ===== 正文段落 ===== */
#viewer-content > p {
    margin: var(--viewer-paragraph-margin);
    text-indent: var(--viewer-paragraph-indent);
    text-align: var(--viewer-text-align);
    transition: background-color var(--viewer-motion-duration) ease, transform var(--viewer-motion-duration) ease;
    border-radius: 10px;
    padding: 2px 6px;
    margin-left: -6px;
    margin-right: -6px;
}

#viewer-content > p:not(:has(img)):hover {
    background-color: var(--viewer-paragraph-hover-bg);
}

/* ===== 列表：圆点染成冰蓝，序号染成粉 ===== */
#viewer-content > ul,
#viewer-content > ol {
    padding-left: 1.6rem;
    margin: 0.7rem 0;
}

#viewer-content ol li,
#viewer-content ul li {
    padding-left: 0.3rem;
    margin: 0.24rem 0;
}

#viewer-content ul li::marker {
    color: var(--viewer-accent-color);
}

#viewer-content ol li::marker {
    color: var(--viewer-main-color);
    font-weight: bold;
}

#viewer-content li input[type="checkbox"] {
    accent-color: var(--viewer-main-color);
    width: 1.05em;
    height: 1.05em;
}

/* ===== 引用块：会「呼吸」的风口袋 ===== */
#viewer-content > blockquote {
    margin: 1.1rem 0;
    padding: 0.9rem 1.1rem;
    background-color: var(--viewer-quote-bg);
    background-image: linear-gradient(90deg, rgba(var(--viewer-accent-color-R), var(--viewer-accent-color-G), var(--viewer-accent-color-B), 0.10), rgba(255, 255, 255, 0) 62%);
    border-left: 4px solid var(--viewer-accent-color);
    border-radius: var(--viewer-quote-radius);
    color: var(--viewer-quote-color);
    animation: aemeath-breathe 7s ease-in-out infinite;
}

#viewer-content > blockquote > p {
    margin: 0.2rem 0;
}

/* ===== 五种 markdown-alert：颜色跟着角色配色走 ===== */
.markdown-alert {
    border-radius: var(--viewer-quote-radius);
    padding: 0.85rem 1.05rem;
    margin: 1rem 0;
    border-left: 4px solid currentColor;
}

.markdown-alert > :first-child {
    margin-top: 0;
}

.markdown-alert > :last-child {
    margin-bottom: 0;
}

.markdown-alert .markdown-alert-title {
    font-weight: bold;
    letter-spacing: 0.03em;
}

#viewer-content .markdown-alert.markdown-alert-note {
    color: var(--markdown-alert-note-color);
    background-color: var(--markdown-alert-note-bg-color);
}

#viewer-content .markdown-alert.markdown-alert-tip {
    color: var(--markdown-alert-tip-color);
    background-color: var(--markdown-alert-tip-bg-color);
}

#viewer-content .markdown-alert.markdown-alert-important {
    color: var(--markdown-alert-important-color);
    background-color: var(--markdown-alert-important-bg-color);
}

#viewer-content .markdown-alert.markdown-alert-warning {
    color: var(--markdown-alert-warning-color);
    background-color: var(--markdown-alert-warning-bg-color);
}

#viewer-content .markdown-alert.markdown-alert-caution {
    color: var(--markdown-alert-caution-color);
    background-color: var(--markdown-alert-caution-bg-color);
}

/* ===== 分隔线：一道粉蓝渐变线上跑过一粒星芒 ===== */
#viewer-content > hr {
    position: relative;
    height: var(--viewer-hr-height);
    border: none;
    background-image: var(--viewer-hr-background);
    border-radius: 2px;
    margin: 2.1rem 0;
    overflow: hidden;
}

#viewer-content > hr:after {
    content: "";
    position: absolute;
    top: -3px;
    left: -14%;
    width: 90px;
    height: 7px;
    border-radius: 7px;
    background-image: linear-gradient(90deg, rgba(255, 255, 255, 0), var(--viewer-gold-color), rgba(255, 255, 255, 0));
    filter: blur(1.5px);
    animation: aemeath-travel 9s linear infinite;
}

/* ===== 表格：表头一道冰蓝，鼠标经过是青色 wash ===== */
#viewer-content > .table-container table,
#viewer-content > table,
#viewer-content .md-table-fig .md-table {
    border-collapse: collapse;
    width: 100%;
    border-radius: var(--viewer-table-radius);
    overflow: hidden;
    border: 1px solid var(--viewer-table-border);
}

#viewer-content .table-container table thead tr th,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content table th {
    background-color: var(--viewer-table-head-bg);
    color: var(--viewer-heading-color);
    font-family: var(--viewer-heading-font-family);
    letter-spacing: 0.03em;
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
}

#viewer-content .table-container table thead tr th,
#viewer-content .table-container table tbody tr td,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content .md-table-fig .md-table tbody tr td,
#viewer-content table th,
#viewer-content table td {
    border: 1px solid var(--viewer-table-border);
    padding: 0.5rem 0.75rem;
    transition: background-color var(--viewer-motion-duration) ease;
}

/* ===== 行内标记 ===== */
#viewer-content strong {
    color: var(--viewer-strong-color);
    text-shadow: 0 0 18px rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.35);
}

#viewer-content em {
    color: var(--viewer-em-color);
}

#viewer-content u {
    text-decoration-color: var(--viewer-accent-color);
    text-underline-offset: 0.22em;
}

#viewer-content p s {
    color: var(--viewer-muted-color);
}

#viewer-content mark {
    background-color: var(--viewer-mark-bg);
    color: var(--viewer-mark-color);
    padding: 0.05em 0.3em;
    border-radius: 5px;
}

#viewer-content a {
    color: var(--viewer-link-color);
    text-decoration: none;
    background-image: linear-gradient(90deg, var(--viewer-main-color), var(--viewer-accent-color));
    background-size: 0 1px;
    background-position: 0 100%;
    background-repeat: no-repeat;
    transition: background-size 0.26s ease, color var(--viewer-motion-duration) ease, text-shadow var(--viewer-motion-duration) ease;
}

#viewer-content a:hover {
    background-size: 100% 1px;
    text-shadow: 0 0 16px rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.5);
}

/* ===== 行内代码：冰蓝小贴片 ===== */
#viewer-content code {
    font-family: var(--viewer-mono-font-family);
    color: var(--viewer-inline-code-color);
    background-color: var(--viewer-inline-code-bg);
    border-radius: var(--viewer-inline-code-radius);
    padding: 0.1em 0.36em;
    font-size: 0.92em;
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content code:hover {
    background-color: rgba(var(--viewer-accent-color-R), var(--viewer-accent-color-G), var(--viewer-accent-color-B), 0.28);
}

/* ===== 代码块：藏青底＋粉/冰蓝/金三种 token（与角色装束同色） ===== */
#viewer-content pre,
#viewer-content pre[class*="language-"] {
    background-color: var(--viewer-code-bg);
    color: var(--viewer-code-color);
    border: 1px solid var(--viewer-code-border);
    border-radius: var(--viewer-code-radius);
    padding: 1rem 1.1rem;
    margin: 1rem 0;
    overflow-x: auto;
    scrollbar-width: none;
    line-height: 1.7;
}

#viewer-content pre code {
    background-color: transparent;
    color: inherit;
    padding: 0;
    font-size: 0.9rem;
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
    color: var(--viewer-muted-color);
}

/* ===== 图片与视频：轻轻浮动，像被气流托着 ===== */
#viewer-content p img,
#viewer-content p video {
    max-width: 100%;
    border-radius: 14px;
    border: 1px solid var(--viewer-content-border);
    box-shadow: var(--viewer-content-shadow);
    animation: aemeath-float 9s ease-in-out infinite;
    transition: transform var(--viewer-motion-duration) ease;
}

#viewer-content p img:hover,
#viewer-content p video:hover {
    transform: scale(var(--viewer-media-hover-scale));
    animation-play-state: paused;
}

#viewer-content a img {
    border: none;
}

/* ===== 目录 ===== */
#viewer-content .md-toc-content a {
    color: var(--viewer-link-color);
}

#viewer-content > p.md-toc-content:hover {
    background-color: var(--viewer-paragraph-hover-bg);
}

/* ===== 动效 ===== */
/* 雪绒飘荡：背景图永远不会旋转，所以小人始终是正的 */
@keyframes aemeath-drift {
    0% {
        background-position: 4% 6%, 88% 10%, 40% 82%, 70% 62%, 18% 26%, 0 0, 98% 50%;
    }
    25% {
        background-position: 62% 18%, 30% 4%, 8% 40%, 86% 26%, 46% 68%, 0 0, 98% 50%;
    }
    50% {
        background-position: 22% 58%, 70% 46%, 52% 16%, 26% 84%, 80% 88%, 0 0, 98% 50%;
    }
    75% {
        background-position: 78% 76%, 16% 30%, 88% 52%, 44% 34%, 62% 8%, 0 0, 98% 50%;
    }
    100% {
        background-position: 12% 88%, 84% 66%, 34% 74%, 6% 12%, 90% 42%, 0 0, 98% 50%;
    }
}

@keyframes aemeath-shimmer {
    0% {
        background-position: 0 0;
    }
    100% {
        background-position: 100% 0;
    }
}

@keyframes aemeath-breathe {
    0%,
    100% {
        box-shadow: 0 0 0 rgba(var(--viewer-accent-color-R), var(--viewer-accent-color-G), var(--viewer-accent-color-B), 0);
    }
    50% {
        box-shadow: 6px 0 26px rgba(var(--viewer-accent-color-R), var(--viewer-accent-color-G), var(--viewer-accent-color-B), 0.22);
    }
}

@keyframes aemeath-travel {
    0% {
        left: -14%;
        opacity: 0;
    }
    12% {
        opacity: 1;
    }
    88% {
        opacity: 1;
    }
    100% {
        left: 104%;
        opacity: 0;
    }
}

@keyframes aemeath-float {
    0%,
    100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-5px);
    }
}


/* ===== 渲染区背景：立绘 + 飘荡的雪绒（只有 app 内这一格有雪绒） ===== */
/* 必须写成三重类：app 里那条是 Vue scoped 编译出来的
   .viewer-area[data-v-xxxxxxxx]（权重 0,2,0，见 out/renderer/assets/index-*.css），
   普通的 .viewer-area（0,1,0）会被它整条盖掉——背景层、fixed、size 全都落不上，
   结果就是「主题里的雪绒和立绘定位根本不生效」。写三遍同一个类凑到 0,3,0 稳赢，
   而且不去引用那个每次构建都会变的 data-v 散列。打印页/导出HTML 里没有 .viewer-area 这个元素，
   所以这条只在 app 内起作用，不会污染独立文档 */
.viewer-area.viewer-area.viewer-area {
    background-image: var(--viewer-sprite-image),
        var(--viewer-sprite-image),
        var(--viewer-sprite-image),
        var(--viewer-sprite-image),
        var(--viewer-sprite-image),
        var(--viewer-pane-bg-image);
    /* fixed 是「钉在窗口上不随正文滚」，配合 .viewer-area 自己的 overflow 把画裁在这一格里；
       编辑＋渲染并排时，左半边的画面会被这一格自然裁掉，不会飘到编辑器上去 */
    background-attachment: fixed;
    background-repeat: no-repeat;
    background-size: 51px 51px, 68px 68px, 85px 85px, 102px 102px, 119px 119px, cover, auto 92%;
    background-position: 4% 6%, 88% 10%, 40% 82%, 70% 62%, 18% 26%, 0 0, 98% 50%;
    animation: aemeath-drift 54s ease-in-out infinite alternate;
}


/* ===== 独立文档（导出HTML、打印页、设置页示例预览）只铺立绘，不铺雪绒 ===== */
body:has(> #viewer-content) {
    background-repeat: no-repeat;
    background-attachment: fixed;
    background-size: cover, auto 92%;
    background-position: 0 0, 98% 50%;
}

@media print {
    /* 纸上把立绘按页面顶部定位，只出现在第 1 页，别每一页盖一个大图 */
    body:has(> #viewer-content) {
        background-attachment: scroll;
        background-size: cover, auto 76%;
        background-position: 0 0, right 3% top 3%;
    }
}

@media (prefers-reduced-motion: reduce) {
    .viewer-area,
    #viewer-content > h1,
    #viewer-content > blockquote,
    #viewer-content > hr:after,
    #viewer-content p img,
    #viewer-content p video {
        animation: none;
    }
}

`;

// 爱弥斯暗黑版：藏青夜空底，同一套立绘与雪绒，规则与明亮版逐字相同，只有 :root 的取值不一样
export const aemeathDarkViewerTheme = `/*
 * AME 内置预览区主题：aemeath-dark（爱弥斯 暗黑主题）
 *
 * 素材：角色立绘与「飞行雪绒」飞行动画由用户提供，均已 base64 内嵌进本文件（立绘是静态 WebP，
 * 雪绒是8帧动态 WebP；两张图都保留源图自己的 alpha，遮不遮正文交给 --viewer-pane-bg-veil）。
 * 角色素材属第三方作品，安装包对外分发前需要确认授权范围。
 *
 * 暗黑版。角色特征取色：粉发＝强调色，流光冰蓝＝副强调，藏青与金饰边＝代码块和饰线。
 * 背景＝爱弥斯立绘（静态 WebP，base64 直接内嵌）；窗口里飘荡的小人＝「飞行雪绒」8 帧飞行动画
 * （动态 WebP，base64 直接内嵌）。两张图都保持源图自己的 alpha（立绘不透明、雪绒是不透明像素），
 * 遮不遮正文交给 --viewer-pane-bg-veil 那层薄纱调；GIF 只能全透或全不透，存不了半透明，因此转成动态 WebP。
 * 雪绒靠 background-position 位移飘动，背景图永远不带旋转，所以小人方向始终是正的。
 *
 * 立绘浓淡想微调：只改 :root 里 --viewer-pane-bg-veil 那两个 alpha（变大更含蓄、变小更醒目）。
 * 雪绒想关掉：把下面 .viewer-area 那条规则的 animation 与前三行 background-size/position 里的雪绒删掉即可。
 *
 * 背景的三个落点（AME 主题边界：只染渲染区，不染界面）：
 * - app 内渲染区：.viewer-area 那一格（立绘 + 5 只雪绒，钉在窗口上，正文从底下滚过）
 * - 导出PDF打印页 / 导出HTML / 设置页示例预览：都是 body > #viewer-content 的独立文档，
 *   由 body:has(> #viewer-content) 那条铺（只铺立绘，纸上不飘小人）
 * - 应用界面是 body > #app，永远匹配不到上面那条，界面底色不受影响
 */

:root {
    /* 暗色＝夜里起飞的爱弥斯：藏青夜空打底，粉发与冰蓝流光当强调 */
    --viewer-main-color: #ff8fb4;
    --viewer-main-color-R: 255;
    --viewer-main-color-G: 143;
    --viewer-main-color-B: 180;
    --viewer-accent-color: #6ee0ef;
    --viewer-accent-color-R: 110;
    --viewer-accent-color-G: 224;
    --viewer-accent-color-B: 239;
    --viewer-gold-color: #f0c67a;

    --viewer-pane-bg: #111731;
    --viewer-pane-bg-veil: linear-gradient(rgba(17, 23, 49, 0), rgba(17, 23, 49, 0));
    --viewer-pane-bg-image: var(--viewer-pane-bg-veil), url("data:image/webp;base64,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");
    --viewer-sprite-image: url("data:image/webp;base64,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");

    --viewer-content-max-width: 47rem;
    --viewer-content-bg: rgba(17, 23, 49, 0.62);
    --viewer-content-border: rgba(255, 143, 180, 0.20);
    --viewer-content-radius: 22px;
    --viewer-content-shadow: 0 16px 44px rgba(0, 0, 0, 0.42);
    --viewer-text-color: #e4e8f8;
    --viewer-heading-color: #ffd9e6;
    --viewer-muted-color: #96a0c4;
    --viewer-link-color: #ffa8c6;
    --viewer-font-family: 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --viewer-heading-font-family: 'AlibabaPuHuiTi', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --viewer-mono-font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
    --viewer-font-size: 1.02rem;
    --viewer-line-height: 1.95rem;
    --viewer-letter-spacing: 0.01em;
    --viewer-side-padding: 2.2rem;
    --viewer-paragraph-margin: 0.62rem 0;
    --viewer-paragraph-indent: 0;
    --viewer-text-align: left;
    --viewer-paragraph-hover-bg: rgba(255, 143, 180, 0.10);
    --viewer-selection-alpha: 0.32;
    --viewer-heading-weight: bold;
    --viewer-heading-letter-spacing: 0.01em;
    --viewer-heading-align: left;
    --viewer-heading-gradient: linear-gradient(96deg, #ff8fb4 0%, #c9a7f0 48%, #6ee0ef 100%);
    --viewer-heading-margin-top: 2rem;
    --viewer-heading-margin-bottom: 0.85rem;
    --viewer-quote-bg: rgba(255, 143, 180, 0.10);
    --viewer-quote-radius: 14px;
    --viewer-quote-color: inherit;
    --viewer-hr-height: 2px;
    --viewer-hr-background: linear-gradient(90deg, rgba(255, 143, 180, 0), #ff8fb4 22%, #6ee0ef 78%, rgba(110, 224, 239, 0));
    --viewer-table-border: rgba(255, 255, 255, 0.14);
    --viewer-table-head-bg: rgba(110, 224, 239, 0.12);
    --viewer-table-stripe-bg: rgba(255, 255, 255, 0.04);
    --viewer-table-hover-bg: rgba(110, 224, 239, 0.12);
    --viewer-table-radius: 14px;
    --viewer-strong-color: #ffe3ec;
    --viewer-em-color: inherit;
    --viewer-mark-bg: rgba(110, 224, 239, 0.30);
    --viewer-mark-color: #0d1330;
    --viewer-inline-code-color: #ffd0e0;
    --viewer-inline-code-bg: rgba(110, 224, 239, 0.16);
    --viewer-inline-code-radius: 7px;
    --viewer-code-bg: #070c1f;
    --viewer-code-color: #dfe6fb;
    --viewer-code-border: rgba(110, 224, 239, 0.24);
    --viewer-code-radius: 16px;
    --viewer-code-token-comment: #7b85ad;
    --viewer-code-token-keyword: #ff9dbb;
    --viewer-code-token-string: #8fe3f2;
    --viewer-code-token-other: #f0c67a;
    --viewer-motion-duration: 0.28s;
    --viewer-media-hover-scale: 1.02;

    --markdown-alert-note-color: rgba(110, 224, 239, 1);
    --markdown-alert-note-bg-color: rgba(110, 224, 239, 0.10);
    --markdown-alert-tip-color: rgba(255, 143, 180, 1);
    --markdown-alert-tip-bg-color: rgba(255, 143, 180, 0.10);
    --markdown-alert-important-color: rgba(201, 167, 240, 1);
    --markdown-alert-important-bg-color: rgba(201, 167, 240, 0.12);
    --markdown-alert-warning-color: rgba(240, 198, 122, 1);
    --markdown-alert-warning-bg-color: rgba(240, 198, 122, 0.12);
    --markdown-alert-caution-color: rgba(255, 122, 106, 1);
    --markdown-alert-caution-bg-color: rgba(255, 122, 106, 0.12);
}

/* ===== 版面：正文坐在一张半透明卡片上，立绘与雪绒才敢大胆铺在底下 ===== */
#viewer-content {
    max-width: var(--viewer-content-max-width);
    margin: 1.2rem auto;
    box-sizing: border-box;
    background-color: var(--viewer-content-bg);
    border: 1px solid var(--viewer-content-border);
    border-radius: var(--viewer-content-radius);
    box-shadow: var(--viewer-content-shadow);
    color: var(--viewer-text-color);
    font-family: var(--viewer-font-family);
    font-size: var(--viewer-font-size);
    line-height: var(--viewer-line-height);
    letter-spacing: var(--viewer-letter-spacing);
    padding: 2.2rem var(--viewer-side-padding) 2.6rem;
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

/* ===== 选区 ===== */
::selection {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), var(--viewer-selection-alpha));
}

::-moz-selection {
    background-color: rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), var(--viewer-selection-alpha));
}

/* ===== 标题：h1 走粉→紫→冰蓝的流光渐变，h2/h3 挂一道渐变竖条 ===== */
#viewer-content > h1,
#viewer-content > h2,
#viewer-content > h3,
#viewer-content > h4,
#viewer-content > h5,
#viewer-content > h6 {
    color: var(--viewer-heading-color);
    font-family: var(--viewer-heading-font-family);
    font-weight: var(--viewer-heading-weight);
    letter-spacing: var(--viewer-heading-letter-spacing);
    margin-top: var(--viewer-heading-margin-top);
    margin-bottom: var(--viewer-heading-margin-bottom);
    scroll-margin-top: 2rem;
}

#viewer-content > h1 {
    text-align: var(--viewer-heading-align);
    background-image: var(--viewer-heading-gradient);
    background-size: 220% 100%;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    -webkit-text-fill-color: transparent;
    animation: aemeath-shimmer 14s ease-in-out infinite alternate;
}

#viewer-content > h2,
#viewer-content > h3 {
    position: relative;
    padding-left: 0.85rem;
}

#viewer-content > h2:before,
#viewer-content > h3:before {
    content: "";
    position: absolute;
    left: 0;
    top: 0.18em;
    bottom: 0.18em;
    width: 4px;
    border-radius: 4px;
    background-image: var(--viewer-heading-gradient);
    transition: transform var(--viewer-motion-duration) ease;
    transform-origin: top;
}

#viewer-content > h2:hover:before,
#viewer-content > h3:hover:before {
    transform: scaleY(1.16);
}

#viewer-content > h4,
#viewer-content > h5,
#viewer-content > h6 {
    letter-spacing: 0.04em;
}

/* ===== 正文段落 ===== */
#viewer-content > p {
    margin: var(--viewer-paragraph-margin);
    text-indent: var(--viewer-paragraph-indent);
    text-align: var(--viewer-text-align);
    transition: background-color var(--viewer-motion-duration) ease, transform var(--viewer-motion-duration) ease;
    border-radius: 10px;
    padding: 2px 6px;
    margin-left: -6px;
    margin-right: -6px;
}

#viewer-content > p:not(:has(img)):hover {
    background-color: var(--viewer-paragraph-hover-bg);
}

/* ===== 列表：圆点染成冰蓝，序号染成粉 ===== */
#viewer-content > ul,
#viewer-content > ol {
    padding-left: 1.6rem;
    margin: 0.7rem 0;
}

#viewer-content ol li,
#viewer-content ul li {
    padding-left: 0.3rem;
    margin: 0.24rem 0;
}

#viewer-content ul li::marker {
    color: var(--viewer-accent-color);
}

#viewer-content ol li::marker {
    color: var(--viewer-main-color);
    font-weight: bold;
}

#viewer-content li input[type="checkbox"] {
    accent-color: var(--viewer-main-color);
    width: 1.05em;
    height: 1.05em;
}

/* ===== 引用块：会「呼吸」的风口袋 ===== */
#viewer-content > blockquote {
    margin: 1.1rem 0;
    padding: 0.9rem 1.1rem;
    background-color: var(--viewer-quote-bg);
    background-image: linear-gradient(90deg, rgba(var(--viewer-accent-color-R), var(--viewer-accent-color-G), var(--viewer-accent-color-B), 0.10), rgba(255, 255, 255, 0) 62%);
    border-left: 4px solid var(--viewer-accent-color);
    border-radius: var(--viewer-quote-radius);
    color: var(--viewer-quote-color);
    animation: aemeath-breathe 7s ease-in-out infinite;
}

#viewer-content > blockquote > p {
    margin: 0.2rem 0;
}

/* ===== 五种 markdown-alert：颜色跟着角色配色走 ===== */
.markdown-alert {
    border-radius: var(--viewer-quote-radius);
    padding: 0.85rem 1.05rem;
    margin: 1rem 0;
    border-left: 4px solid currentColor;
}

.markdown-alert > :first-child {
    margin-top: 0;
}

.markdown-alert > :last-child {
    margin-bottom: 0;
}

.markdown-alert .markdown-alert-title {
    font-weight: bold;
    letter-spacing: 0.03em;
}

#viewer-content .markdown-alert.markdown-alert-note {
    color: var(--markdown-alert-note-color);
    background-color: var(--markdown-alert-note-bg-color);
}

#viewer-content .markdown-alert.markdown-alert-tip {
    color: var(--markdown-alert-tip-color);
    background-color: var(--markdown-alert-tip-bg-color);
}

#viewer-content .markdown-alert.markdown-alert-important {
    color: var(--markdown-alert-important-color);
    background-color: var(--markdown-alert-important-bg-color);
}

#viewer-content .markdown-alert.markdown-alert-warning {
    color: var(--markdown-alert-warning-color);
    background-color: var(--markdown-alert-warning-bg-color);
}

#viewer-content .markdown-alert.markdown-alert-caution {
    color: var(--markdown-alert-caution-color);
    background-color: var(--markdown-alert-caution-bg-color);
}

/* ===== 分隔线：一道粉蓝渐变线上跑过一粒星芒 ===== */
#viewer-content > hr {
    position: relative;
    height: var(--viewer-hr-height);
    border: none;
    background-image: var(--viewer-hr-background);
    border-radius: 2px;
    margin: 2.1rem 0;
    overflow: hidden;
}

#viewer-content > hr:after {
    content: "";
    position: absolute;
    top: -3px;
    left: -14%;
    width: 90px;
    height: 7px;
    border-radius: 7px;
    background-image: linear-gradient(90deg, rgba(255, 255, 255, 0), var(--viewer-gold-color), rgba(255, 255, 255, 0));
    filter: blur(1.5px);
    animation: aemeath-travel 9s linear infinite;
}

/* ===== 表格：表头一道冰蓝，鼠标经过是青色 wash ===== */
#viewer-content > .table-container table,
#viewer-content > table,
#viewer-content .md-table-fig .md-table {
    border-collapse: collapse;
    width: 100%;
    border-radius: var(--viewer-table-radius);
    overflow: hidden;
    border: 1px solid var(--viewer-table-border);
}

#viewer-content .table-container table thead tr th,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content table th {
    background-color: var(--viewer-table-head-bg);
    color: var(--viewer-heading-color);
    font-family: var(--viewer-heading-font-family);
    letter-spacing: 0.03em;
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
}

#viewer-content .table-container table thead tr th,
#viewer-content .table-container table tbody tr td,
#viewer-content .md-table-fig .md-table thead tr th,
#viewer-content .md-table-fig .md-table tbody tr td,
#viewer-content table th,
#viewer-content table td {
    border: 1px solid var(--viewer-table-border);
    padding: 0.5rem 0.75rem;
    transition: background-color var(--viewer-motion-duration) ease;
}

/* ===== 行内标记 ===== */
#viewer-content strong {
    color: var(--viewer-strong-color);
    text-shadow: 0 0 18px rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.35);
}

#viewer-content em {
    color: var(--viewer-em-color);
}

#viewer-content u {
    text-decoration-color: var(--viewer-accent-color);
    text-underline-offset: 0.22em;
}

#viewer-content p s {
    color: var(--viewer-muted-color);
}

#viewer-content mark {
    background-color: var(--viewer-mark-bg);
    color: var(--viewer-mark-color);
    padding: 0.05em 0.3em;
    border-radius: 5px;
}

#viewer-content a {
    color: var(--viewer-link-color);
    text-decoration: none;
    background-image: linear-gradient(90deg, var(--viewer-main-color), var(--viewer-accent-color));
    background-size: 0 1px;
    background-position: 0 100%;
    background-repeat: no-repeat;
    transition: background-size 0.26s ease, color var(--viewer-motion-duration) ease, text-shadow var(--viewer-motion-duration) ease;
}

#viewer-content a:hover {
    background-size: 100% 1px;
    text-shadow: 0 0 16px rgba(var(--viewer-main-color-R), var(--viewer-main-color-G), var(--viewer-main-color-B), 0.5);
}

/* ===== 行内代码：冰蓝小贴片 ===== */
#viewer-content code {
    font-family: var(--viewer-mono-font-family);
    color: var(--viewer-inline-code-color);
    background-color: var(--viewer-inline-code-bg);
    border-radius: var(--viewer-inline-code-radius);
    padding: 0.1em 0.36em;
    font-size: 0.92em;
    transition: background-color var(--viewer-motion-duration) ease;
}

#viewer-content code:hover {
    background-color: rgba(var(--viewer-accent-color-R), var(--viewer-accent-color-G), var(--viewer-accent-color-B), 0.28);
}

/* ===== 代码块：藏青底＋粉/冰蓝/金三种 token（与角色装束同色） ===== */
#viewer-content pre,
#viewer-content pre[class*="language-"] {
    background-color: var(--viewer-code-bg);
    color: var(--viewer-code-color);
    border: 1px solid var(--viewer-code-border);
    border-radius: var(--viewer-code-radius);
    padding: 1rem 1.1rem;
    margin: 1rem 0;
    overflow-x: auto;
    scrollbar-width: none;
    line-height: 1.7;
}

#viewer-content pre code {
    background-color: transparent;
    color: inherit;
    padding: 0;
    font-size: 0.9rem;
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
    color: var(--viewer-muted-color);
}

/* ===== 图片与视频：轻轻浮动，像被气流托着 ===== */
#viewer-content p img,
#viewer-content p video {
    max-width: 100%;
    border-radius: 14px;
    border: 1px solid var(--viewer-content-border);
    box-shadow: var(--viewer-content-shadow);
    animation: aemeath-float 9s ease-in-out infinite;
    transition: transform var(--viewer-motion-duration) ease;
}

#viewer-content p img:hover,
#viewer-content p video:hover {
    transform: scale(var(--viewer-media-hover-scale));
    animation-play-state: paused;
}

#viewer-content a img {
    border: none;
}

/* ===== 目录 ===== */
#viewer-content .md-toc-content a {
    color: var(--viewer-link-color);
}

#viewer-content > p.md-toc-content:hover {
    background-color: var(--viewer-paragraph-hover-bg);
}

/* ===== 动效 ===== */
/* 雪绒飘荡：背景图永远不会旋转，所以小人始终是正的 */
@keyframes aemeath-drift {
    0% {
        background-position: 4% 6%, 88% 10%, 40% 82%, 70% 62%, 18% 26%, 0 0, 98% 50%;
    }
    25% {
        background-position: 62% 18%, 30% 4%, 8% 40%, 86% 26%, 46% 68%, 0 0, 98% 50%;
    }
    50% {
        background-position: 22% 58%, 70% 46%, 52% 16%, 26% 84%, 80% 88%, 0 0, 98% 50%;
    }
    75% {
        background-position: 78% 76%, 16% 30%, 88% 52%, 44% 34%, 62% 8%, 0 0, 98% 50%;
    }
    100% {
        background-position: 12% 88%, 84% 66%, 34% 74%, 6% 12%, 90% 42%, 0 0, 98% 50%;
    }
}

@keyframes aemeath-shimmer {
    0% {
        background-position: 0 0;
    }
    100% {
        background-position: 100% 0;
    }
}

@keyframes aemeath-breathe {
    0%,
    100% {
        box-shadow: 0 0 0 rgba(var(--viewer-accent-color-R), var(--viewer-accent-color-G), var(--viewer-accent-color-B), 0);
    }
    50% {
        box-shadow: 6px 0 26px rgba(var(--viewer-accent-color-R), var(--viewer-accent-color-G), var(--viewer-accent-color-B), 0.22);
    }
}

@keyframes aemeath-travel {
    0% {
        left: -14%;
        opacity: 0;
    }
    12% {
        opacity: 1;
    }
    88% {
        opacity: 1;
    }
    100% {
        left: 104%;
        opacity: 0;
    }
}

@keyframes aemeath-float {
    0%,
    100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-5px);
    }
}


/* ===== 渲染区背景：立绘 + 飘荡的雪绒（只有 app 内这一格有雪绒） ===== */
/* 必须写成三重类：app 里那条是 Vue scoped 编译出来的
   .viewer-area[data-v-xxxxxxxx]（权重 0,2,0，见 out/renderer/assets/index-*.css），
   普通的 .viewer-area（0,1,0）会被它整条盖掉——背景层、fixed、size 全都落不上，
   结果就是「主题里的雪绒和立绘定位根本不生效」。写三遍同一个类凑到 0,3,0 稳赢，
   而且不去引用那个每次构建都会变的 data-v 散列。打印页/导出HTML 里没有 .viewer-area 这个元素，
   所以这条只在 app 内起作用，不会污染独立文档 */
.viewer-area.viewer-area.viewer-area {
    background-image: var(--viewer-sprite-image),
        var(--viewer-sprite-image),
        var(--viewer-sprite-image),
        var(--viewer-sprite-image),
        var(--viewer-sprite-image),
        var(--viewer-pane-bg-image);
    /* fixed 是「钉在窗口上不随正文滚」，配合 .viewer-area 自己的 overflow 把画裁在这一格里；
       编辑＋渲染并排时，左半边的画面会被这一格自然裁掉，不会飘到编辑器上去 */
    background-attachment: fixed;
    background-repeat: no-repeat;
    background-size: 51px 51px, 68px 68px, 85px 85px, 102px 102px, 119px 119px, cover, auto 92%;
    background-position: 4% 6%, 88% 10%, 40% 82%, 70% 62%, 18% 26%, 0 0, 98% 50%;
    animation: aemeath-drift 54s ease-in-out infinite alternate;
}


/* ===== 独立文档（导出HTML、打印页、设置页示例预览）只铺立绘，不铺雪绒 ===== */
body:has(> #viewer-content) {
    background-repeat: no-repeat;
    background-attachment: fixed;
    background-size: cover, auto 92%;
    background-position: 0 0, 98% 50%;
}

@media print {
    /* 纸上把立绘按页面顶部定位，只出现在第 1 页，别每一页盖一个大图 */
    body:has(> #viewer-content) {
        background-attachment: scroll;
        background-size: cover, auto 76%;
        background-position: 0 0, right 3% top 3%;
    }
}

@media (prefers-reduced-motion: reduce) {
    .viewer-area,
    #viewer-content > h1,
    #viewer-content > blockquote,
    #viewer-content > hr:after,
    #viewer-content p img,
    #viewer-content p video {
        animation: none;
    }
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
    "aemeath": aemeathViewerTheme,
    "aemeath-dark": aemeathDarkViewerTheme,
};
