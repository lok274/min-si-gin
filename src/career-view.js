import { scheduleCaption } from "./interview-review.js";
import { catalogueRows } from "./course-library.js";
import { cohortLabel } from "./programmes.js";
import { profileFor, occupationIndex, matchRoles, roleSearch, careerLesson, englishTitle } from "./career-directory.js";

export { matchRoles, roleSearch, careerLesson };
const esc=value=>String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const caption=row=>[row.institution,row.code,cohortLabel(row),row.level].filter(Boolean).map(esc).join(" · ");
const badge=role=>role.gated?'<span class="regulated">另需核對資格</span>':"";
const summary=row=>`<p class="path-meta">${caption(row)}</p><h3>${esc(row.title)}</h3>`;
const compareTitle=n=>n>1?"比較兩項出路":"查看已選課程";
const careerNote="以下按課程名稱與學科整理，供探索職業方向。實際去向視乎專修、經驗及招聘要求，課程名稱本身不代表取得專業資格。";
function roleTitle(role) {
  const en=englishTitle(role);
  return `<div class="role-name"><strong>${esc(role.title)}</strong> ${badge(role)}</div>${en?`<span lang="en" class="role-en">${esc(en)}</span>`:""}`;
}

export function jobSearch(keyword) {
  return `<section class="job-picker" id="job-search">
    <div class="path-line"><label for="occupation">想做甚麼工作？</label>
      <button class="path-text" data-career-list>瀏覽職業一覽</button></div>
    <div class="path-line"><input id="occupation" type="search" autocomplete="off" enterkeyhint="search"
      placeholder="例如 護士、我鍾意寫 code" value="${esc(keyword)}" aria-describedby="catalog-count">
      <button class="path-text" data-job="">清空職業</button></div>
    <div class="job-hints" ${keyword?"hidden":""}>
      ${["護士","程式員","社工","設計師"].map(job=>`<button data-job="${job}">${job}</button>`).join("")}
    </div></section>`;
}
export function jobList(rows) {
  const jobs=occupationIndex(rows);
  const groups={};
  for(const job of jobs) for(const area of job.areas) (groups[area] ??= []).push(job);
  return `<p class="hint">按目前的課程及篩選條件列出 ${jobs.length} 個職業名稱。同一職業可見於不同範疇，選擇後會顯示所有符合條件的課程。</p>
    ${!jobs.length?'<button class="outline small" data-career-widen>清除其他條件</button>':""}
    ${Object.entries(groups).map(([group,roles])=>`<details class="job-group">
      <summary>${esc(group)} · ${roles.length}</summary>
      <div class="job-hints">${roles.map(r=>`<button data-job="${esc(r.title)}">${esc(r.title)}</button>`).join("")}</div>
      </details>`).join("")}`;
}
export function comparisonTray(list) {
  if(!list.length)return "";
  return `<div class="selection-line"><button class="outline small" data-career-compare>${compareTitle(list.length)} · ${list.length}/2</button>
    <button class="path-text" data-career-clear>清空比較</button></div>`;
}
export function profileView(index,list,keyword) {
  const row=catalogueRows[index], p=profileFor(index);
  if(!p) return '<p role="alert">這項課程未有出路資料，請先參閱院校資料。</p>';
  const selected=list.includes(index);
  const full=list.length===2 && !selected;
  const matches=keyword?matchRoles(index,keyword):[];
  const gated=p.roles.some(role=>role.gated);
  return `<article class="path-view">
    <header>${summary(row)}<p class="path-meta">${esc(p.field)} · ${esc(row.fundingInfo.label)}</p></header>
    <div class="selection-line">
      <button class="outline small" data-career-toggle="${index}" aria-pressed="${selected}" ${full?"disabled":""}>
        ${selected?"移出比較":full?"已選滿 2 項":"＋ 加入比較"}</button>
      ${list.length?`<button class="path-text" data-career-compare>${compareTitle(list.length)} · ${list.length}/2</button>`:""}
    </div>
    ${selected && list.length===1?'<p class="hint" role="status">已加入。關閉後再揀另一個課程，按「畢業出路」加入第二項。</p>':""}
    <p class="hint">${careerNote}</p>
    <div class="path-line role-heading"><h4>可以探索的職業</h4>
      <label>練習語言 <select class="select" id="career-lang"><option value="yue">廣東話</option><option value="cmn">普通話</option><option value="en">英文</option></select></label></div>
    ${p.roles.map((role,i)=>({role,i})).sort((a,b)=>Number(matches.includes(b.role))-Number(matches.includes(a.role))).map(({role,i})=>
      `<section class="role-detail ${matches.includes(role)?"job-match":""}">
        ${roleTitle(role)}
        <p>${esc(role.task)}</p>
        <button class="path-text" data-career-start="${index}" data-occupation="${i}" aria-label="用${esc(role.title)}練報讀動機">練報讀動機 →</button>
        ${row.intake||row.archived?"":`<button class="path-text" data-planner="role" data-index="${index}" data-occupation-title="${esc(role.title)}">工作與薪酬</button>`}
        <button class="path-text" data-career-related="${esc(role.title)}" aria-label="保留學年，按${esc(role.title)}搜尋全部課程">同職業課程</button>
      </section>`).join("")}
    <p class="hint">「同職業課程」保留所選學年，改用該職業取代其他搜尋條件。</p>
    ${gated?'<p class="path-warning">標示「另需核對資格」的職業可能涉及指定認可課程、實習、考試或註冊。請按下方連結核對所選課程是否符合要求。</p>':""}
    <section class="path-steps"><h4>${esc(row.level)}畢業後的選擇</h4><p>${esc(p.pathway)}</p>
    <h4>在校時試一試</h4><p>${esc(p.skill)}</p></section>
    <h4>查閱職業及升學資料</h4>
    <p class="hint">參考資料查閱日為 2026 年 12 月 26 日。職業及任務為探索示例，沒有引用個別課程的就業率。</p>
    <div class="path-sources">${p.sources.map(([label,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`).join("")}</div>
    <div class="selection-line">
      <button class="outline small" data-library="${index}">詳情及題庫</button>
      <button class="outline small" data-admissions="${index}">DSE 入讀要求</button>
    </div>
  </article>`;
}
export function comparisonView(list) {
  const [a,b]=list.map(index=>profileFor(index));
  const common=b?a.roles.filter(role=>b.roles.some(r=>r.title===role.title)):[];
  return `<section class="path-view">
    <p class="hint">${list.length<2?"返回搜尋，從另一課程的「畢業出路」加入第二項。":"對照兩個課程，再查看感興趣的工作。"} 比較只留在本分頁。</p>
    ${b?`<p class="path-steps">${common.length?"兩個課程都有的職業例子 · "+common.map(r=>esc(r.title)).join("、"):"兩組職業例子沒有重疊，可比較日常工作及所需訓練。"}</p>`:""}
    <div class="path-grid">${list.map((index,i)=>{
      const row=catalogueRows[index], p=profileFor(index);
      return `<article><div class="path-line"><strong>課程 ${i===0?"A":"B"}</strong><button class="path-text" data-career-remove="${index}" aria-label="移除${esc(row.title)}">移除</button></div>
        ${summary(row)}
        <p class="path-meta">${esc(row.fundingInfo.label)} · ${esc(scheduleCaption(row.schedule))}</p>
        <h4>職業方向</h4>
        ${p.roles.map(role=>`<div class="compare-role">${roleTitle(role)}<p>${esc(role.task)}</p></div>`).join("")}
        <h4>升學與入職</h4><p>${esc(p.pathway)}</p>
        <h4>可以先試</h4><p>${esc(p.skill)}</p>
        <button class="outline small" data-careers="${index}">查看出路及練習 →</button>
        </article>`;
    }).join("")}</div>
    <p class="hint">${careerNote}</p>
    <button class="cta small" data-action="close">返回搜尋</button>
  </section>`;
}
