# english-quiz 工作紀錄與說明

這個檔案是給「下一次接手的人」看的（包括在家裡電腦開 Claude Code 時，Claude 會自動讀這個檔案）。
最後更新：2026-12-13（看影片學英文再加 Echo English 16 部 v77～v92＝共 92 部，分初／中／高階，見「看影片學英文」一節的「Echo English」）；2026-12-13（看影片學英文加 Daily English Voices 12 部＝共 76 部，見「看影片學英文」一節）；2026-12-12（看影片學英文擴充到 64 部：動物短片 20、修理 8、做菜 5、初階生活對話 15，見「看影片學英文」一節的「擴充到 64 部」）；2026-12-12（看影片學英文擴充成初／中／高三階共 16 部，見「看影片學英文」一節）；2026-12-12（單字測驗新增「🧩 單字配對」，見「單字配對」一節）；2026-12-12（新做「看影片學英文」watch/＋首頁方塊，第 1 部斑馬與母獅，見「看影片學英文」一節）；2026-11-21（新做「寫作園地」`writing/`：Unit 1 我的週末、Unit 2 我的寵物，說→寫五步驟＋英檢造句練習＋短文自動檢查／文法拼字／AI 建議，見「寫作園地」一節）；2026-11-20（單字區新開「LaLa Word 一字多義」區，18 個單元全部做好；英文測驗系統 5711 個小音檔合併成每單元一個 all.mp3，網站檔案數從約 19,417 降到約 13,902，見「國中單字分科區」的「音檔合併」；單字區投影片改用單字卡的音檔、刪掉 2722 個重複的 slide 音檔，網站檔案數回到 Cloudflare 上限以下；u21～u40 音檔也放大音量，見「國中單字分科區」的「投影片音檔共用」）；2026-11-19（公司電腦：單字區新做 Unit 21 語言、22 節日、23 職業、24 天氣與大自然、25 地理名詞、26 動物與昆蟲、27 冠詞與限定詞、28 代名詞、29 疑問詞、30 be 動詞與助動詞、31～40 介系詞到副詞＝主題 2000 字全部完成）；2026-11-18（家裡電腦：單字區新做 Unit 17 地點與位置、Unit 18 交通、Unit 19 尺寸與測量、Unit 20 國家與區域，見「國中單字分科區」；同一天電腦版讀了 BRANDEN 的 WORD UP 熟悉度＋GEPT 成績，見「WORD UP（已購買的網頁版）整合」一節）。

## ⭐ 最新進度與回家要做的事（2026-11-04 公司電腦，回家電腦先讀這節）

**今天在公司做的（english-quiz，已 Push）**
1. 單字區（國中2000字）新做 **Unit 13 顏色、14 運動興趣嗜好、15 房子與公寓、16 學校**（單字卡＋投影片＋測驗＋照片＋語音），測驗都用正確答案驗證過滿分。細節見下面「國中單字分科區」。
2. 單字區名稱改成「**國中2000字．分科練習**」（總目錄卡片與單字區標題）。
3. **單字學習進度功能**（使用者要求，細節見「國中單字分科區」最後的說明）：每個登入者各自——答錯的字紅色、答對的字暗灰色；下次測驗只考還沒答對的字；全部答對整單元變灰、不用再背；單字卡上方和單字區目錄顯示答對率、答對幾個、還有幾個紅字。**進度只存在作答那台裝置**（localStorage），還沒存到雲端；使用者若要跨裝置要改成存試算表（要改 Apps Script 後端）。
4. 圖解單字（vocab-king）：目錄 14 張分類卡、居家 10 主題、校園 4 主題、醫院 3 主題的單字換成照片（細節在 vocab-king 的 CLAUDE.md）。**vocab-king 還有 4 筆 commit 在公司電腦沒 Push**——公司電腦要先 Push，家裡才 Pull 得到。

**回家電腦要做的事**
1. GitHub Desktop：english-quiz、vocab-king 都先 **Pull**。
2. ✅（2026-11-04 晚上家裡電腦已處理）查過家裡電腦：**`w2000_u03.py`～`w2000_u12.py` 從來不存在**——11-03 晚上那次（在 `H:\2000單字` 開的 Claude）是拿 Unit 2 的 HTML 當模板直接做 u03～u12 的網頁，沒有用 `build_vocab.py`。所以 `UNITS` 現在是 u01、u02、u13～u16（快取版本照公司的 `20261104e`），重跑 `build_vocab.py` 6 個單元都能產生，網頁內容和 repo 一致。家裡另外做的一份 Unit 13 以公司版為準，舊的家裡版備份在家裡電腦 `H:\githubdata\english-quiz-本機備份-20261104`（不在 repo）。**u03～u12 之後若要改，直接改 HTML，或另外補資料檔。**
3. （已做，見上一項）
4. ✅（2026-11-18 家裡電腦已照課本做完 **Unit 17 Places & locations**、**Unit 18 Transportation**、**Unit 19 Sizes & measurements**、**Unit 20 Countries and areas**，見「國中單字分科區」）下一個是 **Unit 21 Languages 語言**（印刷頁第 69 頁下半，只有 Chinese、English 2 個字）。以下是當時的說明：**2026-11-18 在公司電腦曾照教育部 2000 字試做 Unit 17（當時 I: 槽沒連上，找不到課本），使用者要求全部退回，改在家裡電腦照課本做**（**家裡電腦的課本在本機 H: 槽**，11-03 就是在 `H:\2000單字` 做 u03～u12，從那裡找；找不到再問使用者。注意 `H:\2000單字\vocab\`（w2000 資料夾＋index.html，11-04 01:13）是 11-03 那次做網頁的**舊工作副本，不是最新版**，網頁一律以 repo 為準，不要從那裡複製回 repo。公司電腦的 H: 是 Google 雲端硬碟，不是這個；公司電腦要等 I: 槽連上才讀得到課本）。照片做法：在內建瀏覽器開 Pexels 搜尋頁，用頁面內 `fetch('/search/<關鍵字>/?orientation=landscape')` 一次抓所有字的候選，Python 下載縮圖（`https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&w=400`）拼成對照表逐張看過再挑。
5. 之前就有的：把 `points.js` 複製回 english-quiz-plan 的主檔（見下方待辦）。**11-04 points.js 又改了（Cloudflare 登入），複製最新版。**
6. Cloudflare 登入（見下一節「登入改成 Cloudflare Access＋Google 帳號」）：使用者照首頁 repo `CLOUDFLARE-SETUP.md` 設後台；第二階段要改 plan repo 的 Code.gs（加 `cfUser_`）。

## 登入改成 Cloudflare Access＋Google 帳號（2026-11-04 規劃，程式已做好、等使用者設定後台）

- **2026-11-04 晚上**：後台已設好，新網址 `https://learn-6td.pages.dev`（2026-11-05 改成 `https://bmlearn.pages.dev`），家長 Gmail 登入後 `/api/me` 回 `PARENT` ✅；還沒用孩子帳號、測驗、點數實測。詳細進度在首頁 repo 的 CLAUDE.md。

- 使用者選定：學習網站跟股票網站一樣用 Cloudflare 保護（但兩邊完全分開），BRANDEN、MELISSA 用自己的 Google 帳號、家長用自己的 Gmail 登入，不再「選名字＋4 位數 PIN」。
- 6 個 repo 由首頁 repo（jenlin2002.github.io）的 GitHub Actions「部署到 Cloudflare Pages」合成一個網站（Pages 專案 `bmlearn`，網址 **https://bmlearn.pages.dev**，路徑和 GitHub Pages 一樣；2026-11-05 從 learn-6td.pages.dev 改名，舊網址和 jenlin2002.github.io 都轉到這裡，後台步驟在首頁 repo `CLOUDFLARE-SETUP.md` 第七節），`functions/api/me.js` 用 Access 憑證＋`USER_MAP`（Cloudflare 變數，email 不放 repo）回傳登入者名字。
- `points.js`（各站副本內容相同）：在 Cloudflare 網址打開時問 `/api/me`，自動設定 `quizStudentName`、不出現「你是誰？」關卡；第一階段每台裝置第一次只問一次自己的 PIN；第二階段（Code.gs 加 `cfUser_`、Cloudflare 設 `POINTS_SECRET`）點數改走 `/api/points`，不用 PIN。登出會連 Google 登入一起登出。在 jenlin2002.github.io 舊網址一切照舊。
- 後台設定步驟、測試方法、第二階段 Code.gs 改法都在首頁 repo 的 `CLOUDFLARE-SETUP.md`。密碼、金鑰一律使用者自己在 Cloudflare／GitHub／Google 後台輸入。
- 之後新做的頁面照舊用相對路徑；子站寫死的 `https://jenlin2002.github.io/` 部署時會自動改成 `/`。Cloudflare Pages 單檔上限 25 MB、整站 20000 個檔（2026-11-04 約 15300 個；2026-11-20 一度到約 20035 個、超過上限，單字區投影片改共用音檔後約 17300 個。**新增大量音檔前先估總數**，六個 repo 去掉 tools／.git 後的檔案數加起來），大檔（>24 MB）部署時自動改由 `/api/big` 轉給登入的人（2026-11-05 起；要有 `REPOS_TOKEN`，repo 改 Private 也能讀；金鑰到期要重做，見首頁 repo `CLOUDFLARE-SETUP.md` 第八節）。寫頁面照舊連原本的相對路徑，不用改。
## 使用者與工作方式（四個 repo 共用同一段，2026-10-13）

- 使用者在三個地方用 Claude Code：**家裡電腦、公司電腦**（兩台都有 GitHub Desktop，用它 Pull／Push）、**外出用手機 App（雲端版）**。學習成長網站已經做很久了，不用從頭介紹。
- **不用教 git／GitHub Desktop／PowerShell 的操作。** 改完直接開 PR 合併到 `main`（使用者另一台電腦用 GitHub Desktop Pull 就好），只要回報「改了什麼、合併到哪裡」。
- 一律用**繁體中文**回覆。
- **每次結束前**：把這次做的事、待辦更新到這個 CLAUDE.md，合併到 `main`，下一個地方 Pull 後就接得上。
- 學習網站的 repo（都在 jenlin2002 底下，GitHub Pages 從 `main` 發布）：
  `jenlin2002.github.io`（網站首頁＝成長學習館總入口、點數存摺、B&M 學習 App）、`english-quiz`（英文測驗系統）、
  `daily_life_listening`（美式生活館）、`vocab-king`（圖解單字）、`nat-geo-reading`（國家地理風閱讀）、`exam-bank`（段考題庫）。
  雲端版只讀得到這次有載入的 repo；要改的 repo 沒載入時，直接用 add_repo 加進來。
- 股票（`stock`、`stock-dashboard`）和學習網站分開，學習網站裡不要放股票相關的東西。

## 網站與 repo 的關係

| 網址 | repo | 內容 |
|---|---|---|
| jenlin2002.github.io | `jenlin2002.github.io` | 網站首頁（總目錄），有 English quiz、美式生活館等入口 |
| jenlin2002.github.io/english-quiz/ | `english-quiz`（這個 repo） | 英文測驗系統：第一期、第二期、第三期 |
| jenlin2002.github.io/daily_life_listening/ | `daily_life_listening` | 美式生活館（生活實況英語） |

- 網站由 GitHub Pages 從各 repo 的 `main` 分支發布；改完要合併到 `main`，約 1–2 分鐘後上線。
- 學生：BRANDEN、MELISSA。測驗成績透過 Google Apps Script 同步到 Google 試算表（網址寫在每個 quiz.html 的 `DEFAULT_SYNC_URL`）。

## 檔案結構

- `index.html`：英文測驗系統總目錄（第一期、第二期、第三期三張卡片）。
  **注意：這裡不要放美式生活館的連結**（使用者要求移除，美式生活館只從網站首頁進入）。
- `course1.html` 與根目錄的 `第N週投影片.html`、`第N週互動測驗.html`：第一期（已完成）。
- `course2/`：第二期（**已全部完成**）
  - `pre1/`、`pre2/`、`pretest/`：先修 2 週與前測
  - `w01`–`w20/`：每週 `slides.html`（投影片）＋ `quiz.html`（測驗）＋ `audio/`（投影片語音）
  - 複習週 `w05`、`w10`、`w15`、`w20` 只有 quiz.html
  - `img/`：聽力看圖題用的 8 張照片（Pexels，出處在 `img/PHOTO-CREDITS.md`）
- `course3/index.html`：第三期總目錄（**只有規劃，內容還沒做**）
- `tools/course2_gen/`：產生第二期第 16–20 週投影片與測驗的程式（見該資料夾的 README）

## 第三期（中高階）`course3/`（2026-11-29 開始做，使用者：「繼續完成文法中高階部份的各單元」）

- 照 `course3/index.html` 的規劃（先修 2 週＋銜接前測＋30 週、六個階段）。english-quiz-plan 另有一份 `3-第三期目錄-兩版本.html`（兼顧大考版／專注英檢版，週次主題和網站目錄不完全一樣），**目前照網站目錄做**。
- 格式完全沿用第二期：投影片 `slides.html`（16:9、🔊 語音合併成 `audio/all.mp3`）＋測驗 `quiz.html`（第二期 w14 的模板，64 題：文法 20．閱讀 10．克漏字 4．單字 10．聽力 15．口說 5；eqfix 訂正、計點）。程度拉到高中／英檢中高級。看圖聽力題借用第二期的 8 張照片 `../../course2/img/`。
- 產生程式 `tools/course3_gen/`：`c3.py`（借用 `tools/course2_gen/sl.py` 投影片小工具、`course2/w14/quiz.html` 範本，換成第三期字樣；`build_pretest()` 用 `course2/pretest` 範本）、`build3.py pre1 w01 …`（產生頁面→錄音→放大→合併 all.mp3，要設 `KOKORO_DIR`；`--quiz-only` 只重做測驗，**不要用一般模式重做已合併音檔的投影片以外的東西**——一般模式會刪掉 audio 重錄）。每單元資料：`<id>_slides.py`（`T` 標題、`S` 投影片清單，第一頁用 `title3()`）＋`<id>_data.js`。試算表 label `III Pre 1`、`III Week N`、`III Pretest`。
- **家裡電腦 Kokoro 模型**在 `H:\githubdata\daily_life_listening\tools\models`（`$env:KOKORO_DIR` 指到那裡）。
- 已做（2026-11-29 家裡電腦）：**先修 1 長句拆解**（16 頁投影片、34 句語音）、**先修 2 構詞入門**（15 頁、23 句）、**銜接前測**（第二期重點 15 題文法）。在 127.0.0.1（沒登入）檢查過：題數、選項不重複、看圖照片載入、5 題口說範例都通過 `analyzeSpeaking` 檢查、投影片沒有超出版面。**沒有逐題作答整份測驗**。
- **第 1 週 完成式被動與完成式不定詞、分詞**（2026-11-29）：16 頁投影片、36 句語音；測驗在 127.0.0.1（沒登入）用正確答案作答：文法 20/20、閱讀 10/10、克漏字 4/4、聽力 15/15（單字、口說沒跑），成績沒有回傳。新口說檢查放在 `tools/course3_gen/checks3.js`（`perfpass` 完成被動、`perfinf` to have p.p.、`havingpp` having p.p.），`c3.build_quiz` 會自動接在第二期 checks.js 後面（先修 1、2 產生時還沒有這個檔，不影響）。
- **第 2 週 假設語氣進階：should 省略、were to、but for**（2026-11-29）：18 頁投影片、40 句語音（倒裝 Were／Had／Should、were to、but for／without／Were it not for／Had it not been for、otherwise／with、suggest／It is important that＋(should) 原形）；閱讀「A Day Without the Internet」、克漏字「給新鄰居的便條」。127.0.0.1（沒登入）作答：文法 20/20、閱讀 10/10、克漏字 4/4、聽力 15/15（單字、口說沒跑）。`checks3.js` 新增 `invcond`（省略 if 倒裝）、`wereto`、`butfor`；5 題口說範例都通過、反例被擋。最後一頁的提示框原本超出版面，已拿掉（資料檔和頁面都改了）。
- **第 3 週 獨立分詞構句與 with 附帶狀況**（2026-11-29 手機雲端版）：18 頁投影片、54 句語音（主詞＋V-ing／p.p.／having p.p.、There being／It being、慣用獨立分詞 generally speaking／judging from／weather permitting…、with＋受詞＋V-ing／p.p.／形容詞／副詞／介系詞片語／to V、三種說法互換）；閱讀「My Uncle's First Marathon」、克漏字「Sports Day Notice」；看圖聽力用 lunch、soccer、laptop、grocery、girls-reading 五張照片。雲端用 Playwright 在 127.0.0.1（沒登入、擋掉所有外部連線）作答：文法 20/20、閱讀 10/10、克漏字 4/4、聽力 15/15（單字、口說沒跑），成績沒有回傳；18 頁投影片都沒有超出版面（第 1 頁的圓圈本來就超出，和第 2 週一樣）。`checks3.js` 新增 `absolute`（保留主詞的獨立分詞構句）、`ptcidiom`（慣用獨立分詞）、`withac`（with 附帶狀況）：5 題範例有標點、沒標點都通過，離題的句子被擋，另外用 node 測過 21 個正反例。`c3.py` 投影片標題的檢查原本擋「分詞構句」四個字，這週標題就有，改成只擋第二期 W14 的完整標題。
  - 雲端版錄音：`pip install kokoro-onnx soundfile`，模型從 kokoro-onnx 的 GitHub release 下載到 scratchpad，`KOKORO_DIR` 指過去就能跑 `build3.py`（libsndfile 1.2.2 可以直接寫 mp3）。
  - 首頁 repo 的「學習進度對照表」（`tools/progress/build_catalog.py`）還沒有掃第三期，第三期各週都不會出現在進度表上。
- **第 4～10 週**（2026-11-29 手機雲端版，使用者：「繼續做到 10 週」）：做法同第 3 週（雲端裝 kokoro-onnx 錄音）。每週 64 題都在 127.0.0.1（沒登入、擋掉外部連線）作答文法／閱讀／克漏字／聽力全對（單字、口說沒跑），口說範例有標點、沒標點都通過、離題句被擋；投影片都沒超出版面。
  - 第 4 週 虛主詞、虛受詞與同位語子句（18 頁、45 句）：閱讀「Phones and Sleep」；新檢查 `itsubj`、`itobj`，同位語用第二期的 `thatclause`。
  - 第 5 週 複習（統整第 1–4 週）：新工具 `tools/course3_gen/make_review3.py w05`，依 `w05_review.py` 的 `PICK`（各週題號，從 0 開始）挑文法 20、單字 10（不重複）、聽力 15（看圖照片不重複，自動排成看圖→問答→對話→進階）、口說 5，閱讀 5 題、克漏字 4 題手寫在規格檔；產生 `w05_data.js`、`w05_meta.py`，再 `build3.py w05`（只有測驗）。
  - 第 6 週 關係詞進階：介系詞＋關代、準關代 as／than（18 頁、41 句）：閱讀「Our School Garden」；新檢查 `quantof`、`quasias`，介系詞＋關代用第二期的 `relprep`。
  - 第 7 週 讓步倒裝、省略與替代（17 頁、49 句）：閱讀「The Lighthouse Keeper」；新檢查 `concinv`、`ellipsis`、`subst`。
  - 第 8 週 篇章銜接：指稱、替代與轉折（17 頁、37 句）：閱讀「The Real Cost of Cheap Clothes」，含篇章結構、指稱題；新檢查 `linker2`、`refer`。
  - 第 9 週 語氣與態度（17 頁、38 句）：閱讀「Should Schools Ban Phones?」，含作者態度題；新檢查 `needhave`、`polite`、`hedge`，另用第二期的 `shouldhave`、`pastdeduce`。
  - 第 10 週 複習（統整第 6–9 週）：`w10_review.py`，閱讀「The Library That Almost Closed」、克漏字「A Letter to the Mayor」。
  - 看圖聽力照片裡的人看不出性別，題目一律寫 the student／the shopper／the person（第 3 週原本有兩題寫 she，已改）。
  - 口說檢查的正反例（共 137 個）存在當次 scratchpad 的 `cases.json`／`tchk.js`，新增檢查時建議照樣測。
  - **注意**：`build3.py` 一般模式在錄音時會寫 `course3/wNN/audio/`，錄音中不要對那個資料夾做 git stash／checkout（11-29 差點弄掉，結果沒少檔）。
- 自動作答方法：測驗頁 `#quizCard` 的 `Q n / N` 對到資料陣列第 n-1 題，點 `.option-btn`（聽力題選項沒有文字，用 `data-i` = `q.answer`）→ `#nextBtn`（送出成績）→ `#nextBtn`（下一題）；一次跑完會超過工具 45 秒，用 `(async()=>{…})()` 背景跑、再另外讀結果。
- 投影片標題頁的兩個圓圈文字要短（2～5 個字），太長會重疊（第 1 週原本寫 have been p.p. 重疊，已改）。
- 自動作答比對選項要用「完全相同」，不要用 includes（Without 含 With、to stop 含 stop，會選錯）。
- 下一步：第 11 週（第三階段．詞彙深化）起照目錄順序做；複習週（5、10、15、20、25、30）只有測驗（`build3.py` 沒有 `_slides.py` 時要有 `<id>_meta.py` 的 `T`）。

## 第二期的頁面格式（做新週次時照這個做）

- **quiz.html**：所有週共用同一套程式，只換資料區塊。
  - 資料在 `const GRAMMAR_QUESTIONS = [` 到 `// ---- 選項重新排列` 之間：
    文法 20．閱讀 10（複習週 5）．克漏字 4．單字 10．聽力 15（5 看圖＋4 問答＋4 對話＋2 進階）．口說 5
  - `WEEK_LABEL`（例如 `"II Week 16"`）會寫進試算表，要改。
  - 口說題的 `checkType` 對應 `analyzeSpeaking()` 裡的檢查規則；新的規則要加進去。
  - 選項會用固定種子重新排列，`answer` 寫原本正確選項的位置即可。
- **slides.html**：16:9 投影片，每個 🔊 按鈕依出現順序對應 `audio/slide-01.mp3`、`slide-02.mp3`…；
  沒有 mp3 時會改用瀏覽器內建語音。
- **語音**：用 Kokoro TTS（`pip install kokoro-onnx soundfile`，加上 ffmpeg）。
  模型檔從 https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0 下載
  （`kokoro-v1.0.int8.onnx`、`voices-v1.0.bin`）。聲音用 `af_heart`。

## 已完成的工作（2026-10-03）

1. 第二期第四階段：第 16–19 週投影片＋測驗＋語音、第 20 週全期總驗收（PR #1，已合併）
2. 第三期規劃：`course3/index.html`，先修 2 週＋30 週、六個階段（PR #2，已合併）
3. 總目錄曾經加上美式生活館卡片（PR #3），之後依使用者要求移除（PR #4，已合併）

## 待辦事項

1. **第三期內容**：還沒開始。下一步從「先修 1：長句拆解」做起，格式比照第二期。
   第五階段是寫作，現在的測驗系統沒有寫作題，要討論怎麼做。
2. **學習點數存摺（2026-10-03 已做好程式，等使用者部署後端並貼網址）**：
   - 規則（使用者定案）：答對 1 題 = 1 點；同一份測驗每天只算第一次；每人每天最多賺 50 點；
     10 點 = 15 分鐘電腦時間（每人每天最多換 75 分鐘）；100 點 = NT$50（不限次數）；
     兌換後馬上扣點、記存摺、寄 email 通知使用者的 Gmail。微軟沒有公開 Family Safety API，
     所以**不能自動加時間**，由家長收到信後手動加。
   - 前端 `points.js`（根目錄，各專案各一份、內容相同；`POINTS_URL` 空白時整個功能不啟用）。
     測驗頁在 `syncResult()` 開頭呼叫 `Points.earn()`，頁尾載入 `../../points.js`；已用 `patch_quiz_points.py`
     補上 59 頁（course1 的 `第N週…測驗.html`、course2 的 pre1/pre2/pretest/w01–w20）。
   - 後端 `Code.gs` 和完整部署步驟在私人專案 english-quiz-plan 的 `points/`（`README-點數存摺.md`）。
     **使用者要新建一份 Google 試算表、貼上 Code.gs、部署網頁應用程式後，把 `/exec` 網址交給 Claude 填進
     各專案的 `points.js`（`POINTS_URL`）再 Push。** 在那之前線上完全沒有變化。
   - **PIN 版（2026-10-03，本機已做好、尚未部署）**：每台裝置第一次進頁面要先選名字、設定／輸入 4 位數 PIN，後端驗證憑證；部署順序（先更新 Apps Script 並設好 PIN，再 Push）寫在 plan repo points/README-點數存摺.md 最後一節，順序錯了網站會卡在關卡。
   - 網站首頁（jenlin2002.github.io）有「點數存摺」橫幅；美式生活館場景頁／單元頁也會加點。
   - 英文測驗頁模板 `tools/templates/tpl-quiz.html`（plan repo）已含點數；`deploy_site.py` 會複製 `points.js`。
     之後手機端新做的週次（W21 起）要從更新後的模板建，或執行 `patch_quiz_points.py`。
   - 還沒接的：exam-bank（段考題庫）的 `sync.js`；使用者沒提，沒做。
   - **訪客模式（2026-10-04 加入，同一天使用者決定先關閉：`points.js` 的 `GUEST_ENABLED = false`；「有必要之後再開放」，要開放時三個 repo 都改成 true）**：「你是誰？」關卡多了「我是訪客（不用 PIN，不計點數）」，輸入名字就能用；
     存在 localStorage `pointsGuest`，`quizStudentName` 設成「訪客 名字」（成績照樣同步到試算表，但 `Points.earn()` 只認 BRANDEN／MELISSA／PARENT，所以不會加點）。
     有人用 PIN 登入（`setToken`）或按「離開訪客模式」就結束訪客模式。三個 repo 的 `points.js` 已同步更新；
     **plan repo（english-quiz-plan）的主檔 `points/points.js` 還沒同步，回家電腦要把這份複製回去**（雲端版沒有那個私人 repo 的權限）。
     同時修了手機寬度下點數橫幅名字被截斷（BR…）的問題。
3. **B&M 學習 App（2026-10-04）**：放在網站首頁 repo（jenlin2002.github.io）的 `/app/`，可「加入主畫面」的網頁 App（PWA），
   一個入口放英文測驗系統＋美式生活館；登入就是 points.js 的 PIN 關卡（同一個網域，登入一次所有網站都認得）。
   檔案：`app/index.html`、`app/manifest.webmanifest`（scope 是 `/`）、`app/icon-*.png`、根目錄 `sw.js`（只處理 `/app/` 底下）。

## 2026-10-04 手機雲端版的工作紀錄

- 已合併 english-quiz PR #6（訪客模式＋手機版點數橫幅）；網站首頁 PR #1 新增 B&M 學習 App（`jenlin2002.github.io/app/`）。
- 還沒在真的手機上驗證 App 安裝與 PIN 登入（雲端環境連不到網站與點數後端）。
- **回家電腦第一件事**：把 `points.js` 複製回 english-quiz-plan 的 `points/points.js`（主檔），三份公開副本已一致。
- 詳細說明見網站首頁 repo（jenlin2002.github.io）的 CLAUDE.md。

- **其他人＝家長開帳號（2026-10-04）**：除了 BRANDEN、MELISSA、家長，其他人要由家長在「家長管理 → 帳號管理」建立帳號（學生＝有存摺可賺點；只能練習＝不計點數），PIN 由家長設定；本人在關卡按「其他帳號登入」。訪客模式關閉（`GUEST_ENABLED = false`）。**要先更新 Apps Script 後端（貼新版 Code.gs → 部署新版本）才能用**，步驟在 plan repo `points/README-點數存摺.md` 最後一節。points.js 主檔與三個網站的副本已同步一致。

## 測驗規則統一以段考題庫為準（2026-10-18 使用者要求，以後新做的測驗也照做）

- **成長學習館各單元有測驗的地方，作答、送出、計分、訂正方式一律以國中英語段考題庫（exam-bank `sync.js`）為準**（使用者已測試驗證 OK）：
  送出成績（全部作答才送）→ 馬上對答案（綠對紅錯＋正解）→ 有錯題時上方「✏️ 訂正錯誤」＋「錯誤全部訂正完畢再另加補送 1 點」（答對的鎖住、錯題清空重答）→「送出訂正」直到全對 → 補送 1 點（`Points.earn` `kind:'fix-bonus'`）；
  沒訂正完不能離開這一頁（擋連結、關分頁跳確認）；測試帳號 TEST、家長 PARENT 有「🚪 立即離開」；試算表每次訂正 mode／單元名稱註明「【第 N 次訂正】」、完成記「【全部訂正完成】補送 1 點」；點數只算第一次作答；「💾 暫存」＋自動暫存接續作答。
- 各站的做法：段考題庫 `sync.js`；圖解單字 `topic.html`；國家地理閱讀 `fixkit.js`（`points-glue.js` 載入）；英文測驗系統 `eqfix.js`；美式生活館 `lifefix.js`（engine.js、index.html 用）。
  英文測驗系統、美式生活館是「一題一題做、答完看解說」的形式，使用者選擇保留，只把結果頁改成訂正規則（只重做錯題、直到全對）。
- 這個 repo：`eqfix.js`（根目錄），course2 的 23 個 `quiz.html` 與 course1 的 18 個 `第N週…測驗.html` 在 `</body>` 前載入它（在 points.js 後面）。它包住頁面的 `renderResult`／`syncResult`／`switchMode`／`handleAnswer`／`resetQuiz`／`renderQuestion`：成績頁上方「✏️ 訂正錯誤」只重做錯題（一題一題、一樣有解說），訂正中不能換分頁、不能重新測驗、不能離開；每答一題自動暫存（`eqDraft:頁面:登入者`），下次打開或切回該測驗從下一題接著做。**新做的週次（W21 起）也要在 `</body>` 前加 `<script src="../../eqfix.js"></script>`**（plan repo 的模板 `tpl-quiz.html` 已加）。口說練習不適用。

- **先選、送出成績才對答案（2026-11-10 使用者要求）**：每題點選項只是「選」（藍框，可以改），按「送出成績」才判對錯；答對馬上出現「下一題」，答錯要聽完中文解說語音才出現「下一題」（解說前按鈕隱藏）；最後一題送出後按鈕是「看成績」。單字測驗照舊還要完成句子重組。程式在 `eqfix.js` 的 `gate()`＋card 的 capture 點擊攔截（不用改各頁）。

- **快取（2026-10-18；2026-11-10 改成 `v=20261110a`）**：各頁用 `eqfix.js?v=…` 載入共用程式；**改了共用程式要把所有頁面的 v 一起改**（sed 全部替換），不然手機瀏覽器會繼續用舊版（使用者 10-18 看到沒有「訂正錯誤」）。

## 國中文法分科區 `grammar2/`（2026-11-02 開始，公司電腦）

- 照翰林《國中英語文法特快車》20 個單元順序，一個單元三頁：`uNN.html` 講解（觀念 → 句型整理表 → 常見錯誤 → 自我練習，不計點）、`uNN-quiz.html` 單元測驗、（之後）投影片。講解與題目一律自己重寫，不可照抄課本。
- 已做：Unit 1 時態、Unit 2 被動語態、Unit 3 動名詞、Unit 4 不定詞、Unit 5 特殊動詞句型、Unit 6 助動詞、Unit 7 片語動詞、Unit 8 名詞、Unit 9 代名詞（講解＋投影片＋語音＋測驗）＝課本第 1 份（p1–100）全部做完；Unit 10 起在第 2 份（p101–200）。Unit 10 形容詞、Unit 11 副詞、Unit 12 介系詞、Unit 13 連接詞、Unit 14 附加問句、Unit 15 附和句、Unit 16 倒裝句、Unit 17 形容詞子句、Unit 18 疑問句、Unit 19 直接問句與間接問句、Unit 20 假設語氣（2026-11-03）也做好了＝**20 個單元全部完成**，Week 14 連到 u20.html#real，Week 4 的「📘 詳細講解」連到 u10.html#forms，Week 8 連到 u13.html，Week 13 連到 u17.html，Week 15 連到 u18.html，Week 16 連到 u19.html#report（Unit 19 多補了轉述 said that／asked if）。Unit 18 疑問句起在課本第 2 份 p188（hi2 第 88 頁）以後，Unit 20 後半在第 3 份（p201–206）。
- 英文測驗系統總目錄 `index.html`（2026-11-03 使用者要求）：「國中文法．分科詳解」當成第四張卡片，和第一、二、三期並排（寬螢幕 4 欄、中等 2 欄、手機 1 欄）。Week 7 的「📘 詳細講解」連到 u08.html#count。Week 6 的「📘 詳細講解」連到 u06.html。Week 9 的「📘 詳細講解」連到 u04.html#compare（to V vs V-ing 比較）。新單元的投影片要在 `build_slides.py` 的 `UNITS` 加上。`index.html` 是 20 單元目錄，沒做的標「製作中」。
- 測驗只出文法題，四層由易到難：①選擇 ②填空（給原形）③找錯改正 ④改寫／合併＋短文填空。共用程式 `gquiz.js`，流程照段考題庫規則（全部作答才送出、對答案、`Points.earn`、同步試算表 label `G8 Grammar UN`、訂正到全對補送 1 點、訂正中不能離開、暫存 `gqDraft:`）。改了 `gquiz.js`／`grammar.css` 要把各頁的 `?v=` 一起改。
- 第二期 `course2/index.html`（2026-11-25 使用者要求「第二期也加上」）：15 週的卡片加了「📘」連到文法單元。只對到一個單元時寫「📘 詳細講解」，和測驗按鈕放同一列；對到兩個單元時，在下面多一列，用單元名稱當按鈕，例如 W1 形容詞／副詞、W2 現在完成式／過去完成式。複習週（W5、10、15、20）、先修、W19 句型整合沒有對應單元，不放。對應表在這次 scratchpad 的 `c2detail.py`（W3→u01#s3、W4→u02＋u05#cause、W6→u06#guess、W7→u20#present、W8→u20#wish、W9→u03＋u04、W11→u17、W12→u17#what、W13→u19＋u19#report、W14→u13、W16→u10#as＋u13#pairs、W17→u16、W18→u09）。
- **文法分科詳解補強（2026-11-25，使用者：「國中文法分科詳解找不到就補強」）**：第二期用到、原本 20 單元沒講的文法點，補成「進階補充」段落（`section.part.supp`，金色上框，part-no「進階補充 · 第二期 Week N」），插在各單元「句型整理表」前面，目錄 nav.toc 多一個「＋…」按鈕，練習題 PRACTICE 尾端加 2～4 題「★★★ 進階補充」：u01 `#s8` 現在完成進行式、`#s9` 未來進行式／未來完成式（總覽表的「高中」格改成連到這裡）；u09 `#agree` 主詞與動詞一致；u13 `#participle` 分詞構句、`#transition` 轉折語、`#parallel` 平行結構；u16 `#cleft` 強調句 It is…that、do 強調；u17 `#reduce` 縮減子句、`#whoever` 複合關係詞。新增 **`u00.html` Unit 0 八大詞類與五大句型**（只有講解＋練習，沒有投影片、測驗），文法目錄 `index.html` 最上面多一區「基礎（Unit 0）」，u01～u17 有補充的卡片加註「＋進階補充：…（第二期）」。這些補充段落**沒有做進投影片和單元測驗**。產生腳本是 scratchpad 的 `g2_supp.py`、`g2_supp2.py`，重跑會跳過已存在的 id。第二期目錄的連結也跟著改：先修 1、2、W19 → u00；W2 現在完成進行式；W3 未來進行／完成式＋時態一致（u19#tense）；W12 縮減子句＋複合關係詞；W14 分詞構句＋轉折語；W16 平行結構；W17 倒裝句＋強調句；W18 主詞動詞一致＋代名詞。第二期目錄共 29 個連結，都檢查過能打開到正確段落。
- 第一期 `course1.html` 的週卡有「📘 詳細講解」連到對應單元（W1/2/3/11 → u01 的 #s1/#s2/#s3/#s6，W12 → u02），之後做出單元再補其他週。
- 課本：`I:\興雅\英文\115二上翰林\…文法特快車_課本_教用_切割\`，是掃描圖檔，用 PyMuPDF 轉圖片看。
- 投影片 `uNN-slides.html`（2026-11-02 做好 Unit 1、2）：由 `tools/grammar2_gen/build_slides.py` 產生（內容在 `uNN_slides.py`，沿用第二期 `tools/course2_gen` 的樣式與 sl.py），會輸出 `audio_jobs.json`；語音 mp3 放 `grammar2/audio/uNN/slide-NN.mp3`。Unit 1、2 已錄好（103 句）。錄音用 `tools/grammar2_gen/tts_mp3.py`（soundfile 直接寫 mp3，不需要 ffmpeg；已存在的 mp3 會跳過）。公司電腦已裝 kokoro-onnx，模型檔在 `C:\Users\jenlin2002\kokoro-models`（不在 repo 裡），執行前設 `$env:KOKORO_DIR` 指到那裡。
- 待辦：文法 20 單元已完成 → 下一步單字區（單字2000活用練習＋LaLa Word）→ 克漏字區 → 閱讀區（各自獨立一區，不混進文法區；每區先做 1～2 單元給使用者看）。之後可考慮給題目標考點代號、做 links.js 讓克漏字詳解連到文法單元（2026-11-02 提過，使用者未決定）。

## 國中單字分科區 `vocab/`（2026-11-03 開始，試做中）

- 使用者定案：兩個小區——「主題 2000 字」照翰林《單字2000活用練習》40 單元（`vocab/w2000/`）、「一字多義・易混淆・字首字尾」照《LaLa Word 小單字大視野》18 單元（還沒做）；每單元三頁：`uNN.html` 單字卡、`uNN-slides.html` 投影片、`uNN-quiz.html` 測驗；**不標 KK 音標**，每個字和例句都有 🔊。例句、說明、題目自編，只參考字表與單元。
- 已做：主題 2000 字 Unit 1 People（18 字，測驗 29 題）、Unit 2 Personal characteristics（51 字，測驗 34 題，45 張照片＋6 個 emoji）。使用者 2026-11-03 看過照片版說「可以，繼續做」。
- 形容詞 fat／ugly／stupid／poor 這類字不用人的照片（避免標籤化），改用動物、物品；照片不合適的字（抽象字）保留 emoji。資料檔的 `focus` 可用 dict（title／head／rows／note）做比較級、-ed／-ing 等整理表。
- 單字測驗的「例句填空」（寫單字的題目）**每一題都要附中文提示**，例如 `（鄰居）`；2026-11-03 使用者發現有的有、有的沒有。
- 圖片（2026-11-03 使用者要求「投影片要有單字圖片」，看過 emoji 後選「換成照片」）：照片放 `vocab/<book>/img/uNN/<單字>.jpg`（Pexels，裁 4:3、640×480，出處在同資料夾 `PHOTO-CREDITS.md`）；`build_vocab.py` 有照片就用照片，沒有才用資料檔的 `'pic'` emoji。投影片每頁 4 張圖卡（照片＋單字🔊＋中文＋例句🔊），單字卡上方是 4:3 照片。選照片時要逐張看過（不要恐怖、暴露、黑白太暗的），在內建瀏覽器用 Pexels 搜尋頁的 fetch 抓候選。改了投影片按鈕順序要先刪掉該單元 `audio/uNN/slide-*.mp3` 再重錄（tts_mp3 會跳過已存在的檔）。
- 產生程式 `tools/vocab_gen/build_vocab.py`，每單元一個資料檔（`w2000_u01.py`：UNIT 字表＋QUIZ），在 `UNITS` 加上；錄音同文法區（`tts_mp3.py tools/vocab_gen/audio_jobs.json`），音檔在 `vocab/w2000/audio/uNN/`（w-NN 單字、e-NN 例句、slide-NN）。單字卡用 `vocab/vocab.css`、`vocab/vocab.js`（遮中文／遮英文自我測驗、全部播放）；樣式與測驗程式共用 `grammar2/grammar.css`、`grammar2/gquiz.js`。測驗 label `Vocab W2000 UN`。
- **Unit 3–12（2026-11-03 晚上在家裡電腦做的）**：網頁、照片、語音都已上傳；這 10 個單元是拿 Unit 2 的 HTML 當模板直接做的，**沒有 `w2000_u03.py`～`u12.py` 資料檔**（11-04 晚上在家裡電腦確認過），不在 `build_vocab.py` 的 `UNITS` 裡。
- **Unit 13 Colors 顏色（2026-11-04 公司電腦）**：12 字、測驗 24 題、12 張照片、48 個音檔。資料檔 `w2000_u13.py`。為了不和家裡沒上傳的 `build_vocab.py` 打架，這次**沒有改 `build_vocab.py`**，是用一行指令只產生 Unit 13：`python -c "import sys,json; sys.path.insert(0,'tools/vocab_gen'); import build_vocab as b, w2000_u13 as m; json.dump(b.build(m), open('jobs.json','w',encoding='utf-8'), ensure_ascii=False)"`，再用 `tts_mp3.py jobs.json` 錄音。**家裡把 `build_vocab.py` 上傳時，`UNITS` 要記得加上 `w2000_u13`**。課本 Unit 13 在 `…單字2000活用練習_課本_教用_1of3_p1-93.pdf` 第 37 頁；Unit 14 運動嗜好在第 40 頁、15 房屋第 44 頁、16 學校第 30 頁附近、17 地點第 56 頁（PDF 頁序有點亂，用縮圖找）。
- **Unit 14 Sports, interests & hobbies 運動、興趣與嗜好（2026-11-04 公司電腦）**：45 字、測驗 34 題、44 張照片（doll 用 emoji）、180 個音檔；重點整理 play + 球類／play the + 樂器、go + V-ing、V-ing 拼法。產生方式同 Unit 13（一行指令只產生這個單元，`build_vocab.py` 沒改），**家裡上傳 `build_vocab.py` 時 `UNITS` 也要加 `w2000_u14`**。Unit 13、14 的測驗都在本機用正確答案作答過，得滿分。
- **Unit 15 Houses & apartments 房子與公寓（2026-11-04 公司電腦）**：51 字、測驗 32 題、47 張照片（room、yard、bath、umbrella 用 emoji）、204 個音檔；重點整理房間、-y／-ch／-o 複數、go home。產生方式同 Unit 13，**`UNITS` 也要加 `w2000_u15`**。課本 Unit 16 School 在 PDF 第 50 頁附近（縮圖第 49–54 張），17 地點第 56 頁。
- **Unit 16 School 學校（2026-11-04 公司電腦）**：76 字、測驗 34 題、49 張照片（抽象動詞、名詞用 emoji）、304 個音檔；重點整理科目不可數、不規則動詞 say／speak／teach／understand／write／read、-ies 複數。**`UNITS` 也要加 `w2000_u16`**。課本 Unit 16 實際在 PDF 第 1 份的第 50–53 頁（PDF 索引 49–52）；Unit 17 Places & locations 從第 56 頁起。
- **Unit 17 Places & locations 地點與位置（2026-11-18 家裡電腦）**：照課本字表 41 字（課本「學用」PDF 印刷頁第 58–59 頁；家裡電腦的課本在 `H:\2000單字\115[翰林]國中英語單字2000活用練習_課本_學用.pdf`，單一檔案，PDF 頁序＝印刷頁碼－1）。測驗 32 題（①②③④複數⑤例句填空⑥用法；登入後還會自動補⑦），沒登入時用正確答案作答得 32/32；31 張照片（here、there、back、front、left、middle、right、south、north、place 用 emoji）、164 個音檔；重點整理：位置片語（in front of、in the middle of…）、東西南北、問路。`build_vocab.py` 的 `UNITS` 已加 `w2000_u17`（產生時仍用一行指令只產生 Unit 17），已重跑 `build_wordup_index.py`。照片對照表是家裡電腦 `H:\2000單字\tools\cand_sheet.py`（`{"字":[id…]}` → 縮圖拼圖）和 `get_photos.py`（下載、裁 4:3、640×480、寫 PHOTO-CREDITS.md），不在 repo。課本 Unit 18 Transportation 交通從印刷頁第 62 頁開始。
- **Unit 18 Transportation 交通（2026-11-18 家裡電腦）**：照課本字表 27 字（印刷頁第 62–63 頁）。測驗 33 題（①②③④動詞變化⑤例句填空⑥用法），沒登入時用正確答案作答得 33/33；27 張照片（全部有照片）、108 個音檔；重點整理：by bus／on foot／take／ride／drive、drive／fly／ride 等三態、fast／quickly／slowly／soon。做法同 Unit 17（`UNITS` 已加 `w2000_u18`，已重跑 `build_wordup_index.py`）。課本 Unit 19 Sizes & measurements 尺寸與測量從印刷頁第 65 頁開始。
- **Unit 19 Sizes & measurements 尺寸與測量（2026-11-18 家裡電腦）**：照課本字表 40 字（印刷頁第 65–66 頁；foot、cup、glass、little、light、short 和前面單元重複，這裡用測量／數量的意思）。測驗 33 題，沒登入時用正確答案作答得 33/33；37 張照片（foot、small、height 用 emoji）、160 個音檔；重點整理：長度重量單位與縮寫、相反詞與比較級、a dozen／a pair of／a piece of。做法同 Unit 17（`UNITS` 已加 `w2000_u19`，已重跑 `build_wordup_index.py`）。課本 Unit 20 Countries and areas 國家與區域從印刷頁第 69 頁開始（短單元，同頁接 Unit 21 Languages）。
- **Unit 20 Countries and areas 國家與區域（2026-11-18 家裡電腦）**：照課本字表 7 字（country、world、America、China、Taiwan、R.O.C.、U.S.A.）。測驗 22 題，沒登入時用正確答案作答得 22/22；5 張照片（R.O.C.、U.S.A. 用 emoji）、28 個音檔；重點整理：國家／人／語言、國名縮寫、Where are you from?。
  - `build_vocab.py` 新增兩個功能（舊單元的輸出不變，重跑 u01、u02、u13～u19 內容都相同；git 只會因為換行符號顯示 M，`git checkout` 掉就好）：① 資料檔的字可以加 `'say'`／`'exsay'` 指定語音唸法（R.O.C. 唸成「R O C」，畫面上照樣顯示 R.O.C.）；② 8 個字以下的小單元，投影片快問快答平分成兩頁（原本是前 8 個字一頁、9～16 個字一頁，7 個字的單元「英文 → 中文」會是空的）。
  - 課本 Unit 21 Languages 只有 Chinese、English 兩個字（印刷頁第 69 頁下半）；Unit 22 從第 70 頁起，做之前先轉圖確認。
- **單字區音檔放大音量（2026-11-18 家裡電腦，使用者反映「點單字聲音太小」）**：Kokoro 錄出來平均約 -22 dB（一般影音約 -14～-16 dB）。新增 `tools/vocab_gen/boost_audio.py`（numpy＋soundfile，不用 ffmpeg）：目標平均 -16 dB、最大音量不超過 -1 dB（不破音），差不到 0.5 dB 的檔跳過，所以重跑不會越來越大聲。已處理 `vocab/*/audio/` 全部 2996 個檔（主題 2000 字 u01～u20、WORD UP u01～u02），平均放大 +5 dB。**以後新錄的單元，`tts_mp3.py` 錄完要接著跑 `python tools/vocab_gen/boost_audio.py vocab/w2000/audio/uNN`**。文法區、美式生活館等其他地方的音檔也一樣偏小聲（約 -22 dB），還沒處理（使用者只要求單字區）。
- **Unit 21 Languages 語言（2026-11-19 公司電腦，I: 槽已接上）**：照課本字表 2 字（Chinese、English）。測驗 16 題，沒登入時用正確答案作答得 16/16；2 張照片（毛筆與中文字、拼出 ENGLISH 的字母珠）、8 個音檔；重點整理：Chinese／English 當語言、人、形容詞，語言不可數、in English，國家／人／語言對照。`UNITS` 已加 `w2000_u21`，已重跑 `build_wordup_index.py`。
  - **公司電腦的課本**：`I:\興雅\英文\115二上翰林\115[翰林]國中英語單字2000活用練習_課本_學用.pdf`（208 頁，單一檔案，PDF 頁序＝印刷頁碼－1，和家裡那份一樣）；用 PyMuPDF 轉圖看。
- **Unit 22～25（2026-11-19 公司電腦）**：照課本字表做，例句、中文、題目自編；四份測驗沒登入時用正確答案作答都全對；`UNITS` 已加 `w2000_u22`～`u25`，已重跑 `build_wordup_index.py`。
  - **Unit 22 Holidays & festivals 節日與慶典**（印刷頁第 70 頁）：7 字（Christmas、Easter、Halloween、festival、holiday、vacation、celebrate）。測驗 22 題 22/22；7 張照片、28 個音檔；重點整理：常見節日（含春節、元宵、端午、中秋）、holiday／vacation／festival、celebrate 變化。
  - **Unit 23 Occupations 職業**（第 72–73 頁）：30 字。測驗 31 題 31/31；30 張照片、120 個音檔；重點整理：-er／-or／-man／-ess 造字、特別的複數（-men、housewives、secretaries）、問職業、job 可數／work 不可數。cook 前面出現過，這裡是「廚師」。
  - **Unit 24 Weather & nature 天氣與大自然**（第 76–77 頁）：29 字。測驗 28 題 28/28；29 張照片、116 個音檔；重點整理：名詞＋y（sunny 多一個 n）、問天氣、相反詞、blow／shine 三態。cold、cool、hot 前面出現過，這裡是天氣的意思。
  - **Unit 25 Geographical terms 地理名詞**（第 80 頁）：12 字（area、bank、beach、hill、island、lake、mountain、pond、pool、river、sea、spring）。測驗 22 題 22/22；12 張照片、48 個音檔；重點整理：比大小（hill／mountain、pond／lake）、臺灣地名、on／in／by。bank、beach、pool、spring 前面出現過，這裡是河岸、泉水等意思；mountain 的例句用 `exsay` 讓 Mt. 唸成 Mount。
  - 照片挑選：每個字 4 張候選拼成對照表逐張看，不選有槍、法官假髮、太暗或恐怖的；工具（cand／sheet／pick 腳本）放在 scratchpad，不在 repo，做法同 Unit 17 的說明。
- **Unit 26～30（2026-11-19 公司電腦，同一天接著做）**：照課本字表做；五份測驗沒登入時用正確答案作答都全對；`UNITS` 已加 `w2000_u26`～`u30`，已重跑 `build_wordup_index.py`。
  - **Unit 26 Animals & insects 動物與昆蟲**（印刷頁第 82–84 頁）：38 字。測驗 29 題 29/29；38 張照片、152 個音檔；重點整理：特別的複數（mice、geese、sheep、fish）、叫聲與寶寶、bite 三態。
  - **Unit 27 Articles & determiners 冠詞與限定詞**（第 87 頁）：14 字（a、every、the、this、that、these、those、my、our、your、his、her、its、their）。字 `a` 用 `say='a, an'`。測驗 24 題 24/24；56 個音檔。
  - **Unit 28 Pronouns & reflexives 代名詞與反身代名詞**（第 88–89 頁）：21 字（all … something）；課本的人稱代名詞表放在重點整理。測驗 25 題 25/25；84 個音檔。
  - **Unit 29 Wh-words 疑問詞**（第 91 頁）：9 字。測驗 19 題 19/19；36 個音檔；重點整理：問什麼答什麼、how 家族、間接問句。
  - **Unit 30 Be & auxiliaries be 動詞與助動詞**（第 92 頁）：22 字。測驗 24 題 24/24；88 個音檔；重點整理：be 動詞配主詞、do／have 變化、助動詞＋原形。
  - Unit 27～30 是功能詞，沒有適合的照片，全部用 emoji（沒有 img 資料夾）。
- **Unit 31～40（2026-11-19 公司電腦，同一天接著做）＝主題 2000 字 40 個單元的 u01、u02、u13～u40 都有資料檔了**（u03～u12 仍是直接改 HTML）。照課本字表做，例句、中文、題目自編；`UNITS` 已加 `w2000_u31`～`u40`。
  - 31 Prepositions 介系詞（印刷頁第 94–96 頁）38 字；32 Conjunctions 連接詞（第 98 頁）12 字；33 Interjections 感嘆詞（第 98 頁下半）4 字；34 Other nouns 其他名詞（第 100–104 頁）**111 字**，41 張照片；35 Other verbs (1)（第 107–108 頁）33 字，4 張照片；36 Other verbs (2)（第 111–112 頁）37 字，17 張照片；37 Other verbs (3)（第 115–116 頁）38 字，16 張照片；38 Other verbs (4)（第 119–121 頁）54 字，10 張照片；39 Other adjectives 其他形容詞（第 124–126 頁）66 字；40 Other adverbs 其他副詞（第 129–130 頁）36 字。功能詞、抽象名詞、形容詞、副詞用 emoji。
  - 課本重複收的字（like、since、than、that、check、treat、correct、other、own…）照課本保留，各單元用該單元的意思。
  - **⚠️ 測試事故（2026-11-19）**：用正確答案自動作答 u31～u40 測驗時，內建瀏覽器的 localhost:8765 **已經用 MELISSA 登入**（有她的點數憑證），結果 10 份測驗以 MELISSA 的名義全對送出——**試算表多了 10 筆 Vocab W2000 U31～U40 的成績，點數存摺也幫 MELISSA 記了點（當天上限 50 點＋連續紅利）**，要由家長到試算表刪掉這 10 筆、在存摺扣回點數。本機（localhost）的 vocabProgress／vocabWords 已清掉。**以後自動測驗前先確認沒有登入**（`quizStudentName` 是空的，或改用沒登入過的網址），有登入就不要按送出。
  - u31～u38 測驗在送出前確認全對；u39、u40 只用程式檢查題目資料（答案位置、空格數），沒有在瀏覽器作答。
  - 單字區主題 2000 字 40 個單元全部完成；之後可做 LaLa Word 18 單元（一字多義・易混淆・字首字尾，見本節開頭）。
- **音檔合併（2026-11-20，整個英文測驗系統）**：Cloudflare Pages 上限 20000 個檔，原本 5711 個小 mp3 合併成每個單元一個 `all.mp3`（＋對照表 `all.json`），全站檔案數從約 19,417 降到約 13,902。工具 `tools/vocab_gen/sprite_audio.py`：
  - 範圍：單字區（w2000 u01～u40、lala u01～u18、wordup u01～u02 的單字卡＋投影片）、文法區 `grammar2/uNN-slides.html`、第二期 `course2/*/slides.html`。`python tools/vocab_gen/sprite_audio.py --all [--delete]` 一次全部；單一單元見檔頭說明。
  - 做法：每段之間 0.6 秒靜音，固定位元率約 64 kbps（原本約 43 kbps）；頁面 `data-src` 改成 `audio/uNN/all.mp3#t=開始,結束`。合併後會逐段和原檔比對響度起伏（全部 ≥0.99），不通過就不刪小檔。使用者 11-20 試聽 w2000 Unit 14 後同意全部套用。
  - 播放：`vocab/vocab.js` 和投影片的 `play()` 會在 `#t` 結尾停（timeupdate＋pause 兩種都處理，瀏覽器自己停時只觸發 pause）。存字卡時 `vocab.js`／`gquiz.js` 的路徑保留 `#t=`。快取版本 `vocab.js`、`gquiz.js?v=20261120a`。
  - 「我的字卡」（首頁 repo `cards/index.html`）：播 `#t=` 片段；**舊字卡存的小檔路徑**讀不到時，查同資料夾 `all.json` 找合併檔的位置。
  - **之後改單元／新做單元**：照舊用 build_vocab／build_lala／build_slides 產生頁面、錄音（小檔），**最後一定要再跑 `sprite_audio.py`（加 `--delete`）**：頁面上的小檔名會照 all.json 換回 `#t=`，已刪的小檔從舊 all.mp3 切回，新錄的一起合併。注意錄音清單會包含已刪的舊句子（tts_mp3 會全部重錄、比較久）；只想錄新句子時，先把清單裡已在 all.json 的刪掉。
- **投影片音檔共用（2026-11-20）**：網站總檔案數超過 Cloudflare Pages 20000 個上限（部署會失敗），原因是單字區投影片每個 🔊 都有自己的 `slide-NN.mp3`，內容和單字卡的 `w-NN`／`e-NN` 一模一樣。新增 `tools/vocab_gen/link_slide_audio.py`：投影片按鈕加 `data-src` 指到單字卡音檔，播放程式有 `data-src` 就用它（沒有才用 slide-NN）；`--delete` 刪掉不再用的 slide 音檔。已處理 42 個投影片頁（含 u03～u12、WORD UP u01～u02），刪掉 2722 個檔，只剩 u01 的 slide-37～40（two children 等複數唸法）。`build_vocab.py` 產生投影片時也會自動連，`audio_jobs` 只錄沒有對應的 slide 句子。同一天也跑了 `boost_audio.py`，u21～u40 的 1205 個檔放大音量（和 u01～u20 一致）。
- **LaLa Word 一字多義區 `vocab/lala/`（2026-11-20 開始，使用者說「另一區做 LaLa Word」）**：照翰林《LaLa Word 小單字大視野》18 單元。課本在公司電腦 `I:\興雅\英文\115二上翰林\115[翰林]國中英語LaLa Word小單字大視野_課本_學用.pdf`（228 頁、掃描圖檔，PDF 頁序＝印刷頁碼－1；目錄在 PDF 第 4、5 頁）。每單元：主題閱讀＋一字多義（主題單字＋更多單字）＋（部分單元）易混淆字、字首字尾＋單字力檢測。**只用課本的字表和每個字有哪些意思；例句、中文、題目都自編，主題閱讀文章不搬。**
  - 產生程式 `tools/vocab_gen/build_lala.py`（借用 build_vocab.py 的模板、照片、投影片外框），資料檔 `lala_uNN.py`：`W(字, emoji, [S(詞性, 中文, 例句, 例句中文, 片語)…], 變化形, key=主題單字)`。單字卡沿用 `.vc-card`／`.vc-word`／`.vc-zh`／`.vc-en` 結構（多個意思排成 `ol.vs-list`），所以學習進度、我的字卡、自動補「看中文選英文」都照常。音檔 `vocab/lala/audio/uNN/w-NN.mp3`（單字）、`e-NN-K.mp3`（第 K 個意思的例句）；投影片一個字一頁，直接用這些音檔（不錄 slide 檔）。測驗 label `Vocab LALA UN`；題目 `<b>字</b>` 會自動記成考哪個字（`it.w`）。
  - 題型：① 這個字在句子裡是什麼意思（選中文）② 選出可以同時填入兩句的字 ③ 例句填空（中文提示）。
  - 產生：一行指令 `build(m)` 輸出錄音清單 → `tts_mp3.py` → `boost_audio.py vocab/lala/audio/uNN`；照片照主題 2000 字的做法（`vocab/lala/img/uNN/`）。
  - **Unit 1 Colors Can Talk!（2026-11-20）**：印刷頁第 7–19 頁，30 字（主題單字 color～down 7 個＋更多單字 23 個）、94 個意思、30 張照片、124 個音檔；測驗 22 題，在 127.0.0.1（確認沒登入）用正確答案作答 22/22，成績沒有回傳。Unit 2 The Secret Clothes of Animals 從印刷頁第 20 頁起（有「易混淆字」look／watch／see／read）。
  - **Unit 2～10（2026-11-20 同一天）**：字表照目錄（PDF 第 4、5 頁）和各單元字表頁；易混淆字、字首字尾（un-、-ist、-ous）做成重點整理表（`focus`），字首字尾的字（unhappy、artist、famous…）也做成單字卡；有易混淆字的單元，測驗多一節「易混淆字」選擇題。字數／意思數／題數：U2 22／87／27、U3 13／51／26、U4 17／64／20、U5 18／65／24、U6 20／70／20、U7 16／52／26、U8 27／81／26、U9 23／79／26、U10 16／57／26；照片共 177 張（抽象字、負面形容詞如 mean 用 emoji）。9 份測驗在 127.0.0.1（沒登入）用正確答案作答全對、沒有回傳；所有單字卡／投影片的 2198 個音檔、照片連結都存在。
  - **Unit 11～18（2026-11-20 同一天）＝LaLa Word 18 單元全部完成**。字數／意思數／題數：U11 23／87／24、U12 23／84／20、U13 32／84／25、U14 19／60／25、U15 30／97／26、U16 25／58／26、U17 10／42／24、U18 21／77／20；全區 349 張照片、1674 個音檔。8 份測驗在 127.0.0.1（沒登入）作答全對、沒有回傳；所有 4046 個音檔、照片連結都存在。易混淆字：U11 let／have／make、U13 wish／hope、U14 cross／across、take／bring／carry、U15 probably／possible／perhaps、except／besides／beside、U16 quiet／quite、along／alone／lonely、U17 gift／present；字首字尾：U13 -er／-or、-ess、inter-、U15 im-、-less、U16 -ful、re-。
  - 自動作答注意：內建瀏覽器的分頁在背景時計時器會被放慢，用 `await sleep()` 的作答程式會逾時；改成不用等待、每題重新 querySelector，送出用 `setTimeout(()=>btn.click(),0)`，再用另一個呼叫讀結果。**不要在使用者正在看的分頁跑**（11-20 曾誤把使用者 bmlearn 分頁導到 u11 測驗頁，當時還沒上線、沒作答，已導回），一律自己開新分頁。
  - `build_lala.py` 改成自動抓 `tools/vocab_gen/lala_uNN.py`（不用再改 `UNITS`），可指定單元：`python tools/vocab_gen/build_lala.py 11 12`（只產生 Unit 11、12；錄音清單寫到 `audio_jobs.json`）。
  - 讀課本的做法：scratchpad 的 `lpages.py 起頁 迄頁 輸出資料夾` 把兩頁拼一張圖讀（印刷頁碼）；照片同主題 2000 字（Pexels 候選 → 拼圖逐張看 → `pick.py uNN 選擇檔 lala`）。
  - **全站檔案數**：LaLa 18 單元做完後六個 repo 約 19,417 個（上限 20,000）；同一天做了「音檔合併」（見下面）降到約 **13,902 個**。美式生活館（4,670 個 mp3）、圖解單字（2,552 個）還沒合併，需要時可用同樣做法。
  - 本機測試注意：`localhost:8765` 的瀏覽器還是 MELISSA 登入，**測驗一律在 `127.0.0.1:8765` 測，送出前先確認 `quizStudentName` 是空的**。
- **網站沒更新時**：Cloudflare 部署由首頁 repo 的 Actions 每 15 分鐘檢查，但 GitHub 的定時工作常常延遲好幾小時（2026-11-19 16:45 之後就沒跑）；急的話到首頁 repo GitHub → Actions →「部署到 Cloudflare Pages」→ Run workflow 手動跑。
- **單字學習進度：紅字複習、答對變灰（2026-11-04 使用者要求，取代同一天早先的「答錯標紅」）**：
  - 每個登入者各自的進度存在這台裝置 localStorage `vocabProgress:<單字卡頁路徑>:<登入者>` = `{mastered:[第一次就答對的字], wrong:[答錯的字], total, at}`（沒有存到雲端）。
  - `gquiz.js`（label 開頭 `Vocab` 的測驗、有登入時）先 fetch 單字卡頁取得全部單字，`wordsOf()` 找出每題考到哪些字（選擇題看正解與單字題目、填空看正解、「swim → (V-ing)」算原形，允許複數／V-ing）。**第一次測驗每個字都要考到**：課本題目沒考到的字自動補「⑦ 其他單字：看中文選英文」（所以大單元第一次題數多，例如 Unit 16 有 81 題）。之後**只出還有沒答對的字的題目**；對不到單字的題目（the／不填）只在第一次出。只看第一次作答：答對的字變 mastered（灰）、答錯變 wrong（紅），訂正後仍是紅，下次再考。全部答對時測驗頁顯示「全部答對、不用再背」，可「清除紀錄、全部重新測驗」。
  - 單字卡頁 `vocab.js` 的 `showProgress()`：紅框紅字＝要複習、暗灰色＝已答對、上方「📊 我的學習進度」顯示答對率、答對幾個、還有幾個紅字（列出來）、幾個還沒考到；全部答對整頁變灰。PARENT／TEST 看 BRANDEN、MELISSA 兩人的統計（卡片只標紅）。
  - 單字區目錄 `vocab/index.html` 底部的 script 在各單元卡片顯示「答對率 ％、紅字 N 個」或「✅ 全部答對」，全部答對的單元卡片變灰。
  - 快取版本 `gquiz.js?v=20261104c`、`vocab.css`／`vocab.js?v=20261104c`（`build_vocab.py` 模板已改）。改了這些檔要把所有頁面的 v 一起改。
- **WORD UP 整合（2026-11-04 試做 A-I）**：孩子另外用付費的 WORD UP（app.wordup.com.tw，教材「全民英檢初級單字一本通」，實詞篇 59 個單元 A-I、A-II…）。WORD UP 沒有匯出、沒有 API；做法是**家長在內建瀏覽器自己登入**後，Claude 讀單元頁的字卡：字卡上方色條＝熟悉度（沒色條＝熟記、`bg-green-500`＝不太熟、`bg-yellow-500`＝很模糊、`bg-peach-500`＝沒印象），星號按鈕 aria-label 以「取消」開頭＝有星號。**只讀英文單字、熟悉度、星號，不抄 WORD UP 的中文、例句、發音**。
  - 讀到的資料寫在 `vocab/wordup/status.json`（`units`：53 個單元字表 u01＝A-I … u53＝W+Y+Z-II，共 2071 字；`users.<學生>.words`：單字 → [熟悉度, 星號]）。由 `tools/vocab_gen/build_wordup_status.py 學生=讀取檔` 產生（讀取檔每行一個單元：`單元|熟記/不太熟/很模糊/沒印象|單字~等級[*],…`，還沒開始背的單元 `|U|單字,…`）。**還沒開始背的單元（熟記、不太熟、很模糊都是 0）只記字表、不記熟悉度**，不然整單元都會被標紅。
  - 讀取方法：在 deck 頁用 JS 抓字卡，按「下一單元」一頁一頁讀，**每讀幾個單元就把結果存出來**（整頁換址會清掉頁面裡的變數）；最後一個單元的「下一單元」會進到 WORD UP 的題目頁，讀到非 /decks/ 網址就退回。每個單元都比對過 WORD UP 側欄的熟悉度統計。
  - 2026-11-04：**兩人全部 53 單元都已讀**。BRANDEN 已背 51 單元（記錄 1989 字：已會 795、要複習 1194）；MELISSA 已背 23 單元 A-I～H-II（記錄 864 字：已會 229、要複習 635）。之後要更新：家長登入該學生的 WORD UP → 讀取 → `build_wordup_status.py 學生=讀取檔` → `build_wordup_index.py`。
  - WORD UP 複習單元（自編內容的單字卡／投影片／測驗）照 A→Z 順序一個一個做：已做 A-I（u01）、A-II（u02）；其餘還沒做，對照表上標「（製作中）」。做法：資料檔 `tools/vocab_gen/wordup_uNN.py`（字表照 status.json 的 `units.uNN`，課本題目只出 10～15 題，其餘由測驗自動補「看中文選英文」）→ 照片 `vocab/wordup/img/uNN/` → 一行指令 `build(m)` 產生 → 錄音 → 重跑 `build_wordup_index.py` → 單字區目錄加卡片。對照表最右欄「本站在哪裡複習」列出主題單元和 WORD UP 複習單元。
  - WORD UP 複習區 `vocab/wordup/uNN.html`（Unit 1＝A-I）：用 `build_vocab.py` 的 book `wordup` 產生（資料檔 `tools/vocab_gen/wordup_u01.py`，中文、例句、題目自編；照片 `vocab/wordup/img/u01/`）。對照表 `vocab/wordup/index.html` 由 `tools/vocab_gen/build_wordup_index.py` 產生（每個字的熟悉度＋在本站哪個主題單元；新做主題單元或新增 WORD UP 單元後重跑）。單字區目錄有「WORD UP 單字複習」一區。
  - **進度共用**：本站答題紀錄改存 `vocabWords:<登入者>`（小寫單字 → 'm' 答對／'w' 答錯，所有單元共用）；`gquiz.js`／`vocab.js` 判斷每個字：本站答過的優先，沒答過才看 WORD UP。主題單元裡同一個字也會一起變紅／灰。
  - **以本站測驗為準（2026-11-04 使用者決定）**：WORD UP 的熟悉度是孩子自己按的，只當參考——WORD UP 不熟（不太熟／很模糊／沒印象）→ 紅色＋「WORD UP：沒印象」標籤，提醒先複習；WORD UP 熟記 → **不變灰**，只標藍色小標籤「WORD UP 熟記（待測驗）」，測驗照樣要考。**只有本站測驗答對才變灰、才算已會**（答對率也只算本站答對）。A–Z 對照表統計分成：本站答對、要複習、WORD UP 熟記待測驗、還沒背。快取版本 `gquiz.js`／`vocab.js`／`vocab.css?v=20261104e`。
- 總目錄 `index.html` 第五張卡片「國中2000字．分科練習」（寬螢幕 5 欄、1300px 以下 3 欄、900px 以下 2 欄、手機 1 欄）。

## 單字配對（2026-12-12 家裡電腦，使用者要求）

- 國中2000字（w2000、w2000p2）、LaLa、WORD UP 的單元測驗頁上方多兩個分頁「📝 單元測驗｜🧩 單字配對」（記在 sessionStorage `gqTab:<頁面>`）；圖解單字 `topic.html` 的測驗框多一個「🧩 單字配對」。**不用重新產生頁面**：配對的字從單字卡頁讀（`gquiz.js` 的 `loadCards()`），文法、聽力、寫作的 gquiz 頁不會出現。
- 共用程式 `vocab/match.js`（`VMatch.create({words, per, draftKey, tester, onSubmit, doneHtml})`，CSS 寫在程式裡）。gquiz.js 自己載入它（`?v=20261212a`）；topic.html 用絕對路徑 `/english-quiz/vocab/match.js` 載入（本機只開 vocab-king 時會 404，配對分頁就不出現、其他照常）。
- 玩法（使用者定案）：中英方塊全部打亂；先點英文再點中文（或反過來）配成一對 → 兩個變灰色、有同一個號碼；再點灰色方塊解除配對。單元的字平均分成每盤最多 8 對（17 字 → 6、6、5；111 字 → 14 盤），一盤一盤做：「✅ 確認交卷」→ 對綠錯紅，**只有第一次交卷算分**；有錯「✏️ 訂正錯誤」（綠的鎖住、紅的解開）→「📤 送出訂正」直到全對 → 下一盤。全部的盤都對了才出現「📤 送出成績」，**按了才記點、送試算表**。第一次交卷之後到送出成績之前不能離開這一頁（TEST／PARENT 有「🚪 立即離開」）。作答隨時暫存（`gqMatch:<頁面>:<登入者>`、圖解單字 `vocabMatch:<主題>:<登入者>`）。中文一樣的兩個字互換也算對；方塊上的中文最多顯示前 3 個意思。
- 計點（使用者選「第一次分數＋訂正補 1 點」）：送出成績時 `Points.earn` label `<測驗 label>・單字配對`（圖解單字 `Vocab｜主題・單字配對`）、mode `單字配對`、correct＝第一次答對幾個字、`wrong` 答錯清單；有訂正再補送 1 點（`kind:'fix-bonus'`）。試算表記一筆 mode `單字配對`（gquiz 的 week 是 `<label>・單字配對`、圖解單字是原本的 label），有訂正另記「單字配對【全部訂正完成】補送 1 點」（每次訂正不另記）。用不同的 label 是為了不和同一天的單元測驗搶「每天只算第一次」。進度表用前綴比對，會算在同一個單元。
- 單字進度：登入後只配還沒答對的字（和單元測驗一樣）；送出成績時第一次配對對的字記 `vocabWords` 'm'（變灰）、錯的 'w'（變紅），錯的字加進字卡「錯題」。全部答對的單元照舊顯示「全部答對」畫面，沒有配對。
- 查字典：配對還沒送出成績時，配對區不能查（match.js 自己加 `DictGuard`）。
- 快取：`gquiz.js?v=20261212a`（294 個檔一起改，含 build_vocab／build_listening／build_writing／build_video／build_watch）。
- 測試（127.0.0.1:8765 沒登入＋假名字 ZZTEST、擋掉試算表連線、`Points.earn` 換成記錄函式）：w2000 u01 三盤（第 1 盤故意錯 2 對、訂正兩次）、送出內容（點數、補點、wrong、試算表兩筆、vocabWords、錯題字卡）都對；重新整理後接續暫存、ZZTEST 再開只剩錯的 2 個字；lala u03、wordup u01、w2000p2 u34a、w2000 u34（111 字 14 盤）載入正常、手機寬度不超出；圖解單字 home-1（match.js 手動載入）同樣流程都對。測完已清掉 ZZTEST 的 localStorage。真的後端沒測。

## 單字測驗改成「確認交卷 → 訂正 → 送出成績」（2026-12-16 手機雲端版，使用者要求和單字配對一樣）

- 一開始只改單字區（label 開頭 `Vocab`），同一天使用者說「其他測驗也改」：**所有用 `grammar2/gquiz.js` 的測驗都一樣**（`DEFER = true`）——單字區（國中2000字 PART 1／2、LaLa、WORD UP）、文法分科測驗、聽力訓練、寫作造句練習、看影片學英文。每週測驗（eqfix.js）、段考題庫、國家地理、美式生活館、圖解單字是不同的程式，沒有改。
- 流程：全部作答 →「✅ 確認交卷」先對答案（**不記點、不送試算表**）→ 有錯「✏️ 訂正錯誤」→「📤 送出訂正」直到全對（每次訂正不另送試算表，和單字配對一樣）→ 新的 phase `ready`：顯示「第一次答對 N / 總題數」和「📤 送出成績」→ 按了才 `Points.earn`（第一次的分數、wrong 清單）、送試算表（詳細內容是第一次的作答 `S.firstAns`）、有訂正再補送 1 點（fix-bonus＋試算表「【全部訂正完成】補送 1 點」）、答對的字變灰／答錯的變紅（`saveProgress` 只看第一次作答）、錯的字加進字卡錯題。第一次就全對也要按「送出成績」。
- 交卷後到送出成績前都不能離開這一頁（`quizStay` 含 `ready`）；TEST／PARENT 在 ready 也有「🚪 立即離開」。暫存照舊（ready 也會暫存、重新整理接續）。
- `gquiz.js?v=20261216b`（387 個檔一起改，含產生程式）。第二次測試：文法 u01、聽力 b01、寫作 u01 造句都跑完整流程（交卷不記點 → 訂正到全對 → 送出成績才記點＋補 1 點、試算表兩筆）；看影片 v02 只測到交卷（測試程式填不了它的填空題）。測試（127.0.0.1、假名字 ZZTEST、Points.earn 換成記錄函式）：w2000 u13 交卷 4/24 → 訂正兩次 → 送出：earn 兩筆（單字測驗 4/24＋訂正完成）、試算表兩筆（第一次作答 24 題 4 對＋補送 1 點）、vocabWords 依第一次作答；交卷後、ready 時離開會跳確認，送出後不會。測完已清掉 ZZTEST 的資料。真的後端沒測。

## 寫作園地 `writing/`（2026-11-21 使用者要求「主題、引導式、跟『說』結合、生活化、英檢能力範圍內，讓 BRANDEN 和 MELISSA 思考造句」）

- 首頁 Hub 卡片「Writing Hub｜寫作園地」連到 `/english-quiz/writing/`（目錄：已做的主題＋規劃中的主題標「製作中」，卡片顯示這台裝置的完成狀態）。
- 每個主題 5 步（`uNN.html`）：① 聽一段對話（兩種聲音）＋回答 4 個問題（🎤 語音轉文字，`SpeechRecognition`，不支援的瀏覽器隱藏麥克風）② 字詞庫 14 個（🔊、☆ 存字卡）③ 句型填空 6 句（看例句）④ 造句練習 `uNN-quiz.html`（英檢初級寫作第一部分：句子合併、改寫、重組各 5 題，用 `grammar2/gquiz.js`＝段考題庫規則、計點、訂正，label `Writing UN`，整句作答寬鬆比對：大小寫、句尾標點、縮寫都不計較）⑤ 寫短文：★ 30 字／用 2 個字詞，★★ 50 字（英檢段落寫作長度）／3 個字詞／要有連接詞；步驟 ①③ 寫的句子可按「＋」放進短文。
- ⑤ 的檢查（使用者選定的免費組合）：程式自動檢查（字數、句首大寫與 I、句尾標點、用到字詞庫幾個、★★ 連接詞），全部通過才能送出；「🔍 檢查我的作文」→ `/api/write-check`（首頁 repo `functions/api/write-check.js`）回傳 LanguageTool 文法拼字＋Cloudflare Workers AI 老師建議（繁中讚美、最多 3 個修改、加細節的點子）；後端沒有或連不上時，前端直接呼叫 LanguageTool（本機測試就是這樣）。LanguageTool 的建議可按「改成…」直接套用。每篇每天最多檢查 10 次。**AI 要家長在 Cloudflare 加 Workers AI 綁定（變數名稱 `AI`）**，步驟在首頁 repo `CLOUDFLARE-SETUP.md` 第九節；沒開時顯示「AI 建議還沒啟用」。
- 送出：存到測驗同一份試算表（`week` = `Writing UN`、`mode` = `寫作短文 ★／★★`，details 第一筆是整篇作文，另有字數、剩下的文法提醒、AI 建議），`Points.earn`（correct = 通過的檢查數＋文法零錯誤 1，total = 檢查數＋1）；送出後看兩級範文（🔊）。草稿存這台裝置 `wr:<頁面>:<登入者>`。沒登入只顯示範文、不送出。
- 產生：內容在 `tools/writing_gen/wr_uNN.py`（UNIT：dialog／speak／words（含比對用 regex）／frames／write（prompt、引導問題、兩級範文）＋QUIZ），`python tools/writing_gen/build_writing.py` 產生頁面與錄音清單 → `tts_mp3.py tools/writing_gen/audio_jobs.json`（清單第 3 欄可指定聲音，對話第二人用 `am_michael`）→ `boost_audio.py writing/audio/uNN` → `sprite_audio.py writing uNN.html audio/uNN --delete`（`--all` 也包含寫作園地）。
- 已做：Unit 1 My Weekend 我的週末、Unit 2 My Pet 我的寵物（各 48 段語音、合併成 all.mp3）。兩份造句練習在 127.0.0.1（沒登入）用正確答案作答 15/15；短文的自動檢查、LanguageTool、套用修改、送出（沒登入）都在瀏覽器測過；手機寬度沒有超出。**Workers AI 那一段還沒實測**（要部署＋家長開綁定後，在 bmlearn 登入測）。
- 2026-11-28 使用者說「寫作也請繼續和完成」：**Unit 3～13 全部完成**（我的家人、學校的一天、我最喜歡的食物、生日派對、去買東西、問路、臺灣的節日、一次旅行、我的夢想、寫邀請卡、寫道歉卡片），格式同 Unit 1、2（對話 8 句、說說看 4 題、字詞 14、句型 6、造句 15 題、兩級範文），每個主題 48 段語音合併成 all.mp3。`PLANNED` 已做的會自動從「製作中」拿掉（目錄比對 UNIT 的 `en`），現在全部 13 個都做完。
- 卡片主題（Unit 12、13）資料檔加 `'card': True` → 頁面 `WRITING.card`：「句尾要有句點」的檢查允許最後是署名（Love, Amy／Your friend, Ben…），`writing.js` 版本改成 `20261128a`（**Unit 1、2 頁面沒重新產生**，因為重跑會把 sprite 改過的音檔路徑蓋回去；它們還是載 `?v=20261121a`，行為一樣）。
- 驗證：11 份造句練習在 127.0.0.1（沒登入）用每題最後一個可接受答案作答都 15/15；每篇範文都用頁面同樣的規則檢查過（★ 30 字／2 詞、★★ 50 字／3 詞／連接詞），字詞例句都對得到自己的比對 regex。
- 2026-12-06 修正：③ 句型練習「收起例句」收不起來（`.wr-ex{display:flex}` 蓋掉 `hidden`），`writing.css` 加 `.wr-ex[hidden]{display:none}`；`writing.css`／`writing.js` 版本全部改成 `20261206a`（`build_writing.py` 的 `V` 也改了）。**CSS 有 display 的元素用 `hidden` 切換時，要另外寫 `[hidden]{display:none}`。**
- 家長看作文：目前在測驗試算表看；之後可考慮做「家長評語」回寫給孩子（要改 Apps Script）。

## 聽力訓練 `listening/`（2026-11-25 公司電腦，使用者要求「跟多益聽力訓練類似，分初中高」）

- 使用者定案分級：**初級**＝國小高年級～國中（先給兩個孩子用，多益聽力約 150–250 分、0.85 倍語速、作答時每題可聽 2 次）、**中級**＝高中（約 250–350 分、0.95 倍、聽 1 次）、**中高級**＝高中進階、大學、社會人士、家長（約 350–450 分、1.0 倍、聽 1 次、混英國／澳洲腔）。每回 20 題：Part 1 看照片 4、Part 2 問答 8、Part 3 對話 4、Part 4 獨白 4（初級每題 3 個選項、對話／獨白各 1 題；中級以上照之前規劃加長、2～3 題）。題目全部自編，不用多益真題。
- 已做：**初級第 1、2 回**（`b01`、`b02`），各 20 題＋聽寫 12 句。本機在 127.0.0.1（沒登入）用正確答案作答過：第 1 回故意錯 2 題測訂正流程、第 2 回 20/20，沒有回傳成績。**還沒給使用者預覽確認、還沒 commit**（使用者要先在本機看過）。
- 檔案：`listening/index.html`（目錄，三級、還沒做的回標「製作中」，卡片顯示這台裝置第一次的成績 `ltScore:<登入者>`）、`bNN.html`（測驗）、`bNN-dict.html`（聽寫，自我練習不計點）、`lt.js`（播放、每題聽幾次、重聽速度、聽寫比對）、`listening.css`、`img/`（Part 1 照片，Pexels，800×600，`PHOTO-CREDITS.md`）、`audio/bNN/all.mp3`（每回一個檔）。首頁 repo `index.html` 加了「Listening Hub｜聽力訓練」卡片。
- 產生：資料檔 `tools/listening_gen/lt_bNN.py`（中級 `lt_mNN.py`、中高級 `lt_hNN.py`，`level` 填 b／m／h）→ `python tools/listening_gen/build_listening.py [b01 …]`，**錄音、放大音量、接成 all.mp3 都在這支程式裡**（要設 `KOKORO_DIR`；每句錄音快取在 `%LOCALAPPDATA%\listening_tts`，不在 repo）。聲音：女 af_heart、男 am_michael、題號／唸題目 am_fenrir、廣播 af_bella。頁面直接寫 `data-t="開始,結束"`，不用再跑 sprite_audio.py。
- 作答／送出／訂正／補點／暫存用 `grammar2/gquiz.js`（label `Listening B01`、mode「聽力測驗」）。gquiz.js 新增兩個可選設定：`links`（做完後的連結）、`mode`（送出時的模式名稱），舊頁面不受影響。Part 1、2 選項作答時不印出來（CSS `:has(.lt-hideopts)` 把文字藏起來只顯示 (A)(B)(C)），對完答案才顯示原文；每句 🔊 重聽、「🐢 慢速」0.75 倍。訂正時不限次數。
- 播放：`lt.js` 先把整個 all.mp3 下載成 blob 再跳到 `#t` 播放（Python http.server 不支援 Range，直接設 currentTime 會從頭播）；真的開始播放才算一次，iPad 擋自動播放時按鈕顯示「再按一次」。
- 2026-11-25 使用者看過、已 Push 初級第 1、2 回（網站上看得到），接著說「繼續做初級第 3 到 10 回」：**初級 10 回全部完成**（b03～b10 各 20 題＋聽寫 12 句，32 張新照片）。各回主題：3 早上天氣教室、4 運動交通週末、5 興趣公園海邊、6 音樂食物搭車、7 寵物餐廳遊戲、8 電話功課出遊、9 健康看醫生動物、10 家事拍照學校生活。8 回都在 127.0.0.1（沒登入）用正確答案作答 20/20，照片和音檔都載入得到，測試紀錄已清掉。**b03～b10 還沒 commit**。
- 2026-11-27 使用者說「繼續做聽力中級」：**中級 10 回全部完成**（m01～m10，40 張新照片 `img/m01p1…m10p4.jpg`）。跟初級的差別：Part 1、3、4 **四個選項**（Part 2 照多益維持三個），對話 3～5 句、獨白 4 句，題型加入多益常見陷阱（同音／一字多義、間接回答、否定問句、換句話說、「接下來會做什麼」、地點／身分推論、NOT 題、時間計算）。為了跟初級一樣每回 20 題、一題一段，**對話／獨白仍是每段 1 題**（沒做成每段 2～3 題）。Part 1 說明文字依選項數自動寫「A、B、C、D 四個」。各回主題：1 咖啡廳通勤超市、2 圖書館修理搭火車、3 看醫生做菜運動搬家、4 上課購物旅館整理房子、5 樂器開會嗜好家事、6 登山咖啡打工修車、7 公園餐廳海邊庭院、8 銀行回收停電實驗、9 市場報告洗車單車、10 過馬路旅行包裹植樹。
- 使用者確認「每段一題就好」。2026-11-27 推上去後說「繼續高級」：**中高級 10 回全部完成**（h01～h10，40 張照片 `img/h01p1…h10p4.jpg`）。題型同中級（Part 1／3／4 四選項、Part 2 三選項、每段 1 題），內容改成職場與大人情境（辦公室、出差、餐飲活動、求職、醫療健身、租屋搬家、科技客服物流、銀行理財、大學研究、環保社區），對話 4～5 句、獨白 4～5 句，Part 1 多用 has been／is being 等物品狀態句。**混英國腔**：`build_listening.py` 的 VOICE 新增 `BW`＝bf_emma、`BM`＝bm_george（Kokoro 沒有澳洲腔）；Part 3 台詞可寫 `('BW', …)`、Part 4 `'voice': 'BW'`、Part 2 題目可加 `'v': ('BW', 'M')`（問句、回答的聲音）、Part 1 可加 `'v': 'BM'`。
- 三級（30 回）都做完了，`PLANNED` 每級 10 回已滿。
- 2026-12-06 修正（使用者回報）：聽寫練習沒打字也能按「對答案」直接看到答案。`lt.js` 改成輸入框沒有英文字時「對答案」變灰、按不了（Enter 也沒用），打字後才能按；`lt.js?v=20261206a`（139 頁一起改，`build_listening.py` 的 `V`、`build_video.py` 也改了）。
- **影片聽力（2026-11-28 試做，使用者要求用 YouTube「MJ英文」頻道的影片做聽力，放在 Listening Hub 底下、不另開首頁方塊）**：目錄 `listening/index.html` 最下面一區「🎬 影片聽力」。第 1 部 `v01.html`＝Artemis II 太空人返航記者會（影片 GFJBqJDTHUU 的 1:31–12:58，5 段×4 題＝20 題＋20 個重點單字）。2026-11-28 使用者看過、已上線（commit「PU1」）。預設遮住畫面（YouTube 播放器規定不鼓勵遮住播放器，已告知使用者，使用者沒有要改）；真人原速比中高級 1～10 回難。
  - 做法：影片用 YouTube IFrame API 播（`listening/vt.js`，**不下載影片、不錄音**），每段按鈕 `data-t="開始秒,結束秒"` 播到結尾自動停；作答時每段可聽 2 次（`VT.plays`），送出後每句 🔊 跳回影片那一句。影片畫面有燒進去的中英字幕，所以預設用色塊遮住畫面（「👀 顯示畫面」可切換，記在 `vtCover`）。作答／訂正／計點用 `gquiz.js`（label `Listening V01`、mode「影片聽力」）；`lt.js` 也載入，負責重聽速度和目錄成績。
  - 題目、選項、中文、提示、單字例句都自編；「影片原文」只摘題目需要的短句。轉錄稿讀法：內建瀏覽器開影片頁 → 說明欄「顯示轉錄稿」→ 讀 `transcript-segment-view-model`（直接 fetch 字幕檔會回空白）。**YouTube 頁會自動播放，讀完要把影片暫停或關掉分頁**（2026-11-28 使用者聽到聲音找不到來源）。
  - 產生：資料檔 `tools/listening_gen/lt_vNN.py`（VIDEO dict）→ `python tools/listening_gen/build_video.py vNN`。VIDEO 可加 `'kind'`（預設「記者會」，用在「影片來源…從幾分開始」和單字表說明）。
  - 第 2 部 `v02.html`（2026-11-28，使用者說「繼續」）＝PSY 在牛津大學談〈江南 Style〉（影片 nQt4JumaRe4 的 1:21–11:52，`kind: '演講'`，5 段×4 題＋20 個單字），非母語英文、比較慢，目錄標「中級～中高級」。在 127.0.0.1（沒登入）用正確答案作答 20/20，分段播放、逐句重聽都試過，測試紀錄已清掉。影片後半（11:53 以後）是頻道自己的片語教學，不出題。
  - **精選字＋重點片語（2026-11-28 使用者要求「影片中的精選字與片語納入重點單字，並做重點片語」）**：MJ 影片最後有「帶走這 N 句」片語和「這集最該記的 N 個」單字畫面（只有畫面、轉錄稿沒有，要在內建瀏覽器跳到片尾截圖看；有廣告時先按略過）。資料檔 `picked`＝精選字清單（單字表標 ⭐，沒有的字補進 `words`，中文、例句自編）、`phrases`＝片語（片語本身照影片，`quote` 是原句秒數＋自己整理的原文，說明、例句自編）。頁面「🔑 重點片語」在測驗和單字表之間，原句就是題目答案，所以 `vt.js` 在還沒送出成績時鎖住（`.vt-after.locked`，有 `.gq-item.done` 才打開），🎬 跳回影片聽原句。v01 40 字（⭐27）＋5 片語、v02 38 字（⭐26）＋4 片語。`vt.js`、`listening.css` 版本 `20261128b`。
  - **VoiceTube 來的影片（2026-11-28）**：使用者在 VoiceTube 找到影片，做法一樣——VoiceTube 頁的 HTML 裡有 YouTube ID 和字幕 `captionLines`（startAt、duration、英文；用頁面 JS 讀），**只用英文字幕的時間和內容來出題，VoiceTube 的中文翻譯、單字解說、測驗不搬**，影片直接嵌 YouTube 原片（先確認 `playableInEmbed` 是 true）。VoiceTube 的 A1／A2 分級常常偏低，要自己看內容判斷。
    - 第 3 部 `v03.html`＝What The Flick?! 影評節目談《勇敢傳說》（VoiceTube 16152，YouTube pyoyJcP5u-E，VoiceTube 標 A2，實際是中高級：四人快速討論、插話、反話）。6 段 20 題（4／3／4／4／3／2），跳過電影預告片段和幾句大人玩笑話（308–316、413–441、585–597）。YouTube 自動字幕這部很爛，時間照 VoiceTube 字幕。重點片語是本站挑的 6 個（`phr_src`）。
    - 第 4 部 `v04.html`＝**初級試做**：在咖啡店點餐（VoiceTube 163637，YouTube 2VeQTuSSiI0「English Panda」，A1）。3 段對話 15 題，每題 3 個選項、題目附中文（資料檔 `q` 寫成 `(英文, 中文)`）、每段可聽 3 次；6 個片語、17 個單字。不知道影片裡人物性別，題目一律用 the customer。
    - 目錄（2026-11-28 使用者：「影片聽力也區分成初、中、中高」）：「🎬 影片聽力」區裡分成 初級（v04）、中級（v02 PSY）、中高級以上（v01、v03；使用者同意改名，因為真人原速比錄音題 h01～h10 難）三組（`h3.lt-vh`）；MJ英文以後挑演講、訪談、輕鬆主題，聽證會、辯論不做（真的要做就另開「高級」組）；原本放在錄音題初級、中高級格子裡的重複卡片拿掉了。**新影片加在影片聽力區對應的級別。** index 的 `listening.css?v=20261128c`。
    - `build_video.py` 新增：`q` 可為 tuple、`src_note`（原文標題括號，預設「依自動字幕整理」）、`phr_src`（片語說明開頭，預設「影片最後整理的」）。兩部都在 127.0.0.1（沒登入）作答全對（20/20、15/15），片語送出前鎖住、送出後打開。
  - **初級影片 10 部（2026-11-28，使用者：「繼續編列初級影片找 10 部」）**：v05～v14，全部在影片聽力區「初級」組，來源都是 VoiceTube 的 A1／A2 影片（嵌 YouTube 原片）：
    v05 聊聊日常生活（226872，Daily English，兩人對話）、v06 我的一天（226874）、v07 住飯店（226870）、v08 去超市買東西（226867）、v09 在服飾店買衣服（226873，客人 Ashley、店員 Brandon）、v10 在餐廳吃午餐（226871）、v11 在機場搭飛機（226868）、v12 問路去音樂節（226755，Smile and Learn 兒童動畫，2 段 10 題）、v13 聽懂機場廣播（226862，天天聽英文，4 段 16 題，標「初級（偏難）」，只用到 8:51 前的故事，後面是跟讀）、v14 週六早上去咖啡店（226869）。除了 v12、v13 都是 3 段 15 題，每題 3 選項＋中文題目、每段聽 3 次，每部 4～6 個片語、11～14 個單字。
    - Daily English 這個頻道一次出了一系列（226867～226874），都是一個人邊做邊說或兩人對話、很慢，最適合初級。**腳本常常分不出誰說哪句**（v05），題目改問「其中一個人」或內容。影片沒說人物性別，題目一律不用 he/she（用名字、the speaker、the customer）。
    - 沒用的：226914 When Santa Wrote Back 繪本朗讀（VoiceTube 標 A2，但有押韻、法律笑話、偶戲插話，太難）；226863／226864 天天聽英文的青旅、海關（各 40、28 分鐘，太長，之後要用可只取前段）。
    - 讀字幕的方法：在 VoiceTube 任一頁用 `fetch('/videos/ID')` 拿 HTML，解析 `captionLines`（startAt、duration、originalText）和 `youtubeId`；用 `https://www.youtube.com/oembed?url=…` 確認影片存在可嵌入。
    - 10 部都在 127.0.0.1（沒登入）用正確答案作答全對，分段播放從正確秒數開始，片語送出後打開。**音畫對齊只確認了跳到的秒數，沒有逐段聽**。
  - **中級、中高級各 10 部（2026-11-28，使用者：「中級也編 10 個，中高也編 10 個」，中途指定加 VoiceTube 226982 賈伯斯）**：來源是 VoiceTube B1／B2 分級（嵌 YouTube 原片），多是 2～7 分鐘的旁白動畫（TED-Ed、Sprouts、watchwellcast）。
    - 中級 v15～v24（題目附中文、4 選項、每段聽 2 次，6～12 題）：v15 13 個讀書小撇步（49446）、v16 為什麼在日本比較不容易胖（59674，跳過居酒屋段）、v17 讓自己更有自信（29821）、v18 怎麼做好筆記（18711）、v19 怎麼改掉壞習慣（11443）、v20 學新語言的 7 個方法（47878）、v21 養成好的讀書習慣（174931）、v22 成功人士的 8 個特質（2862，Richard St. John 演講）、v23 洋芋片是意外發明的（66649，短片 6 題）、v24 為什麼我總是很累（152700，短片 7 題）。
    - 中高級 v25～v34（只有英文題目、4 選項、每段聽 2 次，9～12 題）：v25 日本為什麼到處都是自動販賣機（54542 Vox，VoiceTube 標 B1 但偏難）、v26 賈伯斯怎麼回應侮辱（226982，使用者指定；有 damn、pissed off）、v27 我們為什麼會做夢（34241）、v28 睡好覺的好處（20332）、v29 記憶怎麼形成又消失（31425）、v30 壓力下怎麼保持冷靜（65774）、v31 吃到飽餐廳怎麼賺錢（74172）、v32 我們為什麼喜歡重複的音樂（19265）、v33 該相信第一印象嗎（6603）、v34 學校該晚一點上課嗎（33511，後面贊助廣告不出題）。
    - 沒用的：18073 How To Wake Up Better（BuzzFeed，有粗話和性的內容）、421 The Power of Habit（和 v19、v21 主題重複）、27026 卡路里、39527 為何喜歡狗（上傳者不是原頻道）、48479 似曾相識。
    - 代名詞：影片自己用 he 稱呼的人（Timothy Doner、Cornelius、H.M.、球賽那個人）題目照用；影片沒說的（旁白、Richard St. John、Jobs）一律用名字或 the speaker。
    - 20 部都在 127.0.0.1（沒登入）用正確答案作答全對、分段播放從正確秒數開始、片語送出後打開；目錄影片聽力區三組各 11／11／12 張。**音畫對齊只確認了跳到的秒數，沒有逐段聽**。
  - **MJ英文擴充（2026-11-28，使用者：「mj英文全部幫我擴充到聽力hub」，選了①政治聽證辯論（只挑適合孩子的）②名人演講訪談 ③生活英文教學）**：頻道共 277 部（約 110 部政治／聽證／校園辯論，很多吵墮胎、性別、種族，不做；約 30 部名人演講訪談；約 120 部 MJ 自己的生活／職場英文教學；8 部常用單字 1000 不做）。
    - 已做名人演講 13 部 v35～v47：v35 LISA 紀錄片問答、v36 Emma Watson HeForShe、v37 湯姆漢克斯哈佛、v38 Shakira 談人生頭五年、v39 鄉村歌手六條弦畢業演講（影片沒說名字，題目用 the speaker）、v40 喬丹談 Kobe（有兩三句粗話不出題）、v41 黃仁勳 CMU、v42 泰勒絲 NYU、v43 賈伯斯史丹佛、v44 RM 在 APEC、v45 RM 在 SFMOMA、v46 皮查伊史丹佛、v47 蘇姿丰 MIT。v44、v45 標「中級～中高級」放中級組，其他放中高級以上。
    - 使用者中途說「擴增初級英文影片至20片」：用 MJ 生活英文教學片做了 9 部初級 v48～v56（餐廳點餐、搭捷運去士林夜市、搭車去飯店、看牙醫、認識新室友、請鄰居收包裹、問廁所、點客製咖啡、退換壞掉的喇叭〔標初級偏難〕）。這類影片是 1 分鐘左右的純英文對話（0:14 開始，前面是片頭），每部 2 段 6～7 題，題目附中文、每段聽 3 次。影片聽力目錄現在 初級 20／中級 13／中高級以上 23。
    - 精選字：只有舊格式的 MJ 影片片尾有「這集最該記的 N 個」單字畫面（轉錄稿會出現 Up next, handy words）；新的演講影片片尾是「後來呢」時事補充和會員感謝，沒有單字畫面，所以 v36 以後 `picked` 是空的，片語用 `phr_src` 註明本站挑的。看片尾畫面的方法：本機開一個只嵌 YouTube 播放器的小頁（IFrame API，seekTo 後 pause）再截圖；直接開 youtube.com 會一直跳廣告、youtube-nocookie 直接開會出現錯誤 153。
    - 轉錄稿一次抓很多部：在 youtube.com 分頁裡用隱藏 iframe 打開 watch 頁 → 展開說明 → 按「轉錄稿」→ 讀 `transcript-segment-view-model`，存在該分頁 localStorage `__TR`。**不要在畫面上放全螢幕 iframe 播放器，會讓分頁當掉。**
    - **第二批（2026-11-28，使用者：「Keep going」）v57～v77**：中高級 v57 賈伯斯和蓋茲同台、v58 賈伯斯 1996 談皮克斯、v61 魔戒山姆在國會談 AI 深偽（⭐20 精選字）；中級 v59 賈伯斯到市議會報告新總部（中級～中高級）、v60 白宮火雞特赦（MJ 旁白＋典禮原音，選舉媒體玩笑不出題，⭐16 精選字）、v75 房東漲房租談判、v76 研討會搭話、v77 同事請病假代班；初級 v62～v74（週末聊天、拿錯飲料、天氣轉涼、新年目標、買筆電桌機、搭 Uber 閒聊、打呼、防曬〔偏難〕、健康飲食〔偏難〕、吃藥不是 eat medicine、過美國海關、中秋烤肉、參加朋友婚禮）。生活片每部 5～6 題。21 部都在 127.0.0.1（沒登入）作答全對。影片聽力目錄現在 初級 33／中級 18／中高級以上 26。
    - 看片尾單字畫面：`_peek.html` 那一頁的分頁要在前景（`tabs_select`），在背景時影片畫面是黑的。做完記得刪掉 `listening/_peek.html`（不要 commit）。
    - 代名詞：影片沒說性別的人（Kevin、Mia、Sarah、Brian 等）一律用名字，2026-11-28 有幾題一開始寫成 he／she，已改掉。
    - 還沒做：名人演講約 12 部（黃仁勳多部、馬斯克、高盛 CEO、Conan、錢信伊等〔Conan、錢信伊、高盛的轉錄稿已抓〕）、生活教學片約 85 部（轉錄稿已抓但還沒做：HqzU1dGSMWQ 新人上班、5nsFGh12-FM 拒絕同事、H-MZGFpC06Y 請假、ABwLaiEBxfM 美國開車、vMKLBY_FQmI 演唱會、0fHaK7HsCNU 別爆雷、KjrEkUBb8oo 聊流行、Xf8Z1ikhe1A 接受讚美）、少數適合的聽證片。
    - 原本那行：其餘名人演講約 17 部（黃仁勳多部、馬斯克、賈伯斯 Pixar／市議會／和蓋茲同台〔轉錄稿已抓〕、高盛 CEO、Conan、錢信伊、火雞特赦、深偽作證等）、生活教學片約 110 部（多數 1 分鐘對話，適合初級；也有多益職場情境適合中級）、少數適合的聽證片。
  - **遮中文／遮英文（2026-11-28 使用者要求）**：`vt.js` 在「重聽速度」下面、重點片語和單字表上方各放一排「🙈 遮中文」「🙈 遮英文」（同步、記在這台裝置 `vtHideZh`／`vtHideEn`）。遮中文＝題目中文、選項中文、原文中文、片語與單字的中文；遮英文＝原文英文、片語原句、單字和例句的英文（**題目和選項的英文不遮**，不然不能作答）；遮住的字變灰色塊，點一下可以偷看。程式在執行時加（單字例句的英文包成 `span.en`），不用重新產生頁面；`vt.js`、`listening.css` 版本 `20261128d`（影片頁和 `build_video.py` 模板都改了）。
  - **學習進度對照表**（首頁 repo `progress/`）：聽力 Hub 多了「影片・初級／中級／中高級」三組（2026-11-28 使用者發現沒更新）。`tools/progress/build_catalog.py` 會掃 `listening/vNN.html`，依副標「真人原速・程度・」分組。**新做影片後要到首頁 repo 重跑 `python tools/progress/build_catalog.py` 再 Push 首頁 repo。**
  - 選片：MJ英文頻道很多是政治、聽證會、辯論；給孩子用優先選演講、訪談、生活類（候選：LISA 紀錄片訪談 nxcQPnOHsKs、白宮火雞特赦 o6lf62FXvOA、深偽影片作證 0uFgn-BLNSI）。

## 看影片學英文 `watch/`（2026-12-12 家裡電腦，使用者：「另外新增英文方塊『看影片學英文』，先幫我製作一部」）

- 首頁 repo 新卡片「Video Hub｜看影片學英文」→ `/english-quiz/watch/`（目錄 `watch/index.html`，依主題分區，卡片手動加）。和聽力 Hub 的「影片聽力」不同：這裡是**學習型**（字幕、逐段、跟讀、單字片語）＋小測驗。
- 第 1 部 `watch/v01.html` 斑馬從母獅口中逃脫（2:11，15 段，21 字、7 片語、19 題：內容 7、單字意思 6、聽影片填空 6）。**影片和中英字稿是使用者提供的**（RealPlayer 下載的 mp4＋字稿）。**影片嵌入 YouTube 原片**（Shorts `rS_zlQye-7s`，頻道 Animal Around Us；使用者要求「嵌入 YouTube 比較省空間」）——下載的 mp4 metadata 的 comment 欄記著來源網址（`ffmpeg -i 檔案` 看得到），找原片先看這個。原片是直式 720×1280、上下黑邊、下方燒進逐字亮起的英文字幕，所以資料檔 `crop: [370/1280, 909/1280]`：播放器容器只露出畫面那一段（YouTube 播放器 `controls:0`，用本站按鈕控制），「🖼️ 完整畫面」可切換看原本整個直式畫面。`watch/media/v01.jpg` 只是目錄封面（43 KB）。
  - 曾經先把 mp4 壓縮後放在本站（16 MB），同一天改成嵌入 YouTube 後刪掉了。找不到 YouTube 原片時，`build_watch.py` 仍支援本站影片檔（資料檔用 `src`／`poster`，**單檔要小於 24 MB**；ffmpeg 用 Python 套件 imageio-ffmpeg 附的）。
- 字稿的時間點有幾段差 1～2 秒，已照原片逐字亮起的字幕逐段對過（每 0.5 秒截字幕條看；腳本在當次 scratchpad，不在 repo）。
- **版面像 VoiceTube（2026-12-12 使用者給截圖要求「影片在左邊，文字在右邊，同步顯示播放」）**：`.wv-stage` 左邊影片＋影片下方字幕與按鈕，右邊「📜 字幕」面板（高度跟左邊一樣，面板自己捲動）；播放時目前那一段亮起、自動捲到面板上方約 1/4（只捲面板，手動捲的話停 5 秒不跟）；點句子任何地方就從那句開始接著播，▶ 時間按鈕是只播那一段。頁面 `.wrap.wv-wide` 寬 1240px，其他區塊維持 900px 置中；900px 以下改上下排，字幕面板高 58vh。
- **查字典（2026-12-12 使用者要求）**：小測驗那一區 `section[data-dict-quiz-only]` 送出前不能查，字幕、單字表、片語隨時可以查（首頁 repo `dict/dict.js` 的 gquiz 規則：頁面有 `[data-dict-quiz-only]` 就只擋那一區，其他 gquiz 頁面照舊擋整頁）。影片頁直接載入 `/dict/dict.js?v=20261212a`（放在 points.js 前面，避開 points.js 載的舊快取版）。
- 頁面功能（`watch/watch.js`、`watch/watch.css`，版本 `20261212c`；播放器兩種：有 `yt` 用 YouTube IFrame API〔每 0.1 秒讀時間〕，否則用 `<video>`）：影片下方字幕（中英／英文／中文／不顯示，記在 `wvSub`）、0.75 倍速、上一段／下一段、🔁 單段重複；逐段學習（▶ 只播這一段、遮中文／遮英文〔點一下偷看〕、🎤 跟讀＝瀏覽器語音辨識比對唸對幾％，沒聽到的字標紅；不支援的瀏覽器不顯示）；稿子裡的重點字、片語用黃色標出；單字、片語 🔊 裝置語音、🎬 回到影片原句、☆ 存字卡（登入後）。測驗用 `grammar2/gquiz.js`（label `Watch V01`、mode「看影片學英文」），詳解每題有「🎬 回到影片」。
- 產生：資料檔 `tools/watch_gen/wv_vNN.py`（VIDEO：lines〔開始秒, 結束秒, 英文, 中文〕、words、phrases、quiz）→ `python tools/watch_gen/build_watch.py vNN`（會檢查每個單字、片語在稿子裡找得到）。英文、中文字稿照使用者給的；單字中文、例句、片語說明、題目是本站自編。
- 首頁 repo 的學習進度對照表 `tools/progress/build_catalog.py` 多一個 hub「看影片」（掃 `watch/vNN.html`），已重跑。**新做影片後要重跑再 Push 首頁 repo。**
- **分成初／中／高三階、各 5 部（2026-12-12，使用者：「以看電影學英文為範本找 YouTube 類似影片，分初、中、高三階，每階 5 部；初階食衣住行、中階自然動物生活用第三人稱描述、高階商業科技時事新聞」，v01 試做那部歸到中階）**：
  - 初階（國中，題目附中文）v02 在餐廳點餐、v03 服飾店買毛衣、v04 打電話問租房、v05 問路去郵局（以上 Ellii 對話）、v06 火車站買票（English Together，只用到 2:01）。
  - 中階（國中進階～高中，題目附中文）v01 斑馬、v07 獵豹、v08 長頸鹿、v09 北極熊、v10 海龜、v11 雨林（Nat Geo 101 系列）。
  - 高階（高中以上，題目只有英文）v12 證券交易所（Kurzgesagt，2013 年的臉書數字）、v13 通貨膨脹（BBC What's New）、v14 晶片怎麼做（Applied Materials，後面公司介紹不用）、v15 生活中的 AI（Google，後面課程宣傳不用）、v16 福特 50 億美元電動車（CNBC；記者不寫性別，受訪主管 Alan Clarke 影片用 he）。
  - 每部 14～30 段、10～14 個單字、5～7 個片語、15～16 題（內容 5～6／單字意思 5／聽影片填空 5）。英文照影片字幕（Nat Geo 獵豹、長頸鹿、北極熊只有自動字幕，本站整理加標點），中文、例句、題目自編。
  - **目錄自動產生**：`build_watch.py` 每次跑完會依各資料檔 `level` 開頭（初階／中階／高階）重寫 `watch/index.html` 的 `<!-- CARDS-START -->`～`<!-- CARDS-END -->`（封面用 `watch/media/vNN.jpg`，沒有就用 YouTube 縮圖），不要手改那一段。新影片的 `level` 寫 `'初階（國中）'`、`'中階（國中進階～高中）'`、`'高階（高中以上）'`。
  - **字幕時間**：`tools/watch_gen/caps_align.py` 的 `timed(影片ID, [(英文, 中文)…], end=結尾秒)` 把整理好的句子對到 `tools/watch_gen/caps/<影片ID>.json`（YouTube 字幕：`[文字, 開始秒]` 或 `[文字, 開始, 結束]`，自動字幕是逐字時間）自動算每段起訖；對不到一半的字會在 stderr 警告。抓字幕的方法：內建瀏覽器開 youtube.com/watch 頁，先裝 XHR 攔截把 `timedtext` 回應存起來，再按字幕按鈕（優先用不是 `kind=asr` 的人工字幕；有廣告就重新開頁）；存到硬碟用表單 POST（`enctype=text/plain`）到暫時的本機接收程式（fetch 會被 CSP 擋）。VoiceTube 有 Cloudflare 驗證，這次沒用。
  - `watch.js` 修正：沒有 `crop` 的橫式影片原本高度是 0（只做了直式），改成 `.wv-yt.land` 16:9；播放時關掉 YouTube 自己的字幕（`unloadModule('captions')`，本站有字幕）。`watch.js`／`watch.css` 版本 `20261212f`。
  - 測試（127.0.0.1，沒登入）：16 頁都載入、沒有 JS 錯誤；用正確答案作答全部滿分（沒有回傳）；北極熊 1:55、福特 2:00 分段播放畫面和字幕對得上；手機寬度不超出。**其他段落的音畫對齊只用自動對時，沒有逐段聽過**；🎤 跟讀沒實測。
- **擴充到 64 部（2026-12-12 同一天，使用者陸續要求）**：目錄多兩區（`build_watch.py` 的 LEVELS 加了 `修理`、`做菜`，`level` 開頭寫這兩個字就會分到那一區）。現在 初階 20／中階 26／高階 5／🔧 修理 8／🍳 做菜 5。
  - 中階動物短片 v17～v36（使用者給 @wildlife288-second 頻道，要 20 部；多是 Animal Around Us 等直式 Shorts，每部量 `crop` 只露出畫面那段）。**不選獵物被咬死、血腥的片**（孩子看）。v36 海豹的 crop 一開始用猜的，測試時看到上方標題和下方字幕，改成 [0.25, 0.73]。
  - 🔧 修理 v37～v44：水槽、馬桶、補牆、筆電加記憶體、補腳踏車胎、換汽車輪胎、汽車接電、換機油。🍳 做菜 v45～v49：糙米飯、義大利麵、炒蛋、炒飯、Jamie Oliver 鬆餅。
  - 初階 v50～v64（使用者：「快餐店、PIZZA店、美式餐廳、STARBUCKS、BAR、校園生活、賣衣服、理頭髮、棒球、游泳、機場搭飛機、坐船、搭計程車…」）：v50 速食店、v51 電話訂披薩、v52 美式餐廳的蛋（自動字幕，從 1:19 開始）、v53 星巴克、v54 上高中第一天、v55 分組自然報告、v56 買衣服、v57 理髮店、v58 棒球場（Easy English With Emma，自動字幕，只用 3:31～8:02 三段對話；影片自己用 she 稱 Hannah）、v59 游泳池聊天（自動字幕）、v60 機場辦登機、v61 飛機上、v62 計畫坐船出遊（Learning English）、v63 計程車、v64 飯店入住。多數是 English Together 的人工字幕對話。**BAR 沒做**：找到的酒吧對話片內容全是點啤酒、調酒、威士忌，不適合孩子；棒球原本找的片其實不是講棒球、坐渡輪那部只有跟讀，都換掉了。
  - **抓 YouTube 字幕的方法（這次可用的）**：內建瀏覽器的面板要**顯示在畫面上**（隱藏時影片和廣告不會播，抓不到）；開 `youtube.com/watch?v=ID&hl=en`，執行存在 youtube.com localStorage `__gs` 的程式（`eval(localStorage.getItem('__gs'))`：攔截 `timedtext` 回應、等廣告〔有的廣告要手動按「略過」〕、按字幕鈕、優先選 lang=en 人工字幕，存到 localStorage `__caps`）。存到硬碟：在 youtube.com 頁面用表單 POST（`enctype=text/plain`、**target 不能是 _blank**，否則變成 GET）到暫時的本機接收程式，再轉成 `tools/watch_gen/caps/<ID>.json`。轉錄稿面板只看得到中文，不能用。程式和接收程式放在當次 scratchpad，不在 repo。
  - 測試（127.0.0.1，沒登入）：v17～v64 共 48 頁在 iframe 逐頁載入，沒有 JS 錯誤、題數對、用正確答案作答後「送出」可按（沒有按送出、沒有回傳）；作答暫存已清掉。v58 第 9 段從 5:35 開始、播到 5:38 自動停，畫面是球隊商店；v36 新 crop 截圖看過；目錄和三個初階頁手機寬度不超出。**其他段落的音畫對齊只用自動對時，沒有逐段聽過。**
- **Daily English Voices 12 部（2026-12-13，使用者：「把 @DailyEnglishVoices 裡面搭飛機、餐廳等做成單元」）**：v65 飛機上和鄰座聊天、v66 飛機上點餐、v67 餐廳帶位到結帳、v68 餐廳員工對話、v69 飯店櫃檯、v70 計程車／叫車、v71 捷運站、v72 客運站、v73 入境審查、v74 小吃攤美食街、v75 和同學聊天（大學）、v76 機場安檢（只用前段：皮帶、手錶、零錢、液體；後段藥品、打火機、證件問題沒用）。全部放初階（現在初階 32 部、全站 76 部）。這頻道的片 4～16 分鐘、都只有自動字幕、一問一答很短，每部只取前段 1.5～4 分鐘約 15～21 段（`about` 有寫用到幾分幾秒），英文由本站整理加標點。每部 10 字、5～6 片語、14 題。沒做的候選：咖啡店 KMOCOXmAMH8、醫院 PXZIX3WZG8g、問路 fcZ7hiHNE8E、購物 oEaOEr8-6EY、銀行 vbOLFcnIr-s、機場貴賓室 zL9xW5bu1VY、行李問題 IJ8t3-1Jzog（字幕都還沒抓）；不要做：搭訕 S39X3NPgupM、感情 F13eTRFkwS8。
  - `caps_align.py` 修正：選段時跳過的句子常有相同開頭字（Excuse me…），原本會把句首對到前面別段（v72 一段變成 98～137 秒）；現在只留時間連在一起（間隔 8 秒內）最多字的那一群。舊影片沒重跑。
  - 測試（127.0.0.1 沒登入）：12 頁載入、題數對、用正確答案作答後送出可按（沒按送出），作答暫存已清；v72 第 18 段從 132 秒播到 137 秒自動停；v67 手機寬度不超出。其他段落的音畫對齊只用自動對時，沒有逐段聽過。
- **Echo English Channel 16 部（2026-12-13，使用者：「@EchoEnglishChannel 幫我區分等級到看電影學英文」）**：這個頻道的片是「每句先不看字幕唸 2～4 次、再出中英字幕唸」，所以**一段＝一句（含重複）**，每部 10～14 段、10 字、5～6 片語、14 題。
  - 初階 v77 烹飪 A2 EP1、v78 烹飪 A2 EP2、v79 旅遊 EP1；中階 v80 烹飪 B1、v81 實用片語 EP3、v82 濟州島（前 14 句）、v83 富士山（前 12 句）；高階 v84 烹飪 B2、v85 職場（求職履歷）、v86／v87／v88 實用片語 EP2／4／5、v89 馬特洪峰、v90 復活節島、v91 羅浮宮、v92 大堡礁（文章類影片 27～36 分鐘，都只取前 10～14 句，約 5～6 分鐘，`about` 有寫）。全站初階 35／中階 30／高階 17。
  - 沒做：多益聽力測驗 3 部（題目部分沒字幕，最後才給原文）、實用片語 EP1（句子不自然、有錯）、100／200 句長片。
  - `caps_align.py` 新增 `blocks(影片ID, [(英文, 中文)…], end=結尾秒, n=3)`：依序找每句前 n 個字第一次出現的時間，一段到下一句開始為止（同一句重複唸的都算在同一段）。有兩句開頭一樣時改 `n=5`（v83、v89～v92 用 5）；最後一段的 end 要看字幕確認（v92 原本給錯變 0 秒）。烹飪 A2 EP2、旅遊 EP1、烹飪 B2 只有自動字幕，英文由本站整理。
  - 測試（127.0.0.1 沒登入）：16 頁載入、題數 14、用正確答案作答後送出可按（沒按送出），暫存已清；v83 第 6 段從 167 秒播到 194.3 秒自動停；手機寬度不超出。其他段落只用自動對時，沒有逐段聽過。首頁進度表已重跑（看影片學英文 92）。
- 測試（127.0.0.1，沒登入）：本站影片版測過分段跳轉、播完自動停、字幕切換、遮中文、詳解跳回影片、測驗 19/19（沒有回傳）；改成 YouTube 後再測過跳到第 8 段、播到 66.3 秒自動停、完整畫面切換、速度切換、手機寬度不超出。🎤 跟讀沒有實際錄音測試；iPhone／iPad 上 YouTube 第一次播放可能要先點一下影片畫面（頁面會提示），沒有在實機測過。

## 每日學習紀錄在網頁看（2026-12-06）
- 使用者：「各單元的進度除了 Excel，也要能在網頁查詢」（特別是每天的單字練習）。不另做單字專頁，改在首頁「📊 學習進度對照表」加「📅 每日紀錄」分頁（首頁 repo `progress/progress.js`，後端 plan repo `points/Code.gs` 新 action `history`）。**要家長貼新版 Code.gs → 部署新版本才有資料**。細節見首頁 repo CLAUDE.md。
- **答錯清單（同一天接著做）**：`Points.earn` 多一個可選欄位 `wrong`（字串，points.js 最多送 400 字；7 份 points.js＋textbook-review 都加了），Code.gs「測驗紀錄」分頁多第 7 欄「第一次答錯」，`history` 一起回傳，每日紀錄的明細用紅字顯示。目前會送的：`gquiz.js`（單字區＝答錯的字＋中文第一個意思，例如 `Chinese 中文｜English 英文`；文法、聽力、寫作造句＝題號＋正解），超過 300 字截斷加「…」；圖解單字 `topic.html`（答錯的字＋中文）。`gquiz.js?v=20261206a`（292 個檔一起改，含產生程式）。**還沒送答錯清單的**：每週測驗 `eqfix.js`、段考題庫、國家地理 fixkit、美式生活館、我的字卡小測驗、寫作短文——它們照樣有分數，只是沒有紅字。新做的測驗呼叫 `Points.earn` 時記得加 `wrong`。
- 測試：在 127.0.0.1 用假名字 ZZTEST、擋掉試算表連線、把 `Points.earn` 換成記錄函式，單字（u21）和文法（u01）測驗送出的 `wrong` 都正確；測完已清掉 ZZTEST 的 localStorage。真的後端（Apps Script）沒有測，要家長部署後實際做一份測驗確認。
- 還沒做：單字卡的「練習」（看卡、全部播放）沒有紀錄，只有測驗有。
- **段考題庫交卷也記一筆（2026-12-11，使用者：BRANDEN 交了地理第7回但沒訂正完，每日紀錄看不到）**：Code.gs 新 action `logquiz`（只寫「測驗紀錄」、不給點，要憑證）；points.js 新 `Points.log(o)`（欄位同 earn，沒有本人憑證就不送、不跳 PIN；6 份副本＋plan 主檔一致，textbook-review 那份本來就不同、沒改）；exam-bank `sync.js` 交卷（第一次，不是訂正）時呼叫，mode「交卷」／「錯題再考・交卷」，wrong＝「第 一-3、二-1 題」（大題－第幾題）；`sync.js?v=20261211a`（567 頁），sync.js 載入 `points.js?v=20261211a`。首頁每日紀錄：同一天同一份有「送出成績」那筆（mode 全卷等）就不顯示交卷那筆，沒有的話註明「還沒訂正完、沒按送出成績，點數還沒記」；單元進度照樣算做過（第一次%＝交卷分數）。**要家長貼新版 Code.gs → 部署新版本才生效**，舊後端回 unknown-action，前端不會出錯。本機用假名字 ZZTEST、擋掉所有連線測過交卷送出的內容，真的後端沒測。
- **錯題分析上線（2026-12-12）**：點數後端真正的 Apps Script 專案叫「**學習成長館計分點數存摺表**」（網址 AKfycbzo8…，另有 Line.gs），不要在別的專案貼 Code.gs（12-12 曾誤貼到段考試算表的新專案，已刪）。`EXAM_SHEET_ID` 放在該專案的指令碼屬性；Code.gs 第 1 行的 `@OnlyCurrentDoc` 已拿掉（會擋 openById）；對錯欄位要找「是否正確」，不能抓到「正確答案」。新權限要在編輯器執行一個會用到它的函式（例如 openById）才會跳授權。網頁實測：BRANDEN 10 份考卷、284 題次、錯 36%。
- **錯題分析（2026-12-11；12-12 擴充）**：首頁進度表第三個分頁「🔍 錯題分析」，BRANDEN 八上五科（社會康軒、國英數自翰林）、MELISSA 七上五科（翰林；她還沒有任何交卷紀錄）都做好了，數學只能準到「節」。分類資料在 exam-bank `analysis/`，後端 Code.gs `examrows` 讀段考成績試算表（要家長填 `EXAM_SHEET_ID` 再部署）。細節見 exam-bank 的 CLAUDE.md「錯題分析」一節。

## 我的字卡（2026-11-17 使用者要求，手機雲端版）

- 登入者可以把單字／句子存成字卡、自己分類；字卡存在點數存摺同一份 Google 試算表的「字卡」「字卡分類」分頁（每人一份，手機、平板、電腦同步）。後端是 english-quiz-plan `points/Code.gs` 的 `cardlist／cardsave／carddel／cardmove／cardstatus／deckadd／deckrename／deckdel`（用存摺的登入憑證；同一人同一個英文只存一張；答錯再加入時「錯次」+1）。**要重新部署 Apps Script 才能用**，沒部署前按 ☆ 會提示「後端還沒更新」。
- 全站共用前端 `/cards/cards.js`（首頁 repo）：`Cards.btn(card)` 產生「☆」按鈕（點了選分類／新分類存起來，已存的變 ★，可改分類或移除）；`Cards.addWrong([card…])` 把測驗答錯的字自動放進「錯題」。card 欄位：en、zh、pos、ex、exzh、img、audio（網站根目錄開頭的絕對路徑）、src（來源名稱）、url。需要 `points.js`（它開放了 `Points.call／Points.auth／Points.who` 給字卡用，7 份副本一致）。
- 「我的字卡」頁 `/cards/`（首頁 repo；首頁右上角「📇 我的字卡」、App 入口頁都有連結）：分類（新增、改名、刪除→卡片移到未分類）、字卡列表（多選後移動、刪除、標會了／還不會）、🔄 翻卡複習（可只看還不會的）、✏️ 小測驗（看中文選英文＋拼字，照段考題庫規則用 `/cards/fixkit.js`：送出、對答案、訂正、補送 1 點、暫存；答錯的字再加進錯題；點數 label `Cards｜分類名`）、🖨️ 印出（左正面右背面，對摺剪下）。
- 各站接法：圖解單字 `topic.html`（單字卡 ☆、三種測驗答錯自動加入）；英文測驗系統 `vocab/vocab.js`（國中2000字單字卡頁 ☆，會自動載入 points.js）、`grammar2/gquiz.js`（單字區測驗答錯自動加入）、`eqfix.js`（每週測驗的單字題 ☆、答錯自動加入）；國家地理閱讀 `points-glue.js`（Vocabulary 卡 ☆、克漏字答錯自動加入）；美式生活館 `engine.js`、`units.html`（場景單字、你要說的、你會聽到的句子 ☆）。段考題庫沒有接（題型不是單字卡）。
- 這個 repo：`vocab.js?v=20261117a`、`gquiz.js?v=20261117a`、`eqfix.js?v=20261117a`（各頁 v 已一起改，`build_vocab.py` 模板也改了）。

## 全站字典（2026-11-18 使用者要求，手機雲端版）

- 各單元的英文（文章、文法講解、對話、投影片、單字卡、測驗解答）都能查字典：電腦**點兩下**英文字、手機平板**長按**（選取 1～3 個英文字會出現「🔍 查字典」按鈕）→ 小框顯示中文意思、程度（國中／高中）、原形（went→go、bears→bear）、🔊 發音（瀏覽器語音，沒有語音的裝置不會出錯）、☆ 存字卡、劍橋／Yahoo 外部字典、📖 字典頁、✏️ 自己加字卡（外部字典查到的意思可以貼上、改好再存成字卡）。
- **測驗還沒送出成績時不能查**（跳出「🔒 測驗還沒送出成績，先不能查字典喔！」）；送出後看解答、訂正中可以查（一題一題的英文測驗系統、美式生活館是「這一題還沒送出」不能查）。判斷寫在 `/dict/dict.js` 的 `blocked()`：段考題庫 `#examSubmitBtn`＋body `exam-locked`／`.q.fixing`、文法與單字測驗 `[data-act="submit"]`、每週測驗 `#nextBtn` 的 `data-fk-stage="pick"`、圖解單字 `#go`「送出成績」、fixkit 的 `kit.status==='open'`＋`kit.box`、美式生活館 `.qtop` 那一題的 `button.next` 還沒啟用。**新做的測驗**：照這些既有寫法就會自動擋；不一樣的寫法用 `(window.DictGuard = window.DictGuard || []).push(el => 要擋就回 true)`。不想被查的區塊加 `data-dict-off`。**只擋測驗區**（2026-12-12）：頁面有 `[data-dict-quiz-only]` 時，gquiz 和圖解單字的規則只擋那個元素裡面（看影片學英文 `section[data-dict-quiz-only]`、圖解單字 `#view`），沒有這個屬性的頁面照舊擋整頁；這兩種頁面直接載 `/dict/dict.js?v=20261212a`。
- 字典資料 `/dict/data/a.json～z.json`（首頁 repo，約 3.6 萬個常用字＋2.8 萬個變化形，共 2.7 MB，查哪個字母才下載那一份）、`zh.json`（中文查英文用）；由首頁 repo `tools/dict/build_dict.py` 從 ECDICT（MIT 授權，`dict/data/LICENSE-ECDICT.txt`）產生，中文用 OpenCC s2twp 轉台灣繁體。
- 字典頁 `/dict/`（首頁右上角「🔍 查字典」、App 入口、我的字卡頁上方都有連結）：輸入英文（列出開頭相同的字）或中文（列出意思裡有這個詞的字）查；「🕘 查詢紀錄」（`/dict/#hist`）看自己查過哪些字、查了幾次，可排序、存字卡、刪除。
- 查詢紀錄：先存這台裝置（localStorage `dictHist:<登入者>`），有登入憑證時批次送到存摺試算表「查詢紀錄」分頁（Code.gs `dictlog／dictlist／dictdel`，`dictQ:<登入者>` 是還沒送出的佇列）。**要重新部署 Apps Script 才會同步到雲端**，沒部署前只記在各裝置。
- 載入方式：`points.js` 會自動載入 `/dict/dict.js?v=20261118a`（7 份副本一致；也開放了 `Points.tokenOf`）；沒載入 points.js 的頁面（文法講解、各種投影片、目錄頁）直接在 `</body>` 前加 `<script src="/dict/dict.js?v=20261118a" defer></script>`。查字典不會跳出登入關卡，按 ☆ 存字卡時才載入 points.js／cards.js。改 dict.js 要把 v 一起改。
- 這個 repo：96 個沒有 points.js 的頁面（文法講解 `grammar2/uNN.html`、投影片、單字投影片、目錄）加了 dict.js 的 script；投影片共用的 `tools/course2_gen/slides_tail.html` 也加了（文法、單字投影片產生器都用它），重新產生不會掉。

## WORD UP（已購買的網頁版）整合（2026-11-18 手機雲端版）

- 使用者在 WORD UP 網頁版（app.wordup.com.tw）有兩本書：《全民英檢初級單字一本通》（背單字）、《準！GEPT 新制全民英檢初級初試 10 回》（聽力＋閱讀模擬試題，2026-11-18 進度 12%）。使用者說的「全民英檢」就是第二本，也在 WORD UP 裡。
- WORD UP 沒有匯出、沒有 API，題目、中文、例句、音檔有版權，不搬進學習館；做法是放入口連結，加上家長在**電腦**的內建瀏覽器登入後讀取進度（雲端版不能登入使用者的帳號）。
- 已做：首頁卡片「WORD UP｜全民英檢單字＋模擬試題」、App 入口一張（都連到 app.wordup.com.tw，另開分頁，`sw.js` CACHE `bm-app-v5`）；字典小框顯示「🃏 WORD UP 單元名稱＋熟悉度」（讀 `/english-quiz/vocab/wordup/status.json`；學生看自己的，PARENT／TEST 看兩人的；本站測驗答對的字加註「本站測驗已答對」），程式在 `dict/dict.js` 的 `wordupHtml()`，dict.js 內部版本 `V = '20261118b'`。
- **2026-11-18（電腦版）讀了 BRANDEN 的 WORD UP**（帳號 brandenlin，家長在內建瀏覽器登入）：
  - 單字熟悉度：53 個單元全部重讀，每個單元都和側欄統計核對過，寫進 `status.json`（`build_wordup_status.py BRANDEN=讀取檔`）→ 重跑 `build_wordup_index.py`。已背 51 單元、記錄 1989 字（F-III、W+Y+Z-II 還沒背）。MELISSA 也在同一天重讀了（見下面）。
  - 讀取的 JS 做法：deck 頁是 SPA，按「下一單元」不會清掉 `window` 變數；每張字卡是 `article`，單字在 `span.type-title`，色條 class 判斷熟悉度，星號看 aria-label「取消 … 的星號」，讀到的行存在 `sessionStorage` 防掉。
  - **GEPT 10 回成績**：使用者選定做法＝新增 `vocab/wordup/gept.json`（每回聽力 4 部分、閱讀 3 部分的 [答對, 已做, 總題數]、`date`、`read` 讀取日期），WORD UP 對照表頁（`vocab/wordup/index.html`）上方加「📝 GEPT 初級模擬試題成績」表（登入後顯示；學生看自己的，PARENT／TEST 看兩人；第 1～10 回，答對率 ≥80% 綠、≥60% 橘、其餘紅）。表格由頁面 JS 讀 gept.json 畫，**之後只要更新 gept.json**，不用重跑產生程式。
  - 讀法：教材頁 `materials/1230`，各單元下方「正確率 x/y」＝有錯題；**全對的單元不顯示正確率**（側欄實心藍＝完成、橘框＝有錯題、空白＝未完成）；用頁面上方「做對的題目 N / 600」核對總數。WORD UP 沒顯示作答日期，所以 `date` 是 null（表上寫「—」）。
  - BRANDEN 2026-11-18：第 1 回聽力 22/30（看圖 4/5、問答 4/10、對話 9/10、短文 5/5）、閱讀 30/30；第 2 回只做了聽力 1–5（0/5）；第 3～10 回還沒做。分數換算表是書的內容，沒有抄進來，只記答對題數。
  - **MELISSA（同一天）**：單字 53 單元重讀並核對，已背 23 單元 A-I～H-II（F-III 還沒背）、記錄 864 字。GEPT 第 1 回聽力 22/30（看圖 3/5、問答 8/10、對話 8/10、短文 3/5）、閱讀 19/30（詞彙 6/10、段落填空 5/8、閱讀理解 8/12）；第 2 回聽力 21/30（2/5、8/10、7/10、4/5）、閱讀只做了詞彙 1–5（5/5）；合計 67 題＝WORD UP「做對的題目 67 / 600」。只讀已背單元時，可以用 status.json 的字表補上還沒背的單元（`U` 行），再跑 `build_wordup_status.py`（單元順序要照 status.json）。
  - `build_wordup_index.py` 模板補上了 `/dict/dict.js` 的 script（11-18 手動加在 index.html 的，重跑才不會掉）。
  - 已知問題（沒動）：對照表頁在手機寬度會比螢幕寬約 50px，是原本 A–Z 單字表造成的。
- 待辦（等使用者選）：① WORD UP 剩下 51 個複習單元（自編內容）② ~~GEPT 成績整理進學習館~~（11-18 已做，之後定期更新 gept.json）③ 自己出題的全民英檢初級形式練習（聽力、閱讀，照段考題庫規則）④ 熟悉度、GEPT 成績定期更新（電腦；兩人都是 2026-11-18 的資料）。

## 連續學習紅利＋稱讚畫面（2026-10-18）

- 送出測驗後跳出稱讚卡（得幾點、連續第幾天、還差幾點到 100 點）；每跨過 100 點跳出大的恭喜兌換畫面。
- 連續學習紅利：第 2 天 +2、第 3、4 天 +3、第 5 天起每天 +4（2026-10-18 使用者改），中斷就重算；不算在每天 50 點上限內；存摺分頁記成類型「紅利」。
- **答對率計分（2026-10-18）**：答對 1 題得幾點看答對率（第三版，2026-10-18 使用者定）：低於 30% 0.25、30～50% 0.5、50～60% 0.8、60～70% 1、70～90% 1.2、90% 以上 1.5、全對 2，四捨五入成整數（80～90% 使用者沒另外寫，同 7～8 成）；後端 `Code.gs` 的 `CONFIG.RATE_TIERS`，要重新部署 Apps Script 才生效。
- **段考訂正完成補送 1 點（2026-10-18）**：段考題庫錯題全部訂正完成後 `Points.earn({kind:'fix-bonus'})`，後端 `fixBonus_()` 記一筆類型「訂正獎勵」+`CONFIG.FIX_BONUS`（1）點，同一份考卷每天一次、不算每天上限與連續天數；要重新部署 Apps Script 才生效（舊版後端會當成一般賺點、全對每題 2 點＝給 2 點）。
- 程式在 `points.js`（7 份副本內容一致，主檔在 english-quiz-plan `points/points.js`）與後端 `Code.gs`（`CONFIG.STREAK_BONUS`）。
- **要先更新 Apps Script 後端（貼新版 Code.gs → 部署新版本）紅利才會開始算**，步驟在 english-quiz-plan `points/README-點數存摺.md` 最後一節。

## 單字卡「全部播放」加暫停／停止（2026-11-22 使用者回報）
- 問題：按「▶ 全部播放」後停不下來、畫面一直往下捲。
- `vocab/vocab.js`：播放中畫面下方中間出現控制列（第幾個字／共幾個、⏸ 暫停 ↔ ▶ 繼續、⏹ 停止）；「全部播放」按鈕播放中變「⏹ 停止播放」，再按一次就停；Esc、離開頁面、點單字的 🔊 也會停。暫停後繼續會從暫停的那個字重唸。用 `gen` 計數避免停止後舊的播放回呼又接下一個字。
- 國中2000字、拉拉、WORD UP 共 62 頁 `vocab.js?v=20261122a`（`build_vocab.py` 模板也改了）。

## WORD UP 複習區獨立、主題 2000 字 PART 2（2026-11-22 公司電腦）
- **WORD UP 單字複習搬出單字區目錄**（使用者要求「放到上一層 Vocabulary Hub，成為獨立，不要跟國中2000字放一起」）：新目錄頁 `vocab/wordup/units.html`（對照表＋到 WORD UP 網站＋各複習單元卡片）；首頁 repo `/vocab/` 多一張卡「03 WORD UP 單字複習」；`vocab/index.html` 拿掉 WORD UP 那一區。WORD UP 各頁（uNN、slides、quiz、對照表）的返回連結改成 `units.html`「← WORD UP 目錄」；`build_vocab.py` 產生 book `wordup` 時自動換（`back()`），`build_wordup_index.py` 模板也改了。**之後新做 WORD UP 複習單元，卡片加在 `units.html`。**
- **主題 2000 字 PART 2**：翰林《單字2000活用練習》其實分兩部分——PART 1「1～1200 字彙」（印刷頁約 4–141，網站原本的 40 單元就是這部分）、PART 2「1201～2000 字彙」（印刷頁 144 起，同樣照 Unit 1–40 主題）。PART 2 原本完全沒做。課本 PDF 在公司電腦 `I:\興雅\英文\115二上翰林\115[翰林]國中英語單字2000活用練習_課本_學用.pdf`（掃描圖檔，PDF 頁序＝印刷頁碼－1）。
  - 新 book `w2000p2`（`BOOKS['w2000p2'] = '主題 2000 字 PART 2'`），資料檔 `tools/vocab_gen/w2000p2_uNN.py`，頁面在 `vocab/w2000p2/`，測驗 label `Vocab W2000P2 UN`。單字區目錄 `vocab/index.html` 新增「主題 2000 字 PART 2」一區（PART 1 標題改成「PART 1：1～1200 字」）。
  - 已做 Unit 1 People（16 字：adult…youth，測驗 23 題）、Unit 2 Personal characteristics（41 字：chubby…talkative，測驗 27 題；書上 over-weight／under-weight 用 overweight／underweight）。沒登入時用正確答案作答都全對。照片 51 張（Pexels，`vocab/w2000p2/img/uNN/`，PHOTO-CREDITS.md）；deaf、dishonest、humble、impolite、patient、selfish 用 emoji。音檔已錄、已放大、已合併成 all.mp3（`sprite_audio.py` 的 `--all` 清單加了 `vocab/w2000p2`）。
  - 產生方式（不動 `UNITS`）：`python -c` 匯入 `build_vocab` 和 `w2000p2_uNN` 後 `B.build(m)`，把回傳的 jobs 存成 json → `tts_mp3.py` → `boost_audio.py vocab/w2000p2/audio/uNN` → `sprite_audio.py vocab/w2000p2 uNN --delete` → `build_wordup_index.py`（對照表也會對到 PART 2）。選照片：內建瀏覽器在 pexels.com 用 fetch 搜尋頁抓候選 id → 下載縮圖拼成對照圖逐張看 → 下載選定的裁 4:3、640×480（腳本在 scratchpad，不在 repo）。
  - **PART 2 全部完成（2026-11-22，使用者看過 Unit 1、2 後說「照這樣繼續做」）**：39 頁、838 字（課本 PART 2 沒有 Unit 7、21、27、29、33；Unit 34 其他名詞 163 字拆成 34-1～34-4〔u34a～u34d〕、Unit 35～38 動詞 133 字照順序分四頁、Unit 39 形容詞 68 字拆成 39-1／39-2〔u39a、u39b〕）。每頁測驗沒登入時用正確答案作答都全對。照片約 520 張（抽象字、動詞、形容詞、副詞多用 emoji）。和 PART 1 或其他單元重複的字（sheet、shrimp、judge、complete、guide、memory 等）照課本保留，意思不同。
  - 工具（都在 tools/vocab_gen/）：`p2kit.py`（`W()` 建字、`auto_quiz()` 自動出「看中文選英文／看英文選中文／拼字」＋手寫的例句填空 `F()`；干擾選項排除同義字）、`build_p2.py u03 u34a …`（產生頁面→錄音→放大→合併 all.mp3→重跑對照表→重寫目錄卡片）、`p2_index.py`（`vocab/index.html` 的 P2-START～P2-END 區塊自動產生，不要手改）、`p2_check.py`（檢查資料檔）。拆頁：資料檔 UNIT 加 `'tag': 'u34a', 'part': 1`；`build_vocab.py`、`sprite_audio.py`、`build_wordup_index.py` 都支援 `uNN[a-z]`。
  - 課本字表讀法：公司電腦 I: 槽 PDF 是掃描圖，用 PyMuPDF 轉圖、左右欄切開逐頁看（Windows OCR 只有中文，英文抓不準，只當參考）。

- 2026-11-22 投影片上一頁鍵修正：第一期「第N週投影片」的上一頁鈕被投影片圖片蓋住（沒有 z-index）、看不到也按不到；其他投影片的箭頭是深灰半透明、在深色投影片上幾乎看不見。所有投影片頁（第一期、course2、grammar2、vocab、english-quiz-plan 的 course2 與 slidekit.py、tools/course2_gen/slides_head.html）在 </head> 前加一段 <style>/* arrow-visible 2026-11-22 */：箭頭改米白底深綠字、z-index:6、停用時 opacity .3。新做投影片沿用 slidekit／slides_head 就會帶到。

- **WORD UP u03～u05（2026-11-24 公司電腦，含錄音）**：A-III（38 字）、B-I（34 字）、B-II（34 字），資料檔 `tools/vocab_gen/wordup_u03.py`～`u05.py`（中文、例句、題目自編；照片沒找，全部用 emoji）。新增一行指令 `tools/vocab_gen/build_wordup.py u03 u04 u05`（產生頁面→錄音→放大→合併 all.mp3→重跑對照表；要先設 `KOKORO_DIR`，**公司電腦模型在 `C:\Users\jenlin2002\kokoro-models`，可以錄音**）。`units.html` 已加三張卡片。同一天接著做 u06～u08（B-III 33 字、B-IV 33 字、C-I 38 字），字表都和 status.json 逐字比對過。再做 u09～u11（C-II、C-III、C-IV，各 38 字）。再做 u12～u14（C-V、D-I、D-II，各 38 字）。英文測驗系統總目錄 index.html 拿掉「國中2000字．分科練習」卡片（單字已在 Vocabulary Hub）。再做 u15～u17（D-III 37 字、E-I 42 字、E-II 42 字）。再做 u18～u20（F-I 39 字、F-II 38 字、F-III 38 字）。同一天（使用者：做到第 53 單元）再做 u21～u53，**WORD UP 53 個單元全部完成（2071 字，含錄音）**。`build_wordup.py` 加了兩個自動步驟：字表和 status.json 不一樣就停（順序也要一樣）、units.html 沒有卡片的單元自動加卡片（說明＝字數＋重點整理前 4 項）。u21 起每單元 focus 只有一張「重點整理」表。全部用 emoji，沒有照片。LINE 日報的 WORD UP 任務（存摺項目含 WORDUP）做本站任一 WORD UP 單元測驗就會打勾。
- **WORD UP 照片（2026-11-24 晚上公司電腦，使用者：53 單元的 emoji 換成照片）**：2071 字中 **1490 字有照片**（約 72%）。做法：① 同一個字在主題 2000 字／第二期／LaLa Word 已有照片就直接複製（1262 張，比對過原單元中文和 WORD UP 中文，may「五月」、miss「小姐」意思不同已拿掉）；② 其他具體的字到 Pexels 搜尋，每字 6 張候選拼成對照表逐張看過再挑（193 張，裁 4:3 640×480）；③ 功能詞、抽象字、負面字（槍、炸彈、殺、監獄、stupid…）和找不到合適照片的（swimsuit、tummy、toilet、stick）保留 emoji。出處都在各單元 `img/uNN/PHOTO-CREDITS.md`。重新產生頁面時**不重錄音**：只跑 `build_vocab.build(m)` 再跑 `sprite_audio.process(...)` 把音檔接回原本的 all.mp3（all.mp3 沒有變）。53 單元單字卡＋投影片 2978 個圖片連結、106 頁音檔都檢查過。全站檔案數約 16,600（上限 20,000）。

## 全站測驗改成「確認交卷 → 訂正 → 送出成績」（2026-12-16，使用者：「剩下的也改」）

- 繼 gquiz.js（單字、文法、聽力、寫作造句、看影片）之後，其他測驗程式也改成和單字配對一樣：**交卷只對答案（不記點、不送試算表）→ 訂正到全對（每次訂正不另送試算表）→ 按「📤 送出成績」才 `Points.earn` 第一次的分數、寫試算表第一次的作答，有訂正再補送 1 點**（fix-bonus＋試算表「【全部訂正完成】補送 1 點」，延後 2.5 秒送）。交卷後到送出成績前不能離開這一頁（TEST／PARENT 的「🚪 立即離開」照舊）。第一次就全對也要按「送出成績」。
- 各程式：國家地理閱讀＋我的字卡小測驗 `fixkit.js`（兩份一樣，kit.status 多 `ready`／`sent`，按鈕「✅ 確認交卷」，訂正列出現「📤 送出成績」）；美式生活館 `lifefix.js`（一題一題做完的成績畫面出現「📤 送出成績」，`f.ready`／`f.sent`／`f.send()`）；圖解單字 `topic.html`（`z.status` 多 `ready`／`done`，`#go` 依序是「✅ 確認交卷」「送出訂正」「📤 送出成績」）；每週測驗 `eqfix.js`（第一、二、三期，頁面的 `syncResult` 第一輪先存起來，成績頁「📤 送出成績」才呼叫）；贏家重新練習 `school/winner/exam.js`（phase 多 `ready`）。段考題庫 `sync.js` 原本就是這樣，沒改。
- 字典：圖解單字的「測驗還沒交卷不能查」規則改成看 `#go` 文字是「✅ 確認交卷／送出訂正／送出成績（舊頁面）」（首頁 repo `dict/dict.js`；topic.html 載 `dict.js?v=20261216a`）。
- 版本：`fixkit.js?v=20261216a`（國家地理 `points-glue.js?v=20261216a`，72 頁；首頁 `cards/index.html`）、`lifefix.js?v=20261216a`（47 頁）、`eqfix.js?v=20261216a`（54 頁）、`exam.js`／`exam.css?v=20261216a`（贏家 4 頁＋`tools/winner/build_exam.py`）。
- 測試（127.0.0.1、假名字 ZZTEST、`Points.earn` 換成記錄函式、擋掉試算表）：國家地理第 1 週閱讀理解、美式生活館速食點餐聽力測驗（全對、答錯 3 題兩種）、圖解單字 home-4 拼字、第二期 W3 和第一期第 1 週文法測驗、贏家自然週考 10：交卷時都沒有記點、沒送試算表；訂正到全對才出現送出成績；送出後點數＝第一次分數＋補 1 點、試算表兩筆；送出前離開會跳確認、送出後不會。我的字卡小測驗用同一支 fixkit，沒有另外跑。真的後端沒測。
- 這個 repo：`eqfix.js`（第一、二、三期每週測驗）。
