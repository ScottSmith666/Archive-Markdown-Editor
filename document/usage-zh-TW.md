# Archive Markdown Editor使用指南

## 一、特色功能與AME特有語法

> [!caution]
> 
> 注意：如果您有跨軟體編寫Markdown的需求，請<u>不要儲存為mdz檔案</u>以及<u>不要使用AME特有語法</u>。將mdz檔案儲存為md檔案即可解決大部分跨軟體編寫Markdown時出現的問題。

#### 1. 新格式“mdz”

> [!tip]
> 
> 傳統Markdown插入多媒體的本質是插入**指定多媒體的位置資訊**（包括線上網址/離線檔案路徑），Markdown並*未與多媒體檔案強綁定*，易出現**多媒體遺失**的問題，影響Markdown文章的閱讀，而且散落的多媒體檔案和Markdown檔案混在一起不方便歸檔管理。
>
> 此格式能在Markdown有效**嵌入圖片、影片、音訊等多媒體檔案**（含PDF、docx、pptx、xlsx、壓縮檔案等常見檔案類型）。
>
> 該檔案格式本質是7-Zip壓縮包，副檔名由原來的*.7z改成了*.mdz，名稱來源：Markdown + 7z。本格式能將多媒體檔案和Markdown有機結合，打包在一起，以後與人分享包含多媒體的Markdown檔案時，只需共用一個檔案即可，不需要為零散的多媒體檔案費心。
>
> 由於微軟Office的*.docx檔案過於笨重不靈活，且難以插入影片和音訊，因此我們亟需一種兼顧Markdown的輕巧靈活舒適和多媒體較強歸檔能力的格式。因此，*.mdz橫空出世！

mdz檔案結構：

```text
以“file_name.mdz”為範例檔名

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

其中，`mdz_contents`、`media_src`這兩個資料夾是固定名稱

內含的md檔案固定命名為content.md，與外層mdz檔案叫什麼名字無關

`media_src`資料夾內部的media檔案名稱沒有要求

> [!tip]
>
> 由於壓縮檔內部不再有任何條目依賴mdz檔名，你可以放心地在檔案管理器裡重新命名.mdz檔案，它依然能被正常開啟。
>
> 早期版本的mdz檔案（內含的md檔名與mdz檔名一致）仍然受到支援：軟體會直接讀取那個md檔案，並在下次儲存時自動改寫為content.md。

開啟mdz檔案時，Archive Markdown Editor會把它解壓縮到mdz檔案所在目錄下名為 `._mdz_content.<mdz檔名>` 的隱藏資料夾中，關閉該文件標籤頁後此資料夾會被清除。由於這個資料夾的名稱取自**當前**檔名，所以重新命名mdz檔案也不會弄丟包內多媒體的連結關係。

> [!caution]
>
> 注意：Archive Markdown Editor讀取mdz檔案時是解壓縮讀取，因此<u>會佔用2倍及以上的儲存空間</u>，請注意。

要保存為mdz十分容易。只要點擊“儲存為”

![]($DOCUMENT_MEDIA/save-as.png)

在儲存為對話方塊的檔案格式選擇下拉方塊中，選擇「Archive MD檔（*.mdz）」即可。

![]($DOCUMENT_MEDIA/save-as-dialog.png)

另外，當你儲存為mdz檔案時，引入的多媒體檔案（透過你的本地絕對路徑）

![md.png]($DOCUMENT_MEDIA/md.png)

會自動嵌入mdz檔案並轉換為mdz媒體路徑。所以，不用擔心多媒體的管理問題，AME會自動幫你收入囊中！

![md.png]($DOCUMENT_MEDIA/mdz.png)

儲存的時候，你發現下面有設定密碼的輸入框。沒錯，你可以為你的mdz檔案設定密碼，保護內容安全！這下面會詳細講到。

![]($DOCUMENT_MEDIA/save-as-dialog.png)

#### 2. 為“mdz”設定密碼

> [!tip]
>
> 由於傳統的Markdown文檔本質上是文字檔，因此可以輕易看到文件內容，毫無隱私安全可言。

還是回到「儲存為」對話框，下方有密碼輸入框。當您在儲存mdz檔案的時候指定密碼，最後儲存的檔案就是帶有密碼的mdz檔案。

指定密碼後，mdz套件內會以7z預設的AES-256加密，同時AME還會開啟7z的「標頭加密」：不只是內文與多媒體的內容，套件內的檔名與目錄結構在未輸入密碼時同樣無法讀取（使用其他解壓工具檢視時同樣需要密碼）。

當然，在您儲存mdz檔案的時候不填寫下方的密碼框，最後儲存的檔案當然就是不含密碼的未加密mdz檔案。

![]($DOCUMENT_MEDIA/save-as-dialog.png)

當Archive Markdown Editor開啟加密mdz檔案時，會第一時間彈出密碼輸入框讓你輸入密碼。如果您輸入錯誤的密碼，檔案不會打開，而是會重複彈出該視窗讓您重新輸入，除非您自己點擊取消，輸入框才會消失。

![]($DOCUMENT_MEDIA/require-password.png)

當成功開啟加密mdz檔案時，您會發現該檔案對應標籤圖示是安全盾牌標誌，這是專屬於加密mdz檔案的標誌，和普通Markdown檔案以及未加密mdz檔案的標籤圖示不一樣。

![]($DOCUMENT_MEDIA/encrypt-tab.png)

> [!caution]
>
> 再次提醒：為防止資料洩露，Archive Markdown Editor**不會以任何方式持久化保存您的密碼**，請自行牢記密碼！如因自身原因密碼遺失導致加密mdz檔案打不開的，**後果自負**！
> 
> 建議設定複雜度較高的密碼以免被暴力破解！

#### 3. 所能嵌入的，不只是圖片哦

mdz文件支援嵌入圖片、影片、音訊以及其他可下載文件，其中用到了Archive Markdown Editor特有語法。

當您想插入影片時，AME特有語法如下：

```AME-specific-syntax
![${video}:這裡可以填寫任何內容](/path/to/media.mp4)
```

如果你的多媒體檔案名稱有空格（如「media space.mp4」）可以用「%20」取代空格：

```AME-specific-syntax
![${video}:這裡可以填寫任何內容](/path/to/media%20space.mp4)
```

其中，在原來是Markdown圖片語句的caption部分做了格式細分，用以支援多媒體：`${video}:這裡可以填入任何內容`中，`${video}:`部分是結構固定的多媒體格式識別碼（注意不要丟了英文冒號）

效果如下：

![${video}:这里可以填写任何内容]($DOCUMENT_MEDIA/media.mp4)

當您想要插入音訊時，AME特有語法如下：

```AME-specific-syntax
![${audio}:這裡可以填寫任何內容](/path/to/media.mp3)
```

效果如下：

![${audio}:这里可以填写任何内容]($DOCUMENT_MEDIA/media.mp3)

當然有人還說，我想讓一個有趣的檔案隨mdz分享時，Archive Markdown Editor也是支援的。 AME特有語法如下：

```AME-specific-syntax
![${file}:這裡可以填寫任何內容](/path/to/download.txt)
```

效果如下：

![${file}:这里可以填写任何内容]($DOCUMENT_MEDIA/download.txt)

點擊即可儲存至任何位置。

當然覺得裡面的音訊、影片有趣，也可以把它的識別碼改成file，這樣就能下載囉！

```AME-specific-syntax
![${file}:這裡可以填寫任何內容](/path/to/media.mp4)

![${file}:這裡可以填寫任何內容](/path/to/media.mp3)
```

![${file}:这里可以填写任何内容]($DOCUMENT_MEDIA/media.mp4)

![${file}:这里可以填写任何内容]($DOCUMENT_MEDIA/media.mp3)

#### 4. 智慧提示，編寫更方便

Archive Markdown Editor具有優秀的Markdown智慧提示功能。當您在編輯文件時在編輯器中鍵入特定關鍵字後，Archive Markdown Editor便會根據您鍵入的關鍵字自動匹配您想輸入的Markdown語句並顯示，您只需要選擇就行。

智慧提示關鍵字請參考`選單列 > 幫助 > Markdown語法學習...`。

![]($DOCUMENT_MEDIA/suggestions.png)

#### 5. 匯出：HTML 與 PDF

選單列 `檔案 > 匯出...` 可以將目前頁籤的正文匯出為 **HTML** 或 **PDF**。

##### 匯出HTML

選好儲存位置即完成。產物是 `匯出名.html`；正文裡用到本地多媒體時，AME 會在同目錄再建一個 `匯出名.media_dir` 資料夾，存放複製過去的圖片/音訊影片/可下載檔案，以及 Mermaid、Prism、MathJax（含全部 tex 擴充與公式字型）的離線資源。

所以匯出的 HTML **完全離線可用**：斷網開啟依然有程式碼高亮、流程圖和公式。線上圖片URL與 base64 圖片照原樣保留。

##### 匯出PDF

點「匯出為PDF」後會先跳出參數框，確認後再選擇儲存位置：

| 參數 | 說明 |
|:---|:---|
| 紙張 | A3 / A4 / A5 / A6 / Letter / Legal / Tabloid |
| 方向 | 縱向 / 橫向 |
| 頁邊距 | 無 / 窄 / 標準 / 寬。勾選頁尾時會自動留出頁尾所需的最小邊距 |
| 頁碼範圍 | 只接受 `1-5, 8, 11-13` 這種寫法，留空表示匯出全部 |
| 列印背景色與圖片 | 預設開啟；關掉後主題裡的底色、提示塊底色不會被列印出來 |
| 頁尾顯示日期、標題與頁碼 | 頁尾內容為「日期 標題 目前頁 / 總頁數」 |
| 產生PDF書籤大綱 | 依正文標題產生PDF大綱（Chromium 實驗特性，個別閱讀器不顯示） |

PDF 的排版使用你在設定中選取的**檢視器主題**，與 app 內預覽、匯出 HTML 是同一來源。

和匯出 HTML 有兩點不同：

1. **PDF 不會建立 `.media_dir` 附屬目錄**。PDF 是一次性產物，本地圖片和 mdz 內嵌圖片在排版時依原始絕對路徑直接讀取並嵌入 PDF，所以產物只有一個 `.pdf` 檔案。
2. **音訊和影片在 PDF 裡是「靜態卡片」**（圖示 + 檔案名稱 + 說明文字）。PDF 是靜態文件，播放器控件印出來也按不動，所以如實表示成卡片。

> [!note]
>
> 匯出 PDF 的正文與 app 內預覽走同一套 HTML 淨化規則，`<script>`、`<iframe>` 一類的內容在匯出前會被剝除。
>
> HarmonyOS 版走的是**另一套匯出方法**：該平台的 Electron 沒有 `printToPDF` 後端，AME 改為按同樣的排版結果逐頁截圖，再把整頁圖片拼成 PDF。成品觀感一致，但每一頁都是位圖——**文字不可選取、不可搜尋，檔案也明顯更大**；「列印背景色與圖片」和「產生PDF書籤大綱」兩個選項在該平台不提供（位圖沒有背景開關，也沒有矢量大綱可產生）。

#### 6. 內建工具：LaTeX編輯器與Mermaid編輯器

功能表列 `工具 > LaTeX編輯器...` 與 `工具 > Mermaid編輯器...` 會各自以**獨立分頁**開啟一個「左寫右看」的小工具。

| 區域 | 內容 |
|:---|:---|
| 左半邊 | Monaco Editor，與內文編輯區同源，字型大小、行號、主題、自動換行等跟隨設定中的編輯器設定 |
| 右半邊 | 即時預覽。LaTeX 用 MathJax 排版，Mermaid 直接渲染成圖。停筆約 0.3 秒自動重新整理 |
| 拷貝原始碼 | 把左側原始碼整份拷進剪貼簿，直接貼回內文 |
| 清空 | 清空左側編輯區，`Ctrl` `Z` 還能復原回來 |

智慧提示是這兩個工具的主要用處：

- **LaTeX**：鍵入反斜線 `\` 觸發補全，涵蓋希臘字母、運算子與關係符、箭頭、定界符、大型運算子、重音與間距等指令；鍵入 `\begin` 會直接給出帶配對 `\end{...}` 的環境腳手架；在 `\end{` 處優先提示文件裡尚未閉合的那個環境。
- **Mermaid**：首行提示圖類型（`flowchart`、`sequenceDiagram`、`classDiagram`、`stateDiagram-v2`、`erDiagram`、`gantt`、`pie`、`gitGraph`、`mindmap`、`timeline` 等 20 餘種）；圖類型確定後，接著依類型給上下文關鍵字（例如 `sequenceDiagram` 下的 `participant`、`activate`、`note over`、`alt`/`else`，`gantt` 下的 `dateFormat`、`section`、`crit`），非首行還會補箭頭寫法。

幾點使用說明：

1. **首次開啟自帶一段範例原始碼**，方便立刻看到左右連動的效果；清空後不會自動補回來。
2. **切換分頁內容不會遺失**。同一類工具同時只會開一個分頁，重複點功能表只是切過去，不會重複開啟；LaTeX 與 Mermaid 彼此獨立。
3. **關閉分頁不會跳「未儲存」確認**。這兩個工具是草稿板，內容不寫進任何檔案，想留存就點「拷貝原始碼」貼進內文再儲存。
4. Mermaid 遇到語法錯誤時，右側直接把錯誤文字顯示出來，改對了就會恢復。

> [!note]
>
> 預覽用的是與 app 內預覽同一套 MathJax 與 Mermaid 離線資源，不需要聯網。左側編輯區只有原始碼，不會被公式排版改寫。

#### 7. 渲染區字體放大滑鈕

預覽/渲染區的右上角常駐一個半透明的小滑鈕，滑鼠移上去會變清晰。用滑鼠左右拖曳即可無級調節**渲染區字體放大倍數**：最左為1倍，最右為3倍，1~3之間的任意小數都支援，鬆手即刻生效。滑鈕上刻意不寫數字，以保持畫面簡潔。

| 項目 | 說明 |
|:---|:---|
| 放大範圍 | 內文、程式碼區塊、表格的字型大小連同行高、段落間距、縮排一起放大 |
| 螢幕行寬 | 保持不變。放大只改字型大小，內文寬度仍跟著視窗走，不會因此多出橫向捲軸 |
| 與介面字體的關係 | 兩者互不影響。設定裡的`外觀 > 介面字體放大倍數`管的是選單、分頁、設定頁等介面文字（編輯器內文與渲染內文除外），這個滑鈕只管渲染區 |
| 自動記住 | 倍數會寫進設定，下次啟動仍是上次的值；拖到最左即回到1倍 |
| 匯出 | 匯出HTML與PDF（含HarmonyOS版逐頁成像那條路徑）都按同一倍數排版，紙上看見的字型大小與螢幕上放大後的一致 |

#### 8. 文件屬性與尋找

只要目前分頁是一份文件（開啟的或新建的都算），選單列就會多出這兩項：

| 選單 | 作用 |
|:---|:---|
| `文件 > 文件屬性` | 彈窗顯示目前文件的**文件名**、**所在路徑**（右側帶有「打開路徑」「複製路徑」兩個按鈕，分別用於開啟所在目錄與把路徑複製到剪貼簿）、**文件大小**（以KiB為單位）與**修改時間**（`yyyy-mm-dd hh:mm:ss`） |
| `編輯 > 尋找` | 叫出編輯器的尋找工具列，效果與在編輯器裡按`Ctrl` `F`相同；目前處於「預覽模式」時會先自動切換到編輯模式再彈出 |

> [!note]
>
> 新建但**尚未儲存**的文件還沒有落盤資訊，「文件屬性」裡的所在路徑、文件大小、修改時間一律顯示為「-」；儲存之後再點開，顯示的就是儲存後的真實資訊。
>
> 這兩項只在目前分頁是文件時出現，停在歡迎頁或內建工具分頁時不顯示。

#### 9. 介面主題色

AME的介面配色預設就是那抹Vue綠。在`設定 > 外觀 > 主題色`裡可以換掉它：下拉清單給了8個預設色，最後一項是**自訂**——選取後右邊會出現一個顏色碼輸入框，井號已經畫在框前，你只填六位十六進位就行（`f0a`這類三位短寫也認，失焦時自動展開成六位）。改完即時生效，不用重啟，選取的顏色會寫進設定，下次啟動仍是它。

| 項目 | 說明 |
|:---|:---|
| 會跟著變 | 功能表列、分頁、各類按鈕、彈窗標題、介面圖示、欄目標題前的小豎條、介面裡選取文字的高亮底色 |
| 不會跟著變 | 編輯器（Monaco）與渲染區（正文排版、程式碼區塊、表格，以及匯出的HTML與PDF），歡迎頁「設定...」「退出AME」兩處高亮，歡迎頁「Powered by」裡的Vue徽標 |
| 不透明度 | 原樣保留。半透明的底色與陰影只換色相，透明度一個位元組都不改，所以換色之後介面的輕重層次和原來一致 |
| 與檢視器主題的關係 | 互不相干。`主題 > 預覽區主題設定`選的是渲染區那一整套排版配色，渲染區永遠按它走，不受這裡影響 |

> [!note]
>
> 渲染區是刻意留在主題色之外的：檢視器主題本身就是一整套排版配色，匯出HTML與PDF用的也是同一份。真讓主題色滲進渲染區，就會出現螢幕上一個配色、紙上是另一個配色，所以主題色只管到介面外殼為止。
>
> 顏色碼填錯（不是六位也不是三位十六進位）時不會套用，輸入框失焦後會自動回填成目前真正生效的顏色。

#### 10. 依字元集編碼開啟與儲存

AME預設以UTF-8讀寫檔案，也可以換成你要的編碼。候選清單來自iconv-lite，涵蓋它支援的全部文字編碼（目前版本100項）：UTF系、GBK/GB18030、BIG5、Shift_JIS、EUC-KR、ISO-8859系列、Windows-125x、Mac系列、KOI8與各類DOS/CP代碼頁都在裡面。

| 入口 | 作用 |
|:---|:---|
| `編輯 > 檔案開啟字元集` | 子清單列出全部候選，目前生效的那一項打勾（勾的顏色跟著介面主題色走）。點一項就寫進設定庫，並立刻用於之後開啟的檔案；庫裡沒有記錄時按UTF-8 |
| 「另存新檔」彈窗裡的**儲存檔案的字元集編碼（僅本次生效，不寫入設定）** | 這一次儲存要用什麼編碼。md、txt、mdz三種副檔名都能選——mdz只是容器，包內那份主Markdown同樣按它寫；彈窗每次開啟都先回到預設的UTF-8 |
| 「儲存」（就地覆蓋） | 不再問你，直接按這個檔案當初被開啟時用的編碼原樣寫回，GBK開啟的檔案不會存一次就變成UTF-8 |

> [!note]
>
> 編碼不會寫進檔案本身，AME只按`編輯 > 檔案開啟字元集`這道設定去解碼。所以把它從GBK換回UTF-8之後，再開啟一個當年按GBK儲存的檔案會看到亂碼——把開啟字元集換回GBK，內容就又對了，檔案本身沒有被改壞。
>
> 「另存新檔」裡選的編碼只影響那一次落盤，但會同時記在目前分頁上，之後的「儲存」跟著它走；換編碼另存不會污染設定庫裡的開啟編碼。

#### 11. 編輯區與渲染區的主題樣式

`設定 > 主題`下有兩個彼此獨立的主題項，右邊都帶即時示例預覽，點選即生效、寫進設定，下次啟動仍是它。

| 項目 | 可選內容 | 示例預覽 |
|:---|:---|:---|
| `預覽區主題設定` | 15套內建渲染區排版樣式：`default`、`vue`、`lapis`、`notion`、`gitbook`、`mist`、`purple`、`solarized`、`dracula`、`one-dark`、`nord`、`latex`、`devtech`、`aemeath`、`aemeath-dark`，再加上你自己做的主題 | 右邊是一份真實排版的範例文件（標題、段落、程式碼區塊、表格、提示區塊），把滑鼠移到標題、段落與表格上可以看到各自的動效 |
| `編輯區主題設置` | 11套Monaco配色：`vs`、`atom-light`、`github-light`、`material-light`、`vs-dark`、`darcula`、`material-dark`、`atom-dark`、`github-dark`、`one-dark-pro`、`monokai-pro` | 右邊是真正的Monaco編輯器，可切換18種示例語言（Markdown、HTML、CSS、JavaScript、TypeScript、Python、Java、C、C++、C#、Go、Rust、PHP、Ruby、XML、YAML、SQL、Shell）；「編輯器」欄目裡的字型大小、行號、自動換行等設定在示例裡同樣即時生效 |

> [!note]
>
> 渲染區的配色由`預覽區主題設定`單獨決定，不受`外觀 > 主題色`影響。匯出HTML、匯出PDF（含HarmonyOS那條逐頁成像的鏈路）讀的都是這一份主題CSS，PDF頁邊留白也鋪成主題自己的底色，所以螢幕上和紙上是同一個配色。
>
> 編輯區主題只歸Monaco管；`外觀`裡的介面配色（主題色、介面空白處顏色、介面預設文字顏色）不會滲進編輯器與渲染區。

#### 12. 主題編輯器（自訂預覽區主題）

點`設定 > 主題 > 自訂預覽區主題`會開啟「主題編輯器」分頁，在這裡寫一份CSS就能得到自己的渲染區主題。

| 區域 | 說明 |
|:---|:---|
| 左半邊 | Monaco的CSS編輯器。第一次開啟時先拿內建`vue`主題的CSS填好當範本，改比從空白寫起省事 |
| **主題名稱** | 只能用字母、數字與`. _ -`，且要以字母或數字開頭，不超過64個字元；與內建主題撞名會提示「主題名稱與內建主題撞名，請換一個名稱」 |
| **管理** | 下拉裡只列你存過的自訂主題（內建那15套不出現）。點一個名稱就把它的CSS載進左半邊接著改；每項右側帶**刪除**，點了先問「確認刪除？」，確認後先刪掉`.ame_conf/themes`裡的那份CSS檔案，再把這一項從下拉裡摘掉 |
| **儲存** | 依主題名稱寫成`~/.ame_conf/themes/viewer-theme.<名稱>.css`（HarmonyOS寫在appData下的`.ame_conf/themes`）。存好之後再進`主題 > 預覽區主題設定`，下拉裡就多了它 |
| 上方警告 | 「請及時儲存自訂主題樣式，如未儲存就關閉本頁或退出程式，變更將遺失！」——寫下的東西只活在分頁裡，不落盤 |

> [!note]
>
> 一份自訂主題就是一個CSS檔案，和內建主題同目錄、同取用方式：預覽、匯出HTML、匯出PDF都讀它。CSS裡沒寫到的變數會落回`default`那一份的兜底值，所以只改幾行顏色也能正常用。
>
> 本頁文案跟隨介面語言，配色跟隨介面主題色與介面配色設定。

## 二、Archive Markdown Editor快速鍵表

| 操作       | Windows/Linux/HarmonyOS平台   | macOS平台         |
|:---------|:-------------------|:----------------|
| 新建文件     | `Ctrl` `N`         | `⌘` `N`         |
| 開啟文件     | `Ctrl` `O`         | `⌘` `O`         |
| 關閉頁面     | `Ctrl` `W`         | `⌘` `W`         |
| 剪下/拷貝/貼上 | `Ctrl` `X`/`C`/`V` | `⌘` `X`/`C`/`V` |
| 撤銷/重做    | `Ctrl` `Z`/`Y`     | `⌘` `Z`/`Y`     |
| 開啟使用指南   | `Ctrl` `Shift` `H` | `⌘` `Shift` `H` |
| 開啟設定     | `Ctrl` `,`         | `⌘` `,`         |
| 尋找（編輯器內） | `Ctrl` `F`         | `⌘` `F`         |
| 退出AME    | `Ctrl` `Q`         | `⌘` `Q`         |

## 三、在Linux上把AME設為md、mdz、txt的預設開啟方式

> [!note]
>
> 本節只針對Linux平台，並以deb包為準。

裝好deb包後，AME 已經自動向系統登記好下面三種類型，所以 GNOME「設定 → 預設應用程式」以及檔案管理器右鍵「開啟與」的清單裡都會直接出現 Archive Markdown Editor：

| 檔案 | MIME 類型 |
|:---|:---|
| `.md` | `text/markdown` |
| `.txt` | `text/plain` |
| `.mdz` | `application/prs.archive-markdown-format`（AME 私有類型，隨包註冊） |

把它們交給 AME 有兩種做法：

1. 在檔案管理器裡右鍵 `.md`、`.mdz` 或 `.txt` 檔案 → 「開啟與」→ 選取 Archive Markdown Editor（GNOME Files 要先點「其他選項…」），並勾選「設為預設」。
2. 命令列：

```bash
xdg-mime default archive-markdown-editor.desktop text/markdown
xdg-mime default archive-markdown-editor.desktop text/plain
xdg-mime default archive-markdown-editor.desktop application/prs.archive-markdown-format
```

確認是否已經生效：

```bash
xdg-mime query default text/markdown      # 預期輸出 archive-markdown-editor.desktop
xdg-mime query filetype ./範例.mdz         # 預期輸出 application/prs.archive-markdown-format
```

設定完成後，雙擊檔案即可以 AME 開啟；若 AME 已經在執行，檔案會被交給現有視窗，不會再多起一個實例。

> [!caution]
>
> `mdz` 是 AME 的私有格式，系統 MIME 庫裡原本沒有它，不註冊就會被識別成 `application/zip`，在「開啟與」裡和壓縮軟體互相干擾，所以 deb 包會附上一份 `mdz` 的 MIME 宣告。解除安裝 deb 包時這份宣告會隨包刪除，但 MIME 快取要等下一次 `update-mime-database /usr/share/mime` 才重新整理；`$HOME/.config/mimeapps.list` 裡手動設過的預設項目也需要自行清理。

**AppImage 使用者**：AppImage 不會自行寫入任何系統登記，兩種選擇：

- 交給 `appimaged`、`AppImageLauncher` 這類整合工具，它會讀取 AppImage 內建的 `.desktop`（裡面已經帶好上面的 MIME 類型和啟動參數）替你註冊；
- 或自己在 `$HOME/.local/share/applications/` 放一份 `.desktop`，`Exec=` 指向 AppImage 的絕對路徑並**保留結尾的 `--direct-open-file=%f`**，再按下面的寫法補上 `mdz` 的 MIME 宣告：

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
