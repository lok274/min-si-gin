import{d as e,r as t}from"./course-library-DyD17Hxt.js";import{t as n}from"./career-directory-Uy3pikNb.js";import{n as r,o as i}from"./short-practice-CTfZAVB4.js";import{a,c as o,l as s,n as c,r as l,t as u}from"./progress-data-CKflU8xR.js";import{f as d,m as f,u as p,x as m,y as h}from"./interview-review-C1e1ITxn.js";import{n as g}from"./interview-view-Br8x1CGL.js";var _=e=>[e.code,e.title,e.institution,e.year||`學年待核實`].filter(Boolean).join(` · `);function v(e){let{lesson:t,position:r}=c(e);return r<0?t:n(t.course,r,t.lang)}function y({title:e,topic:t,tip:n,label:r,movement:a,ratings:o}){let s=o.slice(0,5).reverse().map((e,t)=>`<span class="pg-mark pg-mark-${e}" aria-label="第 ${t+1} 次${e===2?`已做到`:`想加強`}">${e===2?`✓`:`練`}</span>`).join(``);return`<article class="pg-skill">
    <h4>${e}　<small>${r}${a?` · `+a:``}</small></h4>
    <div class="pg-track" role="group" aria-label="${e}最近五次已填自評，由舊到新">${s||`<small>在面試報告加入自評</small>`}</div>
    <p>${n}</p><button class="path-text" data-pg-train="${t}">練習${i[t]} →</button>
  </article>`}function b(n,b){let x=b.state.progress??=l(),S=e=>t.find(t=>f(t)===e),C=e=>t[e],w=()=>o(x.history),T=x.history[0]?.ref??x.stars[0],E=T?c(T).lesson:null,D=b.rows.find(e=>e.index===b.index),O=S(x.target)??D??C(E?.course)??C(b.store.records.keys().next().value)??b.rows[0],k=b.visit.training??={},A=k.tab??`skills`,j=k.lang??E?.lang??`yue`,M={skills:`能力與練習`,stars:`收藏題目`,history:`練習紀錄`,count:`面試倒數`},N=e=>n.querySelector(e),P=()=>[...b.store.records].filter(([,e])=>e.stage<4&&h(e.date)&&d(e.date)>=0).sort((e,t)=>e[1].date.localeCompare(t[1].date));function F(e){return e.map(e=>`<option value="${e.index}" ${e.index===O.index?`selected`:``}>${g(_(e))}</option>`).join(``)}function I(){return`<label class="plan-field pg-search">找練習課程<input type="search" data-pg-filter placeholder="輸入課程編號、名稱或院校"></label>
      <small class="pg-search" data-pg-results role="status">使用中 · ${g(_(O))}</small>
      <label class="plan-field">練習課程<select data-pg-course>${F(b.rows.includes(O)?b.rows:[O,...b.rows])}</select></label>
      <label class="plan-field">練習語言<select data-pg-lang>${Object.entries(e).map(([e,t])=>`<option value="${e}" ${e===j?`selected`:``}>${t}</option>`).join(``)}</select></label>`}function L(){let e=w(),t=[null,`intro`,`experience`,`study-plan`,`experience`,`scenario`,`scenario`][b.grade];t&&e.sort((e,n)=>Number(n.topic===t)-Number(e.topic===t));let n=e.filter(e=>e.latest===1);return`<section class="plan-card">
      <h3>${n.length?`按最近自評，先練`+n.map(e=>e.title).join(`、`):`今日想練哪一項？`}</h3>
      ${b.grade?`<p class="plan-note">${[``,`由一件喜歡的小事練習介紹自己。`,`分享一次科目活動，講出自己的強項。`,`講清楚選科理由和後備打算。`,`從自我介紹或個人經歷開始，講出你做過的一步。`,`練習報讀動機，用實例回應學科情境。`,`先按面試倒數安排練習。完整面試後重答材料分析或小組討論。`][b.grade]}</p>`:``}
      <p>短練或完整面試後，在報告「保留今次練習」選擇自評，按「加入練習紀錄」。</p>
      <div class="pg-settings">${I()}</div>
      <p class="hint">每項顯示最近五次有填寫的自評，從左到右由舊到新。✓ 已做到，練 想加強。只比較本人填寫的結果，並無自動評分。</p>
      <div class="plan-grid">${[...n,...e.filter(e=>e.latest!==1)].map(y).join(``)}</div>
      <button class="back small" data-quick="${O.index}">其他短練主題</button>
    </section>`}function R(){return`<h3>收藏題目 · ${x.stars.length} / 24</h3>
      <p>在練習報告展開「收藏主題，稍後重練」，可保留首輪題目。追問會隨新回答改變。</p>
      <div class="plan-grid">${x.stars.map((t,n)=>{let r=v(t);return`<article class="plan-card">
          ${r?`<small>${g(_(C(r.course)))}</small>
          <h4>${i[r.short.topic]} · ${e[r.lang]}${r.timeLimit?` · `+r.timeLimit+` 秒`:``}</h4>
          <p>${g(r.short.prompt)}</p>
          <button class="outline small" data-pg-repeat="${n}">重練這題</button>`:`<p>題庫已更新，請重新選題。</p>`}
          <button class="back small plan-remove" data-pg-remove="${n}">移除收藏</button></article>`}).join(``)||`<button class="outline small" data-pg-tab="skills">先選一項練習</button>`}</div>`}function z(){return`<h3>練習紀錄 · ${x.history.length} / 40</h3>
      <p>最新加入的紀錄在最前，只保留最近 40 次。數字是首輪已回答題數，包含選擇題。</p>
      <div class="plan-list">${x.history.map((t,n)=>{let{lesson:r}=c(t.ref),a=t.ratings.map((e,t)=>e?u[t][0]+(e===1?`想加強`:`已做到`):``).filter(Boolean);return`<article class="plan-card">
          <small>${t.day} · ${t.short?`短練 · `+i[r.short.topic]:`完整面試`} · ${e[r.lang]}</small>
          <h4>${g(_(C(r.course)))}</h4>
          <p>已回答 ${t.count} / ${t.total} 題　${a.join(`、`)||`未自評`}</p>
          <button class="outline small" data-pg-again="${n}">再練${i[r.short.topic]}</button>
          <button class="back small plan-remove" data-pg-delete="${n}">刪除紀錄</button></article>`}).join(``)||`<p class="plan-note">尚未加入紀錄。請在練習報告按「加入練習紀錄」。</p>`}</div>`}function B(){let e=m(),t=P(),n=s(x.date,e);return`<section class="plan-card">
      <h3>我的面試 · ${p(x.date,e)}</h3>
      <p>按香港日期倒數。每次準備一個面試，請依個人通知填寫日期。</p>
      ${t.length?`<details open><summary>沿用我的清單已填日期</summary>
        ${t.map(([e,t])=>`<p><button class="path-text" data-pg-import="${e}">${t.date} · ${g(_(C(e)))}</button></p>`).join(``)}
        <small>會帶入課程及日期，不會修改原有清單。改期後請再帶入。</small></details>`:``}
      <div class="pg-settings">${I()}</div>
      <label class="plan-field">獲邀面試日期<input type="date" min="2000-01-01" max="2099-12-31" data-pg-date value="${x.date}"></label>
      <p class="hint">轉換課程會重設日期及清單，改期會重排每日任務。</p>
      ${n.length?`<h4>每日任務 · 由今日起顯示最多七日</h4>
      ${n.map(({day:e,left:t,task:n,topic:r},a)=>`<div class="pg-task">
        <small>${e} · ${a===0?`今日　`:``}${t===0?`面試日`:`面試前 `+t+` 日`}</small>
        <p>${n}</p>${a===0?`<label><input type="checkbox" data-pg-done="${e}" ${x.days.includes(e)?`checked`:``}> 完成今日任務</label>`:``}
        ${t?`<button class="path-text" data-pg-train="${r}">練習${i[r]} →</button>`:``}
      </div>`).join(``)}`:`<p class="plan-note">${x.date?`面試日期已過，請確認下一個面試的日期。`:`填寫面試日期後，這裡會顯示每日任務。`}</p>`}
      <h4>面試前準備 <span data-pg-ready>${x.checked.length} / ${a.length}</span></h4>
      <div class="plan-check">${a.map((e,t)=>`<label><input type="checkbox" data-pg-check="${t}" ${x.checked.includes(t)?`checked`:``}>${e}</label>`).join(``)}</div>
      <button class="back small" data-pg-refresh>重新核對今日日期</button>
    </section>`}function V(e=``,t){n.innerHTML=`<section class="pg-body">
      <div class="plan-overview"><div><h3>面試訓練</h3>
        <p>已記錄 ${x.history.length} 次　收藏 ${x.stars.length} 題</p></div>
        <button data-pg-tab="count">面試倒數 · ${p(x.date)}</button></div>
      <div class="plan-row pg-tabs">${Object.entries(M).map(([e,t])=>`<button class="outline small" data-pg-tab="${e}" aria-pressed="${e===A}">${t}</button>`).join(``)}</div>
      <p role="status" class="plan-feedback" data-pg-status>${g(e)}</p>
      ${{skills:L,history:z,stars:R,count:B}[A]()}
      <p class="hint">只記錄練習資料及自評，不保存答案及錄音。${b.store.shared?`共用裝置交機時清除。`:`要保留進度，請到生涯檔案儲存。`}</p>
      ${b.store.shared?`<button class="outline small" data-pg-handover>清除資料並交機</button>`:`<button class="outline small" data-pg-portfolio>前往生涯檔案</button>`}
      <button class="back small plan-remove" data-pg-clear>清除面試訓練資料</button>
    </section>`;let r=N(`[data-pg-filter]`);r&&k.query&&(r.value=k.query,W(r.value)),t&&N(t)?.focus({preventScroll:!0})}function H(e,t,n=e!==O){if(!e)return;let r=x.date!==t;n&&(x.date||x.checked.length)&&!confirm(`轉換練習課程會重設原有面試日期、每日任務及準備清單。繼續？`)||!n&&r&&x.days.length&&!confirm(`改期會清除已完成的每日任務。繼續？`)||(n&&(x.checked=[]),(n||r)&&(x.days=[]),O=e,x.target=f(e),x.date=t)}function U(e){e?b.startLesson(e):N(`[data-pg-status]`).textContent=`未能載入這一題，請重新選擇課程。`}n.onclick=e=>{let t=e.target.closest(`button`);if(!t)return;let n=t.dataset;if(n.pgTab)k.tab=A=n.pgTab,V(``,`.pg-tabs [data-pg-tab="${A}"]`),N(`.pg-tabs`).scrollIntoView({block:`nearest`});else{if(n.pgPortfolio!==void 0)return b.openPortfolio();if(n.pgHandover!==void 0)confirm(`清除此分頁的練習、規劃和暫存資料並交機？`)&&b.handover();else{if(n.pgTrain)return U(r({course:O.index,topic:n.pgTrain,lang:j,round:0,set:`base-0`,seconds:0}));if(n.pgRepeat!==void 0)return U(v(x.stars[Number(n.pgRepeat)]));if(n.pgAgain!==void 0)return U(v(x.history[Number(n.pgAgain)].ref));if(n.pgDelete!==void 0&&confirm(`刪除這次練習紀錄和自評？`))x.history.splice(Number(n.pgDelete),1),V(`已刪除紀錄。`);else if(n.pgRemove!==void 0)x.stars.splice(Number(n.pgRemove),1),V(`已取消收藏。`);else if(n.pgImport!==void 0){let e=Number(n.pgImport),t=P().find(([t])=>e===t);t&&H(C(e),t[1].date),V()}else n.pgRefresh===void 0?n.pgClear!==void 0&&confirm(`清除此分頁的練習紀錄、自評、收藏、倒數和準備清單？已儲存的生涯檔案請另行管理。`)&&(Object.assign(x,l()),O=b.rows[0],k.lang=j=`yue`,k.tab=A=`skills`,delete k.query,V(`已清除本分頁的面試訓練資料。`)):V(`已按香港日期更新。`)}}};function W(e){k.query=e;let t=e.trim().normalize(`NFKC`).toLowerCase(),n=b.rows.filter(e=>_(e).normalize(`NFKC`).toLowerCase().includes(t));N(`[data-pg-course]`).innerHTML=(n.includes(O)?``:`<option value="" disabled selected>請選擇課程</option>`)+F(n),N(`[data-pg-results]`).textContent=n.length+` 個結果，選擇後才更新。使用中 · `+_(O)}n.oninput=e=>{e.target.hasAttribute(`data-pg-filter`)&&W(e.target.value)},n.onchange=e=>{let{dataset:t,value:n,checked:r}=e.target;if(t.pgLang!==void 0&&(k.lang=j=n),t.pgCourse!==void 0)n!==String(O.index)&&H(C(Number(n)),``),V(``,`[data-pg-course]`);else if(t.pgDate!==void 0){if(n&&!h(n)){V(`請重新填寫有效日期。`);return}H(O,n),V(``,`[data-pg-date]`)}else{if(t.pgCheck!==void 0){x.target=f(O);let e=Number(t.pgCheck);x.checked=r?[...new Set([...x.checked,e])]:x.checked.filter(t=>e!==t),N(`[data-pg-ready]`).textContent=x.checked.length+` / `+a.length}if(t.pgDone){if(t.pgDone!==m())return V(`日期已變，請核對今日任務。`);x.days=r?[...new Set([...x.days,t.pgDone])].slice(-90):x.days.filter(e=>e!==t.pgDone)}}},V()}export{b as renderProgress};