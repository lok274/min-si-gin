import{A as e,B as t,H as n,I as r,M as i,P as a,R as o,z as s}from"./course-library-KcwWfqBx.js";import{n as c}from"./interview-view-BWBoOuxh.js";import{t as l}from"./application-search-Dffh7s98.js";import{t as u}from"./application-plan-bEW2_oJD.js";function d(e,t,n,r){if(t.store.shared||!t.applying)return;let i=e.querySelector(`[data-study-import]`),a=()=>{i.replaceChildren(),n.focus()},o;try{o=t.studyChoices(n.dataset.fromStudy)}catch(e){i.innerHTML=`<p role="alert" class="plan-note">${c(e.message)}</p>`;return}if(!o.length){i.innerHTML=`<p role="status" class="plan-note">這份中五計劃沒有收藏課程。</p>`;return}i.innerHTML=`<section class="plan-card">
    <h3 tabindex="-1">選擇要加入的中五收藏</h3>
    <p>只複製課程，原有進度和日期會保留。請核對收生學年。</p>
    ${o.map(({row:e,label:n})=>`<label class="apply-option">
      <input type="checkbox" value="${e.index}" ${t.isSaved(e.index)?`disabled`:``}>
      <span>${n?`<b>${n} · </b>`:``}${c([e.code,e.title,e.institution,e.year||`學年待核實`].filter(Boolean).join(` · `))}
      ${t.isSaved(e.index)?`（已在清單）`:``}</span></label>`).join(``)}
    <p role="status" data-apply-selection></p>
    <div class="plan-row"><button class="cta small" data-add-choices disabled>加入已選課程</button>
      <button class="back small" data-cancel-choices>取消</button></div>
  </section>`;let s=i.querySelector(`[data-add-choices]`),l=i.querySelector(`[role=status]`),d=()=>[...i.querySelectorAll(`input:checked:not(:disabled)`)].map(e=>Number(e.value));function f(){let e=d().length,n=50-t.store.records.size;s.disabled=!e||e>n,l.textContent=e>n?`清單最多 50 項，還可加入 ${n} 項。`:`已選 ${e} 項`}f(),i.onchange=f,i.querySelector(`[data-cancel-choices]`).onclick=a,s.onclick=()=>{r(u(t.store,o,d()).added)},i.querySelector(`h3`).focus()}var f=e=>o.map((t,n)=>`<option value="${n}" ${n===e?`selected`:``}>${t}</option>`).join(``),p=(t,n)=>t?`<span class="plan-tag">${e(t,n)}</span>`:``;function m(e,t,n,i,a){let u=e.index,d=r(e,n);return`<article class="plan-card application" data-application="${u}">
    <div class="plan-row"><span class="plan-tag">${o[t.stage]}</span>
      <small>${c([e.institution,e.code,e.year||`學年待核實`].filter(Boolean).join(` · `))}</small></div>
    <h3 ${a?`tabindex="-1"`:``}>${c(e.title)}</h3>
    ${a?l(e):``}
    <p>${c(e.schedule.label)}${d?` · 公開日程 ${c(d.date)}${d.end?` 至 `+c(d.end):``} ${c(d.label)}`:``}</p>
    <div class="plan-dates">
      <label class="plan-field">申請進度<select data-edit="stage">${f(t.stage)}</select></label>
      <label class="plan-field">個人申請限期<input type="date" min="2000-01-01" max="2099-12-31" data-edit="deadline" value="${t.deadline}">${p(t.deadline,n)}</label>
      <label class="plan-field">獲邀面試日期<input type="date" min="2000-01-01" max="2099-12-31" data-edit="date" value="${t.date}">${p(t.date,n)}</label>
    </div>
    <details class="plan-check" ${i?`open`:``}><summary>準備清單 · ${t.done.length} / ${s.length} <progress aria-label="準備清單完成度" max="${s.length}" value="${t.done.length}"></progress></summary>
      ${s.map((e,n)=>`<label><input type="checkbox" data-task="${n}" ${t.done.includes(n)?`checked`:``}>${e}</label>`).join(``)}
    </details>
    <div class="plan-row">
      <button class="outline small" data-plan-details>課程及面試</button>
      ${a?`<button class="outline small" data-admissions="${u}">入讀要求</button>`:`<button class="outline small" data-plan-route>升學路線</button>`}
      <button class="back small" data-planner="updates" data-index="${u}">查看更新</button>
      <button class="back small" data-quick="${u}">5 分鐘短練</button>
      ${a?`<button class="outline small" data-start-course="${u}">完整模擬面試</button>`:``}
      <button class="back small plan-remove" data-unsave>移除</button>
    </div></article>`}function h(r,o){let{store:s,rows:l,state:u,visit:h,applying:g}=o,_=new Map(l.map(e=>[e.index,e])),v=o.index;h.filter??=v==null?u.stageFilter??``:``;let y=e=>h.filter=u.stageFilter=e,b=h.opened??=new Set(v==null?[]:[v]);r.addEventListener(`toggle`,({target:e})=>{if(!e.matches(`details.plan-check`))return;let t=Number(e.closest(`[data-application]`).dataset.application);e.open?b.add(t):b.delete(t)},!0);let x=(t,n)=>{let r=t.flatMap(([e,t])=>t.stage>=5?[]:[...t.stage<2?[[e,t.deadline,`申請`]]:[],...t.stage<4?[[e,t.date,`面試`]]:[]]).filter(([,e])=>e&&i(e,n)>=0).sort((e,t)=>e[1].localeCompare(t[1]))[0];return g?`<div><small>我的申請清單</small><h3>${t.length} 個課程</h3></div>
      <div>${r?`<small>下一個${r[2]===`申請`?`申請限期`:`面試`} · ${r[1]} · ${e(r[1],n)}</small><br>
        <button class="path-text" data-nearest="${r[0]}">${c(_.get(r[0]).title)} →</button>`:t.length?`填寫個人限期或面試日期，查看倒數。`:`<button class="path-text" data-add-course>找課程，加入清單 →</button>`}</div>`:`<div><small>我的升學清單</small><h3>${t.length} 個選擇</h3></div>
       <div>${r?`<small>最近的個人${r[2]}日期 · ${r[1]} · ${e(r[1],n)}</small><br><button class="path-text" data-nearest="${r[0]}">${c(_.get(r[0]).title)} →</button>`:`<strong>先揀課程，再定下一步</strong><p>在課程詳情選「加入清單」，收到通知後填寫個人日期。</p>`}</div>`},S=(e=``,t=null)=>{var i;let a=n(),l=[...s.records.entries()],{filter:u}=h,d=r.querySelector(`[data-apply-settings]`)?.open,p=l.filter(([,e])=>u===``||e.stage===Number(u)).sort(([e],[t])=>Number(t===v)-Number(e===v));r.innerHTML=`<div class="plan-overview">${x(l,a)}</div>
    ${g?`<p class="plan-note">本站只記錄進度。請到聯招或院校網站遞交申請，面試以個人邀請為準。</p>
      ${s.shared?``:(i=o.hasStudyChoices,`<div class="plan-row">
    ${i?`<button type="button" class="outline small" data-from-study="tab">從本分頁的中五收藏加入</button>`:``}
    <button type="button" class="outline small" data-from-study="device">${i?`讀取本機中五收藏`:`從中五收藏加入`}</button>
  </div><div data-study-import></div>`)}
      <p class="hint">${s.shared?`共用模式只在本分頁暫存。`:s.remember?`已在此瀏覽器記住清單，其他使用者也能查看。`:`重載會清除清單，可在私人裝置儲存。`}${l.length?` 日期按香港時間倒數。`:``}</p>`:`<p class="plan-note">${s.shared?`共用模式只在此分頁暫存。交機前請按「清除資料並交機」。`:s.remember?`此瀏覽器會記住收藏、進度及日期。任何使用者均可查看。`:`只保留在本分頁，重載即清除。可選擇在私人裝置記住清單。`} 個人日期按香港日曆倒數。公開日程不代表已獲邀。</p>`}
    ${g&&!s.shared?`<details data-apply-settings ${d?`open`:``}><summary>儲存及備份清單</summary>`:``}
    ${s.shared?``:`<div class="plan-row plan-controls">
      <label><input type="checkbox" data-remember ${s.remember?`checked`:``}> 在這部私人裝置記住清單</label>
      <button class="back small" data-export-plan ${l.length?``:`disabled`}>下載備份</button>
      <button class="back small" data-import-plan>匯入備份</button>
      <input type="file" hidden accept="application/json,.json" data-import-file>
      </div><p class="hint">備份為未加密 JSON，僅含課程、進度、日期及準備清單。匯入會保留現有項目。</p>`}
    ${g&&!s.shared?`</details>`:``}
    ${s.shared?`<button class="outline small" data-hand-over>清除資料並交機</button>`:``}
    ${g?`<button class="back small" data-interview-calendar>公開面試日程及限期</button>`:``}
    <div class="plan-row" ${g&&!l.length&&!s.warning&&!s.remember?`hidden`:``}>
      <label class="plan-field">篩選進度<select data-filter-stage><option value="">所有進度</option>${f(u===``?-1:Number(u))}</select></label>
      ${g&&!l.length?``:`<button class="outline small" data-add-course>搜尋課程</button>`}
      <button class="back small plan-remove" data-empty-plan ${l.length||s.warning||s.remember?``:`disabled`}>清除清單</button>
    </div>
    <p role="status" class="plan-feedback">${c([s.warning,e].filter(Boolean).join(` `))}</p>
    <div class="plan-list">${p.map(([e,t])=>m(_.get(e),t,a,b.has(e),g)).join(``)||(l.length?`此進度下未有課程。`:g?``:`<div class="plan-card"><h3>未決定讀甚麼？</h3><p>由喜歡的活動開始，找出值得了解的課程。</p><button class="cta small" data-find-match>按興趣探索課程 →</button></div>`)}</div>`,g&&!l.length&&t===`[data-filter-stage]`&&(t=`[data-add-course]`),t&&r.querySelector(t)?.focus({preventScroll:!0})};if(r.onchange=async e=>{let i=e.target,a=i.dataset;if(i.hasAttribute(`data-remember`)){if(!i.checked&&!confirm(`會刪除此裝置的備存清單，保留分頁內的項目。繼續？`)){i.checked=!0;return}if(i.checked&&s.warning&&!confirm(`裝置上的清單可能不同，確定以本分頁清單取代？`)){i.checked=!1;return}s.setRemember(i.checked,!!(i.checked&&s.warning)),S(``,`[data-remember]`);return}if(i.hasAttribute(`data-import-file`)&&!s.shared){let e=i.files[0];if(!e)return;let t=()=>i.isConnected&&r.closest(`dialog`)?.open&&i.files[0]===e;try{if(e.size>16e4){S(`無法匯入：備份檔案過大（上限 160 KB）。原有清單未更改。`,`[data-import-plan]`);return}let n=await e.text();if(!t())return;let{added:r,missing:i,duplicates:a}=s.merge(n);o.refresh(),y(``),S(`已加入 ${r} 項，略過 ${a} 項重複及 ${i} 項無法對應的課程。`,`[data-import-plan]`)}catch(e){t()&&S(e?.message===`合併後超出上限`?`無法匯入：合併後超出 50 項上限。請先核對清單，原有資料未更改。`:`無法匯入。請使用本網站的有效 JSON 備份，原有清單未更改。`,`[data-import-plan]`)}return}if(i.hasAttribute(`data-filter-stage`)){y(i.value),S(``,`[data-filter-stage]`);return}let c=i.closest(`[data-application]`);if(!c)return;let l=Number(c.dataset.application),u=s.records.get(l);if(!u)return;let d=a.edit;if(d){if(d!==`stage`&&(i.validity.badInput||i.value&&!t(i.value))){i.reportValidity();return}let e=s.remember;if(s.update(l,{[d]:d===`stage`?Number(i.value):i.value}),d!==`stage`&&e===s.remember){let e=n();i.parentElement.querySelector(`.plan-tag`)?.remove(),i.insertAdjacentHTML(`afterend`,p(i.value,e)),r.querySelector(`.plan-overview`).innerHTML=x([...s.records],e),r.querySelector(`.plan-feedback`).textContent=s.warning;return}d===`stage`&&h.filter!==``&&y(``)}else if(a.task!==void 0){let e=new Set(u.done);i.checked?e.add(Number(a.task)):e.delete(Number(a.task)),s.update(l,{done:[...e]})}else return;let f=`[data-application="${l}"] `+(d?`[data-edit="${d}"]`:`[data-task="${a.task}"]`),m=i.getBoundingClientRect().top;S();let g=r.querySelector(f);g.focus({preventScroll:!0}),r.closest(`dialog`).scrollTop+=g.getBoundingClientRect().top-m},r.onclick=e=>{let t=e.target.closest(`button`);if(!t)return;let i=t.dataset,c=Number(t.closest(`[data-application]`)?.dataset.application);if(i.handOver!==void 0&&s.shared)return o.handover();if(i.addCourse!==void 0&&o.search(),i.fromStudy)return d(r,o,t,e=>{y(``),o.refresh(),S(`已從中五收藏加入 ${e} 個課程，請核對學年和限期。`,`[data-from-study="`+i.fromStudy+`"]`),r.closest(`dialog`).scrollTop=0});if(i.nearest!==void 0&&o.openPlan(Number(i.nearest)),i.planDetails!==void 0&&o.openCourse(c),i.planRoute!==void 0&&o.openPath(c),i.findMatch!==void 0&&o.openMatch(``),i.unsave!==void 0&&confirm(`確定移除這個課程及相關進度？`)&&(s.remove(c),b.delete(c),o.refresh(),S(`已移除。`,`[data-filter-stage]`)),i.emptyPlan!==void 0&&confirm(`清除本清單、申請進度及日期？此操作無法復原。`)&&(s.clear(),b.clear(),y(``),o.refresh(),S(`已清除分頁清單。`,`[data-filter-stage]`)),i.importPlan!==void 0&&!s.shared&&r.querySelector(`[data-import-file]`).click(),i.exportPlan!==void 0&&!s.shared){let e=URL.createObjectURL(new Blob([a(s.records)],{type:`application/json`})),t=document.createElement(`a`);t.href=e,t.download=`Min-Si-Gin-Plan-`+n()+`.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(e),3e4)}},S(),g&&!o.resume&&v!=null){let e=r.querySelector(`[data-application="${v}"] h3`);e?.focus({preventScroll:!0}),e?.closest(`article`).scrollIntoView({block:`start`,behavior:`instant`})}}export{h as renderList};