import{c as e,l as t,n,r,s as i}from"./catalogue-search--8D-0eBI.js";import{B as a,F as o,G as s,L as c,q as l,r as u,u as d}from"./course-library-B5pRKSZO.js";import{t as f}from"./career-directory-DMfzLKgk.js";import{n as p,o as m}from"./short-practice-CpTM7NPs.js";import{a as h,c as g,l as _,n as v,r as y,t as b}from"./progress-data-Ba4SYwSb.js";import{n as x}from"./interview-view-CwEyemst.js";var S=e=>[e.code,e.title,e.institution,e.year||`學年待核實`].filter(Boolean).join(` · `);function C(e){let{lesson:t,position:n}=v(e);return n<0?t:f(t.course,n,t.lang)}function w({title:e,topic:t,tip:n,label:r,movement:i,ratings:a}){let o=a.slice(0,5).reverse().map((e,t)=>`<span class="pg-mark pg-mark-${e}" aria-label="第 ${t+1} 次${e===2?`已做到`:`想加強`}">${e===2?`✓`:`練`}</span>`).join(``);return`<article class="pg-skill">
    <h4>${e}　<small>${r}${i?` · `+i:``}</small></h4>
    <div class="pg-track" role="group" aria-label="${e}最近五次已填自評，由舊到新">${o||`<small>在面試報告加入自評</small>`}</div>
    <p>${n}</p><button class="path-text" data-pg-train="${t}">練習${m[t]} →</button>
  </article>`}function T(f,T){let E=T.state.progress??=y(),D=e=>u.find(t=>a(t)===e),O=e=>u[e],k=()=>g(E.history),A=E.history[0]?.ref??E.stars[0],j=A?v(A).lesson:null,M=T.rows.find(e=>e.index===T.index),N=D(E.target)??M??O(j?.course)??O(T.store.records.keys().next().value)??T.rows[0],P=T.visit.training??={},F=P.tab??`skills`,I=P.lang??j?.lang??`yue`,L={skills:`能力與練習`,stars:`收藏題目`,history:`練習紀錄`,count:`面試倒數`},R=e=>f.querySelector(e),z=()=>[...T.store.records].filter(([,e])=>e.stage<4&&s(e.date)&&c(e.date)>=0).sort((e,t)=>e[1].date.localeCompare(t[1].date));function B(e){return e.map(e=>`<option value="${e.index}" ${e.index===N.index?`selected`:``}>${x(S(e))}</option>`).join(``)}function V(){return`<label class="plan-field pg-search">找練習課程<input type="search" data-pg-filter placeholder="輸入課程編號、名稱或院校"></label>
      <small class="pg-search" data-pg-results role="status">使用中 · ${x(S(N))}</small>
      <label class="plan-field">練習課程<select data-pg-course>${B(T.rows.includes(N)?T.rows:[N,...T.rows])}</select></label>
      <label class="plan-field">練習語言<select data-pg-lang>${Object.entries(d).map(([e,t])=>`<option value="${e}" ${e===I?`selected`:``}>${t}</option>`).join(``)}</select></label>`}function H(){let e=k(),t=[null,`intro`,`experience`,`study-plan`,`experience`,`scenario`,`scenario`][T.grade];t&&e.sort((e,n)=>Number(n.topic===t)-Number(e.topic===t));let n=e.filter(e=>e.latest===1);return`<section class="plan-card">
      <h3>${n.length?`按最近自評，先練`+n.map(e=>e.title).join(`、`):`今日想練哪一項？`}</h3>
      ${T.grade?`<p class="plan-note">${[``,`由一件喜歡的小事練習介紹自己。`,`分享一次科目活動，講出自己的強項。`,`講清楚選科理由和後備打算。`,`從自我介紹或個人經歷開始，講出你做過的一步。`,`練習報讀動機，用實例回應學科情境。`,`先按面試倒數安排練習。完整面試後重答材料分析或小組討論。`][T.grade]}</p>`:``}
      <p>短練或完整面試後，在報告「保留今次練習」選擇自評，按「加入練習紀錄」。</p>
      <div class="pg-settings">${V()}</div>
      <p class="hint">每項顯示最近五次有填寫的自評，從左到右由舊到新。✓ 已做到，練 想加強。只比較本人填寫的結果，並無自動評分。</p>
      <div class="plan-grid">${[...n,...e.filter(e=>e.latest!==1)].map(w).join(``)}</div>
      <button class="back small" data-quick="${N.index}">其他短練主題</button>
    </section>`}function U(){return`<h3>收藏題目 · ${E.stars.length} / 24</h3>
      <p>在練習報告展開「收藏主題，稍後重練」，可保留首輪題目。追問會隨新回答改變。</p>
      <div class="plan-grid">${E.stars.map((e,t)=>{let n=C(e);return`<article class="plan-card">
          ${n?`<small>${x(S(O(n.course)))}</small>
          <h4>${m[n.short.topic]} · ${d[n.lang]}${n.chained?` · 連環追問`:``}${n.timeLimit?` · `+n.timeLimit+` 秒`:``}</h4>
          <p>${x(n.short.prompt)}</p>
          <button class="outline small" data-pg-repeat="${t}">重練這題</button>`:`<p>題庫已更新，請重新選題。</p>`}
          <button class="back small plan-remove" data-pg-remove="${t}">移除收藏</button></article>`}).join(``)||`<button class="outline small" data-pg-tab="skills">先選一項練習</button>`}</div>`}function W(){return`<h3>練習紀錄 · ${E.history.length} / 40</h3>
      ${E.history.length?`<p>只保留最近 40 次，由新至舊。首輪答題數包括選擇題。</p>`:``}
      <div class="plan-list">${E.history.map((e,t)=>{let{lesson:n}=v(e.ref),r=e.ratings.map((e,t)=>e?b[t][0]+(e===1?`想加強`:`已做到`):``).filter(Boolean);return`<article class="plan-card">
          <small>${e.day} · ${e.short?`短練 · `+m[n.short.topic]:`完整面試`}${n.chained?` · 連環追問`:``} · ${d[n.lang]}</small>
          <h4>${x(S(O(n.course)))}</h4>
          <p>已回答 ${e.count} / ${e.total} 題　${r.join(`、`)||`未自評`}</p>
          <button class="outline small" data-pg-again="${t}">再練${m[n.short.topic]}</button>
          <button class="back small plan-remove" data-pg-delete="${t}">刪除紀錄</button></article>`}).join(``)||`<p class="plan-note">在練習報告按「加入練習紀錄」。</p>`}</div>`}function G(){let e=l(),t=z(),n=_(E.date,e);return`<section class="plan-card">
      <h3>我的面試 · ${o(E.date,e)}</h3>
      <p>按香港日期倒數。每次準備一個面試，請依個人通知填寫日期。</p>
      ${t.length?`<details open><summary>沿用我的清單已填日期</summary>
        ${t.map(([e,t])=>`<p><button class="path-text" data-pg-import="${e}">${t.date} · ${x(S(O(e)))}</button></p>`).join(``)}
        <small>會帶入課程及日期，不會修改原有清單。改期後請再帶入。</small></details>`:``}
      <div class="pg-settings">${V()}</div>
      <label class="plan-field">獲邀面試日期<input type="date" min="2000-01-01" max="2099-12-31" data-pg-date value="${E.date}"></label>
      <p class="hint">轉換課程會重設日期及清單，改期會重排每日任務。</p>
      ${n.length?`<h4>每日任務 · 由今日起顯示最多七日</h4>
      ${n.map(({day:e,left:t,task:n,topic:r},i)=>`<div class="pg-task">
        <small>${e} · ${i===0?`今日　`:``}${t===0?`面試日`:`面試前 `+t+` 日`}</small>
        <p>${n}</p>${i===0?`<label><input type="checkbox" data-pg-done="${e}" ${E.days.includes(e)?`checked`:``}> 完成今日任務</label>`:``}
        ${t?`<button class="path-text" data-pg-train="${r}">練習${m[r]} →</button>`:``}
      </div>`).join(``)}`:`<p class="plan-note">${E.date?`面試日期已過，請確認下一個面試的日期。`:`填寫面試日期後，這裡會顯示每日任務。`}</p>`}
      <h4>面試前準備 <span data-pg-ready>${E.checked.length} / ${h.length}</span></h4>
      <div class="plan-check">${h.map((e,t)=>`<label><input type="checkbox" data-pg-check="${t}" ${E.checked.includes(t)?`checked`:``}>${e}</label>`).join(``)}</div>
      <button class="back small" data-pg-refresh>重新核對今日日期</button>
    </section>`}function K(e=``,t){f.innerHTML=`<section class="pg-body">
      <div class="plan-overview"><div><h3>面試訓練</h3>
        <p>已記錄 ${E.history.length} 次　收藏 ${E.stars.length} 題</p></div>
        <button data-pg-tab="count">面試倒數 · ${o(E.date)}</button></div>
      <div class="plan-row pg-tabs">${Object.entries(L).map(([e,t])=>`<button class="outline small" data-pg-tab="${e}" aria-pressed="${e===F}">${t}</button>`).join(``)}</div>
      <p role="status" class="plan-feedback" data-pg-status>${x(e)}</p>
      ${{skills:H,history:W,stars:U,count:G}[F]()}
      <p class="hint">只記錄練習資料及自評，不保存答案及錄音。${T.store.shared?`共用裝置交機時清除。`:T.applying?`進度只留在本分頁。`:`要保留進度，請到生涯檔案儲存。`}</p>
      ${T.store.shared?`<button class="outline small" data-pg-handover>清除資料並交機</button>`:T.applying?``:`<button class="outline small" data-pg-portfolio>前往生涯檔案</button>`}
      <button class="back small plan-remove" data-pg-clear>清除面試訓練資料</button>
    </section>`;let n=R(`[data-pg-filter]`);n&&P.query&&(n.value=P.query,Y(n.value)),t&&R(t)?.focus({preventScroll:!0})}function q(e,t,n=e!==N){if(!e)return;let r=E.date!==t;n&&(E.date||E.checked.length)&&!confirm(`轉換練習課程會重設原有面試日期、每日任務及準備清單。繼續？`)||!n&&r&&E.days.length&&!confirm(`改期會清除已完成的每日任務。繼續？`)||(n&&(E.checked=[]),(n||r)&&(E.days=[]),N=e,E.target=a(e),E.date=t)}function J(e){e?T.startLesson(e):R(`[data-pg-status]`).textContent=`未能載入這一題，請重新選擇課程。`}f.onclick=e=>{let t=e.target.closest(`button`);if(!t)return;let n=t.dataset;if(n.pgTab)P.tab=F=n.pgTab,K(``,`.pg-tabs [data-pg-tab="${F}"]`),R(`.pg-tabs`).scrollIntoView({block:`nearest`});else{if(n.pgPortfolio!==void 0)return T.openPortfolio();if(n.pgHandover!==void 0&&T.store.shared)return T.handover();if(n.pgTrain)return J(p({course:N.index,topic:n.pgTrain,lang:I,round:0,set:`base-0`,seconds:0}));if(n.pgRepeat!==void 0)return J(C(E.stars[Number(n.pgRepeat)]));if(n.pgAgain!==void 0)return J(C(E.history[Number(n.pgAgain)].ref));if(n.pgDelete!==void 0&&confirm(`刪除這次練習紀錄和自評？`))E.history.splice(Number(n.pgDelete),1),K(`已刪除紀錄。`);else if(n.pgRemove!==void 0)E.stars.splice(Number(n.pgRemove),1),K(`已取消收藏。`);else if(n.pgImport!==void 0){let e=Number(n.pgImport),t=z().find(([t])=>e===t);t&&q(O(e),t[1].date),K()}else n.pgRefresh===void 0?n.pgClear!==void 0&&confirm(`清除此分頁的練習紀錄、自評、收藏、倒數和準備清單？已儲存的生涯檔案請另行管理。`)&&(Object.assign(E,y()),N=T.rows[0],P.lang=I=`yue`,P.tab=F=`skills`,delete P.query,K(`已清除本分頁的面試訓練資料。`)):K(`已按香港日期更新。`)}};function Y(a){P.query=a;let o=a.trim().normalize(`NFKC`).toLowerCase(),s=e(a),c=T.rows.filter(e=>i(e,s)||!t(s)&&!s.terms.some(e=>e.negative)&&S(e).normalize(`NFKC`).toLowerCase().includes(o)),l=n(s);l&&c.sort(l),R(`[data-pg-course]`).innerHTML=(c.includes(N)?``:`<option value="" disabled selected>請選擇課程</option>`)+B(c),R(`[data-pg-results]`).textContent=(t(s)||r(s))+c.length+` 個結果，選擇後才更新。使用中 · `+S(N)}f.oninput=e=>{e.target.hasAttribute(`data-pg-filter`)&&Y(e.target.value)},f.onchange=e=>{let{dataset:t,value:n,checked:r}=e.target;if(t.pgLang!==void 0&&(P.lang=I=n),t.pgCourse!==void 0)n!==String(N.index)&&q(O(Number(n)),``),K(``,`[data-pg-course]`);else if(t.pgDate!==void 0){if(n&&!s(n)){K(`請重新填寫有效日期。`);return}q(N,n),K(``,`[data-pg-date]`)}else{if(t.pgCheck!==void 0){E.target=a(N);let e=Number(t.pgCheck);E.checked=r?[...new Set([...E.checked,e])]:E.checked.filter(t=>e!==t),R(`[data-pg-ready]`).textContent=E.checked.length+` / `+h.length}if(t.pgDone){if(t.pgDone!==l())return K(`日期已變，請核對今日任務。`);E.days=r?[...new Set([...E.days,t.pgDone])].slice(-90):E.days.filter(e=>e!==t.pgDone)}}},K()}export{T as renderProgress};