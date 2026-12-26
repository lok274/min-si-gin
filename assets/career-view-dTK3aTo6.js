import{a as e,s as t}from"./interview-review-CXN89bYx.js";import{r as n}from"./course-library-BxUkOz7_.js";import{a as r,i,n as a,r as o,t as s}from"./career-directory-DMxzrnqJ.js";var c=e=>String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`),l=e=>[e.institution,e.code,t(e),e.level].filter(Boolean).map(c).join(` · `),u=e=>e.gated?`<span class="regulated">另需核對資格</span>`:``,d=e=>`<p class="path-meta">${l(e)}</p><h3>${c(e.title)}</h3>`,f=e=>e>1?`比較兩項出路`:`查看已選課程`,p=`以下按課程名稱與學科整理，供探索職業方向。實際去向視乎專修、經驗及招聘要求，課程名稱本身不代表取得專業資格。`;function m(e){let t=a(e);return`<div class="role-name"><strong>${c(e.title)}</strong> ${u(e)}</div>${t?`<span lang="en" class="role-en">${c(t)}</span>`:``}`}function h(e){return`<section class="job-picker" id="job-search">
    <div class="path-line"><label for="occupation">想做甚麼工作？</label>
      <button class="path-text" data-career-list>瀏覽職業一覽</button></div>
    <div class="path-line"><input id="occupation" type="search" autocomplete="off" enterkeyhint="search"
      placeholder="例如 護士、程式員、設計師" value="${c(e)}" aria-describedby="catalog-count">
      <button class="path-text" data-job="">清空職業</button></div>
    <div class="job-hints" ${e?`hidden`:``}>
      ${[`護士`,`程式員`,`社工`,`設計師`].map(e=>`<button data-job="${e}">${e}</button>`).join(``)}
    </div></section>`}function g(e){let t=i(e),n={};for(let e of t)for(let t of e.areas)(n[t]??=[]).push(e);return`<p class="hint">按目前的課程及篩選條件列出 ${t.length} 個職業名稱。同一職業可見於不同範疇，選擇後會顯示所有符合條件的課程。</p>
    ${t.length?``:`<button class="outline small" data-career-widen>清除其他條件</button>`}
    ${Object.entries(n).map(([e,t])=>`<details class="job-group">
      <summary>${c(e)} · ${t.length}</summary>
      <div class="job-hints">${t.map(e=>`<button data-job="${c(e.title)}">${c(e.title)}</button>`).join(``)}</div>
      </details>`).join(``)}`}function _(e){return e.length?`<div class="selection-line"><button class="outline small" data-career-compare>${f(e.length)} · ${e.length}/2</button>
    <button class="path-text" data-career-clear>清空比較</button></div>`:``}function v(e,t,i){let a=n[e],s=r(e);if(!s)return`<p role="alert">這項課程未有出路資料，請先參閱院校資料。</p>`;let l=t.includes(e),u=t.length===2&&!l,h=i?o(e,i):[],g=s.roles.some(e=>e.gated);return`<article class="path-view">
    <header>${d(a)}<p class="path-meta">${c(s.field)} · ${c(a.fundingInfo.label)}</p></header>
    <div class="selection-line">
      <button class="outline small" data-career-toggle="${e}" aria-pressed="${l}" ${u?`disabled`:``}>
        ${l?`移出比較`:u?`已選滿 2 項`:`＋ 加入比較`}</button>
      ${t.length?`<button class="path-text" data-career-compare>${f(t.length)} · ${t.length}/2</button>`:``}
    </div>
    ${l&&t.length===1?`<p class="hint" role="status">已加入。關閉後再揀另一個課程，按「畢業出路」加入第二項。</p>`:``}
    <p class="hint">${p}</p>
    <div class="path-line role-heading"><h4>可以探索的職業</h4>
      <label>練習語言 <select class="select" id="career-lang"><option value="yue">廣東話</option><option value="cmn">普通話</option><option value="en">英文</option></select></label></div>
    ${s.roles.map((e,t)=>({role:e,i:t})).sort((e,t)=>Number(h.includes(t.role))-Number(h.includes(e.role))).map(({role:t,i:n})=>`<section class="role-detail ${h.includes(t)?`job-match`:``}">
        ${m(t)}
        <p>${c(t.task)}</p>
        <button class="path-text" data-career-start="${e}" data-occupation="${n}" aria-label="用${c(t.title)}練報讀動機">練報讀動機 →</button>
        ${a.intake||a.archived?``:`<button class="path-text" data-planner="role" data-index="${e}" data-occupation-title="${c(t.title)}">工作與薪酬</button>`}
        <button class="path-text" data-career-related="${c(t.title)}" aria-label="保留學年，按${c(t.title)}搜尋全部課程">同職業課程</button>
      </section>`).join(``)}
    <p class="hint">「同職業課程」保留所選學年，改用該職業取代其他搜尋條件。</p>
    ${g?`<p class="path-warning">標示「另需核對資格」的職業可能涉及指定認可課程、實習、考試或註冊。請按下方連結核對所選課程是否符合要求。</p>`:``}
    <section class="path-steps"><h4>${c(a.level)}畢業後的選擇</h4><p>${c(s.pathway)}</p>
    <h4>在校時試一試</h4><p>${c(s.skill)}</p></section>
    <h4>查閱職業及升學資料</h4>
    <p class="hint">參考資料查閱日為 2026 年 12 月 26 日。職業及任務為探索示例，沒有引用個別課程的就業率。</p>
    <div class="path-sources">${s.sources.map(([e,t])=>`<a href="${c(t)}" target="_blank" rel="noopener noreferrer">${c(e)} ↗</a>`).join(``)}</div>
    <div class="selection-line">
      <button class="outline small" data-library="${e}">詳情及題庫</button>
      <button class="outline small" data-admissions="${e}">DSE 入讀要求</button>
    </div>
  </article>`}function y(t){let[i,a]=t.map(e=>r(e)),o=a?i.roles.filter(e=>a.roles.some(t=>t.title===e.title)):[];return`<section class="path-view">
    <p class="hint">${t.length<2?`返回搜尋，從另一課程的「畢業出路」加入第二項。`:`對照兩個課程，再查看感興趣的工作。`} 比較只留在本分頁。</p>
    ${a?`<p class="path-steps">${o.length?`兩個課程都有的職業例子 · `+o.map(e=>c(e.title)).join(`、`):`兩組職業例子沒有重疊，可比較日常工作及所需訓練。`}</p>`:``}
    <div class="path-grid">${t.map((t,i)=>{let a=n[t],o=r(t);return`<article><div class="path-line"><strong>課程 ${i===0?`A`:`B`}</strong><button class="path-text" data-career-remove="${t}" aria-label="移除${c(a.title)}">移除</button></div>
        ${d(a)}
        <p class="path-meta">${c(a.fundingInfo.label)} · ${c(e(a.schedule))}</p>
        <h4>職業方向</h4>
        ${o.roles.map(e=>`<div class="compare-role">${m(e)}<p>${c(e.task)}</p></div>`).join(``)}
        <h4>升學與入職</h4><p>${c(o.pathway)}</p>
        <h4>可以先試</h4><p>${c(o.skill)}</p>
        <button class="outline small" data-careers="${t}">查看出路及練習 →</button>
        </article>`}).join(``)}</div>
    <p class="hint">${p}</p>
    <button class="cta small" data-action="close">返回搜尋</button>
  </section>`}export{s as careerLesson,_ as comparisonTray,y as comparisonView,g as jobList,h as jobSearch,o as matchRoles,v as profileView};