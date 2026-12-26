const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./plan-list-X6a3b1nn.js","./interview-review-CXN89bYx.js","./interview-view-DxSG5Ixe.js","./dse-view-Bm2erCo5.js","./catalogue-search-DQEOk__D.js","./course-library-BxUkOz7_.js","./practice-materials-Bln3ZDq9.js","./dse-C6qZB19S.css","./subject-guide-CnhaO5wU.js","./career-directory-DMxzrnqJ.js","./short-practice-JHYmyic2.js","./education-path-DnUJfiDi.js","./occupation-view-BpnFwuhB.js","./scene-world-CbbB_0Lv.js","./three.core-CIdYnsiW.js","./preload-helper-R788qrqa.js","./career-directory-QSS3XtwI.js","./career-view-dTK3aTo6.js"])))=>i.map(i=>d[i]);
import{a as e,c as t,d as n,h as r,o as i,s as a,y as o}from"./interview-review-CXN89bYx.js";import{a as s,b as c,c as l,d as u,f as d,h as f,l as p,m,o as h,p as g,r as _,s as v,t as y,u as ee,x as te,y as ne}from"./course-library-BxUkOz7_.js";import{n as b,r as re,t as ie}from"./interview-view-DxSG5Ixe.js";import{t as x}from"./preload-helper-R788qrqa.js";import{_ as ae,a as oe,c as se,d as ce,f as le,g as ue,h as de,i as et,l as tt,m as nt,n as rt,o as it,p as at,r as ot,s as st,t as ct,u as lt,v as ut,y as dt}from"./short-practice-JHYmyic2.js";import{a as en,i as tn,n as nn,o as rn,r as an,s as on,t as sn}from"./catalogue-search-DQEOk__D.js";import{o as cn}from"./practice-materials-Bln3ZDq9.js";var ln={list:`我的清單`,dse:`DSE 配對`,match:`選科助手`,role:`職業探索`,path:`升學路線`},un={list:`M6 3h12v18l-6-4-6 4z M9 7h6`,dse:`M4 4h16v16H4z M8 8h8 M8 13h1m3 0h1m3 0h1M8 17h1m3 0h1m3 0h1`,match:`M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z`,role:`M3 7h18v13H3z M8 7V4h8v3 M3 11l9 3 9-3 M12 12v4`,path:`M4 5h12a4 4 0 0 1 0 8H8a3 3 0 0 0 0 6h11M16 16l3 3-3 3`},dn={list:()=>x(()=>import(`./plan-list-X6a3b1nn.js`).then(e=>e.renderList),__vite__mapDeps([0,1,2]),import.meta.url),dse:()=>Promise.all([x(()=>import(`./dse-view-Bm2erCo5.js`),__vite__mapDeps([3,4,1,5,6]),import.meta.url),x(()=>Promise.resolve({}),__vite__mapDeps([7]),import.meta.url)]).then(([e])=>e.renderDse),match:()=>x(()=>import(`./subject-guide-CnhaO5wU.js`).then(e=>e.renderMatch),__vite__mapDeps([8,9,5,1,6,10]),import.meta.url),path:()=>x(()=>import(`./education-path-DnUJfiDi.js`).then(e=>e.renderPath),__vite__mapDeps([11,5,1,6,9,10,4,2]),import.meta.url),role:()=>x(()=>import(`./occupation-view-BpnFwuhB.js`).then(e=>e.renderOccupation),__vite__mapDeps([12,9,5,1,6,10,2]),import.meta.url)},er=_.filter(e=>!e.intake&&!e.archived),tr=new Set(er.map(e=>e.index)),nr=e=>`<svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${un[e]}"/></svg>`,rr=e=>e.replace(/-follow$/,``);function ir(e){return[0,1,2].includes(e)?(e+1)%3:0}function ar(e){return[`evidence`,`collaboration`,`scenario`,`course-case`].includes(rr(e))}function or(e,t,n=!1,r,i=Math.random){let a=rr(t);if(e.retry||!m.includes(a)||!e.answers.has(a)||n&&!ar(a))return!1;let o={answers:e.answers,index:e.index,groupTask:e.groupTask,draw:e.draw,round:e.round},s=e.short?[a]:f.filter(e=>rr(e)===a),c=new Map(e.answers);for(let t of e.short?.keys??s)c.delete(t);let u={topic:a,keys:s,saved:o,changed:n};if(n){let t=_[e.course],n=e.round??0;e.round=[ir(n),ir(ir(n))].find(e=>e!==r?.round);let o=l(e.course,e.lang,e.round),s=e.draw[a],c=g(e.lang,a)===`en`?`en`:`zh`,u=o.filter(e=>e.questions[a][c]!==s.questions[a][c]),d=u.filter(e=>e.questions[a][c]!==r?.entries[0].rawPrompt),f=d.length?d:u.length?u:o.filter(e=>e.id!==s.id),p=f[Math.floor(i()*f.length)];e.draw={...e.draw,[a]:p},a===`collaboration`&&e.groupTask&&(e.groupTask=se(t.area,e.answers.get(a).language,e.round))}return Object.assign(e,{answers:c,retry:u,index:0}),!0}function sr(e,t=!0){if(!e.retry)return;let{topic:n,saved:r,keys:i,changed:a}=e.retry,o=i.map(t=>e.answers.get(t)).filter(Boolean),s=t&&o.some(e=>e.mode!==`skip`)?{topic:n,changed:a,entries:o,round:e.round,checks:[!1,!1],note:``,context:n===`collaboration`&&e.groupTask||e.draw[n].questions[n]}:void 0;return Object.assign(e,r,{retry:null}),s}function cr(e){return{intro:[`我有講一個個人特點`,`我有用例子說明這個特點`],motive:[`我有提到一項課程內容`,`我有解釋這項內容與自己的關係`],experience:[`我有講自己做過或觀察到的事`,`我有交代結果或反思`],"study-plan":[`我有講具體的學習目標`,`我有講如何檢查進度`],scenario:[`我有指出情境限制`,`我有提出可行的做法和理由`],"course-case":[`我有用學科知識回應`,`我有說明如何核實結果`],practical:[`我有按次序講解`,`我有照顧聽眾的需要`],evidence:[`我有引用數字或具體觀察`,`我有交代判斷的限制`],collaboration:[`我有回應他人意見`,`我有提出下一步行動`],closing:[`我有清晰地提出問題`,`我有連結自己的學習需要`],"final-remarks":[`我有簡潔地總結`,`我有補充自己的學習方向`]}[e]}var S=e=>String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`),lr=e=>`ABCDE`[e],ur=e=>e?`每題 `+e+` 秒`:`自行計時`,dr=[`一個具體例子`,`下一次可改善的一點`],ei=[`同儕互評`,`教師觀察`];function ti(e){return`<button class="back small" type="button" data-quick="${e}">5 分鐘短練</button>
    <button class="back small" type="button" data-teacher="${e}">教師同題</button>`}function ni(e,t,n,r){return`<label>${t}<select class="select" name="${e}">${n.map(([e,t])=>`<option value="${S(e)}" ${e===r?`selected`:``}>${S(t)}</option>`).join(``)}</select></label>`}function ri(e){return[e.institution,e.code,e.title,a(e),e.interviewLabel,e.intake?`只供歷史課程練習`:``].filter(Boolean).map(S).join(` · `)}function ii({short:{topic:e,settings:t}}){let{round:n,set:r,lang:i,seconds:a}=t;return[it[e],[`collaboration`,`evidence`].includes(e)?`材料 `+(n+1):`題本 `+lr(oe.indexOf(r)),u[i],ur(a)].join(` · `)}function ai(e,t,{dialog:n,openDialog:r,start:i,renderMaterial:o,renderActivity:s}){let c=st(e),l=t?Object.keys(it):ot,d=`<section class="lesson-setup">
    <p class="hint">${t?`先選課程及學年，再設定全班共用的練習。追問會隨學生的回答改變。`:`不用報到。建議 1 分鐘閱讀、2 分鐘答主題和追問、2 分鐘回顧和重答。時間到也可繼續。`}</p>
    <form id="lesson-form" class="lesson-grid">
      ${ni(`course`,`課程與學年`,c.map(e=>[e.index,a(e)+` · `+e.title]),e)}
      ${ni(`topic`,`練習主題`,l.map(e=>[e,it[e]]),t?`evidence`:`intro`)}
      ${ni(`lang`,`作答語言`,Object.entries(u).filter(([e])=>e!==`mixed`),`yue`)}
      ${ni(`round`,`材料版本`,[0,1,2].map(e=>[e,`第 `+(e+1)+` 組`]),0)}
      ${ni(`set`,`題目版本`,oe.map((e,t)=>[e,`題本 `+lr(t)]),oe[0])}
      ${ni(`seconds`,`作答時間`,[0,...dt].map(e=>[e,ur(e)]),t?45:0)}
    </form>
    <p class="hint" id="lesson-course"></p>
    <div id="lesson-brief"></div>
    <div class="actions">
      <button class="back small" data-action="close">返回選課</button>
      <button class="cta" data-launch>${t?`產生同題連結及 QR 碼`:`開始短練 →`}</button>
    </div>
    <div id="lesson-share"></div></section>`;r(t?`教師同題練習`:`5 分鐘短練`,d,!0);let f=n.querySelector(`#lesson-form`),p=n.querySelector(`#lesson-share`),m=n.querySelector(`#lesson-brief`),h=n.querySelector(`[data-launch]`),g;function v(){p.replaceChildren();let e=Object.fromEntries(new FormData(f)),r=[`collaboration`,`evidence`].includes(e.topic);if(f.elements.round.parentElement.hidden=!r,f.elements.set.parentElement.hidden=r,g=rt({...e,round:r?Number(e.round):0,set:r?oe[0]:e.set,seconds:Number(e.seconds),course:Number(e.course)}),h.disabled=!g,!g){m.textContent=`請重新選擇有效的練習設定。`;return}n.querySelector(`#lesson-course`).innerHTML=ri(_[g.course]);let{topic:i,language:a,prompt:c}=g.short,l=g.groupTask??g.draw[i].questions[i],u=l.material?o(l.material,a):l.activity?s(l.activity,a,!1,g):``;m.innerHTML=`<details class="lesson-preview" ${t?`open`:``}><summary>預覽題目${u?`和材料`:``}</summary>
      <p lang="${a}">${S(c)}</p>${u}</details>`}f.addEventListener(`change`,v),f.addEventListener(`submit`,e=>e.preventDefault()),v(),h.addEventListener(`click`,()=>{if(g){if(!t)return i(g);oi(p,g)}})}async function oi(e,t){let n=ct(t,location.href),r=[`127.0.0.1`,`localhost`,`[::1]`].includes(location.hostname);e.innerHTML=`<section aria-label="同題連結" class="share-panel">
    <h3 tabindex="-1">同題練習已準備好</h3>
    <p>${ii(t)}</p>
    <div class="share-grid">
      <div class="qr-frame" aria-live="polite">製作 QR 碼中…</div>
      <div><p class="hint">掃碼會鎖定共用模式。連結只包含公開題目設定，不含姓名、答案、錄音或評語。</p>
      ${r?`<p class="local-warning">本機預覽連結只可在這部電腦使用。跨裝置掃碼請在已部署此版本的網站產生連結。</p>`:``}
      <label for="lesson-link">同題連結</label>
      <input id="lesson-link" readonly value="${S(n)}">
      <div class="row-buttons">
        <button class="cta small" data-copy-link>複製連結</button>
        <a class="outline small" href="${S(n)}" rel="noopener noreferrer" target="_blank">試開學生版 ↗</a>
      </div><p role="status" class="hint" id="copy-status"></p></div>
    </div>
    <div class="row-buttons"><button class="outline small" data-print-blank="1">列印教師觀察表</button>
      <button class="outline small" data-print-blank="0">列印同儕互評表</button></div>
    </section>`;let i=e.querySelector(`input`),a=e.querySelector(`.qr-frame`),o=e.querySelector(`#copy-status`);e.querySelector(`[data-copy-link]`).onclick=async()=>{try{await navigator.clipboard.writeText(n),o.textContent=`已複製同題連結。`}catch{i.select(),o.textContent=`請手動複製已選取的連結。`}};for(let n of e.querySelectorAll(`[data-print-blank]`))n.onclick=()=>ci(t,Number(n.dataset.printBlank));e.querySelector(`h3`).focus({preventScroll:!0}),e.scrollIntoView({block:`start`});try{let{qrSvg:t}=await x(async()=>{let{qrSvg:e}=await import(`./classroom-qr-DqGh0wLE.js`);return{qrSvg:e}},[],import.meta.url);a.innerHTML=t(n),a.isConnected&&e.scrollIntoView({block:`start`})}catch{a.textContent=`未能製作 QR 碼，請使用同題連結。`}}function si(e){return`<section class="panel observation"><h2>課堂觀察表</h2>
    <p class="hint">交由同學或老師填寫。只記具體表現，請勿填寫姓名或聯絡資料。只保留在本局。</p>
    <div class="row-buttons">${ei.map((t,n)=>`<button class="segment" data-role="${n}" aria-pressed="${e.role===n}">${t}</button>`).join(``)}</div>
    ${dr.map((t,n)=>`<label>${t}<textarea autocomplete="off" maxlength="180" rows="2" data-observe="${n}" placeholder="${n?`例如，下一次先說選擇，再說原因。`:`例如，能引用材料內的數字解釋取捨。`}">${S(e.values[e.role][n])}</textarea></label>`).join(``)}
    <button class="outline small" data-action="print-feedback">列印${ei[e.role]}表</button></section>`}function ci(e,t,n=[``,``]){let r=document.createElement(`article`);r.className=`lesson-print`,r.innerHTML=`<h1>面試見　${ei[t]}表</h1>
    <p>${ri(_[e.course])}</p>
    <h2>${ii(e)}</h2>
    <p lang="${e.short.language}">${S(e.short.prompt)}</p>
    <p>請留意同學能否做到以下兩點</p><p>${cr(e.short.topic).map(e=>S(e)).join(`　／　`)}</p>
    <p>毋須填寫姓名或分數。先記下聽到的具體例子，再給一個下次可試的做法。</p>
    ${dr.map((e,t)=>`<h3>${t+1}　${e}</h3><div>${S(n[t].replace(/\s+/g,` `))}</div>`).join(``)}`,document.body.append(r),document.body.classList.add(`printing-lesson`);try{window.print()}finally{r.remove(),document.body.classList.remove(`printing-lesson`)}}var li=[[`自我認識`,[`intro`,`experience`,`experience-follow`],`揀一次經歷，講出自己做過嘅一步，再講你從中認識到自己邊個特點。`],[`課程認識`,[`motive`,`motive-follow`,`study-plan`],`揀一項課程內容，講清楚點解想學，同埋你打算點樣練習。`],[`邏輯思維`,[`evidence`,`evidence-follow`],`指出一項數字或觀察，講清楚佢點樣影響你嘅判斷，再諗一項要核對嘅資料。`],[`解難能力`,[`scenario`,`scenario-follow`,`course-case`],`先講一個限制，再提出可行嘅第一步，同埋點樣知道有冇改善。`],[`溝通表達`,[`practical`,`closing`,`final-remarks`],`先用一句話講重點，再按聽眾需要示範、補充或者提問。`],[`團隊協作`,[`collaboration`],`先回應一位組員嘅具體意見，再提議點分工、試行或者核對結果。`]],ui={intro:[`我講出自己一個特點。`,`我用親身經歷說明呢個特點。`],experience:[`我交代咗自己喺件事入面嘅角色。`,`我講出自己做過嘅一步同結果。`],"experience-follow":[`我用原本嘅經歷回應追問。`,`我講出一項觀察或者可以改善嘅地方。`],motive:[`我指出一項課程內容或想學嘅技能。`,`我解釋咗呢一點同報讀原因嘅關係。`],"motive-follow":[`我直接回應老師追問嘅細節。`,`我講清楚呢點對我學習嘅意義。`],"study-plan":[`我提出一個具體學習目標。`,`我交代咗實際練習或者檢查進度嘅方法。`],evidence:[`我引用咗材料入面嘅數字或觀察。`,`我解釋咗呢項資料點樣影響結論。`],"evidence-follow":[`我沿用材料入面一項具體資料。`,`我解釋咗要再核對乜嘢，或乜嘢會改變判斷。`],scenario:[`我指出呢個處境最需要處理嘅問題。`,`我提出第一步同選擇呢一步嘅原因。`],"scenario-follow":[`我回應咗新條件。`,`我解釋咗點樣調整原來嘅做法。`],"course-case":[`我提出一個符合情境嘅做法。`,`我交代咗點樣檢查成效或者處理限制。`],practical:[`我用聽眾容易明白嘅方式介紹重點。`,`我用例子或者實際步驟示範。`],closing:[`我清楚提出一個問題，或者表明冇補充。`,`我用合適嘅語氣回應老師。`],"final-remarks":[`我簡明咁補充重點，或者禮貌道謝。`,`我用完整嘅句子結束面試。`],collaboration:[`我指出一位組員嘅意見或需要。`,`我提出全組可以試行嘅下一步。`]},C=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),di={firstTry:[`我講出一個可行嘅第一步。`,`我解釋咗點解會由呢一步開始。`],exploreInterest:[`我講出一個想了解嘅問題。`,`我講咗想點探索呢個問題。`],observation:[`我指出一個親眼見到或聽到嘅細節。`,`我分開咗實際觀察同自己嘅推測。`],teamRole:[`我指出小組要完成嘅工作。`,`我講清楚邊一步由我負責。`],personalAction:[`我交代自己有冇參與。`,`我解釋咗自己做過或觀察到嘅一步。`],assessAction:[`我講出檢查做法有冇幫助嘅方法。`,`我講出一項前後差異或冇改變嘅地方。`],verifyResult:[`我指出一項資料來源。`,`我解釋咗點樣核對結果。`],fairComparison:[`我指出比較時要保持相同嘅條件。`,`我解釋咗點解呢個條件重要。`],evidenceLimit:[`我講出證據嘅一項限制。`,`我解釋咗可以點樣再核對。`],transfer:[`我指出下次可以用到嘅經驗。`,`我講出會點樣實際應用。`],testPlan:[`我提出一項可以觀察嘅指標。`,`我講出比較結果嘅方法。`],verifyPlan:[`我講出打算先核對嘅資料。`,`我解釋咗佢可以確認邊一點。`],addressChallenge:[`我講出一個可行嘅第一步。`,`我解釋咗呢一步可以處理邊個問題。`],planLimit:[`我指出一項可能影響結果嘅限制。`,`我講出可以點樣處理。`],tradeOff:[`我指出有資源限制時會保留嘅部分。`,`我解釋咗自己嘅取捨。`],shortExperience:[`我講出一個具體情況。`,`我指出一個觀察或打算嘗試嘅做法。`],shortScenario:[`我指出想先了解嘅一件事。`,`我講出佢點樣影響判斷。`],shortMotive:[`我講出想學嘅內容。`,`我講出令我感興趣嘅原因。`],courseLink:[`我講出一個具體細節。`,`我解釋咗佢點樣影響我揀課程。`],applyLearning:[`我指出一個實際問題。`,`我解釋想學嘅技能可以點樣幫到我。`]};function ea(e){let t=e.preceding?.followUp?.probe,n=e.followUp?.probe,r=di[t]??ui[e.key];return[`firstTry`,`exploreInterest`,`observation`].includes(n)&&(r=di[n]),e.key===`experience`&&[`testPlan`,`planLimit`,`tradeOff`].includes(n)&&(r=[`我分清楚計劃同已做過嘅事。`,`我提出一個可行嘅做法。`]),e.mode===`mic`&&e.clip?[`我已回聽呢段錄音。`,...r]:e.mode===`type`&&!lt(e)?r:[]}function ta(e,t=new Map){let n=new Map(e.map(e=>[e.key,e]));return li.map(([e,r,i])=>{let a=r.map(e=>n.get(e)).filter(Boolean),o=a.filter(e=>![`skip`,`pending`].includes(e.mode)),s=o.find(e=>{let n=ea(e);return n.length&&n.every((n,r)=>t.get(e.key)?.[r]===!0)}),c=s?`已展示`:o.length?`可以加強`:`尚未練習`,l=s?`按你嘅自評，以下至少一題已做到該題全部重點。`:o.length?o.some(e=>ea(e).length)?`重讀或回聽原答，再勾選自己有做到嘅重點。`:`未有可供自評嘅完整回答。試用自己嘅說話重答一次。`:`今局未有提交相關答案。`,u=a.find(e=>e.followUp?.probe)?.followUp.probe;return{title:e,status:c,reason:l,questions:a,tip:u===`firstTry`?`未試過都可以。提出一個可行嘅第一步，再解釋點解會咁做。`:u===`observation`?`描述一項你見到嘅細節，講明邊部分仲要確認。`:u===`exploreInterest`?`諗一個自己想了解嘅問題，再講會點搵答案。`:i,retry:a.find(e=>!e.key.endsWith(`-follow`))?.key}})}function na(e,t,n,r){let i=ea(e),a=e.key,o;o=e.mode===`skip`?`你略過咗呢題。`:e.mode===`pending`?`呢題未作答。`:e.mode===`mic`?e.clip?r(e.clip):`未有可回聽嘅錄音。`:e.mode===`choice`?`只揀咗答題方向「`+C(e.text)+`」。`:`<blockquote lang="`+C(e.language)+`">`+C(e.text)+`</blockquote>`+(lt(e)?`可以先請老師澄清，再試答一個具體例子。`:``);let s=i.map((e,t)=>`<label>
    <input type="checkbox" data-competency-check="${a}" data-point="${t}" ${n.get(a)?.[t]?`checked`:``}>
    <span>${e}</span></label>`).join(``);return`<div class="competency-answer">
    <h4>${C(t(a))}</h4>
    <p class="hint" lang="${C(e.language)}">${C(e.prompt)}</p>
    <div class="competency-evidence">${o}</div>
    ${s?`<fieldset><legend>${C(t(a))}自評</legend>${s}</fieldset>`:``}
  </div>`}function ra(e,t,n,r){return`<section class="panel competency-review" aria-labelledby="competency-title">
    <h2 id="competency-title">六項能力回顧</h2>
    <p class="hint">展開每項睇原答。按你嘅自評，同一題勾齊重點就會標為「已展示」。未完成自評或只揀方向會顯示「可以加強」。呢度唔會按錄音內容評分。自評只留喺今局，唔影響上面嘅摘要。</p>
    ${ta(e,n).map((e,i)=>`<details data-competency="${i}">
      <summary>${e.title}<span data-competency-status="${e.status}">${e.status}</span></summary>
      <p role="status" class="hint" data-competency-reason>${e.reason}</p>
      ${e.questions.map(e=>na(e,t,n,r)).join(``)}
      <p class="note">${e.tip}</p>
      ${e.retry?`<button type="button" class="outline" data-retry-topic="${e.retry}">重答「${C(t(e.retry))}」</button>`:``}
    </details>`).join(``)}
  </section>`}function ia(e,t,n){let r=e.closest(`[data-competency]`);if(!r)return;let i=e.dataset.competencyCheck,a=Number(e.dataset.point),o=t.find(e=>e.key===i);if(!o||!Object.hasOwn(ui,i)||!Number.isInteger(a)||a<0||a>=ea(o).length)return;let s=[...n.get(i)||[]];s[a]=e.checked,n.set(i,s);let c=ta(t,n)[Number(r.dataset.competency)],l=r.querySelector(`[data-competency-status]`);l.dataset.competencyStatus=l.textContent=c.status,r.querySelector(`[data-competency-reason]`).textContent=c.reason}var aa=50,oa=1500,sa=.014,ca=e=>Math.max(0,Math.min(1,e));function la(e,t){return e[Math.floor((e.length-1)*t)]}function ua(e,t){let n=Array(60).fill(0);for(let{ms:r,rms:i}of e){let e=Math.min(n.length-1,Math.floor(r/t*n.length));n[e]=Math.max(n[e],i)}return n}function da(e,t){if(!Number.isFinite(t)||t<=0||!e.length)return;let n=0,r=0;for(let{ms:i,rms:a}of e){if(!Number.isFinite(i)||i<n||i>t||!Number.isFinite(a)||a<0||a>1)return;r=Math.max(r,i-n),n=i}if(Math.max(r,t-n)>300||e.length*aa<t*.7)return;let i={durationMs:t,wave:ua(e,t)};if(t<2e3)return{...i,status:`short`};let a=e.map(e=>e.rms).sort((e,t)=>e-t),o=la(a,.1),s=la(a,.97);if(s<.003||s<o*1.9)return{...i,status:`unclear`};let c=Math.max(.002,s*.09,Math.min(o*2.5,s*.4)),l=e.filter(e=>e.rms>=c),u=[];for(let{ms:e}of l){let t=u.at(-1);!t||e-t.end>200?u.push({start:e,end:e,count:1}):(t.end=e,t.count++)}let d=u.filter(e=>e.count>=3);if(d.reduce((e,t)=>e+t.count,0)*aa<600)return{...i,status:`unclear`};let f=0;for(let e=1;e<d.length;e++)d[e].start-d[e-1].end-aa>=oa&&f++;let p=la(l.map(e=>e.rms).sort((e,t)=>e-t),.8);return{...i,status:`measured`,waitMs:Math.max(0,d[0].start-aa),pauses:f,lowVolume:p<sa}}function eo(e,t=()=>{},n=globalThis){let r,i,a,o,s,c=!1,l=[];function u(){if(!c){c=!0,o!==void 0&&n.clearInterval(o);try{i?.disconnect()}catch{}try{a?.disconnect()}catch{}try{r?.close()?.catch(()=>{})}catch{}l.length=0}}try{let d=n.AudioContext||n.webkitAudioContext;if(!d)throw Error(`Web Audio unavailable`);s=n.performance.now(),r=new d,i=r.createMediaStreamSource(e),a=r.createAnalyser(),a.fftSize=2048,i.connect(a);let f=typeof a.getFloatTimeDomainData==`function`,p=f?new Float32Array(a.fftSize):new Uint8Array(a.fftSize);r.state===`suspended`&&r.resume().catch(u),o=n.setInterval(()=>{if(!(c||r.state!==`running`))try{f?a.getFloatTimeDomainData(p):a.getByteTimeDomainData(p);let e=0;for(let t=0;t<p.length;t++){let n=f?p[t]:(p[t]-128)/128;e+=n*n}let r=ca(Math.sqrt(e/p.length));l.push({ms:n.performance.now()-s,rms:r}),t(r)}catch{u()}},aa)}catch{u()}return{finish:function(){if(!c)try{return da(l,n.performance.now()-s)}finally{u()}},cancel:u}}function to(e){let t=Math.max(.03,...e);return`<svg class="voice-wave" viewBox="0 0 300 48" preserveAspectRatio="none" role="img" aria-label="錄音音量波形，由左至右顯示聲音強弱">
    ${e.map((e,n)=>{let r=Math.max(1,Math.round(21*Math.sqrt(ca(e/t)))),i=n*5+2.5;return`<line x1="${i}" x2="${i}" y1="${24-r}" y2="${24+r}"/>`}).join(``)}
  </svg>`}var no=e=>(e/1e3).toFixed(1)+` 秒`;function ro(e){if(!e||!Number.isFinite(e.durationMs)||!Array.isArray(e.wave)||!e.wave.every(Number.isFinite))return``;let t=e.status===`measured`&&Number.isFinite(e.waitMs)&&Number.isInteger(e.pauses),n=[];return t?(e.lowVolume&&n.push(`收音偏細。試吓將咪移近少少，再回聽第一句。`),e.waitMs>=3e3&&n.push(`開口前可以先諗一個關鍵詞，用一句短答講重點，再補例子。`),e.pauses&&n.push(`回聽較長嘅停頓。如果當時搵緊字，試用「例如」接住講一件具體嘅事。`),n.length||n.push(`回聽第一句，試吓喺重點同例子之間停一停，俾聽眾跟上。`)):n.push(e.status===`short`?`錄音較短，未能估計等候同停頓。試講一個完整例子再回聽。`:`未能分辨說話同背景聲。試吓先回聽，再喺安靜位置試咪。`),`<section class="voice-feedback" aria-label="錄音回顧">
    <dl>
      <div><dt>錄音時長</dt><dd>${no(e.durationMs)}</dd></div>
      ${t?`<div><dt>開口前等候</dt><dd>約 ${no(e.waitMs)}</dd></div>
        <div><dt>較長停頓</dt><dd>${e.pauses} 次</dd></div>`:``}
    </dl>
    ${to(e.wave)}
    ${n.map(e=>`<p>${e}</p>`).join(``)}
    ${t?`<p class="hint">按音量估算，背景聲會影響結果。只計回答中途至少 ${no(oa)} 嘅停頓。</p>`:``}
  </section>`}var io=`interview.recentCourses.v1`,ao=`interview.lastDraw.v1:`;function oo(e,t){let n=[];for(let r=0;r<e.length;r++){let i=e.key(r);i?.startsWith(`interview.lastDraw.v1:`)&&(!t||t.has(i.slice(22)))&&n.push(i)}for(let t of n)e.removeItem(t);t||e.removeItem(io)}function so(e,t){return e&&e.mode===t.mode&&e.text===t.text&&e.clip===t.clip&&e.choice===t.choice&&e.materialCitation===t.materialCitation&&e.followUp?.zh===t.followUp?.zh}function co(e){return!!(e?.typed?.trim()||e?.clip||e?.materialCitation)}var lo={campus:`從考生視角望向校園入口，學校門外掛有面試日指示牌`,study:`校園自修室，書桌上擺放面試準備文件`,reception:`從考生視角望向校園報到櫃位，職員坐喺櫃位後面`,waiting:`從考生座位望向面試室門口，旁邊有兩位考生等候`,interview:`李老師和陳老師坐在面試桌對面`,exit:`面試結束後從校園走廊望向學校出口`},uo=(e,t=!1)=>`./scenes/${e}${t?`-mobile`:``}.webp`;function w(e,t={}){let{className:n=``,note:r=``}=t;return`<div class="campus-stage ${n}" data-campus-stage="${e}">
    <span class="campus-picture" role="img" aria-label="${lo[e]}"></span>
    ${r?`<span class="art-note">${r}</span>`:``}
  </div>`}var es=[[0,`主畫面`,`揀課程後由面試通知開始。`],[2,`面試通知`,`閱讀報到時間、地點、文件和語言，然後前往接待處。`],[4,`校園報到`,`核對房間並出示文件，領取候考號碼。等候區叫到你嘅號碼先可以入場。`],[5,`面試室`,`可以喺答題工具請老師澄清題意。面試途中會按課程安排實作，小組協作題亦可以練習回應模擬考生。`],[8,`離場`,`補充最後一點後，聽老師交代模擬結果通知渠道，離場再睇練習報告。`],[6,`面試報告`,`答完即睇一個優點、一個改進重點和一個參考答法。可展開逐題回顧。`]],T={page:0,course:2,lang:d(y[2]),venue:``,index:0,draw:null,answers:new Map,queue:null,selfReview:[!1,!1]},{programme:ts,officialCourse:ns,courseDetails:rs,freeQuestion:is,parentOf:as,questionLabel:E,route:D,question:O,isEnglish:os,questionLanguage:ss,parentEntry:cs,content:k,currentPrompt:ls,defaultResponse:us,choiceOutline:ds,answeredCount:ec,reportEntries:tc,entryFor:nc}=tt(T),rc={choice:`選擇題`,type:`打字`,mic:`錄音`},ic=e=>String(e).padStart(2,`0`),A=document.querySelector(`#screen`),j=document.querySelector(`#dialog`),ac=function({view:e=window,loadWorld:t=()=>x(()=>import(`./scene-world-CbbB_0Lv.js`),__vite__mapDeps([13,14,15]),import.meta.url)}={}){let{document:n,navigator:r}=e,i=e.matchMedia(`(prefers-reduced-motion: reduce)`),a=e.matchMedia(`(prefers-reduced-data: reduce)`),o=n.querySelector(`#scene-mode`),s=n.querySelector(`#scene-feedback`),c=n.querySelector(`#scene-backdrop`),l=c.querySelector(`.campus-model`),u=c.querySelector(`source`),d=c.querySelector(`img`),f,p,m,h=i.matches||a.matches||r.connection?.saveData===!0,g=!h&&o.querySelector?.(`option[value=auto]`)!=null,_;o.value=h?`static`:g?`auto`:`live`,o.addEventListener(`change`,()=>{if(s.textContent=``,g=o.value===`auto`,o.value===`static`)return te();h=!1,b()});function v(e){c.dataset.sceneMode=e,f&&(f.stage.dataset.sceneMode=e)}function y(e,t){let n=e===`waiting`&&t?`waiting-ready`:e;u.srcset=uo(n,!0),d.src=uo(n)}function ee(){let e=_;_=void 0,e?.()}function te(){if(h)return;h=!0,g=!1,o.value=`static`,v(`static`);let e=p;p=void 0,e?.dispose(),delete l.dataset.roomModel,f?.onStatic?.(),ee()}function ne(){h||(s.textContent=`暫時未能顯示 3D，已轉用靜態場景。你可以繼續練習。`,te())}function b(){if(f&&f.stage.isConnected){if(g&&f.name===`campus`)p&&(p.dispose(),p=void 0,delete l.dataset.roomModel),v(`static`);else if(h)v(`static`),f.onStatic?.();else if(p)try{p.present(l,f.name,{...f,fullScreen:!0}),h||v(`live`)}catch{ne()}else m||=t().then(({createSceneWorld:e})=>{h||g&&f?.name===`campus`||(p=e(ne),b())}).catch(ne).finally(()=>{m=void 0})}}return{show:function(e,t={}){let n=e.querySelector(`[data-campus-stage]`);if(!n)return;let r=t.name||n.dataset.campusStage,i=n.querySelector(`.campus-picture`);f?.stage!==n&&f&&delete f.stage.dataset.sceneMode,c.dataset.campusScene=r,y(r,t.ready),i.setAttribute(`aria-label`,lo[r]),f={...t,stage:n,name:r},b()},setReady(e){f&&(f.ready=e,f.name===`waiting`&&y(f.name,e)),p?.setReady(e)},play(e,t){return!p||h||i.matches?!1:(_=t,p.play(e,ee)?!0:(_=void 0,!1))},skip(){p?.cancel(),ee()},cancel(){p?.cancel(),_=void 0}}}(),oc,M,N=function({refresh:e,halt:t,running:n,resume:r,onLevel:i,device:a=globalThis,analyze:o=eo}){let s;function c(e){if(clearTimeout(e.timeout),e.coach){try{s===e?e.stats=e.coach.finish():e.coach.cancel()}catch{}e.coach=void 0}for(let t of e.stream?.getTracks()??[])t.stop();e.stream=void 0}function l(){if(!s)return;let e=s;s=void 0,t();try{e.recorder?.state===`recording`&&e.recorder.stop()}catch{}finally{c(e),e.draft.mic=e.draft.clip?`review`:`ready`}}function u(t,n){s===t&&(l(),t.draft.micError=n,e(`[data-action="record"]`))}function d(n){let r=s;if(r){if(!r.recorder)l(),e(),n?.();else if(n&&(r.afterSave??=n),r.draft.mic!==`stopping`&&r.recorder.state===`recording`){r.draft.mic=`stopping`,t();try{r.recorder.stop()}catch{return u(r,`未能完成錄音，請重試或切換打字。`)}c(r),s===r&&e()}}}return{start:async function(l){if(s)return;if(l.micError=``,!a.MediaRecorder||!a.navigator?.mediaDevices?.getUserMedia){l.micError=`目前環境未能錄音。請用 HTTPS 或本機預覽，亦可切換打字。`,e(`[data-action="record"]`);return}a.speechSynthesis?.cancel();let f=n(),p=s={draft:l,chunks:[]};l.mic=`requesting`,t(),e();try{if(p.stream=await a.navigator.mediaDevices.getUserMedia({audio:!0}),s!==p)return c(p);let n=p.recorder=new a.MediaRecorder(p.stream);n.addEventListener(`dataavailable`,e=>{e.data.size&&s===p&&p.chunks.push(e.data)}),n.addEventListener(`error`,()=>u(p,`錄音中斷，請重試或切換打字。`)),n.addEventListener(`stop`,()=>{if(c(p),s===p){if(!p.chunks.length)return u(p,`未有錄到聲音。請再試一次。`);s=void 0,l.clip=new Blob(p.chunks,{type:n.mimeType||p.chunks[0].type}),l.voice=p.stats,l.mic=`review`,t(),e(p.afterSave?void 0:`[data-action="record"]`),p.afterSave?.()}}),n.start(),l.mic=`recording`,r({wasRunning:f,retake:!!l.clip})||(p.timeout=setTimeout(()=>{s===p&&d()},9e4));try{p.coach=o(p.stream,i)}catch{}e(`[data-action="stop-record"]`)}catch(e){u(p,[`NotAllowedError`,`SecurityError`].includes(e.name)?`未能取得咪高峰權限。請允許後重試，或切換打字。`:`暫時無法使用咪高峰。請檢查裝置，或切換打字。`)}},stop:d,cancel:l,get busy(){return!!s}}}({onLevel:function(e){let t=globalThis.document?.getElementById(`voice-meter`);t&&Number.isFinite(e)&&(t.parentElement.hidden=!1,t.value=Math.sqrt(ca(e*3)))},refresh:e=>a1(j.open?void 0:e),running:()=>z.running,halt:()=>Q(),resume:function({wasRunning:e,retake:t}){let n=T.style===`timed`,r=A.querySelector(`#speech-status`);return r&&(r.textContent=``),(n||e)&&z.start(ae(T),n&&t),n}}),P=new Map,sc=new URLSearchParams(location.search),cc=et(sc),lc=sc.get(`shared`)===`1`||sc.has(`lesson`),F,I=lc,L=function({dialog:e,shared:t,openDialog:i,openCourse:a,search:o,start:s,handover:c}){let l={},u=n(er,{shared:t()}),d=null,f=(e=``)=>Object.entries(ln).map(([t,n])=>`<button type="button" data-planner="${t}" ${e===t?`aria-current="page"`:``}>${nr(t)}<span>${n}</span>${t===`list`?`<b data-count-plan>${u.records.size}</b>`:``}</button>`).join(``),p=()=>`<nav class="planner-nav planner-home" aria-label="升學規劃">${f()}</nav>`,m=e=>u.records.has(e)?`查看清單`:`＋ 加入清單`;function h(){document.querySelectorAll(`[data-count-plan]`).forEach(e=>e.textContent=u.records.size),document.querySelectorAll(`[data-bookmark]`).forEach(e=>e.textContent=m(Number(e.dataset.bookmark)))}function g(t){if(!u.save(t))return alert(`清單最多可收藏 50 個預設名錄選項，請先核對清單。`),!1;h();let n=e.querySelector(`[data-plan-feedback]`);return n&&(n.textContent=u.warning||`已加入清單 · `+_[t].title+(u.remember?`（已記於本機）`:`（只限本分頁）`)),!0}function v(){l={},d=null,u=n(er,{shared:t()}),h()}async function y(t,n=null,r=``){if(!Object.hasOwn(ln,t))return;d={tab:t,index:n,role:r},i(`升學規劃`,`<div class="planner">
      <nav class="planner-nav" aria-label="升學規劃工具">${f(t)}</nav>
      <p class="plan-feedback" role="status" data-plan-feedback></p>
      <section aria-label="${ln[t]}" data-planning="${t}"><p role="status">正在載入${ln[t]}…</p></section></div>`,!0);let p=e.querySelector(`[data-planning]`),m={handover:c,rows:er,state:l,escapeHTML:b,index:n,role:r,store:u,openCourse:a,refresh:h,saveCourse:g,isSaved:e=>u.records.has(e),openPlan:e=>y(`list`,e),openPath:e=>y(`path`,e),openMatch:e=>y(`match`,null,e),openRole:(e,t)=>y(`role`,e,t),openDse:e=>y(`dse`,e),search:o,async practiceRole(t,n){try{let{careerLesson:r}=await x(async()=>{let{careerLesson:e}=await import(`./career-directory-QSS3XtwI.js`);return{careerLesson:e}},__vite__mapDeps([16,9,5,1,6,10]),import.meta.url);if(!p.isConnected||!e.open)return;let i=r(t,n);i&&s(i)}catch{p.isConnected&&p.querySelector(`[role=status]`)?.replaceChildren(`練習未能載入，請重試。`)}}};try{let n=await dn[t]();p.isConnected&&e.open&&n(p,m)}catch(e){p.isConnected&&(p.innerHTML=`<p role="alert">未能載入本頁。請檢查連線，再選一次「${ln[t]}」。</p>`),console.error(e)}}return e.addEventListener(`close`,()=>{e.open||(d=null)}),window.addEventListener(`storage`,n=>{t()||n.key!==null&&n.key!==`min-si-gin.study-plan.v1`||u.remember&&(u.reload(),h(),e.open&&e.querySelector(`[data-planning="list"]`)&&y(`list`))}),{entry:p,tools:function(e){return tr.has(e)?`<div class="plan-row plan-commands">
      <button class="outline small" data-bookmark="${e}">${m(e)}</button>
      <button class="back small" data-planner="dse" data-index="${e}">DSE 配對</button>
      <button class="back small" data-planner="path" data-index="${e}">升學路線</button>
    </div>`:``},action:function(e){if(e.planBack!==void 0&&d)return y(d.tab,d.index,d.role);if(e.bookmark!==void 0){let t=Number(e.bookmark);return!u.records.has(t)&&!g(t)?void 0:y(`list`,t)}e.planner&&y(e.planner,e.index===void 0?null:Number(e.index),e.occupationTitle??``)},reset:v,back:function(){return d?`<button class="path-text" data-plan-back>← 返回${ln[d.tab]}</button>`:``},clear(){try{return window.localStorage.removeItem(r),v(),!0}catch{return l={},d=null,u=n(er,{shared:t(),storage:()=>{throw Error(`unavailable`)}}),h(),!1}}}}({dialog:j,shared:()=>I,openDialog:$,openCourse:dm,start:od,handover:()=>{I&&(up=null,cl(),Object.assign(H,V),Y=null,sd(),Z(0))},search:()=>{j.close(),Object.assign(H,V),Y=null,cp()}}),uc=new Map,R=new Map,dc;function el(){uc.clear(),R.clear(),F=dc=void 0,Object.assign(T,{style:`standard`,timeLimit:void 0,retry:null,round:0,short:null})}var tl=[],z=ut({onChange:t0,onExpire:function(){let e=A.querySelector(`#speech-status`);T.style===`timed`?(N.busy&&N.stop(),e&&(e.textContent=d1)):e&&M?.mic===`recording`&&(e.textContent=e0)}}),nl,rl=3e3,il=2,al=new Map,B,ol,V={year:``,autoYear:!1,institution:``,subject:``,level:``,funding:``,interview:``,search:``,byJob:!1,job:``,browse:!1,page:1},H={...V},U=[],W,sl=0;function cl(){U.length=0,H.byJob=!1,H.job=``,H.browse=!1}function ll(){let e=A.querySelector(`#career-tray`);e&&(e.innerHTML=W?.comparisonTray(U)??``)}function ul(e){$(`畢業出路`,W.profileView(e,U,H.job.trim()),!0)}function dl(){if(!U.length)return j.close();$(`比較課程出路`,W.comparisonView(U),!0)}function eu(e){j.open&&j.close(),Object.assign(H,{job:e,byJob:!0,page:1,browse:!1}),Y=null,cp(),lp(A.querySelector(`#occupation`))}async function tu(e){if(![0,ru].includes(T.page))return;let t=e.dataset,n=++sl,r=A.querySelector(`#career-status`);if(!W){if(!r)return;r.textContent=`正在載入職業資料…`;try{W=await x(()=>import(`./career-view-dTK3aTo6.js`),__vite__mapDeps([17,1,5,6,9,10]),import.meta.url)}catch{if(!e.isConnected||n!==sl||j.open!==j.contains(e))return;let t=`暫時未能載入職業資料，請檢查連線後重新整理。其他練習仍可使用。`;j.open?$(`畢業出路`,`<p role="alert">`+t+`</p>`):r.textContent=t;return}r.textContent=``}if(!e.isConnected||n!==sl||j.open!==j.contains(e))return;if(t.careers!==void 0)return ul(Number(t.careers));if(t.careerRelated!==void 0)return Object.assign(H,V,{year:H.year}),eu(t.careerRelated);if(t.careerMode!==void 0){if(t.careerMode===`close`)return Object.assign(H,{byJob:!1,job:``,page:1}),Y=null,cp();let e=``;return t.careerMode===`use-query`&&(e=rn(H.search).withoutYear,H.search=``,H.autoYear=!1),eu(e)}if(t.job!==void 0)return eu(t.job);if(t.careerList!==void 0){let e=rn(H.search),t=J().filter(t=>en(t,e));return $(`職業一覽`,W.jobList(t),!0)}if(t.careerWiden!==void 0){let e=H.job;return Object.assign(H,V),eu(e)}if(t.careerStart!==void 0){let e=W.careerLesson(Number(t.careerStart),Number(t.occupation),j.querySelector(`#career-lang`).value);return e?od(e):void 0}if(t.careerClear!==void 0)return U.length=0,ll(),lp(A.querySelector(`#catalog-search`));if(t.careerCompare!==void 0)return dl();let i=Number(t.careerToggle??t.careerRemove);if(!_[i])return;let a=B?.closest(`#career-tray`),o=U.indexOf(i);if(o>=0?U.splice(o,1):t.careerToggle!==void 0&&U.length<2&&U.push(i),ll(),a&&(B=A.querySelector(`#career-tray button`)??A.querySelector(`#catalog-search`)),t.careerRemove!==void 0)return U.length||(B=A.querySelector(`#catalog-search`)),dl();let s=j.querySelector(`#career-lang`).value;ul(i),j.querySelector(`#career-lang`).value=s,j.querySelector(`[data-career-toggle]`).focus()}var nu=15,ru=7,iu=8,au=3,ou=5e3,su=y.map(function(e){return JSON.stringify([e.institution,e.code||e.title,...e.archived?[e.year||`unknown`]:[]])}),cu=new Map(su.map((e,t)=>[e,t])),G=new Map,lu=!0,K=[],uu=!0,du=null,ed;function td(){if(I)return[];if(!uu)return K;try{let e=JSON.parse(localStorage.getItem(`interview.recentCourses.v1`)??`[]`);if(Array.isArray(e))return[...new Set(e.filter(e=>cu.has(e)))].slice(0,au)}catch{}return K}function nd(e){if(I)return;let t=su[e],n=td();if(K=[t,...n.filter(e=>e!==t)].slice(0,au),uu&&n[0]!==t)try{localStorage.setItem(io,JSON.stringify(K))}catch{uu=!1}}function rd(e){let t;try{t=localStorage,e.length?t.setItem(io,JSON.stringify(e)):t.removeItem(io)}catch{if(t)return!1}return K=e,!0}function id(){let e=ao+su[T.course],t=G.get(e);if(lu&&!I)try{t=JSON.parse(localStorage.getItem(e))??t}catch{}T.round=ir(t?.round);let n=l(T.course,T.lang,T.round);T.draw=ee(n,t,T.lang);let r=Object.fromEntries(Object.entries(T.draw).map(([e,t])=>[e,t.id]));if(r.round=T.round,G.set(e,r),lu&&!I)try{localStorage.setItem(e,JSON.stringify(r))}catch{lu=!1}}function ad(e){return ld(()=>{N.cancel(),P.clear(),el(),M=void 0,Object.assign(T,{course:e,draw:null,groupTask:null,lang:d(y[e]),venue:``,answers:new Map,index:0,queue:null,selfReview:[!1,!1]}),Z(2)})}function od(e){return ld(()=>{sd(),F={role:0,values:[[``,``],[``,``]]},Object.assign(T,e,{venue:``}),Z(5)})}function sd(){N.cancel(),P.clear(),el(),M=void 0,Object.assign(T,{draw:null,groupTask:null,answers:new Map,index:0,queue:null,selfReview:[!1,!1]})}function cd(){return F?.values.some(e=>e.some(e=>e.trim()))||R.size>0||!!T.retry||[...T.answers.values()].some(e=>![`skip`,`pending`].includes(e.mode))||[...P.values()].some(co)||T.page===5&&(co(M)||N.busy)}function ld(e){if(!cd())return e();ol=e,$(`清除作答紀錄？`,`<p>繼續會清除本局答案、草稿、錄音、自評同觀察表。</p>
    <div class="actions end"><button class="quiet" data-action="close">留低回顧</button>
      <button class="cta" data-action="confirm-exit">清除並繼續</button></div>`)}function ud(e,t,n=``){return`<header class="screen-head"><p class="eyebrow">${e}</p><h1>${t}</h1>${n?`<p class="sub">${n}</p>`:``}</header>`}function dd(e,t,n=`cta`){return`<button class="${n}" data-step="${e}">${t}</button>`}function q(e,t,n){return`<option value="${b(e)}" ${e===n?`selected`:``}>${b(t)}</option>`}function ef(e){return[e.institution,e.code].filter(Boolean).map(b).join(` · `)}function tf(e,t){let n=new Map;for(let r of e){let e=r[t];n.has(e)||n.set(e,[]),n.get(e).push(r)}return[...n.entries()].sort(([e],[t])=>e.localeCompare(t,`zh-HK`))}function nf(){return!!(H.year||H.institution||H.subject||H.level||H.funding||H.interview)}function J(e){let{institution:n,subject:r,level:i,funding:a}=H;return _.filter(o=>t(o,H.year)&&(e===`institution`||!n||o.institution===n)&&(e===`subject`||function(e,t){return!t||t===`area:`+e.area||t===`subject:`+e.subject}(o,r))&&(e===`level`||!i||o.level===i)&&(e===`interview`||tn(o,H.interview))&&(e===`funding`||!a||o.fundingInfo.type===a))}function rf(){let e=new Map(tf(J(`subject`),`area`));return q(``,`所有學科`,H.subject)+cn.map(t=>{let n=e.get(t);return n?`<optgroup label="${b(t)}">
      ${q(`area:`+t,`全部${t} · ${n.length}`,H.subject)}
      ${tf(n,`subject`).map(([e,n])=>e===t?``:q(`subject:`+e,`${e} · ${n.length}`,H.subject)).join(``)}
    </optgroup>`:``}).join(``)}function af(){let e=J(`funding`);return q(``,`所有資助類別`,H.funding)+Object.entries(te).map(([t,n])=>{let r=e.filter(e=>e.fundingInfo.type===t).length;return r?q(t,`${n} · ${r}`,H.funding):``}).join(``)}function of({type:e,label:t}){return`<span class="funding-badge" data-funding="${e}">${b(t)}</span>`}function sf({fundingInfo:e,fundingNote:t}){return`<p class="funding-details hint">${of(e)} ${b(e.detail)}</p>${t?`<p class="hint year-note">${b(t)}</p>`:``}`}function cf(t,n){return t.intake?`<button class="course" data-change-info="${t.index}">
    <span class="change-label">${b(t.intake.label)}</span>
    <strong>${b(t.title)}</strong><small>${n}</small>
    <span class="course-cohort">查閱異動及官方來源 →</span></button>`:`<button class="course" data-start-course="${t.index}" aria-label="${b(t.title)} · ${ef(t)} · ${b(t.fundingInfo.label)} · ${b(a(t))} · ${b(e(t.schedule))} · 開始模擬面試">
    ${of(t.fundingInfo)}
    ${t.schedule.kind===`conflict`?`<span class="change-label">先向院校確認</span>`:``}
    <strong>${b(t.title)}</strong>
    <small>${n}</small>
    <span class="course-cohort">${b(a(t))} · ${b(e(t.schedule))}</span>
    ${t.formerTitles?`<small>曾用名 · `+t.formerTitles.map(b).join(`、`)+`</small>`:``}
    ${t.fundingNote?.includes(`須獲評審批准`)?`<small>轉辦須獲評審批准，請先核實</small>`:``}
    <span class="course-arrow" aria-hidden="true">→</span>
  </button>`}function lf(e){let{index:t}=e,n=[e.institution,e.subject,e.level,e.code].filter(Boolean).map(b).join(` · `);return e.intake?`<article class="course-tile change-tile">${cf(e,n)}</article>`:`<article class="course-tile" style="--stripe:${p[t].color}">
    ${cf(e,n)}
    ${H.job.trim()?`<p class="career-match">相關職業 · `+W.matchRoles(t,H.job).map(e=>b(e.title)+(e.gated?`（核對資格）`:``)).join(`、`)+`</p>`:``}
    <div class="tile-actions">
      <button class="back small tile-link" data-library="${t}" aria-label="${b(e.title)} · ${ef(e)} · ${b(a(e))} · 課程詳情及題庫">詳情及題庫 <span aria-hidden="true">↗</span></button>
      <button class="back small tile-path" data-careers="${t}" aria-label="${b(e.title)} · 畢業出路">畢業出路</button>
      ${ti(t)}
    </div>
  </article>`}function uf(e){if(!H.browse&&!nf()&&!e.terms.length&&!e.year&&!H.job.trim())return`<p class="hint catalog-count" id="catalog-count" role="status">共 ${J().length} 個選項。<button type="button" class="path-text" data-browse-all>瀏覽全部課程 →</button></p>`;let t=H.job.trim(),n=e.withoutYear.toUpperCase().replace(/^JS[ -]+/,`JS`),r=J().filter(n=>en(n,e)&&(!t||W.matchRoles(n.index,t).length)).sort((e,t)=>Number(t.code===n)-Number(e.code===n)||e.title.localeCompare(t.title,`zh-HK`)||e.institution.localeCompare(t.institution,`zh-HK`)),i=!H.year&&!t&&e.terms.length&&!nf()?_.filter(t=>t.intake&&en(t,e)):[],a=Math.ceil(r.length/nu);H.page=Math.min(H.page,Math.max(1,a));let o=(H.page-1)*nu,s=r.slice(o,o+nu);return`<p class="hint catalog-count" id="catalog-count" tabindex="-1" role="status">${r.length?`共 ${r.length} 個課程${a>1?` · 顯示 ${o+1}–${o+s.length}`:``}`:i.length?`符合的舊課程已有收生異動。`:`搵唔到符合嘅課程，試吓改關鍵字。`}</p>
  ${i.length?`<div class="review-matches"><span>另有 ${i.length} 個舊條目</span>
    ${i.slice(0,3).map(e=>`<button class="path-text" data-change-info="${e.index}">${b(e.code||e.title)} · ${b(e.intake.label)} ↗</button>`).join(``)}
    ${i.length>3?`<button class="back small" data-catalog-query="year:changes">查看全部異動</button>`:``}</div>`:``}
  ${!r.length&&t&&!np(e)?`<div class="no-path">
    <button class="outline small" data-career-list>瀏覽職業一覽</button>
    ${nf()||H.search?`<button class="outline small" data-career-widen>只按職業搜尋</button>`:``}</div>`:``}
  ${!r.length&&!i.length&&!t&&e.terms.length&&!np(e)?`<button class="outline small" data-career-mode="use-query">改按職業搜尋</button>`:``}
  ${!r.length&&nf()&&e.terms.length&&!np(e)?`<button class="outline small" data-catalog-query="clear-filters">只按關鍵字搜尋</button>`:``}
  ${s.length?`<div class="courses">${s.map(lf).join(``)}</div>`:``}
  ${a>1?`<nav class="catalog-pagination" aria-label="課程分頁">
    <button class="outline small" data-catalog-page="${H.page-1}" ${H.page===1?`disabled`:``}>← 上一頁</button>
    <span class="hint">第 ${H.page}／${a} 頁</span>
    <button class="outline small" data-catalog-page="${H.page+1}" ${H.page===a?`disabled`:``}>下一頁 →</button>
  </nav>`:``}`}var Y=null;function df(){return Y??!(H.search.trim()||H.byJob)}function ep(){let e=df(),t=A.querySelector(`[data-action="toggle-filters"]`);t.setAttribute(`aria-expanded`,String(e)),t.textContent=e?`收起篩選`:`更多篩選`,A.querySelector(`.catalog-hints`).hidden=!!H.search.trim()||H.byJob;let n=A.querySelector(`.job-hints`);n&&(n.hidden=!!H.job)}function tp(){let e=J(`interview`),t=Object.entries(an).map(([t,n])=>{let r=e.filter(e=>tn(e,t)).length;return r?q(t,`${n} · ${r}`,H.interview):``}).join(``);return`<div class="catalog-filter-header">
      <div class="catalog-field cohort-field">
        <label for="catalog-year">收生學年</label>
        <select id="catalog-year" class="select" data-catalog-filter="year" aria-describedby="catalog-guidance">
          ${[[``,`課程名錄（跨學年）`],...on.map(e=>[e,e]),[`unknown`,`學年待核實`],[`changes`,`收生異動（停收及更名）`]].map(([e,t])=>q(e,t,H.year)).join(``)}
        </select>
      </div>
      <button type="button" class="outline small" data-action="toggle-filters" aria-controls="catalog-advanced" aria-expanded="${df()}">${df()?`收起篩選`:`更多篩選`}</button>
    </div>
    <div class="catalog-filters" id="catalog-advanced">
      <div class="catalog-field">
        <label for="catalog-funding">資助類別</label>
        <select id="catalog-funding" class="select" data-catalog-filter="funding">
          ${af()}
        </select>
      </div>
      <div class="catalog-field">
        <label for="catalog-institution">院校</label>
        <select id="catalog-institution" class="select" data-catalog-filter="institution">
          ${q(``,`所有院校`,H.institution)+tf(J(`institution`),`institution`).map(([e,t])=>q(e,`${e} · ${t.length}`,H.institution)).join(``)}
        </select>
      </div>
      <div class="catalog-field">
        <label for="catalog-subject">細分學科</label>
        <select id="catalog-subject" class="select" data-catalog-filter="subject">
          ${rf()}
        </select>
      </div>
      <div class="catalog-field">
        <label for="catalog-level">課程程度</label>
        <select id="catalog-level" class="select" data-catalog-filter="level">
          ${function(){let e={學士:0,副學士:1,高級文憑:2},t=tf(J(`level`),`level`).sort(([t],[n])=>(e[t]??3)-(e[n]??3));return q(``,`所有程度`,H.level)+t.map(([e,t])=>q(e,`${e} · ${t.length}`,H.level)).join(``)}()}
        </select>
      </div>
      <div class="catalog-field">
        <label for="catalog-interview">面試安排及評核形式</label>
        <select id="catalog-interview" class="select" data-catalog-filter="interview" aria-describedby="catalog-guidance">
          ${q(``,`所有安排`,H.interview)}${t}
        </select>
      </div>
    </div>
    <p class="hint" id="catalog-guidance">${H.year===`changes`?`舊條目僅供查閱，可按課程查看公告和新名稱。`:`名錄學年與面試通告可能不同。未列明不等於免試。`}</p>`}function np(e){return e.unsupported||e.years.length>1||e.year&&e.year!==H.year}function rp(e){let t=e=>e===`changes`?`收生異動`:e===`unknown`?`學年待核實`:b(e);if(np(e))return`<span>${e.unsupported?`名錄未收錄搜尋中嘅學年。`:e.years.length>1?`每次只可以搜尋一個學年。`:`搜尋嘅 ${t(e.year)} 同已選嘅 ${t(H.year)} 唔一致。`}</span>${(e.unsupported?on:e.years).map(e=>`<button data-catalog-query="year:${b(e)}" data-year-switch="${b(e)}">切換至 ${t(e)}</button>`).join(``)}
      <button data-catalog-query="keep-year">移除搜尋中嘅學年</button>`;let n=[];H.autoYear&&e.year!==`changes`&&n.push(`已按搜尋切換至 ${t(e.year)}，移除學年字眼可返回最新記錄。`);for(let t of e.terms)t.alias&&n.push(`「${t.alias}」按學銜「${t.title}」搜尋。`),t.practice===`group`&&n.push(`模擬練習，非院校安排。<button data-catalog-query="group-official">只看小組面試課程</button>`),t.interview===`group`&&n.push(`名錄列明設小組面試。<button data-catalog-query="group-practice">不限課程練小組討論</button>`);return[...new Set(n)].join(` `)}function ip(){let e=rn(H.search);return sp(e),`<div class="panel catalog-picker">
    <div class="catalog-header">
      <h2 id="catalog-heading" tabindex="-1">揀課程開始面試</h2>
      <button class="back small" data-action="reset-catalogue" ${nf()||H.search||H.byJob||H.browse?``:`disabled`}>重設篩選</button>
    </div>
    <div class="path-line search-header">
      <label for="catalog-search">搜尋課程</label>
      <button type="button" class="path-text" data-career-mode="${H.byJob?`close`:`open`}" aria-expanded="${H.byJob}">
        ${H.byJob?`移除職業條件`:`按職業搵課程`} <span aria-hidden="true">${H.byJob?`−`:`＋`}</span></button>
    </div>
    <div class="catalog-field catalog-search">
      <input type="search" id="catalog-search" data-catalog-search value="${b(H.search)}" placeholder="例如 PolyU護理、港大社工、JS3648" aria-describedby="catalog-query-note catalog-count" enterkeyhint="search">
    </div>
    <p role="status" class="hint" id="career-status"></p>
    ${H.byJob?W.jobSearch(H.job):``}
    <div class="catalog-hints" role="group" aria-label="搜尋例子" ${H.search.trim()||H.byJob?`hidden`:``}>
      <span>試吓</span>
      ${[`理大 護理`,`SSSDP ${on.at(-1)}`,`小組面試`].map(e=>`<button data-catalog-query="${b(e)}">${b(e)}</button>`).join(``)}
    </div>
    <div class="review-links">
      <button class="path-text" data-interview-calendar>面試日程及限期</button>
      <button class="path-text" data-catalog-query="收生異動">停收及更名</button>
    </div>
    <div id="catalog-controls">${tp()}</div>
    <div id="catalog-query-note" class="hint" role="status">${rp(e)}</div>
    </div>
    <div id="career-tray">${W?.comparisonTray(U)??``}</div>
    <div id="catalog-results">${uf(e)}</div>`}function ap(){return`<div class="course-directory" data-course-directory>
    ${ip()}
  </div>`}function op(e,t=!1){let n=sn(_,H,e);Object.assign(H,n,{year:e,autoYear:t,page:1})}function sp(e){if(H.year&&!H.autoYear)return!1;let t=e.years.length===1&&!e.unsupported?e.year:``;return t!==H.year&&(op(t,!!t),!0)}function cp(e){let t=A.querySelector(`[data-course-directory]`);t.innerHTML=ip();let n=e&&t.querySelector(`[data-catalog-filter="${e}"]`);lp(n?.getClientRects().length?n:t.querySelector(`#catalog-search`))}function lp(e){if(!e)return;e.focus({preventScroll:!0});let t=e.getBoundingClientRect();(t.top<4||t.bottom>innerHeight-4)&&e.scrollIntoView({block:`center`})}var up;document.addEventListener(`click`,e=>{if(![0,ru].includes(T.page)||j.open)return;let t=e.target.closest(`.course-tile button`);if(!t)return;let n=t.closest(`.course-tile`),r=n.querySelector(`[data-start-course]`);r&&(up={index:Number(r.dataset.startCourse),recent:!!n.closest(`.recent-courses`),button:[...n.querySelectorAll(`button`)].indexOf(t),scroll:window.scrollY})},!0);function dp(){if(!up)return;let{index:e,recent:t,button:n,scroll:r}=up;up=null;let i=t?`#recent-practices`:`#catalog-results`,a=A.querySelector(`${i} [data-start-course="${e}"]`)?.closest(`.course-tile`);a&&(window.scrollTo(0,r),lp(a.querySelectorAll(`button`)[n]))}function em(e,t){return t===`changes`?e.withoutYear:e.withoutYear.replace(/不收新生|已更名|已合併/g,``).trim().replace(/\s+/g,` `)}function tm(e){let t=rn(H.search);if(e===`收生異動`)Object.assign(H,V,{search:`收生異動`});else if(e.startsWith(`year:`)){let n=e.slice(5);if(!on.includes(n)&&n!==`unknown`&&n!==`changes`)return;op(n),H.search=em(t,n)}else e===`group-practice`||e===`group-official`?(H.search=nn(H.search,e===`group-practice`),e===`group-practice`&&(H.interview=``)):e===`keep-year`?H.search=em(t,H.year):e===`clear-filters`?Object.assign(H,V,{search:H.search,byJob:H.byJob,job:H.job}):H.search=e;Y=null,H.page=1,cp()}function nm(e,t){e===`year`?(t&&H.year!==`changes`||(H.search=em(rn(H.search),t)),op(t)):e?Object.assign(H,{[e]:t,page:1}):(Y=null,Object.assign(H,V)),cp(e)}function rm(){let e=rn(H.search);sp(e)&&(A.querySelector(`#catalog-controls`).innerHTML=tp()),A.querySelector(`.catalog-hints`).hidden!==(!!H.search.trim()||H.byJob)&&(Y=null),ep(),A.querySelector(`#catalog-query-note`).innerHTML=rp(e),A.querySelector(`[data-action="reset-catalogue"]`).disabled=!nf()&&!H.search&&!H.byJob&&!H.browse,A.querySelector(`#catalog-results`).innerHTML=uf(e)}function im(e,n){return`<label class="library-language">切換課程
    <select class="select" data-field="${n}" data-course-switcher>
      ${tf(_.filter(n=>t(n,H.year)||n.index===e),`institution`).map(([t,n])=>`<optgroup label="${b(t)}">
        ${n.map(t=>q(t.index,[t.title,t.code,t.fundingInfo.label,a(t)].filter(Boolean).join(` · `),e)).join(``)}
      </optgroup>`).join(``)}
    </select>
  </label>`}function am(e){return e?.length?`<section class="library-bank published-examples">
    <h3>院校公開甄選資料</h3>
    ${e.map(e=>`<div class="library-question">
      <p class="hint">${b(e.context)}</p>
      ${e.items.map(e=>`<p lang="${e.lang||`zh-HK`}">${b(e.text)}</p>`).join(``)}
      <a class="official-link" href="${b(e.url)}" target="_blank" rel="noopener noreferrer">${b(e.label)} ↗</a>
    </div>`).join(``)}
  </section>`:``}function om(e,t=`outline small`){return`<button class="${t}" data-admissions="${e}">查看 DSE 入讀要求</button>`}function sm(e){if(!e.review)return``;let{reviewed:t,scope:n,note:r}=e.review;return`<p class="note admission-review"><strong>${b(n)}</strong><br>${b(r)}<br>查閱日期 <time>${t}</time> · 名錄${b(a(e))}</p>`}function cm(e){let t=_[e];return`<div class="library-actions" role="group" aria-label="${b(t.title)} · ${b(a(t))}">
    <button type="button" class="cta small" data-start-course="${e}">開始這個課程</button>
    ${ti(e)}
  </div>`}function lm(e,t,n,r=0){let i=d(y[e]);return`<button class="outline small" data-practise-this="${e}" data-topic="${t}" data-set="${n}" data-round="${r}">
    直接練這題 · ${g(i,t)===`en`?`英文`:i===`cmn`?`普通話`:`廣東話`} →</button>`}function um(e){let t=_[e];t?.intake&&$(`收生異動`,`<article class="admission-card"><p class="hint">${ef(t)}</p>
    <h3>${b(t.title)}</h3>${re(t,_)}</article>`,!0)}function dm(t){let n=y[t],r=s[t];if(!n||!r)return;if(n.intake)return um(t);let{area:i,subject:o}=_[t],c=d(n),p=l(t,c),m=[p,l(t,c,1),l(t,c,2)],h=j.open;$(`院校資料及題庫`,`
    ${L.back()}
    ${im(t,`library-course`)}
    <article class="admission-card">
      <p class="admission-school">${ef(n)}</p>
      <h3>${b(n.title)}</h3>
      <p class="course-cohort">${b(a(n))} · ${b(e(_[t].schedule))}</p>
      ${cm(t)}
      ${L.tools(t)}
      <button class="outline small library-careers" data-careers="${t}">畢業出路及升學方向 →</button>
      ${re(_[t],_)}
      ${sf(n)}
      <p class="hint">${[i,o===i?``:o,r.duration,n.route].filter(Boolean).map(b).join(` · `)}</p>
      ${r.modules?.length?`<h4>官方課程單元</h4><ul class="list admission-notes">
        ${r.modules.map(([e,t])=>`<li>${b(e)} <span class="hint" lang="en">· ${b(t)}</span></li>`).join(``)}
      </ul>`:``}
      <h4>${b(r.focusLabel||`課程重點`)}</h4>
      <ul class="list admission-notes">${r.subjects.map(e=>`<li>${b(e)}</li>`).join(``)}</ul>
      ${sm(n)}
      <div class="admission-entry">${om(t)}</div>
      <ul class="admission-sources" aria-label="官方資料">
        ${n.sources.map(([e,t])=>`<li><a href="${b(t)}" target="_blank" rel="noopener noreferrer">${b(e)} ↗</a></li>`).join(``)}
      </ul>
    </article>
    ${am(r.publicExamples)}
    <section class="library-bank">
      <h3>模擬題庫</h3>
      <p class="hint">模擬練習語言為${u[c]}，實際面試語言以院校通知為準。標準面試每局自動抽題，追問會跟返本局嘅主問題同作答。</p>
      ${f.map(e=>{let n=as(e),r=p.map(({questions:t})=>t[e]||t[n].openFollow),a=g(c,e),o=a===`en`,s=o?`en`:`zh`;if(e===`evidence`||e===`collaboration`){let n=e===`evidence`;return`<details class="library-set">
            <summary>${E(e,t)} · 3 組${n?`材料`:`情境`}</summary>
            ${m.map((r,o)=>{let l=r[0].questions[e],u=!n&&!l.activity?se(i,a,o):null;return`<h4>情境 ${o+1}</h4>
              ${n?lg(l.material,a):l.activity?ug(l.activity,a):``}
              ${[...new Map(r.map(t=>[t.questions[e][s],t])).values()].slice(0,n?2:1).map(n=>eh(n.questions[e],c===`cmn`)+(u?``:lm(t,e,n.id,o))).join(``)}
              ${u?ug(u.activity,a)+eh(u,c===`cmn`)+lm(t,e,r[0].id,o):``}`}).join(``)}
          </details>`}let l=[...new Map(r.map(e=>[e[s]+(e.activity?.brief?.[+!!o]||``),e])).values()];return`<details class="library-set">
          <summary>${E(e,t)} · ${l.length} 條${n?`追問例子`:`題目`}</summary>
          ${l.map(i=>(i.activity?.kind===`group`?ug(i.activity,a):``)+eh(i,c===`cmn`)+(n?``:lm(t,e,p[r.indexOf(i)].id))).join(``)}
        </details>`}).join(``)}
    </section>`,!0),h&&j.querySelector(`[data-course-switcher]`).focus()}function eh(e,t){return`<div class="library-question">
    <p lang="${t?`cmn-Hant`:`zh-HK`}">${b(e.zh)}</p>
    ${t?``:`<p lang="en">${b(e.en)}</p>`}
  </div>`}function th(e){let t=y[e];if(t?.intake)return um(e);if(!t)return;let n=j.open;$(`真實課程 DSE 入讀要求`,`
    <p class="admission-context">資料適用於本地 HKDSE 申請人。個別資格及計分方法請參閱院校官方資料。</p>
    ${L.back()}
    ${im(e,`admission-course`)}
    <article class="admission-card" aria-label="${b(t.title)}">
      <header>
        <p class="admission-school">${ef(t)}</p>
        <h3>${b(t.title)}</h3>
        ${sf(t)}
        <p class="hint">${[a(t),t.route].filter(Boolean).map(b).join(` · `)}</p>
      </header>
      ${cm(e)}
      ${L.tools(e)}
      <button class="outline small library-careers" data-careers="${e}">畢業出路及升學方向 →</button>
      <button class="back small" data-library="${e}">院校資料及題庫</button>
      ${re(_[e],_)}
      <h4>HKDSE 最低科目要求</h4>
      ${t.requirements.length?`<dl class="admission-levels">
        ${t.requirements.map(([e,t])=>`<div><dt>${b(e)}</dt><dd>${b(t)}</dd></div>`).join(``)}
      </dl>`:`<p class="hint">最低科目要求待核實。名錄未收錄完整科目等級，請按下方官方來源核對指定選修及認可資格。</p>`}
      ${sm(t)}
      <ul class="list admission-notes">${t.notes.map(e=>`<li>${b(e)}</li>`).join(``)}</ul>
      ${t.history?`<aside class="admission-history">
        <h4>${t.history.year} 實際收生成績</h4>
        <p><strong class="admission-score">${t.history.score}</strong> <span>平均分</span></p>
        <p class="hint">${t.history.method}</p>
      </aside>`:``}
      <p class="hint admission-disclaimer">達到最低要求後，仍須經院校甄選。歷屆收生成績及計分方法以院校公布為準。</p>
      <ul class="admission-sources" aria-label="官方資料">
        ${t.sources.map(([e,t])=>`<li><a href="${b(t)}" target="_blank" rel="noopener noreferrer">${b(e)} ↗</a></li>`).join(``)}
      </ul>
    </article>`,!0),n&&j.querySelector(`[data-course-switcher]`).focus()}function nh(){let e=td();return e.length?`<section class="recent-practices" aria-labelledby="recent-heading">
    <div class="recent-header">
      <h2 id="recent-heading">最近練過</h2>
      <button class="back small" data-action="clear-recent-courses">清除最近課程</button>
    </div>
    <div class="courses recent-courses">${e.map(e=>{let t=cu.get(e),n=_[t];return`<div class="course-tile" style="--stripe:${p[t].color}">
        ${cf(n,ef(n))}
        <button class="back small recent-remove" data-action="remove-recent-course" data-recent-course-id="${b(e)}"
          aria-label="移除 ${b(n.title)} · ${ef(n)} · ${b(a(n))} 嘅紀錄">移除</button>
      </div>`}).join(``)}</div>
  </section>`:``}function rh(){let e=A.querySelector(`#recent-practices`);e&&(e.innerHTML=nh())}function X(e){let t=A.querySelector(`#recent-status`);if(!t)return;let n=A.querySelector(`#recent-undo`);return t.textContent=e,n.hidden=!du,du?n:t}function ih(){clearTimeout(ed),ed=void 0,du=null}function ah(){let e=document.activeElement?.id===`recent-undo`;ih(),X(``),e&&A.focus({preventScroll:!0})}function oh(){return lc?`學校共用入口已啟用。重新整理後仍不會讀取或寫入最近課程和抽題紀錄。`:I?`本分頁暫停讀寫最近課程及抽題紀錄。重載後模式會重設。`:`預設只記住最近課程及抽題編號。可在「我的清單」另選儲存升學進度。`}function sh(){cl(),cp(),ih(),G.clear(),K=[];let e=L.clear();try{oo(localStorage)}catch{e=!1}rh(),X(e?`已清除本機所有面試見課程及抽題紀錄。升學規劃已重設。`:`已清除分頁紀錄，但未能確認本機儲存。請檢查瀏覽器網站資料。`)?.focus()}function ch(){let{slot:e,schoolDocument:t}=ts(),{englishTitle:n,code:r}=ns();return`<article class="interview-email" lang="en-HK">
    <header class="email-header">
      <p class="email-simulation">Simulated email</p>
      <h2>Invitation to an Admissions Interview${r?` · `+b(r):``}</h2>
      <dl class="email-details email-metadata">
        <dt>From</dt><dd>Admissions Office <span class="email-address">&lt;admissions@campus.example&gt;</span></dd>
        <dt>To</dt><dd>Applicant</dd>
        <dt>Sent</dt><dd><time datetime="07-08">8 July</time></dd>
      </dl>
    </header>
    <p>Dear Applicant,</p>
    <p>Thank you for your application. We are pleased to invite you to an interview for the programme below.</p>
    <h3>Interview arrangements</h3>
    <dl class="email-details">
      <dt>Programme</dt><dd>${b(n)}</dd>
      <dt>Date</dt><dd><time datetime="07-15">15 July</time></dd>
      <dt>Check-in time</dt><dd><time datetime="${e.checkIn}">${e.checkIn}</time> (Hong Kong time)</dd>
      <dt>Interview time</dt><dd><time datetime="${e.start}">${e.start}</time> (Hong Kong time)</dd>
      <dt>Venue</dt><dd>Reception desk outside Room ${e.room}, Block ${e.block}, Teaching Building</dd>
      <dt>Interview language</dt><dd>${{mixed:`Cantonese and English`,yue:`Cantonese`,en:`English`,cmn:`Putonghua`}[T.lang]}</dd>
    </dl>
    <p>Please report to the reception desk by the check-in time above and wait for your number to be called.</p>
    <h3>Documents to bring</h3>
    <ul class="list">
      <li>A copy of this invitation, either printed or on your phone</li>
      <li>Your student ID card</li>
      <li>Your ${t}</li>
    </ul>
    <p>If you are unable to attend at the scheduled time, please inform the Admissions Office as soon as possible.</p>
    <p>Kind regards,<br>Admissions Office</p>
  </article>`}function lh({block:e,room:t}){return`${e} 座 ${t} 室`}function uh(e){let t=al.get(e)??17;return al.set(e,t+il+1),{block:e,number:t,issuedAt:performance.now()}}function dh({block:e,number:t,issuedAt:n}){let r=Math.max(0,performance.now()-n),i=Math.max(0,il-Math.floor(r/rl));return{current:e+String(t-i).padStart(3,`0`),ticket:e+String(t).padStart(3,`0`),remaining:i,delay:rl-r%rl}}function eg({current:e,ticket:t,remaining:n},r){return n?`現正叫號 ${e}。你嘅候考號碼係 ${t}，前面仲有 ${n} 位。`:`${t}，輪到你喇。請到 ${lh(r)} 面試。`}function tg(e,t){let n={en:`Good to meet you. Please come in and take a seat. I’m Ms Lee, and this is my colleague Mr Chan.`,cmn:`你好，請進來坐。我姓李，旁邊是陳老師。我們先請你介紹自己。`,yue:`你好，請入嚟坐。我姓李，旁邊係陳老師。我哋會先請你介紹自己。`},r={en:`en`,cmn:`cmn-Hant`,yue:`zh-HK`};return`<p class="hint">面試場次 <time datetime="${e.start}">${e.start}</time> · ${lh(e)}</p>
    <dl class="waiting-board" data-ready="${!t.remaining}">
      <div class="waiting-current"><dt>現正叫號</dt><dd data-current-call>${t.current}</dd></div>
      <div class="waiting-ticket"><dt>你嘅候考號碼</dt><dd>${t.ticket}</dd></div>
    </dl>
    <p class="waiting-status" role="status" aria-atomic="true" data-call-status>${eg(t,e)}</p>
    <p class="note" data-door-greeting lang="${r[T.lang]||r.yue}" ${t.remaining?`hidden`:``}>${n[T.lang]||n.yue}</p>
    <button class="cta waiting-entry" data-action="enter" ${t.remaining?`disabled`:``}>入場 →</button>`}function ng(){if(T.page!==4||!T.queue)return;let e=dh(T.queue),t=A.querySelector(`[data-current-call]`);t.textContent!==e.current&&(t.textContent=e.current,A.querySelector(`[data-call-status]`).textContent=eg(e,ts().slot)),e.remaining?nl=setTimeout(ng,e.delay):(A.querySelector(`.screen-head h1`).textContent=`輪到你入場`,A.querySelector(`.waiting-board`).dataset.ready=`true`,A.querySelector(`[data-door-greeting]`).hidden=!1,A.querySelector(`[data-action="enter"]`).disabled=!1,ac.setReady(!0))}function rg(){return M.mode===`choice`?M.choice!==null:M.mode===`type`?!!M.typed.trim():M.mic===`review`&&!!M.clip}function ig(e){let t=URL.createObjectURL(e);return tl.push(t),`<audio controls preload="none" src="${t}" aria-label="回聽語音回答"></audio>`}function ag(){for(let e of document.querySelectorAll(`audio`))e.pause()}function og(){for(let e of document.querySelectorAll(`audio`))e.pause(),e.removeAttribute(`src`),e.load();for(let e of tl)URL.revokeObjectURL(e);tl.length=0}function sg(){let e=`<p class="mic-error" role="status">${b(M.micError)}</p>`;return M.mic===`review`?`<div class="mic-panel"><p><strong>回聽你的回答</strong> · 咪已關閉</p>
      ${ig(M.clip)}${ro(M.voice)}
      <p class="hint">確認後可在本局報告再聽一次。</p>${e}
      <button class="outline small" data-action="record">重新錄音</button>
      ${T.style===`timed`?`<p class="hint">重新錄音會由 ${ae(T)} 秒重新計時。只按「繼續計時」唔會開咪。</p>`:``}</div>`:M.mic===`recording`?`<div class="mic-panel"><p role="status"><strong>正在錄音</strong> · ${T.style===`timed`?`倒數完結時自動停錄`:`最長 90 秒，自選計時只作提醒`}</p>
      <div class="voice-input" hidden>
    <label for="voice-meter">即時音量</label>
    <meter id="voice-meter" min="0" max="1" value="0"></meter>
  </div><button class="outline" data-action="stop-record">停止錄音</button></div>`:M.mic===`requesting`||M.mic===`stopping`?`<div class="mic-panel"><p role="status">${M.mic===`requesting`?`請在瀏覽器提示中允許咪高峰。等候期間不計時。`:`咪已關閉，正在準備錄音回放…`}</p>
      ${M.mic===`requesting`?`<button class="outline small" data-action="cancel-record-request">取消等候</button>`:``}</div>`:`<div class="mic-panel"><p>錄音只留在本局分頁，開新一局或關閉分頁即清除。聲音強弱及停頓只在裝置內估算，不會轉寫或評分。請勿說出姓名、電話或證件號碼。</p>${e}
    <button class="outline" data-action="record">開始錄音</button></div>`}function cg(e){if(!e||e.mode===`skip`)return``;if(e.closingReply)return e.closingReply;if(e.language===`cmn-Hant`)return`謝謝你的回應。我們還有最後一問。`;let t=e.language===`en`;return e?.choice===0?t?`You can find the learning activities and study arrangements on the programme website.`:`院校課程頁有列出學習活動同修讀安排。`:e?.choice===1?t?`You could review the introductory materials and note down questions to discuss with your tutor.`:`可以先睇入門課程資料，有疑問可以記低同導師傾。`:t?`Thank you. We have one last question.`:`多謝你。我哋仲有最後一問。`}function lg(e,t){let n=t===`en`,r=n?`en`:`zh`,i=n?`Interview handout · simulated`:`即場閱讀 · 模擬材料`,a=n?`Record`:`資料`;return`<figure class="reading-material" lang="${t}">
    <figcaption><span>${i}</span><strong>${b(e.title[+!!n])}</strong></figcaption>
    <p>${b(e.context[+!!n])}</p>
    <dl class="reading-records">${e.records.map(e=>`<div><dt>${a} ${e.id}</dt><dd>${b(e[r])}</dd></div>`).join(``)}</dl>
  </figure>`}function ug(e,t,n=!1,r){let i=t===`en`,a=+!!i;if(e.kind===`group`)return`<section class="panel interview-activity" lang="${t}">
      <h2>${i?`Simulated group discussion`:`模擬小組討論`}</h2>
      <p>${b(e.brief[a])}</p>
      <ol class="candidate-turns">${e.turns.map((e,t)=>`<li>
        <div class="candidate-label">
          <strong>${i?`Candidate`:`考生`} ${t===0?`A`:`B`}</strong>
          ${n?`<button class="outline small" data-read-candidate="${t}">${i?`Read Candidate`:`朗讀考生`} ${t===0?`A`:`B`}</button>`:``}
        </div>
        <p>${b(e[a])}</p>
      </li>`).join(``)}</ol>
    </section>`;let o=e.kind===`portfolio`,s=r?r.timeLimit:T.page===5&&T.style===`timed`?ae(T):null,c=o?[`可以用課堂習作、個人創作或小組作品。小組作品請講清楚自己負責嘅部分。`,`You can use a class project, personal work or a group piece. For group work, explain your own contribution.`]:s?[`請在 ${s} 秒內直接示範你會點向新手解說。`,`Demonstrate how to explain this to a beginner in ${s} seconds.`]:[`用約一分鐘，直接示範你會點向新手解說。`,`Take about a minute and demonstrate how you would explain it to a beginner.`];return`<section class="panel interview-activity" lang="${t}">
    <h2>${o?i?`Portfolio walkthrough`:`作品講解`:i?`Short demonstration`:`短示範`}</h2>
    <p>${c[a]}</p>
  </section>`}function dg(){let e=O(),t;return t=M.mode===`choice`?`<p class="hint">揀一個答題方向。完整參考答法會喺報告顯示。</p><div class="answers">${k(e).choices.map((t,n)=>`<button class="choice" data-answer="${n}" aria-pressed="${M.choice===n}">
        <span class="letter" aria-hidden="true">${`ABC`[n]}</span><span>${b(ds(e,n))}</span>
      </button>`).join(``)}</div>`:M.mode===`type`?`<label class="group-label" for="typed">你的回答</label><textarea id="typed" maxlength="1000" data-field="typed" autocomplete="off" placeholder="寫下你的回答，可以先記幾個重點。">${b(M.typed)}</textarea>`:sg(),`<div class="row-buttons" role="group" aria-label="回答方式">${Object.entries(rc).filter(([t])=>t!==`choice`||!is(e)).map(([e,t])=>`<button class="segment" data-mode="${e}" aria-pressed="${M.mode===e}">${t}</button>`).join(``)}</div>
  ${o1(M)?`<p class="hint draft-warning" role="status">已暫存另一種回答。可以切換返去繼續，提交前會再確認。</p>`:``}
  ${t}
  ${e===`evidence`?function(e){return`<fieldset class="material-citations">
    <legend>標記引用資料（可選）</legend>
    <div class="row-buttons">
      ${e.records.map(e=>`<button type="button" class="segment" data-material-citation="${e.id}" aria-pressed="${M.materialCitation===e.id}">資料 ${e.id}</button>`).join(``)}
    </div>
    <p class="hint">打字可以直接引用材料。如果提及兩項資料，會以你手動標記嘅一項為準。錄音時亦可以手動標記。</p>
  </fieldset>`}(k(e).material):``}
  <div class="actions">
    <button class="back" data-action="skip">${e===`motive`?`略過 · 標為未練習`:`跳過這題`}</button>
    ${M.mode===`choice`?``:`<button class="cta" data-action="submit" ${rg()?``:`disabled`}>確認回答 →</button>`}
  </div>`}function e_(e){return[`motive`,`scenario`,`evidence`].includes(as(e)||e)?`chan`:`lee`}function t_(e){return e_(e)===`chan`?`陳老師 · 課程導師`:`李老師 · 面試主持`}function n_(e){let t=rs(),n=t.modules?.length?t.modules.map(t=>t[+!!e]):e?t.subjectsEn:t.subjects;return`<div class="motivation-time"><span>建議約一分鐘</span>
    <button class="timer" data-action="timer">開始 60 秒計時</button></div>
    <details><summary>展開答題提示</summary>
      <ul class="list" lang="${e?`en`:`zh-HK`}">${(e?[`What happened in one real experience?`,`What did you actually do or notice?`,`How does that detail connect to something you want to learn?`]:[`邊一件真實經歷？發生咗咩事？`,`你自己做過或者留意到咩？`,`嗰個細節點樣連到你想學嘅一項能力？`]).map(e=>`<li>${e}</li>`).join(``)}</ul>
      <p>${e?`Try a group project, a class activity, a hobby or something from daily life.`:`可以由小組習作、班會、興趣或日常生活搵例子。`} </p>
      <p class="subject-hint">${e?`Course links`:`課程重點`} · ${n.map(b).join(e?` / `:`、`)}</p>
    </details>
    `}function r_(e){return e.clip?ig(e.clip)+ro(e.voice):e.text?`<p class="answer-quote" lang="${e.language}">${b(e.text)}</p>`:`<p class="hint">這題沒有提交回答。</p>`}function i_(e){return`<p class="review-prompt" lang="${e.language}">${b(e.prompt)}</p>`}function a_(e,t){let n=e.some(e=>e.clip),r=t?null:T.answers.get(`closing`),i=k(`collaboration`).activity;return`<details class="panel report-review">
    <summary>${n?`逐題回顧及錄音`:`逐題回顧`}</summary>
    ${e.map(e=>`<details class="review">
      <summary>${E(e.key)} · ${rc[e.mode]||(e.mode===`pending`?`未練習`:`已略過`)}</summary>
      <div class="review-inner">
        ${i_(e)}
        ${e.key===`evidence`?`<details><summary>重看即場材料</summary>
          ${lg(k(e.key).material,e.language)}</details>`:``}
        ${e.key===`collaboration`&&i?`<details><summary>重看小組討論</summary>
          ${ug(i,e.language)}</details>`:``}
        ${e.citedMaterial?`<p class="hint">引用資料 ${e.citedMaterial.id}${e.citedMaterial.detail?` · `+b(e.citedMaterial.detail):``}</p>`:``}
        ${e.clip||e.text?r_(e):``}
        ${e.key===`closing`&&r&&cg(r)?`<p class="note" lang="${r.language}">${b(cg(r))}</p>`:``}
        ${e.mode===`choice`?``:`<p>${b(e.skill)}</p>`}
        <p class="hint">${b(e.next)}</p>
        ${e.example?`<details><summary>${e.guideOnly?`答題思路`:`參考答法`}</summary><p lang="${e.language}">${b(e.example)}</p></details>`:``}
        ${t||T.short||as(e.key)?``:s_(e.key)}
      </div>
    </details>`).join(``)}
  </details>`}function o_(e,t,n,r){return`<div class="report-cards">
    <section class="panel"><h2>${b(r)}</h2><p>${b(t)}</p></section>
    <section class="panel"><h2>下一步練習</h2><p>${b(n)}</p></section>
  </div>
  <section class="report-card reference-answer">
    <div class="reference-heading"><h2>${e.guideOnly?`答題思路`:`參考答法`}</h2><p class="hint">${E(e.key)}</p></div>
    <blockquote lang="${e.language}">${b(e.example)}</blockquote>
    <details><summary>重看題目</summary>${i_(e)}</details>
  </section>`}function s_(e){if(T.short)return`<div class="retry-buttons"><button class="cta" data-retry-topic="${T.short.topic}">重答主題</button></div>`;let t=rr(e);return`<div class="retry-buttons">
    <button type="button" class="cta" data-retry-topic="${t}">重答這題</button>
    ${ar(t)?`<button type="button" class="outline" data-retry-topic="${t}" data-change-context="true">換情境再試</button>`:``}
  </div>`}function c_(){let e=()=>l_(!1);if(!T.index&&!co(M)&&!N.busy&&![...P.values()].some(co)&&!T.retry.keys.some(e=>T.answers.has(e)))return e();ol=e,$(`取消今次練習？`,`<p>只會捨棄今次重答。原有報告和上次完成的對照會保留。</p>
    <div class="actions"><button class="quiet" data-action="close">繼續練習</button>
    <button class="cta" data-action="confirm-exit">取消並返回報告</button></div>`)}function l_(e){N.cancel();let t=sr(T,e);t&&(R.delete(t.topic),R.set(t.topic,t)),dc=t?.topic,P.clear(),M=void 0,Z(6);let n=t?document.getElementById(`compare-`+t.topic):A.querySelector(T.short?`.short-retry button`:`#retry-select`);n?.focus({preventScroll:!0}),n?.scrollIntoView({block:`start`})}function u_(e,t,n){let r=t[0]?.language;return`<section class="attempt"><h3>${e}</h3>
    ${n?.material?`<details><summary>查看材料 · ${b(n.material.title[0])}</summary>${lg(n.material,r)}</details>`:``}
    ${n?.activity?.kind===`group`?`<details><summary>重看小組發言</summary>${ug(n.activity,r)}</details>`:``}
    ${t.map((e,t)=>`<div class="attempt-entry"><p class="attempt-tag">${t?`追問`:`主題`} · ${rc[e.mode]||`已略過`}</p>
      ${i_(e)}
      ${e.citedMaterial?`<p class="hint">資料 ${e.citedMaterial.id} ${b(e.citedMaterial.detail||``)}</p>`:``}
      ${r_(e)}
      <p class="hint">${b(e.next)}</p>
      <details><summary>${e.guideOnly?`答題思路`:`參考答法`}</summary>
        <p lang="${e.language}">${b(e.example)}</p></details></div>`).join(``)}
  </section>`}function d_(){return R.size?`<section class="comparisons"><h2>前後對照</h2>
    <p class="hint">練習後的自評及筆記只留在本局，不會更改原報告。</p>
    ${[...R.values()].reverse().map(e=>{let t=e.topic,n=[T.answers.get(t),T.answers.get(h(t))].filter(Boolean),r=e.entries[0]?.followUp?.probe,i=r===`exploreInterest`?[`我有提出想了解的問題`,`我有說明如何探索`]:r===`firstTry`?[`我有講想嘗試的第一步`,`我有解釋原因`]:cr(t);return`<details class="comparison" ${t===dc?`open`:``}>
        <summary id="compare-${t}">${E(t)} · ${e.changed?`新情境`:`原題重答`}</summary>
        <div class="attempts">${u_(`第一次`,n,k(t))}
        ${u_(e.changed?`換情境後`:`最近重答`,e.entries,e.context)}</div>
        <fieldset class="reflection"><legend>回顧今次練習</legend>
          ${i.map((n,r)=>`<label><input type="checkbox" data-compare-key="${t}" data-compare-point="${r}" ${e.checks[r]?`checked`:``}>${n}</label>`).join(``)}
          <label class="note-label" for="note-${t}">下次想改善的一點</label>
          <textarea id="note-${t}" data-compare-key="${t}" maxlength="240" placeholder="例如，下次我會先講一個數字，再解釋原因。">${b(e.note)}</textarea>
        </fieldset>${s_(t)}
      </details>`}).join(``)}</section>`:``}function e1(e,t){if(t)return``;let n=e.followUp?.probe===`exploreInterest`;return[`skip`,`pending`].includes(e.mode)?`<p class="note">報讀動機 · 未練習</p>`:`<section class="panel self-review" aria-label="報讀動機自評">
    <div><h2>報讀動機自評</h2><p class="hint">自選 · 以報讀動機主答為準</p></div>
    <div class="self-checks">
      <label><input type="checkbox" data-self="0" ${T.selfReview[0]?`checked`:``}> ${n?`我講出一個想了解嘅問題。`:`我有講真實親身例子，同一個具體細節。`}</label>
      <label><input type="checkbox" data-self="1" ${T.selfReview[1]?`checked`:``}> ${n?`我講咗想點探索呢個問題。`:`我有解釋嗰個細節點樣連到想學嘅課程內容或能力。`}</label>
    </div>
    <p class="hint" id="motivation-feedback" aria-live="polite">${b(ce(T.selfReview,e))}</p>
    <details><summary>${e.clip?`回聽錄音`:`重讀答案`}</summary>${r_(e)}</details>
  </section>`}function t1(){let e=tc(!1),{topic:t}=T.short,{target:n,good:r,next:i,heading:a}=le(e,E),o=ec(),s=o>0||R.has(t),c=cc?.short===T.short;return`<header class="report-intro">
    <div><h1>${c?`同題練習`:`短練`}回顧</h1><p class="sub">${b(ns().title)}</p></div>
    <span class="tag">已回答 ${o} / ${e.length}</span></header>
    ${w(`exit`,{className:`campus-strip campus-report`})}
    ${T.short.career?`<p class="path-practice"><strong>職業方向 · ${b(T.short.career.title)}</strong><br>回聽或重讀時，看看自己有否把一項工作、一個例子及一項想學的能力連起來。</p>`:``}
    <p class="hint" id="drill-progress">${s?`已練主題`:`尚未作答`} · ${it[t]}　${R.has(t)?`已完成重答。`:`可重答主題，再比較兩次回答。`} 只列出今次短練的題目。</p>
    <section class="panel short-retry"><h2>用自己的話再答一次</h2>
      <p>保留首答與追問，重答只練主題。再練會更新最近一次對照。</p>
      ${s_(t)}</section>
    ${d_()}
    <p class="hint">以下回饋按首輪回答整理。參考答法為虛構例子，錄音只供自行回聽。</p>
    ${o_(n,r,i,a)}
    ${a_(e,!1)}
    ${t===`motive`?e1(e[0],!1):``}
    ${si(F)}
    <div class="actions"><button class="back" data-step="0">清除本局，返回選課</button>
    ${c?`<button class="cta" data-step="9">下一位同學 →</button>`:`<button class="cta" data-quick="${T.course}">揀另一項短練</button>`}</div>`}var n1={9:function(){var e;let t=cc?(e=cc,`<section class="lesson-welcome">
    <p class="eyebrow">學校共用模式 · 面試見</p>
    <h1>同題練習</h1>
    <p class="sub">${ri(_[e.course])}</p>
    <div class="panel"><h2>${ii(e)}</h2>
      <p>先答主題，再回應追問。回顧時可重答主題，並邀請同伴寫下兩點觀察。</p>
      <p class="note">這是模擬練習。毋須輸入姓名，答案、錄音及觀察只留在本局，不會交給老師。完成後請清除本局再交機。</p>
      <div class="actions"><button class="back" data-step="0">返回選課</button>
        <button class="cta" data-action="join-lesson">開始練習 →</button></div>
    </div></section>`):`<section class="lesson-welcome"><h1>同題連結已失效</h1><p role="alert">題本版本、學年或材料不符。請向老師索取新連結，或返回共用名錄重新選題。</p><button class="cta" data-step="0">重新選題</button></section>`;return w(`campus`,{className:`campus-strip`})+t},0:function(){return`<section class="hero">
  <div class="hero-copy"><p class="eyebrow">為香港中四至中六學生而設</p>
  <h1>升學面試模擬器</h1>
  <p class="sub">由選科到面試，按興趣搵課程、睇出路、練對答。</p>
  </div>${w(`campus`,{className:`campus-hero`})}</section>
  ${L.entry()}
  <div class="privacy-controls">
    <label><input type="checkbox" id="shared-device" ${I?`checked`:``} ${lc?`disabled`:``}> 共用電腦模式</label>
    ${lc?``:`<button class="back small" data-action="clear-device">清除此裝置的練習及升學紀錄</button>`}
  </div>
  <p class="hint" id="privacy-hint">${oh()}</p>
  ${lc?``:`<a class="school-entry" href="?shared=1">學校共用入口 ↗</a>`}
  <section class="course-section" aria-label="揀課程開始">
    ${ap()}
    <div class="catalog-extras">
      <button class="back small" data-action="catalog-scope">名錄覆蓋及來源</button>
    </div>
  </section>
  <div id="recent-practices">${nh()}</div>
  <div class="recent-feedback">
    <p id="recent-status" class="hint" role="status" tabindex="-1"></p>
    <button id="recent-undo" class="quiet small" data-action="undo-recent-change" hidden>撤銷</button>
  </div>`},2:function(){return`${ud(`面試通知`,`你收到一封電郵`)}
  ${w(`study`,{className:`campus-strip`})}
  <div class="panel">
    <p class="simulation-info">${b(a(ns()))} · ${b(e(_[T.course].schedule))}<br>以下為模擬邀請。日期、地點和語言供練習，實際安排以院校通知為準。</p>
    ${_[T.course].schedule.kind===`conflict`?re(_[T.course],_):``}
    ${de(T.style)}
    ${ch()}<p class="note prep-note">報到時可以直接出示模擬文件。</p></div>
  <div class="actions">${dd(0,`← 返回`,`back`)}${dd(4,`前往報到 →`)}</div>`},4:function(){let e=ts().slot,t=T.venue===lh(e),n=T.queue&&dh(T.queue),r=`你到達接待處`,i=`你好，你嚟邊一間房面試？可以睇返通知。`,a=v.map(lh).map(e=>`<button class="choice" data-venue="${e}" aria-pressed="${T.venue===e}">${e}</button>`).join(``);return T.venue&&!t&&(i=`呢間房係另一個面試。麻煩再睇一睇通知上嘅樓座同房號。`),t&&(i=`係呢度。麻煩出示面試通知同通知要求嘅文件。`,a=`<button class="cta" data-action="show-documents">出示文件 →</button>`),n&&(r=n.remaining?`在面試室外等候`:`輪到你入場`,i=``,a=tg(e,n)),`${ud(`校園報到`,r)}
  ${w(n?`waiting`:`reception`,{className:`campus-check-in`})}
  <section class="panel reception-panel">
    <p class="eyebrow">${n?`等候區`:`接待職員`}</p>
    ${i?`<h2 class="check-in-line" aria-live="polite">${i}</h2>`:``}
    <div class="directions">${a}</div>
    <button class="outline small prep-note" data-action="notice">重看面試通知</button>
  </section>
  <div class="actions">${dd(2,`← 返回面試通知`,`back`)}</div>`},5:function(){let e=O(),t=k(e),n=os(e),r=ss(e),i=E(e),a=cs(e),o=T.answers.get(`closing`),s=e===`final-remarks`?cg(o):``,c=T.index,l=D().length;return`<div class="scene-header">
    <p>${T.short?cc&&T.short===cc.short?`教師同題 · `:`短練 · `:``}${T.retry?T.retry.changed?`換情境 · `:`原題重答 · `:``}${c+1} / ${l} · ${i}</p>
    ${c>0?`<button class="back small previous-question" data-action="previous">← 上一題</button>`:``}
  </div>${function(){let e=D().length,t=T.index;return`<div class="progress" aria-hidden="true">${Array.from({length:e},(e,n)=>`<span class="${n<=t?`on`:``}"></span>`).join(``)}</div>`}()}
  ${T.retry?`<div class="retry-back"><span>不影響原報告</span><button class="back small" data-action="cancel-retry">取消練習，返回報告</button></div>`:``}
  ${T.style&&T.style!==`standard`?`<div class="active-style"><span>${at[T.style][0]}</span>
    ${T.style===`timed`?`<span id="timer-mic-state" role="status"></span><button class="timer" data-action="timer">開始 ${ae(T)} 秒計時</button>`:``}
    </div>`:``}
  ${w(`interview`,{className:`campus-interview`,note:`${b(ns().title)} · 模擬練習`})}
  ${!T.short&&!T.retry&&e===`collaboration`&&(!t.activity||t.activity.optional)?`<button class="outline small group-toggle" data-action="group-toggle">${T.groupTask?`返回原協作題`:`改練模擬小組討論`}</button>`:``}
  ${t.activity?.kind===`group`?ug(t.activity,r,!0):``}
  ${T.short?.career&&e===`motive`?`<aside class="path-practice"><strong>${b(T.short.career.title)} · 探索示例</strong><p>${b(T.short.career.task)}</p>${T.short.career.gated?`<small>這個職業另需核對專業資格或訓練要求。</small>`:``}</aside>`:``}
  <div class="prompt">
    <div class="prompt-label">
      <p class="speaker">${t_(e)} <span aria-hidden="true"> · </span> ${n?`ENGLISH`:T.lang===`cmn`?`普通話`:`廣東話`}</p>
      <button type="button" class="prompt-read" data-action="speak">朗讀題目</button>
    </div>
    ${T.style===`challenge`&&nt(T.style,e,r)?`<p class="challenge-badge">臨場變化 · 留意新增條件</p>`:``}
    ${T.lang===`mixed`&&e===`scenario`?`<p class="handover" lang="en">Let’s switch to English for the next part.</p>`:``}
    ${s?`<p class="handover" lang="${o.language}">${b(s)}</p>`:``}
    <h1 lang="${r}">${b(ls(e))}</h1>
    ${as(e)&&a?.mode===`choice`?`<details><summary>重看上一題揀嘅思路</summary><p lang="${a.language}">${b(a.text)}</p></details>`:``}
    ${t.personalized&&a?.text?`<details><summary>重看上一題答案</summary><p lang="${a.language}">${b(a.text)}</p></details>`:``}
    ${e===`motive`&&![`quiet`,`timed`].includes(T.style)?n_(n):``}
    ${n?`<details><summary>查看中文題意</summary><p>${b([ue(t.meaning,e,T),nt(T.style,e,`zh-HK`)].filter(Boolean).join(` `))}</p></details>`:``}
    <details class="question-tools"><summary>答題工具</summary>
      <div class="tools"><button data-action="think">請老師稍等</button>
      <button data-action="clarify">請老師澄清題意</button>
      <button data-action="reference">看資料卡</button>
      ${T.style===`timed`||e===`motive`&&T.style!==`quiet`?``:`<button class="timer" data-action="timer">開始 60 秒計時</button>`}
      </div>
    </details>
    <p class="hint scene-status" id="speech-status" aria-live="polite">${M.status}</p>
  </div>
  ${t.activity&&t.activity.kind!==`group`?ug(t.activity,r):``}
  ${t.material?lg(t.material,r):``}
  <section class="panel response" aria-label="回答問題" id="response-panel">${dg()}</section>`},6:function(){if(T.short)return t1();let e=T.answers.size===0,t=tc(e),n=t.find(e=>e.key===`motive`),{target:r,good:i,next:a,heading:o}=le(t,E),s=e?D().length:ec(),c=t.filter(e=>e.mode===`skip`).map(e=>E(e.key));return`<header class="report-intro">
    <div><h1>面試報告</h1><p class="sub">${b(ns().title)} · ${at[T.style||`standard`][0]}</p></div>
    <span class="tag">${e?`示例報告`:`已回答 ${s} / ${D().length}`}</span>
  </header>
  ${w(`exit`,{className:`campus-strip campus-report`})}
  ${e?``:`<p class="hint" id="skipped-topics">略過 ${c.length} 題${c.length?` · `+b(c.join(`、`)):``}${T.answers.get(`motive`)?.mode===`skip`?`。相關動機追問未抽出，不計入題數。`:``}</p>`}
  <p class="hint">全局回顧按作答方式、略過題目同材料標記整理。錄音可供回聽，音量及停頓只喺本機估算，唔會轉寫或評分。參考答法係虛構例子，請用自己嘅經歷練習。</p>
  <div id="report-feedback">${o_(r,e?`示例報告可預覽點樣檢查答題重點。`:i,a,o)}</div>
  ${e?``:function(e){let t=rr(e.key);return`<section class="panel retry-picker" id="retry-picker">
    <h2>即時再練</h2>
    <p class="hint">保留原局及每題最近一次練習，不用重新報到。主題與追問會一起練。</p>
    <label for="retry-select">選擇題目</label>
    <select class="select" id="retry-select">
    ${D().filter(e=>!as(e)).map(e=>q(e,E(e),t)).join(``)}
    </select>
    <div id="retry-buttons">${s_(t)}</div>
  </section>`}(r)}
  ${e?``:d_()}
  ${e?``:ra(t,E,uc,ig)}
  ${n?e1(n,e):``}
  <div class="report-actions" id="report-actions"><button class="quiet" data-action="switch-course">換課程</button>
    <button class="cta" data-start-course="${T.course}">再練一局</button></div>
  ${a_(t,e)}`},7:function(){return`<section aria-label="換課程">
    ${dd(6,`← 返回面試報告`,`back`)}
    ${w(`campus`,{className:`campus-strip`})}
    ${cd()?`<p class="hint">開始新一局後，今局嘅答案、錄音同自評會清除。</p>`:``}
    ${ap()}
  </section>`},[iu]:function(){let e=ss(`final-remarks`);return`${ud(`離場`,`面試已完成`)}
  ${w(`exit`,{className:`campus-strip`})}
  <section class="panel">
    <h2>老師交代下一步</h2>
    <p class="hint">模擬結果通知</p>
    <p lang="${e}">${b(ne(e))}</p>
  </section>
  <div class="actions end">${dd(6,`查看練習報告 →`)}</div>`}};function r1(){og(),document.body.dataset.page=T.page,document.body.toggleAttribute(`data-lesson`,!!T.short||T.page===9),A.innerHTML=n1[T.page](),ac.show(A,{speaker:T.page===5?e_(O()):void 0,ready:T.page===4&&T.queue!==null&&!dh(T.queue).remaining})}function i1(e,t,n){n&&ac.show(A,{name:n});let r=document.querySelector(`[data-skip-transition]`),i=()=>{oc=void 0,delete A.dataset.sceneMotion,r&&(r.hidden=!0),t()};if(!ac.play(e,i))return i();oc=e,A.dataset.sceneMotion=e,r&&e!==`nod`&&(r.hidden=!1,window.innerWidth<900&&window.scrollTo(0,0),r.focus({preventScroll:!0}))}function Z(e){let t=T.page;clearTimeout(nl),ac.cancel(),N.cancel(),Q(!0),`speechSynthesis`in window&&window.speechSynthesis.cancel(),ih();let n=e===5&&T.page!==5;T.page=e,I&&(e===0||e===9)&&L.reset(),I&&(e===0||e===9)&&t>=5&&(up=null,cl(),Object.assign(H,V),Y=null),e===5&&(T.draw||id(),T.index=Math.min(T.index,D().length-1),M=P.get(O())??us()),r1(),e===4&&T.queue&&ng(),n&&!T.retry&&(nd(T.course),s0()),e===5&&T.style===`timed`&&n0(),j.open&&j.close(),j.replaceChildren(),A.focus({preventScroll:!0}),window.scrollTo(0,0),e===0&&(t===2||t>=5)&&dp()}function a1(e){og(),document.querySelector(`#response-panel`).innerHTML=dg(),t0(),e&&document.querySelector(e)?.focus({preventScroll:!0})}function o1(e){return!!(e.mode!==`type`&&e.typed?.trim()||e.mode!==`mic`&&e.clip)}function s1(e=!1){if(N.busy)return u1(e?()=>s1(!0):void 0);if(!e&&!rg())return;let t=O(),n=nc(t,e,M);if(n.needsCitationChoice)return $(`你想引用哪項資料？`,`<p>未能確定你引用哪一項。選擇後會按你的標記提交。亦可以返回修改。</p>
      <div class="actions"><button class="outline" data-cite="A">資料 A</button>
      <button class="outline" data-cite="B">資料 B</button>
      <button class="quiet" data-cite="none">暫未引用</button>
      <button class="back" data-action="close">繼續編輯</button></div>`);let r=h(t),i=!so(T.answers.get(t),n)&&(co(P.get(r))||T.answers.has(r)&&T.answers.get(r).mode!==`skip`),a=!e&&o1(M);return a||i||e&&(co(M)||T.answers.has(t)&&T.answers.get(t).mode!==`skip`)?(ol=()=>c1(t,n),$(`確認更改回答？`,`<p>${a?`提交「`+rc[n.mode]+`」會清除另一種回答的文字或錄音。`:``}${i?`改動上一題的答案會清除相關追問的舊答案及草稿。`:``}${e?`略過會清除本題的草稿或錄音。`:``}</p>
      <div class="actions"><button class="quiet" data-action="close">繼續編輯</button>
      <button class="cta" data-action="confirm-exit">確認更改</button></div>`)):(Q(!0),e||T.style===`quiet`?c1(t,n):i1(`nod`,()=>c1(t,n)))}function c1(e,t){if(!T.retry&&e===`motive`&&(T.selfReview=[!1,!1]),P.delete(e),so(T.answers.get(e),t)||(P.delete(h(e)),T.answers.delete(h(e))),T.answers.set(e,t),T.retry&&T.index===D().length-1)return l_(!0);if(T.short&&T.index===D().length-1)return Z(6);if(T.index===D().length-1)return i1(`walk`,()=>Z(iu),`exit`);T.index++,Z(5)}function l1(){if(!(T.index<=0)){if(N.busy)return u1(l1);P.set(O(),{...M,status:``}),T.index--,Z(5)}}function u1(e){let t=M;N.stop(()=>{T.page===5&&M===t&&!j.open&&!document.hidden&&e?.()})}var d1=`時間到，已暫停。你可重試或確認回答，系統不會自動交卷。`,e0=`自選計時已結束，錄音仍在進行。`;function t0(){if(T.page!==5)return;let e=A.querySelector(`.timer`);if(!e)return;let t=z.remaining,n=M?.mic===`recording`,r=M?.mic===`requesting`;if(e.disabled=r||M?.mic===`stopping`,r)e.textContent=`等候授權 · 不計時`;else if(t===void 0)e.textContent=`開始 ${ae(T)} 秒計時`;else if(!t)e.textContent=`時間到 · 重設`;else{let r=z.running?n?`暫停計時並停錄`:`暫停計時`:`繼續計時`;e.textContent=`${ic(t)} 秒 · ${r}`}let i=A.querySelector(`#timer-mic-state`);if(i){let e=M?.mode===`mic`?n?`咪已開啟`:r?`等候咪高峰授權`:`咪已關閉`:``;i.textContent!==e&&(i.textContent=e),i.hidden=!e}let a=A.querySelector(`#speech-status`);a&&(r||!n&&a.textContent===e0||z.running&&a.textContent===d1)&&(a.textContent=``)}function Q(e=!1){z.pause(e)}function n0(){M?.mic!==`requesting`&&M?.mic!==`stopping`&&(z.running?(N.busy&&N.stop(),Q()):z.start(ae(T)))}function r0(e,t){let n=document.querySelector(`#speech-status`),r=`speechSynthesis`in window?window.speechSynthesis.getVoices():[],i=t===`en`?/^en\b/i:t===`cmn-Hant`?/^(?:cmn\b|zh(?:-Hans)?[-_](?:CN|TW|SG)\b)/i:/^(yue|zh[-_]HK)/i,a=r.find(e=>e.localService&&i.test(e.lang));if(!a)return!1;window.speechSynthesis.cancel();let o=new SpeechSynthesisUtterance(e);return o.voice=a,o.lang=a.lang,n.textContent=`正在朗讀…`,o.onend=()=>{n.textContent=``},o.onerror=()=>{n.textContent=`暫時無法播放，請看畫面文字。`},window.speechSynthesis.speak(o),!0}function i0(){r0(ls(O()),ss(O()))||(document.querySelector(`#speech-status`).textContent=`暫時搵唔到適合嘅本機語音，請睇上面嘅題目，或稍後再試。`)}function $(e,t,n=!1,r=`關閉`){T.page===5&&Q(),N.busy&&(N.stop(),t=`<p role="status" class="note">咪高峰已停止。返回後可回聽或重新錄音。</p>`+t),j.open||(B=document.activeElement);let i=B;j.classList.toggle(`admission-dialog`,n),j.innerHTML=`<div class="dialog-head"><h2 id="dialog-title">${e}</h2><button class="quiet small" data-action="close" autofocus>${b(r)}</button></div>${t}`,j.open?j.querySelector(`[data-action="close"]`).focus():j.showModal(),j.scrollTop=0,n?j.style.scrollPaddingTop=Math.ceil(j.querySelector(`.dialog-head`).getBoundingClientRect().height+8)+`px`:j.style.removeProperty(`scroll-padding-top`),B=i}j.addEventListener(`close`,()=>{j.open||(ol=void 0,j.replaceChildren(),B?.isConnected&&!j.contains(B)&&[document.body,B].includes(document.activeElement)&&lp(B),B=void 0)});function a0(e){N.busy?e!==`mic`&&u1(()=>a0(e)):(M.mode=e,a1(`[data-mode="${e}"]`))}document.addEventListener(`click`,e=>{let n=e.target.closest(`button`);if(!n)return;let r=n.dataset;if(r.skipTransition!==void 0)return ac.skip();if(!oc){if(r.planner||r.bookmark!==void 0||r.planBack!==void 0)return L.action(r);if(Object.keys(r).some(e=>e.startsWith(`career`)||e===`job`))return tu(n);if(r.interviewCalendar!==void 0)$(`面試日程及限期`,ie(_),!0),j.querySelector(`[data-calendar-school]`)?.addEventListener(`change`,({target:e})=>{let t=0;for(let n of j.querySelectorAll(`[data-school]`))n.hidden=!!(e.value&&e.value!==n.dataset.school),n.hidden||t++;j.querySelector(`[data-calendar-count]`).textContent=`共 `+t+` 項日程`});else{if(r.reminder!==void 0)return o(_[Number(r.reminder)],Number(r.event));if(r.changeInfo!==void 0)return um(Number(r.changeInfo));if(r.browseAll!==void 0)return H.browse=!0,rm(),lp(A.querySelector(`#catalog-count`));if(r.practiseThis!==void 0){let e=Number(r.practiseThis),t=rt({course:e,topic:r.topic,round:Number(r.round),set:r.set,lang:d(y[e]),seconds:0});return t?od(t):void 0}if(r.quick!==void 0||r.teacher!==void 0)return ai(Number(r.quick??r.teacher),r.teacher!==void 0,{dialog:j,openDialog:$,start:od,renderMaterial:lg,renderActivity:ug});if(r.action===`join-lesson`&&cc&&T.page===9)return od(cc);if(r.role!==void 0&&T.short&&T.page===6)F.role=Number(r.role),A.querySelector(`.observation`).outerHTML=si(F),A.querySelector(`.observation [aria-pressed="true"]`).focus();else{if(r.action===`print-feedback`&&T.short&&T.page===6)return ci(T,F.role,F.values[F.role]);if(r.cite&&T.page===5&&O()===`evidence`)return M.materialCitation=r.cite,j.close(),a1(),s1();if(r.catalogQuery!==void 0)return tm(r.catalogQuery);if(r.retryTopic&&T.page===6)return function(e,t){or(T,e,t,R.get(rr(e)))&&(P.clear(),Z(5))}(r.retryTopic,r.changeContext===`true`);if(r.action===`cancel-retry`&&T.retry)return c_();if(r.startCourse!==void 0)return ad(Number(r.startCourse));if(r.catalogPage!==void 0){H.page=Number(r.catalogPage),rm();let e=document.querySelector(`#catalog-count`);e&&(e.focus({preventScroll:!0}),e.scrollIntoView({block:`start`}))}else{if(r.admissions!==void 0)return th(Number(r.admissions));if(r.library!==void 0)return dm(Number(r.library));if(r.step!==void 0)return(Number(r.step)<5||r.step===`9`)&&T.page>=5?ld(()=>{sd(),Z(Number(r.step))}):r.step===`0`?(sd(),Z(0)):T.page===2&&r.step===`4`?T.queue?Z(4):(T.venue=``,i1(`walk`,()=>Z(4),`reception`)):Z(Number(r.step));if(r.venue)T.venue=r.venue,r1(),A.querySelector(`[data-action="show-documents"], [data-venue][aria-pressed="true"]`)?.focus();else{if(r.mode)return a0(r.mode);if(r.readCandidate!==void 0&&T.page===5){let e=ss(O()),t=k(O()).activity?.turns?.[Number(r.readCandidate)];!N.busy&&t&&!r0(t[+(e===`en`)],e)&&(document.querySelector(`#speech-status`).textContent=`呢部裝置暫時無法朗讀，請睇上面考生嘅發言。`)}else if(r.materialCitation&&T.page===5&&O()===`evidence`){M.materialCitation=M.materialCitation===r.materialCitation?``:r.materialCitation;for(let e of A.querySelectorAll(`[data-material-citation]`))e.setAttribute(`aria-pressed`,e.dataset.materialCitation===M.materialCitation)}else if(r.answer!==void 0){let e=M.choice;M.choice=Number(r.answer),s1(),j.open&&M&&(M.choice=e)}else switch(r.action){case`flow`:return T.short||T.page===9?$(`同題與短練流程`,`<ol><li>先閱讀題目或材料。</li><li>回答主題和追問。</li><li>回顧首答，按「重答主題」再練一次。</li><li>填寫觀察表後清除本局，再交給下一位同學。</li></ol>`):$(`流程總覽`,`<ol class="steps">${es.map(([e,t,n],r)=>`<li class="dialog-step" ${T.page===e?`aria-current="step"`:``}><strong>${ic(r+1)} · ${t}</strong><span>${n}</span></li>`).join(``)}</ol>`);case`clear-device`:return $(`清除本機練習及升學紀錄？`,`<p>將清除本瀏覽器內所有面試見最近課程和抽題紀錄，以及升學清單、申請進度和本分頁的成績配對。清除後無法撤銷。</p>
        <div class="actions"><button data-action="close" class="quiet">取消</button>
        <button class="cta" data-action="confirm-clear-device">確認清除</button></div>`);case`confirm-clear-device`:j.close(),sh();return;case`clear-recent-courses`:case`remove-recent-course`:{let e=r.recentCourseId,t=td(),n=e?t.filter(t=>t!==e):[];if(!rd(n)){X(e?`暫時移除唔到呢個課程紀錄，請再試一次。`:`暫時清除唔到課程紀錄，請再試一次。`);return}if(ih(),n.length<t.length){let r=e?new Set([e]):null;e?G.delete(ao+e):G.clear();try{oo(localStorage,r)}catch{rh(),X(`最近清單已更新，但未能清除所有抽題紀錄。`);return}let i=performance.now()+ou;du={previous:t,remaining:n,cleared:!e,expiresAt:i},ed=setTimeout(ah,ou)}rh(),X(e?`已移除呢個課程紀錄。`:`已清除最近練過嘅課程。`).focus();return}case`undo-recent-change`:{if(!du)return;let{previous:e,remaining:t,cleared:n,expiresAt:r}=du;if(performance.now()>=r)return ah();let i=td();if(i.length!==t.length||i.some((e,n)=>e!==t[n])){ih(),rh(),X(`課程紀錄已喺另一個分頁更新。`).focus();return}if(!rd(e)){X(`暫時未能恢復課程紀錄，請再試。`);return}ih(),rh(),X(n?`已按原本次序還原所有課程。`:`已將課程放返原本位置。`).focus({preventScroll:!0});return}case`toggle-filters`:Y=!df(),ep();return;case`reset-catalogue`:return nm();case`switch-course`:H.autoYear&&op(``),H.search=``,H.byJob=!1,H.job=``,H.browse=!1,H.page=1,Z(ru),A.querySelector(`#catalog-heading`)?.focus({preventScroll:!0});return;case`catalog-scope`:return $(`名錄覆蓋及來源`,`<p class="hint">預設顯示 ${_.filter(e=>t(e,``)).length} 個課程及專修選項，另有 ${_.filter(e=>e.intake).length} 個停收、更名或合併條目供查閱，不同途徑及學年可有不同資助。名錄以中六可報讀嘅學士、副學士同高級文憑為範圍，直接招生課程按可核對嘅官方來源納入。</p>
        <p class="hint">收生學年按已收錄的招生或資助資料顯示。都大與李嘉誠專業進修學院的同一指定課程合併展示，詳情保留原來源。</p>
        <h3>資助類別點分？</h3>
        <p class="hint">按課程同報讀途徑分類，同一間院校可以同時有 UGC 資助同自資課程。實際學費同個人資助資格以所屬學年嘅官方公布為準。</p>
        <ul class="list">
          <li><strong>UGC 資助</strong>　由大學教育資助委員會撥款資助。<a href="https://www.jupas.edu.hk/tc/programmes-offered/by-funding-category/" target="_blank" rel="noopener noreferrer">聯招資助類別 ↗</a></li>
          <li><strong>SSSDP</strong>　「指定專業／界別課程資助計劃」下設有資助學額嘅自資課程。</li>
          <li><strong>一般自資</strong>　名錄中其餘嘅自資課程，部分可申請其他學費資助。</li>
          <li><strong>其他公帑資助</strong>　包括職業訓練局全日制高級文憑同香港演藝學院學士課程。</li>
        </ul>
        <h3>課程名錄</h3>
        <ul class="list">
          ${i.map(e=>`<li><strong>${b(e.title)}</strong><p>${b(e.detail)}</p>
          <a href="${b(e.url)}" target="_blank" rel="noopener noreferrer">開啟官方名錄 ↗</a></li>`).join(``)}
        </ul>
        <p class="hint">課程安排及試題來源以院校公佈為準。遊戲內題目標示為模擬練習；已核實嘅官方公開甄選資料列喺相關課程頁。</p>`,!0);case`sources`:return $(`題庫參考`,`<p>各課程嘅官方資料同公開甄選題目會列明出處。雙語模擬題庫按課程資料編寫，供個人練習。</p>
        <ul class="list">
          <li><a href="https://www.polyu.edu.hk/study/ug/admissions/jupas/jupas-interview-arrangement" target="_blank" rel="noopener noreferrer">香港理工大學 · 聯招面試安排</a></li>
          <li><a href="https://www.jupas.edu.hk/en/application-procedures/other-information/interviews-or-assessments" target="_blank" rel="noopener noreferrer">大學聯招辦法 · 面試及評核</a></li>
          <li><a href="https://www.vtc.edu.hk/admission/en/faq/" target="_blank" rel="noopener noreferrer">職業訓練局 · 中六或以上入學常見問題</a></li>
        </ul>`);case`notice`:return $(`面試通知`,ch());case`reference`:return $(`面試資料卡`,`<h3>${b(ns().title)}</h3><p>${b(ts().info)}</p>
        <button class="outline small prep-note" data-action="notice">查看面試通知</button>`);case`close`:return j.close();case`confirm-exit`:{let e=ol;return ol=void 0,j.close(),e?e():void 0}case`show-documents`:{let e=ts().slot;return T.page!==4||T.queue||T.venue!==lh(e)?void 0:i1(`walk`,()=>{T.queue=uh(e.block),Z(4)},`waiting`)}case`enter`:return T.page!==4||!T.queue||dh(T.queue).remaining?void 0:(T.index=0,i1(`door`,()=>Z(5)));case`group-toggle`:{if(T.short||T.retry||T.page!==5||O()!==`collaboration`||k(`collaboration`).activity&&!T.groupTask)return;let e=()=>{T.groupTask=T.groupTask?null:se(_[T.course].area,ss(`collaboration`),T.round),T.answers.delete(`collaboration`),P.delete(`collaboration`),Z(5)};return!co(M)&&!N.busy&&!T.answers.has(`collaboration`)?e():(ol=e,$(`更換協作題？`,`<p>更換後會清除這題的回答及錄音，其他題目會保留。</p>
        <div class="actions"><button class="quiet" data-action="close">保留原題</button>
        <button class="cta" data-action="confirm-exit">更換題目</button></div>`))}case`previous`:return l1();case`speak`:return N.busy?void 0:i0();case`clarify`:{if(T.page!==5)return;Q();let e=O(),t=ss(e);return $(`請老師澄清題意`,`
        <p class="eyebrow">${t_(e)}</p>
        <p class="note prep-note" lang="${t}">${b(c(e,k(e),t))}</p>
        <p class="hint prep-note">原題</p>
        <p lang="${t}">${b(ls(e))}</p>`,!1,`繼續答原題`)}case`think`:{let e=N.busy;e&&N.stop(),Q();let t=O(),n={en:`「May I have a moment to think?」 “Of course. Take your time.”`,"cmn-Hant":`「可以讓我想一想嗎？」老師回答：「可以，準備好再開始。」`,"zh-HK":`「可唔可以俾我幾秒諗一諗？」老師答「可以，諗好先開始。」`};document.querySelector(`#speech-status`).textContent=(e?`咪高峰已停止。如有錄音，可回聽或重新錄音。`:``)+n[ss(t)];return}case`timer`:return n0();case`record`:return ag(),N.start(M);case`cancel-record-request`:case`stop-record`:return N.stop();case`skip`:return s1(!0);case`submit`:return s1()}}}}}}}),document.addEventListener(`change`,e=>{let{field:t,catalogFilter:n}=e.target.dataset;if(e.target.id===`interviewer-style`&&T.page===2){let t=e.target.value;Object.hasOwn(at,t)&&(T.style=t,document.getElementById(`style-description`).textContent=at[t][1])}else e.target.id===`retry-select`?document.getElementById(`retry-buttons`).innerHTML=s_(e.target.value):e.target.id===`shared-device`?(I=lc||e.target.checked,L.reset(),cl(),Object.assign(H,V),Y=null,A.querySelector(`[data-course-directory]`).innerHTML=ip(),ih(),G.clear(),K=[],rh(),X(``),document.querySelector(`#privacy-hint`).textContent=oh()):(n&&nm(n,e.target.value),t===`library-course`&&dm(Number(e.target.value)),t===`admission-course`&&th(Number(e.target.value)))}),window.addEventListener(`storage`,e=>{if(!I&&((e.key===null||e.key===`interview.recentCourses.v1`&&e.newValue===null)&&G.clear(),e.key?.startsWith(`interview.lastDraw.v1:`)&&G.delete(e.key),e.key===`interview.recentCourses.v1`||e.key===null)&&(e.newValue===null&&(K=[]),rh(),du)){ih();let e=A.querySelector(`#recent-undo`),t=e&&document.activeElement===e,n=X(`課程紀錄已喺另一個分頁更新。`);t&&n.focus({preventScroll:!0})}}),document.addEventListener(`input`,e=>{let t=e.target,n=t.dataset.field;if(T.page===6&&T.short&&t.dataset.observe!==void 0)F.values[F.role][Number(t.dataset.observe)]=t.value;else{if(T.page===6&&t.hasAttribute(`data-competency-check`))return ia(t,tc(!1),uc);if(T.page===6&&t.dataset.compareKey){let e=R.get(t.dataset.compareKey);t.type===`checkbox`?e.checks[Number(t.dataset.comparePoint)]=t.checked:e.note=t.value}else if(t.id===`occupation`)H.job=t.value,H.page=1,rm();else{if(t.hasAttribute(`data-catalog-search`)&&(H.search=t.value,H.page=1,rm(),innerWidth<=550&&!df()&&!e.isComposing)){let e=A.querySelector(`#catalog-results .course-tile`);if(e){let n=e.getBoundingClientRect().bottom+8-innerHeight,r=t.getBoundingClientRect().top-72;n>0&&r>0&&window.scrollBy({top:Math.ceil(Math.min(n,r)),behavior:`instant`})}}t.dataset.self!==void 0&&(T.selfReview[Number(t.dataset.self)]=t.checked,function(){let e=document.querySelector(`#motivation-feedback`);e&&(e.textContent=ce(T.selfReview,T.answers.get(`motive`)))}()),n===`typed`&&(M[n]=t.value,M.materialCitation===`none`&&(M.materialCitation=``),document.querySelector(`[data-action="submit"]`).disabled=!rg())}}});function o0(){T.page===5&&Q(),N.busy&&N.stop(),ag(),window.speechSynthesis?.cancel()}window.addEventListener(`pagehide`,o0),document.addEventListener(`visibilitychange`,()=>{document.hidden&&o0()});function s0(){if(!history.state?.practice)try{history.pushState({practice:!0},``)}catch{}}window.addEventListener(`popstate`,()=>{[5,6,7,8].includes(T.page)&&(oc&&ac.skip(),j.open?(s0(),j.close()):(cd()&&s0(),ld(()=>{sd(),Z(cc?9:0)})))}),window.addEventListener(`beforeunload`,e=>{cd()&&(e.preventDefault(),e.returnValue=!0)}),Z(sc.has(`lesson`)?9:0);