import{n as e,o as t,r as n}from"./application-plan-bEW2_oJD.js";import{r}from"./study-routes-Cm64kfsO.js";import{l as i,n as a,s as o,t as s}from"./study-search-Do2d56Nr.js";import{t as c}from"./student-help-C9Z2IETB.js";import{n as l}from"./interview-view-BWBoOuxh.js";function u(t){let i=r(t),[a,o]=t.sources.find(([,n])=>e(t)===`jupas`&&n.startsWith(`https://www.jupas.edu.hk/`))??t.sources.find(([,e])=>!e.startsWith(`https://portal.csdi.gov.hk/`))??t.sources[0];return`<p class="apply-route">${l(n(t))}${i===`申請途徑`?``:` · <b>${i}</b>`}
    <a href="${l(o)}" target="_blank" rel="noopener noreferrer">${l(a)} ↗</a></p>`}function d(n,r){let{rows:d,state:f}=r,p=f.applicationSearch??={...a(),channel:``},m=e=>n.querySelector(e),h=(e,t,n)=>`<label class="plan-field">${t}
    <select data-apply-filter="${e}"><option value="">全部</option>${n.map(([t,n])=>`<option value="${l(t)}" ${p[e]===t?`selected`:``}>${l(n)}</option>`).join(``)}</select>
  </label>`,g=[...new Set(d.map(e=>e.year||``))].sort().reverse().map(e=>[e||`unknown`,e||`學年待核實`]),_=[...new Set(d.map(e=>e.institution))].map(e=>[e,e]);n.innerHTML=`<form class="plan-card" autocomplete="off" data-apply-search>
    <label class="plan-field" for="apply-query">課程、編號或院校</label>
    <div class="apply-find"><input id="apply-query" type="search" maxlength="150" placeholder="例如 護理、JS3648、VTC" value="${l(p.query)}">
      <button class="cta small" type="submit">搜尋</button></div>
    <div class="plan-grid">${h(`channel`,`申請途徑`,Object.entries(t))}${h(`year`,`收生學年`,g)}</div>
    ${h(`institution`,`院校`,_)}
  </form>
  <div class="plan-row"><h3 tabindex="-1" role="status" data-apply-count></h3>
    <button type="button" class="path-text" data-apply-clear>清除搜尋及篩選</button></div>
  <p class="plan-note" data-apply-note></p>
  <p class="hint">請按入學年份到聯招或院校網站核對限期和遞交申請。</p>
  <div class="plan-list" data-apply-results></div>
  <button type="button" class="outline small" data-apply-more>再看 8 個課程</button>`;let v=m(`form`),y=m(`#apply-query`),b=m(`[data-apply-results]`),x=m(`[data-apply-count]`);function S(t=0){let n=p.channel?d.filter(t=>e(t)===p.channel):d,{hits:a,note:h}=s(n,p),g=m(`[data-apply-note]`);g.hidden=!h&&!!a.length,g.textContent=h||(a.length?``:`查無相符課程。可試用課程編號，或放寬篩選條件。`),x.textContent=`找到 ${a.length} 個課程選項`;let _=a.slice(t,p.limit).map(({row:e})=>`<article class="plan-card" data-apply-course="${e.index}">
      <span class="plan-tag">${l(e.year||`學年待核實`)}</span> <small>${l(e.level)} · ${l(e.institution)}</small>
      <h4 tabindex="-1">${l(o(e))}</h4>${u(e)}
      ${i(e,f)}
      <div class="plan-row">
        <button class="cta small" data-bookmark="${e.index}">${r.isSaved(e.index)?`查看清單`:`＋ 加入清單`}</button>
        <button class="outline small" data-admissions="${e.index}">入讀要求</button>
        <button class="back small" data-library="${e.index}">課程及面試</button>
      </div></article>`).join(``);t?b.insertAdjacentHTML(`beforeend`,_):b.innerHTML=_,m(`[data-apply-more]`).hidden=a.length<=p.limit,t&&c(b.children[t].querySelector(`h4`))}function C(){p.query=y.value;for(let e of v.querySelectorAll(`select`))p[e.dataset.applyFilter]=e.value;p.limit=8,S()}y.oninput=C,v.onchange=e=>{e.target!==y&&C()},v.onsubmit=e=>{e.preventDefault(),C(),c(x)},m(`[data-apply-clear]`).onclick=()=>{y.value=``;for(let e of v.querySelectorAll(`select`))e.value=``;C(),c(y)},m(`[data-apply-more]`).onclick=()=>{let e=p.limit;p.limit+=8,S(e)},S()}export{d as n,u as t};