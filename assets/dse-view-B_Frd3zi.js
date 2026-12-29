import{a as e,i as t,n,o as r,r as i,t as a}from"./dse-DLmgo7AE.js";import{c as o,n as s,o as c,s as l}from"./catalogue-search-IrZcDzsK.js";var u=()=>({status:`all`,level:``,query:``,limit:8,checked:!1,input:{zh:``,en:``,math:``,csd:``,ext:``,extGrade:``,electives:[[``,``],[``,``],[``,``]]}}),d=i.map(e=>[e,e===`U`?`U（不予評級）`:e]),f=`<button type="button" class="back small" data-dse-reset>清除成績</button>`;function p(i,m){let h=m.escapeHTML,g=m.state.dse??=u(),_=g.input,v=new Map(m.rows.map(e=>[e.index,e])),y=v.get(m.index),b=y?.code||y?.title||``;m.resume&&g.checked&&m.visit.filters&&Object.assign(g,m.visit.filters),y&&!m.resume&&Object.assign(g,{query:b,history:!1,status:`all`,level:``,limit:8});let x=(e,t,n,r,i=`未填`)=>`<label class="plan-field" for="dse-${e}">${t}
    <select id="dse-${e}" class="select" autocomplete="off"${[`status`,`level`].includes(e)?``:` aria-describedby="dse-error"`}>
    ${i?`<option value="">${i}</option>`:``}${r.map(([e,t])=>`<option value="${h(e)}"${e===n?` selected`:``}>${h(t)}</option>`).join(``)}</select></label>`,S=e=>`<div class="dse-pair">${x(`subject-`+e,`選修 `+e,_.electives[e-1][0],Object.entries(r),`未選科目`)}
    ${x(`grade-`+e,`等級 `+e,_.electives[e-1][1],d)}</div>`;i.innerHTML=`<div class="dse-pane">
    <h3>用預計成績揀課程</h3>
    <p class="plan-note">以 2027/28 本地 DSE 一般途徑試算。只比對單次考試甲類科目及 M1／M2。應用學習、其他語言、替代資格、特殊及彈性取錄須另向院校查詢。</p>
    ${y?`<p class="plan-note">正在查核 ${h(y.institution)} · ${h(y.title)}。配對後可清除搜尋查看其他課程。</p>`:``}
    <form autocomplete="off" class="plan-card" id="dse-form">
      <div class="plan-grid">
        <div class="dse-pair">${x(`zh`,`中國語文`,_.zh,d)}${x(`en`,`英國語文`,_.en,d)}</div>
        <div class="dse-pair">${x(`math`,`數學必修`,_.math,d)}${x(`csd`,`公民科`,_.csd,[[`pass`,`達標`],[`fail`,`未達標`]])}</div>
        ${S(1)}${S(2)}${S(3)}
        <div class="dse-pair">${x(`ext`,`數學延伸`,_.ext,[[`M1`,`M1`],[`M2`,`M2`]],`未選單元`)}
        ${x(`ext-grade`,`延伸等級`,_.extGrade,d)}</div>
      </div>
      <label class="dse-tick"><input type="checkbox" id="dse-complete" ${_.complete?`checked`:``}>已填齊所有選修及延伸科目</label>
      <p class="plan-note">未勾選時，欠缺的選修科會列為待核實。成績只留在目前分頁，重載即清除。共用電腦請在交機前清除成績。</p>
      <div id="dse-error" role="alert"></div>
      <div class="plan-row"><button class="cta small" type="submit" data-dse-check>配對課程</button>${f}</div>
    </form>
    <div id="dse-results"></div></div>`;let C=e=>i.querySelector(`#dse-`+e),w=e=>C(e).value,T=C(`results`),E=C(`form`),D=[];function O(){for(let e of[`zh`,`en`,`math`,`csd`,`ext`])_[e]=w(e);_.extGrade=w(`ext-grade`),_.electives=[1,2,3].map(e=>[w(`subject-`+e),w(`grade-`+e)]),_.complete=C(`complete`).checked,C(`error`).textContent=``,E.querySelectorAll(`[aria-invalid]`).forEach(e=>e.removeAttribute(`aria-invalid`)),T.replaceChildren(),g.checked=!1}let k=e=>Number(e.toFixed(2));function A(e){if(!e)return``;let t=e.total===null?null:k(e.total-e.average);return`<div class="dse-comparison"><strong>${e.total===null?`試算資料未齊`:`試算 `+e.total+` 分`}</strong>
      <p>${e.historyYear} 錄取平均 ${e.average} 分${t===null?``:t===0?` · 與平均相同`:` · 比平均`+(t>0?`高 `:`低 `)+Math.abs(t)+` 分`}</p>
      <p>${e.method}。${e.items.length?e.items.map(e=>e.name+` `+e.points+(e.factor===1?``:` × `+e.factor)).join(` ＋ `):e.weighted?`請填妥中英數及至少兩科有數字等級的選修或延伸。`:`請填妥中英文及另外三科有數字等級的科目。`}</p>
      <p>只按已填科目及此課程計分方法估算。歷屆平均分並非最低要求或取錄線，不同課程計分不可直接比較。</p></div>`}let j=(e,t)=>`<button type="button" class="back small" data-dse-open="${e.index}">${h(t)}</button>`;function M(e){let{row:n,status:r,problems:i,pending:o,conditions:s,score:c}=e,l=[...n.sources.filter(([,e],t)=>t===0||/jupas.edu.hk\/tc\/programme|entry-requirements|admission-score-for/.test(e)),...n.review?.sources??[],...c?.sources??[]],u=[...new Map(l.map(([e,t])=>[t,e])).entries()],d=r===`pass`?[]:a(n,D);return`<article class="plan-card" data-dse-result="${r}" data-dse-index="${n.index}">
      <div class="plan-row"><span class="plan-tag">${t[r]}</span><small>${h(n.year||`學年待核實`)} · ${h(n.level)}</small></div>
      <h4>${h([n.code,n.title].filter(Boolean).join(` · `))}</h4>
      <p>${h(n.institution)} · ${h(n.route)}</p>
      ${i.length?`<p class="dse-gaps">${h(i.join(`　`))}</p>`:``}
      ${o.length?`<p>${h(o.join(`　`))}</p>`:``}
      ${s.length?`<p class="plan-note">${h(s.join(` · `))}</p>`:``}
      ${A(c)}
      <div class="plan-row">
        ${j(n,`課程詳情`)}
        <button type="button" class="outline small" data-dse-save="${n.index}">${m.isSaved(n.index)?`查看清單`:`加入清單`}</button>
        <button type="button" class="back small" data-dse-path="${n.index}">升學路線</button>
      </div>
      ${d.length?`<details><summary>同學科範疇內符合已核對科目要求的其他選擇</summary>${d.map(({row:e})=>j(e,[e.institution,e.code,e.title].filter(Boolean).join(` · `))).join(``)}</details>`:``}
      <details><summary>核對條件及來源</summary>
        <p>${h(n.review?.note??`請覆核其他資格、甄選、語言及面試要求。`)}</p>
        <p class="hint">${n.review?.reviewed?`收生資料核對日 `+h(n.review.reviewed)+`（本站核對，不是院校公布日期）`:`本條目未另列收生核對日期，請查閱官方來源。`}</p>
        ${u.map(([e,t])=>`<a href="${h(e)}" target="_blank" rel="noopener noreferrer">${h(t)} ↗</a>`).join(``)}</details>
    </article>`}function N(){let{status:e,level:t,limit:n,history:r}=g;m.visit.filters={status:e,level:t,limit:n,history:r,query:g.query};let i=l(g.query),a=D.filter(({row:e,status:t,score:n})=>(g.status===`all`||g.status===t)&&(!g.level||e.level===g.level)&&(!g.history||n)&&(y&&g.query===b?e.index===y.index:c(e,i)));C(`count`).textContent=[`篩選結果共 `+a.length+` 個課程`,o(i),s(i)].filter(Boolean).join(` · `),C(`cards`).innerHTML=a.length?a.slice(0,g.limit).map(M).join(``):`<p class="plan-note">沒有符合目前篩選的課程。請檢查學年、程度及配對狀態，或改用課程編號。</p>`,C(`more`).hidden=a.length<=g.limit}function P(t){let r=e(_);if(r.errors.length){C(`error`).textContent=r.errors.join(` `);for(let e of r.invalidFields)C(e)?.setAttribute(`aria-invalid`,`true`);t&&C(r.invalidFields[0])?.focus();return}let i={pass:0,fail:1,review:2};D=m.rows.filter(e=>!e.archived&&!e.intake).map(e=>n(e,r)).sort((e,t)=>i[e.status]-i[t.status]||Number(!!t.score)-Number(!!e.score)||e.row.index-t.row.index),g.checked=!0;let a=e=>D.filter(t=>t.status===e).length;T.innerHTML=`<h3 id="dse-heading" tabindex="-1">科目要求初步配對</h3>
      <p class="plan-note">比較 ${D.length} 個跨學年選項。「符合」只表示通過已核對的科目要求；「待核實」不表示不合資格。歷屆平均分及面試要求須另行核對，符合最低要求不代表取錄。</p>
      <div class="plan-grid">
        ${x(`status`,`配對狀態`,g.status,[[`all`,`全部 `+D.length],[`pass`,`符合 `+a(`pass`)],[`fail`,`未達 `+a(`fail`)],[`review`,`待核實 `+a(`review`)]],``)}
        ${x(`level`,`課程程度`,g.level,[`學士`,`副學士`,`高級文憑`].map(e=>[e,e]),`所有程度`)}
        <label class="plan-field" for="dse-query">搜尋院校、課程或編號<input type="search" id="dse-query" value="${h(g.query)}" autocomplete="off" placeholder="例如 JS3648"></label>
        <label class="dse-tick"><input type="checkbox" id="dse-history" ${g.history?`checked`:``}>只看可比較歷屆平均的課程</label>
      </div>
      <p id="dse-count" role="status"></p>
      <div id="dse-cards" class="plan-list"></div>
      <button class="outline small" type="button" id="dse-more">再看 8 個課程</button>`;function o(){Object.assign(g,{status:w(`status`),level:w(`level`),query:w(`query`),history:C(`history`).checked,limit:8}),N()}for(let e of[`status`,`level`,`history`])C(e).onchange=o;C(`query`).oninput=o,C(`more`).onclick=()=>{let e=g.limit;g.limit+=8,N();let t=C(`cards`).children[e];t?.querySelector(`button`)?.focus({preventScroll:!0}),t?.scrollIntoView({block:`start`,behavior:`instant`})},N(),t&&(C(`heading`).focus({preventScroll:!0}),C(`heading`).scrollIntoView({block:`start`,behavior:`instant`}))}E.onchange=O,E.onsubmit=e=>{e.preventDefault(),O(),Object.assign(g,{status:`all`,level:``,query:b,history:!1,limit:8}),P(!0)},i.querySelector(`[data-dse-reset]`).onclick=()=>{m.state.dse=u(),p(i,m),C(`zh`).focus()},T.onclick=e=>{let t=e.target.closest(`button`);if(!t)return;let{dseOpen:n,dseSave:r,dsePath:i}=t.dataset,a=Number(n??r??i);v.has(a)&&(n===void 0?i===void 0?m.isSaved(a)?m.openPlan(a):(m.saveCourse(a),m.isSaved(a)&&(t.textContent=`查看清單`)):m.openPath(a):m.openCourse(a))},g.checked&&P(!1)}export{p as renderDse};