/**
 * ----设置页「编辑区主题设置」示例预览用的样张----
 *
 * 右侧预览是一枚真实的 Monaco Editor 实例（只读），换主题、换语言都直接作用在它身上，
 * 因此这里只提供「每种语言一段能看出取色差异的代码」，颜色一律不写，全由主题决定。
 *
 * 【语言id】一律用随包 monaco 注册好的 id（见 libs/third_party/monaco-editor/esm/vs/
 * basic-languages/monaco.contribution.js 引进去的那份语言表），不是别名，否则不高亮：
 * C 与 C++ 的语言在同一个 cpp 目录下、id 分别叫 "c" 和 "cpp"；Markdown 的 id 是
 * "markdown"；Shell 的 id 是 "shell"。JSON 不在这份语言表里（它属于 monaco 的 language
 * service，本项目没有引入），所以下拉里没有 JSON，别照着下拉名单去猜 id。
 *
 * 【写样张注意】这里是 JS 模板字符串：别出现 ${（需要变量插值的写法请换成字符串拼接或
 * $VAR），要出现反斜杠（C 的 \n、PHP 的命名空间）请写成两个反斜杠。
 * Markdown 样张里的代码围栏用 ~~~，``` 的反引号会和模板字符串的定界符打架。
 *
 * 【名称】label 用语言官方写法（JavaScript / C++ / C# 这类专有名词在三种界面语言下都这么写），
 * 所以不进 i18n；进 i18n 的只有预览框上那行说明文字。
 */

// 下拉框的顺序与显示名。markdown 放最前：AME 用户最关心的就是它
export const editorSampleLanguages = [
    {value: "markdown", label: "Markdown"},
    {value: "html", label: "HTML"},
    {value: "css", label: "CSS"},
    {value: "javascript", label: "JavaScript"},
    {value: "typescript", label: "TypeScript"},
    {value: "python", label: "Python"},
    {value: "java", label: "Java"},
    {value: "c", label: "C"},
    {value: "cpp", label: "C++"},
    {value: "csharp", label: "C#"},
    {value: "go", label: "Go"},
    {value: "rust", label: "Rust"},
    {value: "php", label: "PHP"},
    {value: "ruby", label: "Ruby"},
    {value: "xml", label: "XML"},
    {value: "yaml", label: "YAML"},
    {value: "sql", label: "SQL"},
    {value: "shell", label: "Shell"},
];

// 语言id → 样张正文
export const editorSampleCode = {
    "markdown": `# 编辑区主题示例

**Markdown** 是 AME 的默认语言。\`inline code\`、[链接](https://example.com) 与 **加粗** 各有各的取色。

> 引用块：The quick brown fox jumps over the lazy dog.

- [x] 已完成事项
- [ ] 未完成事项

1. 有序列表第一项
2. 有序列表第二项

| 设置项 | 作用 |
| --- | --- |
| \`ame_editor_theme\` | 当前编辑区主题 |
| \`editor_font_size\` | 编辑区字号 |

~~~js
// 代码块里是第二层取色
const theme = "one-dark-pro";
~~~

---

*斜体*、~~删除线~~、==高亮==。
`,

    "html": `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8">
    <title>Archive Markdown Editor</title>
    <style>h1 { color: #42b983; }</style>
  </head>
  <body>
    <!-- 注释：标签名、属性名、属性值、实体各自取色 -->
    <h1 id="title" class="viewer-title">&amp; Hello AME</h1>
    <img src="logo.svg" alt="logo" width="120" hidden>
    <p data-kind="sample">0.5 厘米网格底纹</p>
  </body>
</html>
`,

    "css": `:root {
  --viewer-main-color: #42b983;
  --viewer-font-scale: 1.5;
}

/* 选择器、伪类、函数、单位、颜色各自取色 */
.viewer-area:hover {
  color: var(--viewer-main-color);
  font-size: calc(14px * var(--viewer-font-scale));
  background: linear-gradient(180deg, #ffffff 0%, rgba(0, 0, 0, 0.04) 100%);
}

@media (max-width: 720px) {
  .viewer-area {
    padding: 8px 12px;
    scroll-behavior: smooth;
  }
}
`,

    "javascript": `// ES2022：模块、类、私有字段、正则、可选链
import {readFile} from "node:fs/promises";

const MAX_SCALE = 3;

export class ThemePreview {
    #language = "markdown";

    constructor(language = this.#language) {
        this.language = language;
    }

    async render(id) {
        const pattern = /^[a-z][a-z0-9-]*$/i;
        if (!pattern.test(id)) {
            throw new Error("bad id: " + id);
        }
        const text = await readFile("./sample.md", "utf8");
        return {theme: this.language, scale: nullish ?? MAX_SCALE, text};
    }
}
`,

    "typescript": `// 类型、泛型、枚举、抽象类、类型断言
import {editor} from "monaco-editor";

type ThemeId = "vs" | "vs-dark" | "monokai-pro";

enum LogLevel { Debug = 0, Info = 1, Error = 2 }

interface PreviewOptions<T> {
    theme: ThemeId;
    value: T;
    readonly readOnly?: boolean;
}

export function createPreview<T>(options: PreviewOptions<T>): number {
    const ratio: number = options.readOnly ? LogLevel.Info : LogLevel.Debug;
    return (ratio > 0 ? ratio : undefined) as unknown as number;
}

abstract class Base implements PreviewOptions<string> {
    theme: ThemeId = "vs-dark";
    value = "";
    readOnly = true;
}
`,

    "python": `# 数据类、类型注解、装饰器、推导式、f-string
from dataclasses import dataclass
from typing import Iterable, Optional


@dataclass(frozen=True)
class Theme:
    name: str
    dark: bool = False
    accent: Optional[str] = "#42b983"


def render(themes: Iterable[Theme], scale: float = 1.0) -> list[str]:
    """按倍数排序，1.5 这样的小数倍也支持。"""
    names = [f"{theme.name:<16}{'dark' if theme.dark else 'light'}" for theme in themes]
    return sorted(names, key=lambda item: len(item))[: int(3 * scale)]


if __name__ == "__main__":
    print(render([Theme("vs"), Theme("dracula", dark=True)]))
`,

    "java": `// 注解、泛型、record、Stream、方法引用
package io.ame.settings;

import java.util.List;
import java.util.stream.Collectors;

public final class ThemePreview implements Comparable<ThemePreview> {

    public record Theme(String name, boolean dark) { }

    private static final List<Theme> THEMES = List.of(
            new Theme("vs", false),
            new Theme("one-dark-pro", true));

    public static String join(String separator) {
        return THEMES.stream()
                .map(Theme::name)
                .collect(Collectors.joining(separator));
    }

    @Override
    public int compareTo(ThemePreview other) {
        return Boolean.compare(THEMES.size() > 0, getClass().isRecord());
    }
}
`,

    "c": `/* 预处理、结构体、指针、标准库调用 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define AME_MAX_SCALE   3
#define THEME_NAME_MAX  64

typedef struct {
    char name[THEME_NAME_MAX];
    int is_dark;
    double accent[3];
} ame_theme_t;

static int compare_theme(const void *left, const void *right) {
    const ame_theme_t *a = (const ame_theme_t *) left;
    const ame_theme_t *b = (const ame_theme_t *) right;
    return strcmp(a->name, b->name);
}

int main(int argc, char **argv) {
    ame_theme_t themes[2] = {{"vs", 0, {0, 0, 0}}, {"dracula", 1, {0xff, 0x68, 0xc9}}};
    qsort(themes, 2, sizeof(ame_theme_t), compare_theme);
    printf("%s / %d\\n", themes[argc > 1 ? 1 : 0].name, AME_MAX_SCALE);
    return EXIT_SUCCESS;
}
`,

    "cpp": `// 模板、命名空间、成员函数、lambda、范围 for
#include <algorithm>
#include <array>
#include <iostream>
#include <string_view>
#include <vector>

namespace ame::settings {

template<typename T, std::size_t N>
class RingBuffer final {
public:
    explicit RingBuffer(T fill = T{}) { storage_.fill(fill); }

    [[nodiscard]] constexpr auto begin() noexcept { return storage_.begin(); }
    auto push(T value) -> void { storage_.front() = std::move(value); }

private:
    std::array<T, N> storage_{};
};

auto printThemes() -> void {
    std::vector<std::string_view> themes{"vs", "atom-dark", "monokai-pro"};
    std::sort(themes.begin(), themes.end(), [](auto &&left, auto &&right) { return left.size() < right.size(); });
    for (const auto &theme: themes) {
        std::cout << theme << '\\n';
    }
}

}  // namespace ame::settings
`,

    "csharp": `// 属性、LINQ、record、模式匹配、可空引用类型
using System;
using System.Collections.Generic;
using System.Linq;

namespace Ame.Settings
{
    public sealed record Theme(string Name, bool IsDark, string? Accent = "#42b983");

    [Serializable]
    public sealed class ThemePreview
    {
        private readonly List<Theme> _themes = new()
        {
            new("vs", false), new("dracula", true)
        };

        public IEnumerable<string> Names =>
            from theme in _themes
            where theme.IsDark
            orderby theme.Name
            select theme.Name;

        public string Describe(Theme theme) => theme switch
        {
            { IsDark: true, Accent: var accent } => "dark " + accent,
            _ => "light"
        };
    }
}
`,

    "go": `// 包、结构体、接口、切片、goroutine
package settings

import (
	"context"
	"fmt"
	"sort"
	"strings"
)

type Theme struct {
	Name string \`json:"name"\`
	Dark bool   \`json:"dark"\`
	RGB  [3]int \`json:"rgb"\`
}

type Renderer interface {
	Render(ctx context.Context, theme Theme) (string, error)
}

func SortedNames(ctx context.Context, themes []Theme) []string {
	names := make([]string, 0, len(themes))
	for index, theme := range themes {
		names = append(names, index, strings.TrimSpace(theme.Name))
	}
	sort.Slice(names, func(i, j int) bool { return names[i] < names[j] })
	go func() { fmt.Fprintln(nil, ctx.Err()) }()
	return names
}
`,

    "rust": `// 所有权、trait、关联类型、匹配、迭代器
use std::collections::HashMap;

const MAX_SCALE: f32 = 3.0_f32;

#[derive(Debug, Clone, PartialEq, Eq, Hash)]
struct Theme {
    name: String,
    is_dark: bool,
}

trait Render {
    type Output;
    fn render(&self, scale: f32) -> Self::Output;
}

impl Render for Vec<Theme> {
    type Output = HashMap<String, bool>;

    fn render(&self, scale: f32) -> Self::Output {
        let scale = scale.clamp(1.0, MAX_SCALE) as usize;
        self.iter()
            .take(scale)
            .map(|theme| (theme.name.clone(), theme.is_dark))
            .collect()
    }
}

fn describe(theme: &Theme) -> &'static str {
    match theme {
        Theme { is_dark: true, .. } => "dark",
        _ => "light",
    }
}
`,

    "php": `<?php

declare(strict_types=1);

namespace Ame\\Settings;

/**
 * 注释：类名、属性、方法、常量各有取色
 */
final class ThemePreview
{
    public const MAX_SCALE = 3;

    public function __construct(
        private readonly string $name = 'vs',
        private bool $isDark = false,
    ) {
    }

    public static function sorted(array $themes): array
    {
        usort($themes, static fn (ThemePreview $a, ThemePreview $b): int
            => strcmp($a->name, $b->name));

        return array_map(
            static fn (ThemePreview $theme): string => $theme->name . ($theme->isDark ? ' (dark)' : ''),
            array_slice($themes, 0, self::MAX_SCALE)
        );
    }
}
`,

    "ruby": `# 模块、类、属性、块、符号、冻结常量
# frozen_string_literal: true

require "json"

module Ame
  # 编辑区主题
  class ThemePreview
    MAX_SCALE = 3.0
    DEFAULTS  = {dark: true, accent: "#42b983"}.freeze

    attr_reader :name, :keywords

    def initialize(name, keywords: [])
      @name     = name.to_s.strip
      @keywords = Array(keywords)
    end

    def scaled(factor = 1)
      factor.clamp(1, MAX_SCALE).tap do |value|
        warn "scale=#{value}" if value > 1
      end
    end

    def to_h
      {name: name, dark: keywords.include?(:dark)}
    end
  end
end
`,

    "xml": `<?xml version="1.0" encoding="UTF-8"?>
<!-- 注释、处理指令、命名空间前缀、CDATA 各自取色 -->
<ame-settings xmlns:theme="https://ame.example.com/theme" version="1.2.8">
    <viewer theme="devtech" font-scale="1.5"/>
    <editor>
        <theme name="monokai-pro" dark="true">
            <colors>
                <color key="editor.background" value="#272822"/>
                <color key="editor.foreground" value="#F8F8F2"/>
            </colors>
        </theme>
    </editor>
    <notes><![CDATA[ 这里的 < 字符 不当作标签处理 ]]></notes>
    <empty/>
</ame-settings>
`,

    "yaml": `# 键、锚点、合并键、流式块、块标量
name: ame-settings
version: 1.2.8
enabled: true
ratio: 1.5

defaults: &defaults
  font-size: 14    # 注释
  tab-size: 4

editor:
  <<: *defaults
  theme: monokai-pro
  themes: [vs, atom-dark, dracula]
  palette:
    - {name: vue, accent: "#42b983"}
    - {name: devtech, accent: "#2f6feb"}

viewer:
  padding: |
    块标量保留换行
    第二行
  footer: >
    折叠成
    一行
`,

    "sql": `-- CTE、窗口函数、聚合、类型
CREATE TABLE IF NOT EXISTS editor_theme (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    name       TEXT NOT NULL UNIQUE,
    is_dark    BOOLEAN DEFAULT 0,
    accent     CHAR(7) DEFAULT '#42b983',
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

WITH ranked AS (
    SELECT name,
           is_dark,
           ROW_NUMBER() OVER (PARTITION BY is_dark ORDER BY name ASC) AS row_num
    FROM editor_theme
    WHERE name LIKE '%dark%' AND id <> -1
)
SELECT r.name, r.is_dark, COUNT(t.id) AS total
FROM ranked AS r
         LEFT JOIN editor_theme AS t ON t.name = r.name
WHERE r.row_num <= 3.5
GROUP BY r.name, r.is_dark
HAVING COUNT(t.id) > 0
ORDER BY total DESC, r.name;
`,

    "shell": `#!/usr/bin/env bash
# 严格模式、只读变量、数组、函数、管道与进程替换
set -euo pipefail

readonly THEME_DIR="\$HOME/.ame_conf/themes"
themes=()

log() {
    local level="\$1"
    shift
    printf '[%s] %s\\n' "\$level" "\$*" >&2
}

collect_themes() {
    find "\$THEME_DIR" -maxdepth 1 -type f -name 'editor-theme.*.json' \\
        | sort \\
        | while read -r file; do
            themes+=("\$file")
        done
}

if [[ -z "\$(collect_themes)" ]]; then
    log warn "no theme found"
fi

collect_themes | tee >(wc -l)
`,
};
