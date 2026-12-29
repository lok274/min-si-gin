import{a as e,i as t,n,o as r,r as i,t as a}from"./dse-DvTnUQVQ.js";import{c as o,l as s,n as c,r as l,s as u}from"./catalogue-search-BQSLrVtt.js";import{t as d}from"./filter-feedback-CNh-LQX5.js";var f=()=>({status:`all`,level:``,query:``,limit:8,checked:!1,input:{zh:``,en:``,math:``,csd:``,ext:``,extGrade:``,electives:[[``,``],[``,``],[``,``]]}}),p=i.map(e=>[e,e===`U`?`U（不予評級）`:e]),m=[``,`試看現時的科目要求，將來報讀時要重新核對。`,`看看不同課程的科目要求，報讀時要再核對。`,`對照想讀的選修科，實際要求以報讀當年為準。`,`未有預計成績的科目可先留空。`,`先填一科，再按「配對課程」。未知的成績可以留空。`,`核對申請學年、附加要求和面試通知。`],h=`<button type="button" class="back small" data-dse-reset>清除成績</button>`;function g(i,_){let v=_.escapeHTML,y=_.state.dse??=f(),b=y.input,x=new Map(_.rows.map(e=>[e.index,e])),S=x.get(_.index),C=S?.code||S?.title||``;_.resume&&y.checked&&_.visit.filters&&Object.assign(y,_.visit.filters),S&&!_.resume&&Object.assign(y,{query:C,history:!1,status:`all`,level:``,limit:8});let w=(e,t,n,r,i=`未填`)=>`<label class="plan-field" for="dse-${e}">${t}
    <select id="dse-${e}" class="select" autocomplete="off">
    ${i?`<option value="">${i}</option>`:``}${r.map(([e,t])=>`<option value="${v(e)}"${e===n?` selected`:``}>${v(t)}</option>`).join(``)}</select></label>`,T=e=>`<div class="dse-pair">${w(`subject-`+e,`選修 `+e,b.electives[e-1][0],Object.entries(r),`未選科目`)}
    ${w(`grade-`+e,`等級 `+e,b.electives[e-1][1],p)}</div>`;i.innerHTML=`<div class="dse-pane">
    ${_.grade?`<p class="hint">${m[_.grade]}</p>`:``}
    <details><summary>2027/28 試算範圍</summary>
      <p>只計本地 DSE 一般途徑，同一次考試的甲類科目及 M1／M2。應用學習、其他語言、替代資格、特殊及彈性取錄請向院校查詢。</p></details>
    ${S?`<p class="plan-note">正在查核 ${v(S.institution)} · ${v(S.title)}。配對後可清除搜尋查看其他課程。</p>`:``}
    <form autocomplete="off" class="plan-card" id="dse-form">
      <fieldset><legend>必修科</legend><div class="plan-grid">
        <div class="dse-pair">${w(`zh`,`中國語文`,b.zh,p)}${w(`en`,`英國語文`,b.en,p)}</div>
        <div class="dse-pair">${w(`math`,`數學必修`,b.math,p)}${w(`csd`,`公民科`,b.csd,[[`pass`,`達標`],[`fail`,`未達標`]])}</div>
      </div></fieldset>
      <fieldset><legend>選修科及數學延伸</legend>
        <p class="hint">每行揀一科和一個等級。未有成績可留空整行。</p>
        <div class="plan-grid">
        ${T(1)}${T(2)}${T(3)}
        <div class="dse-pair">${w(`ext`,`數學延伸`,b.ext,[[`M1`,`M1`],[`M2`,`M2`]],`未選單元`)}
        ${w(`ext-grade`,`延伸等級`,b.extGrade,p)}</div>
      </div></fieldset>
      <label class="dse-tick"><input type="checkbox" id="dse-complete" ${b.complete?`checked`:``}>已填齊所有選修及延伸科目</label>
      <p class="plan-note">沒打勾的話，欠缺的選修科會列為「待核實」。成績只留在此分頁，重新載入就會清除。共用電腦請在交機前清除成績。</p>
      <div id="dse-error" role="alert" aria-atomic="true"></div>
      <div class="plan-row"><button class="cta small" type="submit" data-dse-check>配對課程</button>${h}</div>
    </form>
    <div id="dse-results"></div></div>`;let E=e=>i.querySelector(`#dse-`+e),D=e=>E(e).value,O=E(`results`),k=E(`form`),A=[];function j(){for(let e of[`zh`,`en`,`math`,`csd`,`ext`])b[e]=D(e);b.extGrade=D(`ext-grade`),b.electives=[1,2,3].map(e=>[D(`subject-`+e),D(`grade-`+e)]),b.complete=E(`complete`).checked,E(`error`).textContent=``,k.querySelectorAll(`[aria-invalid]`).forEach(e=>{e.removeAttribute(`aria-invalid`),e.removeAttribute(`aria-describedby`)}),y.checked&&(O.innerHTML=`<p class="plan-note" role="status">成績已更改，請重新配對課程。</p>`),y.checked=!1}let M=e=>Number(e.toFixed(2));function N(e){if(!e)return``;let t=e.total===null?null:M(e.total-e.average);return`<div class="dse-comparison"><strong>${e.total===null?`試算資料未齊`:`試算 `+e.total+` 分`}</strong>
      ${e.total===null?`<p>${e.missingCore.length?`欠有效等級 · `+e.missingCore.join(`、`)+`。`:``}U 不計入五科試算。</p>`:``}
      <p>${e.historyYear} 錄取平均 ${e.average} 分${t===null?``:t===0?` · 與平均相同`:` · 比平均`+(t>0?`高 `:`低 `)+Math.abs(t)+` 分`}</p>
      <p>${e.method}。${e.items.length?e.items.map(e=>e.name+` `+e.points+(e.factor===1?``:` × `+e.factor)).join(` ＋ `):e.weighted?`請填妥中英數及至少兩科有數字等級的選修或延伸。`:`請填妥中英文及另外三科有數字等級的科目。`}</p>
      <p>只按已填科目及此課程計分方法估算。歷屆平均分並非最低要求或取錄線，不同課程計分不可直接比較。</p></div>`}let P=(e,t)=>`<button type="button" class="back small" data-dse-open="${e.index}">${v(t)}</button>`;function F({problems:e,missing:t},n){let r=e[0]||t[0]||n[0];if(!r)return``;let i=/^(中文|英文|數學必修) ≥ ([1-5])（預計([1-5])）$/.exec(r),a=e.length?`先看這項要求`:t.length?`先補充資料`:`先核對這一項`;if(i){let[,e,t,n]=i;return`<p class="dse-first dse-gaps"><strong>先留意${e}</strong>
        預計第 ${n} 級，要求至少第 ${t} 級。<br>相差 ${Number(t)-Number(n)} 級。</p>`}return`<p class="dse-first${e.length?` dse-gaps`:``}"><strong>${a}</strong>${v(r)}</p>`}function I(e){let{row:n,status:r,problems:i,pending:o,conditions:s,score:c,missing:l}=e,u=o.filter(e=>!l.includes(e)),d=i.length+o.length-1,f=[...n.sources.filter(([,e],t)=>t===0||/jupas.edu.hk\/tc\/programme|entry-requirements|admission-score-for/.test(e)),...n.review?.sources??[],...c?.sources??[]],p=[...new Map(f.map(([e,t])=>[t,e])).entries()],m=r===`pass`?[]:a(n,A);return`<article class="plan-card" data-dse-result="${r}" data-dse-index="${n.index}">
      <div class="plan-row"><span class="plan-tag">${t[r]}</span><small>${v(n.year||`學年待核實`)} · ${v(n.level)}</small></div>
      <h4>${v([n.code,n.title].filter(Boolean).join(` · `))}</h4>
      <p>${v(n.institution)} · ${v(n.route)}</p>
      ${F(e,u)}
      ${y.history?N(c):``}
      <div class="plan-row">
        ${P(n,`課程詳情`)}
        <button type="button" class="outline small" data-dse-save="${n.index}">${_.isSaved(n.index)?`查看清單`:`加入清單`}</button>
        <button type="button" class="back small" data-dse-path="${n.index}">升學路線</button>
      </div>
      <details class="dse-details"><summary>查看完整要求及來源${d>0?`（另有 ${d} 項要留意）`:``}</summary>
        ${i.length?`<p class="dse-gaps">未達要求 · ${v(i.join(`　`))}</p>`:``}
        ${l.length?`<p>成績資料未齊 · ${v(l.join(`　`))}</p>`:``}
        ${u.length?`<p>須另行核實 · ${v(u.join(`　`))}</p>`:``}
        ${s.length?`<p class="plan-note">${v(s.join(` · `))}</p>`:``}
        ${y.history?``:N(c)}
        <p>${v(n.review?.note??`請覆核其他資格、甄選、語言及面試要求。`)}</p>
        <p class="hint">${n.review?.reviewed?`收生資料核對日 `+v(n.review.reviewed)+`（本站核對，不是院校公布日期）`:`本條目未另列收生核對日期，請查閱官方來源。`}</p>
        ${p.map(([e,t])=>`<a href="${v(e)}" target="_blank" rel="noopener noreferrer">${v(t)} ↗</a>`).join(``)}</details>
      ${m.length?`<details><summary>看看其他相關課程</summary><p>同一學科範疇，符合已核對的科目要求。</p>${m.map(({row:e})=>P(e,[e.institution,e.code,e.title].filter(Boolean).join(` · `))).join(``)}</details>`:``}
    </article>`}let L;function R(e=0){let{status:t,level:n,limit:r,history:i}=y;_.visit.filters={status:t,level:n,limit:r,history:i,query:y.query};let a=o(y.query),f=[[`配對狀態`,e=>y.status===`all`||y.status===e.status],[`課程程度`,e=>!y.level||e.row.level===y.level],[`只看可比較歷屆平均的課程`,e=>!y.history||e.score]],p=({row:e})=>S&&y.query===C?e.index===S.index:u(e,a),m=A.filter(e=>f.every(([,t])=>t(e))&&p(e)),h=c(a);h&&m.sort((e,t)=>h(e.row,t.row));let g=!m.length&&!s(a)?d(A.filter(p),f):null;E(`count`).textContent=[`篩選結果共 `+m.length+` 個課程`,s(a),l(a),L?`已放寬`+L.label+`，成績不變。`:``].filter(Boolean).join(` · `),e?E(`cards`).insertAdjacentHTML(`beforeend`,m.slice(e,y.limit).map(I).join(``)):E(`cards`).innerHTML=m.length?m.slice(0,y.limit).map(I).join(``):`<p class="plan-note">沒有符合目前篩選的課程。這不代表沒有升學選擇。${v(g?.hint||``)}</p>
      ${g?.count?`<button type="button" class="outline recovery" id="dse-relax">放寬${v(g.label)}，查看 ${g.count} 個課程</button>`:``}`;function b(e){Object.assign(y,e),E(`level`).value=y.level,E(`status`).value=y.status,E(`history`).checked=!!y.history,R(),E(`count`).focus({preventScroll:!0}),E(`count`).scrollIntoView({block:`center`,behavior:`instant`})}g?.count&&(E(`relax`).onclick=()=>{L={label:g.label,previous:{status:t,level:n,history:i,limit:r}};let e=[[`status`,`all`],[`level`,``],[`history`,!1]];b(Object.fromEntries(g.indices.map(t=>e[t])))}),E(`undo`).hidden=!L,E(`undo`).onclick=()=>{let e=L.previous;L=null,b(e)},E(`more`).hidden=m.length<=y.limit}function z(t){L=null;let r=e(b);if(r.errors.length){let e=E(r.invalidFields[0]),n=E(`error`);e.closest(`.dse-pair`).append(n);let i=r.invalidFields[0].match(/-(\d+)$/)?.[1],a=r.errors[0];i&&!D(`grade-`+i)&&(a=`請揀等級，或清除這行的科目。`),i&&!D(`subject-`+i)&&(a=`請揀科目，或清除這行的等級。`),n.textContent=i?`選修 ${i} · ${a}`:a,e.setAttribute(`aria-invalid`,`true`),e.setAttribute(`aria-describedby`,`dse-error`),t&&(e.focus({preventScroll:!0}),e.closest(`.dse-pair`).scrollIntoView({block:`center`,behavior:`instant`}));return}let i={pass:0,fail:1,review:2};A=_.rows.filter(e=>!e.archived&&!e.intake).map(e=>n(e,r)).sort((e,t)=>i[e.status]-i[t.status]||Number(!!t.score)-Number(!!e.score)||e.row.index-t.row.index),y.checked=!0;let a=e=>A.filter(t=>t.status===e).length;O.innerHTML=`<h3 id="dse-heading" tabindex="-1">科目要求初步配對</h3>
      <p class="plan-note">共 ${A.length} 個跨學年選項。<br>「符合」只計已核對的科目要求，不保證取錄。<br>「待核實」要再查證。請另查歷屆平均分和面試要求。</p>
      <div class="plan-grid">
        ${w(`status`,`配對狀態`,y.status,[[`all`,`全部 `+A.length],[`pass`,`符合 `+a(`pass`)],[`fail`,`未達 `+a(`fail`)],[`review`,`待核實 `+a(`review`)]],``)}
        ${w(`level`,`課程程度`,y.level,[`學士`,`副學士`,`高級文憑`].map(e=>[e,e]),`所有程度`)}
        <label class="plan-field" for="dse-query">搜尋院校、課程或編號<input type="search" id="dse-query" value="${v(y.query)}" autocomplete="off" placeholder="例如 JS3648"></label>
        <label class="dse-tick"><input type="checkbox" id="dse-history" ${y.history?`checked`:``}>只看可比較歷屆平均的課程</label>
      </div>
      <p id="dse-count" role="status" tabindex="-1"></p>
      <button type="button" class="outline recovery" id="dse-undo" hidden>復原篩選</button>
      <div id="dse-cards" class="plan-list"></div>
      <button class="outline small" type="button" id="dse-more">再看 8 個課程</button>`;function o(){L=null,Object.assign(y,{status:D(`status`),level:D(`level`),query:D(`query`),history:E(`history`).checked,limit:8}),R()}for(let e of[`status`,`level`,`history`])E(e).onchange=o;E(`query`).oninput=o,E(`more`).onclick=()=>{let e=y.limit;y.limit+=8,R(e);let t=E(`cards`).children[e];t?.querySelector(`button`)?.focus({preventScroll:!0}),t?.scrollIntoView({block:`start`,behavior:`instant`})},R(),t&&(E(`heading`).focus({preventScroll:!0}),E(`heading`).scrollIntoView({block:`start`,behavior:`instant`}))}k.onchange=j,k.onsubmit=e=>{e.preventDefault(),j(),O.replaceChildren(),z(!0)},i.querySelector(`[data-dse-reset]`).onclick=()=>{delete _.visit.filters,_.state.dse=f(),g(i,_),E(`zh`).focus()},O.onclick=e=>{let t=e.target.closest(`button`);if(!t)return;let{dseOpen:n,dseSave:r,dsePath:i}=t.dataset,a=Number(n??r??i);x.has(a)&&(n===void 0?i===void 0?_.isSaved(a)?_.openPlan(a):(_.saveCourse(a),_.isSaved(a)&&(t.textContent=`查看清單`)):_.openPath(a):_.openCourse(a))},y.checked&&z(!1)}export{g as renderDse};