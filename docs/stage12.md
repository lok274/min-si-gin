# Stage 12　面試資料與來源核對

## 本版更新

2026 年 12 月 26 日，原有 421 筆面試待核實選項中，13 個 THEi 課程的一年級入學條件列明可能要求面試，現列「或有面試或測試」。尚有 408 筆待核實，其中 120 筆屬 2027/28 學年。已確認的 13 筆仍納入追蹤。

- 2027/28 的 133 個原待核項目包括 VTC 高級文憑 107 項、THEi 15 項、伍倫貢 4 項及都大 7 項。
- [THEi 本地一年級課程](https://thei.edu.hk/admission/general-entrance-requirements-year-1-entry/)的 13 個更新編號為 ST125104、ST125111K、DS125115、DS125109、DS125113K、DS125116、ST125204、ST125205、ST125207J、MH125104、MH125108、MH125109K 和 MH125110K。各項附院系課程頁。高年級的面試語言不沿用於一年級。ST125206、DS125108 未查到同等課程證據。
- [VTC 申請指引](https://www.vtc.edu.hk/admission/tc/admission-s6/application-procedures-s6-round-1-261105-270228/)列有如適用的五月面試安排。逐頁檢視時排除了獎學金、專業考試、課堂活動及銜接學士的面試。107 個課程保留待核實，附專屬課程頁和申請指引。
- [伍倫貢申請程序](https://www.uowchk.edu.hk/s-21476/s-21868/s-21538/)用於核對申請文件和通知渠道。都大資助名單未能證實面試安排，[LiPACE 日程](https://www.hkmu.edu.hk/lipace/tc/important-dates-for-application-diploma-sub-degree-programmes/)須核對適用年份。
- 聯招 [JS1102](https://www.jupas.edu.hk/tc/programme/cityuhk/JS1102/)、[JS2940](https://www.jupas.edu.hk/tc/programme/hkbu/JS2940/) 及 [JS2950](https://www.jupas.edu.hk/tc/programme/hkbu/JS2950/) 與[城大](https://www.cityu.edu.hk/admo/interview-arrangements-local-jupas-applicants)或[浸大](https://admissions.hkbu.edu.hk/admissions/hkdse.html)的說明仍有差異，沒有據此產生指定日子或免面試標記。
- 展開「甄選、準備及核對紀錄」可查看申請人須再核對的事項。已補充[中大醫科](https://www.med.cuhk.edu.hk/study/prospective-students/undergraduate-study/programme-and-admission/mbchb-and-gps/admissions/interview)及[理大護理](https://www.polyu.edu.hk/study/ug/admissions/jupas/jupas-interview-arrangement?page=3)的甄選內容。相隔兩星期、日期已過或學年已過，會顯示核對提示。

## 維護指令

使用 Node.js 24，在專案目錄執行。頁面內容核對日及自動擷取日分開處理。

```sh
node scripts/check-interview-sources.mjs --offline --output inventory.json
node scripts/check-interview-sources.mjs --output first.json
node scripts/check-interview-sources.mjs --baseline first.json --output next.json
node --test test/interview-monitor.test.js test/interview-review.test.js
```

`--limit 10` 只檢查最先列出的 10 個網址。`--offline` 只列出目標。兩種模式均保留基線，略過的來源標為 skipped。如需使用系統網絡代理，可在 node 後加上 `--use-env-proxy`。

預設追蹤原 421 個選項及 3 個有差異的課程。共用網址只讀取一次，每個主機依次擷取，最多 4 個主機同時進行。一般每次最多 16 秒及 8 MiB。HKCC 2027/28 招生指南約 18.5 MB，只對這份 PDF 放寬至 720 秒及 24 MiB。跨域、降級至 HTTP、無法正常顯示及超出上限的頁面留待覆查。本輪共檢查 262 個網址，連同重試成功的 HKCC 招生指南，258 個取得內容指紋。另有 4 個仍需重查，包括城大動態頁、LiPACE 日程及能仁兩個網址。

狀態 initial、unchanged、changed、failed、skipped 分別代表新基線、未變、已變、失敗和略過。課程可能同時有來源變更和讀取失敗，請查閱 changed 及 failed 網址陣列。讀取失敗保留上次成功日期及內容指紋。文字頁只保留摘要指紋和關鍵詞標記，PDF 按完整檔案計算。網站導覽及廣告變動也可能引致提示。來源未變不能證實「無面試」，偵測到變更也不能直接判斷當屆安排。

## 每兩星期更新

`data/interview-baseline.json` 是 2026 年 12 月 26 日的首輪結果。下載的完整版本另附 `Interview-Monitor.csv`，每列一個課程選項，共 424 列。未釐清的 408 個選項分別有 120 個屬 2027/28、167 個屬 2026/27、121 個未標學年。查詢新一屆安排時請先篩選名錄學年。

- **排程執行**　執行 `npm run update:interviews`。以香港日期計算，自上次完成起滿 14 天才讀取官網。首輪後在 2027 年 1 月 9 日到期。可由外部排程定期執行這個命令，跨次保存輸出目錄。`npm run update:interviews -- --force` 可立即檢查，完成日成為新的起算日。`--dir` 可改用指定資料夾。
- **自選本機模式**　Windows 安裝 Node.js 24 後按兩下 `Watch-Interviews-Windows.cmd`，其他平台執行 `npm run watch:interviews`。維持視窗開啟，用 Ctrl+C 停止。程式每日在本機檢查是否到期，只有到期才連線。關機期間不執行，重開指令會補做過期檢查。已有雲端排程便無需同時在本機執行。
- **結果**　檢查完成後在 `interview-updates/` 產生 `report.md`、`courses.csv`、`latest.json` 及 `history/年-月-日.json`。跨機續跑須保留 `latest.json`，其中包含各來源最後成功的內容指紋。全數失敗不取代舊資料，本機常駐模式六小時後重試。只得部分網址失敗時保留其上次成功指紋，下輪再試。
- **中斷處理**　`.running` 防止兩個程序同時改動檔案。正常停止會自動清理。如電源中斷後收到 EEXIST，先確認該目錄沒有其他執行中的工作，確認為殘留鎖才移除該檔。
- **隔離資料**　檢查程式只讀取程式內的院校來源。學生瀏覽頁面時不會觸發掃描，程式亦無需存取學生的裝置紀錄。資料夾不會打包至網頁。

## 更新可顯示的課程資料

1. 按 `courses.csv` 的院校、編號、課程、學年和申請途徑比對通告。查看來源原文，分清面試、筆試、獎學金及高年級安排。讀取失敗、僅憑關鍵字、找不到課程或缺少學年時，保留現值並跟進。先核實新學年再建立新課程對應。
2. 把已確認的變更合併到 `data/interview-updates.json`。以檔案內現有 13 個例子為格式參考，每組院校、編號、課程名、學年及途徑只留一筆。`source` 必須是該項已登記來源。`checkedOn` 是核實日期。`note` 交代適用條件，`revision` 說明改動，`kind` 與 `tags` 分別記錄甄選方式及評核形式。只有院校明言豁免才可用 `none`，必須附 `explicitExemption: true` 且沒有評核及日期。
3. `dates` 保留所有仍適用的確實日期，每項有 `date`、`label`，多日可加 `end`。年月日採 ISO 形式。只公布月份請寫在說明內，切勿假設為月初。來源網址如有變動，先核實院校及內容，再調整程式內的來源清單。
4. 比對上一版清單和各分類數量，核對新增日程後更新相應回歸測試的固定期望，執行 `npm run check` 及 `python scripts/check-browser.py`。報告更新與正式網站發布分開，單純下載網頁不會改寫學生看到的安排。
