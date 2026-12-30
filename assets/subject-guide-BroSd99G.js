import{t as e}from"./study-entry-CJiMTxL0.js";import{i as t,r as n}from"./interest-words-BeUNS9pP.js";import{a as r,o as i}from"./career-directory-D_dq39OJ.js";import{i as a,n as o,r as s,t as c}from"./study-preferences-HpyxLc4J.js";function l(e,t={}){let n=t.job?.trim(),o=a(e,t,n?i(n):null);for(let e of o)e.role??=r(e.row.index).roles[0];return o}function u(r,i){let{escapeHTML:a,state:d}=i,f=()=>({areas:[],skills:[],styles:[],job:``,year:``,level:``,limit:6}),p=d.match??=f();i.role&&Object.assign(p,{job:i.role,limit:6,show:!0,pendingAreas:null});let m=(e,t)=>t.map(([t,n])=>`<label class="plan-chip"><input type="checkbox" name="${e}" value="${a(t)}" ${p[e].includes(t)?`checked`:``}>${a(n)}</label>`).join(``),h=(e,t)=>t.map(t=>`<option value="${t}" ${p[e]===t?`selected`:``}>${t===`unknown`?`學年待核實`:t}</option>`).join(``);r.innerHTML=`<form class="plan-card guide" autocomplete="off">
    <h3>${[`想探索哪些大專課程？`,`你喜歡哪種活動？`,`哪些科目和工作會用到你的強項？`,`不同選科組合通往哪些課程？`,`哪些課程能延伸你的選修科？`,`哪些課程值得進一步核對成績？`,`哪個課程最符合你的報讀目標？`][i.grade??0]}</h3>
    ${p.pendingAreas?`<div class="plan-note" data-area-prompt>
      <b>已保留原來的搜尋條件</b><p>初中選科帶來的興趣方向 · ${p.pendingAreas.map(e=>a(c[e][0])).join(`、`)}</p>
      <div class="plan-row"><button class="outline small" type="button" data-area-choice="merge">加入這些興趣</button>
      <button class="back small" type="button" data-area-choice="keep">維持原有條件</button>
      <button class="back small" type="button" data-area-choice="new">清除舊條件，重新探索</button></div></div>`:``}
    <button type="button" class="path-text" data-planner="junior">${i.grade>=4?`重溫高中選修科`:`準備升中四？先認識高中選修科`} →</button>
    <p>可多選，亦可只填職業目標。選擇暫存於此分頁，可到「生涯檔案」手動儲存。</p>
    <fieldset><legend>感興趣的活動</legend>${m(`areas`,Object.entries(c).map(([e,t])=>[e,t[0]]))}</fieldset>
    <fieldset><legend>我擅長</legend>${m(`skills`,s.map((e,t)=>[t,e]))}</fieldset>
    <fieldset><legend>我喜歡的工作方式</legend>${m(`styles`,o.map((e,t)=>[t,e]))}</fieldset>
    <div class="plan-dates">
      <label class="plan-field">職業目標（選填）<input type="search" name="job" maxlength="70" id="guide-job" placeholder="例如 我想做護士、寫 code" value="${a(p.job)}"></label>
      <label class="plan-field">課程程度<select name="level"><option value="">全部程度</option>${h(`level`,[`學士`,`副學士`,`高級文憑`])}</select></label>
      <label class="plan-field">名錄學年<select name="year"><option value="">跨學年</option>${h(`year`,[`2027/28`,`2026/27`,`unknown`])}</select></label>
    </div>
    <div class="plan-row"><button class="cta small" data-guide-submit>探索合適課程 →</button><button class="back small" type="button" data-guide-clear>重新選擇</button></div>
    <details><summary>如何配對？</summary><p>有職業目標時，只選列有相關職業例子的課程。其餘按學科範疇配對，每項興趣計 5 分、強項 2 分、工作偏好 1 分。同分先顯示較新學年及不同學科。這是探索建議，並非性格測驗或取錄預測。</p></details>
    </form><section data-guide-results tabindex="-1" aria-label="建議課程"></section>`;let g=r.querySelector(`[data-guide-results]`);function _(e){let r=l(i.rows,p),{activity:o,negative:s}=t(p.job);g.innerHTML=`<h3>${r.length?`值得探索的課程 · `+r.length:`暫未有配對`}</h3>
    ${o?`<p>按「${a(o.label)}」尋找職業例子。</p>`:``}
    <p>${s?n:r.length?`入學資格須另用 DSE 配對及院校資料核對。`:`請先選擇興趣、強項或工作方式。已填職業目標可試縮短關鍵字或放寬學年及程度。`}</p>
    <div class="plan-grid">${r.slice(0,p.limit).map(({row:e,role:t,reasons:n})=>`<article class="plan-card" data-guide-result="${e.index}">
      <small>${a([e.institution,e.year||`學年待核實`,e.code].filter(Boolean).join(` · `))}</small>
      <h3>${a(e.title)}</h3>
      <p>${n.map(e=>`<span class="plan-tag">${a(e)}</span>`).join(` `)}</p>
      <p><strong>先試一試</strong>　${a(c[e.area][3])}</p>
      <div class="plan-row"><button class="outline small" data-guide-career="${a(t.title)}">了解${a(t.title)}</button>
      <button class="back small" data-guide-course>詳情</button><button class="back small" data-guide-path>路線</button>
      <button class="back small" data-guide-save>${i.isSaved(e.index)?`查看清單`:`＋ 收藏`}</button></div>
    </article>`).join(``)}</div>
    ${r.length>p.limit?`<button class="outline small" data-more-guide>查看更多課程</button>`:``}`,e&&(g.focus({preventScroll:!0}),g.scrollIntoView({block:`start`}))}let v=r.querySelector(`form`);v.oninput=()=>{let e=new FormData(v);Object.assign(p,{areas:e.getAll(`areas`),skills:e.getAll(`skills`).map(Number),styles:e.getAll(`styles`).map(Number),job:e.get(`job`),level:e.get(`level`),year:e.get(`year`),limit:6,show:!1}),g.replaceChildren()},v.onsubmit=e=>{e.preventDefault(),v.oninput(),p.show=!0,_(!0)},r.onclick=t=>{let n=t.target.closest(`button`);if(!n)return;let a=n.dataset,o=Number(n.closest(`[data-guide-result]`)?.dataset.guideResult);if(a.areaChoice)d.match=e(p,a.areaChoice),u(r,{...i,role:``});else{if(a.guideClear!==void 0&&(d.match=f(),u(r,{...i,role:``})),a.guideCareer&&i.openRole(o,a.guideCareer),a.guideCourse!==void 0&&i.openCourse(o),a.guidePath!==void 0&&i.openPath(o),a.guideSave!==void 0){if(i.isSaved(o))return i.openPlan(o);i.saveCourse(o)&&(n.textContent=`查看清單`)}if(a.moreGuide!==void 0){let e=p.limit;p.limit+=6,_(!1),g.querySelectorAll(`[data-guide-result]`)[e]?.querySelector(`button`)?.focus()}}},p.show&&_(!1)}export{l as n,u as t};