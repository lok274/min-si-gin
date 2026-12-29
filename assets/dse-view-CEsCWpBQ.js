import{t as e}from"./next-steps-D4pBbUZw.js";/* empty css                   */import{r as t,t as n}from"./student-help-C9Z2IETB.js";import{a as r,i,n as a,o,r as s,t as c}from"./dse-DvTnUQVQ.js";import{c as l,l as u,n as d,r as f,s as p}from"./catalogue-search-Ck579ROC.js";import{t as m}from"./filter-feedback-CNh-LQX5.js";var h=()=>({status:`all`,level:``,query:``,limit:8,checked:!1,input:{zh:``,en:``,math:``,csd:``,ext:``,extGrade:``,electives:[[``,``],[``,``],[``,``]]}}),g=s.map(e=>[e,e===`U`?`U（不予評級）`:e]),_=[``,`試看現時的科目要求，將來報讀時要重新核對。`,`看看不同課程的科目要求，報讀時要再核對。`,`對照想讀的選修科，實際要求以報讀當年為準。`,`未有預計成績的科目可先留空。`,`先填一科，再按「配對課程」。未知的成績可以留空。`,`核對申請學年、附加要求和面試通知。`],v=`<button type="button" class="back small" data-dse-reset>清除成績</button>`;function y(s,b){let x=b.escapeHTML,S=b.state.dse??=h(),C=S.input,w=new Map(b.rows.map(e=>[e.index,e])),T=w.get(b.index),E=T?.code||T?.title||``;b.resume&&S.checked&&b.visit.filters&&Object.assign(S,b.visit.filters),T&&!b.resume&&Object.assign(S,{query:E,history:!1,status:`all`,level:``,limit:8});let D=(e,t,n,r,i=`未填`)=>`<label class="plan-field" for="dse-${e}">${t}
    <select id="dse-${e}" class="select" autocomplete="off">
    ${i?`<option value="">${i}</option>`:``}${r.map(([e,t])=>`<option value="${x(e)}"${e===n?` selected`:``}>${x(t)}</option>`).join(``)}</select></label>`,O=e=>`<div class="dse-pair">${D(`subject-`+e,`選修 `+e,C.electives[e-1][0],Object.entries(o),`未選科目`)}
    ${D(`grade-`+e,`等級 `+e,C.electives[e-1][1],g)}</div>`;s.innerHTML=`<div class="dse-pane">
    ${b.grade?`<p class="hint">${_[b.grade]}</p>`:``}
    <details><summary>2027/28 試算範圍</summary>
      <p>只計本地 DSE 一般途徑，同一次考試的甲類科目及 M1／M2。應用學習、其他語言、替代資格、特殊及彈性取錄請向院校查詢。</p></details>
    ${T?`<p class="plan-note">正在查核 ${x(T.institution)} · ${x(T.title)}。配對後可清除搜尋查看其他課程。</p>`:``}
    <form autocomplete="off" class="plan-card" id="dse-form">
      <fieldset><legend>必修科</legend><div class="plan-grid">
        <div class="dse-pair">${D(`zh`,`中國語文`,C.zh,g)}${D(`en`,`英國語文`,C.en,g)}</div>
        <div class="dse-pair">${D(`math`,`數學必修`,C.math,g)}${D(`csd`,`公民科`,C.csd,[[`pass`,`達標`],[`fail`,`未達標`]])}</div>
      </div></fieldset>
      <div id="dse-guide" class="study-step"></div>
      <div id="dse-return" class="study-step" hidden>
        <p></p><button class="cta small" type="submit">更新並返回課程</button>
        <button type="button" class="back small">取消補填</button>
      </div>
      <fieldset><legend>選修科及數學延伸</legend>
        <p class="hint">每行揀一科和一個等級。未有成績可留空整行。</p>
        <div class="plan-grid">
        ${O(1)}${O(2)}${O(3)}
        <div class="dse-pair">${D(`ext`,`數學延伸`,C.ext,[[`M1`,`M1`],[`M2`,`M2`]],`未選單元`)}
        ${D(`ext-grade`,`延伸等級`,C.extGrade,g)}</div>
      </div></fieldset>
      <label class="dse-tick"><input type="checkbox" id="dse-complete" ${C.complete?`checked`:``}>已填齊所有選修及延伸科目</label>
      <p class="plan-note">沒打勾的話，欠缺的選修科會列為「待核實」。成績只留在此分頁，重新載入就會清除。共用電腦請在交機前清除成績。</p>
      <div id="dse-error" role="alert" aria-atomic="true"></div>
      <div class="plan-row"><button class="cta small" type="submit" data-dse-check>配對課程</button>${v}</div>
    </form>
    <div id="dse-results"></div></div>`;let k=e=>s.querySelector(`#dse-`+e),A=e=>k(e).value,j=k(`results`),M=k(`form`),N=[],P=null,F=null,I=b.grade===5||b.visit.fromTask===!0,L=b.visit.dsePair??=[],R={zh:`中文`,en:`英文`,math:`數學必修`,csd:`公民科`};function z(){let e=Object.keys(R).find(e=>!C[e]),t=Object.keys(R).filter(e=>C[e]).length,r=k(`guide`);r.hidden=!!P,r.innerHTML=`<strong role="status">必修科已填 ${t} / 4</strong>
      <p>未有成績可留空。多填一科，就能核對更多要求。</p>
      <div class="plan-row"><button type="button" class="outline small">繼續填${R[e]||`選修科`}</button>
      <button type="submit" class="back small">先看初步結果</button></div>`,r.querySelector(`button`).onclick=()=>n(k(e||`subject-1`))}z();function B(e){let t=Object.keys(R).find(t=>e.missing.includes(`未填`+R[t]));if(t)return[t,R[t]+`成績`];if(!e.missing.length)return null;if(!C.math&&e.missing.some(e=>/數學必修|中英文以外/.test(e)))return[`math`,`數學必修成績`];if(!C.csd&&e.conditions.some(e=>e.includes(`公民科達標可計`)))return[`csd`,`公民科成績`];let n=C.electives.findIndex(([e])=>!e);return[n<0?`subject-1`:`subject-`+(n+1),`選修科資料`]}function V(e,t){P={index:Number(e.dataset.dseIndex),open:e.querySelector(`.dse-details`).open,values:[...M.querySelectorAll(`select`)].map(e=>[e,e.value]),complete:C.complete};let r=k(`return`),i=k(t);i.closest(`.dse-pair`).after(r),r.hidden=!1,k(`guide`).hidden=!0,r.querySelector(`p`).textContent=`補填後可返回「`+e.querySelector(`h4`).textContent+`」。其他成績和篩選會保留。`,j.querySelectorAll(`[data-dse-fill]`).forEach(e=>e.disabled=!0),n(i)}k(`return`).querySelector(`.back`).onclick=()=>{for(let[e,t]of P.values)e.value=t;k(`complete`).checked=P.complete,M.requestSubmit()};function H(){for(let e of[`zh`,`en`,`math`,`csd`,`ext`])C[e]=A(e);C.extGrade=A(`ext-grade`),C.electives=[1,2,3].map(e=>[A(`subject-`+e),A(`grade-`+e)]),C.complete=k(`complete`).checked,k(`error`).textContent=``,M.querySelectorAll(`[aria-invalid]`).forEach(e=>{e.removeAttribute(`aria-invalid`),e.removeAttribute(`aria-describedby`)}),S.checked&&(j.innerHTML=`<p class="plan-note" role="status">成績已更改，請重新配對課程。</p>`),S.checked=!1,z()}let U=e=>Number(e.toFixed(2));function W(e){if(!e)return``;let t=e.total===null?null:U(e.total-e.average);return`<div class="dse-comparison"><strong>${e.total===null?`試算資料未齊`:`試算 `+e.total+` 分`}</strong>
      ${e.total===null?`<p>${e.missingCore.length?`欠有效等級 · `+e.missingCore.join(`、`)+`。`:``}U 不計入五科試算。</p>`:``}
      <p>${e.historyYear} 錄取平均 ${e.average} 分${t===null?``:t===0?` · 與平均相同`:` · 比平均`+(t>0?`高 `:`低 `)+Math.abs(t)+` 分`}</p>
      <p>${e.method}。${e.items.length?e.items.map(e=>e.name+` `+e.points+(e.factor===1?``:` × `+e.factor)).join(` ＋ `):e.weighted?`請填妥中英數及至少兩科有數字等級的選修或延伸。`:`請填妥中英文及另外三科有數字等級的科目。`}</p>
      <p>只按已填科目及此課程計分方法估算。歷屆平均分並非最低要求或取錄線，不同課程計分不可直接比較。</p></div>`}let G=(e,t)=>`<button type="button" class="back small" data-dse-open="${e.index}">${x(t)}</button>`;function K({problems:e,missing:t},n){let r=e[0]||t[0]||n[0];if(!r)return``;let i=/^(中文|英文|數學必修) ≥ ([1-5])（預計([1-5])）$/.exec(r),a=e.length?`先看這項要求`:t.length?`先補充資料`:`先核對這一項`;if(i){let[,e,t,n]=i;return`<p class="dse-first dse-gaps"><strong>先留意${e}</strong>
        預計第 ${n} 級，要求至少第 ${t} 級。<br>相差 ${Number(t)-Number(n)} 級。</p>`}return`<p class="dse-first${e.length?` dse-gaps`:``}"><strong>${a}</strong>${x(r)}</p>`}function q(){let t=k(`pair`);if(!t)return;let n=e(L,N);for(let e of j.querySelectorAll(`[data-dse-compare]`)){let t=L.includes(Number(e.dataset.dseCompare));e.setAttribute(`aria-pressed`,String(t)),e.textContent=t?`取消比較`:n.length===2?`返回比較，換一個課程`:n.length===1?`比較這兩個課程`:`加入比較`}t.hidden=!n.length,n.length?t.innerHTML=`<h4 tabindex="-1">比較課程 · ${n.length}/2</h4>
      <p>${n.length===1?`再揀一個課程。更改搜尋和篩選也會保留已揀的課程。`:`先比較學年和科目要求，再核對各院校的附加條件。更改篩選不會移除已揀的課程。`}</p>
      <div class="plan-grid">${n.map(({row:e,status:t,problems:n,pending:r,missing:a,conditions:o})=>`<div class="dse-pair-card">
          <strong>${x([e.code,e.title].filter(Boolean).join(` · `))}</strong>
          <p>${x(e.institution)} · ${x(e.year||`學年待核實`)} · ${x(e.level)}</p>
          <b>${i[t]}</b>
          <p>${x(n[0]||a[0]||r[0]||`仍要核對其他收生及面試條件。`)}</p>
          ${o.length?`<p class="hint">${x(o.join(` · `))}</p>`:``}
          <div class="plan-row">
            <button type="button" class="outline small" data-compare-open="${e.index}">查看課程詳情</button>
            <button type="button" class="back small" data-compare-remove="${e.index}">換走這個課程</button>
          </div>
        </div>`).join(``)}</div>`:t.replaceChildren()}function J(e){let{row:t,status:n,problems:r,pending:a,conditions:o,score:s,missing:l}=e,u=a.filter(e=>!l.includes(e)),d=B(e),f=d?`<button type="button" class="outline recovery" data-dse-fill="${d[0]}">補填${d[1]}</button>`:``,p=`<button type="button" class="outline small" data-dse-save="${t.index}">${b.isSaved(t.index)?`查看清單`:`加入清單`}</button>`,m=r.length+a.length-1,h=[...t.sources.filter(([,e],t)=>t===0||/jupas.edu.hk\/tc\/programme|entry-requirements|admission-score-for/.test(e)),...t.review?.sources??[],...s?.sources??[]],g=[...new Map(h.map(([e,t])=>[t,e])).entries()],_=n===`pass`?[]:c(t,N);return`<article class="plan-card" data-dse-result="${n}" data-dse-index="${t.index}">
      <div class="plan-row"><span class="plan-tag">${i[n]}${n===`review`?l.length?` · 尚欠成績`:` · 須向院校核實`:``}</span><small>${x(t.year||`學年待核實`)} · ${x(t.level)}</small></div>
      <h4>${x([t.code,t.title].filter(Boolean).join(` · `))}</h4>
      <p>${x(t.institution)} · ${x(t.route)}</p>
      ${K(e,u)}
      ${I?`<div class="student-help" data-next-steps="dse">
        <b>下一步 · ${f?`補資料再比較`:n===`pass`?`收藏或比較課程`:`核對要求再比較`}</b>
        ${f}
        <button type="button" class="outline small" data-dse-compare="${t.index}">加入比較</button>
        ${p}
      </div>`:f}
      ${S.history?W(s):``}
      <div class="plan-row">
        ${G(t,`課程詳情`)}
        ${I?``:p}
        <button type="button" class="back small" data-dse-path="${t.index}">升學路線</button>
      </div>
      <details class="dse-details"><summary>查看完整要求及來源${m>0?`（另有 ${m} 項要留意）`:``}</summary>
        ${r.length?`<p class="dse-gaps">未達要求 · ${x(r.join(`　`))}</p>`:``}
        ${l.length?`<p>成績資料未齊 · ${x(l.join(`　`))}</p>`:``}
        ${u.length?`<p>須另行核實 · ${x(u.join(`　`))}</p>`:``}
        ${o.length?`<p class="plan-note">${x(o.join(` · `))}</p>`:``}
        ${S.history?``:W(s)}
        <p>${x(t.review?.note??`請覆核其他資格、甄選、語言及面試要求。`)}</p>
        <p class="hint">${t.review?.reviewed?`收生資料核對日 `+x(t.review.reviewed)+`（本站核對，不是院校公布日期）`:`本條目未另列收生核對日期，請查閱官方來源。`}</p>
        ${g.map(([e,t])=>`<a href="${x(e)}" target="_blank" rel="noopener noreferrer">${x(t)} ↗</a>`).join(``)}</details>
      ${_.length?`<details><summary>看看其他相關課程</summary><p>同一學科範疇，符合已核對的科目要求。</p>${_.map(({row:e})=>G(e,[e.institution,e.code,e.title].filter(Boolean).join(` · `))).join(``)}</details>`:``}
    </article>`}let Y;function X(e=0){let{status:r,level:i,limit:a,history:o}=S;b.visit.filters={status:r,level:i,limit:a,history:o,query:S.query};let s=l(S.query),c=[[`配對狀態`,e=>S.status===`all`||S.status===e.status],[`課程程度`,e=>!S.level||e.row.level===S.level],[`只看可比較歷屆平均的課程`,e=>!S.history||e.score]],h=({row:e})=>T&&S.query===E?e.index===T.index:p(e,s),g=N.filter(e=>c.every(([,t])=>t(e))&&h(e)),_=d(s);_&&g.sort((e,t)=>_(e.row,t.row));let v=g.findIndex(e=>e.row.index===F);v>=a||e&&v>=0?g.unshift(...g.splice(v,1)):F=null;let y=!g.length&&!u(s)?m(N.filter(h),c):null,C=!g.length&&!y?.count&&!s.years.length&&!u(s)?t(S.query,e=>{let t=l(e);return!t.year&&N.some(n=>c.every(([,e])=>e(n))&&(T&&e===E?n.row.index===T.index:p(n.row,t)))}):``;k(`count`).textContent=[`篩選結果共 `+g.length+` 個課程`,u(s),f(s),Y?Y.message+`，成績不變。`:``].filter(Boolean).join(` · `),e?k(`cards`).insertAdjacentHTML(`beforeend`,g.slice(e,S.limit).map(J).join(``)):k(`cards`).innerHTML=g.length?g.slice(0,S.limit).map(J).join(``):`<p class="plan-note">沒有符合目前篩選的課程。這不代表沒有升學選擇。${x(y?.hint||``)}</p>
      ${C?`<button class="outline recovery" type="button" id="dse-shorter">試搜「${x(C)}」</button>`:``}
      ${S.query?`<button class="outline recovery" type="button" id="dse-edit">返回修改關鍵字</button>`:``}
      ${y?.count?`<button type="button" class="outline recovery" id="dse-relax">放寬${x(y.label)}，查看 ${y.count} 個課程</button>`:``}`,q();function w(e){k(`notice`).hidden=!0,Object.assign(S,e),k(`query`).value=S.query,k(`level`).value=S.level,k(`status`).value=S.status,k(`history`).checked=!!S.history,X(),n(k(`count`))}k(`edit`)&&(k(`edit`).onclick=()=>n(k(`query`))),C&&(k(`shorter`).onclick=()=>{Y={message:`已改用「`+C+`」`,previous:{query:S.query,limit:a}},w({query:C,limit:8})}),k(`undo`).textContent=Y?.previous.query===void 0?`復原篩選`:`復原搜尋`,y?.count&&(k(`relax`).onclick=()=>{Y={message:`已放寬`+y.label,previous:{status:r,level:i,history:o,limit:a}};let e=[[`status`,`all`],[`level`,``],[`history`,!1]];w(Object.fromEntries(y.indices.map(t=>e[t])))}),k(`undo`).hidden=!Y,k(`undo`).onclick=()=>{let e=Y.previous;Y=null,w(e)},k(`more`).hidden=g.length<=S.limit}function Z(e){Y=null;let t=r(C);if(t.errors.length){let n=k(t.invalidFields[0]),r=k(`error`);n.closest(`.dse-pair`).append(r);let i=t.invalidFields[0].match(/-(\d+)$/)?.[1],a=t.errors[0];i&&!A(`grade-`+i)&&(a=`請揀等級，或清除這行的科目。`),i&&!A(`subject-`+i)&&(a=`請揀科目，或清除這行的等級。`),r.textContent=i?`選修 ${i} · ${a}`:a,n.setAttribute(`aria-invalid`,`true`),n.setAttribute(`aria-describedby`,`dse-error`),e&&(n.focus({preventScroll:!0}),n.closest(`.dse-pair`).scrollIntoView({block:`center`,behavior:`instant`}));return}let i={pass:0,fail:1,review:2};N=b.rows.filter(e=>!e.archived&&!e.intake).map(e=>a(e,t)).sort((e,t)=>i[e.status]-i[t.status]||Number(!!t.score)-Number(!!e.score)||e.row.index-t.row.index),S.checked=!0;let o=e=>N.filter(t=>t.status===e).length;j.innerHTML=`<h3 id="dse-heading" tabindex="-1">科目要求初步配對</h3>
      <p class="plan-note">共 ${N.length} 個跨學年選項。<br>「符合」只計已核對的科目要求，不保證取錄。<br>「待核實」要再查證。請另查歷屆平均分和面試要求。</p>
      <div id="dse-notice" tabindex="-1" role="status" hidden></div>
      <div class="plan-grid">
        ${D(`status`,`配對狀態`,S.status,[[`all`,`全部 `+N.length],[`pass`,`符合 `+o(`pass`)],[`fail`,`未達 `+o(`fail`)],[`review`,`待核實 `+o(`review`)]],``)}
        ${D(`level`,`課程程度`,S.level,[`學士`,`副學士`,`高級文憑`].map(e=>[e,e]),`所有程度`)}
        <label class="plan-field" for="dse-query">搜尋院校、課程或編號<input type="search" id="dse-query" value="${x(S.query)}" autocomplete="off" placeholder="例如 JS3648"></label>
        <label class="dse-tick"><input type="checkbox" id="dse-history" ${S.history?`checked`:``}>只看可比較歷屆平均的課程</label>
      </div>
      <p id="dse-count" role="status" tabindex="-1"></p>
      <button type="button" class="outline recovery" id="dse-undo" hidden>復原篩選</button>
      ${I?`<section class="study-step" id="dse-pair" hidden></section>`:``}
      <div id="dse-cards" class="plan-list"></div>
      <button class="outline small" type="button" id="dse-more">再看 8 個課程</button>`;function s(){F=null,k(`notice`).hidden=!0,Y=null,Object.assign(S,{status:A(`status`),level:A(`level`),query:A(`query`),history:k(`history`).checked,limit:8}),X()}for(let e of[`status`,`level`,`history`])k(e).onchange=s;if(k(`query`).oninput=s,k(`more`).onclick=()=>{let e=S.limit;S.limit+=8,X(e);let t=k(`cards`).children[e];t?.querySelector(`button`)?.focus({preventScroll:!0}),t?.scrollIntoView({block:`start`,behavior:`instant`})},F=P?.index??null,X(),P){let{index:e,open:t}=P;P=null,k(`return`).hidden=!0,z();let r=k(`cards`).querySelector(`[data-dse-index="${e}"]`);if(r){r.querySelector(`.dse-details`).open=t;let e=r.querySelector(`h4`);e.tabIndex=-1,n(e)}else{let t=k(`notice`);t.hidden=!1,t.className=`study-step`,t.textContent=`「`+w.get(e).title+`」已不符合目前篩選。可更改配對狀態或取消歷屆平均篩選，成績已保留。`,n(t)}}else e&&(k(`heading`).focus({preventScroll:!0}),k(`heading`).scrollIntoView({block:`start`,behavior:`instant`}))}M.onchange=H,M.onsubmit=e=>{e.preventDefault(),H(),j.replaceChildren(),Z(!0)},s.querySelector(`[data-dse-reset]`).onclick=()=>{delete b.visit.filters,delete b.visit.dsePair,b.state.dse=h(),y(s,b),k(`zh`).focus()},j.onclick=e=>{let t=e.target.closest(`button`);if(!t)return;let{dseCompare:r,compareOpen:i,compareRemove:a}=t.dataset;if(i!==void 0)return b.openCourse(Number(i));if(r!==void 0||a!==void 0){let e=Number(r??a);if(L.includes(e))L.splice(L.indexOf(e),1);else if(L.length<2)L.push(e);else return n(k(`pair`).querySelector(`h4`));return q(),L.length===2?n(k(`pair`).querySelector(`h4`)):n(a===void 0?t:k(`query`))}if(t.dataset.dseFill)return V(t.closest(`[data-dse-index]`),t.dataset.dseFill);let{dseOpen:o,dseSave:s,dsePath:c}=t.dataset,l=Number(o??s??c);w.has(l)&&(o===void 0?c===void 0?b.isSaved(l)?b.openPlan(l):(b.saveCourse(l),b.isSaved(l)&&(t.textContent=`查看清單`)):b.openPath(l):b.openCourse(l))},S.checked&&Z(!1)}export{y as renderDse};