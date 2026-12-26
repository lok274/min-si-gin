# Stage 14｜DSE 成績配對

## 學生操作

從「升學規劃」選「DSE 配對」，也可由個別課程或升學路線進入。預計成績只留在目前分頁，不會寫入清單備份、網址或校方系統。交機前請按「清除成績」或重載分頁。

1. 選擇中、英、數、公民科的預計成績。甲類選修最多填三科。數學延伸另設一欄，可選 M1 或 M2。未評級可選 U。未知成績留空。
2. 已填齊選修及延伸時才勾選確認方格。若尚未填齊，暫未配對到選修組合會提示待核實。已知有科目未達要求時會列明該科。
3. 按「配對課程」後按狀態、程度或課程編號篩選。由指定課程進入時會先顯示該課程，刪除搜尋字即可查看整個清單。試算後如更改等級，請重新配對。
4. 「核對條件及來源」提供課程及院校連結。部分結果可展開同學科範疇的其他選擇，優先列出相近學科及相同程度。可加入清單、查看詳情或比較升學路線。

## 資料與限制

2026 年 12 月 26 日整理。從 974 個預設名錄選項中，603 項可逐科比對至少部分要求，其餘保留為待核實。課程名錄跨學年。歷年資料、科目要求不詳或未能解析的組合不會自動當作符合。

配對以本地生單次 HKDSE、甲類選修及數學延伸的一般科目要求為範圍。已核讀 432 個 JUPAS 課程頁所列科目表，課程特定要求優先。各選修名額須由不同科目滿足。個別課程另有限定科目、額外成績組合、文件、健康、語文、試演或面試要求。多次應考、應用學習、其他語言、乙丙類、替代中文、特殊及彈性取錄等仍須按申請資格向院校確認。沒有計算取錄概率、排名或保證學位。

HKCC 的舊名錄沒有標明當屆學年。只按現行院校要求及能對應歷屆課程的 29 個選項試算，不能據此確定當年招生。公民科達標可用於部分副學位科目要求，沒有將達標換成數字分數。個別課程若資料不足以確認能否計入公民科，保留待核實。

## 三個可核對例子

以中文 4、英文 3、數學必修 4、公民科達標、生物 5、化學 4 為例。

| 課程 | 試算方式 | 結果 | 2026/27 錄取生平均 |
|---|---|---:|---:|
| 理大 JS3648 | 生物 5.5 × 10，中英數 4、3、4 各 × 10，化學 4 × 7 | 193 | 222.8 |
| 理大 JS3569 | 中英數同上，生物 5.5 × 5，化學 4 × 5 | 157.5 | 204.3 |
| HKCC 8C108-BM | 中英必計，另三科採 4、5、4 | 20 | 15.18 |

兩個理大課程按科目權重取最佳五科，5、5*、5** 分別換成 5.5、7、8.5。HKCC 的相應換算為 5、6、7。上述方法只用於各自有可比資料的課程。歷屆平均分不能作為入學分數線，亦不應跨不同計分制度比較。

## 官方參考

- [理大最低要求](https://www.polyu.edu.hk/study/ug/admissions/jupas/jupas-general-entrance-requirements)及[分數換算及選科](https://www.polyu.edu.hk/study/ug/admissions/jupas/jupas-admission-selection)
- [理大護理學](https://www.polyu.edu.hk/study/ug/jupas/2027/js3648)的[2027 權重](https://www.polyu.edu.hk/saso/docdrive/jupas/2027_JS3648_SW.pdf)與[2026 權重](https://www.polyu.edu.hk/saso/docdrive/jupas/2026_JS3648_SW.pdf)
- [理大設計學](https://www.polyu.edu.hk/study/ug/jupas/2027/js3569)的[2027 權重](https://www.polyu.edu.hk/saso/docdrive/jupas/2027_JS3569_SW.pdf)與[2026 權重](https://www.polyu.edu.hk/saso/docdrive/jupas/2026_JS3569_SW.pdf)
- [HKCC 入學要求](https://www.hkcc-polyu.edu.hk/tc/admission/key-information-for-application/entry-requirements/index.html)及[2026/27 收生分數](https://www.hkcc-polyu.edu.hk/tc/admission/key-information-for-application/admission-score-for-2026-27-cohort/index.html)
- [VTC 軟件工程](https://www.vtc.edu.hk/admission/tc/programme/it114105-higher-diploma-in-software-engineering/)及[電機工程](https://www.vtc.edu.hk/admission/tc/programme/eg114401-higher-diploma-in-electrical-engineering/)
- 具體組合以課程頁為準，例如[科大 JS5240](https://www.jupas.edu.hk/tc/programme/hkust/JS5240/)、[中大 JS4238](https://www.jupas.edu.hk/tc/programme/cuhk/JS4238/)、[中大 JS4502](https://www.jupas.edu.hk/tc/programme/cuhk/JS4502/)、[城大 JS1050](https://www.jupas.edu.hk/tc/programme/cityuhk/JS1050/)。每筆結果另附對應院校連結。

更新學年時同步核對 dse-rules.js 的代碼組別、dse.js 的年份、特例及歷屆比較，再執行 `node --test test/dse.test.js`。
