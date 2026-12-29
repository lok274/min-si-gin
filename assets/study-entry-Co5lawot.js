var e={start:{grade:1,label:`中一`,title:`我喜歡做甚麼？`,detail:`先試一個活動。`,actions:[[`試做科目活動`,`junior`]],first:[`junior`,`role`,`portfolio`]},explore:{grade:2,label:`中二`,title:`哪種學習方式適合我？`,detail:`揀兩科，看看你喜歡哪種活動。`,actions:[[`比較科目活動`,`junior`]],first:[`junior`,`role`,`match`,`portfolio`]},choose:{grade:3,label:`中三`,title:`高中怎樣選科？`,detail:`先揀想讀的科目，再檢查有沒有撞堂。`,actions:[[`揀高中選修科`,`junior`]],first:[`junior`,`match`,`path`,`role`,`portfolio`]},senior:{grade:4,label:`中四`,title:`我想做甚麼工作？`,detail:`輸入一個職業，看看每天要做甚麼。`,actions:[[`探索職業`,`role`]],first:[`role`,`match`,`path`,`portfolio`,`progress`]},plan:{grade:5,label:`中五`,title:`我可以報讀哪些課程？`,detail:`先填一科預計成績。`,actions:[[`用 DSE 成績配對`,`dse`]],first:[`dse`,`match`,`list`,`path`,`portfolio`,`progress`]},apply:{grade:6,label:`中六`,title:`我想練習面試`,detail:`輸入課程名稱或編號。`,actions:[[`揀課程練面試`,`catalogue`]],first:[`list`,`updates`,`progress`,`dse`,`path`,`match`]},teacher:{label:`教師`,title:`為全班準備活動`,detail:`分享校本選科表或同一條練習題。`,actions:[[`編排校本選科`,`school`],[`建立同題練習`,`teacher`]],first:[`junior`,`progress`,`match`]}};function t(t,n){let r=e[n]?.first??[];return[...new Set([...r,...t])]}var n=new URL(new URL(`fair-campus-BX2XTKYv.svg`,import.meta.url).href,``+import.meta.url).href,r=[``,`發現自己`,`體驗不同工作`,`選擇自己的路`],i=[``,`機械人尋寶`,`開一日小店`,`職業體驗街`],a=e=>e?.mission?e.mission.end?`重溫結局`:`繼續任務`:`隨機任務`;function o({grade:e,label:t},o,c){return`<section class="fair-entry" aria-label="校園嘉年華">
    <div class="fair-welcome">
      <img src="${n}" width="840" height="310" alt="">
      <div><span>${t} · ${r[e]}</span>
        <h2>校園嘉年華</h2><p>主線 3 關 · 約 3–5 分鐘</p>
      </div>
    </div>
    <div class="fair-invites">
      <button type="button" data-fair-open="play" aria-haspopup="dialog"><span aria-hidden="true">▶</span> <span data-fair-label>${s(c)}</span></button>
      <button type="button" data-fair-open="book" aria-haspopup="dialog"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="3"/><circle cx="12" cy="10" r="4"/><path d="M8 17h8"/></svg>探索護照</button>
    </div>
    <div class="fair-trip">
    <button type="button" class="fair-mission" data-fair-mission aria-haspopup="dialog">
      <svg aria-hidden="true" viewBox="0 0 32 32" fill="#135048">
        <g transform="rotate(-12 16 16)"><rect x="4" y="4" width="24" height="24" rx="6" fill="#fffcdf" stroke="currentColor" stroke-width="2"/>
        <circle cx="10" cy="10" r="2.4"/><circle cx="16" cy="16" r="2.4"/><circle cx="22" cy="22" r="2.4"/></g>
      </svg><span data-mission-label>${a(c)}</span><strong>${i[e]}</strong><span aria-hidden="true">→</span>
    </button>
    <button type="button" data-fair-explore aria-haspopup="dialog" aria-label="自由探索校園地圖、換造型和收藏">
      <svg viewBox="0 0 36 36" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round">
        <path d="M2 10l11-4 10 4 11-4v22l-11 4-10-4-11 4Z" fill="#fff9da"/>
        <path d="M13 6v22l10 4V10Z" fill="#9ce1c7"/><path d="M6 23l5-5 8 4 8-6" stroke-dasharray="3 2"/>
        <path d="M23 19Q10 4 23 2q13 2 0 17Z" fill="#ff9368"/><circle cx="23" cy="9" r="2" fill="white"/>
      </svg>自由探索
    </button></div>
    <div data-suggestion><span>直接選科</span>${o}</div>
  </section>`}var s=e=>!e||e.onlyMission?`開始冒險`:e.phase===`done`?`重溫冒險`:`繼續冒險`;function c(n,r,i,a){let s=e[n],c=s?.actions??[],l=t(r,n).filter(e=>!c.some(([,t])=>t===e)),u=`<div class="entry-actions">${c.map(([e,t])=>`<button type="button" data-entry-action="${t}" ${r.includes(t)?`data-planner="${t}"`:``}>${e} <span aria-hidden="true">→</span></button>`).join(``)}</div>`;return(s?.grade<=3?o(s,u,a):s?`<div data-suggestion>
    <div><h2>${s.title}</h2><p>${s.detail}</p></div>${u}</div>`:``)+`<button type="button" data-task-menu aria-haspopup="dialog">今日你想做咩？<span>按任務開始 →</span></button>
  <details class="other-tools">
    <summary>${s?`其他升學工具`:`直接選擇升學工具`}</summary>
    <div class="planner-nav home-grid">${l.map(i).join(``)}</div>
  </details>`}function l(t){return`<div class="entry-options" role="group" aria-label="選擇年級或身分">
    ${Object.entries(e).map(([e,{label:n}])=>`<button type="button" data-audience="${e}" aria-pressed="${e===t}"><span aria-hidden="true" class="grade-tick"></span>${n}</button>`).join(``)}
    </div>`}function u(e,t){return!e||!e.job&&!e.year&&!e.level&&!e.skills.length&&!e.styles.length&&!e.areas.length?{areas:[...t],skills:[],styles:[],job:``,year:``,level:``,limit:6,show:!0}:{...e,pendingAreas:[...t],show:!0}}function d(e,t){let{pendingAreas:n,...r}=e;return!n||t===`keep`?r:t===`new`?u(null,n):{...r,areas:[...new Set([...r.areas,...n])],show:!0,limit:6}}export{c as a,u as c,s as i,t as l,e as n,a as o,l as r,i as s,d as t};