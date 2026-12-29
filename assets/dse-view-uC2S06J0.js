import{a as e,i as t,n,o as r,r as i,t as a}from"./dse-DvTnUQVQ.js";import{c as o,l as s,n as c,r as l,s as u}from"./catalogue-search-BQSLrVtt.js";var d=()=>({status:`all`,level:``,query:``,limit:8,checked:!1,input:{zh:``,en:``,math:``,csd:``,ext:``,extGrade:``,electives:[[``,``],[``,``],[``,``]]}}),f=i.map(e=>[e,e===`U`?`U（不予評級）`:e]),p=[``,`試看現時的科目要求，將來報讀時要重新核對。`,`看看不同課程的科目要求，報讀時要再核對。`,`對照想讀的選修科，實際要求以報讀當年為準。`,`未有預計成績的科目可先留空。`,`想比較預計和目標成績，可到「生涯檔案」。`,`核對申請學年、附加要求和面試通知。`],m=`<button type="button" class="back small" data-dse-reset>清除成績</button>`;function h(i,g){let _=g.escapeHTML,v=g.state.dse??=d(),y=v.input,b=new Map(g.rows.map(e=>[e.index,e])),x=b.get(g.index),S=x?.code||x?.title||``;g.resume&&v.checked&&g.visit.filters&&Object.assign(v,g.visit.filters),x&&!g.resume&&Object.assign(v,{query:S,history:!1,status:`all`,level:``,limit:8});let C=(e,t,n,r,i=`未填`)=>`<label class="plan-field" for="dse-${e}">${t}
    <select id="dse-${e}" class="select" autocomplete="off"${[`status`,`level`].includes(e)?``:` aria-describedby="dse-error"`}>
    ${i?`<option value="">${i}</option>`:``}${r.map(([e,t])=>`<option value="${_(e)}"${e===n?` selected`:``}>${_(t)}</option>`).join(``)}</select></label>`,w=e=>`<div class="dse-pair">${C(`subject-`+e,`選修 `+e,y.electives[e-1][0],Object.entries(r),`未選科目`)}
    ${C(`grade-`+e,`等級 `+e,y.electives[e-1][1],f)}</div>`;i.innerHTML=`<div class="dse-pane">
    ${g.grade?`<p class="hint">${p[g.grade]}</p>`:``}
    <p class="plan-note">按 2027/28 本地 DSE 一般途徑試算，只計單次甲類科目及 M1／M2。應用學習、其他語言、替代資格、特殊及彈性取錄請向院校查詢。</p>
    ${x?`<p class="plan-note">正在查核 ${_(x.institution)} · ${_(x.title)}。配對後可清除搜尋查看其他課程。</p>`:``}
    <form autocomplete="off" class="plan-card" id="dse-form">
      <div class="plan-grid">
        <div class="dse-pair">${C(`zh`,`中國語文`,y.zh,f)}${C(`en`,`英國語文`,y.en,f)}</div>
        <div class="dse-pair">${C(`math`,`數學必修`,y.math,f)}${C(`csd`,`公民科`,y.csd,[[`pass`,`達標`],[`fail`,`未達標`]])}</div>
        ${w(1)}${w(2)}${w(3)}
        <div class="dse-pair">${C(`ext`,`數學延伸`,y.ext,[[`M1`,`M1`],[`M2`,`M2`]],`未選單元`)}
        ${C(`ext-grade`,`延伸等級`,y.extGrade,f)}</div>
      </div>
      <label class="dse-tick"><input type="checkbox" id="dse-complete" ${y.complete?`checked`:``}>已填齊所有選修及延伸科目</label>
      <p class="plan-note">未勾選時，欠缺的選修科會列為待核實。成績只留在目前分頁，重載即清除。共用電腦請在交機前清除成績。</p>
      <div id="dse-error" role="alert"></div>
      <div class="plan-row"><button class="cta small" type="submit" data-dse-check>配對課程</button>${m}</div>
    </form>
    <div id="dse-results"></div></div>`;let T=e=>i.querySelector(`#dse-`+e),E=e=>T(e).value,D=T(`results`),O=T(`form`),k=[];function A(){for(let e of[`zh`,`en`,`math`,`csd`,`ext`])y[e]=E(e);y.extGrade=E(`ext-grade`),y.electives=[1,2,3].map(e=>[E(`subject-`+e),E(`grade-`+e)]),y.complete=T(`complete`).checked,T(`error`).textContent=``,O.querySelectorAll(`[aria-invalid]`).forEach(e=>e.removeAttribute(`aria-invalid`)),v.checked&&(D.innerHTML=`<p class="plan-note" role="status">成績已更改，請重新配對課程。</p>`),v.checked=!1}let j=e=>Number(e.toFixed(2));function M(e){if(!e)return``;let t=e.total===null?null:j(e.total-e.average);return`<div class="dse-comparison"><strong>${e.total===null?`試算資料未齊`:`試算 `+e.total+` 分`}</strong>
      ${e.total===null?`<p>${e.missingCore.length?`欠有效等級 · `+e.missingCore.join(`、`)+`。`:``}U 不計入五科試算。</p>`:``}
      <p>${e.historyYear} 錄取平均 ${e.average} 分${t===null?``:t===0?` · 與平均相同`:` · 比平均`+(t>0?`高 `:`低 `)+Math.abs(t)+` 分`}</p>
      <p>${e.method}。${e.items.length?e.items.map(e=>e.name+` `+e.points+(e.factor===1?``:` × `+e.factor)).join(` ＋ `):e.weighted?`請填妥中英數及至少兩科有數字等級的選修或延伸。`:`請填妥中英文及另外三科有數字等級的科目。`}</p>
      <p>只按已填科目及此課程計分方法估算。歷屆平均分並非最低要求或取錄線，不同課程計分不可直接比較。</p></div>`}let N=(e,t)=>`<button type="button" class="back small" data-dse-open="${e.index}">${_(t)}</button>`;function P(e){let{row:n,status:r,problems:i,pending:o,conditions:s,score:c,missing:l}=e,u=o.filter(e=>!l.includes(e)),d=[...n.sources.filter(([,e],t)=>t===0||/jupas.edu.hk\/tc\/programme|entry-requirements|admission-score-for/.test(e)),...n.review?.sources??[],...c?.sources??[]],f=[...new Map(d.map(([e,t])=>[t,e])).entries()],p=r===`pass`?[]:a(n,k);return`<article class="plan-card" data-dse-result="${r}" data-dse-index="${n.index}">
      <div class="plan-row"><span class="plan-tag">${t[r]}</span><small>${_(n.year||`學年待核實`)} · ${_(n.level)}</small></div>
      <h4>${_([n.code,n.title].filter(Boolean).join(` · `))}</h4>
      <p>${_(n.institution)} · ${_(n.route)}</p>
      ${i.length?`<p class="dse-gaps">${_(i.join(`　`))}</p>`:``}
      ${l.length?`<p>成績資料未齊 · ${_(l.join(`　`))}</p>`:``}
      ${u.length?`<p>須另行核實 · ${_(u.join(`　`))}</p>`:``}
      ${s.length?`<p class="plan-note">${_(s.join(` · `))}</p>`:``}
      ${M(c)}
      <div class="plan-row">
        ${N(n,`課程詳情`)}
        <button type="button" class="outline small" data-dse-save="${n.index}">${g.isSaved(n.index)?`查看清單`:`加入清單`}</button>
        <button type="button" class="back small" data-dse-path="${n.index}">升學路線</button>
      </div>
      ${p.length?`<details><summary>同學科範疇內符合已核對科目要求的其他選擇</summary>${p.map(({row:e})=>N(e,[e.institution,e.code,e.title].filter(Boolean).join(` · `))).join(``)}</details>`:``}
      <details><summary>核對條件及來源</summary>
        <p>${_(n.review?.note??`請覆核其他資格、甄選、語言及面試要求。`)}</p>
        <p class="hint">${n.review?.reviewed?`收生資料核對日 `+_(n.review.reviewed)+`（本站核對，不是院校公布日期）`:`本條目未另列收生核對日期，請查閱官方來源。`}</p>
        ${f.map(([e,t])=>`<a href="${_(e)}" target="_blank" rel="noopener noreferrer">${_(t)} ↗</a>`).join(``)}</details>
    </article>`}function F(){let{status:e,level:t,limit:n,history:r}=v;g.visit.filters={status:e,level:t,limit:n,history:r,query:v.query};let i=o(v.query),a=k.filter(({row:e,status:t,score:n})=>(v.status===`all`||v.status===t)&&(!v.level||e.level===v.level)&&(!v.history||n)&&(x&&v.query===S?e.index===x.index:u(e,i))),d=c(i);d&&a.sort((e,t)=>d(e.row,t.row)),T(`count`).textContent=[`篩選結果共 `+a.length+` 個課程`,s(i),l(i)].filter(Boolean).join(` · `),T(`cards`).innerHTML=a.length?a.slice(0,v.limit).map(P).join(``):`<p class="plan-note">沒有符合目前篩選的課程。請檢查學年、程度及配對狀態，或改用課程編號。</p>`,T(`more`).hidden=a.length<=v.limit}function I(t){let r=e(y);if(r.errors.length){T(`error`).textContent=r.errors.join(` `);for(let e of r.invalidFields)T(e)?.setAttribute(`aria-invalid`,`true`);t&&T(r.invalidFields[0])?.focus();return}let i={pass:0,fail:1,review:2};k=g.rows.filter(e=>!e.archived&&!e.intake).map(e=>n(e,r)).sort((e,t)=>i[e.status]-i[t.status]||Number(!!t.score)-Number(!!e.score)||e.row.index-t.row.index),v.checked=!0;let a=e=>k.filter(t=>t.status===e).length;D.innerHTML=`<h3 id="dse-heading" tabindex="-1">科目要求初步配對</h3>
      <p class="plan-note">比較 ${k.length} 個跨學年選項。「符合」只表示通過已核對的科目要求；「待核實」不表示不合資格。歷屆平均分及面試要求須另行核對，符合最低要求不代表取錄。</p>
      <div class="plan-grid">
        ${C(`status`,`配對狀態`,v.status,[[`all`,`全部 `+k.length],[`pass`,`符合 `+a(`pass`)],[`fail`,`未達 `+a(`fail`)],[`review`,`待核實 `+a(`review`)]],``)}
        ${C(`level`,`課程程度`,v.level,[`學士`,`副學士`,`高級文憑`].map(e=>[e,e]),`所有程度`)}
        <label class="plan-field" for="dse-query">搜尋院校、課程或編號<input type="search" id="dse-query" value="${_(v.query)}" autocomplete="off" placeholder="例如 JS3648"></label>
        <label class="dse-tick"><input type="checkbox" id="dse-history" ${v.history?`checked`:``}>只看可比較歷屆平均的課程</label>
      </div>
      <p id="dse-count" role="status"></p>
      <div id="dse-cards" class="plan-list"></div>
      <button class="outline small" type="button" id="dse-more">再看 8 個課程</button>`;function o(){Object.assign(v,{status:E(`status`),level:E(`level`),query:E(`query`),history:T(`history`).checked,limit:8}),F()}for(let e of[`status`,`level`,`history`])T(e).onchange=o;T(`query`).oninput=o,T(`more`).onclick=()=>{let e=v.limit;v.limit+=8,F();let t=T(`cards`).children[e];t?.querySelector(`button`)?.focus({preventScroll:!0}),t?.scrollIntoView({block:`start`,behavior:`instant`})},F(),t&&(T(`heading`).focus({preventScroll:!0}),T(`heading`).scrollIntoView({block:`start`,behavior:`instant`}))}O.onchange=A,O.onsubmit=e=>{e.preventDefault(),A(),v.limit=8,D.replaceChildren(),I(!0)},i.querySelector(`[data-dse-reset]`).onclick=()=>{delete g.visit.filters,g.state.dse=d(),h(i,g),T(`zh`).focus()},D.onclick=e=>{let t=e.target.closest(`button`);if(!t)return;let{dseOpen:n,dseSave:r,dsePath:i}=t.dataset,a=Number(n??r??i);b.has(a)&&(n===void 0?i===void 0?g.isSaved(a)?g.openPlan(a):(g.saveCourse(a),g.isSaved(a)&&(t.textContent=`查看清單`)):g.openPath(a):g.openCourse(a))},v.checked&&I(!1)}export{h as renderDse};