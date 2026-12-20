import { iconv, iconvEncodings } from "./ipc/modules/env.js";

// ===== 文件读写用的字符集编码 =====
// 「文件打开字符集」（菜单栏「编辑」）与「另存为」里的保存编码共用这一份清单：
// 界面不自己抄一份，免得出现「菜单里能选、主进程不认」或者反过来。
// 下面这张表按 UTF 系 → 中日韩 → ISO-8859 → Windows → Mac → KOI8 → DOS/CP → 其它
// 的常用程度排列，每项是 [菜单显示名, 传给 iconv 的名字]。
// 存进 sqlite、回传给渲染进程的都是「传给 iconv 的名字」（已经过归一化），显示名只在菜单里用，
// 所以换语言、改显示名都不会让已经存下的设置失效；显示名本身是编码的正式名称，不进 i18n。
// 表尾会把「这个版本的 iconv 支持、而本表没列到」的编码自动补上，
// 于是「候选 = iconv-lite 支持的全部编码」不再依赖有没有人记得同步这张表。

// 数据库里没有记录（没设置过 / 老库刚升级）时的打开编码，也是「另存为」里默认选中的那一项。
// 显示名不在这里给：界面从候选清单里按 id 找到 'UTF-8' 这一项即可，不另设第二份来源
export const DEFAULT_FILE_ENCODING = "utf8";

// 这三个不是「文字编码」，而是同一批字节的另一种表示法。拿它们存文本文档必然把内容读坏，不进候选
const NON_TEXT_CODECS = new Set(["binary", "base64", "hex"]);

const ENCODING_LABELS = [
    ["UTF-8", "utf8"],
    ["CESU-8", "cesu8"],
    ["UTF-16 LE", "utf16le"],
    ["UTF-16 BE", "utf16be"],
    ["UTF-32 LE", "utf32le"],
    ["UTF-32 BE", "utf32be"],
    ["UTF-7", "utf7"],
    ["UTF-7 IMAP", "utf7imap"],
    ["GBK（GB2312）", "gbk"],
    ["GB18030", "gb18030"],
    ["CP936", "cp936"],
    ["BIG5", "big5"],
    ["BIG5-HKSCS", "big5hkscs"],
    ["CP950", "cp950"],
    ["Shift_JIS", "shiftjis"],
    ["CP932", "cp932"],
    ["EUC-JP", "eucjp"],
    ["EUC-KR", "euckr"],
    ["CP949", "cp949"],
    ["ISO-8859-1（Latin-1）", "iso88591"],
    ["ISO-8859-2", "iso88592"],
    ["ISO-8859-3", "iso88593"],
    ["ISO-8859-4", "iso88594"],
    ["ISO-8859-5", "iso88595"],
    ["ISO-8859-6", "iso88596"],
    ["ISO-8859-7", "iso88597"],
    ["ISO-8859-8", "iso88598"],
    ["ISO-8859-9", "iso88599"],
    ["ISO-8859-10", "iso885910"],
    ["ISO-8859-11", "iso885911"],
    ["ISO-8859-13", "iso885913"],
    ["ISO-8859-14", "iso885914"],
    ["ISO-8859-15（Latin-9）", "iso885915"],
    ["ISO-8859-16", "iso885916"],
    ["Windows-874", "windows874"],
    ["Windows-1250", "windows1250"],
    ["Windows-1251", "windows1251"],
    ["Windows-1252（ANSI）", "windows1252"],
    ["Windows-1253", "windows1253"],
    ["Windows-1254", "windows1254"],
    ["Windows-1255", "windows1255"],
    ["Windows-1256", "windows1256"],
    ["Windows-1257", "windows1257"],
    ["Windows-1258", "windows1258"],
    ["TIS-620", "tis620"],
    ["Macintosh（Roman）", "macintosh"],
    ["Mac Roman", "macroman"],
    ["Mac Croatian", "maccroatian"],
    ["Mac Cyrillic", "maccyrillic"],
    ["Mac Greek", "macgreek"],
    ["Mac Iceland", "maciceland"],
    ["Mac Central Europe", "maccenteuro"],
    ["Mac Romania", "macromania"],
    ["Mac Thai", "macthai"],
    ["Mac Turkish", "macturkish"],
    ["Mac Ukraine", "macukraine"],
    ["Mac Hebrew（CP720）", "cp720"],
    ["Mac Hebrew（Mik）", "mik"],
    ["HP Roman-8", "hproman8"],
    ["KOI8-R", "koi8r"],
    ["KOI8-U", "koi8u"],
    ["KOI8-RU", "koi8ru"],
    ["KOI8-T", "koi8t"],
    ["CP437", "cp437"],
    ["CP737", "cp737"],
    ["CP775", "cp775"],
    ["CP808", "cp808"],
    ["CP850", "cp850"],
    ["CP852", "cp852"],
    ["CP855", "cp855"],
    ["CP856", "cp856"],
    ["CP857", "cp857"],
    ["CP858", "cp858"],
    ["CP860", "cp860"],
    ["CP861", "cp861"],
    ["CP862", "cp862"],
    ["CP863", "cp863"],
    ["CP864", "cp864"],
    ["CP865", "cp865"],
    ["CP866", "cp866"],
    ["CP869", "cp869"],
    ["CP922", "cp922"],
    ["CP1046", "cp1046"],
    ["CP1124", "cp1124"],
    ["CP1125", "cp1125"],
    ["CP1129", "cp1129"],
    ["CP1133", "cp1133"],
    ["CP1161", "cp1161"],
    ["CP1162", "cp1162"],
    ["CP1163", "cp1163"],
    ["ARMSCII-8", "armscii8"],
    ["RK1048", "rk1048"],
    ["TCVN 3", "tcvn"],
    ["Georgian Academy", "georgianacademy"],
    ["Georgian-PS", "georgianps"],
    ["PT154", "pt154"],
    ["VISCII", "viscii"],
    ["ISO 646 CN", "iso646cn"],
    ["ISO 646 JP", "iso646jp"],
    ["ASCII（ANSI X3.4）", "ascii"],
];

// iconv 查表之前会先把编码名归一（转小写、去掉非字母数字），所以 'UTF-8' 与 'utf8' 是同一个键。
// 这里做同一件事，让 'UTF-8'、'utf-8'、' UTF8 ' 落库前后都是同一个值；不认的名字返回空串
export const normalizeFileEncoding = (encoding) => {
    const value = String(encoding === undefined || encoding === null ? "" : encoding).trim();
    if (value === "" || !iconv.encodingExists(value)) {
        return "";
    }
    return value.toLowerCase().replace(/[^0-9a-z]/g, "");
};

// 顺着 iconv 内部表里的别名找到真正的编解码器名（表里：编码名→编解码器对象，别名→另一个名字）。
// 别名链目前只有一跳，这里限死步数，表数据万一出了环也不会死循环
const codecNameOf = (encoding) => {
    let name = normalizeFileEncoding(encoding);
    for (let step = 0; step < 4 && typeof iconvEncodings[name] === "string"; step++) {
        name = String(iconvEncodings[name]).trim().toLowerCase();
    }
    return name;
};

// 候选清单：[{id, label}]，顺序就是「文件打开字符集」子菜单里的顺序
export const getFileEncodingCandidates = () => {
    const candidates = [];
    const coveredCodecs = new Set();
    for (const [label, encoding] of ENCODING_LABELS) {
        const id = normalizeFileEncoding(encoding);
        const codec = codecNameOf(id);
        if (id === "" || NON_TEXT_CODECS.has(codec)) {
            // 这一版 iconv 不认这个名字（改名或被删了）就跳过，菜单里不会出现点了就报错的项
            continue;
        }
        coveredCodecs.add(codec);
        candidates.push({ 'id': id, 'label': label });
    }
    // 本表没列到、但这一版 iconv 支持的编解码器补到末尾（显示名取大写名），保证「候选=全部支持」
    for (const codec of Object.keys(iconvEncodings)) {
        if (typeof iconvEncodings[codec] !== "object" || iconvEncodings[codec] === null
            || NON_TEXT_CODECS.has(codec) || coveredCodecs.has(codec)) {
            continue;
        }
        coveredCodecs.add(codec);
        candidates.push({ 'id': codec, 'label': codec.toUpperCase() });
    }
    return candidates;
};

// 把任意来源的编码收敛成可用编码：数据库里没记录、调用方没传、或者这个编码当前这版 iconv 不认，
// 一律按默认的 UTF-8 走。读文件（数据库里的值）、写文件（另存为选的值）两条路共用它，
// 保证任何一条路都不会因为一个坏编码而整次操作失败
export const resolveFileEncoding = (encoding) => {
    const id = normalizeFileEncoding(encoding);
    return id === "" ? DEFAULT_FILE_ENCODING : id;
};
