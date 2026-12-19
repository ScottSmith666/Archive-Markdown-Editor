import {defineStore} from "pinia";

export const useMainMenuManStore = defineStore("main-menu-man", {
    state: () => {
        return {
            // AME菜单栏相关变量
            fileMenuStyleStatus: false,
            editMenuStyleStatus: false,
            viewMenuStyleStatus: false,
            toolMenuStyleStatus: false,
            helpMenuStyleStatus: false,
            // 「帮助」下拉里的「帮助文档」子菜单开合状态：只有点那一项才展开，不点一直是收起的
            helpDocsMenuStyleStatus: false,
        };
    },
    actions: {
        // 以下是更改App菜单栏相关方法
        // 关闭所有菜单栏下拉
        mainManuAllHide() {
            this.fileMenuStyleStatus = false;
            this.editMenuStyleStatus = false;
            this.viewMenuStyleStatus = false;
            this.toolMenuStyleStatus = false;
            this.helpMenuStyleStatus = false;
            // 子菜单挂在「帮助」下拉里，父级下拉收起来时它也必须跟着收起，否则下次打开「帮助」会残留展开态
            this.helpDocsMenuStyleStatus = false;
        },
        mainManuClick(id) {
            // 先初始化菜单栏下拉
            this.mainManuAllHide();
            // 然后对点击的菜单栏应用显示（true：显示）
            switch (id) {
                case "file":
                    this.fileMenuStyleStatus = true;
                    break;
                case "edit":
                    this.editMenuStyleStatus = true;
                    break;
                case "view":
                    this.viewMenuStyleStatus = true;
                    break;
                case "tool":
                    this.toolMenuStyleStatus = true;
                    break;
                case "help":
                    this.helpMenuStyleStatus = true;
                    break;
            }
        },
        // 「帮助文档」子菜单：点一下展开、再点一下收起。刻意不做 hover 自动展开，
        // 一是用户要求「不点击就不展开」，二是这里面 4 项都是开新标签页的文档，hover 误触代价高
        helpDocsMenuClick() {
            this.helpDocsMenuStyleStatus = !this.helpDocsMenuStyleStatus;
        },
    },
});
