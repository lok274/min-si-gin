# 面試見｜香港升學面試模擬器

2026 年 12 月 26 日修正版，以交接版本 `fb87ba3` 為基礎。保留廣東話介面、個人練習及原有 3D 場景。所有題目、答題方向、示例及模擬邀請只供練習，實際要求以該學年院校通知為準。

## 直接試用

使用附有 `dist` 的完整修正版。先完整解壓縮，安裝 Node.js 24 後，在 Windows 按兩下 `Preview-Windows.cmd`。程式會嘗試開啟預設瀏覽器。亦可以在專案目錄執行以下指令，開啟終端顯示的本機網址。按 Ctrl+C 關閉預覽。

```sh
node scripts/preview-local.mjs
```

本機預覽只監聽 127.0.0.1，通常使用 4173 埠。請用顯示的網址開啟，直接開啟 HTML 會妨礙瀏覽器載入模組和課程資料。共用電腦可在首頁勾選共用模式，本分頁會暫停讀寫最近課程及抽題編號，重載後重設。清除此裝置的紀錄可一併移除本應用以往的抽題編號。文字、錄音及自評只供本局使用。咪高峰需要瀏覽器授權，讀題需要相符的本機語音。

## 開發及回歸測試

建議 Node.js 24，版本以 package-lock.json 為準。完整檢查包括單元測試、所有學年選項的面試模擬和相對路徑建置。

```sh
npm ci
npm run check
npm run dev
```

前端用 Vite 及 Three.js。發佈內容為 `dist/` 的完整內容，包括 `.nojekyll`、HTML、程式、資料、模型及後備圖。在主機更新時應整組替換，避免新舊檔案混用。本次沒有發佈操作。

可另裝 Python 3、Playwright 和 Chromium 做端對端檢查。模擬錄音使用 Chromium 測試裝置，無需對真實咪高峰錄音。可用 CHROMIUM_PATH 指定本機 Chromium。

```sh
python -m pip install playwright
python -m playwright install chromium
python scripts/browser-tests.py
```

## 名錄更新

- `data/programmes.json` 保存交接稿原始 1,008 筆記錄。`data/sources.json` 說明各資料集的來源及涵蓋範圍。`data/sssdp-2026.json` 和 `data/sssdp-2027.json` 各自保存教育局當年副學位附件的院校與課程名。
- `src/programmes.js` 組合學年、資助來源及確認過的更名和轉辦關係。身分以開辦機構及學銜比對。只顯示各項最新一筆時，不重複計算同一資助項目。年度篩選只包含有該年度資料的記錄。未列明學年保留為待核實，沒有從資助名單推斷入學資格。
- `src/course-library.js` 整合練習、名稱及收生資料。`src/catalogue-subjects.js` 決定學科，`src/study-fields.js` 負責對應練習，`src/catalogue-funding.js` 處理資助。更新原始資料或年度附件後，核對別名、學年選單、原始資料來源及測試基準。新年度須同步調整 `programmes.js` 的年度關係和學士資助網址。
- 執行 `npm run catalogue:export -- catalogue.json` 可將網站實際使用的全部資料寫入新檔，已存在的檔案不會覆蓋。Excel 為本版匯出副本。此流程從隨附的快照重建，沒有重抓所有院校的上游資料。
- `src/interview-session.js` 處理題序、追問及答案。`src/report-feedback.js` 只依實際回答給溫習提示。`src/microphone.js`、`src/history.js` 和 `src/scene-view.js` 分別處理錄音、本機紀錄和場景。`src/main.js` 連接介面。
- `scripts/check-practice.mjs` 用真實題庫與報告函式測試固定及混合抽題，合成 Blob 只檢查錄音資料流程。`scripts/browser-tests.py` 另以三種尺寸走完整局，處理實際瀏覽器媒體、選課、報到、回聽及私隱設定。

## 主要年度來源

- [教育局 2026/27 副學位附件](https://gia.info.gov.hk/general/202511/20/P2025112000183_520980_1_1763609982236.pdf)
- [教育局 2027/28 副學位附件](https://gia.info.gov.hk/general/202611/19/P2026111900216_557666_1_1795062020867.pdf)
- [教育局 2027/28 學士課程公告](https://www.info.gov.hk/gia/general/202609/21/P2026092100222p.htm)
