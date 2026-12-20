import { defineStore } from 'pinia';

export const useSettingsManStore = defineStore("settings-man", {
    state: () => {
        return {
            // 编辑器&渲染器调节相关变量
            editorMode: "mix",   // 编辑器模式，分为预览模式（preview）、编辑模式（edit）和混合模式（mix）
            // 「编辑 → 查找」的信号量：菜单栏每点一次查找就自增，Editor.vue 里的 watch 读它来弹查找框。
            // 用自增而不是布尔开关，是为了连续点两次也能再触发一次（布尔值重复赋值不会触发 watch）
            editorFindWidgetSignal: 0,
            renderDistance: 10,  // Markdown渲染距离
            // quality和performance，performance则是应用虚拟滚动，截取编辑器内部分内容节约性能，但有可能会发生渲染错误
            // quality则是一次性渲染全部内容，虽然耗费更多性能但渲染错误概率明显降低
            renderMode: 'performance',
            userSettings: {},
            lang: 'zh-CN',
        };
    },
    getters: {
        // 「界面字体放大倍数」的规范值：数字输入框存进来的是字符串，先转数字再夹到1~3，填了空或非法值一律按1。
        // 这里不取整，1.5 这样的小数倍是直接支持的。applyUiFontScale() 与 Monaco 补全弹窗的字号换算都读它，
        // 免得两处各写一遍夹取逻辑
        uiFontScale: (state) => {
            let scale = Number(state.userSettings.ui_font_scale);
            if (!Number.isFinite(scale)) {
                scale = 1;
            }
            return Math.min(Math.max(scale, 1), 3);
        },
        // 「主题色」的规范值：设置里存的是 '#rrggbb'，这里只认这个形状，
        // 填空、填脏值（手改过 localStorage 的老配置）一律退回默认的 Vue 绿。
        // applyAmeThemeColor() 读它，设置页的色块预览也读它，免得两处各写一遍校验
        ameThemeColor: (state) => {
            let color = String(state.userSettings.ame_theme_color || "").trim().toLowerCase();
            return /^#[0-9a-f]{6}$/.test(color) ? color : "#42b983";
        },
        // 「界面空白处颜色」的规范值：口径与上面的 ameThemeColor 完全一致（只认 '#rrggbb'，
        // 填空、填脏值一律退回默认的白）。applyUiBlankColor() 与设置页的色块预览都读它
        uiBlankColor: (state) => {
            let color = String(state.userSettings.ui_blank_color || "").trim().toLowerCase();
            return /^#[0-9a-f]{6}$/.test(color) ? color : "#ffffff";
        },
        // 「界面默认文字颜色」的规范值：同上，默认黑色
        uiTextColor: (state) => {
            let color = String(state.userSettings.ui_text_color || "").trim().toLowerCase();
            return /^#[0-9a-f]{6}$/.test(color) ? color : "#000000";
        },
        // 「渲染区字体放大倍数」的规范值：口径和上面那条一样（1~3、支持1.5这样的小数、非法值按1），
        // 但它只管渲染区（#viewer-content 与打印页正文），和界面字体放大倍数互不相干。
        // Viewer.vue 的滑钮、两条导出PDF链路的注入值都读它，免得各处各写一遍夹取逻辑
        viewerFontScale: (state) => {
            let scale = Number(state.userSettings.viewer_font_scale);
            if (!Number.isFinite(scale)) {
                scale = 1;
            }
            return Math.min(Math.max(scale, 1), 3);
        },
    },
    actions: {
        // 更改编辑器显示模式
        changeEditorMode(editorMode) {
            this.editorMode = editorMode;
        },
        // 请求打开当前编辑器的Monaco查找工具栏。预览模式下编辑器整体被预览区盖住
        // （见 WorkspacePage.vue 里的 editor-down），查找框弹出来也看不见点不着，
        // 所以这里先切回编辑模式，再发信号
        showEditorFindWidget() {
            if (this.editorMode === 'preview') {
                this.changeEditorMode('edit');
            }
            this.editorFindWidgetSignal += 1;
        },
        changeUserSettings(userSettingsKV) {
            this.userSettings[userSettingsKV[0]] = userSettingsKV[1];
            localStorage.setItem('userSettings', JSON.stringify(this.userSettings));
            // 设置改完即时生效，主题色、界面两处配色与两个字体放大倍数都是把值写成 <html> 上的CSS变量，不依赖组件重新渲染
            this.applyAmeThemeColor();
            this.applyUiBlankColor();
            this.applyUiTextColor();
            this.applyUiFontScale();
            this.applyViewerFontScale();
        },
        // 把「主题色」写成根节点上的 --main-color 与 --main-color-R/G/B。
        // 拆成四个变量是因为界面里有一批 rgba(...) 用法（悬停底色、发光阴影、虚线框……），
        // 换主题色时只能换色相、透明度必须原样保留，所以把 R/G/B 也单独暴露出去，
        // 那边写 rgba(var(--main-color-R), var(--main-color-G), var(--main-color-B), 原来的透明度)。
        // 整体口径见 assets/base.css 的「主题色」注释块
        applyAmeThemeColor() {
            const color = this.ameThemeColor;
            document.documentElement.style.setProperty('--main-color', color);
            document.documentElement.style.setProperty('--main-color-R', String(parseInt(color.slice(1, 3), 16)));
            document.documentElement.style.setProperty('--main-color-G', String(parseInt(color.slice(3, 5), 16)));
            document.documentElement.style.setProperty('--main-color-B', String(parseInt(color.slice(5, 7), 16)));
        },
        // 把「界面空白处颜色」写成根节点上的 --ui-blank-color。界面里那四条派生变量
        // （中性描边、悬停底色、按压底色、对话框标题那档近黑正文色）都在 assets/base.css 里
        // 由 --ui-blank-color 与 --ui-text-color 用 color-mix 现算，这里只盖这两个源值。
        // 编辑器（Monaco）与渲染区不读这两个变量，口径见 base.css 的注释块
        applyUiBlankColor() {
            document.documentElement.style.setProperty('--ui-blank-color', this.uiBlankColor);
        },
        // 把「界面默认文字颜色」写成根节点上的 --ui-text-color。读它的只有 html/body 的 color
        // 与那四条派生变量，界面里已经写明颜色的文字（各档灰、红蓝提示、主题色高亮）不受影响
        applyUiTextColor() {
            document.documentElement.style.setProperty('--ui-text-color', this.uiTextColor);
        },
        // 把「界面字体放大倍数」写成根节点上的 --ui-font-scale，界面里的字号和配套的尺寸/间距全部按这个变量取宽
        applyUiFontScale() {
            document.documentElement.style.setProperty('--ui-font-scale', String(this.uiFontScale));
        },
        // 把「渲染区字体放大倍数」写成根节点上的 --viewer-font-scale。
        // 必须是CSS变量而不是行内样式：#viewer-content 的正文是 morphdom 整体换掉的，
        // 挂在它身上的行内样式和 scoped 标记都活不过第一帧（见 Viewer.vue 里那条注释）
        applyViewerFontScale() {
            document.documentElement.style.setProperty('--viewer-font-scale', String(this.viewerFontScale));
        },
        // 滑钮拖动过程中走这里：只改内存值并重设CSS变量，让放大实时跟手，
        // 但先不落 localStorage（每帧写盘没必要）。松手时 changeUserSettings 再落盘
        previewViewerFontScale(scale) {
            this.userSettings.viewer_font_scale = scale;
            this.applyViewerFontScale();
        },
        initUserSettings() {
            if (!localStorage.getItem('userSettings')) {
                // 如果刚打开时localStorage没有user settings，则初始化
                this.userSettings = {
                    'ame_theme_color': '#42b983',
                    'ui_blank_color': '#ffffff',
                    'ui_text_color': '#000000',
                    'ame_theme_mode': 'light',
                    'ame_viewer_theme': 'default',
                    'ame_editor_theme': 'vs',
                    'ui_font_scale': 1,
                    'viewer_font_scale': 1,
                    'editor_tab_size': 4,
                    'editor_font_size': 14,
                    'enable_line_num': 'on',
                    'enable_code_fold': 1,
                    'enable_auto_wrap_line': 'on',
                    'enable_auto_closure': 'always',
                    'display_vertical_scrollbar': 'visible',
                    'display_horizon_scrollbar': 'visible',
                    'display_code_scale': 1,
                    'display_editor_animation': 1,
                    'render_mode': 'performance',
                };
                localStorage.setItem('userSettings', JSON.stringify(this.userSettings));
            } else {
                // 如果刚打开时localStorage有user settings，则载入localStorage中的设置
                this.userSettings = JSON.parse(localStorage.getItem('userSettings'));
                // 老用户的userSettings是升级前存下的，里面没有后加的设置项，这里补上默认值
                if (this.userSettings.ui_font_scale === undefined) {
                    this.userSettings.ui_font_scale = 1;
                    localStorage.setItem('userSettings', JSON.stringify(this.userSettings));
                }
                if (this.userSettings.viewer_font_scale === undefined) {
                    this.userSettings.viewer_font_scale = 1;
                    localStorage.setItem('userSettings', JSON.stringify(this.userSettings));
                }
                // ame_theme_color 从第一版起就在这个对象里（当时对应的设置项还没做出来），
                // 但手改过 localStorage 的老配置仍可能缺这一项，这里兜一下
                if (this.userSettings.ame_theme_color === undefined) {
                    this.userSettings.ame_theme_color = '#42b983';
                    localStorage.setItem('userSettings', JSON.stringify(this.userSettings));
                }
                // 「界面空白处颜色」「界面默认文字颜色」是后加的两项，升级前的 localStorage 里没有
                if (this.userSettings.ui_blank_color === undefined) {
                    this.userSettings.ui_blank_color = '#ffffff';
                    localStorage.setItem('userSettings', JSON.stringify(this.userSettings));
                }
                if (this.userSettings.ui_text_color === undefined) {
                    this.userSettings.ui_text_color = '#000000';
                    localStorage.setItem('userSettings', JSON.stringify(this.userSettings));
                }
            }
            this.applyAmeThemeColor();
            this.applyUiBlankColor();
            this.applyUiTextColor();
            this.applyUiFontScale();
            this.applyViewerFontScale();
        },
        forceResetUserSettings() {
            this.userSettings = {
                'ame_theme_color': '#42b983',
                'ui_blank_color': '#ffffff',
                'ui_text_color': '#000000',
                'ame_theme_mode': 'light',
                'ame_viewer_theme': 'default',
                'ame_editor_theme': 'vs',
                'ui_font_scale': 1,
                'viewer_font_scale': 1,
                'editor_tab_size': 4,
                'editor_font_size': 14,
                'enable_line_num': 'on',
                'enable_code_fold': 1,
                'enable_auto_wrap_line': 'on',
                'enable_auto_closure': 'always',
                'display_vertical_scrollbar': 'visible',
                'display_horizon_scrollbar': 'visible',
                'display_code_scale': 1,
                'display_editor_animation': 1,
                'render_mode': 'performance',
            };
            localStorage.setItem('userSettings', JSON.stringify(this.userSettings));
            this.applyAmeThemeColor();
            this.applyUiBlankColor();
            this.applyUiTextColor();
            this.applyUiFontScale();
            this.applyViewerFontScale();
        },

        async initUserSettingsAction() {
            // 初始化语言
            try {
                let lang = await window.loadLangPreload.loadLang();
                this.lang = lang;
                localStorage.setItem('lang', lang);
            } catch (e) {
                console.error(e);
            }
            this.initUserSettings();
        }
    },
});
