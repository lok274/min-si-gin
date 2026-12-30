import {applicationChannel,applicationRoute,channels} from "./application-plan.js";
import {entryStage} from "./study-routes.js";
import {courseName,matchSummary} from "./study-courses.js";
import {findCourses,newSearch} from "./study-search.js";
import {guideFocus} from "./student-help.js";
import {escapeHTML as esc} from "./interview-view.js";

export function applicationInfo(row){
  const stage=entryStage(row);
  const [name,url]=row.sources.find(([,url])=>applicationChannel(row)==="jupas"&&url.startsWith("https://www.jupas.edu.hk/"))
    ??row.sources.find(([,url])=>!url.startsWith("https://portal.csdi.gov.hk/"))??row.sources[0];
  return `<p class="apply-route">${esc(applicationRoute(row))}${stage==="申請途徑"?"":` · <b>${stage}</b>`}
    <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)} ↗</a></p>`;
}

export function renderApplicationSearch(root,ctx){
  const {rows,state}=ctx;
  const search=state.applicationSearch??={...newSearch(),channel:""};
  const get=q=>root.querySelector(q);
  const field=(key,name,options)=>`<label class="plan-field">${name}
    <select data-apply-filter="${key}"><option value="">全部</option>${options.map(([value,label])=>
      `<option value="${esc(value)}" ${search[key]===value?"selected":""}>${esc(label)}</option>`).join("")}</select>
  </label>`;
  const years=[...new Set(rows.map(r=>r.year||""))].sort().reverse().map(y=>[y||"unknown",y||"學年待核實"]);
  const institutions=[...new Set(rows.map(r=>r.institution))].map(i=>[i,i]);
  root.innerHTML=`<form class="plan-card" autocomplete="off" data-apply-search>
    <label class="plan-field" for="apply-query">課程、編號或院校</label>
    <div class="apply-find"><input id="apply-query" type="search" maxlength="150" placeholder="例如 護理、JS3648、VTC" value="${esc(search.query)}">
      <button class="cta small" type="submit">搜尋</button></div>
    <div class="plan-grid">${field("channel","申請途徑",Object.entries(channels))}${field("year","收生學年",years)}</div>
    ${field("institution","院校",institutions)}
  </form>
  <div class="plan-row"><h3 tabindex="-1" role="status" data-apply-count></h3>
    <button type="button" class="path-text" data-apply-clear>清除搜尋及篩選</button></div>
  <p class="plan-note" data-apply-note></p>
  <p class="hint">請按入學年份到聯招或院校網站核對限期和遞交申請。</p>
  <div class="plan-list" data-apply-results></div>
  <button type="button" class="outline small" data-apply-more>再看 8 個課程</button>`;
  const form=get("form"),query=get("#apply-query"),results=get("[data-apply-results]"),count=get("[data-apply-count]");
  function draw(start=0){
    const pool=search.channel?rows.filter(row=>applicationChannel(row)===search.channel):rows;
    const {hits,note}=findCourses(pool,search);
    const hint=get("[data-apply-note]");
    hint.hidden=!note&&!!hits.length;
    hint.textContent=note||(!hits.length?"查無相符課程。可試用課程編號，或放寬篩選條件。":"");
    count.textContent=`找到 ${hits.length} 個課程選項`;
    const html=hits.slice(start,search.limit).map(({row:r})=>`<article class="plan-card" data-apply-course="${r.index}">
      <span class="plan-tag">${esc(r.year||"學年待核實")}</span> <small>${esc(r.level)} · ${esc(r.institution)}</small>
      <h4 tabindex="-1">${esc(courseName(r))}</h4>${applicationInfo(r)}
      ${matchSummary(r,state)}
      <div class="plan-row">
        <button class="cta small" data-bookmark="${r.index}">${ctx.isSaved(r.index)?"查看清單":"＋ 加入清單"}</button>
        <button class="outline small" data-admissions="${r.index}">入讀要求</button>
        <button class="back small" data-library="${r.index}">課程及面試</button>
      </div></article>`).join("");
    if(start)results.insertAdjacentHTML("beforeend",html);
    else results.innerHTML=html;
    get("[data-apply-more]").hidden=hits.length<=search.limit;
    if(start)guideFocus(results.children[start].querySelector("h4"));
  }
  function update(){
    search.query=query.value;
    for(const select of form.querySelectorAll("select"))search[select.dataset.applyFilter]=select.value;
    search.limit=8;
    draw();
  }
  query.oninput=update;
  form.onchange=e=>{if(e.target!==query)update();};
  form.onsubmit=e=>{e.preventDefault();update();guideFocus(count);};
  get("[data-apply-clear]").onclick=()=>{
    query.value="";
    for(const select of form.querySelectorAll("select"))select.value="";
    update();
    guideFocus(query);
  };
  get("[data-apply-more]").onclick=()=>{
    const start=search.limit;
    search.limit+=8;
    draw(start);
  };
  draw();
}
