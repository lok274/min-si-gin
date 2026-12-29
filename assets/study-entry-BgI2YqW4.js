var e={start:{grade:1,label:`中一`,title:`我喜歡做甚麼？`,detail:`先試一個活動。`,actions:[[`試做科目活動`,`junior`]],first:[`junior`,`role`,`portfolio`]},explore:{grade:2,label:`中二`,title:`哪種學習方式適合我？`,detail:`揀兩科，看看你喜歡哪種活動。`,actions:[[`比較科目活動`,`junior`]],first:[`junior`,`role`,`match`,`portfolio`]},choose:{grade:3,label:`中三`,title:`高中怎樣選科？`,detail:`先揀想讀的科目，再檢查有沒有撞堂。`,actions:[[`揀高中選修科`,`junior`]],first:[`junior`,`match`,`path`,`role`,`portfolio`]},senior:{grade:4,label:`中四`,title:`我想做甚麼工作？`,detail:`輸入一個職業，看看每天要做甚麼。`,actions:[[`探索職業`,`role`]],first:[`role`,`match`,`path`,`portfolio`,`progress`]},plan:{grade:5,label:`中五`,title:`我可以報讀哪些課程？`,detail:`先填一科預計成績。`,actions:[[`用 DSE 成績配對`,`dse`]],first:[`dse`,`match`,`list`,`path`,`portfolio`,`progress`]},apply:{grade:6,label:`中六`,title:`我想練習面試`,detail:`輸入課程名稱或編號。`,actions:[[`揀課程練面試`,`catalogue`]],first:[`list`,`updates`,`progress`,`dse`,`path`,`match`]},teacher:{label:`教師`,title:`為全班準備活動`,detail:`分享校本選科表或同一條練習題。`,actions:[[`編排校本選科`,`school`],[`建立同題練習`,`teacher`]],first:[`junior`,`progress`,`match`]}};function t(t,n){let r=e[n]?.first??[];return[...new Set([...r,...t])]}var n=new URL(new URL(`fair-campus-BX2XTKYv.svg`,import.meta.url).href,``+import.meta.url).href,r=[``,`發現自己`,`體驗不同工作`,`選擇自己的路`];function i({grade:e,label:t},i,o){return`<section class="fair-entry" aria-label="校園嘉年華">
    <div class="fair-welcome">
      <img src="${n}" width="840" height="310" alt="">
      <div><span>${t} · ${r[e]}</span>
        <h2>校園嘉年華</h2><p>3 關 · 約 3–5 分鐘</p>
      </div>
    </div>
    <div class="fair-invites">
      <button type="button" data-fair-open="play" aria-haspopup="dialog"><span aria-hidden="true">▶</span> <span data-fair-label>${a(o)}</span></button>
      <button type="button" data-fair-open="book" aria-haspopup="dialog"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="3"/><circle cx="12" cy="10" r="4"/><path d="M8 17h8"/></svg>探索護照</button>
    </div>
    <div data-suggestion><span>直接選科</span>${i}</div>
  </section>`}var a=e=>e?e.phase===`done`?`重溫冒險`:`繼續冒險`:`開始冒險`;function o(n,r,a,o){let s=e[n],c=s?.actions??[],l=t(r,n).filter(e=>!c.some(([,t])=>t===e)),u=`<div class="entry-actions">${c.map(([e,t])=>`<button type="button" data-entry-action="${t}" ${r.includes(t)?`data-planner="${t}"`:``}>${e} <span aria-hidden="true">→</span></button>`).join(``)}</div>`;return(s?.grade<=3?i(s,u,o):s?`<div data-suggestion>
    <div><h2>${s.title}</h2><p>${s.detail}</p></div>${u}</div>`:``)+`<button type="button" data-task-menu aria-haspopup="dialog">今日你想做咩？<span>按任務開始 →</span></button>
  <details class="other-tools">
    <summary>${s?`其他升學工具`:`直接選擇升學工具`}</summary>
    <div class="planner-nav home-grid">${l.map(a).join(``)}</div>
  </details>`}function s(t){return`<div class="entry-options" role="group" aria-label="選擇年級或身分">
    ${Object.entries(e).map(([e,{label:n}])=>`<button type="button" data-audience="${e}" aria-pressed="${e===t}"><span aria-hidden="true" class="grade-tick"></span>${n}</button>`).join(``)}
    </div>`}function c(e,t){return!e||!e.job&&!e.year&&!e.level&&!e.skills.length&&!e.styles.length&&!e.areas.length?{areas:[...t],skills:[],styles:[],job:``,year:``,level:``,limit:6,show:!0}:{...e,pendingAreas:[...t],show:!0}}function l(e,t){let{pendingAreas:n,...r}=e;return!n||t===`keep`?r:t===`new`?c(null,n):{...r,areas:[...new Set([...r.areas,...n])],show:!0,limit:6}}export{o as a,a as i,e as n,c as o,s as r,t as s,l as t};