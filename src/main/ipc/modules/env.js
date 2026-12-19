import {app} from "electron";
import path from "path";

// ===== 运行环境与打包形态决定的资源层 =====
// 原生模块 mdz_utils、内置文档目录、xlsx 这三样，在「开发/生产」×「鸿蒙/非鸿蒙」四种组合下
// 来源完全不同（鸿蒙没有 asar 与 node_modules 的常规布局，只能相对源码目录取）。
// 这段解析原本散在 ipc 入口里，谁用谁引，现在集中一次算好，各功能模块按需 import。
// 注意：main 层被 electron-vite 打成 out/main/index.js 单文件，所以这里的 __dirname
// 与拆分前在入口文件里取到的是同一个目录，相对层级一字未改。

export let mdzUtils;
export let docRootPath;
export let XLSX;
if (!app.isPackaged) {
    // 在开发环境
    mdzUtils = process.platform === 'openharmony'
        ? require(path.join(__dirname, `..${path.sep}..${path.sep}napi_cpp${path.sep}mdz_utils`))
        : require(path.join(__dirname, "..", "..", "libs", "napi_cpp", "mdz_utils"));
    docRootPath = path.join(__dirname, "..", "..", "document");
    XLSX = process.platform === 'openharmony'
        ? require(path.join(__dirname, `..${path.sep}..${path.sep}node_modules${path.sep}xlsx`))
        : require("xlsx");
} else {
    // 在生产环境
    const unpackedRoot = path.join(process.resourcesPath, 'app.asar.unpacked');
    mdzUtils = process.platform === 'openharmony'
        ? require(path.join(__dirname, `..${path.sep}..${path.sep}napi_cpp${path.sep}mdz_utils`))
        : require(path.join(unpackedRoot, "libs", "napi_cpp", "mdz_utils"));
    XLSX = process.platform === 'openharmony'
        ? require(path.join(__dirname, `..${path.sep}..${path.sep}node_modules${path.sep}xlsx`))
        : require(path.join(unpackedRoot, "node_modules", "xlsx"));
    docRootPath = process.platform === 'openharmony'
        ? path.join(__dirname, "..", "..", "document")
        : path.join(unpackedRoot, `document`);
}
