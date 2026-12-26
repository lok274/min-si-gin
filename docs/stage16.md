# Stage 16　職業探索

## 試用

1. 在「升學規劃」選「職業探索」。試輸入「護士」或 RN，分辨普通科、精神科、註冊及登記職系。切換下方的相關課程，對照收生學年及程度。
2. 勾選「只顯示有薪酬例子的職業」。輸入「社工」，分別選學士和高級文憑，查看不同職系的待遇及資格提示。
3. 按「清除篩選」後輸入「咖啡師」。欠缺具日期及職級的可靠薪酬資料時，可按[勞工處的職位搜尋](https://www1.jobs.gov.hk/0/tc/jobseeker/na/JobSearch/)自行比較空缺。
4. 可收藏課程、了解升學路線、用職業重新配對課程，或選擇一個工作挑戰，按「練習報讀動機」。短練會按已選課程和職稱提問。挑戰及未來趨勢問題供反思，沒有標準答案。

## 資料範圍

預設 974 個課程或專修對應 266 個職稱，按工作本身分成 42 個領域。另保留一個僅見於歷年或異動記錄的職稱。工作例子及小活動來自現有課程職業資料。工作環境、特質、挑戰、入職核對及發展方向為同領域共用的教學提示。個別僱主、專修及專業認可須另行核對。

## 薪酬來源與限制

2026 年 12 月 26 日查閱。42 個職稱列出可核對的公營機構薪酬例子，餘下 224 個不估算。金額以港元月薪顯示。職級的薪點區間不能推算個人起薪、升職年期或私人市場收入。課程名稱亦不能證明具備受聘資格。

- 38 個職稱以教育局生涯規劃的相關職級，或[庫務署職系](https://www.try.gov.hk/cinternet/chcare_career.html)的薪點，配合公務員事務局 2026 年 4 月 1 日起的[總薪級表](https://www.csb.gov.hk/tc_chi/admin/pay/42.html)、[警務人員薪級表](https://www.csb.gov.hk/tc_chi/admin/pay/44.html)及[紀律人員（員佐級）薪級表](https://www.csb.gov.hk/tc_chi/admin/pay/47.html)換算。職級參考涵蓋[航空](https://lifeplanning.edb.gov.hk/tc/career/career-information/3.html)、[資訊科技](https://lifeplanning.edb.gov.hk/tc/career/career-information/4.html)、[建造及工程](https://lifeplanning.edb.gov.hk/tc/career/career-information/9.html)、[公共服務](https://lifeplanning.edb.gov.hk/tc/career/career-information/15.html)、[教育](https://lifeplanning.edb.gov.hk/tc/career/career-information/16.html)、[社會服務](https://lifeplanning.edb.gov.hk/tc/career/career-information/17.html)和[醫療](https://lifeplanning.edb.gov.hk/tc/career/career-information/18.html)。
- 4 個護士職稱使用[醫院管理局 2024 年 3 月歷史資料，第 2 頁](https://www.ha.org.hk/haho/ho/pad/275182tc.pdf#page=2)，包括底薪及津貼。分開顯示兩個科別與職系，避免與政府薪點混合。資格請核對[香港護士管理局](https://www.nchk.org.hk/tc/the_nursing_council_of_hong_kong/registration_and_enrolment_requirements/)。

## 維護

在 `src/occupation-fields.js` 按職稱更新工作領域，在 `src/occupation-pay.js` 核實薪點、日期、適用範圍及資料連結。更新後執行 `node --test test/occupation.test.js`。職業選擇及搜尋在分頁內處理。收藏課程依照升學規劃的共用裝置及本機儲存設定。
