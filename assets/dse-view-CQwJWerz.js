import{a as e,i as t,n,o as r,r as i,t as a}from"./dse-DvTnUQVQ.js";import{c as o,l as s,n as c,r as l,s as u}from"./catalogue-search-BQSLrVtt.js";var d=()=>({status:`all`,level:``,query:``,limit:8,checked:!1,input:{zh:``,en:``,math:``,csd:``,ext:``,extGrade:``,electives:[[``,``],[``,``],[``,``]]}}),f=i.map(e=>[e,e===`U`?`U（不予評級）`:e]),p=`<button type="button" class="back small" data-dse-reset>清除成績</button>`;function m(i,h){let g=h.escapeHTML,_=h.state.dse??=d(),v=_.input,y=new Map(h.rows.map(e=>[e.index,e])),b=y.get(h.index),x=b?.code||b?.title||``;h.resume&&_.checked&&h.visit.filters&&Object.assign(_,h.visit.filters),b&&!h.resume&&Object.assign(_,{query:x,history:!1,status:`all`,level:``,limit:8});let S=(e,t,n,r,i=`未填`)=>`<label class="plan-field" for="dse-${e}">${t}
    <select id="dse-${e}" class="select" autocomplete="off"${[`status`,`level`].includes(e)?``:` aria-describedby="dse-error"`}>
    ${i?`<option value="">${i}</option>`:``}${r.map(([e,t])=>`<option value="${g(e)}"${e===n?` selected`:``}>${g(t)}</option>`).join(``)}</select></label>`,C=e=>`<div class="dse-pair">${S(`subject-`+e,`選修 `+e,v.electives[e-1][0],Object.entries(r),`未選科目`)}
    ${S(`grade-`+e,`等級 `+e,v.electives[e-1][1],f)}</div>`;i.innerHTML=`<div class="dse-pane">
    <h3>用預計成績揀課程</h3>
    ${h.grade<=3?`<p class="plan-note">初中可先試科目活動。這裏的收生要求只供了解現時例子，未來學年可能有變。</p>`:``}
    ${h.grade===4?`<p class="plan-note">可以先看選修科要求。未有預計成績的科目可留空，稍後再試。</p>`:``}
    ${h.grade===5?`<p class="plan-note">分開看科目最低要求、待核實條件和歷屆平均分。到生涯檔案比較預計與目標成績，選一科先改善。</p>`:``}
    ${h.grade===6?`<p class="plan-note">對照申請清單，逐項核實報讀學年、附加要求及面試通知。</p>`:``}
    <p class="plan-note">以 2027/28 本地 DSE 一般途徑試算。只比對單次考試甲類科目及 M1／M2。應用學習、其他語言、替代資格、特殊及彈性取錄須另向院校查詢。</p>
    ${b?`<p class="plan-note">正在查核 ${g(b.institution)} · ${g(b.title)}。配對後可清除搜尋查看其他課程。</p>`:``}
    <form autocomplete="off" class="plan-card" id="dse-form">
      <div class="plan-grid">
        <div class="dse-pair">${S(`zh`,`中國語文`,v.zh,f)}${S(`en`,`英國語文`,v.en,f)}</div>
        <div class="dse-pair">${S(`math`,`數學必修`,v.math,f)}${S(`csd`,`公民科`,v.csd,[[`pass`,`達標`],[`fail`,`未達標`]])}</div>
        ${C(1)}${C(2)}${C(3)}
        <div class="dse-pair">${S(`ext`,`數學延伸`,v.ext,[[`M1`,`M1`],[`M2`,`M2`]],`未選單元`)}
        ${S(`ext-grade`,`延伸等級`,v.extGrade,f)}</div>
      </div>
      <label class="dse-tick"><input type="checkbox" id="dse-complete" ${v.complete?`checked`:``}>已填齊所有選修及延伸科目</label>
      <p class="plan-note">未勾選時，欠缺的選修科會列為待核實。成績只留在目前分頁，重載即清除。共用電腦請在交機前清除成績。</p>
      <div id="dse-error" role="alert"></div>
      <div class="plan-row"><button class="cta small" type="submit" data-dse-check>配對課程</button>${p}</div>
    </form>
    <div id="dse-results"></div></div>`;let w=e=>i.querySelector(`#dse-`+e),T=e=>w(e).value,E=w(`results`),D=w(`form`),O=[];function k(){for(let e of[`zh`,`en`,`math`,`csd`,`ext`])v[e]=T(e);v.extGrade=T(`ext-grade`),v.electives=[1,2,3].map(e=>[T(`subject-`+e),T(`grade-`+e)]),v.complete=w(`complete`).checked,w(`error`).textContent=``,D.querySelectorAll(`[aria-invalid]`).forEach(e=>e.removeAttribute(`aria-invalid`)),_.checked&&(E.innerHTML=`<p class="plan-note" role="status">成績已更改，請重新配對課程。</p>`),_.checked=!1}let A=e=>Number(e.toFixed(2));function j(e){if(!e)return``;let t=e.total===null?null:A(e.total-e.average);return`<div class="dse-comparison"><strong>${e.total===null?`試算資料未齊`:`試算 `+e.total+` 分`}</strong>
      ${e.total===null?`<p>${e.missingCore.length?`欠有效等級 · `+e.missingCore.join(`、`)+`。`:``}U 不計入五科試算。</p>`:``}
      <p>${e.historyYear} 錄取平均 ${e.average} 分${t===null?``:t===0?` · 與平均相同`:` · 比平均`+(t>0?`高 `:`低 `)+Math.abs(t)+` 分`}</p>
      <p>${e.method}。${e.items.length?e.items.map(e=>e.name+` `+e.points+(e.factor===1?``:` × `+e.factor)).join(` ＋ `):e.weighted?`請填妥中英數及至少兩科有數字等級的選修或延伸。`:`請填妥中英文及另外三科有數字等級的科目。`}</p>
      <p>只按已填科目及此課程計分方法估算。歷屆平均分並非最低要求或取錄線，不同課程計分不可直接比較。</p></div>`}let M=(e,t)=>`<button type="button" class="back small" data-dse-open="${e.index}">${g(t)}</button>`;function N(e){let{row:n,status:r,problems:i,pending:o,conditions:s,score:c,missing:l}=e,u=o.filter(e=>!l.includes(e)),d=[...n.sources.filter(([,e],t)=>t===0||/jupas.edu.hk\/tc\/programme|entry-requirements|admission-score-for/.test(e)),...n.review?.sources??[],...c?.sources??[]],f=[...new Map(d.map(([e,t])=>[t,e])).entries()],p=r===`pass`?[]:a(n,O);return`<article class="plan-card" data-dse-result="${r}" data-dse-index="${n.index}">
      <div class="plan-row"><span class="plan-tag">${t[r]}</span><small>${g(n.year||`學年待核實`)} · ${g(n.level)}</small></div>
      <h4>${g([n.code,n.title].filter(Boolean).join(` · `))}</h4>
      <p>${g(n.institution)} · ${g(n.route)}</p>
      ${i.length?`<p class="dse-gaps">${g(i.join(`　`))}</p>`:``}
      ${l.length?`<p>成績資料未齊 · ${g(l.join(`　`))}</p>`:``}
      ${u.length?`<p>須另行核實 · ${g(u.join(`　`))}</p>`:``}
      ${s.length?`<p class="plan-note">${g(s.join(` · `))}</p>`:``}
      ${j(c)}
      <div class="plan-row">
        ${M(n,`課程詳情`)}
        <button type="button" class="outline small" data-dse-save="${n.index}">${h.isSaved(n.index)?`查看清單`:`加入清單`}</button>
        <button type="button" class="back small" data-dse-path="${n.index}">升學路線</button>
      </div>
      ${p.length?`<details><summary>同學科範疇內符合已核對科目要求的其他選擇</summary>${p.map(({row:e})=>M(e,[e.institution,e.code,e.title].filter(Boolean).join(` · `))).join(``)}</details>`:``}
      <details><summary>核對條件及來源</summary>
        <p>${g(n.review?.note??`請覆核其他資格、甄選、語言及面試要求。`)}</p>
        <p class="hint">${n.review?.reviewed?`收生資料核對日 `+g(n.review.reviewed)+`（本站核對，不是院校公布日期）`:`本條目未另列收生核對日期，請查閱官方來源。`}</p>
        ${f.map(([e,t])=>`<a href="${g(e)}" target="_blank" rel="noopener noreferrer">${g(t)} ↗</a>`).join(``)}</details>
    </article>`}function P(){let{status:e,level:t,limit:n,history:r}=_;h.visit.filters={status:e,level:t,limit:n,history:r,query:_.query};let i=o(_.query),a=O.filter(({row:e,status:t,score:n})=>(_.status===`all`||_.status===t)&&(!_.level||e.level===_.level)&&(!_.history||n)&&(b&&_.query===x?e.index===b.index:u(e,i))),d=c(i);d&&a.sort((e,t)=>d(e.row,t.row)),w(`count`).textContent=[`篩選結果共 `+a.length+` 個課程`,s(i),l(i)].filter(Boolean).join(` · `),w(`cards`).innerHTML=a.length?a.slice(0,_.limit).map(N).join(``):`<p class="plan-note">沒有符合目前篩選的課程。請檢查學年、程度及配對狀態，或改用課程編號。</p>`,w(`more`).hidden=a.length<=_.limit}function F(t){let r=e(v);if(r.errors.length){w(`error`).textContent=r.errors.join(` `);for(let e of r.invalidFields)w(e)?.setAttribute(`aria-invalid`,`true`);t&&w(r.invalidFields[0])?.focus();return}let i={pass:0,fail:1,review:2};O=h.rows.filter(e=>!e.archived&&!e.intake).map(e=>n(e,r)).sort((e,t)=>i[e.status]-i[t.status]||Number(!!t.score)-Number(!!e.score)||e.row.index-t.row.index),_.checked=!0;let a=e=>O.filter(t=>t.status===e).length;E.innerHTML=`<h3 id="dse-heading" tabindex="-1">科目要求初步配對</h3>
      <p class="plan-note">比較 ${O.length} 個跨學年選項。「符合」只表示通過已核對的科目要求；「待核實」不表示不合資格。歷屆平均分及面試要求須另行核對，符合最低要求不代表取錄。</p>
      <div class="plan-grid">
        ${S(`status`,`配對狀態`,_.status,[[`all`,`全部 `+O.length],[`pass`,`符合 `+a(`pass`)],[`fail`,`未達 `+a(`fail`)],[`review`,`待核實 `+a(`review`)]],``)}
        ${S(`level`,`課程程度`,_.level,[`學士`,`副學士`,`高級文憑`].map(e=>[e,e]),`所有程度`)}
        <label class="plan-field" for="dse-query">搜尋院校、課程或編號<input type="search" id="dse-query" value="${g(_.query)}" autocomplete="off" placeholder="例如 JS3648"></label>
        <label class="dse-tick"><input type="checkbox" id="dse-history" ${_.history?`checked`:``}>只看可比較歷屆平均的課程</label>
      </div>
      <p id="dse-count" role="status"></p>
      <div id="dse-cards" class="plan-list"></div>
      <button class="outline small" type="button" id="dse-more">再看 8 個課程</button>`;function o(){Object.assign(_,{status:T(`status`),level:T(`level`),query:T(`query`),history:w(`history`).checked,limit:8}),P()}for(let e of[`status`,`level`,`history`])w(e).onchange=o;w(`query`).oninput=o,w(`more`).onclick=()=>{let e=_.limit;_.limit+=8,P();let t=w(`cards`).children[e];t?.querySelector(`button`)?.focus({preventScroll:!0}),t?.scrollIntoView({block:`start`,behavior:`instant`})},P(),t&&(w(`heading`).focus({preventScroll:!0}),w(`heading`).scrollIntoView({block:`start`,behavior:`instant`}))}D.onchange=k,D.onsubmit=e=>{e.preventDefault(),k(),_.limit=8,E.replaceChildren(),F(!0)},i.querySelector(`[data-dse-reset]`).onclick=()=>{delete h.visit.filters,h.state.dse=d(),m(i,h),w(`zh`).focus()},E.onclick=e=>{let t=e.target.closest(`button`);if(!t)return;let{dseOpen:n,dseSave:r,dsePath:i}=t.dataset,a=Number(n??r??i);y.has(a)&&(n===void 0?i===void 0?h.isSaved(a)?h.openPlan(a):(h.saveCourse(a),h.isSaved(a)&&(t.textContent=`查看清單`)):h.openPath(a):h.openCourse(a))},_.checked&&F(!1)}export{m as renderDse};