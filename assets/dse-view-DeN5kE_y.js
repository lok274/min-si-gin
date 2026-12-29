import{a as e,i as t,n,o as r,r as i,t as a}from"./dse-Ct5MFVlS.js";import{a as o,o as s}from"./catalogue-search-DQwPaS7I.js";var c=()=>({status:`all`,level:``,query:``,limit:8,checked:!1,input:{zh:``,en:``,math:``,csd:``,ext:``,extGrade:``,electives:[[``,``],[``,``],[``,``]]}}),l=i.map(e=>[e,e===`U`?`U（不予評級）`:e]),u=`<button type="button" class="back small" data-dse-reset>清除成績</button>`;function d(i,f){let p=f.escapeHTML,m=f.state.dse??=c(),h=m.input,g=new Map(f.rows.map(e=>[e.index,e])),_=g.get(f.index),v=_?.code||_?.title||``;f.resume&&m.checked&&f.visit.filters&&Object.assign(m,f.visit.filters),_&&!f.resume&&Object.assign(m,{query:v,history:!1,status:`all`,level:``,limit:8});let y=(e,t,n,r,i=`未填`)=>`<label class="plan-field" for="dse-${e}">${t}
    <select id="dse-${e}" class="select" autocomplete="off">
    ${i?`<option value="">${i}</option>`:``}${r.map(([e,t])=>`<option value="${p(e)}"${e===n?` selected`:``}>${p(t)}</option>`).join(``)}</select></label>`,b=e=>`<div class="dse-pair">${y(`subject-`+e,`選修 `+e,h.electives[e-1][0],Object.entries(r),`未選科目`)}
    ${y(`grade-`+e,`等級 `+e,h.electives[e-1][1],l)}</div>`;i.innerHTML=`<div class="dse-pane">
    <h3>用預計成績揀課程</h3>
    <p class="plan-note">以 2027/28 本地 DSE 一般途徑試算。只比對單次考試甲類科目及 M1／M2。應用學習、其他語言、替代資格、特殊及彈性取錄須另向院校查詢。</p>
    ${_?`<p class="plan-note">正在查核 ${p(_.institution)} · ${p(_.title)}。配對後可清除搜尋查看其他課程。</p>`:``}
    <form autocomplete="off" class="plan-card" id="dse-form">
      <div class="plan-grid">
        <div class="dse-pair">${y(`zh`,`中國語文`,h.zh,l)}${y(`en`,`英國語文`,h.en,l)}</div>
        <div class="dse-pair">${y(`math`,`數學必修`,h.math,l)}${y(`csd`,`公民科`,h.csd,[[`pass`,`達標`],[`fail`,`未達標`]])}</div>
        ${b(1)}${b(2)}${b(3)}
        <div class="dse-pair">${y(`ext`,`數學延伸`,h.ext,[[`M1`,`M1`],[`M2`,`M2`]],`未選單元`)}
        ${y(`ext-grade`,`延伸等級`,h.extGrade,l)}</div>
      </div>
      <label class="dse-tick"><input type="checkbox" id="dse-complete" ${h.complete?`checked`:``}>已填齊所有選修及延伸科目</label>
      <p class="plan-note">未勾選時，欠缺的選修科會列為待核實。成績只留在目前分頁，重載即清除。共用電腦請在交機前清除成績。</p>
      <div id="dse-error" role="alert"></div>
      <div class="plan-row"><button class="cta small" type="submit" data-dse-check>配對課程</button>${u}</div>
    </form>
    <div id="dse-results"></div></div>`;let x=e=>i.querySelector(`#dse-`+e),S=e=>x(e).value,C=x(`results`),w=x(`form`),T=[];function E(){for(let e of[`zh`,`en`,`math`,`csd`,`ext`])h[e]=S(e);h.extGrade=S(`ext-grade`),h.electives=[1,2,3].map(e=>[S(`subject-`+e),S(`grade-`+e)]),h.complete=x(`complete`).checked,x(`error`).textContent=``,C.replaceChildren(),m.checked=!1}let D=e=>Number(e.toFixed(2));function O(e){if(!e)return``;let t=e.total===null?null:D(e.total-e.average);return`<div class="dse-comparison"><strong>${e.total===null?`試算資料未齊`:`試算 `+e.total+` 分`}</strong>
      <p>2026/27 錄取平均 ${e.average} 分${t===null?``:t===0?` · 與平均相同`:` · 比平均`+(t>0?`高 `:`低 `)+Math.abs(t)+` 分`}</p>
      <p>${e.method}。${e.items.length?e.items.map(e=>e.name+` `+e.points+(e.factor===1?``:` × `+e.factor)).join(` ＋ `):`請填妥中英數及至少兩科有數字等級的選修或延伸。`}</p>
      <p>只按已填科目估算。歷屆平均分僅供參考，並非取錄線。</p></div>`}let k=(e,t)=>`<button type="button" class="back small" data-dse-open="${e.index}">${p(t)}</button>`;function A(e){let{row:n,status:r,problems:i,pending:o,conditions:s,score:c}=e,l=[...n.sources.filter(([,e],t)=>t===0||/jupas.edu.hk\/tc\/programme|entry-requirements|admission-score-for/.test(e)),...n.review?.sources??[],...c?.sources??[]],u=[...new Map(l.map(([e,t])=>[t,e])).entries()],d=r===`pass`?[]:a(n,T);return`<article class="plan-card" data-dse-result="${r}" data-dse-index="${n.index}">
      <div class="plan-row"><span class="plan-tag">${t[r]}</span><small>${p(n.year||`學年待核實`)} · ${p(n.level)}</small></div>
      <h4>${p([n.code,n.title].filter(Boolean).join(` · `))}</h4>
      <p>${p(n.institution)} · ${p(n.route)}</p>
      ${i.length?`<p class="dse-gaps">${p(i.join(`　`))}</p>`:``}
      ${o.length?`<p>${p(o.join(`　`))}</p>`:``}
      ${s.length?`<p class="plan-note">${p(s.join(` · `))}</p>`:``}
      ${O(c)}
      <div class="plan-row">
        ${k(n,`課程詳情`)}
        <button type="button" class="outline small" data-dse-save="${n.index}">${f.isSaved(n.index)?`查看清單`:`加入清單`}</button>
        <button type="button" class="back small" data-dse-path="${n.index}">升學路線</button>
      </div>
      ${d.length?`<details><summary>同學科範疇內符合已核對科目要求的其他選擇</summary>${d.map(({row:e})=>k(e,[e.institution,e.code,e.title].filter(Boolean).join(` · `))).join(``)}</details>`:``}
      <details><summary>核對條件及來源</summary>
        <p>${p(n.review?.note??`請覆核其他資格、甄選、語言及面試要求。`)}</p>
        ${u.map(([e,t])=>`<a href="${p(e)}" target="_blank" rel="noopener noreferrer">${p(t)} ↗</a>`).join(``)}</details>
    </article>`}function j(){let{status:e,level:t,limit:n,history:r}=m;f.visit.filters={status:e,level:t,limit:n,history:r,query:m.query};let i=s(m.query),a=T.filter(({row:e,status:t,score:n})=>(m.status===`all`||m.status===t)&&(!m.level||e.level===m.level)&&(!m.history||n)&&(_&&m.query===v?e.index===_.index:o(e,i)));x(`count`).textContent=`篩選結果共 `+a.length+` 個課程`,x(`cards`).innerHTML=a.length?a.slice(0,m.limit).map(A).join(``):`<p class="plan-note">沒有符合目前篩選的課程。試試移除科目配對狀態或改用課程編號。</p>`,x(`more`).hidden=a.length<=m.limit}function M(t){let r=e(h);if(r.errors.length){x(`error`).textContent=r.errors.join(` `);return}let i={pass:0,fail:1,review:2};T=f.rows.filter(e=>!e.archived&&!e.intake).map(e=>n(e,r)).sort((e,t)=>i[e.status]-i[t.status]||Number(!!t.score)-Number(!!e.score)||e.row.index-t.row.index),m.checked=!0;let a=e=>T.filter(t=>t.status===e).length;C.innerHTML=`<h3 id="dse-heading" tabindex="-1">科目要求初步配對</h3>
      <p class="plan-note">比較 ${T.length} 個跨學年選項。符合最低要求不代表取錄。未達要求亦可另查其他報讀途徑。資料整理於 2026 年 12 月 26 日。</p>
      <div class="plan-grid">
        ${y(`status`,`配對狀態`,m.status,[[`all`,`全部 `+T.length],[`pass`,`符合 `+a(`pass`)],[`fail`,`未達 `+a(`fail`)],[`review`,`待核實 `+a(`review`)]],``)}
        ${y(`level`,`課程程度`,m.level,[`學士`,`副學士`,`高級文憑`].map(e=>[e,e]),`所有程度`)}
        <label class="plan-field" for="dse-query">搜尋院校、課程或編號<input type="search" id="dse-query" value="${p(m.query)}" autocomplete="off" placeholder="例如 JS3648"></label>
        <label class="dse-tick"><input type="checkbox" id="dse-history" ${m.history?`checked`:``}>只看可比較歷屆平均的課程</label>
      </div>
      <p id="dse-count" role="status"></p>
      <div id="dse-cards" class="plan-list"></div>
      <button class="outline small" type="button" id="dse-more">再看 8 個課程</button>`;function o(){Object.assign(m,{status:S(`status`),level:S(`level`),query:S(`query`),history:x(`history`).checked,limit:8}),j()}for(let e of[`status`,`level`,`history`])x(e).onchange=o;x(`query`).oninput=o,x(`more`).onclick=()=>{let e=m.limit;m.limit+=8,j();let t=x(`cards`).children[e];t?.querySelector(`button`)?.focus({preventScroll:!0}),t?.scrollIntoView({block:`start`,behavior:`instant`})},j(),t&&(x(`heading`).focus({preventScroll:!0}),x(`heading`).scrollIntoView({block:`start`,behavior:`instant`}))}w.onchange=E,w.onsubmit=e=>{e.preventDefault(),E(),Object.assign(m,{status:`all`,level:``,query:v,history:!1,limit:8}),M(!0)},i.querySelector(`[data-dse-reset]`).onclick=()=>{f.state.dse=c(),d(i,f),x(`zh`).focus()},C.onclick=e=>{let t=e.target.closest(`button`);if(!t)return;let{dseOpen:n,dseSave:r,dsePath:i}=t.dataset,a=Number(n??r??i);g.has(a)&&(n===void 0?i===void 0?f.isSaved(a)?f.openPlan(a):(f.saveCourse(a),f.isSaved(a)&&(t.textContent=`查看清單`)):f.openPath(a):f.openCourse(a))},m.checked&&M(!1)}export{d as renderDse};