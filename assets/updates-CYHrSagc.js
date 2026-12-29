import{r as e}from"./course-library-DyD17Hxt.js";import{i as t,n}from"./interview-view-Br8x1CGL.js";import{x as r,y as i}from"./interview-review-C1e1ITxn.js";import{n as a,t as o}from"./updates-summary-De_UiZo-.js";import{a as s,o as c}from"./catalogue-search-DQwPaS7I.js";var l={recent:`近期整理`,notice:`已核實面試修訂`,interview:`面試資料補充`,admission:`收生資料核對`,intake:`停收、合併或更名`,conflict:`官方資料有差異`,due:`到期要再查`,unknown:`面試待核實`,years:`比較學年`,all:`全部現行課程及異動`},u=(e=`recent`,t=`all`)=>({query:``,type:e,only:t,school:``,year:``,index:null,page:0});function d(e,{visit:t,state:n,index:r,role:i}){t.updates||=i===`saved`?u(`all`,`alerts`):r!=null&&e.some(e=>e.row.index===r)?{...u(`all`),index:r}:n.updates?{...n.updates}:u();let a=t.updates;return a.type===`scan`&&!n.updateScan&&(a.type=`recent`,a.page=0),a}function f(e,n=r()){let s=new Map;for(let t of e)t.series&&t.year&&!t.intake&&(s.has(t.series)||s.set(t.series,[]),s.get(t.series).push(t));return e.filter(e=>!e.archived).map(e=>{let{schedule:r}=e,c=s.get(e.series)||[],l=c.length===2?c.find(t=>t.archived&&t.year<e.year):void 0,u=o(e),d=t(e,n),f={notice:u,interview:!!r.revision,admission:!!e.review,intake:!!e.intake,conflict:r.kind===`conflict`,due:!!d,unknown:r.kind===`unknown`,years:!!l,all:!0};return f.recent=!!(u||f.interview||f.admission||f.intake||f.conflict||e.formerTitles?.length),{row:e,flags:f,day:[r.checkedOn,e.review?.reviewed].filter(i).sort().at(-1)||``,priority:u?0:f.conflict?1:f.intake?2:f.admission?3:f.interview?4:5,previous:l,warning:d,alert:a(e,n)}}).sort((e,t)=>t.day.localeCompare(e.day)||e.priority-t.priority||e.row.index-t.row.index)}function p(e,t,n){let r=c(t.query);return e.filter(({row:e,flags:i,alert:a})=>t.index==null?t.only===`saved`&&!n.has(e.index)||t.only===`alerts`&&!(n.has(e.index)&&a)||t.school&&t.school!==e.institution||t.year&&t.year!==(e.year||`unknown`)||(t.type===`scan`?!t.scan?.marked.has(e.index):!i[t.type])?!1:!t.query.trim()||s(e,r):e.index===t.index)}var m=e=>JSON.stringify([e.institution,e.code||``,e.title,e.year??null,e.route]),h=[`initial`,`changed`,`unchanged`,`failed`,`skipped`];function g(e,t,n=r()){let a=()=>{throw Error(`請選擇與本版名錄相符、已完成的雙週檢查 latest.json。`)};(typeof e!=`string`||e.length>3145728)&&a();let o=JSON.parse(e);(o?.version!==1||!i(o.checkedOn)||o.checkedOn>n||!Array.isArray(o.sources)||!Array.isArray(o.courses)||!o.sources.length||!o.courses.length||o.courses.length>t.length||o.sources.length>3e3)&&a();let s=new Map(t.filter(e=>!e.intake&&!e.archived&&(e.schedule.monitor||[`unknown`,`conflict`].includes(e.schedule.kind))).map(e=>[m(e),e])),c=new Map;for(let e of o.sources)(typeof e?.url!=`string`||!h.includes(e.status)||c.has(e.url))&&a(),c.set(e.url,e.status);let l={};for(let e of h)l[e]=o.sources.filter(t=>t.status===e).length,l[e]!==o.summary?.[e]&&a();(l.skipped||l.failed===c.size||c.size!==o.summary.sources||o.courses.length!==o.summary.courses)&&a();let u=new Set,d=new Set,f=new Map;for(let e of o.courses){let t=e&&s.get(m(e));t&&!u.has(t.index)&&Array.isArray(e.urls)||a(),u.add(t.index);let n=new Set(t.schedule.sources.map(([,e])=>{let t=new URL(e);return t.hash=``,t.href}));(e.urls.length!==n.size||new Set(e.urls).size!==n.size)&&a();let r=[];for(let t of e.urls){n.has(t)&&c.has(t)||a(),d.add(t);let e=c.get(t);e!==`unchanged`&&!r.includes(e)&&r.push(e)}r.length&&f.set(t.index,r)}return(d.size!==c.size||u.size!==s.size)&&a(),{day:o.checkedOn,count:l,marked:f,total:c.size,courses:u.size}}var _=(e,t,r)=>`<option value="${n(e)}" ${r===e?`selected`:``}>${n(t)}</option>`,v=(e,t)=>Object.entries(e).map(([e,n])=>_(e,n,t)).join(``),y=([e,t])=>`<a href="${n(t)}" target="_blank" rel="noopener noreferrer">${n(e)} ↗</a>`,b=e=>`<span class="plan-tag">${n(e)}</span>`,x=e=>e.year||`學年待核實`,S=6,C={initial:`首次讀取`,changed:`網頁有變`,failed:`讀取失敗`};function w(e){let t=e.fundingInfo.source||e.sources[0];return`<section>
    <b>${n(x(e))}${e.archived?` · 歷史名錄`:` · 較新名錄`}</b>
    <p>${n(e.title)}<br>${n(e.institution)}</p>
    <p>資助　${n(e.fundingInfo.label)}</p>
    <p>面試　${n(e.schedule.label)}</p>
    <p>入學要求　${e.requirements.length?e.requirements.map(([e,t])=>n(e)+` `+n(t)).join(`、`):`暫無可比較的條件`}</p>
    ${t?y(t):``}
  </section>`}function T(e,t,r){let i=[[`名稱`,e=>e.title],[`開辦機構`,e=>e.institution],[`資助類別`,e=>e.fundingInfo.type]].filter(([,n])=>n(e)!==n(t)).map(([e])=>e);return`<details data-update-pair ${r?`open`:``}>
    <summary>${n(t.year)} 與 ${n(e.year)} · 比較學年</summary>
    <p>${i.length?`名錄所列${i.join(`、`)}有別。`:`名錄所列名稱、機構和資助類別相同。`}${n(e.fundingNote||``)}</p>
    <div class="plan-grid">${w(t)}${w(e)}</div>
    <p class="hint">按原有課程對應紀錄配對。舊年缺資料、待核實或只核對資助，均不能證明收生門檻或面試要求已改。</p>
  </details>`}function E(e,t,r){let{row:i,previous:a,flags:o,warning:s}=e,{schedule:c,review:l}=i,u=[o.notice?`已核實面試修訂`:o.interview?`面試資料補充`:``,o.admission?`收生資料核對`:``,i.formerTitles?`有舊名稱`:``,``+c.label],d=t.scan?.marked.get(i.index),f=[...c.sources,...l?.sources||[]],p=f.filter(([,e],t)=>f.findIndex(([,t])=>e===t)===t);return`<article class="plan-card updates-card" data-update-index="${i.index}">
    <small>${n([i.institution,x(i),i.route].join(` · `))}</small>
    <h4>${n([i.code,i.title].filter(Boolean).join(` · `))}</h4>
    <div class="plan-row">${u.filter(Boolean).map(b).join(``)}</div>
    ${s?`<p class="updates-note" data-update-warning>${n(s)}</p>`:``}
    ${o.conflict?`<p class="updates-note">${n(c.note)}</p>`:``}
    ${c.revision?`<p><strong>本版整理</strong>　${n(c.revision)}</p>`:``}
    ${o.conflict?``:`<p>${n(c.note)}</p>`}
    ${i.intake?.successor?`<p>參照現行名稱　${n(i.intake.successor)}</p>`:``}
    ${i.formerTitles?`<p>舊名稱　${n(i.formerTitles.join(`、`))}</p>`:``}
    ${c.dates.map(e=>`<p><b>${n(e.date)}${e.end?` 至 `+n(e.end):``}</b>　${n(e.label)}</p>`).join(``)}
    <p class="hint">${o.intake?`課程異動`:`面試資料`}核對日 ${n(c.checkedOn||`待核實`)}</p>
    ${l?`<p><b>收生核對範圍</b>　${n(l.scope)}</p><p>${n(l.note||``)}</p>
      <p class="hint">收生資料核對日 ${n(l.reviewed)}</p>`:``}
    ${d?`<p class="updates-note">本機檢查報告 · ${n(t.scan.day)}　${d.map(e=>C[e]).join(`、`)}。只供跟進。</p>`:``}
    <div class="plan-row">${p.map(y).join(``)}</div>
    ${a?T(i,a,t.type===`years`):``}
    <div class="plan-row">
      <button class="outline small" data-update-course>${o.intake?`查閱異動公告`:`課程、收生及面試`}</button>
      ${o.intake?``:`<button class="back small" data-update-save>${r?`查看清單`:`加入清單`}</button>`}
    </div>
  </article>`}function D(e){if(!e)return``;let{count:t,day:r}=e,i=new Date(Date.parse(r)+12096e5).toISOString().slice(0,10);return`<div class="updates-note">
    <p>${n(r)} 本機報告 · ${e.courses} 項課程，${e.total} 個網址。${t.changed} 個有變，${t.failed} 個讀取失敗，${t.initial} 個首次讀取，${t.unchanged} 個未見變動。</p>
    <p>按報告日期推算，下次例行檢查於 ${n(i)} 到期。讀取成功也不能確認面試安排。</p>
    <div class="plan-row"><button class="outline small" data-update-filter="scan">看 ${e.marked.size} 項需覆查的課程</button>
    <button class="back small" data-update-unload>移除本機報告</button></div></div>`}function O(t,i){let a=r(),o=f(e,a),s=d(o,i),c=[...new Set(o.map(e=>e.row.institution))].sort((e,t)=>e.localeCompare(t,`zh-HK`)),m=[...new Set(o.map(e=>e.row.year).filter(Boolean))].sort().reverse(),h=e=>t.querySelector(e),y=(e,t)=>`<button data-update-filter="${e}"><b>${o.filter(t=>t.flags[e]).length}</b>${t}</button>`;t.innerHTML=`<section class="updates">
    <h3>院校資料更新中心</h3>
    <p>最近整理 ${n(o[0]?.day||`待核實`)} · 香港日期 ${n(a)}</p>
    <p class="hint">核對日是本站檢視資料的日期，校方公布時間可能不同。申請前請重看當屆公告及個人通知。</p>
    <div class="updates-counts">
      ${y(`notice`,`已核實面試修訂`)}${y(`intake`,`停收及更名等`)}${y(`conflict`,`官方資料有差異`)}${y(`unknown`,`面試待核實`)}
    </div>
    <div class="plan-row">
      <button class="outline small" data-update-alerts></button>
      <button class="back small" data-update-filter="years">比較新舊學年</button>
      <button class="back small" data-update-filter="due">到期要再查</button>
    </div>
    <section class="plan-section">
      <label class="plan-field">搜尋課程名稱、院校或編號
        <input type="search" maxlength="80" id="update-query" placeholder="例如 JS1102、護理、THEi" autocomplete="off" value="${n(s.query)}">
      </label>
      <div class="plan-grid">
        <label class="plan-field">資料類別<select id="update-type"></select></label>
        <label class="plan-field">收藏範圍<select id="update-only">${v({all:`所有課程`,saved:`只看我的收藏`,alerts:`只看收藏待看項目`},s.only)}</select></label>
        <label class="plan-field">名錄學年<select id="update-year">${_(``,`所有學年`,s.year)}${m.map(e=>_(e,e,s.year)).join(``)}${_(`unknown`,`學年待核實`,s.year)}</select></label>
        <label class="plan-field">院校<select id="update-school">${_(``,`所有院校`,s.school)}${c.map(e=>_(e,e,s.school)).join(``)}</select></label>
      </div>
      <div class="plan-row"><button class="back small" data-update-clear>清除篩選，查看全部</button>
        <button class="path-text" data-update-filter="recent">最近整理</button></div>
      <span data-update-help class="hint"></span>
    </section>
    <details class="updates-scan">
      <summary>雙週檢查如何運作？</summary>
      <p>排程每兩星期檢查一次來源。來源內容有變，可能只是版面調整。本站只採用已核對學年、院校、課程和途徑的修訂，亦不會代院校發邀請。</p>
      <p>如有檢查程式產生的 latest.json，可在本分頁讀取。只對照名錄內的來源狀態，不會上載、寫入裝置紀錄或改動課程。</p>
      <label class="plan-field">選取檢查報告（上限 3 MiB）<input id="update-scan" type="file" accept=".json,application/json"></label>
      <p role="status" data-update-file-status></p><div data-update-scan-body></div>
    </details>
    <p role="status" tabindex="-1" data-update-count></p>
    <div class="plan-list" data-update-results></div>
    <div class="plan-row" data-update-paging></div>
  </section>`;let b=h(`[data-update-count]`);function x(){let e=o.filter(e=>e.alert&&i.isSaved(e.row.index)).length;h(`[data-update-alerts]`).textContent=`收藏待看 ${e} 項`}function C(){let e=i.state.updateScan;h(`#update-type`).innerHTML=v(e?{...l,scan:`本機報告需覆查`}:l,s.type),h(`[data-update-scan-body]`).innerHTML=D(e),e&&(h(`.updates-scan`).open=!0)}function w(e=!1){s.index??(i.state.updates=s);let n={...s,scan:i.state.updateScan},{results:r,otherCount:a}=function(e,t,n){let r=p(e,t,n);return{results:r,otherCount:!r.length&&t.query.trim()&&t.type!==`all`&&t.index==null?p(e,{...t,type:`all`},n).length:0}}(o,n,i.store.records);s.page=Math.max(0,Math.min(s.page,Math.ceil(r.length/S)-1));let c=s.page*S;for(let e of t.querySelectorAll(`.updates-counts button`))e.dataset.updateFilter===s.type?e.setAttribute(`aria-current`,`true`):e.removeAttribute(`aria-current`);let u=s.index==null?s.type===`scan`?`本機報告`:l[s.type]:`指定課程`;b.textContent=u+` · `+(r.length?`共 ${r.length} 項，顯示第 ${c+1} 至 ${Math.min(c+S,r.length)} 項`:a?`這個類別沒有相符項目。其他類別有 ${a} 項符合目前的搜尋及篩選條件。`:s.only!==`all`&&!i.store.records.size?`尚未收藏課程，請先將課程加入清單。`:`未有相符項目，請檢查搜尋字詞或篩選條件。`),h(`[data-update-help]`).textContent=s.only===`alerts`?`收藏待看包括本版修訂、收生核對、舊名稱、資料差異及到期提示。數量按課程計算，查看後仍會保留。`:s.type===`years`?`只比較名錄明確對應且兩年均有年份的項目，篩選按較新一年的資料。`:s.type===`unknown`?`院校的面試安排仍待核實。請查閱當屆通告，切勿當作免面試。`:s.type===`notice`?`本站已核對修訂內容。是否需要出席面試，請以院校給你的個人通知為準。`:s.type===`conflict`?`官方來源的說法有差異。請對照下方的資料，向院校確認安排。`:s.type===`due`?`名錄學年或所有所列日期已過，或面試資料已滿 14 天未核對。`:s.type===`recent`?`按核對日期排序。內容包括本版補充、資料差異、收生核對及課程異動。搜尋其他課程可切換「全部現行課程及異動」。`:s.index==null?`同一課程可屬多個類別。篩選課程異動時，學年依照原名錄標示。`:`下次修改篩選條件時會取消單一課程限制。`,h(`[data-update-results]`).innerHTML=r.slice(c,c+S).map(e=>E(e,n,i.isSaved(e.row.index))).join(``),h(`[data-update-paging]`).innerHTML=a?`<button class="outline small" data-update-broaden>保留其他條件，搜尋全部類別</button>`:r.length>S?`<button class="outline small" data-update-page="-1" ${c?``:`disabled`}>上一頁</button>
       ${s.page+1} / ${Math.ceil(r.length/S)}
       <button class="outline small" data-update-page="1" ${c+S>=r.length?`disabled`:``}>下一頁</button>`:``,x(),e&&(b.focus({preventScroll:!0}),b.scrollIntoView({block:`center`}))}function T(e=`all`,t=`all`){Object.assign(s,u(e,t)),i.replaceOrigin(null);for(let e of[`query`,`type`,`only`,`year`,`school`])h(`#update-`+e).value=s[e];w(!0)}function O(){s.index=null,s.page=0,i.replaceOrigin(null);for(let e of[`query`,`type`,`only`,`year`,`school`])s[e]=h(`#update-`+e).value;w()}for(let e of[`type`,`only`,`year`,`school`])h(`#update-`+e).onchange=O;h(`#update-query`).oninput=e=>{e.isComposing||O()},h(`#update-query`).oncompositionend=O;let k=h(`[data-update-file-status]`),A=0;h(`#update-scan`).onchange=async n=>{let r=n.target.files[0];if(!r)return;let o=++A,c=()=>o===A&&t.isConnected&&t.closest(`dialog`)?.open,l;n.target.value=``;try{if(r.size>3145728)throw Error();l=g(await r.text(),e,a)}catch{c()&&(k.textContent=`檔案未能讀取。請確認格式、日期、名錄版本及大小，原有資料已保留。`);return}c()&&(i.state.updateScan=l,s.type===`scan`&&(s.page=0),k.textContent=`已在這個分頁讀取。只顯示網站檢查狀態。`,C(),w())},t.onclick=e=>{let t=e.target.closest(`button`);if(!t)return;let n=t.dataset;if(n.updateFilter)return T(n.updateFilter);if(n.updateClear!==void 0)return T();if(n.updateBroaden!==void 0)return s.type=h(`#update-type`).value=`all`,s.page=0,w(!0);if(n.updateAlerts!==void 0)return T(`all`,`alerts`);if(n.updatePage)return s.page+=Number(n.updatePage),w(!0);if(n.updateUnload!==void 0){A++,delete i.state.updateScan,s.type===`scan`&&(s.type=`recent`,s.page=0),k.textContent=`已移除本機報告。`,C(),w();return}let r=Number(t.closest(`[data-update-index]`)?.dataset.updateIndex);if(n.updateCourse!==void 0)return i.openCourse(r);if(n.updateSave!==void 0){if(i.isSaved(r))return i.openPlan(r);i.saveCourse(r)&&(t.textContent=`查看清單`,x())}},C(),w()}export{O as renderUpdates};