import{n as e}from"./interview-view-Br8x1CGL.js";import{t}from"./student-help-C9Z2IETB.js";import{a as n,m as r}from"./classroom-sAQHuf4I.js";import{u as i,y as a}from"./interview-review-C1e1ITxn.js";import{t as o}from"./dse-view-B4fCxdpV.js";import{a as s,i as c,n as l,r as u,s as d,t as f}from"./study-plan-D8eGtnJg.js";import{c as p,l as m,n as h,r as g,s as _}from"./catalogue-search-Ck579ROC.js";import{i as v,n as y,r as b}from"./study-preferences-HpyxLc4J.js";import{a as x,c as S,f as C,i as w,l as T,n as E,o as D,r as O,s as k,t as A,u as ee}from"./study-routes-XrjE-Uu3.js";import{a as j}from"./course-library-DyD17Hxt.js";import{a as te,i as ne,n as re,o as ie,r as ae,s as M}from"./dse-D-Li72mA.js";/* empty css            */var N=e=>e.year||`學年待核實`,P=e=>j[e.index].duration||`年期待核實`,F=e=>j[e.index].subjects.join(`、`),I=e=>[e.code,e.title].filter(Boolean).join(` · `),L=e=>[e.institution,I(e),N(e),e.level].join(` · `),R=`名錄有 2027/28、2026/27 及未註明學年的資料。請核對你入學那一年的要求。`,z=e=>`<button type="button" class="outline small" data-study-view="${e.index}">課程詳情</button>`,B=e=>`<button type="button" class="back small" data-study-check="${e.index}">核對 DSE 要求</button>`,V=e=>`<button type="button" class="outline small" data-study-compare="${e.index}">加入比較</button>`,H=e=>`<button type="button" class="cta small" data-study-save="${e.index}">＋ 收藏</button>`;function U(t){let n=O(t),r=/名錄/.test(t.route)?`申請方法須向院校核實`:t.route;return e(n===`申請途徑`?r:n+` · `+r)}function W(t){let n=O(t);return`<div class="study-meta"><span class="plan-tag">${e(t.level)}</span>
    ${e(N(t))} · ${e(t.fundingInfo.label)}
    ${n===`申請途徑`?``:`<b>${e(n)}</b>`}</div>
    <h4 tabindex="-1">${e(I(t))}</h4><p>${e(t.institution)} · ${e(P(t))}</p>`}function G(t,n){if(!n.dse?.checked)return``;let r=M(n.dse.input);if(r.errors.length)return``;let{status:i,problems:a,missing:o,pending:s}=re(t,r),c=a[0]||o[0]||s[0];return`<p class="study-verdict" data-study-status="${i}"><b>${ne[i]}</b>${c?` · `+e(c):t.year?`。仍須核對其他入學條件。`:`。學年未列明，請核對當屆招生及要求。`}</p>`}function oe(t,n,r=[]){return`<article class="plan-card" data-study-course="${t.index}">${W(t)}
    ${r.length?`<p class="hint">${e(r.join(`、`))}</p>`:``}
    <p>${e(F(t))}</p>
    ${G(t,n)}
    <div class="plan-row">${z(t)}${V(t)}${H(t)}</div></article>`}function K(t){return t.requirements.length?`<dl class="study-requirements">${t.requirements.map(([t,n])=>`<div><dt>${e(t)}</dt><dd>${e(n)}</dd></div>`).join(``)}</dl>`:`<p>名錄未列明科目要求，請向院校核實。</p>`}function q(t){let n=D(t);return`<p><b>${e(t.fundingInfo.label)} · ${n.amount?`參考學費 `+T(n.amount):`實付學費待核實`}</b></p>
    <p>${e(n.note)}</p>${S(n.source)}`}function se(t,n){if(!t.length)return``;let r=e=>`<button type="button" class="back small" data-study-remove="${e.index}">移出比較</button>`;if(t.length===1)return`<section class="plan-note"><h4 tabindex="-1">已選 1 個課程</h4>
    <p>${e(L(t[0]))}</p>
    <div class="plan-row">${r(t[0])}<button class="outline small" data-study-find>再找一個比較</button></div></section>`;let i=(e,n)=>`<div class="study-line"><h5>${e}</h5>${t.map(e=>`<div>${n(e)}</div>`).join(``)}</div>`;return`<details open class="study-compare plan-card">
    <summary>比較兩個課程</summary>
    ${i(`課程及學年`,t=>`<b>${e(I(t))}</b><p>${e(t.institution)}</p>${e(N(t))} · ${e(t.level)}<br>${r(t)}`)}
    ${i(`學習內容例子`,t=>e(F(t)))}
    ${i(`修業期及申請途徑`,t=>`${e(P(t))}<br>${U(t)}`)}
    ${i(`科目要求`,e=>K(e)+G(e,n))}
    ${i(`學費及資助`,q)}
    <p class="hint">每個學年的要求和學費都可能有變。符合科目要求不保證取錄。</p>
    ${i(`再了解`,e=>`<div class="plan-row">${z(e)}${H(e)}</div>`)}
  </details>`}function ce(t,n,r,i){let a=D(n),o=(r.costs??=new Map).get(n.index)??{years:E(P(n)),annual:a.amount??``},s=[...n.sources,...n.review?.sources??[]],c=[...new Map(s.map(e=>[e[1],e])).values()];t.innerHTML=`<button type="button" class="path-text" data-study-back>← 返回${e(r.returnLabel)}</button>
    <article data-study-detail="${n.index}" class="plan-list">
      <section class="plan-card">
        ${W(n)}
        <p><b>學習內容例子</b>　${e(F(n))}</p>
        <div class="plan-row">${H(n)}${V(n)}${B(n)}
          <button class="path-text" type="button" data-study-pair-link hidden>查看比較</button></div>
      </section>
      <section class="plan-card"><h4>入學要求</h4>
        ${G(n,r)}${K(n)}
        ${[...new Set([...n.notes,n.review?.note].filter(Boolean))].map(t=>`<p>${e(t)}</p>`).join(``)}
        <p class="hint">符合科目要求不保證取錄。請核對報讀學年的最新公布。</p>
        <div class="study-links">${c.map(S).join(``)}</div>
      </section>
      <section class="plan-card"><h4 tabindex="-1" data-study-fees>途徑及學費</h4>
        <p>${U(n)} · ${e(P(n))}</p>
        ${n.level===`學士`?``:`<p>畢業後可另行申請銜接相關學士課程，院校會審核成績及可轉移學分。${S(C)}</p>`}
        ${q(n)}
        <details ${i?`open`:``}><summary>試算全期學費</summary>
          <div class="plan-grid">
            <label class="plan-field">年數<input type="text" inputmode="decimal" id="study-years" maxlength="4" autocomplete="off" value="${e(o.years)}"></label>
            <label class="plan-field">每年實付學費（港元）<input type="text" inputmode="numeric" id="study-annual" maxlength="7" autocomplete="off" value="${e(String(o.annual))}"></label>
          </div>
          <output class="plan-note" for="study-years study-annual"></output>
          <p class="hint">假設每年學費相同，未計加幅、雜費及生活費。已扣資助的學費不用再扣。</p>
        </details>
      </section>
    </article><button type="button" class="outline small" data-study-back>返回${e(r.returnLabel)}</button>`;let l=()=>{let e=w(o.years,o.annual);t.querySelector(`output`).textContent=e===null?`請填年數（最多 12 年，可填 0.5 年）及每年學費整數。`:`全期學費約 `+T(e)};for(let e of[`annual`,`years`])t.querySelector(`#study-`+e).oninput=t=>{o[e]=t.target.value,r.costs.set(n.index,o),l()};l()}function le(e){return`<h3>比較升學途徑</h3>
    <div class="plan-list">${k.map(t=>`<section class="plan-card"><h4>${t}</h4><p>${x[t]}</p>
      <button class="outline small" data-study-level="${t}">找${t}課程（${e.filter(e=>e.level===t).length}）</button></section>`).join(``)}</div>
    <h4>讀完副學士或高級文憑，可以升讀學士嗎？</h4>
    <p>可以另行申請。院校會評估成績、先修科及可轉移學分，未必能直接升讀三年級。</p>
    <h4>在哪裏申請？</h4>
    <p>聯招課程經大學聯招（JUPAS）申請。其他課程須核對院校或職訓局的申請平台及截止日期。</p>
    <div class="study-links">${[A,C,ee].map(S).join(``)}</div>`}var J=8,Y=()=>({query:``,level:``,area:``,institution:``,year:``,funding:``,skills:[],styles:[],limit:J});function ue(e,t){let{query:n,year:r,level:i,area:a,institution:o,funding:s,skills:c,styles:l}=t,u=p(n),d=m(u,r)||g(u),f=e.filter(e=>!e.intake&&!e.archived&&(!r||(e.year||`unknown`)===r)&&(!i||i===e.level)&&(!a||a===e.area)&&(!o||o===e.institution)&&(!s||s===e.fundingInfo.label)&&_(e,u)),y=c.length||l.length?v(f,{skills:c,styles:l}):f.sort((e,t)=>(t.year||``).localeCompare(e.year||``)).map(e=>({row:e})),b=h(u);return b&&y.sort((e,t)=>b(e.row,t.row)),{hits:y,note:d}}function X(n,r){let{state:i,rows:a}=r,o=i.search??=Y(),s=e=>n.querySelector(e),c=e=>[...new Set(a.map(e))],l=(t,n,r)=>`<label class="plan-field">${n}
    <select id="study-${t}" data-study-filter="${t}"><option value="">全部</option>
      ${r.map(n=>`<option value="${e(n)}" ${o[t]===n?`selected`:``}>${e(n===`unknown`?`學年待核實`:n)}</option>`).join(``)}
    </select></label>`,u=(e,t,n)=>`<fieldset><legend>${t}</legend>${n.map((t,n)=>`<label class="plan-chip"><input type="checkbox" name="${e}" value="${n}" ${o[e].includes(n)?`checked`:``}>${t}</label>`).join(``)}</fieldset>`,d=o.year||o.institution||o.funding||o.skills.length||o.styles.length;n.innerHTML=`<form autocomplete="off" class="plan-card guide" id="study-search">
      <label class="plan-field" for="study-query">興趣、院校、課程或編號</label>
      <div class="study-find"><input type="search" id="study-query" value="${e(o.query)}" maxlength="150" placeholder="例如 護理、VTC、JS3648">
        <button class="cta small" type="submit">搜尋</button></div>
      <div class="plan-row">${[`畫畫`,`寫程式`,`做實驗`,`社工`].map(e=>`<button type="button" class="outline small" data-study-topic="${e}">${e}</button>`).join(``)}</div>
      <div class="plan-grid">${l(`area`,`學科範疇`,c(e=>e.area))}${l(`level`,`課程程度`,k)}</div>
      <details ${d?`open`:``}><summary>院校、學年、資助及個人強項</summary>
        ${l(`institution`,`院校`,c(e=>e.institution))}
        <div class="plan-grid">${l(`year`,`資料學年`,c(e=>e.year||``).sort().reverse().map(e=>e||`unknown`))}
        ${l(`funding`,`資助類別`,c(e=>e.fundingInfo.label))}</div>
        ${u(`skills`,`我的強項`,b)}${u(`styles`,`我喜歡的學習方式`,y)}
        <p class="hint">符合任何一項便會顯示。這些是探索方向，與取錄機會無關。</p>
      </details>
    </form>
    <div class="plan-row study-count"><h3 id="study-count" tabindex="-1" role="status"></h3>
      <button class="path-text" data-study-clear>清除搜尋及篩選</button></div>
    <p id="study-note"></p><p class="hint">${R}</p>
    <div data-study-pair></div>
    <div class="plan-list" id="study-cards"></div>
    <button type="button" class="outline small" id="study-more">再看 ${J} 個課程</button>`;let f=s(`#study-query`),p=s(`#study-cards`),m=s(`#study-count`),h=s(`form`);function g(e=0){let{hits:n,note:c}=ue(a,o);m.textContent=`找到 ${n.length} 個課程選項`,s(`#study-note`).textContent=c,s(`#study-note`).hidden=!c,s(`#study-more`).hidden=o.limit>=n.length;let l=n.slice(e,o.limit).map(({row:e,reasons:t})=>oe(e,i,t)).join(``);e?p.insertAdjacentHTML(`beforeend`,l):p.innerHTML=l||`<div class="plan-note">找不到符合條件的課程。可改用較短的關鍵字或放寬篩選。
        <div class="plan-row"><button class="outline small" data-study-edit>修改搜尋</button>
        <button class="back small" data-study-clear>查看全部課程</button></div></div>`,r.sync(),e&&t(p.children[e].querySelector(`h4`))}function _(){o.query=f.value;for(let e of h.querySelectorAll(`select`))o[e.dataset.studyFilter]=e.value;for(let e of[`skills`,`styles`])o[e]=[...h.querySelectorAll(`[name="${e}"]:checked`)].map(e=>Number(e.value));o.limit=J,g()}f.oninput=_,h.onchange=e=>{e.target!==f&&_()},h.onsubmit=e=>{e.preventDefault(),_(),t(m)},n.onclick=e=>{let i=e.target.closest(`button`);if(!i)return;let{studyClear:a,studyEdit:c,studyTopic:l}=i.dataset;if(c!==void 0)return t(f);if(a!==void 0)return Object.assign(o,Y()),X(n,r),t(s(`#study-query`));l&&(f.value=l,_(),t(m))},s(`#study-more`).onclick=()=>{let e=o.limit;o.limit+=J,g(e)},g()}var Z={first:`首選`,backup:`後備`},Q={reason:[`選擇原因及疑問`,`例如 我喜歡照顧別人，想知道兩個課程各有多少實習時間。`],action:[`下一步行動`,`例如 星期五前到院校網站核對指定選修科，再請老師一起看看。`]};function de(e){let t=e.dse?.input;if(!t||M(t).errors.length)return``;let n=te(t);if(!n.length)return``;let r=e.goals??={};return`<details class="plan-card study-goals">
    <summary>對照預計成績與目標</summary>
    <p class="hint">只在本分頁顯示。配對課程時只用預計成績。</p>
    <div class="plan-grid">${n.map(([e,t])=>{let n=e===`csd`?[`達標`,`未達標`]:ae;return`<label class="plan-field">${ie[e]}　預計 ${t} → 目標
        <select data-study-mark="${e}" autocomplete="off"><option value="">未填</option>
        ${n.map(t=>`<option ${r[e]===t?`selected`:``}>${t}</option>`).join(``)}</select>
      </label>`}).join(``)}</div>
  </details>`}function et(t,r){let i=document.createElement(`article`);i.className=`lesson-print study-sheet`;let a=(t,n)=>`<section><h2>${t}</h2><p>${e(n.trim()||`　`)}</p></section>`,o=e=>L(r.get(e)),s=t.saved.filter(e=>e!==t.first&&e!==t.backup);i.innerHTML=`<h1>面試見　中五升學計劃</h1>
    ${Object.entries(Z).map(([e,n])=>a(n,t[e]===null?``:o(t[e]))).join(``)}
    ${Object.entries(Q).map(([e,[n]])=>a(n,t[e])).join(``)}
    <p>回顧日期　${e(t.day||`＿＿＿＿＿＿`)}　　${t.done?`已完成行動`:`□ 已完成行動`}</p>
    <p>請核對入學學年的課程內容、指定科目、學費和申請日期。</p>
    ${s.length?`<h2>其他收藏</h2><ol>${s.map(t=>`<li>${e(o(t))}</li>`).join(``)}</ol>`:``}`,n(i)}function tt(n,r){let{rows:o,byIndex:l,state:d,shared:p}=r,m=s(o,p),h=e=>n.querySelector(e),g=e=>{h(`[data-study-feedback]`).textContent=e};function _(){let t=d.plan,r=n=>`<label class="plan-field">${Q[n][0]}
      <textarea rows="2" maxlength="300" data-study-field="${n}" autocomplete="off" placeholder="${e(Q[n][1])}">${e(t[n])}</textarea></label>`;n.innerHTML=`<div class="plan-list study-worksheet">
      <section class="plan-card">
        <h3 tabindex="-1">我的升學目標</h3>
        <div data-study-targets></div>
        <div class="plan-row"><button class="cta small" data-study-compare-goals hidden>比較首選和後備</button>
          <button class="outline small" data-study-find>找更多課程</button>
          ${p?``:`<button type="button" class="path-text" data-study-copy="load">載入已儲存計劃</button>`}</div>
      </section>
      <section>
        <h3 data-study-saved-title tabindex="-1">我的收藏</h3>
        <div class="plan-list" data-study-saved></div>
      </section>
      ${de(d)}
      <section class="plan-card">
        ${r(`reason`)}${r(`action`)}
        <div class="plan-row">
          <label class="plan-field">回顧日期<input type="date" min="2000-01-01" max="2099-12-31" data-study-day value="${e(t.day)}" autocomplete="off"></label>
          <span data-study-countdown></span>
          <label class="plan-chip"><input type="checkbox" data-study-done>已完成行動</label>
        </div>
      </section>
      <section class="plan-card">
        <h3>保留計劃</h3>
        <p>${p?`共用模式只保留本分頁內容，交機前可先列印。`:`只儲存收藏、目標及行動。成績、等級目標、搜尋和比較不會儲存。更改後請再次儲存。`}</p>
        <div class="plan-row">
          ${p?``:`<button class="cta small" data-study-copy="save">儲存到這部裝置</button>`}
          <button class="outline small" data-study-copy="print">列印或另存 PDF</button>
          ${p?``:`<button class="back small" data-study-copy="remove">刪除已儲存計劃</button>`}
        </div>
        <p data-study-feedback role="status" tabindex="-1"></p>
      </section>
    </div>`,v();for(let e of n.querySelectorAll(`[data-study-mark]`))e.onchange=()=>{d.goals[e.dataset.studyMark]=e.value};let o=h(`[data-study-day]`),s=h(`[data-study-done]`);function c(){s.disabled=!t.action.trim(),s.checked=t.done,h(`[data-study-countdown]`).textContent=a(t.day)?i(t.day):``,g(``)}for(let e of n.querySelectorAll(`textarea`))e.oninput=()=>{e.dataset.studyField===`action`&&(t.done=!1),t[e.dataset.studyField]=e.value,c()};o.oninput=()=>{t.day=o.value,c()},s.onchange=()=>{t.done=s.checked,c()},c()}function v(){let t=d.plan,n=Object.entries(Z);h(`[data-study-compare-goals]`).hidden=t.first===null||t.backup===null,h(`[data-study-targets]`).innerHTML=n.map(([n,r])=>`<p><b>${r}</b>　${t[n]===null?`未選擇`:e(L(l.get(t[n])))}</p>`).join(``),h(`[data-study-saved]`).innerHTML=t.saved.map(r=>{let i=l.get(r);return`<article class="plan-card" data-study-choice="${r}"><h4>${e(L(i))}</h4>
        ${G(i,d)}
        <div class="plan-row">
          ${n.map(([e,n])=>`<button class="outline small" data-study-goal="${e}" aria-pressed="${t[e]===r}">${t[e]===r?`取消`:`設為`}${n}</button>`).join(``)}
          ${z(i)}${B(i)}<button class="back small plan-remove" data-study-forget>移除收藏</button>
        </div></article>`}).join(``)||`<p class="plan-note">在「課程探索」或 DSE 配對結果按「＋ 收藏」，再選首選和後備。</p>`,g(``),r.sync()}n.onclick=e=>{let n=e.target.closest(`button`);if(!n)return;let{studyGoal:r,studyForget:i,studyCopy:a}=n.dataset,o=d.plan,s=Number(n.closest(`[data-study-choice]`)?.dataset.studyChoice);if(r){let e=r===`first`?`backup`:`first`;return o[r]!==null&&o[r]!==s&&!confirm(o[e]===s?`交換首選和後備？`:`更改`+Z[r]+`？原有課程會保留在收藏。`)?void 0:(c(o,r,s),v(),t(h(`[data-study-choice="${s}"] [data-study-goal="${r}"]`)))}if(i!==void 0)return(o.first===s||o.backup===s)&&!confirm(`移除這個收藏？對應的升學目標也會清除。`)?void 0:(u(o,s),v(),t(h(`[data-study-saved-title]`)));if(!a)return;let y=h(`[data-study-day]`);if(![`print`,`save`].includes(a)||y.reportValidity()){if(a===`print`)return et(o,l);if(!p)try{if(a===`load`){let e=m.load();return confirm(`載入這部裝置的中五升學計劃？`+(f(o)?`現時的收藏、目標及行動會被取代。`:``))?(d.plan=e,_(),t(h(`h3`))):void 0}if(a===`save`){if(!f(o))return g(`請先收藏課程或寫下計劃。`);m.save(o,confirm)&&g(`已儲存在這個瀏覽器。更改後請再次儲存。`)}a===`remove`&&m.remove(confirm)&&g(`已刪除本機副本。本分頁的計劃仍然保留。`)}catch(e){g(e.message),t(h(`[data-study-feedback]`))}}},_()}var $={dse:`DSE 配對`,routes:`升學途徑`,plan:`我的計劃`};function nt(n,i){let{rows:a,tab:s,state:c,shared:u,visit:f}=i,p=new Map(a.map(e=>[e.index,e])),m=c.pair??=[];c.plan??=l(),c.mode??=`dse`;let h=e=>n.querySelector(e),g=n.closest(`dialog`),_=s===`dse`;n.innerHTML=`<nav class="study-tabs" aria-label="中五">${Object.entries(d).map(([e,t])=>`<button type="button" data-study-tab="${e}" ${e===s?`aria-current="page"`:``}>${t}</button>`).join(``)}</nav>
    <div class="study-panel">
      <div data-study-base>
        <nav class="study-modes" aria-label="升學規劃">${Object.entries($).map(([e,t])=>!_&&e!==`plan`?``:`<button type="button" class="path-text" data-study-mode="${e}">${t}${e===`plan`?`<span data-study-total></span>`:``}</button>`).join(``)}</nav>
        <div data-study-body></div>
      </div>
      <div data-study-course-panel hidden></div>
      ${u?`<button type="button" class="outline small" data-study-end>清除並交機</button>`:``}
    </div>`;let v=h(`[data-study-base]`),y=h(`[data-study-course-panel]`),b=h(`[data-study-body]`),x=e=>c.plan.saved.includes(e),S,C;function w(){h(`[data-study-total]`).textContent=c.plan.saved.length?`（${c.plan.saved.length}）`:``;let e=h(`[data-study-pair]`);e&&e.dataset.pair!==m.join()&&(e.dataset.pair=m.join(),e.innerHTML=se(m.map(e=>p.get(e)),c));for(let e of n.querySelectorAll(`[data-study-save],[data-dse-save]`)){let{studySave:t,dseSave:n}=e.dataset;e.textContent=x(Number(t??n))?`查看計劃`:`＋ 收藏`}for(let e of n.querySelectorAll(`[data-study-compare]`)){let t=m.includes(Number(e.dataset.studyCompare));e.setAttribute(`aria-pressed`,String(t)),e.textContent=t?`取消比較`:m.length===2?`更換比較課程`:`加入比較`}let t=y.querySelector(`[data-study-pair-link]`);t&&(t.hidden=!m.length)}function T(e){if(p.has(e)&&!x(e)){if(c.plan.saved.length>=50)return alert(`最多收藏 50 個課程。請先在「我的計劃」移除部分收藏。`);c.plan.saved.push(e),w(),g.querySelector(`[data-plan-feedback]`).textContent=`已收藏到「我的計劃」，共 ${c.plan.saved.length} 個課程。`}}function E(e,n=!1,r=document.activeElement){p.has(e)&&(C={button:r,scroll:g.scrollTop,compare:r?.dataset.compareOpen},c.returnLabel=_?$[c.mode]:d.match,f.detail=e,v.hidden=!0,y.hidden=!1,ce(y,p.get(e),c,n),w(),n?t(h(`[data-study-fees]`)):(g.scrollTop=0,y.querySelector(`h4`).focus({preventScroll:!0})))}function D(){delete f.detail,v.hidden=!1,y.hidden=!0,y.replaceChildren(),g.scrollTop=C.scroll;let e=C.compare===void 0?C.button:h(`[data-compare-open="${C.compare}"]`);(e?.isConnected&&v.contains(e)?e:h(`[data-study-tab][aria-current]`)).focus({preventScroll:!0})}function O(e,t=null){if(Object.hasOwn($,e)){if(c.mode=e,t!==null&&(c.target=t,c.retarget=!0),!_)return i.open(`dse`);delete f.detail,y.hidden=!0,y.replaceChildren(),v.hidden=!1,g.scrollTop=0,h(`[data-study-mode="${e}"]`).focus({preventScroll:!0}),A()}}function k(){if(!_){y.hidden||D();let e=h(`[data-study-pair]`),n=e.querySelector(`details`);n&&(n.open=!0);let r=e.querySelector(`summary,h4`);return t(r||h(`#study-query`))}return c.openPair=!0,i.open(`match`)}function A(){S=null;for(let e of n.querySelectorAll(`[data-study-mode]`))_&&e.dataset.studyMode===c.mode?e.setAttribute(`aria-current`,`page`):e.removeAttribute(`aria-current`);b.replaceChildren(),b.onclick=null;let i={state:c,rows:a,byIndex:p,sync:w,shared:u};if(!_)X(b,i),c.openPair&&(delete c.openPair,k());else if(c.mode===`routes`)b.innerHTML=le(a);else if(c.mode===`plan`)tt(b,i);else{b.innerHTML=`<div class="study-intro"><h3>用預計成績配對課程</h3>${r(`dse`)}</div>
        <p>先填一科，再按「配對課程」。</p><p class="hint">${R}</p>
        <div data-study-marks></div>`;let n=c.retarget;delete c.retarget,S=o(h(`[data-study-marks]`),{state:c,rows:a,visit:f,escapeHTML:e,grade:5,studyPair:m,index:c.target??null,resume:!n,isSaved:x,saveCourse:T,openPlan:()=>O(`plan`),openCourse:(e,t)=>E(e,!1,t),openPath:(e,t)=>E(e,!0,t),resetDse(){delete c.target,delete c.goals,A(),t(h(`#dse-zh`))}}),n&&c.dse.checked&&t(h(`#dse-heading`))}w()}n.addEventListener(`focusin`,e=>{e.target.matches(`[data-study-field]`)&&e.target.closest(`label`).scrollIntoView({block:`nearest`,behavior:`instant`})}),n.addEventListener(`click`,e=>{let n=e.target.closest(`button`);if(!n)return;let r=n.dataset;if(r.dseSave===void 0&&(g.querySelector(`[data-plan-feedback]`).textContent=``),r.studyEnd!==void 0)return i.handover();if(r.studyTab)return r.studyTab===s?(y.hidden||D(),g.scrollTop=0,n.focus({preventScroll:!0})):i.open(r.studyTab);if(r.studyMode)return O(r.studyMode);if(r.studyFind!==void 0)return _?i.open(`match`):t(h(`#study-query`));if(r.studyLevel)return c.search={...Y(),level:r.studyLevel},i.open(`match`);if(r.studyBack!==void 0)return D();if(r.studyPairLink!==void 0)return k();if(r.studyCompareGoals!==void 0){let e=[c.plan.first,c.plan.backup];return e.includes(null)||m.some(t=>!e.includes(t))&&!confirm(`用首選和後備取代正在比較的課程？收藏會保留。`)?void 0:(m.splice(0,m.length,...e),k())}if(r.studyView!==void 0)return E(Number(r.studyView),!1,n);if(r.studyCheck!==void 0)return O(`dse`,Number(r.studyCheck));if(r.studySave!==void 0){let e=Number(r.studySave);return x(e)?O(`plan`):T(e)}if(r.studyCompare!==void 0||r.studyRemove!==void 0){let e=Number(r.studyCompare??r.studyRemove);if(m.includes(e))m.splice(m.indexOf(e),1);else if(m.length<2)m.push(e);else return k();if(w(),S?.(),m.length===2||r.studyRemove!==void 0)return k();n.scrollIntoView({block:`nearest`,behavior:`instant`})}}),A(),i.resume&&p.has(f.detail)&&E(f.detail)}export{nt as renderStudy};