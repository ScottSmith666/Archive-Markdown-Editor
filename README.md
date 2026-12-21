# Archive Markdown Editor User Guide

## I. Installation

1. Method 1: You can download the installation package corresponding to your system from GitHub Release or the official website and install it.
2. Method 2: Git clone this repo, then run `npm install`, and last run `node ./utils/clear.mjs && node ./utils/compile.mjs`.
3. Method 3: Run `./docker-use` (just for Linux).

> The `node ./utils/clear.mjs && node ./utils/compile.mjs` installation method just cover macOS arm64, Linux arm64, Linux x64 and Windows x64.
> 
> On Linux, compiling better-sqlite3 needs g++-10.
> 
> If you are using another OS, please refer to utils/compile.mjs to compile it yourself.

If you encounter the following error during compilation on the Windows platform:

```text
C:\path\to\bit7z\src\internal\xxx.cpp(1,1): warning C4819: This file contains characters that cannot be represented in the current code page (936). Please save this file in Unicode format to prevent data loss.
```

Open the xxx.cpp file in the bit7z project using Visual Studio, navigate to the menu bar `File` > `Advanced Save Options`, set the file encoding to `Unicode (UTF-8 with signature) - code page 65001` and save.

Then continue compiling, and there will be no more errors.

## II. Special features and AME-specific syntax

> [!caution]
> 
> CAUTION: If you need to write Markdown across different software, please <u>do not save as an mdz file</u> and <u>do not use AME-specific syntax</u>. Saving the mdz file as an md file will solve most of the problems that occur when writing Markdown across different software.

#### 1. The new file format "mdz"

> [!tip]
> 
> The essence of inserting multimedia in traditional Markdown is to insert **the location information of the specified multimedia** (including online URLs/offline file paths). Markdown is **not strongly bound to multimedia files**, which easily leads to the problem of **multimedia loss**, affecting the readability of Markdown articles. Moreover, scattered multimedia files and Markdown files mixed together are inconvenient for archiving and management.
>
> This format can effectively **EMBED MULTIMEDIA FILES such as images, videos, and audio** in Markdown (including common file types such as PDF, docx, pptx, xlsx, and compressed files).
>
> This file format is essentially a 7-Zip compressed archive, with the extension changed from *.7z to *.mdz. The name comes from Markdown + 7z. This format can organically combine multimedia files and Markdown, packaging them together. When sharing Markdown files containing multimedia with others, only one file needs to be shared, eliminating the need to worry about separate multimedia files.
>
> Because Microsoft Office's \*.docx files are too cumbersome and inflexible, and difficult to embed video and audio, we urgently needed a format that combines the lightweight, flexible, and user-friendly nature of Markdown with the strong multimedia archiving capabilities. Therefore, \*.mdz was born!

mdz structure:

```text
Using "file_name.mdz" as an example filename

file_name.mdz
    └── mdz_contents/
        ├── content.md
        └── media_src/
                 └── media.jpg
                 └── media.mp4
                 └── media.wav
                 └── media.zip
                 └── ...
```

The folders `mdz_contents` and `media_src` have fixed names.

The Markdown file inside `mdz_contents` always has the fixed name `content.md`, no matter what the `.mdz` file itself is called.

The names of the media files inside the `media_src` folder do not need to be fixed.

> [!tip]
>
> Because nothing inside the archive depends on the `.mdz` file name, you can freely rename a `.mdz` file (for example in your file manager) and it will still open correctly.
>
> Older `.mdz` files, whose inner Markdown file was named after the `.mdz` file, are still supported: Archive Markdown Editor opens that file as-is, and rewrites it as `content.md` the next time you save.

When opening an `.mdz` file, Archive Markdown Editor extracts it into a hidden folder named `._mdz_content.<mdz file name>` next to the `.mdz` file; this folder is removed again once the document tab is closed. Since that folder name is derived from the **current** file name, renaming a `.mdz` file does not break its internal media links either.

> [!caution]
>
> ATTENTION: Archive Markdown Editor reads mdz files by decompressing them, so it will occupy 2 times or more of the storage space.

Saving as an MDZ file is very easy. Just click "Save As".

![](https://github.com/ScottSmith666/Archive-Markdown-Editor/blob/main/document/media/save-as.png)

In the Save As dialog box, select "Archive MD file (*.mdz)" from the file format drop-down menu.

![](https://github.com/ScottSmith666/Archive-Markdown-Editor/blob/main/document/media/save-as-dialog.png)

Additionally, when you save as an .mdz file, any imported multimedia files (via your local absolute path)

![md.png](https://github.com/ScottSmith666/Archive-Markdown-Editor/blob/main/document/media/md.png)

will be automatically embedded in the .mdz file and converted to .mdz media paths. Therefore, you don't need to worry about multimedia management; AME will handle it all for you!

![md.png](https://github.com/ScottSmith666/Archive-Markdown-Editor/blob/main/document/media/mdz.png)

When you save, you'll find a password input box at the bottom. That's right, you can set a password for your .mdz file to protect its content! This will be explained in detail below.

![](https://github.com/ScottSmith666/Archive-Markdown-Editor/blob/main/document/media/save-as-dialog.png)

#### 2. Set a password for "mdz"

> [!tip]
>
> Since traditional Markdown files are essentially text files, their contents can be easily viewed, offering no privacy or security whatsoever.

Go back to the "Save As" dialog box, where there is a password input box at the bottom. When you specify a password when saving the .mdz file, the final saved file will be a password-protected .mdz file.

When a password is given, the package is encrypted with the 7z format's default AES-256 cipher, and AME additionally turns on 7z header encryption: without the password you cannot read not only the Markdown text and the multimedia data inside the package, but also the entry names and the directory structure (third-party archiving tools need the password to see anything either).

Of course, if you don't fill in the password box below when saving the .mdz file, the final saved file will be an unencrypted .mdz file without a password.

![](https://github.com/ScottSmith666/Archive-Markdown-Editor/blob/main/document/media/save-as-dialog.png)

When Archive Markdown Editor opens an encrypted .mdz file, a password input box will immediately pop up for you to enter a password. If you enter an incorrect password, the file will not open; instead, the window will repeatedly pop up for you to re-enter the password. The input box will only disappear if you click "Cancel" manually.

![](https://github.com/ScottSmith666/Archive-Markdown-Editor/blob/main/document/media/require-password.png)

When you successfully open an encrypted .mdz file, you will find that the corresponding label icon is a security shield. This is a unique identifier for encrypted .mdz files, and it is different from the label icons for ordinary Markdown files and unencrypted .mdz files.

![](https://github.com/ScottSmith666/Archive-Markdown-Editor/blob/main/document/media/encrypt-tab.png)

> [!caution]
>
> CAUTION: To prevent data leakage, Archive Markdown Editor **DOES NOT persistently store your password in any way**. Please remember your password! If you lose your password due to your own reasons and cannot open the encrypted .mdz file, you will be **at your own risk**!
> 
> We recommend setting a strong password to prevent brute-force attacks!

#### 3. It can embed more than just images.

mdz files support embedding images, videos, audio, and other downloadable files, utilizing the unique syntax of Archive Markdown Editor.

When you want to insert a video, AME's specific syntax is as follows:

```AME-specific-syntax
![${video}:anything here](/path/to/media.mp4)
```

If your multimedia filename contains spaces (such as "media space.mp4"), you can replace the spaces with "%20":

```AME-specific-syntax
![${video}:anything here](/path/to/media%20space.mp4)
```

In this section, the caption, which was originally a Markdown image statement, has been further subdivided to support multimedia: `${video}:` can contain any content. The `${video}:` part is a fixed-structure multimedia format identifier (note the colon).

The effect is as follows:

[${video}:这里可以填写任何内容](https://github.com/ScottSmith666/Archive-Markdown-Editor/blob/main/document/media/media.mp4)

When you want to insert audio, AME's specific syntax is as follows:

```AME-specific-syntax
![${audio}:anything here](/path/to/media.mp3)
```

The effect is as follows:

[${audio}:这里可以填写任何内容](https://github.com/ScottSmith666/Archive-Markdown-Editor/blob/main/document/media/media.mp3)

Of course, some might also say that Archive Markdown Editor also supports sharing an interesting file along with the .mdz file. AME's unique syntax is as follows:

```AME-specific-syntax
![${file}:anything here](/path/to/download.txt)
```

The effect is as follows:

[${file}:这里可以填写任何内容](https://github.com/ScottSmith666/Archive-Markdown-Editor/blob/main/document/media/download.txt)

Click to save to any location (if you can).

Of course, if you find the audio or video content interesting, you can change its identifier to "file" to download it!

```AME-specific-syntax
![${file}:anything here](/path/to/media.mp4)

![${file}:anything here](/path/to/media.mp3)
```

[${file}:这里可以填写任何内容](https://github.com/ScottSmith666/Archive-Markdown-Editor/blob/main/document/media/media.mp4)

[${file}:这里可以填写任何内容](https://github.com/ScottSmith666/Archive-Markdown-Editor/blob/main/document/media/media.mp3)

#### 4. Intelligent suggestions make writing easier

Archive Markdown Editor features excellent Markdown intelligent suggestions. When you type specific keywords in the editor while editing a document, Archive Markdown Editor will automatically match and display the Markdown statements you want to enter based on those keywords; you simply need to select them.

For intelligent keyword suggestions, please refer to `Menu bar > Help > Markdown Learning...`.

![](https://github.com/ScottSmith666/Archive-Markdown-Editor/blob/main/document/media/suggestions.png)

#### 5. Exporting: HTML and PDF

The menu bar `File > Export...` exports the body of the current tab as **HTML** or **PDF**.

##### Export as HTML

Pick a save location and you are done. The result is `name.html`; whenever the document references local media, AME also creates a `name.media_dir` folder next to it, holding the copied images/videos/audio/downloadable files plus the offline assets of Mermaid, Prism and MathJax (including every tex extension and math font).

That makes the exported HTML **fully usable offline**: code highlighting, diagrams and formulas still work with the network unplugged. Remote image URLs and base64 images are kept as they are.

##### Export as PDF

Clicking "Export As PDF" opens an options dialog first, then asks for the save location:

| Option | Description |
|:---|:---|
| Paper | A3 / A4 / A5 / A6 / Letter / Legal / Tabloid |
| Orientation | Portrait / Landscape |
| Margins | None / Narrow / Standard / Wide. Enabling the footer reserves the minimum bottom margin the footer needs |
| Pages | Only `1-5, 8, 11-13` style ranges are accepted; leave it blank for all pages |
| Print background colors and images | On by default; switch it off and the theme's background/alert colours are not printed |
| Show date, title and page number in footer | Footer reads "date title current page / total pages" |
| Generate PDF outline bookmarks | Built from the document headings (a Chromium experimental feature, some readers hide it) |

The PDF is typeset with the **viewer theme** you selected in Settings, the very same source used by the in-app preview and the exported HTML.

Two differences from exporting HTML:

1. **PDF never creates a `.media_dir` folder.** A PDF is a one-off artefact: local images and mdz embedded images are read from their original absolute paths while laying out and then embedded into the PDF, so the only file produced is the `.pdf`.
2. **Audio and video become static cards in the PDF** (an icon + the file name + the caption). A PDF is a static document and printed player controls cannot be operated, so they are represented honestly as cards.

> [!note]
>
> The body sent to the PDF exporter goes through the same HTML sanitizing rules as the in-app preview, so `<script>`, `<iframe>` and friends are stripped before exporting.
>
> On HarmonyOS a **separate exporter** is used: Electron on that platform has no `printToPDF` backend, so AME lays the document out exactly the same way, screenshots every page and then assembles those full-page images into a PDF. It looks identical, but every page is a bitmap — **text cannot be selected or searched and the files are noticeably larger**; the "background colours and images" and "PDF outline bookmarks" options are not offered there (a bitmap has no background switch and no vector outline to build).

#### 6. Built-in Tools: LaTeX Editor and Mermaid Editor

Menu `Tools > LaTeX Editor...` and `Tools > Mermaid Editor...` each open a "write on the left, see on the right" tool in **its own tab**.

| Area | Content |
|:---|:---|
| Left half | Monaco Editor, the very same one used by the file editor, so font size, line numbers, theme and word wrap follow your editor settings |
| Right half | Live preview. LaTeX is typeset by MathJax, Mermaid is rendered as a diagram. It refreshes about 0.3 s after you stop typing |
| Copy Code | Put the whole left-hand source onto the clipboard so you can paste it straight into your document |
| Clear | Empty the left-hand editor. `Ctrl` `Z` still brings it back |

IntelliSense is the main point of these two tools:

- **LaTeX**: typing a backslash `\` triggers completion, covering Greek letters, operators and relations, arrows, delimiters, big operators, accents and spacing commands; typing `\begin` offers a ready-made environment scaffold with its matching `\end{...}`; inside `\end{` the first suggestions are the environments your document has not closed yet.
- **Mermaid**: the first line offers diagram types (over 20 — `flowchart`, `sequenceDiagram`, `classDiagram`, `stateDiagram-v2`, `erDiagram`, `gantt`, `pie`, `gitGraph`, `mindmap`, `timeline`, ...); once the type is known, suggestions switch to that type's context keywords (e.g. `participant`, `activate`, `note over`, `alt`/`else` under `sequenceDiagram`, or `dateFormat`, `section`, `crit` under `gantt`), and arrow syntax is offered from the second line on.

A few practical notes:

1. **A sample source ships with the first opening**, so the left-right feedback is immediate; once cleared it is not restored automatically.
2. **Switching tabs never loses your work.** Only one tab per tool kind can exist — clicking the menu item again just focuses it, and LaTeX and Mermaid are independent of each other.
3. **Closing the tab does not ask about unsaved changes.** These are scratch pads: nothing is written to any file, so use "Copy Code" and paste into your document if you want to keep it.
4. When Mermaid hits a syntax error, the error text is shown right in the preview and disappears as soon as you fix it.

> [!note]
>
> The preview reuses the very same offline MathJax and Mermaid assets as the in-app preview, so no network is needed. The left-hand side only ever holds source text and is never rewritten by the typesetter.

#### 7. Viewer font scale slider

A small translucent slider sits permanently in the top-right corner of the viewer; it turns fully opaque when you point at it. Drag it left or right to set the **viewer font scale** continuously: far left is 1x, far right is 3x, any decimal in between works, and it applies the moment you let go. The slider deliberately shows no number, to stay out of the way.

| Aspect | Detail |
|:---|:---|
| What grows | Body text, code blocks and tables grow together with their line height, paragraph spacing and indentation |
| Line width | Unchanged. Only the type size grows, the text column still follows the window width, so no extra horizontal scrollbar appears |
| Relation to the UI font scale | The two are independent. In settings, `Appearance > UI Font Scale` covers interface text (menu bar, tabs, settings page - but not the editor or viewer text), while this slider covers the viewer only |
| Remembered | The value is stored in your settings and restored on the next start; drag it back to the far left for 1x |
| Export | HTML and PDF export (including the HarmonyOS page-by-page capture path) lay the document out at the same scale, so the type size on paper matches what you see on screen |

#### 8. File Properties and Find

As soon as the active tab is a document (opened or newly created), two more menu items show up:

| Menu | What it does |
|:---|:---|
| `File > File Properties` | Shows the current document's **file name**, **location** (with `Open Path` and `Copy Path` buttons next to it, for revealing the containing folder and copying the path to the clipboard), **file size** (in KiB) and **modified time** (`yyyy-mm-dd hh:mm:ss`) |
| `Edit > Find` | Opens the editor's find widget - the same as pressing `Ctrl` `F` inside the editor. If you are in preview mode, AME switches to edit mode first |

> [!note]
>
> A document that has never been saved has no on-disk information yet: `File Properties` shows `-` for location, file size and modified time. Save it, then open the dialog again to see the real values.
>
> Both items only exist while the active tab is a document; they stay hidden on the welcome page and on the built-in tool tabs.

#### 9. Interface Theme Color

AME ships with Vue green as its interface color. Change it under `Settings > Appearance > Theme Color`: the dropdown offers 8 presets and the last entry is **Custom** - pick it and a color-code field appears to its right. The `#` is already drawn in front of the field, so you only type six hex digits (short forms like `f0a` are accepted too and expand on blur). Changes apply instantly, no restart needed, and the choice is remembered across sessions.

| Item | Details |
|:---|:---|
| Follows the theme | Menu bar, tabs, buttons, dialog titles, interface icons, the little bar in front of section titles, and the highlight behind selected text in the interface |
| Stays as it is | The editor (Monaco) and the viewer (body typography, code blocks, tables, plus exported HTML and PDF), the two highlights on the welcome page (`Settings...` and `Exit AME`), and the Vue badge under `Powered by` |
| Opacity | Preserved exactly. Translucent backgrounds and shadows only change hue, never alpha, so the visual hierarchy stays the same after you switch colors |
| Relation to the viewer theme | Completely independent. `Theme > Viewer Theme` picks the whole typesetting palette for the viewer, and the viewer always follows that |

> [!note]
>
> Keeping the viewer out of the theme color is deliberate: a viewer theme is already a complete typesetting palette, and exported HTML and PDF use exactly that file. Letting the interface color leak into the viewer would mean one palette on screen and another on paper, so the theme color stops at the interface shell.
>
> An invalid color code (neither six nor three hex digits) is never applied - the field refills itself with the color that is actually in effect once it loses focus.

#### 10. Choosing the text encoding

AME reads and writes UTF-8 by default, but you can pick another encoding. The candidate list has a single source in the main process and covers every text codec iconv-lite supports (100 of them in this version): the UTF family, GBK/GB18030, BIG5, Shift_JIS, EUC-KR, the ISO-8859 series, Windows-125x, the Mac series, KOI8 and the various DOS/CP code pages.

| Where | What it does |
|:---|:---|
| `Edit > File Open Encoding` | A submenu listing every candidate, with a check mark on the one in effect (the check follows the interface theme color). Click an entry and it is stored in your settings and used for every file opened afterwards; with nothing stored, AME opens files as UTF-8 |
| **File encoding (this save only, not stored in settings)** in the Save As dialog | The encoding used by this one save. It is offered for md, txt and mdz alike - an mdz is only a container, and the Markdown inside it is written in that same encoding. Every time the dialog opens, it starts again at the UTF-8 default |
| `Save` (overwrite in place) | Does not ask again: it writes the file back in the encoding it was opened with, so a GBK file does not quietly turn into UTF-8 after one save |

> [!note]
>
> The encoding is not recorded inside the file - AME decodes according to `Edit > File Open Encoding`. Switch that from GBK back to UTF-8 and a file that was saved as GBK will look like gibberish; switch it back to GBK and it reads fine again. Nothing in the file was harmed.
>
> The encoding you pick in the Save As dialog affects only that write, but it is also remembered on the current tab, so later `Save` operations keep using it. It never overwrites the stored open encoding.

#### 11. Editor and viewer themes

`Settings > Theme` holds two independent theme pickers, each with a live preview to its right. The choice applies instantly, is stored in your settings, and is still there the next time you start AME.

| Item | What you can pick | Preview |
|:---|:---|:---|
| `Theme > Viewer Theme` | 15 built-in viewer styles: `default`, `vue`, `lapis`, `notion`, `gitbook`, `mist`, `purple`, `solarized`, `dracula`, `one-dark`, `nord`, `latex`, `devtech`, `aemeath`, `aemeath-dark` - plus any custom theme you made | A real typeset sample document (headings, paragraphs, code blocks, tables, alert boxes). Hover the headings, paragraphs and tables to see their animations |
| `Theme > Editor Theme` | 11 Monaco palettes: `vs`, `atom-light`, `github-light`, `material-light`, `vs-dark`, `darcula`, `material-dark`, `atom-dark`, `github-dark`, `one-dark-pro`, `monokai-pro` | A real Monaco editor, with 18 switchable sample languages (Markdown, HTML, CSS, JavaScript, TypeScript, Python, Java, C, C++, C#, Go, Rust, PHP, Ruby, XML, YAML, SQL, Shell). Font size, line numbers and word wrap from the `Editor` section apply to the preview as well |

> [!note]
>
> The viewer's palette is decided by `Viewer Theme` alone and never by `Appearance > Theme Color`. Exported HTML and PDF (including the HarmonyOS page-by-page path) read that same theme file, and even the PDF page margins are painted in the theme's own background color, so screen and paper agree.
>
> The editor theme belongs to Monaco only; the colors under `Appearance` never leak into the editor or the viewer.

#### 12. Theme Editor (custom viewer theme)

`Settings > Theme > Customize Viewer Theme` opens the **Theme Editor** tab, where a sheet of CSS becomes your own viewer theme.

| Area | Details |
|:---|:---|
| Left half | A Monaco CSS editor. The first time you open it, it is prefilled with the CSS of the built-in `vue` theme, which is easier to edit than a blank page |
| **Theme Name** | Letters, digits and `. _ -` only, must start with a letter or digit, 64 characters at most. A name already used by a built-in theme is refused with "This name is taken by a built-in theme, please pick another" |
| `Manage` | The dropdown lists only the custom themes you have saved (the 15 built-ins are not listed). Picking one loads its CSS into the left half so you can keep editing; every entry carries a **Delete** button that first asks "Delete it?", then removes the CSS file from `.ame_conf/themes` before dropping the entry |
| `Save` | Writes `~/.ame_conf/themes/viewer-theme.<name>.css` (on HarmonyOS, inside `.ame_conf/themes` under appData). Go back to `Theme > Viewer Theme` and the new name is in the dropdown |
| Warning at the top | "Save your custom theme in time. Unsaved changes are lost once this page is closed or AME quits!" - what you type lives in the tab until you save it |

> [!note]
>
> A custom theme is a single CSS file, kept in the same folder and read the same way as a built-in one: the preview, exported HTML and exported PDF all pick it up. Variables your CSS leaves out fall back to the `default` theme, so changing a few colors is enough to get a working theme.
>
> The page follows the interface language, the interface theme color and the interface color settings.

## III. Archive Markdown Editor Hotkey Table

| Operation       | Windows/Linux/HarmonyOS     | macOS         |
|:---------|:-------------------|:----------------|
| New File     | `Ctrl` `N`         | `⌘` `N`         |
| Open File     | `Ctrl` `O`         | `⌘` `O`         |
| Close Tab     | `Ctrl` `W`         | `⌘` `W`         |
| Cut/Copy/Paste | `Ctrl` `X`/`C`/`V` | `⌘` `X`/`C`/`V` |
| Undo/Redo    | `Ctrl` `Z`/`Y`     | `⌘` `Z`/`Y`     |
| Open User Guide   | `Ctrl` `Shift` `H` | `⌘` `Shift` `H` |
| Open Settings     | `Ctrl` `,`         | `⌘` `,`         |
| Find (in the editor) | `Ctrl` `F`     | `⌘` `F`         |
| Exit AME    | `Ctrl` `Q`         | `⌘` `Q`         |

## IV. Set AME as the default app for md, mdz and txt on Linux

> [!note]
>
> This section is about Linux only, and describes the `.deb` package.

Once the `.deb` package is installed, AME has already registered the three types below with the system, so Archive Markdown Editor shows up in GNOME `Settings → Default Applications` and in every file manager `Open With` list:

| File | MIME type |
|:---|:---|
| `.md` | `text/markdown` |
| `.txt` | `text/plain` |
| `.mdz` | `application/prs.archive-markdown-format` (AME's own type, registered by the package) |

There are two ways to hand those files to AME:

1. Right-click a `.md`, `.mdz` or `.txt` file in the file manager → `Open With Other Application` → pick Archive Markdown Editor (GNOME Files needs `Other Options…` first) and tick `Set as default`.
2. From a terminal:

```bash
xdg-mime default archive-markdown-editor.desktop text/markdown
xdg-mime default archive-markdown-editor.desktop text/plain
xdg-mime default archive-markdown-editor.desktop application/prs.archive-markdown-format
```

Check whether it took effect:

```bash
xdg-mime query default text/markdown      # want: archive-markdown-editor.desktop
xdg-mime query filetype ./demo.mdz        # want: application/prs.archive-markdown-format
```

After that, double-clicking a file opens it in AME. If AME is already running, the file is handed to the existing window instead of spawning a second instance.

> [!caution]
>
> `mdz` is a private format of AME and is not in the system MIME database. Without registration it is detected as `application/zip` and fights with archive managers in the `Open With` list, which is why the `.deb` package ships a MIME declaration for `mdz`. Uninstalling the package removes that declaration, but the MIME cache is only refreshed by the next `update-mime-database /usr/share/mime`; the defaults you set yourself in `$HOME/.config/mimeapps.list` have to be cleaned up manually as well.

**AppImage users**: an AppImage does not register anything system-wide on its own. Either

- let an integration tool such as `appimaged` or `AppImageLauncher` import it — it reads the `.desktop` file inside the AppImage, which already carries the MIME types and the launch arguments above;
- or place a `.desktop` file in `$HOME/.local/share/applications/` yourself, point `Exec=` at the absolute path of the AppImage and **keep the trailing `--direct-open-file=%f`**, then add the `mdz` MIME declaration as follows:

```bash
mkdir -p "$HOME/.local/share/mime/packages"
cat > "$HOME/.local/share/mime/packages/archive-markdown-editor.xml" <<'EOF'
<?xml version="1.0" encoding="utf-8"?>
<mime-info xmlns="http://www.freedesktop.org/standards/shared-mime-info">
  <mime-type type="application/prs.archive-markdown-format">
    <glob pattern="*.mdz"/>
    <comment>Archive Markdown Editor archive document</comment>
    <icon name="x-office-document"/>
  </mime-type>
</mime-info>
EOF
update-mime-database "$HOME/.local/share/mime"
update-desktop-database "$HOME/.local/share/applications"
```

## V. Acknowledgements

### Vibe Coding Support

> [!note]
>
> Starting from this version, a `Vibe Coding` workflow has been introduced into the development of AME.
>
> Special thanks to the open-source `Qwen3.8 Flash Next` large language model from Alibaba [https://qwen.ai/](https://qwen.ai/).
>
> Special thanks to `jesdga95` for open-sourcing the `Basalt` inference engine, which makes my smooth local deployment possible [https://github.com/jesdga95/basalt](https://github.com/jesdga95/basalt)
>
> ![jesdga95](https://github.com/ScottSmith666/Archive-Markdown-Editor/blob/main/document/media/jesdga95.jpeg)
>
> Special thanks to `yanmindi` for the `RTX Spark` porting work on `Basalt` [https://github.com/yanmindi/basalt-arm-sm121](https://github.com/yanmindi/basalt-arm-sm121)
>
> And special thanks to `dingzhao100`, who adapted it for `DGX Spark` on top of that work [https://github.com/dingzhao100/basalt-arm-sm121-dgxspark.git](https://github.com/dingzhao100/basalt-arm-sm121-dgxspark.git)
>
> The in-depth development of this project was carried out on a local deployment of the `NVFP4 DQ6_K` build of `Qwen3.8 Flash Next` on a `DGX Spark`.
