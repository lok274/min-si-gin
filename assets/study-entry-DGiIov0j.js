var e={start:{grade:1,label:`中一`,actions:[],first:[]},explore:{grade:2,label:`中二`,actions:[],first:[]},choose:{grade:3,label:`中三`,title:`高中怎樣選科？`,detail:`先揀想讀的科目，再檢查有沒有撞堂。`,actions:[[`揀高中選修科`,`junior`]],first:[`junior`,`match`,`path`,`role`,`portfolio`]},senior:{grade:4,label:`中四`,title:`我想做甚麼工作？`,detail:`輸入一個職業，看看每天要做甚麼。`,actions:[[`探索職業`,`role`]],first:[`role`,`match`,`path`,`portfolio`,`progress`]},plan:{grade:5,label:`中五`,title:`我可以報讀哪些課程？`,detail:`先填一科預計成績。`,actions:[[`用 DSE 成績配對`,`dse`]],first:[`dse`,`match`,`list`,`path`,`portfolio`,`progress`]},apply:{grade:6,label:`中六`,title:`我想練習面試`,detail:`輸入課程名稱或編號。`,actions:[[`揀課程練面試`,`catalogue`]],first:[`list`,`updates`,`progress`,`dse`,`path`,`match`]},teacher:{label:`教師`,title:`為全班準備活動`,detail:`分享校本選科表或同一條練習題。`,actions:[[`編排校本選科`,`school`],[`建立同題練習`,`teacher`]],first:[`junior`,`progress`,`match`]}},t=e=>e===1||e===2;function n(n,r){if(t(e[r]?.grade))return[];let i=e[r]?.first??[];return[...new Set([...i,...n])]}var r=new URL(new URL(`fair-campus-BX2XTKYv.svg`,import.meta.url).href,``+import.meta.url).href,i=[``,`發現自己`,`體驗不同工作`,`選擇自己的路`],a=[``,`機械人尋寶`,`開一日小店`,`職業體驗街`],o=e=>e?.mission?e.mission.end?`重溫結局`:`繼續任務`:`隨機任務`;function s({grade:e,label:n},s,l){let u=t(e),d=u?`h1`:`h2`;return`<section class="fair-entry" aria-label="校園嘉年華">
    <div class="fair-welcome">
      <img src="${r}" width="840" height="310" alt="">
      <div><span>${u?`<span data-study-title>${n}</span>`:n} · ${i[e]}</span>
        <${d}>校園嘉年華</${d}><p>3 關 · 約 3–5 分鐘</p>
      </div>
    </div>
    <div class="fair-invites">
      <button type="button" data-fair-open="play" aria-haspopup="dialog"><span aria-hidden="true">▶</span> <span data-fair-label>${c(l)}</span></button>
      <button type="button" data-fair-open="book" aria-haspopup="dialog"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="3"/><circle cx="12" cy="10" r="4"/><path d="M8 17h8"/></svg>探索護照</button>
    </div>
    <div class="fair-trip">
    <button type="button" class="fair-mission" data-fair-mission aria-haspopup="dialog">
      <svg aria-hidden="true" viewBox="0 0 32 32" fill="#135048">
        <g transform="rotate(-12 16 16)"><rect x="4" y="4" width="24" height="24" rx="6" fill="#fffcdf" stroke="currentColor" stroke-width="2"/>
        <circle cx="10" cy="10" r="2.4"/><circle cx="16" cy="16" r="2.4"/><circle cx="22" cy="22" r="2.4"/></g>
      </svg><span data-mission-label>${o(l)}</span><strong>${a[e]}</strong><span aria-hidden="true">→</span>
    </button>
    <button type="button" data-fair-explore aria-haspopup="dialog" aria-label="自由探索校園地圖、換造型和收藏">
      <svg viewBox="0 0 36 36" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round">
        <path d="M2 10l11-4 10 4 11-4v22l-11 4-10-4-11 4Z" fill="#fff9da"/>
        <path d="M13 6v22l10 4V10Z" fill="#9ce1c7"/><path d="M6 23l5-5 8 4 8-6" stroke-dasharray="3 2"/>
        <path d="M23 19Q10 4 23 2q13 2 0 17Z" fill="#ff9368"/><circle cx="23" cy="9" r="2" fill="white"/>
      </svg>自由探索
    </button></div>
    ${u?`<button type="button" class="fair-interests" data-fair-open="interests" aria-haspopup="dialog">探索興趣 <span aria-hidden="true">→</span></button>`:`<div data-suggestion><span>直接選科</span>${s}</div>`}
  </section>`}var c=e=>!e||e.onlyMission?`開始冒險`:e.phase===`done`?`重溫冒險`:`繼續冒險`;function l(r,i,a,o){let c=e[r];if(t(c?.grade))return s(c,``,o);let l=c?.actions??[],u=n(i,r).filter(e=>!l.some(([,t])=>t===e)),d=`<div class="entry-actions">${l.map(([e,t])=>`<button type="button" data-entry-action="${t}" ${i.includes(t)?`data-planner="${t}"`:``}>${e} <span aria-hidden="true">→</span></button>`).join(``)}</div>`;return(c?.grade<=3?s(c,d,o):c?`<div data-suggestion>
    <div><h2>${c.title}</h2><p>${c.detail}</p></div>${d}</div>`:``)+`<button type="button" data-task-menu aria-haspopup="dialog">今日你想做咩？<span>按任務開始 →</span></button>
  <details class="other-tools">
    <summary>${c?`其他升學工具`:`直接選擇升學工具`}</summary>
    <div class="planner-nav home-grid">${u.map(a).join(``)}</div>
  </details>`}function u(t){return`<div class="entry-options" role="group" aria-label="選擇年級或身分">
    ${Object.entries(e).map(([e,{label:n}])=>`<button type="button" data-audience="${e}" aria-pressed="${e===t}"><span aria-hidden="true" class="grade-tick"></span>${n}</button>`).join(``)}
    </div>`}function d(e,t){return!e||!e.job&&!e.year&&!e.level&&!e.skills.length&&!e.styles.length&&!e.areas.length?{areas:[...t],skills:[],styles:[],job:``,year:``,level:``,limit:6,show:!0}:{...e,pendingAreas:[...t],show:!0}}function f(e,t){let{pendingAreas:n,...r}=e;return!n||t===`keep`?r:t===`new`?d(null,n):{...r,areas:[...new Set([...r.areas,...n])],show:!0,limit:6}}export{l as a,a as c,c as i,d as l,e as n,t as o,u as r,o as s,f as t,n as u};