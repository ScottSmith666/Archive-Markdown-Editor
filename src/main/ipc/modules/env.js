import {app} from "electron";
import path from "path";

// ===== 运行环境与打包形态决定的资源层 =====
// 原生模块 mdz_utils、内置文档目录、xlsx、iconv-lite 这几样，在「开发/生产」×「鸿蒙/非鸿蒙」四种组合下
// 来源完全不同（鸿蒙没有 asar 与 node_modules 的常规布局，只能相对源码目录取）。
// 这段解析原本散在 ipc 入口里，谁用谁引，现在集中一次算好，各功能模块按需 import。
// 注意：main 层被 electron-vite 打成 out/main/index.js 单文件，所以这里的 __dirname
// 与拆分前在入口文件里取到的是同一个目录，相对层级一字未改。

export let mdzUtils;
export let docRootPath;
export let XLSX;
// 字符集编码转换（「文件打开字符集」与另存为时的保存编码）与 iconv 内部那张编码名→编解码器的表。
// iconv-lite 是纯 JS，没有原生依赖，但取用方式和 XLSX 一样受打包形态约束：
// 鸿蒙移植版没有常规的 asar + node_modules 布局，只能相对源码目录取；
// 非鸿蒙的生产环境则从 app.asar.unpacked 里取。清单要内部那张表是因为 public API
// 只给了 encodingExists()，没有「列出全部支持的编码」的口子
export let iconv;
export let iconvEncodings;
if (!app.isPackaged) {
    // 在开发环境
    mdzUtils = process.platform === 'openharmony'
        ? require(path.join(__dirname, `..${path.sep}..${path.sep}napi_cpp${path.sep}mdz_utils`))
        : require(path.join(__dirname, "..", "..", "libs", "napi_cpp", "mdz_utils"));
    docRootPath = path.join(__dirname, "..", "..", "document");
    XLSX = process.platform === 'openharmony'
        ? require(path.join(__dirname, `..${path.sep}..${path.sep}node_modules${path.sep}xlsx`))
        : require("xlsx");
    // 开发环境：非鸿蒙直接按包名取（electron-vite 会把 dependencies 里的依赖留成外部引用）
    const iconvLiteRoot = process.platform === 'openharmony'
        ? path.join(__dirname, `..${path.sep}..${path.sep}node_modules${path.sep}iconv-lite`)
        : null;
    iconv = iconvLiteRoot ? require(iconvLiteRoot) : require("iconv-lite");
    iconvEncodings = iconvLiteRoot
        ? require(path.join(iconvLiteRoot, "encodings"))
        : require("iconv-lite/encodings");
} else {
    // 在生产环境
    const unpackedRoot = path.join(process.resourcesPath, 'app.asar.unpacked');
    mdzUtils = process.platform === 'openharmony'
        ? require(path.join(__dirname, `..${path.sep}..${path.sep}napi_cpp${path.sep}mdz_utils`))
        : require(path.join(unpackedRoot, "libs", "napi_cpp", "mdz_utils"));
    XLSX = process.platform === 'openharmony'
        ? require(path.join(__dirname, `..${path.sep}..${path.sep}node_modules${path.sep}xlsx`))
        : require(path.join(unpackedRoot, "node_modules", "xlsx"));
    const iconvLiteRoot = process.platform === 'openharmony'
        ? path.join(__dirname, `..${path.sep}..${path.sep}node_modules${path.sep}iconv-lite`)
        : path.join(unpackedRoot, "node_modules", "iconv-lite");
    iconv = require(iconvLiteRoot);
    iconvEncodings = require(path.join(iconvLiteRoot, "encodings"));
    docRootPath = process.platform === 'openharmony'
        ? path.join(__dirname, "..", "..", "document")
        : path.join(unpackedRoot, `document`);
}
