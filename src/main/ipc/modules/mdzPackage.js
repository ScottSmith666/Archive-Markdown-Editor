import fs from "fs";
import path from "path";
import {rm} from "fs/promises";
import {copyFolderOnHarmony, execCommand} from "./common";
import {mdzUtils} from "./env";

// ===== mdz 包格式与解包辅助层 =====
// mdz 的目录结构与「怎么把包摊开在磁盘上」都收在这里，供 fileIpc / mdzIpc 共用。
// MDZ_WORK_DIR_PREFIX、MDZ_STAGE_DIR 与 findMdzContentsDir 只被本模块的解包流程用到，不导出。

// ===== mdz 包格式常量与解包辅助层 =====
// mdz 内部结构（名称全部固定，与外层 mdz 文件名无关，因此用文件管理器重命名 mdz 后依然能打开）：
//   <mdz所在目录>/._mdz_content.<mdz文件名去ext>/mdz_contents/content.md    主 Markdown
//   <mdz所在目录>/._mdz_content.<mdz文件名去ext>/mdz_contents/media_src/*   包内多媒体文件
// 解包目录名由“当前”mdz 文件名派生，所以渲染端的 $MDZ_MEDIA 路径也跟随重命名自动生效。
export const pathExists = async (targetPath) => {
    try {
        await fs.promises.access(targetPath);
        return true;
    } catch (e) {
        return false;
    }
};

const MDZ_WORK_DIR_PREFIX = "._mdz_content.";
export const MDZ_CONTENTS_DIR = "mdz_contents";
export const MDZ_MEDIA_DIR = "media_src";
export const MDZ_MAIN_MD_NAME = "content.md";
const MDZ_STAGE_DIR = ".ame_mdz_stage";  // 解压暂存目录，仅解压瞬间存在，随后搬移并删除
export const MDZ_CACHE_EXT = ".mdzcache";  // “保存”就地覆盖时的原包留底扩展名，仅在压缩成功前存在

export const mdzWorkDirPath = (dirPath, pureFileName) => dirPath + path.sep + MDZ_WORK_DIR_PREFIX + pureFileName;

// 在解压结果里定位 mdz_contents 目录（包内可能带一层顶层目录，也可能不带）
const findMdzContentsDir = async (rootPath) => {
    const candidates = [path.join(rootPath, MDZ_CONTENTS_DIR)];
    for (const entry of await fs.promises.readdir(rootPath, {withFileTypes: true})) {
        if (entry.isDirectory()) {
            candidates.push(path.join(rootPath, entry.name, MDZ_CONTENTS_DIR));
        }
    }
    for (const candidate of candidates) {
        try {
            if ((await fs.promises.stat(candidate)).isDirectory()) return candidate;
        } catch (e) {
            // 该候选路径不存在，继续尝试下一个
        }
    }
    return "";
};

// 定位包内主 md：优先固定名 content.md；为兼容历史 mdz 包（内部 md 名曾要求等于 mdz 文件名），
// 回退取 mdz_contents 下第一个 .md 文件
export const findMdzMainMdPath = async (contentsDir) => {
    const fixedPath = path.join(contentsDir, MDZ_MAIN_MD_NAME);
    try {
        if ((await fs.promises.stat(fixedPath)).isFile()) return fixedPath;
    } catch (e) {
        // 没有 content.md，走下面的历史包回退逻辑
    }
    const mdNames = (await fs.promises.readdir(contentsDir))
        .filter((name) => name.toLowerCase().endsWith(".md"))
        .sort();
    if (mdNames.length === 0) {
        // 文案沿用 strerror 风格的 "No such file or directory"，以命中上层 FILE_NOT_FOUND 判断
        throw new Error(`ENOENT: No such file or directory, open '${fixedPath}'`);
    }
    return path.join(contentsDir, mdNames[0]);
};

// 解压 mdz 到暂存目录，并把内容根归一化到 "._mdz_content.<当前mdz文件名去ext>"，返回主 md 的真实路径
export const extractMdzContent = async (filePath, dirPath, pureFileName, password) => {
    const workDir = mdzWorkDirPath(dirPath, pureFileName);
    const stageDir = dirPath + path.sep + MDZ_STAGE_DIR;
    await rm(stageDir, {recursive: true, force: true});
    let contentRoot = "";
    try {
        await mdzUtils.genOrDecompressMdz(filePath, stageDir, "decompress", "", password);
        const contentsDir = await findMdzContentsDir(stageDir);
        contentRoot = contentsDir ? path.dirname(contentsDir) : "";
    } catch (e) {
        await rm(stageDir, {recursive: true, force: true});
        throw e;
    }
    if (!contentRoot) {
        await rm(stageDir, {recursive: true, force: true});
        // 文案沿用 strerror 风格的 "No such file or directory"，以命中上层 FILE_NOT_FOUND 判断
        throw new Error(`ENOENT: No such file or directory, open '${path.join(workDir, MDZ_CONTENTS_DIR)}'`);
    }
    try {
        if (await pathExists(workDir)) {
            // 工作目录已存在（可能含有尚未压缩进包的新导入媒体）：合并覆盖，不丢弃多余文件
            if (process.platform === 'openharmony') {
                await copyFolderOnHarmony(contentRoot, workDir);
            } else {
                await fs.promises.cp(contentRoot, workDir, {recursive: true});
            }
        } else {
            await fs.promises.rename(contentRoot, workDir);
        }
    } finally {
        await rm(stageDir, {recursive: true, force: true});
    }
    if (process.platform === "win32") {
        // Windows平台运行 attrib +h "X:/path/to/folder" 命令隐藏文件夹
        await execCommand(`attrib +h "${workDir}"`);
    }
    return await findMdzMainMdPath(path.join(workDir, MDZ_CONTENTS_DIR));
};

// 清理解包目录里遗留的历史主 md（旧格式内部 md 名等于 mdz 文件名），避免重新压缩后包内出现两份正文
export const removeStaleMdzMainMd = async (contentsDir) => {
    try {
        for (const name of await fs.promises.readdir(contentsDir)) {
            if (name !== MDZ_MAIN_MD_NAME && name.toLowerCase().endsWith(".md")) {
                await rm(path.join(contentsDir, name), {force: true});
            }
        }
    } catch (e) {
        // 清理失败不影响保存主流程
    }
};
