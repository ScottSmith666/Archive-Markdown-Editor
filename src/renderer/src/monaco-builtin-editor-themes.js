/**
 * ----内置编辑器主题的集中注册点----
 * 设置里「编辑区主题设置」能选的那 11 个名字里，vs 与 vs-dark 是 Monaco 自带的（随包就注册好了，
 * 不用管），剩下 9 个来自 libs/third_party/monaco-editor-themes，必须先 defineTheme 才能用。
 *
 * 之前这三处各自注册一遍（workspace/Editor.vue、tools/tool-editor-core.js），加设置页就是第四遍，
 * 少注册一个名字就会出现「下拉里选得到、编辑器却回落到默认主题」，所以收到这里来。
 * monaco 的主题表是进程级的，注册一次全都用得上，因此带 once 守卫；
 * 重复 defineTheme 当前正在生效的主题会让 monaco 重刷一次样式，更没必要。
 */
import Themes from "../../../libs/third_party/monaco-editor-themes";

let themesRegistered = false;

/**
 * @param {object} monacoEditorApi monaco.editor 命名空间（Themes.register 要它的 defineTheme）
 */
export const registerBuiltinEditorThemes = (monacoEditorApi) => {
    if (themesRegistered) {
        return;
    }
    themesRegistered = true;

    Themes.register("github-light", Themes.themes.light.github, monacoEditorApi);
    Themes.register("atom-light", Themes.themes.light.atom, monacoEditorApi);
    Themes.register("material-light", Themes.themes.light.material, monacoEditorApi);

    Themes.register("darcula", Themes.themes.dark.darcula, monacoEditorApi);
    Themes.register("material-dark", Themes.themes.dark.material, monacoEditorApi);
    Themes.register("atom-dark", Themes.themes.dark.atom, monacoEditorApi);
    Themes.register("github-dark", Themes.themes.dark.github, monacoEditorApi);
    Themes.register("one-dark-pro", Themes.themes.dark["one-dark-pro"], monacoEditorApi);
    Themes.register("monokai-pro", Themes.themes.dark["monokai-pro"], monacoEditorApi);
};
