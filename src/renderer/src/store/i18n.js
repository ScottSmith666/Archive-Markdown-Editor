import { defineStore } from 'pinia';

export const useI18nStore = defineStore('i18n',  {
    state: () => {
        return {
            langPackage: {
                "zh-CN": {
                    "footerBar": {
                        "version": '版本',
                        "exporting": '正在导出',
                        "description": '（双击取消导出）',
                    },
                    "menuBar": {
                        "file": {
                            'mainCaption': '文件',
                            'subCaptions': {
                                "new": '新建...',
                                "open": '打开...',
                                "save": '保存',
                                "saveAs": '另存为...',
                                "export": '导出...',
                                "close": '关闭',
                                "exitAME": '退出AME',
                                "fileProperties": '文件属性',
                            },
                        },
                        "edit": {
                            'mainCaption': '编辑',
                            'subCaptions': {
                                "settings": '设置...',
                                "fileEncoding": '文件打开字符集',
"find": '查找',
                            },
                        },
                        "view": {
                            'mainCaption': '视图',
                            'subCaptions': {
                                "viewMode": '预览模式',
                                "editMode": '编辑模式',
                                "mixMode": '混合模式',
                            },
                        },
                        "tools": {
                            'mainCaption': '工具',
                            'subCaptions': {
                                "mdzMediaMan": '本地Mdz媒体管理工具...',
                                "themeEditor": '主题编辑器...',
                                "formulaEditor": 'LaTeX编辑器...',
                                "mermaidEditor": 'Mermaid编辑器...',
                            }
                        },
                        "help": {
                            'mainCaption': '帮助',
                            'subCaptions': {
                                "welcome": '欢迎...',
                                "about": '关于AME...',
                                "helpDocs": '帮助文档',
                                "usage": 'AME使用指南...',
                                "syntax": 'Markdown语法学习...',
                                "latexSyntax": 'LaTeX语法学习...',
                                "mermaidSyntax": 'Mermaid语法学习...',
                                "donate": '打赏...',
                                "officialSite": '官方网站...',
                            },
                        },
                    },
                    "tabBar": {
                        "welcome": '欢迎',
                        "settings": '设置',
                        "about": '关于AME',
                        "usage": 'AME使用指南',
                        "syntax": 'Markdown语法学习',
                        "latexSyntax": 'LaTeX语法学习',
                        "mermaidSyntax": 'Mermaid语法学习',
                        "untitled": '无标题文档',
                    },
                    "contextMenu": {
                        "inViewer": {
                            "copy": '复制',
                        },
                        "inEditor": {
                            "undo": '撤销',
                            "redo": '重做',
                            "pasteMedia": '粘贴多媒体',
                            "addExample": '添加示例语句'
                        },
                    },
                    "viewer": {
                        "fontScale": '渲染区字体放大倍数（拖动右上角滑钮，1~3）',
                    },
                    "dialog": {
                        "activeTip": {
                            "userCancelOpen": '用户已取消打开文件',
                            "repeatOpenForbidden": '禁止重复打开已打开的文件',
                            "fileEncodingSetSuccess": '文件打开字符集已设为：',
                            "fileEncodingSetFailed": '设置文件打开字符集失败：',
"forbiddenCharsInFileName": '文件名内有非法字符 > < : \' | * ?',
                            "unsupportedFileType": '不支持打开这种类型的文件',
                            "fileNotFound": '无法打开不存在的文件',
                            "cancelPasswordInput": '用户已取消输入密码',
                            "cancelExport": '用户已取消导出',
                            "saveFailed": '保存失败，请马上直接关闭文件以回滚到您上次保存的状态',
                            "cannotAddExportMission": '后台仍有导出任务正在运行，无法开始本次的导出任务',
                        },
                        "dragDrop": {
                            "dropToOpen": '拖入文件以打开',
                            "unsupportedFormat": 'AME不支持此格式',
                        },
                        "loading": {
                            "open": '正在打开文件...',
                            "save": '正在保存...',
                        },
                        "openEncMdzPasswordRequired": {
                            "title": '输入密码',
                            "wrongPasswordTitle": '密码错误，请重试',
                            "description": '此文件已加密，需要输入密码查看内容',
                        },
                        "systemDialogOpenFile": '打开文件',
                        "systemDialogImportMdzMedia": '导入媒体文件',
                        "systemDialogChoosePath": {
                            "title": '选择保存路径',
                            "confirmButton": '确定',
                        },
                        "systemDialogSaveMedia": '保存mdz内嵌媒体文件',
                        "saveAs": {
                            "title": '另存为',
                            "saveNamePlaceholder": '保存文件名',
                            "selectOptions": {
                                "mdz": 'Archive MD文件（*.mdz）',
                                "md": 'Markdown文件（*.md）',
                                "txt": '文本文件（*.txt）',
                            },
                            "saveEncodingLabel": '保存文件的字符集编码（仅本次生效，不写入设置）',
"savePathPlaceholder": '保存路径',
                            "savePathChooseButton": '选择...',
                            "attention": '请注意，为防止数据泄露，AME不会以任何方式持久化保存您的密码，请自行牢记密码！如因自身原因密码丢失导致加密mdz文件打不开的，后果自负！' +
                                '建议设置复杂度较高的密码以免被暴力破解！' +
                                '如您想创建无密码的Archive MD文件，则不用输入密码，直接保存即可。',
                            "savePasswordPlaceholder": '输入密码',
                            "savePasswordAgainPlaceholder": '再次输入密码',
                            "cancelButton": '取消',
                            "confirmButton": '保存',
                        },
                        "exportForm": {
                            "title": '导出',
                            "saveAs": '导出为',
                        },
                        "exportPdfForm": {
                            "title": '导出PDF设置',
                            "pageSize": '纸张',
                            "orientation": '方向',
                            "portrait": '纵向',
                            "landscape": '横向',
                            "margins": '页边距',
                            "marginNone": '无',
                            "marginNarrow": '窄',
                            "marginStandard": '标准',
                            "marginWide": '宽',
                            "background": '打印背景色与图片',
                            "footer": '页脚显示日期、标题与页码',
                            "outline": '生成PDF书签大纲',
                            "pageRanges": '页码范围',
                            "pageRangesPlaceholder": '例如 1-5, 8, 11-13；留空为全部',
                            "exportButton": '开始导出',
                            "unsupportedPlatform": '当前系统暂不支持导出PDF',
                            "harmonyTip": 'HarmonyOS 版逐页成像后拼合PDF：文字不可选中与搜索，文件体积也更大；页码范围按排版后的页序取页。',
                        },
                        "fileProperties": {
                            "title": '文件属性',
                            "fileName": '文件名',
                            "filePath": '所在路径',
                            "fileSize": '文件大小',
                            "modifiedTime": '修改时间',
                            "openPathButton": '打开路径',
                            "copyPathButton": '复制路径',
                            "copySuccess": '文件路径已复制到剪贴板',
                            "copyFailed": '复制文件路径失败：',
                            "openPathFailed": '打开文件所在路径失败：',
                            "noPathToOpen": '当前文档还没有保存，没有可查看的文件路径',
                            "statFailed": '读取文件属性失败：',
                        },
                        "saveForm": {
                            "fileNameRequired": '保存失败，请填写文件名！',
                            "forbiddenChars": '保存失败，文件名内含有非法字符 > < : \' | * ?',
                            "savePathRequired": '保存失败，未指定保存路径！',
                            "twicePasswordNotSame": '保存失败，两次输入的密码不一致，请重新输入！',
                        },
                        "saveFileInMdz": {
                            "title": '保存mdz内嵌媒体文件',
                        },
                        "harmonyPerms": {
                            "title": '权限获取',
                            "warning": '由于HarmonyOS权限管理十分严格，为确保软件正常运行，特此请求4个必需权限。',
                            "permList": [
                                '获取剪切板读写权限',
                                '获取Documents目录读写权限',
                                '获取Download目录读写权限',
                                '获取Desktop目录读写权限',
                            ],
                            "confirmButton": '获取必需权限',
                            "settingsButton": '打开系统设置',
                            "settingsTip": 'HarmonyOS的系统授权弹窗只会弹出一次：若之前选择了拒绝，请点下方按钮打开系统设置，在“设置 → 隐私和安全”中手动允许后重试。',
                        },
                        "confirm": {
                            "confirmCloseTab": {
                                "title": '确认关闭',
                                "content": '您计划关闭的页面内容未保存，如果现在关闭则失去该页面所有未保存进度，是否继续关闭？',
                                "cancelButton": '否',
                                "confirmButton": '是',
                            },
                            "confirmQuit": {
                                "title": '确认退出',
                                "content": '您有1个或多个页面的内容未保存，如果现在退出则失去所有未保存进度，是否继续退出？',
                                "cancelButton": '否',
                                "confirmButton": '是',
                            },
                        },
                        "donate": {
                            "title": '打赏',
                            "info": '如果本软件对您有所帮助，不妨请我喝一杯小小的咖啡吧～各位用户的鼎力支持是我完善软件的最大动力:)。',
                            "closeButton": '关闭',
                        },
                    },
                    "settings": {
                        "title": '设置',
                        "attention": '设置更改后即时生效，无需重启应用。',
                        "theme": {
                            "mainCaption": '主题',
                            "subCaptions": {
                                "themeColor": '主题色',
                                "themeMode": '主题模式',
                                "themeModeOptions": ['白昼模式', '夜间模式'],
                                "viewerThemes": '预览区主题设置',
                                "viewerThemePreview": '示例预览（把鼠标移到标题、段落与表格上可看动效）',
                                "editorThemes": '编辑区主题设置',
                                "editorThemePreview": '示例预览（可切换示例语言，主题与「编辑器」各项设置实时生效）',
                                "customViewerThemes": '自定义预览区主题',
                            },
                        },
                        "appearance": {
                            "mainCaption": '外观',
                            "subCaptions": {
                                "themeColor": '主题色（菜单、标签页、按钮、图标等界面配色，不含编辑器与渲染区）',
                                "themeColorOptions": ['Vue 绿（默认）', '海洋蓝', '紫罗兰', '洋红', '珊瑚红', '琥珀橙', '青瓷绿', '石板灰', '自定义'],
                                                                "uiBlankColor": '界面空白处颜色（菜单条、标签栏、弹窗与输入框的底色，不含编辑器与渲染区）',
                                "uiBlankColorOptions": ['白色（默认）', '夜灰（黑夜模式常用底色）', '自定义'],
                                "uiTextColor": '界面默认文字颜色（只作用于未单独指定颜色的文字，不含编辑器与渲染区）',
                                "uiTextColorOptions": ['黑色（默认）', '白色', '自定义'],
                                "uiFontScale": '界面字体放大倍数（1~3，支持1.5等小数）',
                            },
                        },
                        "editor": {
                            "mainCaption": '编辑器',
                            "subCaptions": {
                                "fontSize": '字体大小（px）',
                                "tabSize": '制表符缩进长度',
                                "lineNum": {
                                    "title": '行号',
                                    "options": {
                                        "enable": '开启',
                                        "disable": '关闭',
                                    },
                                },
                                "codeFold": {
                                    "title": '代码折叠',
                                    "options": {
                                        "enable": '开启',
                                        "disable": '关闭',
                                    }
                                },
                                "autoWrap": {
                                    "title": '自动折行',
                                    "options": {
                                        "enable": '开启',
                                        "disable": '关闭',
                                    }
                                },
                                "autoClosure": {
                                    "title": '自动输入闭合引号/括号和成对删除引号/括号',
                                    "options": {
                                        "enable": '开启',
                                        "disable": '关闭',
                                    }
                                },
                                "verticalScrollbarStatus": {
                                    "title": '垂直滚动条状态',
                                    "options": {
                                        "always": '始终显示',
                                        "untilMouseIn": '鼠标移入编辑器时显示',
                                        "hidden": '不显示',
                                    }
                                },
                                "horizonalScrollbarStatus": {
                                    "title": '水平滚动条状态',
                                    "options": {
                                        "always": '始终显示',
                                        "untilMouseIn": '鼠标移入编辑器时显示',
                                        "hidden": '不显示',
                                    }
                                },
                                "codeScale": {
                                    "title": '代码缩略图',
                                    "options": {
                                        "enable": '开启',
                                        "disable": '关闭',
                                    }
                                },
                                "editorAnimation": {
                                    "title": '编辑器动画效果',
                                    "options": {
                                        "enable": '开启',
                                        "disable": '关闭',
                                    }
                                },
                            },
                        },
                        "render": {
                            "mainCaption": '渲染器',
                            "subCaptions": {
                                "renderMode": {
                                    "title": '渲染模式',
                                    "options": {
                                        "performance": '性能模式',
                                        "quality": '质量模式',
                                    }
                                },
                            },
                        },
                        "safe": {
                            "mainCaption": '安全',
                            "subCaptions": {
                                "safeMode": {
                                    "title": '安全模式',
                                    "options": {
                                        "enable": '开启',
                                        "disable": '关闭',
                                    }
                                },
                            },
                        },
                        "resetButton": '重置',
                        "confirmReset": {
                            "question": '确认重置设置？',
                            "yes": '是',
                            "no": '否',
                        },
                    },
                    "welcomePage": {
                        "tabTitle": '欢迎',
                        "subTitle": '简约、美观、功能强大',
                        "start": '开始',
                        "startButtonGroup": {
                            "new": '新建文件...',
                            "open": '打开文件...',
                            "settings": '设置...',
                            "exitAME": '退出AME',
                        },
                        "history": {
                            "title": '历史记录',
                            "describe": '曾打开的文件将显示于此处',
                            "clearButton": '清空'
                        },
                    },
                    "defaultPage": {
                        "activateHotKey": '激活如下所示热键',
                        "motivation": '打开Archive Markdown Editor使用指南',
                    },
                    "toolsPage": {
                        "mdzMediaMan": {
                            "tabTitle": '本地Mdz媒体管理工具',
                            "targetMdz": '选择目标mdz文件',
                            "mediaList": 'Mdz文件中的媒体',
                            "notExistsMdz": '当前未打开mdz文件',
                            "chooseOpenedMdz": '请选择已打开的mdz文件',
                            "cannotShowMediaInMdz": '当前未选择mdz文件，暂无法显示其中的媒体',
                            "mediaFileListed": ['文件', '中的多媒体列举如下'],
                            "searchPlaceholder": '搜索...',
                            "addMedia": '+ 插入媒体至该mdz文件',
                            "searchNoResult": '暂无结果',
                            "deleteConfirm": {
                                "question": '确认删除？',
                                "yes": '是',
                                "no": '否',
                            },
                            "buttonGroup": {
                                "preview": '预览',
                                "copy": '复制',
                                "delete": '删除',
                            },
                            "copyResultPrompt": {
                                "success": '复制成功',
                                "fail": '复制失败: ',
                            },
                        },
                        "preview": {
                            "title": '文件预览器',
                            "saveButton": '保存',
                            "notDirectPreview": ['当前媒体文件不支持直接预览，请另存至本地处理', '或', '以文本形式预览部分内容'],
                        },
                        "themeEditor": {
                            "tabTitle": '主题编辑器',
                            "cssTitle": '主题CSS',
                            "nameTitle": '主题名称',
                            "namePlaceholder": '给这份自定义主题起个英文名',
                            "manageButton": '管理',
                            "saveButton": '保存',
                            "warning": '请及时保存自定义主题样式，如未保存就关闭本页面或退出程序，更改将丢失！',
                            "manageEmpty": '暂无自定义主题',
                            "deleteButton": '删除',
                            "deleteConfirm": {
                                "question": '确认删除？',
                                "yes": '是',
                                "no": '否',
                            },
                            "namePrompt": '请先在右侧填写主题名称',
                            "nameInvalid": '主题名称不合法：只能用字母、数字与 . _ -，且需以字母或数字开头，不超过64个字符',
                            "nameConflict": '主题名称与内置主题撞名，请换一个名字',
                            "loadSuccess": '已载入主题：',
                            "loadFail": '读取主题失败: ',
                            "saveSuccess": '已保存主题：',
                            "saveUpdateSuccess": '已更新主题：',
                            "saveFail": '保存失败: ',
                            "deleteSuccess": '已删除主题：',
                            "deleteFail": '删除失败: ',
                        },
                        "formulaEditor": {
                            "tabTitle": 'LaTeX编辑器',
                            "editorTitle": 'LaTeX源码',
                            "previewTitle": '公式预览',
                            "copyButton": '复制代码',
                            "clearButton": '清空',
                            "emptyPreview": '在左侧输入LaTeX源码，此处将实时渲染公式',
                            "renderError": '渲染出错：',
                            "copyResultPrompt": {
                                "success": '复制成功',
                                "fail": '复制失败: ',
                            },
                        },
                        "mermaidEditor": {
                            "tabTitle": 'Mermaid编辑器',
                            "editorTitle": 'Mermaid源码',
                            "previewTitle": '图表预览',
                            "copyButton": '复制代码',
                            "clearButton": '清空',
                            "emptyPreview": '在左侧输入Mermaid源码，此处将实时渲染图表',
                            "renderError": '图表语法错误：',
                            "copyResultPrompt": {
                                "success": '复制成功',
                                "fail": '复制失败: ',
                            },
                        },
                    },
                    "editorPlace": {
                        "pasteErrorMsg": '计划插入的多媒体文件内部包含敏感符号，请修改文件名后再重新插入',
                    },
                    "renderPlaceholder": 'Markdown渲染区',
                },
                "zh-TW": {
                    "footerBar": {
                        "version": '版本',
                        "exporting": '正在匯出',
                        "description": '（Double click取消匯出）',
                    },
                    "menuBar": {
                        "file": {
                            'mainCaption': '文件',
                            'subCaptions': {
                                "new": '新建...',
                                "open": '打開...',
                                "save": '儲存',
                                "saveAs": '儲存為...',
                                "export": '匯出',
                                "close": '關閉',
                                "exitAME": '退出AME',
                                "fileProperties": '文件屬性',
                            },
                        },
                        "edit": {
                            'mainCaption': '編輯',
                            'subCaptions': {
                                "settings": '設定...',
                                "fileEncoding": '檔案開啟字元集',
"find": '尋找',
                            },
                        },
                        "view": {
                            'mainCaption': '視圖',
                            'subCaptions': {
                                "viewMode": '預覽模式',
                                "editMode": '編輯模式',
                                "mixMode": '混合模式',
                            },
                        },
                        "tools": {
                            'mainCaption': '工具',
                            'subCaptions': {
                                "mdzMediaMan": '本地Mdz媒體管理工具...',
                                "themeEditor": '主題編輯器...',
                                "formulaEditor": 'LaTeX編輯器...',
                                "mermaidEditor": 'Mermaid編輯器...',
                            },
                        },
                        "help": {
                            'mainCaption': '幫助',
                            'subCaptions': {
                                "welcome": '歡迎...',
                                "about": '關於AME...',
                                "helpDocs": '幫助文件',
                                "usage": 'AME使用指南...',
                                "syntax": 'Markdown語法學習...',
                                "latexSyntax": 'LaTeX語法學習...',
                                "mermaidSyntax": 'Mermaid語法學習...',
                                "donate": '打賞...',
                                "officialSite": '官方網站...',
                            },
                        },
                    },
                    "tabBar": {
                        "welcome": '歡迎',
                        "settings": '設定',
                        "about": '關於AME',
                        "usage": 'AME使用指南',
                        "syntax": 'Markdown語法學習',
                        "latexSyntax": 'LaTeX語法學習',
                        "mermaidSyntax": 'Mermaid語法學習',
                        "untitled": '無標題文檔',
                    },
                    "contextMenu": {
                        "inViewer": {
                            "copy": '拷貝',
                        },
                        "inEditor": {
                            "undo": '撤銷',
                            "redo": '重做',
                            "pasteMedia": '貼上多媒體',
                            "addExample": '新增範例語句'
                        },
                    },
                    "viewer": {
                        "fontScale": '渲染區字體放大倍數（拖動右上角滑鈕，1~3）',
                    },
                    "dialog": {
                        "activeTip": {
                            "userCancelOpen": '用戶已取消開啟文件',
                            "repeatOpenForbidden": '禁止重複開啟已開啟的文件',
                            "fileEncodingSetSuccess": '檔案開啟字元集已設為：',
                            "fileEncodingSetFailed": '設定檔案開啟字元集失敗：',
"forbiddenCharsInFileName": '檔案名稱內有非法字符 > < : \' | * ?',
                            "unsupportedFileType": '不支援開啟這種類型的文件',
                            "fileNotFound": '無法開啟不存在的文件',
                            "cancelPasswordInput": '用戶已取消輸入密碼',
                            "saveFailed": '儲存失敗，請馬上直接關閉檔案以回滾到您上次儲存的狀態',
                            "cancelExport": '用戶已取消匯出',
                            "cannotAddExportMission": '後台仍有匯出任務正在執行，無法開始本次的匯出任務',
                        },
                        "dragDrop": {
                            "dropToOpen": '拖入文件以開啟',
                            "unsupportedFormat": 'AME不支援此格式',
                        },
                        "loading": {
                            "open": '正在開啟檔案...',
                            "save": '正在儲存...',
                        },
                        "openEncMdzPasswordRequired": {
                            "title": '輸入密碼',
                            "wrongPasswordTitle": '密碼錯誤，請重試',
                            "description": '此檔案已加密，需要輸入密碼查看內容',
                        },
                        "systemDialogOpenFile": '開啟文件',
                        "systemDialogImportMdzMedia": '導入媒體',
                        "systemDialogChoosePath": {
                            "title": '選擇儲存路徑',
                            "confirmButton": '確認',
                        },
                        "systemDialogSaveMedia": '儲存mdz內嵌媒體',
                        "saveAs": {
                            "title": '另存為',
                            "saveNamePlaceholder": '儲存檔案名稱',
                            "selectOptions": {
                                "mdz": 'Archive MD檔（*.mdz）',
                                "md": 'Markdown檔案（*.md）',
                                "txt": '文字檔（*.txt）',
                            },
                            "saveEncodingLabel": '儲存檔案的字元集編碼（僅本次生效，不寫入設定）',
"savePathPlaceholder": '儲存路徑',
                            "savePathChooseButton": '選擇...',"themeMode": '主題模式',
                            "attention": '請注意，為防止資料洩露，AME不會以任何方式持久化保存您的密碼，請自行牢記密碼！如因自身原因密碼遺失導致加密mdz檔案打不開的，後果自負！' +
                                '建議設定複雜度較高的密碼以免被暴力破解！' +
                                '如您想建立無密碼的Archive MD檔，則不用輸入密碼，直接儲存即可。',
                            "savePasswordPlaceholder": '輸入密碼',
                            "savePasswordAgainPlaceholder": '再次輸入密碼',
                            "cancelButton": '取消',
                            "confirmButton": '儲存',
                        },
                        "exportForm": {
                            "title": '匯出',
                            "saveAs": '匯出為',
                        },
                        "exportPdfForm": {
                            "title": '匯出PDF設定',
                            "pageSize": '紙張',
                            "orientation": '方向',
                            "portrait": '縱向',
                            "landscape": '橫向',
                            "margins": '頁邊距',
                            "marginNone": '無',
                            "marginNarrow": '窄',
                            "marginStandard": '標準',
                            "marginWide": '寬',
                            "background": '列印背景色與圖片',
                            "footer": '頁尾顯示日期、標題與頁碼',
                            "outline": '產生PDF書籤大綱',
                            "pageRanges": '頁碼範圍',
                            "pageRangesPlaceholder": '例如 1-5, 8, 11-13；留空為全部',
                            "exportButton": '開始匯出',
                            "unsupportedPlatform": '目前系統暫不支援匯出PDF',
                            "harmonyTip": 'HarmonyOS 版逐頁成像後拼合PDF：文字不可選取與搜尋，檔案體積也較大；頁碼範圍依排版後的頁序取頁。',
                        },
                        "saveFileInMdz": {
                            "title": '儲存mdz內嵌媒體',
                        },
                        "fileProperties": {
                            "title": '文件屬性',
                            "fileName": '文件名',
                            "filePath": '所在路徑',
                            "fileSize": '文件大小',
                            "modifiedTime": '修改時間',
                            "openPathButton": '打開路徑',
                            "copyPathButton": '複製路徑',
                            "copySuccess": '文件路徑已複製到剪貼簿',
                            "copyFailed": '複製文件路徑失敗：',
                            "openPathFailed": '打開文件所在路徑失敗：',
                            "noPathToOpen": '當前文檔還沒有儲存，沒有可查看的文件路徑',
                            "statFailed": '讀取文件屬性失敗：',
                        },
                        "saveForm": {
                            "fileNameRequired": '儲存失敗，請填寫檔案名稱！',
                            "forbiddenChars": '儲存失敗，檔案名稱內含有非法字符 > < : \' | * ?',
                            "savePathRequired": '儲存失敗，未指定儲存路徑！',
                            "twicePasswordNotSame": '儲存失敗，兩次輸入的密碼不一致，請重新輸入！',
                        },
                        "harmonyPerms": {
                            "title": '權限取得',
                            "warning": '由於HarmonyOS權限管理十分嚴格，為確保軟體正常運作，特此請求4個必需權限。',
                            "permList": [
                                '取得剪貼簿讀寫權限',
                                '取得Documents目錄讀寫權限',
                                '取得Download目錄讀寫權限',
                                '取得Desktop目錄讀寫權限',
                            ],
                            "confirmButton": '取得必需權限',
                            "settingsButton": '開啟系統設定',
                            "settingsTip": 'HarmonyOS的系統授權彈窗只會彈出一次：若之前選擇了拒絕，請點下方按鈕開啟系統設定，在「設定 → 隱私與安全」中手動允許後重試。',
                        },
                        "confirm": {
                            "confirmCloseTab": {
                                "title": '確認關閉',
                                "content": '您計劃關閉的頁面內容未儲存，如果現在關閉則失去該頁面所有未儲存進度，是否繼續關閉？',
                                "cancelButton": '否',
                                "confirmButton": '是',
                            },
                            "confirmQuit": {
                                "title": '確認退出',
                                "content": '您有1個或多個頁面的內容未儲存，如果現在退出則失去所有未儲存進度，是否繼續退出？',
                                "cancelButton": '否',
                                "confirmButton": '是',
                            },
                        },
                        "donate": {
                            "title": '打賞',
                            "info": '如果本軟體對您有幫助，不妨請我喝一杯小小的咖啡吧～各位用戶的鼎力支持是我完善軟體的最大動力:)。',
                            "closeButton": '關閉',
                        },
                    },
                    "settings": {
                        "title": '設定',
                        "attention": '設定變更後即時生效，無需重新啟動應用。',
                        "theme": {
                            "mainCaption": '主題',
                            "subCaptions": {
                                "themeColor": '主題色',
                                "themeMode": '主題模式',
                                "themeModeOptions": ['白昼模式', '夜间模式'],
                                "viewerThemes": '預覽區主題設定',
                                "viewerThemePreview": '範例預覽（把滑鼠移到標題、段落與表格上可看動效）',
                                "editorThemes": '編輯區主題設置',
                                "editorThemePreview": '範例預覽（可切換範例語言，主題與「編輯器」各項設定即時生效）',
                                "customViewerThemes": '自訂預覽區主題',
                            },
                        },
                        "appearance": {
                            "mainCaption": '外觀',
                            "subCaptions": {
                                "themeColor": '主題色（選單、分頁、按鈕、圖示等介面配色，不含編輯器與渲染區）',
                                "themeColorOptions": ['Vue 綠（預設）', '海洋藍', '紫羅蘭', '洋紅', '珊瑚紅', '琥珀橙', '青瓷綠', '石板灰', '自訂'],
                                                                "uiBlankColor": '介面空白處顏色（選單列、分頁列、彈窗與輸入框的底色，不含編輯器與渲染區）',
                                "uiBlankColorOptions": ['白色（預設）', '夜灰（黑夜模式常用底色）', '自訂'],
                                "uiTextColor": '介面預設文字顏色（只作用於未單獨指定顏色的文字，不含編輯器與渲染區）',
                                "uiTextColorOptions": ['黑色（預設）', '白色', '自訂'],
                                "uiFontScale": '介面字體放大倍數（1~3，支援1.5等小數）',
                            },
                        },
                        "editor": {
                            "mainCaption": '編輯器',
                            "subCaptions": {
                                "fontSize": '字體大小（px）',
                                "tabSize": '製表符縮排長度',
                                "lineNum": {
                                    "title": '行號',
                                    "options": {
                                        "enable": '開啟',
                                        "disable": '關閉',
                                    },
                                },
                                "codeFold": {
                                    "title": '程式碼折疊',
                                    "options": {
                                        "enable": '開啟',
                                        "disable": '關閉',
                                    }
                                },
                                "autoWrap": {
                                    "title": '自動折行',
                                    "options": {
                                        "enable": '開啟',
                                        "disable": '關閉',
                                    }
                                },
                                "autoClosure": {
                                    "title": '自動輸入閉合引號/括號和成對刪除引號/括號',
                                    "options": {
                                        "enable": '開啟',
                                        "disable": '關閉',
                                    }
                                },
                                "verticalScrollbarStatus": {
                                    "title": '垂直捲軸狀態',
                                    "options": {
                                        "always": '始終顯示',
                                        "untilMouseIn": '滑鼠移入編輯器時顯示',
                                        "hidden": '不顯示',
                                    }
                                },
                                "horizonalScrollbarStatus": {
                                    "title": '水平捲軸狀態',
                                    "options": {
                                        "always": '始終顯示',
                                        "untilMouseIn": '滑鼠移入編輯器時顯示',
                                        "hidden": '不顯示',
                                    }
                                },
                                "codeScale": {
                                    "title": '程式碼縮圖',
                                    "options": {
                                        "enable": '開啟',
                                        "disable": '關閉',
                                    }
                                },
                                "editorAnimation": {
                                    "title": '編輯器動畫效果',
                                    "options": {
                                        "enable": '開啟',
                                        "disable": '關閉',
                                    }
                                },
                            },
                        },
                        "render": {
                            "mainCaption": '渲染器',
                            "subCaptions": {
                                "renderMode": {
                                    "title": '渲染模式',
                                    "options": {
                                        "performance": '性能模式',
                                        "quality": '品質模式',
                                    }
                                },
                            },
                        },
                        "safe": {
                            "mainCaption": '安全',
                            "subCaptions": {
                                "safeMode": {
                                    "title": '安全模式',
                                    "options": {
                                        "enable": '開啟',
                                        "disable": '關閉',
                                    }
                                },
                            },
                        },
                        "resetButton": '重置',
                        "confirmReset": {
                            "question": '確認重置設定？',
                            "yes": '是',
                            "no": '否',
                        },
                    },
                    "welcomePage": {
                        "tabTitle": '歡迎',
                        "subTitle": '簡約、美觀、功能強大',
                        "start": '開始',
                        "startButtonGroup": {
                            "new": '新建檔案...',
                            "open": '開啟檔案...',
                            "settings": '設定...',
                            "exitAME": '退出AME',
                        },
                        "history": {
                            "title": '歷史記錄',
                            "describe": '曾開啟的檔案將顯示於此處',
                            "clearButton": '清空'
                        },
                    },
                    "defaultPage": {
                        "activateHotKey": '啟動如下所示熱鍵',
                        "motivation": '開啟Archive Markdown Editor使用指南',
                    },
                    "toolsPage": {
                        "mdzMediaMan": {
                            "tabTitle": '本地Mdz媒體管理工具',
                            "targetMdz": '選擇目標mdz檔案',
                            "mediaList": 'Mdz檔案中的媒體',
                            "notExistsMdz": '目前未開啟mdz檔案',
                            "chooseOpenedMdz": '請選擇已開啟的mdz檔案',
                            "cannotShowMediaInMdz": '目前未選擇mdz檔案，暫無法顯示其中的媒體',
                            "mediaFileListed": ['檔案', '中的多媒體列舉如下'],
                            "searchPlaceholder": '搜尋...',
                            "addMedia": '+ 插入媒體至該mdz檔案',
                            "searchNoResult": '暫無結果',
                            "deleteConfirm": {
                                "question": '確認刪除？',
                                "yes": '是',
                                "no": '否',
                            },
                            "buttonGroup": {
                                "preview": '預覽',
                                "copy": '拷貝',
                                "delete": '删除',
                            },
                            "copyResultPrompt": {
                                "success": '拷貝成功',
                                "fail": '拷貝失敗: ',
                            },
                        },
                        "preview": {
                            "title": '檔案預覽器',
                            "saveButton": '儲存',
                            "notDirectPreview": ['目前媒體不支援直接預覽，請另存至本地處理', '或', '以文字形式預覽部分內容'],
                        },
                        "themeEditor": {
                            "tabTitle": '主題編輯器',
                            "cssTitle": '主題CSS',
                            "nameTitle": '主題名稱',
                            "namePlaceholder": '為這份自訂主題取個英文名',
                            "manageButton": '管理',
                            "saveButton": '儲存',
                            "warning": '請及時儲存自訂主題樣式，如未儲存就關閉本頁或退出程式，變更將遺失！',
                            "manageEmpty": '尚無自訂主題',
                            "deleteButton": '刪除',
                            "deleteConfirm": {
                                "question": '確認刪除？',
                                "yes": '是',
                                "no": '否',
                            },
                            "namePrompt": '請先在右側填寫主題名稱',
                            "nameInvalid": '主題名稱不合法：僅可使用字母、數字與 . _ -，且需以字母或數字開頭，不超過64個字元',
                            "nameConflict": '主題名稱與內建主題撞名，請換一個名稱',
                            "loadSuccess": '已載入主題：',
                            "loadFail": '讀取主題失敗: ',
                            "saveSuccess": '已儲存主題：',
                            "saveUpdateSuccess": '已更新主題：',
                            "saveFail": '儲存失敗: ',
                            "deleteSuccess": '已刪除主題：',
                            "deleteFail": '刪除失敗: ',
                        },
                        "formulaEditor": {
                            "tabTitle": 'LaTeX編輯器',
                            "editorTitle": 'LaTeX原始碼',
                            "previewTitle": '公式預覽',
                            "copyButton": '拷貝原始碼',
                            "clearButton": '清空',
                            "emptyPreview": '在左側輸入LaTeX原始碼，此處將即時渲染公式',
                            "renderError": '渲染錯誤：',
                            "copyResultPrompt": {
                                "success": '拷貝成功',
                                "fail": '拷貝失敗: ',
                            },
                        },
                        "mermaidEditor": {
                            "tabTitle": 'Mermaid編輯器',
                            "editorTitle": 'Mermaid原始碼',
                            "previewTitle": '圖表預覽',
                            "copyButton": '拷貝原始碼',
                            "clearButton": '清空',
                            "emptyPreview": '在左側輸入Mermaid原始碼，此處將即時渲染圖表',
                            "renderError": '圖表語法錯誤：',
                            "copyResultPrompt": {
                                "success": '拷貝成功',
                                "fail": '拷貝失敗: ',
                            },
                        },
                    },
                    "editorPlace": {
                        "pasteErrorMsg": '計劃插入的多媒體文件內部包含敏感符號，請修改檔案名稱後再重新插入',
                    },
                    "renderPlaceholder": 'Markdown渲染區',
                },
                "en": {
                    "footerBar": {
                        "version": 'Version ',
                        "exporting": 'Exporting ',
                        "description": ' (Double click to terminate export)',
                    },
                    "menuBar": {
                        "file": {
                            'mainCaption': 'File',
                            'subCaptions': {
                                "new": 'New File...',
                                "open": 'Open...',
                                "save": 'Save',
                                "saveAs": 'Save As...',
                                "export": 'Export...',
                                "close": 'Close',
                                "exitAME": 'Exit AME',
                                "fileProperties": 'File Properties',
                            },
                        },
                        "edit": {
                            'mainCaption': 'Edit',
                            'subCaptions': {
                                "settings": 'Settings...',
                                "fileEncoding": 'File Open Encoding',
"find": 'Find',
                            },
                        },
                        "view": {
                            'mainCaption': 'View',
                            'subCaptions': {
                                "viewMode": 'View Mode',
                                "editMode": 'Edit Mode',
                                "mixMode": 'Mix Mode',
                            },
                        },
                        "tools": {
                            'mainCaption': 'Tools',
                            'subCaptions': {
                                "mdzMediaMan": 'Local Mdz MediaMan Tool...',
                                "themeEditor": 'Theme Editor...',
                                "formulaEditor": 'LaTeX Editor...',
                                "mermaidEditor": 'Mermaid Editor...',
                            },
                        },
                        "help": {
                            'mainCaption': 'Help',
                            'subCaptions': {
                                "welcome": 'Welcome...',
                                "about": 'About AME...',
                                "helpDocs": 'Documentation',
                                "usage": 'AME User Guide...',
                                "syntax": 'Markdown Learning...',
                                "latexSyntax": 'LaTeX Learning...',
                                "mermaidSyntax": 'Mermaid Learning...',
                                "donate": 'Donate...',
                                "officialSite": 'Official Site...',
                            },
                        },
                    },
                    "tabBar": {
                        "welcome": 'Welcome',
                        "settings": 'Settings',
                        "about": 'About',
                        "usage": 'AME User Guide',
                        "syntax": 'Markdown Learning',
                        "latexSyntax": 'LaTeX Learning',
                        "mermaidSyntax": 'Mermaid Learning',
                        "untitled": 'Untitled',
                    },
                    "contextMenu": {
                        "inViewer": {
                            "copy": 'Copy',
                        },
                        "inEditor": {
                            "undo": 'Undo',
                            "redo": 'Redo',
                            "pasteMedia": 'Paste Media',
                            "addExample": 'Add Example'
                        },
                    },
                    "viewer": {
                        "fontScale": 'Viewer font scale (drag the top-right slider, 1-3)',
                    },
                    "dialog": {
                        "activeTip": {
                            "userCancelOpen": 'The user has canceled opening the file',
                            "cancelExport": 'The user has canceled exporting',
                            "repeatOpenForbidden": 'Prevent opening an already opened file again',
                            "fileEncodingSetSuccess": 'File open encoding is now: ',
                            "fileEncodingSetFailed": 'Failed to set the file open encoding: ',
"forbiddenCharsInFileName": 'The filename contains illegal characters > < : \' | * ?',
                            "unsupportedFileType": 'This type of file is not supported',
                            "fileNotFound": 'Unable to open a file that does not exist',
                            "cancelPasswordInput": 'The user has cancelled entering a password',
                            "saveFailed": 'Saving failed! Please close the file immediately to revert to your last saved state',
                            "cannotAddExportMission": 'An export task is ran in the background, so this task cannot be started.',
                        },
                        "dragDrop": {
                            "dropToOpen": 'Drop a file to open it',
                            "unsupportedFormat": 'AME does not support this format',
                        },
                        "loading": {
                            "open": 'Opening...',
                            "save": 'Saving...',
                        },
                        "openEncMdzPasswordRequired": {
                            "title": 'Enter password',
                            "wrongPasswordTitle": 'Incorrect password! Try again!',
                            "description": 'Encrypted mdz file, password required!',
                        },
                        "systemDialogOpenFile": 'Open',
                        "systemDialogImportMdzMedia": 'Import Media File',
                        "systemDialogChoosePath": {
                            "title": 'Choose the save path',
                            "confirmButton": 'OK',
                        },
                        "systemDialogSaveMedia": 'Save mdz embedded media files',
                        "saveAs": {
                            "title": 'Save As',
                            "saveNamePlaceholder": 'File Name',
                            "selectOptions": {
                                "mdz": 'Archive MD File（*.mdz）',
                                "md": 'Markdown File（*.md）',
                                "txt": 'Text File（*.txt）',
                            },
                            "saveEncodingLabel": 'File encoding (this save only, not stored in settings)',
"savePathPlaceholder": 'Save Path',
                            "savePathChooseButton": 'Browse...',
                            "attention": 'ATTENTION! To prevent data leakage, AME will NOT persistently store your password in any way. Please remember your password! If you lose your password due to your own reasons and the encrypted .mdz file cannot be opened, you will be solely responsible for the consequences! ' +
                                'We recommend setting a STRONG password to prevent brute-force attacks! ' +
                                'If you want to create a passwordless Archive MD file, you don\'t need to enter a password; just save it directly.',
                            "savePasswordPlaceholder": 'Enter Password',
                            "savePasswordAgainPlaceholder": 'Enter Password Again',
                            "cancelButton": 'Cancel',
                            "confirmButton": 'Save',
                        },
                        "exportForm": {
                            "title": 'Export',
                            "saveAs": '',
                        },
                        "exportPdfForm": {
                            "title": 'PDF Export Settings',
                            "pageSize": 'Paper',
                            "orientation": 'Orientation',
                            "portrait": 'Portrait',
                            "landscape": 'Landscape',
                            "margins": 'Margins',
                            "marginNone": 'None',
                            "marginNarrow": 'Narrow',
                            "marginStandard": 'Standard',
                            "marginWide": 'Wide',
                            "background": 'Print background colors and images',
                            "footer": 'Show date, title and page number in footer',
                            "outline": 'Generate PDF outline bookmarks',
                            "pageRanges": 'Pages',
                            "pageRangesPlaceholder": 'e.g. 1-5, 8, 11-13; blank for all',
                            "exportButton": 'Proceed',
                            "unsupportedPlatform": 'PDF export is not supported on this platform',
                            "harmonyTip": 'On HarmonyOS the PDF is assembled from per-page images: text is not selectable or searchable, and files are larger. Page numbers refer to the laid-out pages.',
                        },
                        "saveFileInMdz": {
                            "title": 'Save mdz embedded media files as',
                        },
                        "fileProperties": {
                            "title": 'File Properties',
                            "fileName": 'File Name',
                            "filePath": 'Location',
                            "fileSize": 'File Size',
                            "modifiedTime": 'Modified Time',
                            "openPathButton": 'Open Path',
                            "copyPathButton": 'Copy Path',
                            "copySuccess": 'File path copied to clipboard',
                            "copyFailed": 'Failed to copy file path: ',
                            "openPathFailed": 'Failed to open the file location: ',
                            "noPathToOpen": 'This document has not been saved yet, so there is no file path to show',
                            "statFailed": 'Failed to read file properties: ',
                        },
                        "saveForm": {
                            "fileNameRequired": 'Save failed. File name required.',
                            "forbiddenChars": 'Failed. File name contains illegal chars > < : \' | * ?',
                            "savePathRequired": 'Failed. Save path required.',
                            "twicePasswordNotSame": 'Failed. Two passwords do not match. Please re-enter.',
                        },
                        "harmonyPerms": {
                            "title": 'Request Permissions',
                            "warning": 'HarmonyOS manages permissions very strictly. To keep AME running properly, 4 required permissions are requested here.',
                            "permList": [
                                'Read and write the clipboard',
                                'Read and write the Documents directory',
                                'Read and write the Download directory',
                                'Read and write the Desktop directory',
                            ],
                            "confirmButton": 'Grant Required Permissions',
                            "settingsButton": 'Open System Settings',
                            "settingsTip": 'The HarmonyOS authorization dialog pops up only once. If you chose Deny before, click the button below to open System Settings and allow them manually under "Settings -> Privacy & Security", then try again.',
                        },
                        "confirm": {
                            "confirmCloseTab": {
                                "title": 'Confirm Close',
                                "content": 'The page content you plan to close has not been saved. If you close it now, you will lose all the unsaved progress on this page. Do you want to continue closing?',
                                "cancelButton": 'Cancel',
                                "confirmButton": 'Continue',
                            },
                            "confirmQuit": {
                                "title": 'Confirm Quit',
                                "content": 'You have one or more pages of unsaved content. If you exit now, you will lose all unsaved progress. Do you want to continue exiting?',
                                "cancelButton": 'Cancel',
                                "confirmButton": 'Continue',
                            },
                        },
                        "donate": {
                            "title": 'Donate',
                            "info": 'If this software has been helpful to you, how about buying me a small cup of coffee? Your support is my greatest motivation to improve the software :).',
                            "closeButton": 'Close',
                        },
                    },
                    "settings": {
                        "title": 'Settings',
                        "attention": 'Settings changes take effect immediately without requiring an application restart.',
                        "theme": {
                            "mainCaption": 'Themes',
                            "subCaptions": {
                                "themeColor": 'Set Theme Color',
                                "themeMode": 'Theme Mode',
                                "themeModeOptions": ['Light Mode', 'Dark Mode'],
                                "viewerThemes": 'Set Viewer Theme',
                                "viewerThemePreview": 'Sample preview (hover headings, paragraphs and tables for the motion)',
                                "editorThemes": 'Set Editor Theme',
                                "editorThemePreview": 'Sample preview (switch sample language; theme and Editor settings apply live)',
                                "customViewerThemes": 'Customize Viewer Theme',
                            },
                        },
                        "appearance": {
                            "mainCaption": 'Appearance',
                            "subCaptions": {
                                "themeColor": 'Theme Color (menus, tabs, buttons and icons; editor & viewer excluded)',
                                "themeColorOptions": ['Vue Green (Default)', 'Ocean Blue', 'Violet', 'Magenta', 'Coral Red', 'Amber', 'Celadon', 'Slate Gray', 'Custom'],
                                                                "uiBlankColor": 'UI Blank Area Color (menu bar, tab bar, dialogs and inputs; editor & viewer excluded)',
                                "uiBlankColorOptions": ['White (Default)', 'Night Gray (Dark-Mode Backdrop)', 'Custom'],
                                "uiTextColor": 'UI Default Text Color (only text without an explicit color; editor & viewer excluded)',
                                "uiTextColorOptions": ['Black (Default)', 'White', 'Custom'],
                                "uiFontScale": 'UI Font Scale (1-3, decimals such as 1.5 supported)',
                            },
                        },
                        "editor": {
                            "mainCaption": 'Editor',
                            "subCaptions": {
                                "fontSize": 'Fontsize (px)',
                                "tabSize": 'Tab Size',
                                "lineNum": {
                                    "title": 'Line Numbers',
                                    "options": {
                                        "enable": 'Enable',
                                        "disable": 'Disable',
                                    },
                                },
                                "codeFold": {
                                    "title": 'Code Folding',
                                    "options": {
                                        "enable": 'Enable',
                                        "disable": 'Disable',
                                    }
                                },
                                "autoWrap": {
                                    "title": 'Automatic Line Wrapping',
                                    "options": {
                                        "enable": 'Enable',
                                        "disable": 'Disable',
                                    }
                                },
                                "autoClosure": {
                                    "title": 'Automatically Closure quotation marks/parentheses',
                                    "options": {
                                        "enable": 'Enable',
                                        "disable": 'Disable',
                                    }
                                },
                                "verticalScrollbarStatus": {
                                    "title": 'Vertical Scroll Bar Status',
                                    "options": {
                                        "always": 'Always showing',
                                        "untilMouseIn": 'Until mouse hovers over the editor',
                                        "hidden": 'Hidden',
                                    }
                                },
                                "horizonalScrollbarStatus": {
                                    "title": 'Horizontal Scroll Bar Status',
                                    "options": {
                                        "always": 'Always showing',
                                        "untilMouseIn": 'Until mouse hovers over the editor',
                                        "hidden": 'Hidden',
                                    }
                                },
                                "codeScale": {
                                    "title": 'Code thumbnail',
                                    "options": {
                                        "enable": 'Enable',
                                        "disable": 'Disable',
                                    }
                                },
                                "editorAnimation": {
                                    "title": 'Editor Animation Effects',
                                    "options": {
                                        "enable": 'Enable',
                                        "disable": 'Disable',
                                    }
                                },
                            },
                        },
                        "render": {
                            "mainCaption": 'Render',
                            "subCaptions": {
                                "renderMode": {
                                    "title": 'Rendering Mode',
                                    "options": {
                                        "performance": 'Performance',
                                        "quality": 'Quality',
                                    }
                                },
                            },
                        },
                        "safe": {
                            "mainCaption": 'Safety',
                            "subCaptions": {
                                "safeMode": {
                                    "title": 'Safe Mode',
                                    "options": {
                                        "enable": 'Enable',
                                        "disable": 'Disable',
                                    }
                                },
                            },
                        },
                        "resetButton": 'Reset',
                        "confirmReset": {
                            "question": 'Confirm reset？',
                            "yes": 'Yes',
                            "no": 'No',
                        },
                    },
                    "welcomePage": {
                        "tabTitle": 'Welcome',
                        "subTitle": 'Simple, beautiful, and powerful',
                        "start": 'Start',
                        "startButtonGroup": {
                            "new": 'New File...',
                            "open": 'Open File...',
                            "settings": 'Settings...',
                            "exitAME": 'Exit AME',
                        },
                        "history": {
                            "title": 'History',
                            "describe": 'Previously opened files will be displayed here',
                            "clearButton": 'Clear'
                        },
                    },
                    "defaultPage": {
                        "activateHotKey": 'Activate the hotkey shown below',
                        "motivation": 'To open Archive Markdown Editor User Guide',
                    },
                    "toolsPage": {
                        "mdzMediaMan": {
                            "tabTitle": 'Local Mdz MediaMan Tool',
                            "targetMdz": 'Select the Target mdz File',
                            "mediaList": 'Media in mdz file',
                            "notExistsMdz": 'No mdz files are currently open',
                            "chooseOpenedMdz": 'Please select an open mdz file',
                            "cannotShowMediaInMdz": 'Currently, no mdz file is selected, so the media within it cannot be displayed.',
                            "mediaFileListed": ['The media files in ', 'are listed below'],
                            "searchPlaceholder": 'Search...',
                            "addMedia": '+ Insert Media Into Mdz',
                            "searchNoResult": 'No result(s)',
                            "deleteConfirm": {
                                "question": 'Confirm delete?',
                                "yes": 'Yes',
                                "no": 'No',
                            },
                            "buttonGroup": {
                                "preview": 'Preview',
                                "copy": 'Copy',
                                "delete": 'Delete',
                            },
                            "copyResultPrompt": {
                                "success": 'Copy Successfully',
                                "fail": 'Copy Failed: ',
                            },
                        },
                        "preview": {
                            "title": 'File Reader',
                            "saveButton": 'Save As',
                            "notDirectPreview": ['The current media file does not support direct preview; please save it locally for processing.', 'Or ', 'preview part of the content in text format'],
                        },
                        "themeEditor": {
                            "tabTitle": 'Theme Editor',
                            "cssTitle": 'Theme CSS',
                            "nameTitle": 'Theme Name',
                            "namePlaceholder": 'Name this custom theme in English',
                            "manageButton": 'Manage',
                            "saveButton": 'Save',
                            "warning": 'Save your custom theme in time. Unsaved changes are lost once this page is closed or AME quits!',
                            "manageEmpty": 'No custom themes yet',
                            "deleteButton": 'Delete',
                            "deleteConfirm": {
                                "question": 'Delete it?',
                                "yes": 'Yes',
                                "no": 'No',
                            },
                            "namePrompt": 'Please fill in a theme name on the right first',
                            "nameInvalid": 'Invalid theme name: letters, digits and . _ - only, must start with a letter or digit, 64 characters at most',
                            "nameConflict": 'This name is taken by a built-in theme, please pick another',
                            "loadSuccess": 'Theme loaded: ',
                            "loadFail": 'Failed to read theme: ',
                            "saveSuccess": 'Theme saved: ',
                            "saveUpdateSuccess": 'Theme updated: ',
                            "saveFail": 'Failed to save: ',
                            "deleteSuccess": 'Theme deleted: ',
                            "deleteFail": 'Failed to delete: ',
                        },
                        "formulaEditor": {
                            "tabTitle": 'LaTeX Editor',
                            "editorTitle": 'LaTeX Source',
                            "previewTitle": 'Formula Preview',
                            "copyButton": 'Copy Code',
                            "clearButton": 'Clear',
                            "emptyPreview": 'Type LaTeX source on the left, and formulas will be rendered here in real time',
                            "renderError": 'Render Error: ',
                            "copyResultPrompt": {
                                "success": 'Copy Successfully',
                                "fail": 'Copy Failed: ',
                            },
                        },
                        "mermaidEditor": {
                            "tabTitle": 'Mermaid Editor',
                            "editorTitle": 'Mermaid Source',
                            "previewTitle": 'Diagram Preview',
                            "copyButton": 'Copy Code',
                            "clearButton": 'Clear',
                            "emptyPreview": 'Type Mermaid source on the left, and diagrams will be rendered here in real time',
                            "renderError": 'Diagram Syntax Error: ',
                            "copyResultPrompt": {
                                "success": 'Copy Successfully',
                                "fail": 'Copy Failed: ',
                            },
                        },
                    },
                    "editorPlace": {
                        "pasteErrorMsg": 'The multimedia file contains sensitive characters. Please rename the file.',
                    },
                    "renderPlaceholder": 'Markdown Rendering Area',
                },
            },
        };
    }
});
