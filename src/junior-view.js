import {workExamples,planSuggestions,relatedActivities} from "./next-steps.js";
import {choiceTabs,choiceHeader,choiceDetails,choicePair,choiceSubject,mathsBasics,topicButtons} from "./choice-view.js";
import "./next-steps.css";
import {readPhrase,negativeHint} from "./interest-words.js";
import {guideFocus,helpButton,shorterSearch} from "./student-help.js";
import {printWorksheet} from "./classroom.js";
import {fields} from "./subject-guide.js";
import {escapeHTML as esc} from "./interview-view.js";
import {parseCatalogueQuery,matchesQuery,groupQueryNote,queryIssue} from "./catalogue-search.js";
import {juniorSubjects,subjectGroups,alternatives,juniorOptions as subjects} from "./junior-subjects.js";
import {autoAssign,schoolFromHash,feasibility} from "./school-grid.js";
import {schoolPanel,bindSchool,schoolLabels} from "./school-view.js";
import {contrast} from "./junior-analysis.js";
import {outcome,renderAnalysis,showSuggestions} from "./junior-results.js";
import {referenceFor} from "./junior-reference.js";
import {subjectNames,extensionNames,planNames,blockNames,newJunior,choiceStep,toggleSubject,
  switchExtension,setBlock,schoolWarnings,comparePlans,freeBlocks,replacements} from "./junior-plan.js";
import "./junior.css";

const overview="https://lifeplanning.edb.gov.hk/tc/parents/junior-senior-secondary-level.html";
const maths="https://www.edb.gov.hk/tc/curriculum-development/kla/ma/q-a.html";
const link=(url,label)=>`<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(label)} ↗</a>`;
const stages={intro:"選科入門",pick:"探索科目",compare:"比較組合",school:"校本選科"};
const grades={1:"中一",2:"中二",3:"中三"};
const areas=Object.entries(fields).filter(([key])=>Object.values(juniorSubjects).some(o=>o.areas.includes(key)));
const groups=[...subjectGroups,{label:"其他選擇",ids:["apl","lang"]}];
// Familiar ways students describe subjects and activities, for search only.
const aliases={
  bio:"biology 生物科 做實驗",phy:"physics 物理科 做實驗",chem:"chemistry 化學科 做實驗",
  bafs:"bafs 會計 商科",ict:"ict 電腦科 編程 寫程式 寫code 打機 遊戲",geog:"geography 地理科",
  chist:"中史",history:"西史 世史",econ:"econ economics 經濟科",art:"va 美術 畫畫 繪畫 影相 攝影",
  pe:"pe sport 做運動 打波 踢波",health:"hmsc 護士 護理",tourism:"ths 旅行",
  clit:"中文文學",elit:"英文文學",design:"dat 做手工 模型",living:"tl fashion 整衫",
  food:"tl food 煮嘢食 煮食 烹飪 烘焙",music:"唱歌 彈琴 樂器",apl:"應用學習 乙類 apl",lang:"其他語言 丙類 外語 lang"
};
const prompts=["學校會開哪些科？同一欄有沒有其他上課時段？","怎樣分配學額？哪些成績、志願次序或其他條件會影響分配？",
  "M1／M2、應用學習或其他語言怎樣排課？會否與其他科目撞堂？","選科表幾時交？何時公布結果？改選或轉科有甚麼安排？"];
const titles=keys=>keys.map(id=>subjectNames[id]??id).join("、");
const option=(key,name,selected)=>`<option value="${esc(key)}" ${key===selected?"selected":""}>${esc(name)}</option>`;
const choices=(map,current)=>Object.entries(map).map(([key,name])=>option(key,name,current)).join("");

const mathNote=`<p>高中數學有必修部分。若想再深入，可按學校安排加讀一個延伸單元，成績分開列出。</p>
  <ul><li><b>M1 微積分與統計</b>　想用數據和概率解釋現象，例如比較兩組調查結果。</li>
  <li><b>M2 代數與微積分</b>　想由公式推理和證明，例如分析函數圖像的變化。</li></ul>
  <p>兩者同屬數學科。大學的一般要求、個別課程的指定科目和計分方法可有不同。${link(maths,"教育局數學科問答")}</p>`;

function intro(){
  return `<div class="jr-lead">
    <div class="plan-row" role="group" aria-label="我就讀的年級">${Object.entries(grades).map(([n,year])=>
      `<button class="outline small" data-j-grade="${n}" aria-pressed="${n==="3"}">${year}</button>`).join("")}</div>
    <div><h3>先揀喜歡的科目，再排後備</h3><p>對照學校選科表，試排首選和後備。兩個組合都想保留哪一科？</p></div>
    </div>
    <div class="plan-row"><h3 class="jr-title">升中四要讀甚麼？</h3>
      <a class="jr-guide" href="./Junior-Subject-Guide.pdf" target="_blank" rel="noopener noreferrer">選科手冊及工作紙（PDF） ↗</a></div>
    <div class="jr-basics">
      <div><b>4 科核心</b><p>中國語文、英國語文、數學及公民與社會發展。</p></div>
      <div><b>通常選 2 至 3 科</b><p>從學校提供的高中選修科（甲類）、應用學習（乙類）或其他語言（丙類）中選擇。</p></div>
      <div><b>其他學習經歷</b><p>包括價值觀教育、藝術和體育發展、社會服務及與工作有關的經驗。</p></div>
    </div>
    <p class="plan-note">學校開甚麼科、能否跨組選修和怎樣分配學額，請看你這一屆的校本選科表。${link(overview,"教育局中三選科指南")}</p>
    <details><summary>數學延伸 M1 和 M2 有甚麼分別？</summary>${mathNote}</details>
    <details><summary>想讀應用學習或其他語言？</summary>
      ${Object.entries(alternatives).map(([id,o])=>`<p><b>${subjectNames[id]}</b>　${o.learn} ${o.tryIt} ${link(o.url,id==="apl"?"教育局課程資料":"考評局報考安排")}</p>`).join("")}
      <p>這兩類課程的開辦、報考和大學認可安排各有不同。其他語言須另向指定的考試行政機構報名。</p></details>
    <details><summary>跟家長和老師怎樣討論？</summary>
      <p>試說「我想揀＿＿，因為上次做＿＿時，我特別喜歡＿＿。我擔心＿＿，所以打算先＿＿。」</p>
      <p>家長可以問「如果朋友選了另一科，你還會選這科嗎？如果功課比預期多，你打算怎樣分配時間？」</p>
      <p>把首選和後備組合拿給老師看，問清校內分配方法。比較頁有四條問題可逐項勾選。</p></details>`;
}
function pick(s,mode,game){
  const tip=["","先試一個活動。你喜歡哪一步？","試兩個活動。你較喜歡哪個？","揀首選和後備，再按「比較組合」檢查撞堂。"][s.grade];
  return `${s.choosing?choiceHeader(s.step==="activity",game):`<p class="jr-task"><b>${mode?["","試活動","比較活動","揀選修科"][mode]:grades[s.grade]}</b>　${tip}</p>`}
    ${s.grade===1?`<details class="jr-example"><summary>唔知點開始？睇個例子</summary>
      <p>試畫兩張校運會海報。一張把跑手畫在中間，另一張放在左邊。問同學第一眼看到甚麼。</p>
      <p>試完可以這樣說：「我最鍾意移動跑手的位置，因為同一幅畫會有不同感覺。」</p>
      <button type="button" class="outline recovery" data-j-start>試做海報活動</button></details>
      ${topicButtons()}`:""}
    ${mode===1||mode===2?`<button type="button" class="back small" data-j-activity-mode>${mode===1?"比較兩個活動":"返回試活動"}</button>`:""}
    <label class="plan-field">搜尋科目或活動<input id="jr-query" type="search" placeholder="例如 我鍾意畫畫、做實驗" maxlength="60" value="${esc(s.search)}"></label>
    <details class="jr-more" ${s.area||s.group?"open":""}>
      <summary>按興趣或學習領域篩選</summary>
      <div class="plan-dates jr-filters">
      <label class="plan-field">感興趣的活動<select id="jr-area"><option value="">不限興趣</option>
        ${areas.map(([k,v])=>option(k,v[0],s.area)).join("")}</select></label>
      <label class="plan-field">學習領域<select id="jr-group"><option value="">全部領域</option>
        ${groups.map(g=>option(g.label,g.label,s.group)).join("")}</select></label>
      </div>
    </details>
    <div class="plan-row"><button class="back small" data-j-all>清除篩選</button>
      ${s.school?`<label class="plan-chip"><input type="checkbox" data-j-offered ${s.offered?"checked":""}>只看校本開辦科目</label>`:""}
      <span data-j-count tabindex="-1" role="status"></span></div>
    <div class="student-help" data-j-help></div>
    ${s.grade===2||s.step==="activity"?'<section class="study-step" data-j-pair tabindex="-1" hidden></section>':""}
    <div class="jr-basket" data-j-basket aria-live="polite"></div>
    <p class="plan-feedback" role="status" data-j-message></p>
    <div class="plan-grid" data-j-cards></div>
    ${s.choosing?"":'<p class="hint">共 19 個甲類選修科，另有應用學習及其他語言。科技與生活分兩個範疇，只計一科。每個組合最多三科，可在「比較組合」加選 M1 或 M2。大專入學要求以報讀當年為準。</p>'}`;
}

function picks(s){
  return s.plans.map((p,i)=>`<div><b>${planNames[i]} ${p.ids.length}/3</b>　${titles(p.ids)||"尚未選科"}</div>`).join("");
}
function roleButton(id,label){
  return `<button class="outline recovery" data-j-role="${id}">${label}${esc(workExamples[id])}</button>`;
}
function activitySteps(id){
  const related=relatedActivities[id];
  return `<div class="student-help" data-next-steps="activity">
    <b>試完之後想做咩？</b>
    <button class="outline recovery" data-j-related="${related}">試做${subjectNames[related]}活動</button>
    ${roleButton(id,"看看工作例子 · ")}
    <button class="path-text" data-j-again>再試一個活動</button>
  </div>`;
}
function card(s,id,group){
  const o=subjects[id];
  const label=id==="apl"?"乙類":id==="lang"?"丙類":"甲類";
  const actions=`<div class="jr-actions${s.grade===1?" jr-optional":""}">${planNames.map((name,i)=>`<button class="outline small" data-j-add="${id}" data-j-plan="${i}"
       aria-label="${subjectNames[id]} · ${name}" aria-pressed="${s.plans[i].ids.includes(id)}">${name}</button>`).join("")}</div>`;
  const heading=`<h4>${subjectNames[id]}</h4>
    ${s.school?`<span class="jr-chip">校本表 · ${schoolLabels(s.school,id)}</span>`:""}`;
  if(s.choosing)return `<article class="plan-card jr-card" data-j-subject="${id}">
    ${heading}${choiceDetails(id,s.step==="activity",actions)}</article>`;
  const activity=s.grade===1
    ? o.tryIt.split(/(?<=，)(?=再|然後|請|比較|試|記下|寫下|想想)/u).map(part=>`<span>${esc(part)}</span>`).join("")
    : esc(o.tryIt);
  const directions=o.areas?`<p><b>可探索的方向</b>　${o.areas.map(esc).join("、")}</p>`:"";
  return `<article class="plan-card jr-card" data-j-subject="${id}">
    ${heading}
    ${s.grade===3?`${actions}<p>${esc(o.learn)}</p>`:`<p class="jr-try"><b>試一試</b>${activity}</p>`}
    ${s.grade===2?`<p><b>想一想</b>　${esc(o.interest)}</p>${directions}`:""}
    ${s.grade===2?`<button class="outline recovery" data-pair-id="${id}">加入對照</button>`:""}
    ${s.grade===1?activitySteps(id):""}
    <details><summary>${s.grade<3?"我適合讀這科嗎？":"看看科目活動和升學方向"}</summary>
      <small>${label} · ${group}</small>
      ${s.grade!==3?`<p>${esc(o.learn)}</p>`:`<p class="jr-try">${esc(o.tryIt)}</p>`}
      ${s.grade===2?"":`<p>${esc(o.interest)}</p>`}
      ${o.areas?`${s.grade===2?"":directions}
      <button class="path-text" data-j-explore="${id}">按這些興趣看大專課程 →</button>`:
      "<p>這裡只記錄一個方向。實際課程及認可安排要另行核實。</p>"}
      ${id==="chist"||id==="history"?`<p>2027/28 中四起採用優化課程，適用於 2030 年及以後的文憑試。${link("https://www.hkeaa.edu.hk/DocLibrary/Media/2026_03_12_response_Hist_ChiHist.pdf","考評局說明")}</p>`:""}
      <p>${link(o.url,o.areas?"教育局課程資料 PDF":"官方資料")}</p>
      ${s.grade===3?"":actions}
    </details>
    </article>`;
}
function filtered(s){
  const {text,activity,job,negative}=readPhrase(s.search);
  if(negative)return [];
  const interest=activity??(s.choosing?null:job);
  const results=groups.filter(g=>!s.group||g.label===s.group).flatMap(g=>g.ids.filter(id=>{
    const o=s.choosing?choiceSubject(id):subjects[id];
    const fieldsForSubject=subjects[id].areas??[];
    return (!s.school||!s.offered||s.school.slots[id])&&(!s.area||fieldsForSubject.includes(s.area))&&
      (interest&&(s.choosing||text!=="畫畫")?interest.subjects.includes(id):[subjectNames[id],o.learn,o.interest,o.tryIt,aliases[id],...fieldsForSubject.flatMap(k=>[k,fields[k][0]])].join(" ").normalize("NFKC").toLowerCase().includes(text));
  }).map(id=>({id,label:g.label})));
  // Prioritise available electives without changing a student's explicit filter.
  if(s.grade===3 && s.school)results.sort((a,b)=>Number(!!s.school.slots[b.id])-Number(!!s.school.slots[a.id]));
  return results;
}

function clashHelp(plan,clashes,school){
  if(!clashes.length)return "";
  const options=clashes.map(id=>{
    const name=subjectNames[id]??id;
    const free=freeBlocks(plan,id,school);
    const candidates=replacements(plan,id,school);
    return `<div class="clash-item">
      <button type="button" class="outline recovery" data-j-locate="${id}">檢查${name}的選科欄</button>
      ${school?(free.length?`<p>校本表可改到${free.map(k=>blockNames[k]).join("、")}。</p>
        ${free.map(slot=>`<button class="back small" data-move-id="${id}" data-slot="${slot}">${name}改到${blockNames[slot]}</button>`).join("")}`:"<p>按現有安排，這科暫無其他空欄。</p>"):""}
      ${candidates.length?`<details><summary>保留${titles(clashes.filter(key=>key!==id))}，換走${name}</summary>
      <label class="plan-field">改選科目<select data-replace="${id}">
        <option value="">請選擇</option>
        ${candidates.map(key=>`<option value="${key}">${subjectNames[key]}</option>`).join("")}
      </select></label>
      <button class="outline small" data-swap="${id}" disabled>確認換科</button></details>`:""}</div>`;
  });
  return `<div class="study-step">${school?"建議只按校本表及目前空欄，學額須向學校確認。":"未載入校本表。請先查學校選科表，換科後要重新填欄。"}${options.join("")}</div>`;
}
function planCard(plan,i,school){
  const warning=schoolWarnings(plan,school);
  const ids=[...plan.ids,...(plan.ext?[plan.ext]:[])];
  const clashes=ids.filter(id=>{
    const slot=plan.blocks[id];
    return /^[1-6]$/.test(slot)&&ids.some(other=>other!==id&&plan.blocks[other]===slot);
  });
  return `<article class="plan-card" data-j-combination="${i}">
    <h4>${planNames[i]}組合 · ${plan.ids.length} 科${plan.ext?" ＋ "+plan.ext:""}</h4>
    ${warning.length?`<div role="status" class="jr-warning"><strong>先檢查${planNames[i]}</strong>${warning.map(w=>`<p>${esc(w)}</p>`).join("")}</div>`:""}
    ${clashHelp(plan,clashes,school)}
    <div>${plan.ids.map(id=>`<button class="jr-item" data-j-remove="${id}" aria-label="從${planNames[i]}移除${subjectNames[id]}">${subjectNames[id]} ×</button>`).join("")||
       '<p class="hint">到「探索科目」加科。</p>'}</div>
    <label class="plan-field">數學延伸部分<select data-j-ext="${i}">${choices({"":"暫不選讀",...extensionNames},plan.ext)}</select></label>
    ${ids.length?`<div class="jr-slots"><b>${school?"按校本表編排":"按學校選科表填欄次"}</b>
      ${ids.map(id=>`<label><span>${subjectNames[id]??id}</span>
        <select data-j-block="${id}" aria-label="${planNames[i]} ${subjectNames[id]??id} 選科欄">${choices(school?Object.fromEntries((school.slots[id]||["closed"]).map(n=>[n,blockNames[n]])):blockNames,plan.blocks[id]||"")}</select></label>`).join("")}</div>
      ${!warning.length?`<div role="status" class="jr-warning"><p>未見同欄重複。仍須核對學校的開科、時段及學額。</p></div>`:""}
      ${school?`<button class="path-text" data-j-arrange="${i}">自動重排欄次</button>`:""}`:""}
    </article>`;
}
function compare(s){
  const diff=comparePlans(s.plans);
  const empty=s.plans.every(p=>!p.ids.length&&!p.ext);
  const states=s.plans.map(p=>feasibility(p,s.school));
  const {message,steps}=planSuggestions(states,s.plans[0].ids.length>0,s.choosing);
  const jump=s.choosing?"":'<button class="path-text" data-j-jump>按目標課程試排 →</button>';
  return `<h3>比較首選和後備</h3>
    ${s.grade===3?`<section class="study-step" data-next-steps="plan"><strong>下一步 · ${message}</strong>
      <div class="student-help">${steps.map((n,i)=>`<button class="${i===0?"cta":"back"} small" data-plan-guide="${n}">${["揀首選","核對欄次","排後備","看升學方向","向老師確認"][n]}</button>`).join("")}
      ${jump}</div></section>`:""}
    <p>這是練習，不會向學校提交志願。<br>${s.school?"已按校本表排欄，如要試其他時段，可手動改選。":"對照學校選科表逐科填欄。X1 即第 1 欄。也可用校本表自動排欄。"}</p>
    ${s.grade===3?"":`<div class="plan-row">${jump}</div>`}
    ${empty?'<button class="outline small" data-j-example>試用例子 · 生物配化學或經濟</button>':""}
    <details data-j-maths><summary>M1 還是 M2？</summary>${s.choosing?mathsBasics:mathNote}</details>
    <div class="plan-grid">${s.plans.map((p,i)=>planCard(p,i,s.school)).join("")}</div>
    ${s.school&&s.plans[0].ids.length?`<button class="outline small" data-j-backup>根據首選試排後備</button><div data-j-backup-options></div>`:""}
    ${diff?`<div class="plan-note" data-j-diff><b>兩邊都選了</b>　${titles(diff.common)||"沒有相同科目"}
      <p>${!diff.onlyFirst.length&&!diff.onlySecond.length?"組合選科相同，可再看時段有沒有不同。":
         "只在首選　"+(titles(diff.onlyFirst)||"無")+"<br>只在後備　"+(titles(diff.onlySecond)||"無")}</p></div>`:""}
    ${s.choosing?"":`<section class="jr-analysis" data-j-analysis></section>
    <section class="jr-reference">
      <h3>大專課程會指定選修科嗎？</h3>
      <p><b>以下是 2027/28 學年聯招例子。</b> 例如 2026/27 年讀中三的同學，正常進度是 2030 年考 DSE，屆時要求可能改變。現階段先了解科目，報名前再看當屆公布。</p>
      <p class="hint">「指定」是課程列出的條件，「優先考慮」和「計分比重較高」則各有不同意思。這裏只比對選修科名稱及數目，未核對成績、加權、面試或其他要求。</p>
      <div class="plan-row">${[["JS1801","獸醫"],["JS4733","數學與信息工程"],["JS3648","護理"]].map(([id,name])=>
        `<button class="outline small" data-j-example-course="${id}">${name}</button>`).join("")}</div>
      <label class="plan-field">搜尋聯招例子<input type="search" id="jr-course-search" maxlength="80" value="${esc(s.courseQuery)}" placeholder="輸入 JS 編號、院校或課程"></label>
      <label class="plan-field"><span data-j-course-count></span><select id="jr-course"></select></label>
      <div data-j-reference aria-live="polite"></div>
    </section>`}
    <details class="jr-tasks" open><summary>帶去問老師的四個問題 <span data-j-progress>${s.checks.length} / 4</span></summary>
      ${prompts.map((x,i)=>`<label><input type="checkbox" data-j-check="${i}" ${s.checks.includes(i)?"checked":""}>${x}</label>`).join("")}
    </details>
    <div class="plan-row"><button class="outline small" data-j-print>列印選科討論表</button>
      <small>只印出兩個組合、欄次和討論問題，可在列印視窗另存為 PDF。</small></div>`;
}

function printJunior(s){
  const sheet=document.createElement("article");
  sheet.className="lesson-print jr-print";
  sheet.innerHTML=`<h1>面試見　初中選科討論表</h1>
    <p>用這張表與家長和老師商量。實際選科請按學校最新的選科表辦理。</p>
    ${s.plans.map((p,i)=>{
      const ids=[...p.ids,...(p.ext?[p.ext]:[])];
      return `<h2>${planNames[i]}組合</h2>
        <p>${ids.map(k=>(extensionNames[k]??subjectNames[k])+"（"+blockNames[p.blocks[k]||""]+"）").join("　")||"尚未選科，可在下方寫出想試的組合。"}</p>
        ${schoolWarnings(p,s.school).map(w=>`<p>留意　${w}</p>`).join("")}
        <div>我想保留哪一科？哪次活動或功課令我想繼續讀？</div>`;
    }).join("")}
    <h2>向老師確認</h2>
    ${prompts.map((q,i)=>`<p>${s.checks.includes(i)?"已問":"待問"}　${q}</p>`).join("")}
    <h2>下一步</h2><div>我還想了解甚麼？可以找誰幫忙？幾時跟進？</div>`;
  printWorksheet(sheet);
}

export function renderJunior(root,ctx){
  const s=ctx.state.junior??=newJunior();
  // The study view defaults to S3. An activity shortcut or a year from an
  // older portfolio must not change the home audience or rewrite a saved year.
  const {choosing}=ctx;
  const view=()=>({...s,grade:ctx.visit.taskMode??3,choosing});
  if(choosing&&s.step==="intro")choiceStep(s,"pick");
  if(choosing&&location.hash.startsWith("#school=")&&s.schoolHash!==location.hash){
    s.schoolHash=location.hash;
    try{
      s.school=schoolFromHash(location.hash);
      s.gridDraft=null;
      s.gridNotice="";
      s.offered=false;
      s.plans.forEach(p=>autoAssign(p,s.school));
      s.linkNotice="從分享連結載入，請先核對本屆校方通告。";
    }catch{s.linkNotice="分享連結無效，"+(s.school?"仍沿用原來的選科表。":"未有套用。")+"請向老師索取新連結。";}
  }
  const $=selector=>root.querySelector(selector);
  const all=selector=>root.querySelectorAll(selector);
  let courses;
  const pair=choosing?(s.pair??=[]):(ctx.visit.pair??=[]);
  function dismissSwap(){
    const prompt=$("[data-swap-activity]");
    if(!prompt)return;
    prompt.previousElementSibling.hidden=false;
    prompt.remove();
  }
  function offerSwap(button,id){
    dismissSwap();
    const help=document.createElement("div");
    help.className="student-help";
    help.dataset.swapActivity=id;
    help.textContent="已揀兩科，要換走哪一科？";
    for(const [index,old] of pair.entries())helpButton(help,subjectNames[old],()=>{
      pair[index]=id;
      if(s.step==="activity")renderPair();
      else changeStep("activity");
      guideFocus($("[data-j-pair] h3"));
    });
    helpButton(help,"取消",()=>{dismissSwap();button.focus();});
    button.hidden=true;
    button.after(help);
    help.querySelector("button").focus();
  }
  function renderPair(){
    const panel=$("[data-j-pair]");
    if(!panel)return;
    dismissSwap();
    for(const b of all("[data-pair-id]")){
      const selected=pair.includes(b.dataset.pairId);
      b.disabled=!choosing&&!selected&&pair.length===2;
      b.setAttribute("aria-pressed",String(selected));
      b.textContent=selected?"取消對照":choosing&&pair.length===2?"換入對照":"加入對照";
      b.setAttribute("aria-label",b.textContent+" · "+subjectNames[b.dataset.pairId]);
    }
    panel.hidden=!pair.length;
    if(!pair.length){panel.replaceChildren();return;}
    const line=(name,describe)=>`<div class="pair-line"><strong>${name}</strong>${pair.map(id=>`<p><b>${subjectNames[id]}</b>　${esc(describe(choosing?choiceSubject(id):subjects[id]))}</p>`).join("")}</div>`;
    panel.innerHTML=`<h3 tabindex="-1">活動對照 · ${pair.length}/2</h3>
      <div class="student-help">${pair.map(id=>`<button class="back small" data-pair-remove="${id}">換走${subjectNames[id]}</button>`).join("")}</div>
      ${pair.length===1?'<p>再揀一科。改搜尋詞會保留已選活動。</p>':
        choosing?choicePair(pair,line):
        line("試做甚麼",o=>o.tryIt)+line("喜歡哪種學習方式",o=>o.interest)+line("探索方向",o=>o.areas?.join("、")||o.learn)+
        `<p>哪份工作會用到剛才試的技巧？</p>
        <div class="student-help" data-next-steps="pair">
          ${pair.map(id=>roleButton(id,subjectNames[id]+" · ")).join("")}
          <button class="outline recovery" data-pair-more="both">${pair.every(id=>subjects[id].areas)?"兩科都想了解":"按興趣探索課程"}</button>
        </div>
        <details><summary>分開看每科的升學方向</summary>
          <div class="student-help">${pair.map(id=>subjects[id].areas?
            `<button class="outline recovery" data-pair-more="${id}">了解${subjectNames[id]}</button>`:
            link(subjects[id].url,subjectNames[id]+"官方資料")).join("")}</div>
        </details>
        <p class="hint">職業只供探索。這裏不會改動首選和後備。</p>
        <button class="back small" data-pair-clear>重新揀兩科</button>`}
      `;
  }
  function startActivity(word,subject=""){
    const previous={search:s.search,area:s.area,group:s.group,offered:s.offered};
    s.search=$("#jr-query").value=word;
    // An activity demonstration is not a claim about a school's provision.
    const sampling=choosing&&!word&&!subject;
    if(sampling||(subject&&!filtered(view()).some(r=>r.id===subject))){
      s.area=s.group=$("#jr-area").value=$("#jr-group").value="";
      s.offered=false;
      if($("[data-j-offered]"))$("[data-j-offered]").checked=false;
    }
    const changed=Object.keys(previous).some(k=>previous[k]!==s[k]);
    refreshCards(!choosing||changed?previous:undefined);
    const target=(subject&&$(`[data-j-subject="${subject}"] .jr-try`))||$("[data-j-count]");
    target.tabIndex=-1;
    guideFocus(target);
  }
  function markPicks(){
    const basket=$("[data-j-basket]");
    basket.hidden=!s.plans.some(p=>p.ids.length);
    basket.innerHTML=picks(s);
    for(const b of all("[data-j-add]")){
      const i=Number(b.dataset.jPlan),on=s.plans[i].ids.includes(b.dataset.jAdd);
      b.setAttribute("aria-pressed",String(on));
      b.textContent=(on?"✓ 已加":"＋ 加入")+planNames[i];
    }
  }
  function refreshCards(previous){
    const help=$("[data-j-help]");
    help.replaceChildren();
    const count=$("[data-j-count]");
    function change(next,undo){
      Object.assign(s,next);
      $("#jr-query").value=s.search;
      $("#jr-area").value=s.area;
      $("#jr-group").value=s.group;
      if($("[data-j-offered]"))$("[data-j-offered]").checked=s.offered;
      refreshCards(undo);
      guideFocus(count);
    }
    const current=view(),results=filtered(current);
    const {text,activity,job,negative}=readPhrase(s.search);
    const direction=choosing?activity:text==="畫畫"?null:(activity??job);
    count.textContent=negative?(choosing?"請直接輸入想試的活動或科目。":negativeHint):
      results.length+" 個選項"+(direction&&!choosing?" · 按「"+direction.label+"」探索，並非必修科目":"");
    $("[data-j-all]").hidden=!s.search&&!s.area&&!s.group&&!s.offered;
    $(".jr-more summary").textContent=s.area||s.group?"已篩選 · "+[s.area,s.group].filter(Boolean).join("、"):"按興趣或學習領域篩選";
    $("[data-j-cards]").before($("[data-j-message]"));
    $("[data-j-message]").textContent="";
    const activityView=current.grade===1||s.step==="activity";
    const preview=activityView&&!s.search&&!s.group&&!s.area&&!s.offered&&!ctx.visit.showAll;
    if(activityView){
      if(!choosing)$("[data-j-topics]").hidden=!!s.search;
      else for(const b of all("[data-j-topic]"))b.setAttribute("aria-pressed",String(b.dataset.jTopic===s.search));
      if(preview){
        count.textContent="先試 3 個活動";
        helpButton(help,"查看全部 "+results.length+" 個選項",()=>{
          ctx.visit.showAll=true;
          refreshCards();
          guideFocus(count);
        });
      }
    }
    const visible=preview?results.filter(r=>["bio","art","clit"].includes(r.id)):results;
    $("[data-j-cards]").innerHTML=visible.map(x=>card(current,x.id,x.label)).join("");
    if(previous){
      if(!choosing)count.textContent+=s.search?" · 已改用「"+s.search+"」":" · 已清除關鍵字";
      helpButton(help,"復原搜尋",()=>change(previous));
    }
    if(!results.length){
      const before={search:s.search,area:s.area,group:s.group};
      const hits=search=>filtered({...current,search}).length;
      const short=shorterSearch(s.search,hits);
      const words=negative?[]:[...new Set([short,"做實驗","畫畫","電腦科","煮嘢食"].filter(word=>word&&hits(word)))].slice(0,3);
      if(words.length){
        count.textContent+=" · 試另一個活動，保留篩選";
        for(const word of words)helpButton(help,"試搜「"+word+"」",()=>change({search:word},before));
      }else if(s.search&&hits("")){
        helpButton(help,"只清除關鍵字",()=>change({search:""},before));
      }
      helpButton(help,"返回修改關鍵字",()=>guideFocus($("#jr-query")));
      $("[data-j-cards]").innerHTML="<p>找不到科目。可修改關鍵字，或按「清除篩選」再揀。</p>";
    }
    markPicks();
    renderPair();
  }
  function reference(){
    const row=courses.find(r=>r.code===s.target);
    const out=$("[data-j-reference]");
    for(const b of all("[data-j-example-course]"))b.setAttribute("aria-pressed",String(b.dataset.jExampleCourse===s.target));
    if(!row){
      out.innerHTML="<p>這個名錄沒有可比對的例子。請換個關鍵字或查閱院校公告，不能據此推斷沒有指定科目。</p>";
      return;
    }
    const info=s.plans.map(p=>contrast(row,p));
    out.innerHTML=`<h4>${esc(row.code)} · ${esc(row.title)}</h4>
      <p>${esc(row.institution)}　${link(info[0].url,"聯招原文")}</p>
      <p><b>選修條件</b>　${esc(info[0].requirement)}</p>
      <div class="plan-grid">${info.map((r,i)=>outcome(r,s.plans[i],s.school,i)).join("")}</div>
      <div class="plan-row">
        ${planNames.map((name,i)=>`<button class="outline small" data-j-suggest="${i}">按目標試排${name}</button>`).join("")}
        <button class="path-text" data-j-course-detail="${row.index}">查看課程詳情及要求</button></div>
      <div data-j-proposals></div>`;
  }
  function updateCourses(){
    courses??=ctx.rows.filter(r=>referenceFor(r)).sort((a,b)=>a.code.localeCompare(b.code));
    const query=parseCatalogueQuery(s.courseQuery);
    const list=courses.filter(r=>matchesQuery(r,query));
    if(!list.some(r=>r.code===s.target))s.target=list[0]?.code??"";
    $("#jr-course").innerHTML=list.map(r=>option(r.code,r.code+" · "+r.title+" · "+r.institution,s.target)).join("")||'<option>未有結果</option>';
    $("#jr-course").disabled=!list.length;
    $("[data-j-course-count]").textContent="選擇課程 · "+list.length+" 個例子 "+(queryIssue(query)||groupQueryNote(query));
    reference();
  }
  function selectCode(code){
    s.target=code;s.courseQuery=$("#jr-course-search").value="";updateCourses();
    $("#jr-course").focus({preventScroll:true});
    $(".jr-reference").scrollIntoView({block:"start"});
  }
  function adopt(index,plan){
    s.plans[index]=plan;
    draw();
    $(`[data-j-ext="${index}"]`).focus({preventScroll:true});
    $(`[data-j-combination="${index}"]`).scrollIntoView({block:"start"});
  }
  function draw(){
    const browsing=s.step==="pick"||s.step==="activity";
    root.innerHTML=`<div class="junior${choosing?" jr-choice":""}">
      <div class="jr-steps" role="group" aria-label="${choosing?"選科與興趣探索":"初中選科步驟"}">${Object.entries(choosing?choiceTabs:stages).map(([k,v],i)=>
        `<button type="button" data-j-step="${k}" ${s.step===k?'aria-current="step"':""}>${choosing?"":`<span>${i+1}</span>`}${v}</button>`).join("")}</div>
      ${s.school||s.linkNotice?`<aside class="jr-school-status" role="status"><span>${esc(s.linkNotice||"")}
      ${s.school?`已套用校本表 · ${s.school.min===s.school.max?s.school.min:s.school.min+" 至 "+s.school.max} 科，M1／M2 另計。`:""}</span>
      </aside>`:""}
      <div class="jr-page">${s.step==="intro"?intro():browsing?pick(view(),ctx.visit.taskMode,ctx.fairGame):s.step==="school"?schoolPanel(s):compare(view())}</div>
      <div class="jr-foot">${choosing?"<small>重載後會清除選科紀錄。可在「比較組合」列印或另存 PDF。</small>":`<small>${ctx.store.shared?"共用模式下選科練習只留在本分頁。":"可在生涯檔案保存選科組合，未保存的選擇會在重載後清除。"}資料整理於 2026 年 12 月。</small>
      <button class="outline small" data-j-portfolio>生涯檔案</button>`}
      <button class="back small" data-j-reset>重設選科練習</button>
      ${ctx.store.shared?'<button class="outline small" data-j-handover>清除資料並交機</button>':""}</div></div>`;
    const dialog=root.closest("dialog");
    root.style.setProperty("--jr-sticky-top",Math.ceil(dialog.querySelector(".dialog-head").getBoundingClientRect().height)+"px");
    if(browsing)refreshCards();
    if(s.step==="school")bindSchool(root,s,draw,changeStep);
    if(s.step==="compare"&&!choosing){
      updateCourses();
      renderAnalysis($("[data-j-analysis]"),courses,s,selectCode);
    }
  }
  function changeStep(step){
    if(choosing){
      ctx.rememberChoice();
      choiceStep(s,step);
    }else s.step=step;
    draw();
    $(".jr-steps [aria-current]").focus({preventScroll:true});
    root.closest("dialog").scrollTop=0;
  }
  function focusSubject(id){
    ctx.rememberChoice();
    choiceStep(s,"pick");
    Object.assign(s,{search:subjectNames[id],area:"",group:""});
    if(!s.school?.slots[id])s.offered=false;
    draw();
    const heading=$(`[data-j-subject="${id}"] h4`);
    if(heading){heading.tabIndex=-1;guideFocus(heading);}
  }
  function modify(el,fn,focus){
    const y=el.getBoundingClientRect().top;
    const maths=$("[data-j-maths]")?.open,tasks=$(".jr-tasks")?.open;
    fn();
    draw();
    if(maths)$("[data-j-maths]").open=true;
    if(tasks===false)$(".jr-tasks").open=false;
    const next=$(focus);
    next.focus({preventScroll:true});
    root.closest("dialog").scrollTop+=next.getBoundingClientRect().top-y;
  }
  root.oninput=({target:t})=>{
    if(t.id==="jr-query"){s.search=t.value;refreshCards();}
    if(t.id==="jr-course-search"){s.courseQuery=t.value;updateCourses();}
  };
  root.onchange=({target:t})=>{
    const d=t.dataset;
    if(d.replace)t.closest("details").querySelector("[data-swap]").disabled=!t.value;
    if(d.jOffered!==undefined){s.offered=t.checked;refreshCards();}
    if(t.id==="jr-area"||t.id==="jr-group"){s.area=$("#jr-area").value;s.group=$("#jr-group").value;refreshCards();}
    if(t.id==="jr-course"){s.target=t.value;reference();}
    if(d.jExt!==undefined)modify(t,()=>{switchExtension(s.plans[d.jExt],t.value);autoAssign(s.plans[d.jExt],s.school);},`[data-j-ext="${d.jExt}"]`);
    if(d.jBlock){
      const i=t.closest("[data-j-combination]").dataset.jCombination;
      const plan=s.plans[i],id=d.jBlock,old=plan.blocks[id]||"";
      const selector=`[data-j-combination="${i}"] [data-j-block="${id}"]`;
      modify(t,()=>setBlock(plan,id,t.value),selector);
      const slot=$(selector);
      const note=document.createElement("div");
      note.className="student-help";
      const status=document.createElement("span");
      status.setAttribute("role","status");
      note.append(status);
      slot.closest("label").after(note);
      status.textContent=(subjectNames[id]??id)+"已改為「"+blockNames[slot.value]+"」。"+
        (slot.closest("[data-j-combination]").querySelector("[data-j-locate]")?"仍有同欄科目。":"");
      helpButton(note,"復原欄次",()=>modify(slot,()=>setBlock(plan,id,old),selector));
    }
    if(d.jCheck!==undefined){
      s.checks=[...all("[data-j-check]:checked")].map(x=>Number(x.dataset.jCheck));
      $("[data-j-progress]").textContent=s.checks.length+" / "+prompts.length;
    }
  };
  root.onclick=e=>{
    const button=e.target.closest("button");
    if(!button)return;
    const d=button.dataset;
    if(choosing&&d.pickSubject)return focusSubject(d.pickSubject);
    const candidate=d.trySubject||d.pairId;
    if(choosing&&candidate&&pair.length===2&&!pair.includes(candidate))return offerSwap(button,candidate);
    if(choosing&&d.trySubject){
      const id=d.trySubject;
      if(!pair.includes(id))pair.push(id);
      changeStep("activity");
      if(pair.length===2)return guideFocus($("[data-j-pair] h3"));
      ctx.visit.showAll=true;
      return startActivity("",id);
    }
    if(d.jRole)return ctx.openRole(null,workExamples[d.jRole]);
    if(d.jRelated)return startActivity(subjectNames[d.jRelated],d.jRelated);
    if(d.jStart!==undefined)return startActivity("畫畫","art");
    if(d.jTopic||d.jAgain!==undefined){
      if(d.jAgain!==undefined||d.jTopic==="我仲未知道"){
        ctx.visit.showAll=false;
        startActivity("");
        if(d.jAgain!==undefined)return guideFocus($("[data-j-topics] button"));
        return;
      }
      return startActivity(d.jTopic);
    }
    if(d.pairMore){
      const ids=d.pairMore==="both"?pair:[d.pairMore];
      const areas=[...new Set(ids.flatMap(id=>subjects[id].areas||[]))];
      if(areas.length)return ctx.exploreAreas(areas);
      return ctx.openMatch("");
    }
    if(d.pairId||d.pairRemove||d.pairClear!==undefined){
      const id=d.pairId||d.pairRemove;
      if(!id)pair.length=0;
      else if(pair.includes(id))pair.splice(pair.indexOf(id),1);
      else if(pair.length<2)pair.push(id);
      renderPair();
      if(pair.length===2)return guideFocus($("[data-j-pair] h3"));
      if(!d.pairId)return guideFocus($("#jr-query"));
      if(!choosing)button.textContent=pair.includes(id)?"已揀一科，再揀一科":"加入對照";
      guideFocus(button);
      return;
    }
    if(d.planGuide!==undefined){
      const n=Number(d.planGuide);
      if(n===4){
        $(".jr-tasks").open=true;
        return guideFocus($(".jr-tasks summary"));
      }
      if(n===0||n===2&&!s.plans[1].ids.length){
        changeStep("pick");
        const message=$("[data-j-message]");
        message.textContent=n===0?"在科目卡按「加入首選」。":"在科目卡按「加入後備」。";
        message.tabIndex=-1;
        return guideFocus(message);
      }
      const part=n===3?$("[data-j-analysis]"):$(`[data-j-combination="${n-1}"]`);
      const target=part.querySelector("[data-j-locate], [data-j-block]")||part.querySelector("h3,h4")||part;
      if(!target.matches("button,select"))target.tabIndex=-1;
      return guideFocus(target);
    }
    if(d.moveId){
      const field=button.closest("[data-j-combination]").querySelector(`[data-j-block="${d.moveId}"]`);
      const i=field.closest("[data-j-combination]").dataset.jCombination;
      if(freeBlocks(s.plans[i],d.moveId,s.school).includes(d.slot)){
        field.value=d.slot;
        field.dispatchEvent(new Event("change",{bubbles:true}));
        guideFocus($(`[data-j-combination="${i}"] [data-j-block="${d.moveId}"]`));
      }
      return;
    }
    if(d.swap){
      const i=button.closest("[data-j-combination]").dataset.jCombination;
      const plan=s.plans[i],id=d.swap,key=button.closest("details").querySelector("select").value;
      if(!replacements(plan,id,s.school).includes(key))return;
      const old={ids:[...plan.ids],blocks:{...plan.blocks}};
      plan.ids.splice(plan.ids.indexOf(id),1,key);
      delete plan.blocks[id];
      if(s.school)plan.blocks[key]=freeBlocks(plan,key,s.school)[0];
      draw();
      const article=$(`[data-j-combination="${i}"]`);
      const note=document.createElement("div");
      note.className="student-help";
      note.tabIndex=-1;
      note.textContent=subjectNames[id]+"已換為"+subjectNames[key]+"。"+(s.school?"按校本表排到"+blockNames[plan.blocks[key]]+"。":"請核對新科目的欄次。");
      article.querySelector("h4").after(note);
      helpButton(note,"復原換科",()=>{
        Object.assign(plan,old);
        draw();
        guideFocus($(`[data-j-combination="${i}"] [data-j-block="${id}"]`));
      });
      return guideFocus(note);
    }
    if(d.jLocate)return guideFocus(button.closest("[data-j-combination]").querySelector(`[data-j-block="${d.jLocate}"]`));
    if(d.jPrint!==undefined)return printJunior(s);
    if(d.jStep){
      if(d.jStep!==s.step)changeStep(d.jStep);
      else root.closest("dialog").scrollTop=0;
      return;
    }
    if(d.jPortfolio!==undefined)return ctx.openPortfolio();
    if(d.jJump!==undefined){
      $("#jr-course-search").focus({preventScroll:true});
      $(".jr-reference").scrollIntoView({block:"start"});return;
    }
    if(d.jArrange!==undefined)return modify(button,()=>autoAssign(s.plans[d.jArrange],s.school),`[data-j-arrange="${d.jArrange}"]`);
    if(d.jBackup!==undefined)return showSuggestions($("[data-j-backup-options]"),s,0,null,adopt);
    if(d.jSuggest!==undefined)return showSuggestions($("[data-j-proposals]"),s,Number(d.jSuggest),courses.find(r=>r.code===s.target),adopt);
    if(d.jActivityMode!==undefined){
      ctx.visit.taskMode=ctx.visit.taskMode===1?2:1;
      changeStep("pick");
      $("[data-j-activity-mode]").focus();
      return;
    }
    if(d.jGrade==="1"||d.jGrade==="2"||d.jGrade==="3"&&!ctx.grade&&!ctx.isTeacher)return ctx.exploreYear(Number(d.jGrade));
    if(d.jGrade)return modify(button,()=>{s.grade=Number(d.jGrade);ctx.changeJuniorGrade(s.grade);},`[data-j-grade="${d.jGrade}"]`);
    if(d.jAll!==undefined){
      s.offered=false;
      if($("[data-j-offered]"))$("[data-j-offered]").checked=false;
      s.area=s.group=s.search=$("#jr-area").value=$("#jr-group").value=$("#jr-query").value="";
      refreshCards();$("#jr-query").focus();
    }
    if(d.jAdd){
      let message=toggleSubject(s.plans[d.jPlan],d.jAdd);
      if(message.startsWith("已加入")&&s.school){
        if(!s.school.slots[d.jAdd])message+="這份校本表未開辦此科，請另選科目或向老師確認。";
        if(s.plans[d.jPlan].ids.length>s.school.max)message+="已超出校本科數限制，請調整組合。";
      }
      autoAssign(s.plans[d.jPlan],s.school);
      const y=button.getBoundingClientRect().top;
      markPicks();
      const status=$("[data-j-message]");
      button.closest(".jr-actions").after(status);
      status.textContent=planNames[d.jPlan]+"組合　"+message;
      if(view().grade===3&&s.plans[d.jPlan].ids.length)helpButton(status,"下一步 · 查欄次",()=>{
        changeStep("compare");
        const card=$(`[data-j-combination="${d.jPlan}"]`);
        guideFocus(card.querySelector("[data-j-locate], [data-j-block]"));
      });
      root.closest("dialog").scrollTop+=button.getBoundingClientRect().top-y;
    }
    if(d.jExplore)return ctx.exploreAreas(subjects[d.jExplore].areas);
    if(d.jRemove){
      const i=button.closest("[data-j-combination]").dataset.jCombination;
      modify(button,()=>{toggleSubject(s.plans[i],d.jRemove);autoAssign(s.plans[i],s.school);},`[data-j-combination="${i}"] :is([data-j-remove],[data-j-ext])`);
    }
    if(d.jExample!==undefined){
      s.plans[0].ids=["bio","chem"];s.plans[1].ids=["bio","econ"];
      s.plans.forEach(p=>autoAssign(p,s.school));
      if(!choosing){s.target="JS1801";s.courseQuery="";}
      draw();$("[data-j-combination] [data-j-remove]").focus();
    }
    if(d.jExampleCourse){
      s.target=d.jExampleCourse;
      s.courseQuery=$("#jr-course-search").value="";updateCourses();
      $("[data-j-reference]").scrollIntoView({block:"nearest"});
    }
    if(d.jCourseDetail)return ctx.openCourse(Number(d.jCourseDetail));
    if(d.jHandover!==undefined&&ctx.store.shared)return ctx.handover();
    if(d.jReset!==undefined&&confirm("清除兩個選科組合、選科篩選、未套用的草稿和問題清單？已套用的校本表會保留。")){
      pair.length=0;ctx.visit.showAll=false;
      delete s.filters;
      Object.assign(s,newJunior(),{grade:ctx.grade && ctx.grade<=3?s.grade:3,school:s.school,gridDraft:null,gridNotice:""});
      changeStep(choosing?"pick":"intro");
      ctx.resetChoice();
    }
  };
  if(choosing&&ctx.state.fromFair){
    const id=ctx.state.fromFair;
    delete ctx.state.fromFair;
    focusSubject(id);
  }else draw();
}
