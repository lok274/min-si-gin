import{n as e}from"./interview-view-CwEyemst.js";import{t}from"./student-help-C9Z2IETB.js";import{a as n,p as r}from"./classroom-CUbkxwun.js";import{F as i,G as a}from"./course-library-B5pRKSZO.js";import{t as o}from"./dse-view-DOfMZFx5.js";import{a as s,i as c,n as l,r as u,s as d,t as f}from"./study-plan-DVsHTa9U.js";import{a as p,c as m,d as h,f as g,i as _,l as v,n as y,o as b,r as x,u as S}from"./study-search-D5GrWsN-.js";import{a as C,o as w,r as T,s as E}from"./dse-D-Li72mA.js";/* empty css            */var D={first:`首選`,backup:`後備`},O={reason:[`選擇原因及疑問`,`例如 我喜歡照顧別人，想知道兩個課程各有多少實習時間。`],action:[`下一步行動`,`例如 星期五前到院校網站核對指定選修科，再請老師一起看看。`]};function k(e){let t=e.dse?.input;if(!t||E(t).errors.length)return``;let n=C(t);if(!n.length)return``;let r=e.goals??={};return`<details class="plan-card study-goals">
    <summary>對照預計成績與目標</summary>
    <p class="hint">只在本分頁顯示。配對課程時只用預計成績。</p>
    <div class="plan-grid">${n.map(([e,t])=>{let n=e===`csd`?[`達標`,`未達標`]:T;return`<label class="plan-field">${w[e]}　預計 ${t} → 目標
        <select data-study-mark="${e}" autocomplete="off"><option value="">未填</option>
        ${n.map(t=>`<option ${r[e]===t?`selected`:``}>${t}</option>`).join(``)}</select>
      </label>`}).join(``)}</div>
  </details>`}function A(t,r){let i=document.createElement(`article`);i.className=`lesson-print study-sheet`;let a=(t,n)=>`<section><h2>${t}</h2><p>${e(n.trim()||`　`)}</p></section>`,o=e=>b(r.get(e)),s=t.saved.filter(e=>e!==t.first&&e!==t.backup);i.innerHTML=`<h1>面試見　中五升學計劃</h1>
    ${Object.entries(D).map(([e,n])=>a(n,t[e]===null?``:o(t[e]))).join(``)}
    ${Object.entries(O).map(([e,[n]])=>a(n,t[e])).join(``)}
    <p>回顧日期　${e(t.day||`＿＿＿＿＿＿`)}　　${t.done?`已完成行動`:`□ 已完成行動`}</p>
    <p>請核對入學學年的課程內容、指定科目、學費和申請日期。</p>
    ${s.length?`<h2>其他收藏</h2><ol>${s.map(t=>`<li>${e(o(t))}</li>`).join(``)}</ol>`:``}`,n(i)}function j(n,r){let{rows:o,byIndex:l,state:d,shared:h}=r,g=s(o,h),_=e=>n.querySelector(e),y=e=>{_(`[data-study-feedback]`).textContent=e};function x(){let t=d.plan,r=n=>`<label class="plan-field">${O[n][0]}
      <textarea rows="2" maxlength="300" data-study-field="${n}" autocomplete="off" placeholder="${e(O[n][1])}">${e(t[n])}</textarea></label>`;n.innerHTML=`<div class="plan-list study-worksheet">
      <section class="plan-card">
        <h3 tabindex="-1">我的升學目標</h3>
        <div data-study-targets></div>
        <div class="plan-row"><button class="cta small" data-study-compare-goals hidden>比較首選和後備</button>
          <button class="outline small" data-study-find>找更多課程</button>
          ${h?``:`<button type="button" class="path-text" data-study-copy="load">載入已儲存計劃</button>`}</div>
      </section>
      <section>
        <h3 data-study-saved-title tabindex="-1">我的收藏</h3>
        <div class="plan-list" data-study-saved></div>
      </section>
      ${k(d)}
      <section class="plan-card">
        ${r(`reason`)}${r(`action`)}
        <div class="plan-row">
          <label class="plan-field">回顧日期<input type="date" min="2000-01-01" max="2099-12-31" data-study-day value="${e(t.day)}" autocomplete="off"></label>
          <span data-study-countdown></span>
          <label class="plan-chip"><input type="checkbox" data-study-done>已完成行動</label>
        </div>
      </section>
      <section class="plan-card">
        <h3>保留計劃</h3>
        <p>${h?`共用模式只保留本分頁內容，交機前可先列印。`:`只儲存收藏、目標及行動。成績、等級目標、搜尋和比較不會儲存。更改後請再次儲存。`}</p>
        <div class="plan-row">
          ${h?``:`<button class="cta small" data-study-copy="save">儲存到這部裝置</button>`}
          <button class="outline small" data-study-copy="print">列印或另存 PDF</button>
          ${h?``:`<button class="back small" data-study-copy="remove">刪除已儲存計劃</button>`}
        </div>
        <p data-study-feedback role="status" tabindex="-1"></p>
      </section>
    </div>`,S();for(let e of n.querySelectorAll(`[data-study-mark]`))e.onchange=()=>{d.goals[e.dataset.studyMark]=e.value};let o=_(`[data-study-day]`),s=_(`[data-study-done]`);function c(){s.disabled=!t.action.trim(),s.checked=t.done,_(`[data-study-countdown]`).textContent=a(t.day)?i(t.day):``,y(``)}for(let e of n.querySelectorAll(`textarea`))e.oninput=()=>{e.dataset.studyField===`action`&&(t.done=!1),t[e.dataset.studyField]=e.value,c()};o.oninput=()=>{t.day=o.value,c()},s.onchange=()=>{t.done=s.checked,c()},c()}function S(){let t=d.plan,n=Object.entries(D);_(`[data-study-compare-goals]`).hidden=t.first===null||t.backup===null,_(`[data-study-targets]`).innerHTML=n.map(([n,r])=>`<p><b>${r}</b>　${t[n]===null?`未選擇`:e(b(l.get(t[n])))}</p>`).join(``),_(`[data-study-saved]`).innerHTML=t.saved.map(r=>{let i=l.get(r);return`<article class="plan-card" data-study-choice="${r}"><h4>${e(b(i))}</h4>
        ${v(i,d)}
        <div class="plan-row">
          ${n.map(([e,n])=>`<button class="outline small" data-study-goal="${e}" aria-pressed="${t[e]===r}">${t[e]===r?`取消`:`設為`}${n}</button>`).join(``)}
          ${p(i)}${m(i)}<button class="back small plan-remove" data-study-forget>移除收藏</button>
        </div></article>`}).join(``)||`<p class="plan-note">在「課程探索」或 DSE 配對結果按「＋ 收藏」，再選首選和後備。</p>`,y(``),r.sync()}n.onclick=e=>{let n=e.target.closest(`button`);if(!n)return;let{studyGoal:r,studyForget:i,studyCopy:a}=n.dataset,o=d.plan,s=Number(n.closest(`[data-study-choice]`)?.dataset.studyChoice);if(r){let e=r===`first`?`backup`:`first`;return o[r]!==null&&o[r]!==s&&!confirm(o[e]===s?`交換首選和後備？`:`更改`+D[r]+`？原有課程會保留在收藏。`)?void 0:(c(o,r,s),S(),t(_(`[data-study-choice="${s}"] [data-study-goal="${r}"]`)))}if(i!==void 0)return(o.first===s||o.backup===s)&&!confirm(`移除這個收藏？對應的升學目標也會清除。`)?void 0:(u(o,s),S(),t(_(`[data-study-saved-title]`)));if(!a)return;let p=_(`[data-study-day]`);if(![`print`,`save`].includes(a)||p.reportValidity()){if(a===`print`)return A(o,l);if(!h)try{if(a===`load`){let e=g.load();return confirm(`載入這部裝置的中五升學計劃？`+(f(o)?`現時的收藏、目標及行動會被取代。`:``))?(d.plan=e,x(),t(_(`h3`))):void 0}if(a===`save`){if(!f(o))return y(`請先收藏課程或寫下計劃。`);g.save(o,confirm)&&y(`已儲存在這個瀏覽器。更改後請再次儲存。`)}a===`remove`&&g.remove(confirm)&&y(`已刪除本機副本。本分頁的計劃仍然保留。`)}catch(e){y(e.message),t(_(`[data-study-feedback]`))}}},x()}var M={dse:`DSE 配對`,routes:`升學途徑`,plan:`我的計劃`};function N(n,i){let{rows:a,tab:s,state:c,shared:u,visit:f}=i,p=new Map(a.map(e=>[e.index,e])),m=c.pair??=[];c.plan??=l(),c.mode??=`dse`;let v=e=>n.querySelector(e),b=n.closest(`dialog`),C=s===`dse`;n.innerHTML=`<nav class="study-tabs" aria-label="中五">${Object.entries(d).map(([e,t])=>`<button type="button" data-study-tab="${e}" ${e===s?`aria-current="page"`:``}>${t}</button>`).join(``)}</nav>
    <div class="study-panel">
      <div data-study-base>
        <nav class="study-modes" aria-label="升學規劃">${Object.entries(M).map(([e,t])=>!C&&e!==`plan`?``:`<button type="button" class="path-text" data-study-mode="${e}">${t}${e===`plan`?`<span data-study-total></span>`:``}</button>`).join(``)}</nav>
        <div data-study-body></div>
      </div>
      <div data-study-course-panel hidden></div>
      ${u?`<button type="button" class="outline small" data-study-end>清除並交機</button>`:``}
    </div>`;let w=v(`[data-study-base]`),T=v(`[data-study-course-panel]`),E=v(`[data-study-body]`),D=e=>c.plan.saved.includes(e),O,k;function A(){v(`[data-study-total]`).textContent=c.plan.saved.length?`（${c.plan.saved.length}）`:``;let e=v(`[data-study-pair]`);e&&e.dataset.pair!==m.join()&&(e.dataset.pair=m.join(),e.innerHTML=_(m.map(e=>p.get(e)),c));for(let e of n.querySelectorAll(`[data-study-save],[data-dse-save]`)){let{studySave:t,dseSave:n}=e.dataset;e.textContent=D(Number(t??n))?`查看計劃`:`＋ 收藏`}for(let e of n.querySelectorAll(`[data-study-compare]`)){let t=m.includes(Number(e.dataset.studyCompare));e.setAttribute(`aria-pressed`,String(t)),e.textContent=t?`取消比較`:m.length===2?`更換比較課程`:`加入比較`}let t=T.querySelector(`[data-study-pair-link]`);t&&(t.hidden=!m.length)}function N(e){if(p.has(e)&&!D(e)){if(c.plan.saved.length>=50)return alert(`最多收藏 50 個課程。請先在「我的計劃」移除部分收藏。`);c.plan.saved.push(e),A(),b.querySelector(`[data-plan-feedback]`).textContent=`已收藏到「我的計劃」，共 ${c.plan.saved.length} 個課程。`}}function P(e,n=!1,r=document.activeElement){p.has(e)&&(k={button:r,scroll:b.scrollTop,compare:r?.dataset.compareOpen},c.returnLabel=C?M[c.mode]:d.match,f.detail=e,w.hidden=!0,T.hidden=!1,S(T,p.get(e),c,n),A(),n?t(v(`[data-study-fees]`)):(b.scrollTop=0,T.querySelector(`h4`).focus({preventScroll:!0})))}function F(){delete f.detail,w.hidden=!1,T.hidden=!0,T.replaceChildren(),b.scrollTop=k.scroll;let e=k.compare===void 0?k.button:v(`[data-compare-open="${k.compare}"]`);(e?.isConnected&&w.contains(e)?e:v(`[data-study-tab][aria-current]`)).focus({preventScroll:!0})}function I(e,t=null){if(Object.hasOwn(M,e)){if(c.mode=e,t!==null&&(c.target=t,c.retarget=!0),!C)return i.open(`dse`);delete f.detail,T.hidden=!0,T.replaceChildren(),w.hidden=!1,b.scrollTop=0,v(`[data-study-mode="${e}"]`).focus({preventScroll:!0}),R()}}function L(){if(!C){T.hidden||F();let e=v(`[data-study-pair]`),n=e.querySelector(`details`);n&&(n.open=!0);let r=e.querySelector(`summary,h4`);return t(r||v(`#study-query`))}return c.openPair=!0,i.open(`match`)}function R(){O=null;for(let e of n.querySelectorAll(`[data-study-mode]`))C&&e.dataset.studyMode===c.mode?e.setAttribute(`aria-current`,`page`):e.removeAttribute(`aria-current`);E.replaceChildren(),E.onclick=null;let i={state:c,rows:a,byIndex:p,sync:A,shared:u};if(!C)x(E,i),c.openPair&&(delete c.openPair,L());else if(c.mode===`routes`)E.innerHTML=h(a);else if(c.mode===`plan`)j(E,i);else{E.innerHTML=`<div class="study-intro"><h3>用預計成績配對課程</h3>${r(`dse`)}</div>
        <p>先填一科，再按「配對課程」。</p><p class="hint">${g}</p>
        <div data-study-marks></div>`;let n=c.retarget;delete c.retarget,O=o(v(`[data-study-marks]`),{state:c,rows:a,visit:f,escapeHTML:e,grade:5,studyPair:m,index:c.target??null,resume:!n,isSaved:D,saveCourse:N,openPlan:()=>I(`plan`),openCourse:(e,t)=>P(e,!1,t),openPath:(e,t)=>P(e,!0,t),resetDse(){delete c.target,delete c.goals,R(),t(v(`#dse-zh`))}}),n&&c.dse.checked&&t(v(`#dse-heading`))}A()}n.addEventListener(`focusin`,e=>{e.target.matches(`[data-study-field]`)&&e.target.closest(`label`).scrollIntoView({block:`nearest`,behavior:`instant`})}),n.addEventListener(`click`,e=>{let n=e.target.closest(`button`);if(!n)return;let r=n.dataset;if(r.dseSave===void 0&&(b.querySelector(`[data-plan-feedback]`).textContent=``),r.studyEnd!==void 0)return i.handover();if(r.studyTab)return r.studyTab===s?(T.hidden||F(),b.scrollTop=0,n.focus({preventScroll:!0})):i.open(r.studyTab);if(r.studyMode)return I(r.studyMode);if(r.studyFind!==void 0)return C?i.open(`match`):t(v(`#study-query`));if(r.studyLevel)return c.search={...y(),level:r.studyLevel},i.open(`match`);if(r.studyBack!==void 0)return F();if(r.studyPairLink!==void 0)return L();if(r.studyCompareGoals!==void 0){let e=[c.plan.first,c.plan.backup];return e.includes(null)||m.some(t=>!e.includes(t))&&!confirm(`用首選和後備取代正在比較的課程？收藏會保留。`)?void 0:(m.splice(0,m.length,...e),L())}if(r.studyView!==void 0)return P(Number(r.studyView),!1,n);if(r.studyCheck!==void 0)return I(`dse`,Number(r.studyCheck));if(r.studySave!==void 0){let e=Number(r.studySave);return D(e)?I(`plan`):N(e)}if(r.studyCompare!==void 0||r.studyRemove!==void 0){let e=Number(r.studyCompare??r.studyRemove);if(m.includes(e))m.splice(m.indexOf(e),1);else if(m.length<2)m.push(e);else return L();if(A(),O?.(),m.length===2||r.studyRemove!==void 0)return L();n.scrollIntoView({block:`nearest`,behavior:`instant`})}}),R(),i.resume&&p.has(f.detail)&&P(f.detail)}export{N as renderStudy};