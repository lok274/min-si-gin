import{r as e,t}from"./student-help-BRHybNZd.js";import{a as n,i as r,n as i,o as a,r as o,t as s}from"./dse-DvTnUQVQ.js";import{c,l,n as u,r as d,s as f}from"./catalogue-search-BQSLrVtt.js";import{t as p}from"./filter-feedback-CNh-LQX5.js";var m=()=>({status:`all`,level:``,query:``,limit:8,checked:!1,input:{zh:``,en:``,math:``,csd:``,ext:``,extGrade:``,electives:[[``,``],[``,``],[``,``]]}}),h=o.map(e=>[e,e===`U`?`U（不予評級）`:e]),g=[``,`試看現時的科目要求，將來報讀時要重新核對。`,`看看不同課程的科目要求，報讀時要再核對。`,`對照想讀的選修科，實際要求以報讀當年為準。`,`未有預計成績的科目可先留空。`,`先填一科，再按「配對課程」。未知的成績可以留空。`,`核對申請學年、附加要求和面試通知。`],_=`<button type="button" class="back small" data-dse-reset>清除成績</button>`;function v(o,y){let b=y.escapeHTML,x=y.state.dse??=m(),S=x.input,C=new Map(y.rows.map(e=>[e.index,e])),w=C.get(y.index),T=w?.code||w?.title||``;y.resume&&x.checked&&y.visit.filters&&Object.assign(x,y.visit.filters),w&&!y.resume&&Object.assign(x,{query:T,history:!1,status:`all`,level:``,limit:8});let E=(e,t,n,r,i=`未填`)=>`<label class="plan-field" for="dse-${e}">${t}
    <select id="dse-${e}" class="select" autocomplete="off">
    ${i?`<option value="">${i}</option>`:``}${r.map(([e,t])=>`<option value="${b(e)}"${e===n?` selected`:``}>${b(t)}</option>`).join(``)}</select></label>`,D=e=>`<div class="dse-pair">${E(`subject-`+e,`選修 `+e,S.electives[e-1][0],Object.entries(a),`未選科目`)}
    ${E(`grade-`+e,`等級 `+e,S.electives[e-1][1],h)}</div>`;o.innerHTML=`<div class="dse-pane">
    ${y.grade?`<p class="hint">${g[y.grade]}</p>`:``}
    <details><summary>2027/28 試算範圍</summary>
      <p>只計本地 DSE 一般途徑，同一次考試的甲類科目及 M1／M2。應用學習、其他語言、替代資格、特殊及彈性取錄請向院校查詢。</p></details>
    ${w?`<p class="plan-note">正在查核 ${b(w.institution)} · ${b(w.title)}。配對後可清除搜尋查看其他課程。</p>`:``}
    <form autocomplete="off" class="plan-card" id="dse-form">
      <fieldset><legend>必修科</legend><div class="plan-grid">
        <div class="dse-pair">${E(`zh`,`中國語文`,S.zh,h)}${E(`en`,`英國語文`,S.en,h)}</div>
        <div class="dse-pair">${E(`math`,`數學必修`,S.math,h)}${E(`csd`,`公民科`,S.csd,[[`pass`,`達標`],[`fail`,`未達標`]])}</div>
      </div></fieldset>
      <fieldset><legend>選修科及數學延伸</legend>
        <p class="hint">每行揀一科和一個等級。未有成績可留空整行。</p>
        <div class="plan-grid">
        ${D(1)}${D(2)}${D(3)}
        <div class="dse-pair">${E(`ext`,`數學延伸`,S.ext,[[`M1`,`M1`],[`M2`,`M2`]],`未選單元`)}
        ${E(`ext-grade`,`延伸等級`,S.extGrade,h)}</div>
      </div></fieldset>
      <label class="dse-tick"><input type="checkbox" id="dse-complete" ${S.complete?`checked`:``}>已填齊所有選修及延伸科目</label>
      <p class="plan-note">沒打勾的話，欠缺的選修科會列為「待核實」。成績只留在此分頁，重新載入就會清除。共用電腦請在交機前清除成績。</p>
      <div id="dse-error" role="alert" aria-atomic="true"></div>
      <div class="plan-row"><button class="cta small" type="submit" data-dse-check>配對課程</button>${_}</div>
    </form>
    <div id="dse-results"></div></div>`;let O=e=>o.querySelector(`#dse-`+e),k=e=>O(e).value,A=O(`results`),j=O(`form`),M=[];function N(){for(let e of[`zh`,`en`,`math`,`csd`,`ext`])S[e]=k(e);S.extGrade=k(`ext-grade`),S.electives=[1,2,3].map(e=>[k(`subject-`+e),k(`grade-`+e)]),S.complete=O(`complete`).checked,O(`error`).textContent=``,j.querySelectorAll(`[aria-invalid]`).forEach(e=>{e.removeAttribute(`aria-invalid`),e.removeAttribute(`aria-describedby`)}),x.checked&&(A.innerHTML=`<p class="plan-note" role="status">成績已更改，請重新配對課程。</p>`),x.checked=!1}let P=e=>Number(e.toFixed(2));function F(e){if(!e)return``;let t=e.total===null?null:P(e.total-e.average);return`<div class="dse-comparison"><strong>${e.total===null?`試算資料未齊`:`試算 `+e.total+` 分`}</strong>
      ${e.total===null?`<p>${e.missingCore.length?`欠有效等級 · `+e.missingCore.join(`、`)+`。`:``}U 不計入五科試算。</p>`:``}
      <p>${e.historyYear} 錄取平均 ${e.average} 分${t===null?``:t===0?` · 與平均相同`:` · 比平均`+(t>0?`高 `:`低 `)+Math.abs(t)+` 分`}</p>
      <p>${e.method}。${e.items.length?e.items.map(e=>e.name+` `+e.points+(e.factor===1?``:` × `+e.factor)).join(` ＋ `):e.weighted?`請填妥中英數及至少兩科有數字等級的選修或延伸。`:`請填妥中英文及另外三科有數字等級的科目。`}</p>
      <p>只按已填科目及此課程計分方法估算。歷屆平均分並非最低要求或取錄線，不同課程計分不可直接比較。</p></div>`}let I=(e,t)=>`<button type="button" class="back small" data-dse-open="${e.index}">${b(t)}</button>`;function L({problems:e,missing:t},n){let r=e[0]||t[0]||n[0];if(!r)return``;let i=/^(中文|英文|數學必修) ≥ ([1-5])（預計([1-5])）$/.exec(r),a=e.length?`先看這項要求`:t.length?`先補充資料`:`先核對這一項`;if(i){let[,e,t,n]=i;return`<p class="dse-first dse-gaps"><strong>先留意${e}</strong>
        預計第 ${n} 級，要求至少第 ${t} 級。<br>相差 ${Number(t)-Number(n)} 級。</p>`}return`<p class="dse-first${e.length?` dse-gaps`:``}"><strong>${a}</strong>${b(r)}</p>`}function R(e){let{row:t,status:n,problems:i,pending:a,conditions:o,score:c,missing:l}=e,u=a.filter(e=>!l.includes(e)),d=i.length+a.length-1,f=[...t.sources.filter(([,e],t)=>t===0||/jupas.edu.hk\/tc\/programme|entry-requirements|admission-score-for/.test(e)),...t.review?.sources??[],...c?.sources??[]],p=[...new Map(f.map(([e,t])=>[t,e])).entries()],m=n===`pass`?[]:s(t,M);return`<article class="plan-card" data-dse-result="${n}" data-dse-index="${t.index}">
      <div class="plan-row"><span class="plan-tag">${r[n]}</span><small>${b(t.year||`學年待核實`)} · ${b(t.level)}</small></div>
      <h4>${b([t.code,t.title].filter(Boolean).join(` · `))}</h4>
      <p>${b(t.institution)} · ${b(t.route)}</p>
      ${L(e,u)}
      ${x.history?F(c):``}
      <div class="plan-row">
        ${I(t,`課程詳情`)}
        <button type="button" class="outline small" data-dse-save="${t.index}">${y.isSaved(t.index)?`查看清單`:`加入清單`}</button>
        <button type="button" class="back small" data-dse-path="${t.index}">升學路線</button>
      </div>
      <details class="dse-details"><summary>查看完整要求及來源${d>0?`（另有 ${d} 項要留意）`:``}</summary>
        ${i.length?`<p class="dse-gaps">未達要求 · ${b(i.join(`　`))}</p>`:``}
        ${l.length?`<p>成績資料未齊 · ${b(l.join(`　`))}</p>`:``}
        ${u.length?`<p>須另行核實 · ${b(u.join(`　`))}</p>`:``}
        ${o.length?`<p class="plan-note">${b(o.join(` · `))}</p>`:``}
        ${x.history?``:F(c)}
        <p>${b(t.review?.note??`請覆核其他資格、甄選、語言及面試要求。`)}</p>
        <p class="hint">${t.review?.reviewed?`收生資料核對日 `+b(t.review.reviewed)+`（本站核對，不是院校公布日期）`:`本條目未另列收生核對日期，請查閱官方來源。`}</p>
        ${p.map(([e,t])=>`<a href="${b(e)}" target="_blank" rel="noopener noreferrer">${b(t)} ↗</a>`).join(``)}</details>
      ${m.length?`<details><summary>看看其他相關課程</summary><p>同一學科範疇，符合已核對的科目要求。</p>${m.map(({row:e})=>I(e,[e.institution,e.code,e.title].filter(Boolean).join(` · `))).join(``)}</details>`:``}
    </article>`}let z;function B(n=0){let{status:r,level:i,limit:a,history:o}=x;y.visit.filters={status:r,level:i,limit:a,history:o,query:x.query};let s=c(x.query),m=[[`配對狀態`,e=>x.status===`all`||x.status===e.status],[`課程程度`,e=>!x.level||e.row.level===x.level],[`只看可比較歷屆平均的課程`,e=>!x.history||e.score]],h=({row:e})=>w&&x.query===T?e.index===w.index:f(e,s),g=M.filter(e=>m.every(([,t])=>t(e))&&h(e)),_=u(s);_&&g.sort((e,t)=>_(e.row,t.row));let v=!g.length&&!l(s)?p(M.filter(h),m):null,S=!g.length&&!v?.count&&!s.years.length&&!l(s)?e(x.query,e=>{let t=c(e);return!t.year&&M.some(n=>m.every(([,e])=>e(n))&&(w&&e===T?n.row.index===w.index:f(n.row,t)))}):``;O(`count`).textContent=[`篩選結果共 `+g.length+` 個課程`,l(s),d(s),z?z.message+`，成績不變。`:``].filter(Boolean).join(` · `),n?O(`cards`).insertAdjacentHTML(`beforeend`,g.slice(n,x.limit).map(R).join(``)):O(`cards`).innerHTML=g.length?g.slice(0,x.limit).map(R).join(``):`<p class="plan-note">沒有符合目前篩選的課程。這不代表沒有升學選擇。${b(v?.hint||``)}</p>
      ${S?`<button class="outline recovery" type="button" id="dse-shorter">試搜「${b(S)}」</button>`:``}
      ${x.query?`<button class="outline recovery" type="button" id="dse-edit">返回修改關鍵字</button>`:``}
      ${v?.count?`<button type="button" class="outline recovery" id="dse-relax">放寬${b(v.label)}，查看 ${v.count} 個課程</button>`:``}`;function C(e){Object.assign(x,e),O(`query`).value=x.query,O(`level`).value=x.level,O(`status`).value=x.status,O(`history`).checked=!!x.history,B(),t(O(`count`))}O(`edit`)&&(O(`edit`).onclick=()=>t(O(`query`))),S&&(O(`shorter`).onclick=()=>{z={message:`已改用「`+S+`」`,previous:{query:x.query,limit:a}},C({query:S,limit:8})}),O(`undo`).textContent=z?.previous.query===void 0?`復原篩選`:`復原搜尋`,v?.count&&(O(`relax`).onclick=()=>{z={message:`已放寬`+v.label,previous:{status:r,level:i,history:o,limit:a}};let e=[[`status`,`all`],[`level`,``],[`history`,!1]];C(Object.fromEntries(v.indices.map(t=>e[t])))}),O(`undo`).hidden=!z,O(`undo`).onclick=()=>{let e=z.previous;z=null,C(e)},O(`more`).hidden=g.length<=x.limit}function V(e){z=null;let t=n(S);if(t.errors.length){let n=O(t.invalidFields[0]),r=O(`error`);n.closest(`.dse-pair`).append(r);let i=t.invalidFields[0].match(/-(\d+)$/)?.[1],a=t.errors[0];i&&!k(`grade-`+i)&&(a=`請揀等級，或清除這行的科目。`),i&&!k(`subject-`+i)&&(a=`請揀科目，或清除這行的等級。`),r.textContent=i?`選修 ${i} · ${a}`:a,n.setAttribute(`aria-invalid`,`true`),n.setAttribute(`aria-describedby`,`dse-error`),e&&(n.focus({preventScroll:!0}),n.closest(`.dse-pair`).scrollIntoView({block:`center`,behavior:`instant`}));return}let r={pass:0,fail:1,review:2};M=y.rows.filter(e=>!e.archived&&!e.intake).map(e=>i(e,t)).sort((e,t)=>r[e.status]-r[t.status]||Number(!!t.score)-Number(!!e.score)||e.row.index-t.row.index),x.checked=!0;let a=e=>M.filter(t=>t.status===e).length;A.innerHTML=`<h3 id="dse-heading" tabindex="-1">科目要求初步配對</h3>
      <p class="plan-note">共 ${M.length} 個跨學年選項。<br>「符合」只計已核對的科目要求，不保證取錄。<br>「待核實」要再查證。請另查歷屆平均分和面試要求。</p>
      <div class="plan-grid">
        ${E(`status`,`配對狀態`,x.status,[[`all`,`全部 `+M.length],[`pass`,`符合 `+a(`pass`)],[`fail`,`未達 `+a(`fail`)],[`review`,`待核實 `+a(`review`)]],``)}
        ${E(`level`,`課程程度`,x.level,[`學士`,`副學士`,`高級文憑`].map(e=>[e,e]),`所有程度`)}
        <label class="plan-field" for="dse-query">搜尋院校、課程或編號<input type="search" id="dse-query" value="${b(x.query)}" autocomplete="off" placeholder="例如 JS3648"></label>
        <label class="dse-tick"><input type="checkbox" id="dse-history" ${x.history?`checked`:``}>只看可比較歷屆平均的課程</label>
      </div>
      <p id="dse-count" role="status" tabindex="-1"></p>
      <button type="button" class="outline recovery" id="dse-undo" hidden>復原篩選</button>
      <div id="dse-cards" class="plan-list"></div>
      <button class="outline small" type="button" id="dse-more">再看 8 個課程</button>`;function o(){z=null,Object.assign(x,{status:k(`status`),level:k(`level`),query:k(`query`),history:O(`history`).checked,limit:8}),B()}for(let e of[`status`,`level`,`history`])O(e).onchange=o;O(`query`).oninput=o,O(`more`).onclick=()=>{let e=x.limit;x.limit+=8,B(e);let t=O(`cards`).children[e];t?.querySelector(`button`)?.focus({preventScroll:!0}),t?.scrollIntoView({block:`start`,behavior:`instant`})},B(),e&&(O(`heading`).focus({preventScroll:!0}),O(`heading`).scrollIntoView({block:`start`,behavior:`instant`}))}j.onchange=N,j.onsubmit=e=>{e.preventDefault(),N(),A.replaceChildren(),V(!0)},o.querySelector(`[data-dse-reset]`).onclick=()=>{delete y.visit.filters,y.state.dse=m(),v(o,y),O(`zh`).focus()},A.onclick=e=>{let t=e.target.closest(`button`);if(!t)return;let{dseOpen:n,dseSave:r,dsePath:i}=t.dataset,a=Number(n??r??i);C.has(a)&&(n===void 0?i===void 0?y.isSaved(a)?y.openPlan(a):(y.saveCourse(a),y.isSaved(a)&&(t.textContent=`查看清單`)):y.openPath(a):y.openCourse(a))},x.checked&&V(!1)}export{v as renderDse};