export class SqliteMan {
    // 私有属性
    #Sqlite3;
    #dbPath;
    #windowW;
    #windowH;
    #windowX;
    #windowY;
    constructor(Sqlite3, dbPath) {
        this.#Sqlite3 = Sqlite3;
        this.#dbPath = dbPath;

        // 定义初始化打开时的窗口宽高和坐标
        this.#windowW = 1600;
        this.#windowH = 1000;
        this.#windowX = 0;
        this.#windowY = 0;
    }

    // 私有方法
    // 注意：表名与列名一律来自下面这份类内常量映射（内部白名单），
    // 外部输入只能通过 ? 参数绑定进入语句，绝不允许拼进 SQL 文本
    #historiesTable(needType = true) {
        return {
            'AME_OPEN_HISTORIES': [  // 打开文件历史记录相关的表
                `hsId${needType ? ' TEXT' : ""}`,
                `fileName${needType ? ' TEXT' : ""}`,
                `filePath${needType ? ' TEXT' : ""}`,
                `openTime${needType ? ' INT' : ""}`,
            ],
            'AME_WINDOW_HW_POS': [  // 窗口属性相关的表
                `w${needType ? ' INTEGER' : ""}`,
                `h${needType ? ' INTEGER' : ""}`,
                `x${needType ? ' INTEGER' : ""}`,
                `y${needType ? ' INTEGER' : ""}`,
            ],
            // 应用设置的键值表（目前只有「文件打开字符集」一项）。
            // 加在最后一张：init() 里是按 Object.keys() 的下标取表的，插中间会把已有两张表错开
            'AME_SETTINGS': [
                `sKey${needType ? ' TEXT' : ""}`,
                `sValue${needType ? ' TEXT' : ""}`,
            ],
        };
    }

    // 生成与列数量一一对应的 "?" 占位符列表
    #placeholders(cols) {
        return `(${cols.map(() => "?").join(", ")})`;
    }

    // 公有方法
    init() {
        // 检查设置相关和历史记录相关的表存不存在，如不存在就新建
        let hsTable = Object.keys(this.#historiesTable())[0];
        let cols = `(${this.#historiesTable()[hsTable].join(", ")})`;
        let connection = new this.#Sqlite3(this.#dbPath);
        connection.prepare(`CREATE TABLE IF NOT EXISTS ${hsTable} ${cols};`).run();

        // 检查窗口属性相关的表存不存在，如不存在就新建并插入默认值
        let wdTable = Object.keys(this.#historiesTable())[1];
        let wdCols = `(${this.#historiesTable()[wdTable].join(", ")})`;
        let wdColsWithoutType = `(${this.#historiesTable(false)[wdTable].join(", ")})`;
        connection.prepare(`CREATE TABLE IF NOT EXISTS ${wdTable} ${wdCols};`).run();

        // 当窗口属性表内存在数据，则不插入
        connection.prepare(
            `INSERT INTO ${wdTable} ${wdColsWithoutType} SELECT ?, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM ${wdTable});`
        ).run(this.#windowW, this.#windowH, this.#windowX, this.#windowY);

        // 检查设置键值表存不存在，如不存在就新建（老库升级到这一版时由这里补上，
        // 表是空的，读设置拿不到值即视为「用户没设置过」）
        let stTable = Object.keys(this.#historiesTable())[2];
        let stCols = `(${this.#historiesTable()[stTable].join(", ")})`;
        connection.prepare(`CREATE TABLE IF NOT EXISTS ${stTable} ${stCols};`).run();
        connection.close();
    }

    getAllHistories() {
        // 获得所有的历史记录
        let hsTable = Object.keys(this.#historiesTable())[0];
        let connection = new this.#Sqlite3(this.#dbPath);
        let res = connection.prepare(`SELECT *
                                         FROM ${hsTable};`).all();
        connection.close();
        return res;
    }

    setHistory(hsId, fileName, filePath, openTime) {
        // 写入一条历史记录（文件名/路径等外部数据全部走 ? 绑定，含单引号的路径也不会破坏语句）
        let hsTableObject = this.#historiesTable(false);
        let hsTable = Object.keys(hsTableObject)[0];
        let hsCols = hsTableObject[hsTable];

        // 检查表中是否存在同路径文件，若存在，则只修改打开时间和hsId
        let connection = new this.#Sqlite3(this.#dbPath);
        const exists = !!connection.prepare(
            `SELECT filePath FROM ${hsTable} WHERE filePath = ? LIMIT 1;`
        ).get(filePath); // 如果 get 返回对象则为 true，返回 undefined 则为 false
        if (exists) {
            connection.prepare(`UPDATE ${hsTable} SET hsId = ?, openTime = ? WHERE filePath = ?;`)
                .run(hsId, openTime, filePath);
        } else {
            connection.prepare(`INSERT INTO ${hsTable} (${hsCols.join(", ")}) VALUES ${this.#placeholders(hsCols)};`)
                .run(hsId, fileName, filePath, openTime);
        }
        connection.close();
    }

    deleteHistory(hsId) {
        // 删除某条指定的历史记录
        let hsTableObject = this.#historiesTable(false);
        let hsTable = Object.keys(hsTableObject)[0];
        let col = hsTableObject[hsTable][0];
        let connection = new this.#Sqlite3(this.#dbPath);
        connection.prepare(`DELETE FROM ${hsTable} WHERE ${col} = ?;`).run(hsId);
        connection.close();
    }

    deleteAllHistories() {
        // 清除所有的历史记录
        let hsTableObject = this.#historiesTable(false);
        let hsTable = Object.keys(hsTableObject)[0];
        let connection = new this.#Sqlite3(this.#dbPath);
        connection.prepare(`DELETE FROM ${hsTable};`).run();
        connection.close();
    }

    getSetting(sKey) {
        // 读一个设置项；没有这条记录时返回空串，由调用方决定默认值
        let stTableObject = this.#historiesTable(false);
        let stTable = Object.keys(stTableObject)[2];
        let stCols = stTableObject[stTable];
        let connection = new this.#Sqlite3(this.#dbPath);
        let res = connection.prepare(
            `SELECT ${stCols[1]} FROM ${stTable} WHERE ${stCols[0]} = ? LIMIT 1;`
        ).get(sKey); // 和 histories 一样：get 拿到对象是存在，undefined 是不存在
        connection.close();
        return res === undefined ? "" : res[stCols[1]];
    }

    setSetting(sKey, sValue) {
        // 写一个设置项：有则改、无则插（键与值一律走 ? 绑定，不进 SQL 文本）
        let stTableObject = this.#historiesTable(false);
        let stTable = Object.keys(stTableObject)[2];
        let stCols = stTableObject[stTable];
        let connection = new this.#Sqlite3(this.#dbPath);
        const exists = !!connection.prepare(
            `SELECT ${stCols[0]} FROM ${stTable} WHERE ${stCols[0]} = ? LIMIT 1;`
        ).get(sKey);
        if (exists) {
            connection.prepare(`UPDATE ${stTable} SET ${stCols[1]} = ? WHERE ${stCols[0]} = ?;`)
                .run(sValue, sKey);
        } else {
            connection.prepare(`INSERT INTO ${stTable} (${stCols.join(", ")}) VALUES ${this.#placeholders(stCols)};`)
                .run(sKey, sValue);
        }
        connection.close();
    }

    getLastExitWhAndPos() {
        // 读取窗口属性
        let connection = new this.#Sqlite3(this.#dbPath);
        let wdTable = Object.keys(this.#historiesTable())[1];
        let res = connection.prepare(`SELECT *
                                         FROM ${wdTable};`).all();
        connection.close();
        return res;
    }

    setLastExitWhAndPos(whXyArray) {
        // 在退出应用前写入窗口的宽高和坐标
        let wdTable = Object.keys(this.#historiesTable())[1];
        let wdColsWithoutType = this.#historiesTable(false)[wdTable];
        // 渲染端传来的数组必须与表列数一致且全为有限数字：
        // 否则旧实现会拼出 "undefined = undefined" 这种语法错误的 SQL，
        // 参数化后又会让 better-sqlite3 绑定 undefined 而抛难懂的异常，这里提前给出明确错误
        if (!Array.isArray(whXyArray)
            || whXyArray.length !== wdColsWithoutType.length
            || whXyArray.some((value) => !Number.isFinite(Number(value)))) {
            throw new Error(
                `setLastExitWhAndPos 需要一个长度为 ${wdColsWithoutType.length} 的数字数组[w, h, x, y]，实际收到：${JSON.stringify(whXyArray)}`
            );
        }
        let assign = wdColsWithoutType.map((col) => `${col} = ?`).join(", ");
        let connection = new this.#Sqlite3(this.#dbPath);
        connection.prepare(`UPDATE ${wdTable} SET ${assign};`)
            .run(...wdColsWithoutType.map((_, index) => Math.trunc(Number(whXyArray[index]))));
        connection.close();
    }
}
