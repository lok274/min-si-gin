import{n as e}from"./interview-view-BWBoOuxh.js";import{c as t,l as n,n as r,r as i,s as a}from"./catalogue-search-ByosKafA.js";import{i as o,n as s,r as c}from"./study-preferences-HpyxLc4J.js";import{a as l,c as u,f as d,i as f,l as p,n as m,o as h,r as g,s as _,t as v,u as y}from"./study-routes-Cm64kfsO.js";import{t as b}from"./student-help-C9Z2IETB.js";import{a as x}from"./course-library-KcwWfqBx.js";import{i as S,n as C,s as w}from"./dse-D-Li72mA.js";var T=e=>e.year||`學年待核實`,E=e=>x[e.index].duration||`年期待核實`,D=e=>x[e.index].subjects.join(`、`),O=e=>[e.code,e.title].filter(Boolean).join(` · `),k=e=>[e.institution,O(e),T(e),e.level].join(` · `),A=`名錄有 2027/28、2026/27 及未註明學年的資料。請核對你入學那一年的要求。`,j=e=>`<button type="button" class="outline small" data-study-view="${e.index}">課程詳情</button>`,M=e=>`<button type="button" class="back small" data-study-check="${e.index}">核對 DSE 要求</button>`,N=e=>`<button type="button" class="outline small" data-study-compare="${e.index}">加入比較</button>`,P=e=>`<button type="button" class="cta small" data-study-save="${e.index}">＋ 收藏</button>`;function F(t){let n=g(t),r=/名錄/.test(t.route)?`申請方法須向院校核實`:t.route;return e(n===`申請途徑`?r:n+` · `+r)}function I(t){let n=g(t);return`<div class="study-meta"><span class="plan-tag">${e(t.level)}</span>
    ${e(T(t))} · ${e(t.fundingInfo.label)}
    ${n===`申請途徑`?``:`<b>${e(n)}</b>`}</div>
    <h4 tabindex="-1">${e(O(t))}</h4><p>${e(t.institution)} · ${e(E(t))}</p>`}function L(t,n){if(!n.dse?.checked)return``;let r=w(n.dse.input);if(r.errors.length)return``;let{status:i,problems:a,missing:o,pending:s}=C(t,r),c=a[0]||o[0]||s[0];return`<p class="study-verdict" data-study-status="${i}"><b>${S[i]}</b>${c?` · `+e(c):t.year?`。仍須核對其他入學條件。`:`。學年未列明，請核對當屆招生及要求。`}</p>`}function R(t,n,r=[]){return`<article class="plan-card" data-study-course="${t.index}">${I(t)}
    ${r.length?`<p class="hint">${e(r.join(`、`))}</p>`:``}
    <p>${e(D(t))}</p>
    ${L(t,n)}
    <div class="plan-row">${j(t)}${N(t)}${P(t)}</div></article>`}function z(t){return t.requirements.length?`<dl class="study-requirements">${t.requirements.map(([t,n])=>`<div><dt>${e(t)}</dt><dd>${e(n)}</dd></div>`).join(``)}</dl>`:`<p>名錄未列明科目要求，請向院校核實。</p>`}function B(t){let n=h(t);return`<p><b>${e(t.fundingInfo.label)} · ${n.amount?`參考學費 `+p(n.amount):`實付學費待核實`}</b></p>
    <p>${e(n.note)}</p>${u(n.source)}`}function V(t,n){if(!t.length)return``;let r=e=>`<button type="button" class="back small" data-study-remove="${e.index}">移出比較</button>`;if(t.length===1)return`<section class="plan-note"><h4 tabindex="-1">已選 1 個課程</h4>
    <p>${e(k(t[0]))}</p>
    <div class="plan-row">${r(t[0])}<button class="outline small" data-study-find>再找一個比較</button></div></section>`;let i=(e,n)=>`<div class="study-line"><h5>${e}</h5>${t.map(e=>`<div>${n(e)}</div>`).join(``)}</div>`;return`<details open class="study-compare plan-card">
    <summary>比較兩個課程</summary>
    ${i(`課程及學年`,t=>`<b>${e(O(t))}</b><p>${e(t.institution)}</p>${e(T(t))} · ${e(t.level)}<br>${r(t)}`)}
    ${i(`學習內容例子`,t=>e(D(t)))}
    ${i(`修業期及申請途徑`,t=>`${e(E(t))}<br>${F(t)}`)}
    ${i(`科目要求`,e=>z(e)+L(e,n))}
    ${i(`學費及資助`,B)}
    <p class="hint">每個學年的要求和學費都可能有變。符合科目要求不保證取錄。</p>
    ${i(`再了解`,e=>`<div class="plan-row">${j(e)}${P(e)}</div>`)}
  </details>`}function H(t,n,r,i){let a=h(n),o=(r.costs??=new Map).get(n.index)??{years:m(E(n)),annual:a.amount??``},s=[...n.sources,...n.review?.sources??[]],c=[...new Map(s.map(e=>[e[1],e])).values()];t.innerHTML=`<button type="button" class="path-text" data-study-back>← 返回${e(r.returnLabel)}</button>
    <article data-study-detail="${n.index}" class="plan-list">
      <section class="plan-card">
        ${I(n)}
        <p><b>學習內容例子</b>　${e(D(n))}</p>
        <div class="plan-row">${P(n)}${N(n)}${M(n)}
          <button class="path-text" type="button" data-study-pair-link hidden>查看比較</button></div>
      </section>
      <section class="plan-card"><h4>入學要求</h4>
        ${L(n,r)}${z(n)}
        ${[...new Set([...n.notes,n.review?.note].filter(Boolean))].map(t=>`<p>${e(t)}</p>`).join(``)}
        <p class="hint">符合科目要求不保證取錄。請核對報讀學年的最新公布。</p>
        <div class="study-links">${c.map(u).join(``)}</div>
      </section>
      <section class="plan-card"><h4 tabindex="-1" data-study-fees>途徑及學費</h4>
        <p>${F(n)} · ${e(E(n))}</p>
        ${n.level===`學士`?``:`<p>畢業後可另行申請銜接相關學士課程，院校會審核成績及可轉移學分。${u(d)}</p>`}
        ${B(n)}
        <details ${i?`open`:``}><summary>試算全期學費</summary>
          <div class="plan-grid">
            <label class="plan-field">年數<input type="text" inputmode="decimal" id="study-years" maxlength="4" autocomplete="off" value="${e(o.years)}"></label>
            <label class="plan-field">每年實付學費（港元）<input type="text" inputmode="numeric" id="study-annual" maxlength="7" autocomplete="off" value="${e(String(o.annual))}"></label>
          </div>
          <output class="plan-note" for="study-years study-annual"></output>
          <p class="hint">假設每年學費相同，未計加幅、雜費及生活費。已扣資助的學費不用再扣。</p>
        </details>
      </section>
    </article><button type="button" class="outline small" data-study-back>返回${e(r.returnLabel)}</button>`;let l=()=>{let e=f(o.years,o.annual);t.querySelector(`output`).textContent=e===null?`請填年數（最多 12 年，可填 0.5 年）及每年學費整數。`:`全期學費約 `+p(e)};for(let e of[`annual`,`years`])t.querySelector(`#study-`+e).oninput=t=>{o[e]=t.target.value,r.costs.set(n.index,o),l()};l()}function U(e){return`<h3>比較升學途徑</h3>
    <div class="plan-list">${_.map(t=>`<section class="plan-card"><h4>${t}</h4><p>${l[t]}</p>
      <button class="outline small" data-study-level="${t}">找${t}課程（${e.filter(e=>e.level===t).length}）</button></section>`).join(``)}</div>
    <h4>讀完副學士或高級文憑，可以升讀學士嗎？</h4>
    <p>可以另行申請。院校會評估成績、先修科及可轉移學分，未必能直接升讀三年級。</p>
    <h4>在哪裏申請？</h4>
    <p>聯招課程經大學聯招（JUPAS）申請。其他課程須核對院校或職訓局的申請平台及截止日期。</p>
    <div class="study-links">${[v,d,y].map(u).join(``)}</div>`}var W=8,G=()=>({query:``,level:``,area:``,institution:``,year:``,funding:``,skills:[],styles:[],limit:W});function K(e,s){let{query:c,year:l,level:u,area:d,institution:f,funding:p,skills:m,styles:h}=s,g=t(c),_=n(g,l)||i(g),v=e.filter(e=>!e.intake&&!e.archived&&(!l||(e.year||`unknown`)===l)&&(!u||u===e.level)&&(!d||d===e.area)&&(!f||f===e.institution)&&(!p||p===e.fundingInfo.label)&&a(e,g)),y=m.length||h.length?o(v,{skills:m,styles:h}):v.sort((e,t)=>(t.year||``).localeCompare(e.year||``)).map(e=>({row:e})),b=r(g);return b&&y.sort((e,t)=>b(e.row,t.row)),{hits:y,note:_}}function q(t,n){let{state:r,rows:i}=n,a=r.search??=G(),o=e=>t.querySelector(e),l=e=>[...new Set(i.map(e))],u=(t,n,r)=>`<label class="plan-field">${n}
    <select id="study-${t}" data-study-filter="${t}"><option value="">全部</option>
      ${r.map(n=>`<option value="${e(n)}" ${a[t]===n?`selected`:``}>${e(n===`unknown`?`學年待核實`:n)}</option>`).join(``)}
    </select></label>`,d=(e,t,n)=>`<fieldset><legend>${t}</legend>${n.map((t,n)=>`<label class="plan-chip"><input type="checkbox" name="${e}" value="${n}" ${a[e].includes(n)?`checked`:``}>${t}</label>`).join(``)}</fieldset>`,f=a.year||a.institution||a.funding||a.skills.length||a.styles.length;t.innerHTML=`<form autocomplete="off" class="plan-card guide" id="study-search">
      <label class="plan-field" for="study-query">興趣、院校、課程或編號</label>
      <div class="study-find"><input type="search" id="study-query" value="${e(a.query)}" maxlength="150" placeholder="例如 護理、VTC、JS3648">
        <button class="cta small" type="submit">搜尋</button></div>
      <div class="plan-row">${[`畫畫`,`寫程式`,`做實驗`,`社工`].map(e=>`<button type="button" class="outline small" data-study-topic="${e}">${e}</button>`).join(``)}</div>
      <div class="plan-grid">${u(`area`,`學科範疇`,l(e=>e.area))}${u(`level`,`課程程度`,_)}</div>
      <details ${f?`open`:``}><summary>院校、學年、資助及個人強項</summary>
        ${u(`institution`,`院校`,l(e=>e.institution))}
        <div class="plan-grid">${u(`year`,`資料學年`,l(e=>e.year||``).sort().reverse().map(e=>e||`unknown`))}
        ${u(`funding`,`資助類別`,l(e=>e.fundingInfo.label))}</div>
        ${d(`skills`,`我的強項`,c)}${d(`styles`,`我喜歡的學習方式`,s)}
        <p class="hint">符合任何一項便會顯示。這些是探索方向，與取錄機會無關。</p>
      </details>
    </form>
    <div class="plan-row study-count"><h3 id="study-count" tabindex="-1" role="status"></h3>
      <button class="path-text" data-study-clear>清除搜尋及篩選</button></div>
    <p id="study-note"></p><p class="hint">${A}</p>
    <div data-study-pair></div>
    <div class="plan-list" id="study-cards"></div>
    <button type="button" class="outline small" id="study-more">再看 ${W} 個課程</button>`;let p=o(`#study-query`),m=o(`#study-cards`),h=o(`#study-count`),g=o(`form`);function v(e=0){let{hits:t,note:s}=K(i,a);h.textContent=`找到 ${t.length} 個課程選項`,o(`#study-note`).textContent=s,o(`#study-note`).hidden=!s,o(`#study-more`).hidden=a.limit>=t.length;let c=t.slice(e,a.limit).map(({row:e,reasons:t})=>R(e,r,t)).join(``);e?m.insertAdjacentHTML(`beforeend`,c):m.innerHTML=c||`<div class="plan-note">找不到符合條件的課程。可改用較短的關鍵字或放寬篩選。
        <div class="plan-row"><button class="outline small" data-study-edit>修改搜尋</button>
        <button class="back small" data-study-clear>查看全部課程</button></div></div>`,n.sync(),e&&b(m.children[e].querySelector(`h4`))}function y(){a.query=p.value;for(let e of g.querySelectorAll(`select`))a[e.dataset.studyFilter]=e.value;for(let e of[`skills`,`styles`])a[e]=[...g.querySelectorAll(`[name="${e}"]:checked`)].map(e=>Number(e.value));a.limit=W,v()}p.oninput=y,g.onchange=e=>{e.target!==p&&y()},g.onsubmit=e=>{e.preventDefault(),y(),b(h)},t.onclick=e=>{let r=e.target.closest(`button`);if(!r)return;let{studyClear:i,studyEdit:s,studyTopic:c}=r.dataset;if(s!==void 0)return b(p);if(i!==void 0)return Object.assign(a,G()),q(t,n),b(o(`#study-query`));c&&(p.value=c,y(),b(h))},o(`#study-more`).onclick=()=>{let e=a.limit;a.limit+=W,v(e)},v()}export{j as a,M as c,U as d,A as f,V as i,L as l,G as n,k as o,q as r,O as s,K as t,H as u};