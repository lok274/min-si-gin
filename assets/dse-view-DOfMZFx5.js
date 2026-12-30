import{t as e}from"./next-steps-0NuqmC54.js";/* empty css                   */import{r as t,t as n}from"./student-help-C9Z2IETB.js";import{c as r,i,n as a,r as o,s,t as c}from"./dse-D-Li72mA.js";import{c as l,l as u,n as d,r as f,s as p}from"./catalogue-search--8D-0eBI.js";import{t as m}from"./filter-feedback-CNh-LQX5.js";var h=()=>({status:`all`,level:``,query:``,limit:8,checked:!1,input:{zh:``,en:``,math:``,csd:``,ext:``,extGrade:``,electives:[[``,``],[``,``],[``,``]]}}),g=o.map(e=>[e,e===`U`?`U（不予評級）`:e]),_=[``,`試看現時的科目要求，將來報讀時要重新核對。`,`看看不同課程的科目要求，報讀時要再核對。`,`對照想讀的選修科，實際要求以報讀當年為準。`,`未有預計成績的科目可先留空。`,`先填一科，再按「配對課程」。未知的成績可以留空。`,`核對申請學年、附加要求和面試通知。`],v=`<button type="button" class="back small" data-dse-reset>清除成績</button>`;function y(o,b){let x=b.escapeHTML,S=b.state.dse??=h(),C=S.input,w=new Map(b.rows.map(e=>[e.index,e])),T=w.get(b.index),E=T?.code||T?.title||``,D=b.studyPair?`查看計劃`:`查看清單`;b.resume&&S.checked&&b.visit.filters&&Object.assign(S,b.visit.filters),T&&!b.resume&&Object.assign(S,{query:E,history:!1,status:`all`,level:``,limit:8});let O=(e,t,n,r,i=`未填`)=>`<label class="plan-field" for="dse-${e}">${t}
    <select id="dse-${e}" class="select" autocomplete="off">
    ${i?`<option value="">${i}</option>`:``}${r.map(([e,t])=>`<option value="${x(e)}"${e===n?` selected`:``}>${x(t)}</option>`).join(``)}</select></label>`,k=e=>`<div class="dse-pair">${O(`subject-`+e,`選修 `+e,C.electives[e-1][0],Object.entries(r),`未選科目`)}
    ${O(`grade-`+e,`等級 `+e,C.electives[e-1][1],g)}</div>`;o.innerHTML=`<div class="dse-pane">
    ${b.grade&&!b.studyPair?`<p class="hint">${_[b.grade]}</p>`:``}
    <details><summary>${b.studyPair?`試算範圍及限制`:`2027/28 試算範圍`}</summary>
      <p>只計本地 DSE 一般途徑，同一次考試的甲類科目及 M1／M2。應用學習、其他語言、替代資格、特殊及彈性取錄請向院校查詢。</p></details>
    ${T?`<p class="plan-note" data-dse-target>正在查核 ${x(T.institution)} · ${x(T.title)}${b.studyPair?` · `+x(T.year||`學年待核實`):``}。配對後可清除搜尋查看其他課程。</p>`:``}
    <form autocomplete="off" class="plan-card" id="dse-form">
      <fieldset><legend>必修科</legend><div class="plan-grid">
        <div class="dse-pair">${O(`zh`,`中國語文`,C.zh,g)}${O(`en`,`英國語文`,C.en,g)}</div>
        <div class="dse-pair">${O(`math`,`數學必修`,C.math,g)}${O(`csd`,`公民科`,C.csd,[[`pass`,`達標`],[`fail`,`未達標`]])}</div>
      </div></fieldset>
      <div id="dse-guide" class="study-step"></div>
      <div id="dse-return" class="study-step" hidden>
        <p></p><button class="cta small" type="submit">更新並返回課程</button>
        <button type="button" class="back small">取消補填</button>
      </div>
      <fieldset><legend>選修科及數學延伸</legend>
        <p class="hint">${b.studyPair?`每行填一科及其等級。`:`每行填一科和等級。成績未知可留空整行。`}</p>
        <div class="plan-grid">
        ${k(1)}${k(2)}${k(3)}
        <div class="dse-pair">${O(`ext`,`數學延伸`,C.ext,[[`M1`,`M1`],[`M2`,`M2`]],`未選單元`)}
        ${O(`ext-grade`,`延伸等級`,C.extGrade,g)}</div>
      </div></fieldset>
      <label class="dse-tick"><input type="checkbox" id="dse-complete" ${C.complete?`checked`:``}>已填齊所有選修及延伸科目</label>
      <p class="plan-note">未勾選時，缺少的選修科列為「待核實」。${b.studyPair?`成績只留在本分頁。`:`成績只留在本分頁，重新載入即清除。交機前請清除成績。`}</p>
      <div id="dse-error" role="alert" aria-atomic="true"></div>
      <div class="plan-row"><button class="cta small" type="submit" data-dse-check>配對課程</button>${v}</div>
    </form>
    <div id="dse-results"></div></div>`;let A=e=>o.querySelector(`#dse-`+e),j=e=>A(e).value,M=A(`results`),N=A(`form`),P=[],F=null,I=null,L=b.grade===5||b.visit.fromTask===!0,R=b.studyPair??(b.visit.dsePair??=[]),z={zh:`中文`,en:`英文`,math:`數學必修`,csd:`公民科`};function B(){let e=Object.keys(z).find(e=>!C[e]),t=Object.keys(z).filter(e=>C[e]).length,r=A(`guide`);r.hidden=!!F,r.innerHTML=`<strong role="status">必修科已填 ${t} / 4</strong>
      <p>${b.studyPair?`未知的成績可留空。`:`未有成績可留空。多填一科，就能核對更多要求。`}</p>
      <div class="plan-row"><button type="button" class="outline small">繼續填${z[e]||`選修科`}</button>
      <button type="submit" class="back small">先看初步結果</button></div>`,r.querySelector(`button`).onclick=()=>n(A(e||`subject-1`))}B();function V(e){let t=Object.keys(z).find(t=>e.missing.includes(`未填`+z[t]));if(t)return[t,z[t]+`成績`];if(!e.missing.length)return null;if(!C.math&&e.missing.some(e=>/數學必修|中英文以外/.test(e)))return[`math`,`數學必修成績`];if(!C.csd&&e.conditions.some(e=>e.includes(`公民科達標可計`)))return[`csd`,`公民科成績`];let n=C.electives.findIndex(([e])=>!e);return[n<0?`subject-1`:`subject-`+(n+1),`選修科資料`]}function H(e,t){F={index:Number(e.dataset.dseIndex),open:e.querySelector(`.dse-details`).open,values:[...N.querySelectorAll(`select`)].map(e=>[e,e.value]),complete:C.complete};let r=A(`return`),i=A(t);i.closest(`.dse-pair`).after(r),r.hidden=!1,A(`guide`).hidden=!0,r.querySelector(`p`).textContent=`補填後可返回「`+e.querySelector(`h4`).textContent+`」。其他成績和篩選會保留。`,M.querySelectorAll(`[data-dse-fill]`).forEach(e=>e.disabled=!0),n(i)}A(`return`).querySelector(`.back`).onclick=()=>{for(let[e,t]of F.values)e.value=t;A(`complete`).checked=F.complete,N.requestSubmit()};function U(){for(let e of[`zh`,`en`,`math`,`csd`,`ext`])C[e]=j(e);C.extGrade=j(`ext-grade`),C.electives=[1,2,3].map(e=>[j(`subject-`+e),j(`grade-`+e)]),C.complete=A(`complete`).checked,A(`error`).textContent=``,N.querySelectorAll(`[aria-invalid]`).forEach(e=>{e.removeAttribute(`aria-invalid`),e.removeAttribute(`aria-describedby`)}),S.checked&&(M.innerHTML=`<p class="plan-note" role="status">成績已更改，請重新配對課程。</p>`),S.checked=!1,B()}let W=e=>Number(e.toFixed(2));function G(e){if(!e)return``;let t=e.total===null?null:W(e.total-e.average);return`<div class="dse-comparison"><strong>${e.total===null?`試算資料未齊`:`試算 `+e.total+` 分`}</strong>
      ${e.total===null?`<p>${e.missingCore.length?`欠有效等級 · `+e.missingCore.join(`、`)+`。`:``}U 不計入五科試算。</p>`:``}
      <p>${e.historyYear} 錄取平均 ${e.average} 分${t===null?``:t===0?` · 與平均相同`:` · 比平均`+(t>0?`高 `:`低 `)+Math.abs(t)+` 分`}</p>
      <p>${e.method}。${e.items.length?e.items.map(e=>e.name+` `+e.points+(e.factor===1?``:` × `+e.factor)).join(` ＋ `):e.weighted?`請填妥中英數及至少兩科有數字等級的選修或延伸。`:`請填妥中英文及另外三科有數字等級的科目。`}</p>
      <p>只按已填科目及此課程計分方法估算。歷屆平均分並非最低要求或取錄線，不同課程計分不可直接比較。</p></div>`}let K=(e,t)=>`<button type="button" class="back small" data-dse-open="${e.index}">${x(t)}</button>`;function q({problems:e,missing:t},n){let r=e[0]||t[0]||n[0];if(!r)return``;let i=/^(中文|英文|數學必修) ≥ ([1-5])（預計([1-5])）$/.exec(r),a=e.length?`先看這項要求`:t.length?`先補充資料`:`先核對這一項`;if(i){let[,e,t,n]=i;return`<p class="dse-first dse-gaps"><strong>先留意${e}</strong>
        預計第 ${n} 級，要求至少第 ${t} 級。<br>相差 ${Number(t)-Number(n)} 級。</p>`}return`<p class="dse-first${e.length?` dse-gaps`:``}"><strong>${a}</strong>${x(r)}</p>`}function J(){let t=A(`pair`);if(!t)return;let n=e(R,P);for(let e of M.querySelectorAll(`[data-dse-compare]`)){let t=R.includes(Number(e.dataset.dseCompare));e.setAttribute(`aria-pressed`,String(t)),e.textContent=t?`取消比較`:n.length===2?`返回比較，換一個課程`:n.length===1?`比較這兩個課程`:`加入比較`}t.hidden=!n.length,n.length?t.innerHTML=`<h4 tabindex="-1">比較課程 · ${n.length}/2</h4>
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
        </div>`).join(``)}</div>`:t.replaceChildren()}function Y(e){let{row:t,status:n,problems:r,pending:a,conditions:o,score:s,missing:l}=e,u=a.filter(e=>!l.includes(e)),d=V(e),f=d?`<button type="button" class="outline recovery" data-dse-fill="${d[0]}">補填${d[1]}</button>`:``,p=`<button type="button" class="outline small" data-dse-save="${t.index}">${b.isSaved(t.index)?D:b.studyPair?`＋ 收藏`:`加入清單`}</button>`,m=r.length+a.length-1,h=[...t.sources.filter(([,e],t)=>t===0||/jupas.edu.hk\/tc\/programme|entry-requirements|admission-score-for/.test(e)),...t.review?.sources??[],...s?.sources??[]],g=[...new Map(h.map(([e,t])=>[t,e])).entries()],_=n===`pass`?[]:c(t,P);return`<article class="plan-card" data-dse-result="${n}" data-dse-index="${t.index}">
      <div class="plan-row"><span class="plan-tag">${i[n]}${n===`review`?l.length?` · 尚欠成績`:` · 須向院校核實`:``}</span><small>${x(t.year||`學年待核實`)} · ${x(t.level)}</small></div>
      <h4>${x([t.code,t.title].filter(Boolean).join(` · `))}</h4>
      <p>${x(t.institution)} · ${x(t.route)}</p>
      ${q(e,u)}
      ${L?`<div class="student-help" data-next-steps="dse">
        <b>下一步 · ${f?`補資料再比較`:n===`pass`?`收藏或比較課程`:`核對要求再比較`}</b>
        ${f}
        <button type="button" class="outline small" data-dse-compare="${t.index}">加入比較</button>
        ${p}
      </div>`:f}
      ${S.history?G(s):``}
      <div class="plan-row">
        ${K(t,`課程詳情`)}
        ${L?``:p}
        ${b.applying?`<button type="button" class="back small" data-admissions="${t.index}">核對入讀要求</button>`:`<button type="button" class="back small" data-dse-path="${t.index}">${b.studyPair?`途徑及學費`:`升學路線`}</button>`}
      </div>
      <details class="dse-details"><summary>查看完整要求及來源${m>0?`（另有 ${m} 項要留意）`:``}</summary>
        ${r.length?`<p class="dse-gaps">未達要求 · ${x(r.join(`　`))}</p>`:``}
        ${l.length?`<p>成績資料未齊 · ${x(l.join(`　`))}</p>`:``}
        ${u.length?`<p>須另行核實 · ${x(u.join(`　`))}</p>`:``}
        ${o.length?`<p class="plan-note">${x(o.join(` · `))}</p>`:``}
        ${S.history?``:G(s)}
        <p>${x(t.review?.note??`請覆核其他資格、甄選、語言及面試要求。`)}</p>
        <p class="hint">${t.review?.reviewed?`收生資料核對日 `+x(t.review.reviewed)+`（本站核對，不是院校公布日期）`:`本條目未另列收生核對日期，請查閱官方來源。`}</p>
        ${g.map(([e,t])=>`<a href="${x(e)}" target="_blank" rel="noopener noreferrer">${x(t)} ↗</a>`).join(``)}</details>
      ${_.length?`<details><summary>看看其他相關課程</summary><p>同一學科範疇，符合已核對的科目要求。</p>${_.map(({row:e})=>K(e,[e.institution,e.code,e.title].filter(Boolean).join(` · `))).join(``)}</details>`:``}
    </article>`}let X;function Z(e=0){let{status:r,level:i,limit:a,history:s}=S;b.visit.filters={status:r,level:i,limit:a,history:s,query:S.query};let c=l(S.query);T&&(o.querySelector(`[data-dse-target]`).hidden=S.query!==E);let h=[[`配對狀態`,e=>S.status===`all`||S.status===e.status],[`課程程度`,e=>!S.level||e.row.level===S.level],[`只看可比較歷屆平均的課程`,e=>!S.history||e.score]],g=({row:e})=>T&&S.query===E?e.index===T.index:p(e,c),_=P.filter(e=>h.every(([,t])=>t(e))&&g(e)),v=d(c);v&&_.sort((e,t)=>v(e.row,t.row));let y=_.findIndex(e=>e.row.index===I);y>=a||e&&y>=0?_.unshift(..._.splice(y,1)):I=null;let C=!_.length&&!u(c)?m(P.filter(g),h):null,w=!_.length&&!C?.count&&!c.years.length&&!u(c)?t(S.query,e=>{let t=l(e);return!t.year&&P.some(n=>h.every(([,e])=>e(n))&&(T&&e===E?n.row.index===T.index:p(n.row,t)))}):``;A(`count`).textContent=[`篩選結果共 `+_.length+` 個課程`,u(c),f(c),X?X.message+`，成績不變。`:``].filter(Boolean).join(` · `),e?A(`cards`).insertAdjacentHTML(`beforeend`,_.slice(e,S.limit).map(Y).join(``)):A(`cards`).innerHTML=_.length?_.slice(0,S.limit).map(Y).join(``):`<p class="plan-note">沒有符合目前篩選的課程。這不代表沒有升學選擇。${x(C?.hint||``)}</p>
      ${w?`<button class="outline recovery" type="button" id="dse-shorter">試搜「${x(w)}」</button>`:``}
      ${S.query?`<button class="outline recovery" type="button" id="dse-edit">返回修改關鍵字</button>`:``}
      ${C?.count?`<button type="button" class="outline recovery" id="dse-relax">放寬${x(C.label)}，查看 ${C.count} 個課程</button>`:``}`,J();function D(e){A(`notice`).hidden=!0,Object.assign(S,e),A(`query`).value=S.query,A(`level`).value=S.level,A(`status`).value=S.status,A(`history`).checked=!!S.history,Z(),n(A(`count`))}A(`edit`)&&(A(`edit`).onclick=()=>n(A(`query`))),w&&(A(`shorter`).onclick=()=>{X={message:`已改用「`+w+`」`,previous:{query:S.query,limit:a}},D({query:w,limit:8})}),A(`undo`).textContent=X?.previous.query===void 0?`復原篩選`:`復原搜尋`,C?.count&&(A(`relax`).onclick=()=>{X={message:`已放寬`+C.label,previous:{status:r,level:i,history:s,limit:a}};let e=[[`status`,`all`],[`level`,``],[`history`,!1]];D(Object.fromEntries(C.indices.map(t=>e[t])))}),A(`undo`).hidden=!X,A(`undo`).onclick=()=>{let e=X.previous;X=null,D(e)},A(`more`).hidden=_.length<=S.limit}function Q(e){X=null;let t=s(C);if(t.errors.length){let n=A(t.invalidFields[0]),r=A(`error`);n.closest(`.dse-pair`).append(r);let i=t.invalidFields[0].match(/-(\d+)$/)?.[1],a=t.errors[0];i&&!j(`grade-`+i)&&(a=`請揀等級，或清除這行的科目。`),i&&!j(`subject-`+i)&&(a=`請揀科目，或清除這行的等級。`),r.textContent=i?`選修 ${i} · ${a}`:a,n.setAttribute(`aria-invalid`,`true`),n.setAttribute(`aria-describedby`,`dse-error`),e&&(n.focus({preventScroll:!0}),n.closest(`.dse-pair`).scrollIntoView({block:`center`,behavior:`instant`}));return}let r={pass:0,fail:1,review:2};P=b.rows.filter(e=>!e.archived&&!e.intake).map(e=>a(e,t)).sort((e,t)=>r[e.status]-r[t.status]||Number(!!t.score)-Number(!!e.score)||e.row.index-t.row.index),S.checked=!0;let i=e=>P.filter(t=>t.status===e).length;M.innerHTML=`<h3 id="dse-heading" tabindex="-1">科目要求初步配對</h3>
      <p class="plan-note">共 ${P.length} 個跨學年選項。<br>「符合」只計已核對的科目要求，不保證取錄。<br>「待核實」要再查證。請另查歷屆平均分和面試要求。</p>
      <div id="dse-notice" tabindex="-1" role="status" hidden></div>
      <div class="plan-grid">
        ${O(`status`,`配對狀態`,S.status,[[`all`,`全部 `+P.length],[`pass`,`符合 `+i(`pass`)],[`fail`,`未達 `+i(`fail`)],[`review`,`待核實 `+i(`review`)]],``)}
        ${O(`level`,`課程程度`,S.level,[`學士`,`副學士`,`高級文憑`].map(e=>[e,e]),`所有程度`)}
        <label class="plan-field" for="dse-query">搜尋院校、課程或編號<input type="search" id="dse-query" value="${x(S.query)}" autocomplete="off" placeholder="例如 JS3648"></label>
        <label class="dse-tick"><input type="checkbox" id="dse-history" ${S.history?`checked`:``}>只看可比較歷屆平均的課程</label>
      </div>
      <p id="dse-count" role="status" tabindex="-1"></p>
      <button type="button" class="outline recovery" id="dse-undo" hidden>復原篩選</button>
      ${L?`<section class="study-step" id="dse-pair" hidden></section>`:``}
      <div id="dse-cards" class="plan-list"></div>
      <button class="outline small" type="button" id="dse-more">再看 8 個課程</button>`;function o(){I=null,A(`notice`).hidden=!0,X=null,Object.assign(S,{status:j(`status`),level:j(`level`),query:j(`query`),history:A(`history`).checked,limit:8}),Z()}for(let e of[`status`,`level`,`history`])A(e).onchange=o;if(A(`query`).oninput=o,A(`more`).onclick=()=>{let e=S.limit;S.limit+=8,Z(e);let t=A(`cards`).children[e];t?.querySelector(`button`)?.focus({preventScroll:!0}),t?.scrollIntoView({block:`start`,behavior:`instant`})},I=F?.index??null,Z(),F){let{index:e,open:t}=F;F=null,A(`return`).hidden=!0,B();let r=A(`cards`).querySelector(`[data-dse-index="${e}"]`);if(r){r.querySelector(`.dse-details`).open=t;let e=r.querySelector(`h4`);e.tabIndex=-1,n(e)}else{let t=A(`notice`);t.hidden=!1,t.className=`study-step`,t.textContent=`「`+w.get(e).title+`」已不符合目前篩選。可更改配對狀態或取消歷屆平均篩選，成績已保留。`,n(t)}}else e&&(A(`heading`).focus({preventScroll:!0}),A(`heading`).scrollIntoView({block:`start`,behavior:`instant`}))}return N.onchange=U,N.onsubmit=e=>{e.preventDefault(),U(),M.replaceChildren(),Q(!0)},o.querySelector(`[data-dse-reset]`).onclick=()=>{if(delete b.visit.filters,delete b.visit.dsePair,b.state.dse=h(),b.resetDse)return b.resetDse();y(o,b),A(`zh`).focus()},M.onclick=e=>{let t=e.target.closest(`button`);if(!t)return;let{dseCompare:r,compareOpen:i,compareRemove:a}=t.dataset;if(i!==void 0)return b.openCourse(Number(i),t);if(r!==void 0||a!==void 0){let e=Number(r??a);if(R.includes(e))R.splice(R.indexOf(e),1);else if(R.length<2)R.push(e);else return n(A(`pair`).querySelector(`h4`));return J(),R.length===2?n(A(`pair`).querySelector(`h4`)):n(a===void 0?t:A(`query`))}if(t.dataset.dseFill)return H(t.closest(`[data-dse-index]`),t.dataset.dseFill);let{dseOpen:o,dseSave:s,dsePath:c}=t.dataset,l=Number(o??s??c);w.has(l)&&(o===void 0?c===void 0?b.isSaved(l)?b.openPlan(l):(b.saveCourse(l),b.isSaved(l)&&(t.textContent=D)):b.openPath(l,t):b.openCourse(l,t))},S.checked&&Q(!1),J}export{y as t};