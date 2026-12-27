import{_ as e,f as t,h as n,p as r,u as i,v as a,x as o,y as s}from"./interview-review-C1e1ITxn.js";import{n as c}from"./interview-view-Br8x1CGL.js";var l=t=>e.map((e,n)=>`<option value="${n}" ${n===t?`selected`:``}>${e}</option>`).join(``),u=(e,t)=>e?`<span class="plan-tag">${i(e,t)}</span>`:``;function d(t,r,i,o){let s=t.index,d=n(t,i);return`<article class="plan-card application" data-application="${s}">
    <div class="plan-row"><span class="plan-tag">${e[r.stage]}</span>
      <small>${c([t.institution,t.code,t.year||`學年待核實`].filter(Boolean).join(` · `))}</small></div>
    <h3>${c(t.title)}</h3>
    <p>${c(t.schedule.label)}${d?` · 公開日程 ${c(d.date)}${d.end?` 至 `+c(d.end):``} ${c(d.label)}`:``}</p>
    <div class="plan-dates">
      <label class="plan-field">申請進度<select data-edit="stage">${l(r.stage)}</select></label>
      <label class="plan-field">個人申請限期<input type="date" min="2000-01-01" max="2099-12-31" data-edit="deadline" value="${r.deadline}">${u(r.deadline,i)}</label>
      <label class="plan-field">獲邀面試日期<input type="date" min="2000-01-01" max="2099-12-31" data-edit="date" value="${r.date}">${u(r.date,i)}</label>
    </div>
    <details class="plan-check" ${o?`open`:``}><summary>準備清單 · ${r.done.length} / ${a.length} <progress max="${a.length}" value="${r.done.length}"></progress></summary>
      ${a.map((e,t)=>`<label><input type="checkbox" data-task="${t}" ${r.done.includes(t)?`checked`:``}>${e}</label>`).join(``)}
    </details>
    <div class="plan-row">
      <button class="outline small" data-plan-details>課程及面試</button>
      <button class="outline small" data-plan-route>升學路線</button>
      <button class="back small" data-planner="updates" data-index="${s}">查看更新</button>
      <button class="back small" data-quick="${s}">5 分鐘短練</button>
      <button class="back small plan-remove" data-unsave>移除</button>
    </div></article>`}function f(e,n){let{store:a,rows:f,state:p}=n,m=new Map(f.map(e=>[e.index,e])),h=n.index==null?p.stageFilter??``:``,g=n.index,_=(e,n)=>{let r=e.flatMap(([e,t])=>t.stage>=5?[]:[...t.stage<2?[[e,t.deadline,`申請`]]:[],...t.stage<4?[[e,t.date,`面試`]]:[]]).filter(([,e])=>e&&t(e,n)>=0).sort((e,t)=>e[1].localeCompare(t[1]))[0];return`<div><small>我的升學清單</small><h3>${e.length} 個選擇</h3></div>
       <div>${r?`<small>最近的個人${r[2]}日期 · ${r[1]} · ${i(r[1],n)}</small><br><button class="path-text" data-nearest="${r[0]}">${c(m.get(r[0]).title)} →</button>`:`<strong>先揀課程，再定下一步</strong><p>在課程詳情選「加入清單」，收到通知後填寫個人日期。</p>`}</div>`},v=(t=``,n=null)=>{let r=o(),i=[...a.records.entries()],s=i.filter(([,e])=>h===``||e.stage===Number(h)).sort(([e],[t])=>Number(t===g)-Number(e===g));e.innerHTML=`<div class="plan-overview">${_(i,r)}</div>
    <p class="plan-note">${a.shared?`共用模式只在此分頁暫存。交機前請按「清除資料並交機」。`:a.remember?`此瀏覽器會記住收藏、進度及日期。任何使用者均可查看。`:`只保留在本分頁，重載即清除。可選擇在私人裝置記住清單。`} 個人日期按香港日曆倒數。公開日程不代表已獲邀。</p>
    ${a.shared?``:`<div class="plan-row plan-controls">
      <label><input type="checkbox" data-remember ${a.remember?`checked`:``}> 在這部私人裝置記住清單</label>
      <button class="back small" data-export-plan ${i.length?``:`disabled`}>下載備份</button>
      <button class="back small" data-import-plan>匯入備份</button>
      <input type="file" hidden accept="application/json,.json" data-import-file>
      </div><p class="hint">備份為未加密 JSON，僅含課程、進度、日期及準備清單。匯入會保留現有項目。</p>`}
    ${a.shared?`<button class="outline small" data-hand-over>清除資料並交機</button>`:``}
    <div class="plan-row">
      <label class="plan-field">篩選進度<select data-filter-stage><option value="">所有進度</option>${l(h===``?-1:Number(h))}</select></label>
      <button class="outline small" data-add-course>搜尋課程</button>
      <button class="back small plan-remove" data-empty-plan ${i.length||a.warning||a.remember?``:`disabled`}>清除清單</button>
    </div>
    <p role="status" class="plan-feedback">${c([a.warning,t].filter(Boolean).join(` `))}</p>
    <div class="plan-list">${s.map(([e,t])=>d(m.get(e),t,r,g===e)).join(``)||(i.length?`此進度下未有課程。`:`<div class="plan-card"><h3>未決定讀甚麼？</h3><p>由喜歡的活動開始，找出值得了解的課程。</p><button class="cta small" data-find-match>按興趣探索課程 →</button></div>`)}</div>`,n&&e.querySelector(n)?.focus({preventScroll:!0})};e.onchange=async t=>{let r=t.target,i=r.dataset;if(r.hasAttribute(`data-remember`)){if(!r.checked&&!confirm(`會刪除此裝置的備存清單，保留分頁內的項目。繼續？`)){r.checked=!0;return}if(r.checked&&a.warning&&!confirm(`裝置上的清單可能不同，確定以本分頁清單取代？`)){r.checked=!1;return}a.setRemember(r.checked,!!(r.checked&&a.warning)),v(``,`[data-remember]`);return}if(r.hasAttribute(`data-import-file`)&&!a.shared){let t=r.files[0];if(!t)return;try{if(t.size>16e4)throw Error();let r=await t.text();if(!e.isConnected)return;let{added:i,missing:o,duplicates:s}=a.merge(r);n.refresh(),h=p.stageFilter=``,v(`已加入 ${i} 項，略過 ${s} 項重複及 ${o} 項無法對應的課程。`,`[data-import-plan]`)}catch{v(`無法匯入。請使用本網站的 JSON 備份，合併後上限為 50 項。`,`[data-import-plan]`)}return}if(r.hasAttribute(`data-filter-stage`)){h=p.stageFilter=r.value,v(``,`[data-filter-stage]`);return}let c=r.closest(`[data-application]`);if(!c)return;let l=Number(c.dataset.application),d=a.records.get(l);if(!d)return;let f=i.edit;if(f){if(f!==`stage`&&(r.validity.badInput||r.value&&!s(r.value))){r.reportValidity();return}if(a.update(l,{[f]:f===`stage`?Number(r.value):r.value}),f!==`stage`){let t=o();r.parentElement.querySelector(`.plan-tag`)?.remove(),r.insertAdjacentHTML(`afterend`,u(r.value,t)),e.querySelector(`.plan-overview`).innerHTML=_([...a.records],t),e.querySelector(`.plan-feedback`).textContent=a.warning;return}h!==``&&(h=p.stageFilter=``)}else if(i.task!==void 0){let e=new Set(d.done);r.checked?e.add(Number(i.task)):e.delete(Number(i.task)),a.update(l,{done:[...e]})}else return;let m=`[data-application="${l}"] `+(f?`[data-edit="${f}"]`:`[data-task="${i.task}"]`),g=r.getBoundingClientRect().top,y=c.querySelector(`details`).open;v();let b=e.querySelector(m);b.closest(`article`).querySelector(`details`).open=y,b.focus({preventScroll:!0}),e.closest(`dialog`).scrollTop+=b.getBoundingClientRect().top-g},e.onclick=t=>{let i=t.target.closest(`button`);if(!i)return;let s=i.dataset,c=Number(i.closest(`[data-application]`)?.dataset.application);if(s.handOver!==void 0&&a.shared&&confirm(`清除此分頁的升學清單、DSE 成績及選科偏好，然後交機？`))return n.handover();if(s.addCourse!==void 0&&n.search(),s.nearest!==void 0&&n.openPlan(Number(s.nearest)),s.planDetails!==void 0&&n.openCourse(c),s.planRoute!==void 0&&n.openPath(c),s.findMatch!==void 0&&n.openMatch(``),s.unsave!==void 0&&confirm(`確定移除這個課程及相關進度？`)&&(a.remove(c),n.refresh(),v(`已移除。`,`[data-filter-stage]`)),s.emptyPlan!==void 0&&confirm(`清除本清單、申請進度及日期？此操作無法復原。`)&&(a.clear(),n.refresh(),v(`已清除分頁清單。`,`[data-filter-stage]`)),s.importPlan!==void 0&&!a.shared&&e.querySelector(`[data-import-file]`).click(),s.exportPlan!==void 0&&!a.shared){let e=URL.createObjectURL(new Blob([r(a.records)],{type:`application/json`})),t=document.createElement(`a`);t.href=e,t.download=`Min-Si-Gin-Plan-`+o()+`.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(e),3e4)}},v()}export{f as renderList};