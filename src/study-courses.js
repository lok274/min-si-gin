import {escapeHTML as esc} from "./interview-view.js";
import {courseLibrary} from "./course-library.js";
import {entryStage,estimateCost,funding,durationYears,levels,focusText,senior,adh,pathways,money,link} from "./study-routes.js";
import {evaluateDse,readGrades,labels} from "./dse.js";

const year=row=>row.year||"學年待核實";
const duration=row=>courseLibrary[row.index].duration||"年期待核實";
const topics=row=>courseLibrary[row.index].subjects.join("、");
export const courseName=row=>[row.code,row.title].filter(Boolean).join(" · ");
export const courseLine=row=>[row.institution,courseName(row),year(row),row.level].join(" · ");
export const yearReminder="名錄有 2027/28、2026/27 及未註明學年的資料。請核對你入學那一年的要求。";
export const courseButton=row=>`<button type="button" class="outline small" data-study-view="${row.index}">課程詳情</button>`;
export const goalButton=row=>`<button type="button" class="back small" data-study-check="${row.index}">核對 DSE 要求</button>`;
const compareButton=row=>`<button type="button" class="outline small" data-study-compare="${row.index}">加入比較</button>`;
const saveButton=row=>`<button type="button" class="cta small" data-study-save="${row.index}">＋ 收藏</button>`;

function route(row){
  const stage=entryStage(row);
  const channel=/名錄/.test(row.route)?"申請方法須向院校核實":row.route;
  return esc(stage==="申請途徑"?channel:stage+" · "+channel);
}
function courseHeader(row){
  const stage=entryStage(row);
  return `<div class="study-meta"><span class="plan-tag">${esc(row.level)}</span>
    ${esc(year(row))} · ${esc(row.fundingInfo.label)}
    ${stage!=="申請途徑"?`<b>${esc(stage)}</b>`:""}</div>
    <h4 tabindex="-1">${esc(courseName(row))}</h4><p>${esc(row.institution)} · ${esc(duration(row))}</p>`;
}

export function matchSummary(row,state){
  if(!state.dse?.checked)return "";
  const profile=readGrades(state.dse.input);
  if(profile.errors.length)return "";
  const {status,problems,missing,pending}=evaluateDse(row,profile);
  const gap=problems[0]||missing[0]||pending[0];
  return `<p class="study-verdict" data-study-status="${status}"><b>${labels[status]}</b>${gap?" · "+esc(gap):row.year?"。仍須核對其他入學條件。":"。學年未列明，請核對當屆招生及要求。"}</p>`;
}
export function studyCard(row,state,reasons=[]){
  return `<article class="plan-card" data-study-course="${row.index}">${courseHeader(row)}
    ${reasons.length?`<p class="hint">${esc(reasons.join("、"))}</p>`:""}
    <p>${esc(topics(row))}</p>
    ${matchSummary(row,state)}
    <div class="plan-row">${courseButton(row)}${compareButton(row)}${saveButton(row)}</div></article>`;
}

function requirements(row){
  return row.requirements.length?`<dl class="study-requirements">${row.requirements.map(([name,text])=>
    `<div><dt>${esc(name)}</dt><dd>${esc(text)}</dd></div>`).join("")}</dl>`:
    "<p>名錄未列明科目要求，請向院校核實。</p>";
}
function feeInfo(row){
  const fee=funding(row);
  return `<p><b>${esc(row.fundingInfo.label)} · ${fee.amount?"參考學費 "+money(fee.amount):"實付學費待核實"}</b></p>
    <p>${esc(fee.note)}</p>${link(fee.source)}`;
}
export function compareCourses(rows,state){
  if(!rows.length)return "";
  const remove=row=>`<button type="button" class="back small" data-study-remove="${row.index}">移出比較</button>`;
  if(rows.length===1)return `<section class="plan-note"><h4 tabindex="-1">已選 1 個課程</h4>
    <p>${esc(courseLine(rows[0]))}</p>
    <div class="plan-row">${remove(rows[0])}<button class="outline small" data-study-find>再找一個比較</button></div></section>`;
  const line=(label,show)=>`<div class="study-line"><h5>${label}</h5>${rows.map(row=>`<div>${show(row)}</div>`).join("")}</div>`;
  return `<details open class="study-compare plan-card">
    <summary>比較兩個課程</summary>
    ${line("課程及學年",row=>`<b>${esc(courseName(row))}</b><p>${esc(row.institution)}</p>${esc(year(row))} · ${esc(row.level)}<br>${remove(row)}`)}
    ${line("學習內容例子",row=>esc(topics(row)))}
    ${line("修業期及申請途徑",row=>`${esc(duration(row))}<br>${route(row)}`)}
    ${line("科目要求",row=>requirements(row)+matchSummary(row,state))}
    ${line("學費及資助",feeInfo)}
    <p class="hint">每個學年的要求和學費都可能有變。符合科目要求不保證取錄。</p>
    ${line("再了解",row=>`<div class="plan-row">${courseButton(row)}${saveButton(row)}</div>`)}
  </details>`;
}

export function renderCourse(root,row,state,fees){
  const fee=funding(row);
  const draft=(state.costs??=new Map()).get(row.index)??{years:durationYears(duration(row)),annual:fee.amount??""};
  const sources=[...row.sources,...(row.review?.sources??[])];
  const unique=[...new Map(sources.map(pair=>[pair[1],pair])).values()];
  root.innerHTML=`<button type="button" class="path-text" data-study-back>← 返回${esc(state.returnLabel)}</button>
    <article data-study-detail="${row.index}" class="plan-list">
      <section class="plan-card">
        ${courseHeader(row)}
        <p><b>學習內容例子</b>　${esc(topics(row))}</p>
        <div class="plan-row">${saveButton(row)}${compareButton(row)}${goalButton(row)}
          <button class="path-text" type="button" data-study-pair-link hidden>查看比較</button></div>
      </section>
      <section class="plan-card"><h4>入學要求</h4>
        ${matchSummary(row,state)}${requirements(row)}
        ${[...new Set([...row.notes,row.review?.note].filter(Boolean))].map(note=>`<p>${esc(note)}</p>`).join("")}
        <p class="hint">符合科目要求不保證取錄。請核對報讀學年的最新公布。</p>
        <div class="study-links">${unique.map(link).join("")}</div>
      </section>
      <section class="plan-card"><h4 tabindex="-1" data-study-fees>途徑及學費</h4>
        <p>${route(row)} · ${esc(duration(row))}</p>
        ${row.level==="學士"?"":`<p>畢業後可另行申請銜接相關學士課程，院校會審核成績及可轉移學分。${link(senior)}</p>`}
        ${feeInfo(row)}
        <details ${fees?"open":""}><summary>試算全期學費</summary>
          <div class="plan-grid">
            <label class="plan-field">年數<input type="text" inputmode="decimal" id="study-years" maxlength="4" autocomplete="off" value="${esc(draft.years)}"></label>
            <label class="plan-field">每年實付學費（港元）<input type="text" inputmode="numeric" id="study-annual" maxlength="7" autocomplete="off" value="${esc(String(draft.annual))}"></label>
          </div>
          <output class="plan-note" for="study-years study-annual"></output>
          <p class="hint">假設每年學費相同，未計加幅、雜費及生活費。已扣資助的學費不用再扣。</p>
        </details>
      </section>
    </article><button type="button" class="outline small" data-study-back>返回${esc(state.returnLabel)}</button>`;
  const calculate=()=>{
    const cost=estimateCost(draft.years,draft.annual);
    root.querySelector("output").textContent=cost===null?"請填年數（最多 12 年，可填 0.5 年）及每年學費整數。":"全期學費約 "+money(cost);
  };
  for(const key of ["annual","years"])root.querySelector("#study-"+key).oninput=event=>{
    draft[key]=event.target.value;
    state.costs.set(row.index,draft);
    calculate();
  };
  calculate();
}

export function routes(rows){
  return `<h3>比較升學途徑</h3>
    <div class="plan-list">${levels.map(level=>`<section class="plan-card"><h4>${level}</h4><p>${focusText[level]}</p>
      <button class="outline small" data-study-level="${level}">找${level}課程（${rows.filter(r=>r.level===level).length}）</button></section>`).join("")}</div>
    <h4>讀完副學士或高級文憑，可以升讀學士嗎？</h4>
    <p>可以另行申請。院校會評估成績、先修科及可轉移學分，未必能直接升讀三年級。</p>
    <h4>在哪裏申請？</h4>
    <p>聯招課程經大學聯招（JUPAS）申請。其他課程須核對院校或職訓局的申請平台及截止日期。</p>
    <div class="study-links">${[adh,senior,pathways].map(link).join("")}</div>`;
}
