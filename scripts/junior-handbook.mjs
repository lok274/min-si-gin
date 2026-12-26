// Redirect stdout to an HTML file, then print A4 with backgrounds and no browser headers.
import {juniorSubjects} from "../src/junior-subjects.js";
import {subjectNames} from "../src/junior-plan.js";
import {escapeHTML as esc} from "../src/interview-view.js";

const sheet=(i,title,subtitle,body)=>`<section>
  <header><b>面試見　／　初中選科手冊</b><span>香港中一至中三　·　2026 年 12 月</span></header>
  <h1>${title}</h1><p class="stand">${subtitle}</p>
  <main>${body}</main>
  <footer><span>按有底線的文字查閱官方資料　·　實際開科及分配方法以校方通告為準</span><b>0${i}　/　04</b></footer>
</section>`;
const badge=(num,name,body)=>`<div class="step"><b>${num}</b><div><h3>${name}</h3>${body}</div></div>`;
function listings(ids){
  return `<div class="listing"><div class="head"><b>科目與指引</b><b>主要學習內容</b><b>試做小活動</b></div>`+
    ids.map(id=>{
      const o=juniorSubjects[id];
      return `<div><a href="${esc(o.url)}">${subjectNames[id]}</a><span>${esc(o.learn)}</span><span>${esc(o.tryIt)}</span></div>`;
    }).join("")+"</div>";
}
const link=(href,label)=>`<a href="${href}">${label}</a>`;
console.log(`<!doctype html><html lang="zh-HK"><meta charset="utf-8"><title>面試見｜初中選科手冊及討論表</title>
<style>
@page{size:A4;margin:0}
*{box-sizing:border-box;print-color-adjust:exact}
body{margin:0;font:10.8pt/1.55 "Noto Sans CJK HK","PingFang HK","Microsoft JhengHei",sans-serif;color:#1b3933}
section{width:210mm;height:296.8mm;position:relative;padding:13mm 15mm;break-after:page}
section:last-child{break-after:auto}
header,footer{display:flex;align-items:center;justify-content:space-between;color:#31594b;font-size:9.2pt}
header{border-top:1.5mm solid #18594b;padding-top:3mm}
footer{position:absolute;left:15mm;right:15mm;bottom:10mm;border-top:.25mm solid #a9bdb5;padding-top:2.5mm;font-size:8.8pt}
h1,h2,h3,p{margin:0}
h1{font-size:25pt;line-height:1.34;letter-spacing:-.5pt;margin:6mm 0 1.7mm;color:#103f37}
h2{font-size:15pt;margin:5mm 0 2mm;color:#18594b}
h3{font-size:11.5pt;margin-bottom:1mm}
.stand{color:#496358;margin-bottom:5mm}
a{color:#0b5a4a;text-underline-offset:2.3pt;text-decoration-thickness:.5pt;font-weight:700}
.lead{background:#e6efdf;padding:4.5mm 5mm;border-radius:2.5mm}
.step{display:grid;grid-template-columns:20mm 1fr;align-items:start;gap:4mm}
.step+.step{border-top:.2mm solid #bbccbd;margin-top:3mm;padding-top:3mm}
.step>b{background:#195849;color:white;text-align:center;border-radius:2mm;padding:1.5mm 0}
.split{display:grid;grid-template-columns:1fr 1fr;gap:4mm}
.split>div{border-top:1mm solid #87a69a;background:#f3f5ef;padding:3mm 4mm}
p+p{margin-top:1.8mm}
.note{background:#f9efd4;padding:3.5mm 4.5mm;margin:4mm 0;border-left:1.1mm solid #c19538;font-size:10pt}
.listing{font-size:10.2pt;line-height:1.5}
.listing>div{display:grid;grid-template-columns:34mm 66mm 1fr;align-items:center;border-bottom:.22mm solid #c9d5ca;min-height:18.8mm}
.listing>div>*{padding:1.8mm 2.2mm}
.listing>div:nth-child(odd){background:#eff4ee}
.listing>div.head{background:#195849;color:white;min-height:9.5mm}
.rule{border-bottom:.25mm solid #91a99c;height:10mm}
.row{display:grid;grid-template-columns:30mm 1fr 1fr;border-bottom:.25mm solid #b3c5b9;min-height:12mm}
.row>*{padding:2.8mm;border-right:.25mm solid #b3c5b9}
.row>*:first-child{background:#eff4ee;font-weight:700}
.row:first-child>*{background:#195849;color:white;border-color:#89ad9c}
.question{display:flex;gap:3mm;margin-bottom:2mm}
.question i{width:4.5mm;height:4.5mm;border:.3mm solid #497263;margin-top:.8mm;flex:none}
</style><body>
${sheet(1,"升中四，怎樣揀科？","先從自己做過的事情找線索，再挑兩科試一試。帶著最後一頁的討論表，和家人、老師一起想。",`
  <div class="lead">
   ${badge("中一","找出自己為甚麼投入","回想一份喜歡的功課。你享受的是找資料、動手實驗、做設計，還是向同學講解？寫下一件你想再做的事。")}
   ${badge("中二","用同一個興趣試兩科","例如你關心環境，可試第 2 頁的地理活動，再做第 3 頁的生物觀察。問自己哪個過程令你想繼續追查。")}
   ${badge("中三","排好首選，也想清楚後備","拿出校本選科表，看看想修讀的科目可否同時選。問老師借閱高中課業例子，再想想每星期願意花多少時間練習。")}
  </div>
  <h2>先分清三部分</h2>
  <p><b>四個核心科目</b>　中國語文、英國語文、數學、公民與社會發展。</p>
  <p><b>通常修讀兩至三科選修</b>　可從學校提供的甲類高中選修科、乙類應用學習或丙類其他語言中選擇。第 2 至 3 頁介紹甲類 19 科。</p>
  <p><b>其他學習經歷</b>　包括藝術、體育、服務、價值觀教育和與工作有關的經驗。</p>
  <h2>除了甲類科目，還有甚麼可以了解？</h2>
  <div class="split"><div><h3>${link("https://www.edb.gov.hk/tc/curriculum-development/cross-kla-studies/applied-learning/index-1.html","乙類　應用學習")}</h3>
  在工作情境中學理論、練技能。先看課程內容，再問上課地點、課時、交通和甄選安排。</div>
  <div><h3>${link("https://www.hkeaa.edu.hk/tc/HKDSE/assessment/subject_information/category_c_subjects/other_resources","丙類　其他語言")}</h3>
  須按指定安排參加語言考試。先查所選語言、報名方式、程度要求及提交成績限期。</div></div>
  <h2>數學延伸部分要不要讀？</h2>
  <p>可只讀必修部分，或按學校安排加讀一個單元。M1 學微積分與統計，M2 學代數與微積分。兩者同屬數學科，延伸部分成績分開列出。大學怎樣採計要看個別課程。</p>
  <div class="note">看看官方資料　${link("https://lifeplanning.edb.gov.hk/tc/parents/junior-senior-secondary-level.html","教育局中三選科指南")}　／　${link("https://www.edb.gov.hk/tc/curriculum-development/kla/ma/q-a.html","高中數學問答")}</div>`)}
${sheet(2,"語文、人文與藝術","揀兩個你想試的活動。做完後，圈出一科你想繼續了解的科目，說說哪一步最有趣。",`
  ${listings(["clit","elit","chist","history","econ","ethics","geog","tourism","music","art"])}
  <div class="note"><b>留意適用年份</b>　中國歷史和歷史科由 2027/28 學年中四起採用優化課程，適用於 2030 年及以後的文憑試。${link("https://www.hkeaa.edu.hk/DocLibrary/Media/2026_03_12_response_Hist_ChiHist.pdf","考評局說明")}</div>`)}
${sheet(3,"科學、科技與體育","想像一下，如果要連續幾星期做同一類探究，你還會想做下去嗎？試著說出原因。",`
  ${listings(["bio","chem","phy","ict","bafs","design","health","food","living","pe"])}
  <div class="note"><b>兩個範疇，一個科目</b>　科技與生活分食品科學與科技、服裝成衣與紡織兩個範疇。試排組合時只算一科。表內的小活動供探索興趣，正式要求請按科目名稱查看。</div>`)}
${sheet(4,"我的選科討論表","請帶同學校選科表，先填兩個方案。每科旁寫上欄次，看看有沒有兩科都只能在同一欄修讀。",`
  <div>${["計劃","選修一","選修二","選修三","數學延伸"].map((k,i)=>`<div class="row"><b>${k}</b><span>${i===0?"首選組合":i===4?"不選讀　／　M1　／　M2":""}</span><span>${i===0?"後備組合":i===4?"不選讀　／　M1　／　M2":""}</span></div>`).join("")}</div>
  <h2>哪一科是我最想保留的？</h2>
  <p>試用一次做功課、參加活動或解決問題的經歷，說明你為甚麼想繼續學。</p>
  <div class="rule"></div><div class="rule"></div>
  <h2>拿著兩個組合問老師</h2>
  ${["學校會開哪些科目？同一科有沒有其他時段可以選？","分配學額時會考慮哪些成績、志願次序或其他條件？","延伸數學、應用學習或其他語言的上課時間會不會衝突？","幾時要交表、公布結果？改選或轉科有甚麼安排？"].map(q=>`<div class="question"><i></i><span>${q}</span></div>`).join("")}
  <div class="note"><b>如何閱讀大學的指定科目？</b>　以 ${link("https://www.jupas.edu.hk/tc/programme/cityuhk/JS1801/","城大獸醫學 JS1801")} 2027/28 聯招資料為例，選修科列出「生物和化學」。生物配經濟便欠了化學。選齊科目仍要核對成績和其他甄選條件。初中生升讀大學時，要求可能已改變。</div>
  <h2>我會在甚麼時候再跟進？</h2><div class="rule"></div>`)}
</body></html>`);
