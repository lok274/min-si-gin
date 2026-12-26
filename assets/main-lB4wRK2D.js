const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./scene-world-CbbB_0Lv.js","./three.core-CIdYnsiW.js","./preload-helper-R788qrqa.js","./career-view-Dx1dzggl.js","./short-practice-Cy0ETpry.js","./practice-materials-Bln3ZDq9.js"])))=>i.map(i=>d[i]);
import{A as e,C as t,D as n,E as r,F as i,I as a,L as o,M as s,N as c,O as l,P as u,R as d,S as f,T as p,_ as m,a as h,b as g,c as _,d as ee,f as te,g as ne,h as re,i as ie,j as ae,k as oe,l as se,m as ce,n as le,o as ue,p as de,r as et,s as tt,t as nt,u as rt,v as it,w as at,x as v,y as ot,z as st}from"./short-practice-Cy0ETpry.js";import{t as ct}from"./preload-helper-R788qrqa.js";import{o as lt}from"./practice-materials-Bln3ZDq9.js";var ut=e=>e.replace(/-follow$/,``);function dt(e){return[0,1,2].includes(e)?(e+1)%3:0}function en(e){return[`evidence`,`collaboration`,`scenario`,`course-case`].includes(ut(e))}function tn(e,t,n=!1,i,a=Math.random){let o=ut(t);if(e.retry||!s.includes(o)||!e.answers.has(o)||n&&!en(o))return!1;let l={answers:e.answers,index:e.index,groupTask:e.groupTask,draw:e.draw,round:e.round},u=e.short?[o]:c.filter(e=>ut(e)===o),d=new Map(e.answers);for(let t of e.short?.keys??u)d.delete(t);let f={topic:o,keys:u,saved:l,changed:n};if(n){let t=v[e.course],n=e.round??0;e.round=[dt(n),dt(dt(n))].find(e=>e!==i?.round);let s=r(e.course,e.lang,e.round),c=e.draw[o],l=ae(e.lang,o)===`en`?`en`:`zh`,u=s.filter(e=>e.questions[o][l]!==c.questions[o][l]),d=u.filter(e=>e.questions[o][l]!==i?.entries[0].rawPrompt),f=d.length?d:u.length?u:s.filter(e=>e.id!==c.id),p=f[Math.floor(a()*f.length)];e.draw={...e.draw,[o]:p},o===`collaboration`&&e.groupTask&&(e.groupTask=_(t.area,e.answers.get(o).language,e.round))}return Object.assign(e,{answers:d,retry:f,index:0}),!0}function nn(e,t=!0){if(!e.retry)return;let{topic:n,saved:r,keys:i,changed:a}=e.retry,o=i.map(t=>e.answers.get(t)).filter(Boolean),s=t&&o.some(e=>e.mode!==`skip`)?{topic:n,changed:a,entries:o,round:e.round,checks:[!1,!1],note:``,context:n===`collaboration`&&e.groupTask||e.draw[n].questions[n]}:void 0;return Object.assign(e,r,{retry:null}),s}function rn(e){return{intro:[`我有講一個個人特點`,`我有用例子說明這個特點`],motive:[`我有提到一項課程內容`,`我有解釋這項內容與自己的關係`],experience:[`我有講自己做過或觀察到的事`,`我有交代結果或反思`],"study-plan":[`我有講具體的學習目標`,`我有講如何檢查進度`],scenario:[`我有指出情境限制`,`我有提出可行的做法和理由`],"course-case":[`我有用學科知識回應`,`我有說明如何核實結果`],practical:[`我有按次序講解`,`我有照顧聽眾的需要`],evidence:[`我有引用數字或具體觀察`,`我有交代判斷的限制`],collaboration:[`我有回應他人意見`,`我有提出下一步行動`],closing:[`我有清晰地提出問題`,`我有連結自己的學習需要`],"final-remarks":[`我有簡潔地總結`,`我有補充自己的學習方向`]}[e]}var y=e=>String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`),an=e=>`ABCDE`[e],on=e=>e?`每題 `+e+` 秒`:`自行計時`,sn=[`一個具體例子`,`下一次可改善的一點`],cn=[`同儕互評`,`教師觀察`];function ln(e){return`<button class="back small" type="button" data-quick="${e}">5 分鐘短練</button>
    <button class="back small" type="button" data-teacher="${e}">教師同題</button>`}function un(e,t,n,r){return`<label>${t}<select class="select" name="${e}">${n.map(([e,t])=>`<option value="${y(e)}" ${e===r?`selected`:``}>${y(t)}</option>`).join(``)}</select></label>`}function dn(e){return[e.institution,e.code,e.title,d(e)].filter(Boolean).map(y).join(` · `)}function er({short:{topic:e,settings:t}}){let{round:n,set:r,lang:i,seconds:a}=t;return[ue[e],[`collaboration`,`evidence`].includes(e)?`材料 `+(n+1):`題本 `+an(h.indexOf(r)),oe[i],on(a)].join(` · `)}function tr(e,t,{dialog:n,openDialog:r,start:i,renderMaterial:a,renderActivity:o}){let s=tt(e),c=t?Object.keys(ue):et,l=`<section class="lesson-setup">
    <p class="hint">${t?`先選課程及學年，再設定全班共用的練習。追問會隨學生的回答改變。`:`不用報到。建議 1 分鐘閱讀、2 分鐘答主題和追問、2 分鐘回顧和重答。時間到也可繼續。`}</p>
    <form id="lesson-form" class="lesson-grid">
      ${un(`course`,`課程與學年`,s.map(e=>[e.index,d(e)+` · `+e.title]),e)}
      ${un(`topic`,`練習主題`,c.map(e=>[e,ue[e]]),t?`evidence`:`intro`)}
      ${un(`lang`,`作答語言`,Object.entries(oe).filter(([e])=>e!==`mixed`),`yue`)}
      ${un(`round`,`材料版本`,[0,1,2].map(e=>[e,`第 `+(e+1)+` 組`]),0)}
      ${un(`set`,`題目版本`,h.map((e,t)=>[e,`題本 `+an(t)]),h[0])}
      ${un(`seconds`,`作答時間`,[0,...ot].map(e=>[e,on(e)]),t?45:0)}
    </form>
    <p class="hint" id="lesson-course"></p>
    <div id="lesson-brief"></div>
    <div class="actions">
      <button class="back small" data-action="close">返回選課</button>
      <button class="cta" data-launch>${t?`產生同題連結及 QR 碼`:`開始短練 →`}</button>
    </div>
    <div id="lesson-share"></div></section>`;r(t?`教師同題練習`:`5 分鐘短練`,l,!0);let u=n.querySelector(`#lesson-form`),f=n.querySelector(`#lesson-share`),p=n.querySelector(`#lesson-brief`),m=n.querySelector(`[data-launch]`),g;function _(){f.replaceChildren();let e=Object.fromEntries(new FormData(u)),r=[`collaboration`,`evidence`].includes(e.topic);if(u.elements.round.parentElement.hidden=!r,u.elements.set.parentElement.hidden=r,g=le({...e,round:r?Number(e.round):0,set:r?h[0]:e.set,seconds:Number(e.seconds),course:Number(e.course)}),m.disabled=!g,!g){p.textContent=`請重新選擇有效的練習設定。`;return}n.querySelector(`#lesson-course`).innerHTML=dn(v[g.course]);let{topic:i,language:s,prompt:c}=g.short,l=g.groupTask??g.draw[i].questions[i],d=l.material?a(l.material,s):l.activity?o(l.activity,s,!1,g):``;p.innerHTML=`<details class="lesson-preview" ${t?`open`:``}><summary>預覽題目${d?`和材料`:``}</summary>
      <p lang="${s}">${y(c)}</p>${d}</details>`}u.addEventListener(`change`,_),u.addEventListener(`submit`,e=>e.preventDefault()),_(),m.addEventListener(`click`,()=>{if(g){if(!t)return i(g);nr(f,g)}})}async function nr(e,t){let n=nt(t,location.href),r=[`127.0.0.1`,`localhost`,`[::1]`].includes(location.hostname);e.innerHTML=`<section aria-label="同題連結" class="share-panel">
    <h3 tabindex="-1">同題練習已準備好</h3>
    <p>${er(t)}</p>
    <div class="share-grid">
      <div class="qr-frame" aria-live="polite">製作 QR 碼中…</div>
      <div><p class="hint">掃碼會鎖定共用模式。連結只包含公開題目設定，不含姓名、答案、錄音或評語。</p>
      ${r?`<p class="local-warning">本機預覽連結只可在這部電腦使用。跨裝置掃碼請在已部署此版本的網站產生連結。</p>`:``}
      <label for="lesson-link">同題連結</label>
      <input id="lesson-link" readonly value="${y(n)}">
      <div class="row-buttons">
        <button class="cta small" data-copy-link>複製連結</button>
        <a class="outline small" href="${y(n)}" rel="noopener noreferrer" target="_blank">試開學生版 ↗</a>
      </div><p role="status" class="hint" id="copy-status"></p></div>
    </div>
    <div class="row-buttons"><button class="outline small" data-print-blank="1">列印教師觀察表</button>
      <button class="outline small" data-print-blank="0">列印同儕互評表</button></div>
    </section>`;let i=e.querySelector(`input`),a=e.querySelector(`.qr-frame`),o=e.querySelector(`#copy-status`);e.querySelector(`[data-copy-link]`).onclick=async()=>{try{await navigator.clipboard.writeText(n),o.textContent=`已複製同題連結。`}catch{i.select(),o.textContent=`請手動複製已選取的連結。`}};for(let n of e.querySelectorAll(`[data-print-blank]`))n.onclick=()=>ir(t,Number(n.dataset.printBlank));e.querySelector(`h3`).focus({preventScroll:!0}),e.scrollIntoView({block:`start`});try{let{qrSvg:t}=await ct(async()=>{let{qrSvg:e}=await import(`./classroom-qr-DqGh0wLE.js`);return{qrSvg:e}},[],import.meta.url);a.innerHTML=t(n),a.isConnected&&e.scrollIntoView({block:`start`})}catch{a.textContent=`未能製作 QR 碼，請使用同題連結。`}}function rr(e){return`<section class="panel observation"><h2>課堂觀察表</h2>
    <p class="hint">交由同學或老師填寫。只記具體表現，請勿填寫姓名或聯絡資料。只保留在本局。</p>
    <div class="row-buttons">${cn.map((t,n)=>`<button class="segment" data-role="${n}" aria-pressed="${e.role===n}">${t}</button>`).join(``)}</div>
    ${sn.map((t,n)=>`<label>${t}<textarea autocomplete="off" maxlength="180" rows="2" data-observe="${n}" placeholder="${n?`例如，下一次先說選擇，再說原因。`:`例如，能引用材料內的數字解釋取捨。`}">${y(e.values[e.role][n])}</textarea></label>`).join(``)}
    <button class="outline small" data-action="print-feedback">列印${cn[e.role]}表</button></section>`}function ir(e,t,n=[``,``]){let r=document.createElement(`article`);r.className=`lesson-print`,r.innerHTML=`<h1>面試見　${cn[t]}表</h1>
    <p>${dn(v[e.course])}</p>
    <h2>${er(e)}</h2>
    <p lang="${e.short.language}">${y(e.short.prompt)}</p>
    <p>請留意同學能否做到以下兩點</p><p>${rn(e.short.topic).map(e=>y(e)).join(`　／　`)}</p>
    <p>毋須填寫姓名或分數。先記下聽到的具體例子，再給一個下次可試的做法。</p>
    ${sn.map((e,t)=>`<h3>${t+1}　${e}</h3><div>${y(n[t].replace(/\s+/g,` `))}</div>`).join(``)}`,document.body.append(r),document.body.classList.add(`printing-lesson`);try{window.print()}finally{r.remove(),document.body.classList.remove(`printing-lesson`)}}var ar=[[`自我認識`,[`intro`,`experience`,`experience-follow`],`揀一次經歷，講出自己做過嘅一步，再講你從中認識到自己邊個特點。`],[`課程認識`,[`motive`,`motive-follow`,`study-plan`],`揀一項課程內容，講清楚點解想學，同埋你打算點樣練習。`],[`邏輯思維`,[`evidence`,`evidence-follow`],`指出一項數字或觀察，講清楚佢點樣影響你嘅判斷，再諗一項要核對嘅資料。`],[`解難能力`,[`scenario`,`scenario-follow`,`course-case`],`先講一個限制，再提出可行嘅第一步，同埋點樣知道有冇改善。`],[`溝通表達`,[`practical`,`closing`,`final-remarks`],`先用一句話講重點，再按聽眾需要示範、補充或者提問。`],[`團隊協作`,[`collaboration`],`先回應一位組員嘅具體意見，再提議點分工、試行或者核對結果。`]],or={intro:[`我講出自己一個特點。`,`我用親身經歷說明呢個特點。`],experience:[`我交代咗自己喺件事入面嘅角色。`,`我講出自己做過嘅一步同結果。`],"experience-follow":[`我用原本嘅經歷回應追問。`,`我講出一項觀察或者可以改善嘅地方。`],motive:[`我指出一項課程內容或想學嘅技能。`,`我解釋咗呢一點同報讀原因嘅關係。`],"motive-follow":[`我直接回應老師追問嘅細節。`,`我講清楚呢點對我學習嘅意義。`],"study-plan":[`我提出一個具體學習目標。`,`我交代咗實際練習或者檢查進度嘅方法。`],evidence:[`我引用咗材料入面嘅數字或觀察。`,`我解釋咗呢項資料點樣影響結論。`],"evidence-follow":[`我沿用材料入面一項具體資料。`,`我解釋咗要再核對乜嘢，或乜嘢會改變判斷。`],scenario:[`我指出呢個處境最需要處理嘅問題。`,`我提出第一步同選擇呢一步嘅原因。`],"scenario-follow":[`我回應咗新條件。`,`我解釋咗點樣調整原來嘅做法。`],"course-case":[`我提出一個符合情境嘅做法。`,`我交代咗點樣檢查成效或者處理限制。`],practical:[`我用聽眾容易明白嘅方式介紹重點。`,`我用例子或者實際步驟示範。`],closing:[`我清楚提出一個問題，或者表明冇補充。`,`我用合適嘅語氣回應老師。`],"final-remarks":[`我簡明咁補充重點，或者禮貌道謝。`,`我用完整嘅句子結束面試。`],collaboration:[`我指出一位組員嘅意見或需要。`,`我提出全組可以試行嘅下一步。`]},b=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),sr={firstTry:[`我講出一個可行嘅第一步。`,`我解釋咗點解會由呢一步開始。`],exploreInterest:[`我講出一個想了解嘅問題。`,`我講咗想點探索呢個問題。`],observation:[`我指出一個親眼見到或聽到嘅細節。`,`我分開咗實際觀察同自己嘅推測。`],teamRole:[`我指出小組要完成嘅工作。`,`我講清楚邊一步由我負責。`],personalAction:[`我交代自己有冇參與。`,`我解釋咗自己做過或觀察到嘅一步。`],assessAction:[`我講出檢查做法有冇幫助嘅方法。`,`我講出一項前後差異或冇改變嘅地方。`],verifyResult:[`我指出一項資料來源。`,`我解釋咗點樣核對結果。`],fairComparison:[`我指出比較時要保持相同嘅條件。`,`我解釋咗點解呢個條件重要。`],evidenceLimit:[`我講出證據嘅一項限制。`,`我解釋咗可以點樣再核對。`],transfer:[`我指出下次可以用到嘅經驗。`,`我講出會點樣實際應用。`],testPlan:[`我提出一項可以觀察嘅指標。`,`我講出比較結果嘅方法。`],verifyPlan:[`我講出打算先核對嘅資料。`,`我解釋咗佢可以確認邊一點。`],addressChallenge:[`我講出一個可行嘅第一步。`,`我解釋咗呢一步可以處理邊個問題。`],planLimit:[`我指出一項可能影響結果嘅限制。`,`我講出可以點樣處理。`],tradeOff:[`我指出有資源限制時會保留嘅部分。`,`我解釋咗自己嘅取捨。`],shortExperience:[`我講出一個具體情況。`,`我指出一個觀察或打算嘗試嘅做法。`],shortScenario:[`我指出想先了解嘅一件事。`,`我講出佢點樣影響判斷。`],shortMotive:[`我講出想學嘅內容。`,`我講出令我感興趣嘅原因。`],courseLink:[`我講出一個具體細節。`,`我解釋咗佢點樣影響我揀課程。`],applyLearning:[`我指出一個實際問題。`,`我解釋想學嘅技能可以點樣幫到我。`]};function cr(e){let t=e.preceding?.followUp?.probe,n=e.followUp?.probe,r=sr[t]??or[e.key];return[`firstTry`,`exploreInterest`,`observation`].includes(n)&&(r=sr[n]),e.key===`experience`&&[`testPlan`,`planLimit`,`tradeOff`].includes(n)&&(r=[`我分清楚計劃同已做過嘅事。`,`我提出一個可行嘅做法。`]),e.mode===`mic`&&e.clip?[`我已回聽呢段錄音。`,...r]:e.mode===`type`&&!rt(e)?r:[]}function lr(e,t=new Map){let n=new Map(e.map(e=>[e.key,e]));return ar.map(([e,r,i])=>{let a=r.map(e=>n.get(e)).filter(Boolean),o=a.filter(e=>![`skip`,`pending`].includes(e.mode)),s=o.find(e=>{let n=cr(e);return n.length&&n.every((n,r)=>t.get(e.key)?.[r]===!0)}),c=s?`已展示`:o.length?`可以加強`:`尚未練習`,l=s?`按你嘅自評，以下至少一題已做到該題全部重點。`:o.length?o.some(e=>cr(e).length)?`重讀或回聽原答，再勾選自己有做到嘅重點。`:`未有可供自評嘅完整回答。試用自己嘅說話重答一次。`:`今局未有提交相關答案。`,u=a.find(e=>e.followUp?.probe)?.followUp.probe;return{title:e,status:c,reason:l,questions:a,tip:u===`firstTry`?`未試過都可以。提出一個可行嘅第一步，再解釋點解會咁做。`:u===`observation`?`描述一項你見到嘅細節，講明邊部分仲要確認。`:u===`exploreInterest`?`諗一個自己想了解嘅問題，再講會點搵答案。`:i,retry:a.find(e=>!e.key.endsWith(`-follow`))?.key}})}function ur(e,t,n,r){let i=cr(e),a=e.key,o;o=e.mode===`skip`?`你略過咗呢題。`:e.mode===`pending`?`呢題未作答。`:e.mode===`mic`?e.clip?r(e.clip):`未有可回聽嘅錄音。`:e.mode===`choice`?`只揀咗答題方向「`+b(e.text)+`」。`:`<blockquote lang="`+b(e.language)+`">`+b(e.text)+`</blockquote>`+(rt(e)?`可以先請老師澄清，再試答一個具體例子。`:``);let s=i.map((e,t)=>`<label>
    <input type="checkbox" data-competency-check="${a}" data-point="${t}" ${n.get(a)?.[t]?`checked`:``}>
    <span>${e}</span></label>`).join(``);return`<div class="competency-answer">
    <h4>${b(t(a))}</h4>
    <p class="hint" lang="${b(e.language)}">${b(e.prompt)}</p>
    <div class="competency-evidence">${o}</div>
    ${s?`<fieldset><legend>${b(t(a))}自評</legend>${s}</fieldset>`:``}
  </div>`}function dr(e,t,n,r){return`<section class="panel competency-review" aria-labelledby="competency-title">
    <h2 id="competency-title">六項能力回顧</h2>
    <p class="hint">展開每項睇原答。按你嘅自評，同一題勾齊重點就會標為「已展示」。未完成自評或只揀方向會顯示「可以加強」。呢度唔會按錄音內容評分。自評只留喺今局，唔影響上面嘅摘要。</p>
    ${lr(e,n).map((e,i)=>`<details data-competency="${i}">
      <summary>${e.title}<span data-competency-status="${e.status}">${e.status}</span></summary>
      <p role="status" class="hint" data-competency-reason>${e.reason}</p>
      ${e.questions.map(e=>ur(e,t,n,r)).join(``)}
      <p class="note">${e.tip}</p>
      ${e.retry?`<button type="button" class="outline" data-retry-topic="${e.retry}">重答「${b(t(e.retry))}」</button>`:``}
    </details>`).join(``)}
  </section>`}function ei(e,t,n){let r=e.closest(`[data-competency]`);if(!r)return;let i=e.dataset.competencyCheck,a=Number(e.dataset.point),o=t.find(e=>e.key===i);if(!o||!Object.hasOwn(or,i)||!Number.isInteger(a)||a<0||a>=cr(o).length)return;let s=[...n.get(i)||[]];s[a]=e.checked,n.set(i,s);let c=lr(t,n)[Number(r.dataset.competency)],l=r.querySelector(`[data-competency-status]`);l.dataset.competencyStatus=l.textContent=c.status,r.querySelector(`[data-competency-reason]`).textContent=c.reason}var ti=50,ni=1500,ri=.014,ii=e=>Math.max(0,Math.min(1,e));function ai(e,t){return e[Math.floor((e.length-1)*t)]}function oi(e,t){let n=Array(60).fill(0);for(let{ms:r,rms:i}of e){let e=Math.min(n.length-1,Math.floor(r/t*n.length));n[e]=Math.max(n[e],i)}return n}function si(e,t){if(!Number.isFinite(t)||t<=0||!e.length)return;let n=0,r=0;for(let{ms:i,rms:a}of e){if(!Number.isFinite(i)||i<n||i>t||!Number.isFinite(a)||a<0||a>1)return;r=Math.max(r,i-n),n=i}if(Math.max(r,t-n)>300||e.length*ti<t*.7)return;let i={durationMs:t,wave:oi(e,t)};if(t<2e3)return{...i,status:`short`};let a=e.map(e=>e.rms).sort((e,t)=>e-t),o=ai(a,.1),s=ai(a,.97);if(s<.003||s<o*1.9)return{...i,status:`unclear`};let c=Math.max(.002,s*.09,Math.min(o*2.5,s*.4)),l=e.filter(e=>e.rms>=c),u=[];for(let{ms:e}of l){let t=u.at(-1);!t||e-t.end>200?u.push({start:e,end:e,count:1}):(t.end=e,t.count++)}let d=u.filter(e=>e.count>=3);if(d.reduce((e,t)=>e+t.count,0)*ti<600)return{...i,status:`unclear`};let f=0;for(let e=1;e<d.length;e++)d[e].start-d[e-1].end-ti>=ni&&f++;let p=ai(l.map(e=>e.rms).sort((e,t)=>e-t),.8);return{...i,status:`measured`,waitMs:Math.max(0,d[0].start-ti),pauses:f,lowVolume:p<ri}}function ci(e,t=()=>{},n=globalThis){let r,i,a,o,s,c=!1,l=[];function u(){if(!c){c=!0,o!==void 0&&n.clearInterval(o);try{i?.disconnect()}catch{}try{a?.disconnect()}catch{}try{r?.close()?.catch(()=>{})}catch{}l.length=0}}try{let d=n.AudioContext||n.webkitAudioContext;if(!d)throw Error(`Web Audio unavailable`);s=n.performance.now(),r=new d,i=r.createMediaStreamSource(e),a=r.createAnalyser(),a.fftSize=2048,i.connect(a);let f=typeof a.getFloatTimeDomainData==`function`,p=f?new Float32Array(a.fftSize):new Uint8Array(a.fftSize);r.state===`suspended`&&r.resume().catch(u),o=n.setInterval(()=>{if(!(c||r.state!==`running`))try{f?a.getFloatTimeDomainData(p):a.getByteTimeDomainData(p);let e=0;for(let t=0;t<p.length;t++){let n=f?p[t]:(p[t]-128)/128;e+=n*n}let r=ii(Math.sqrt(e/p.length));l.push({ms:n.performance.now()-s,rms:r}),t(r)}catch{u()}},ti)}catch{u()}return{finish:function(){if(!c)try{return si(l,n.performance.now()-s)}finally{u()}},cancel:u}}function li(e){let t=Math.max(.03,...e);return`<svg class="voice-wave" viewBox="0 0 300 48" preserveAspectRatio="none" role="img" aria-label="錄音音量波形，由左至右顯示聲音強弱">
    ${e.map((e,n)=>{let r=Math.max(1,Math.round(21*Math.sqrt(ii(e/t)))),i=n*5+2.5;return`<line x1="${i}" x2="${i}" y1="${24-r}" y2="${24+r}"/>`}).join(``)}
  </svg>`}var ui=e=>(e/1e3).toFixed(1)+` 秒`;function di(e){if(!e||!Number.isFinite(e.durationMs)||!Array.isArray(e.wave)||!e.wave.every(Number.isFinite))return``;let t=e.status===`measured`&&Number.isFinite(e.waitMs)&&Number.isInteger(e.pauses),n=[];return t?(e.lowVolume&&n.push(`收音偏細。試吓將咪移近少少，再回聽第一句。`),e.waitMs>=3e3&&n.push(`開口前可以先諗一個關鍵詞，用一句短答講重點，再補例子。`),e.pauses&&n.push(`回聽較長嘅停頓。如果當時搵緊字，試用「例如」接住講一件具體嘅事。`),n.length||n.push(`回聽第一句，試吓喺重點同例子之間停一停，俾聽眾跟上。`)):n.push(e.status===`short`?`錄音較短，未能估計等候同停頓。試講一個完整例子再回聽。`:`未能分辨說話同背景聲。試吓先回聽，再喺安靜位置試咪。`),`<section class="voice-feedback" aria-label="錄音回顧">
    <dl>
      <div><dt>錄音時長</dt><dd>${ui(e.durationMs)}</dd></div>
      ${t?`<div><dt>開口前等候</dt><dd>約 ${ui(e.waitMs)}</dd></div>
        <div><dt>較長停頓</dt><dd>${e.pauses} 次</dd></div>`:``}
    </dl>
    ${li(e.wave)}
    ${n.map(e=>`<p>${e}</p>`).join(``)}
    ${t?`<p class="hint">按音量估算，背景聲會影響結果。只計回答中途至少 ${ui(ni)} 嘅停頓。</p>`:``}
  </section>`}var ea=[...new Set(v.map(e=>e.year).filter(Boolean))].sort().reverse(),ta=[[`香港大學`,`港大`,`hku`,`university of hong kong`,`the university of hong kong`],[`香港中文大學`,`中大`,`中文大學`,`cuhk`,`chinese university of hong kong`,`the chinese university of hong kong`],[`香港理工大學`,`理大`,`理工大學`,`polyu`,`poly u`,`hong kong polytechnic university`,`the hong kong polytechnic university`],[`香港科技大學`,`科大`,`科技大學`,`hkust`,`ust`,`hong kong university of science and technology`,`the hong kong university of science and technology`],[`香港城市大學`,`城大`,`城市大學`,`cityu`,`cityuhk`,`city university of hong kong`],[`香港教育大學`,`教大`,`教育大學`,`eduhk`,`education university of hong kong`,`the education university of hong kong`],[`香港浸會大學`,`浸大`,`浸會大學`,`hkbu`,`bu`,`hong kong baptist university`],[`嶺南大學`,`嶺大`,`嶺南`,`lu`,`lingnan`,`lingnan university`],[`香港都會大學`,`都大`,`都會大學`,`hkmu`,`hong kong metropolitan university`],[`香港恒生大學`,`恒大`,`恆大`,`恒生大學`,`恆生大學`,`香港恆生大學`,`hsuhk`,`hang seng university of hong kong`,`the hang seng university of hong kong`],[`香港樹仁大學`,`樹仁`,`樹仁大學`,`hksyu`,`hong kong shue yan university`],[`聖方濟各大學`,`聖方濟各`,`sfu`,`saint francis university`],[`東華學院`,`東華`,`twc`,`tung wah college`],[`香港珠海學院`,`珠海學院`,`珠海`,`hkchc`],[`香港高等教育科技學院`,`thei`],[`香港演藝學院`,`演藝學院`,`hkapa`],[`香港伍倫貢學院`,`伍倫貢`,`uowchk`,`uow college hong kong`],[`職業訓練局（VTC）`,`職業訓練局`,`職訓局`,`vtc`],[`理大香港專上學院（HKCC）`,`理大香港專上學院`,`香港專上學院`,`理大專上學院`,`hkcc`,`polyu hkcc`],[`香港理工大學專業進修學院`,`理大專業進修學院`,`speed`,`polyu speed`],[`香港大學附屬學院`,`港大附屬學院`,`hku space cc`,`hku space community college`,`hkuspace cc`],[`香港大學專業進修學院`,`港大專業進修學院`,`hku space`,`hkuspace`],[`香港大學專業進修學院保良局何鴻燊社區書院`,`hpshcc`,`保良局何鴻燊社區書院`],[`香港中文大學專業進修學院`,`中大專業進修學院`,`cuscs`],[`香港都會大學李嘉誠專業進修學院`,`李嘉誠專業進修學院`,`lipace`,`hkmu lipace`],[`香港浸會大學國際學院`,`浸大國際學院`,`cie`,`hkbu cie`],[`香港浸會大學持續教育學院`,`浸大持續教育學院`,`hkbu sce`],[`嶺南大學持續進修學院`,`嶺大持續進修學院`,`lingnan life`]],na=new Map(v.map(({institution:e})=>[f(e),e]));for(let[e,...t]of ta)for(let n of t)na.set(n,e);var ra=Math.max(...Array.from(na.keys(),e=>e.split(` `).length)),ia=[...na.keys()].filter(e=>/^[\p{Script=Han}]+$/u.test(e)).sort((e,t)=>t.length-e.length),aa=new Map([[`ugc`,`ugc`],[`教資會`,`ugc`],[`教資會資助`,`ugc`],[`ugc-funded`,`ugc`],[`sssdp`,`sssdp`],[`指定專業`,`sssdp`],[`指定專業/界別課程資助計劃`,`sssdp`],[`一般自資`,`self`],[`自資`,`self`],[`self-financing`,`self`],[`其他公帑資助`,`public`]]),oa={group:`設小組面試`,required:`須面試`,invited:`按甄選邀請面試`,possible:`或有面試或測試`,exception:`個別情況安排面試`,none:`名錄列明無面試，僅供模擬練習`,unknown:`面試安排待核實`},sa=new Map([...Object.entries(oa).map(([e,t])=>[f(t),e]),[`小組面試`,`group`],[`小組討論`,`group`],[`無面試`,`none`],[`不用面試`,`none`],[`毋須面試`,`none`],[`邀請面試`,`invited`],[`面試待核實`,`unknown`],[`group-interview`,`group`]]);function ca(e,t){return!t||e.interviewLabel===oa[t]}function la(e){let t=e.replace(/([a-z])(?=\p{Script=Han})/gu,`$1 `).replace(/\bgroup interview\b/g,`group-interview`).replace(/\bgroup discussion\b/g,`小組討論`).split(` `).filter(Boolean),n=[];for(let e=0;e<t.length;e++){let r=t[e];for(let n=Math.min(ra,t.length-e);n>1;n--){let i=t.slice(e,e+n).join(` `);if(na.has(i)){r=i,e+=n-1;break}}let i=na.has(r)?r:ia.find(e=>r.startsWith(e));i&&(n.push({school:na.get(i)}),r=r.slice(i.length)),r&&(aa.has(r)?n.push({funding:aa.get(r)}):sa.has(r)?n.push({interview:sa.get(r)}):r===`練習小組討論`?n.push({practice:`group`}):r===`醫科`?n.push({alias:`醫科`,title:`內外全科`}):r===`社工`?n.push({alias:`社工`,title:`社會工作`}):r===`ai`?n.push({pattern:/\bai\b|人工智能|artificial intelligence/}):/^[a-z]{2,3}$/.test(r)?n.push({pattern:RegExp(`\\b`+r+`(?=\\b|\\d)`)}):n.push({text:r}))}return n}function ua(e){let t=new Set,n=e.normalize(`NFKC`).replace(/\bjs[ -]+(?=\d{4}\b)/gi,`JS`).replace(/\b(ugc|sssdp)(?=20\d{2}\b)/gi,`$1 `).replace(/學年待核實|(?<![a-z0-9])((?:20)?\d{2})\s*[/–-]\s*((?:20)?\d{2})(?![a-z0-9])(?:\s*學年)?|(?<![a-z0-9])(20\d{2})(?![a-z0-9])(?:\s*學年)?/gi,(e,n,r,i)=>(i?t.add(i+`/`+String(Number(i)+1).slice(-2)):n?t.add((n.length===2?`20`:``)+n+`/`+r.slice(-2)):t.add(`unknown`),` `)).trim().replace(/\s+/g,` `),[r=``]=t,i=[...t].some(e=>e!==`unknown`&&!ea.includes(e));return{year:r,years:[...t],unsupported:i,withoutYear:n,terms:la(f(n))}}function da(e,t){return t.unsupported||t.years.length>1||t.year&&!st(e,t.year)?!1:t.terms.every(t=>t.school?e.institution===t.school:t.funding?e.fundingInfo.type===t.funding:t.interview?ca(e,t.interview):t.practice===`group`?!0:t.title?e.title.includes(t.title)&&!/社會工作[）)]?除外/.test(e.title):t.pattern?t.pattern.test(e.searchText):e.searchText.includes(t.text))}function eo(e,t,n){let r=[`funding`,`institution`,`subject`,`level`,`interview`].filter(e=>t[e]);if(!r.length)return{};let i=[],a=-1;for(let o of e){if(!st(o,n))continue;let e=r.filter(e=>{let n=t[e];return e===`subject`?n===`area:`+o.area||n===`subject:`+o.subject:e===`interview`?ca(o,n):(e===`funding`?o.fundingInfo.type:o[e])===n}),s=e.length*2**r.length+r.reduce((t,n)=>t*2+Number(e.includes(n)),0);if(s>a&&(a=s,i=e),i.length===r.length)break}return Object.fromEntries(r.map(e=>[e,i.includes(e)?t[e]:``]))}var to=`interview.recentCourses.v1`,no=`interview.lastDraw.v1:`;function ro(e,t){let n=[];for(let r=0;r<e.length;r++){let i=e.key(r);i?.startsWith(`interview.lastDraw.v1:`)&&(!t||t.has(i.slice(22)))&&n.push(i)}for(let t of n)e.removeItem(t);t||e.removeItem(to)}function io(e,t){return e&&e.mode===t.mode&&e.text===t.text&&e.clip===t.clip&&e.choice===t.choice&&e.materialCitation===t.materialCitation&&e.followUp?.zh===t.followUp?.zh}function ao(e){return!!(e?.typed?.trim()||e?.clip||e?.materialCitation)}var oo={campus:`從考生視角望向校園入口，學校門外掛有面試日指示牌`,study:`校園自修室，書桌上擺放面試準備文件`,reception:`從考生視角望向校園報到櫃位，職員坐喺櫃位後面`,waiting:`從考生座位望向面試室門口，旁邊有兩位考生等候`,interview:`李老師和陳老師坐在面試桌對面`,exit:`面試結束後從校園走廊望向學校出口`},so=(e,t=!1)=>`./scenes/${e}${t?`-mobile`:``}.webp`;function x(e,t={}){let{className:n=``,note:r=``}=t;return`<div class="campus-stage ${n}" data-campus-stage="${e}">
    <span class="campus-picture" role="img" aria-label="${oo[e]}"></span>
    ${r?`<span class="art-note">${r}</span>`:``}
  </div>`}var co=[[0,`主畫面`,`揀課程後由面試通知開始。`],[2,`面試通知`,`閱讀報到時間、地點、文件和語言，然後前往接待處。`],[4,`校園報到`,`核對房間並出示文件，領取候考號碼。等候區叫到你嘅號碼先可以入場。`],[5,`面試室`,`可以喺答題工具請老師澄清題意。面試途中會按課程安排實作，小組協作題亦可以練習回應模擬考生。`],[8,`離場`,`補充最後一點後，聽老師交代模擬結果通知渠道，離場再睇練習報告。`],[6,`面試報告`,`答完即睇一個優點、一個改進重點和一個參考答法。可展開逐題回顧。`]],S={page:0,course:2,lang:e(g[2]),venue:``,index:0,draw:null,answers:new Map,queue:null,selfReview:[!1,!1]},{programme:lo,officialCourse:uo,courseDetails:es,freeQuestion:ts,parentOf:ns,questionLabel:C,route:w,question:T,isEnglish:rs,questionLanguage:E,parentEntry:is,content:D,currentPrompt:as,defaultResponse:os,choiceOutline:ss,answeredCount:cs,reportEntries:ls,entryFor:us}=se(S),ds={choice:`選擇題`,type:`打字`,mic:`錄音`},ec=e=>String(e).padStart(2,`0`),O=document.querySelector(`#screen`),k=document.querySelector(`#dialog`),tc=function({view:e=window,loadWorld:t=()=>ct(()=>import(`./scene-world-CbbB_0Lv.js`),__vite__mapDeps([0,1,2]),import.meta.url)}={}){let{document:n,navigator:r}=e,i=e.matchMedia(`(prefers-reduced-motion: reduce)`),a=e.matchMedia(`(prefers-reduced-data: reduce)`),o=n.querySelector(`#scene-mode`),s=n.querySelector(`#scene-feedback`),c=n.querySelector(`#scene-backdrop`),l=c.querySelector(`.campus-model`),u=c.querySelector(`source`),d=c.querySelector(`img`),f,p,m,h=i.matches||a.matches||r.connection?.saveData===!0,g=!h&&o.querySelector?.(`option[value=auto]`)!=null,_;o.value=h?`static`:g?`auto`:`live`,o.addEventListener(`change`,()=>{if(s.textContent=``,g=o.value===`auto`,o.value===`static`)return re();h=!1,ae()});function ee(e){c.dataset.sceneMode=e,f&&(f.stage.dataset.sceneMode=e)}function te(e,t){let n=e===`waiting`&&t?`waiting-ready`:e;u.srcset=so(n,!0),d.src=so(n)}function ne(){let e=_;_=void 0,e?.()}function re(){if(h)return;h=!0,g=!1,o.value=`static`,ee(`static`);let e=p;p=void 0,e?.dispose(),delete l.dataset.roomModel,f?.onStatic?.(),ne()}function ie(){h||(s.textContent=`暫時未能顯示 3D，已轉用靜態場景。你可以繼續練習。`,re())}function ae(){if(f&&f.stage.isConnected){if(g&&f.name===`campus`)p&&(p.dispose(),p=void 0,delete l.dataset.roomModel),ee(`static`);else if(h)ee(`static`),f.onStatic?.();else if(p)try{p.present(l,f.name,{...f,fullScreen:!0}),h||ee(`live`)}catch{ie()}else m||=t().then(({createSceneWorld:e})=>{h||g&&f?.name===`campus`||(p=e(ie),ae())}).catch(ie).finally(()=>{m=void 0})}}return{show:function(e,t={}){let n=e.querySelector(`[data-campus-stage]`);if(!n)return;let r=t.name||n.dataset.campusStage,i=n.querySelector(`.campus-picture`);f?.stage!==n&&f&&delete f.stage.dataset.sceneMode,c.dataset.campusScene=r,te(r,t.ready),i.setAttribute(`aria-label`,oo[r]),f={...t,stage:n,name:r},ae()},setReady(e){f&&(f.ready=e,f.name===`waiting`&&te(f.name,e)),p?.setReady(e)},play(e,t){return!p||h||i.matches?!1:(_=t,p.play(e,ne)?!0:(_=void 0,!1))},skip(){p?.cancel(),ne()},cancel(){p?.cancel(),_=void 0}}}(),nc,A,j=function({refresh:e,halt:t,running:n,resume:r,onLevel:i,device:a=globalThis,analyze:o=ci}){let s;function c(e){if(clearTimeout(e.timeout),e.coach){try{s===e?e.stats=e.coach.finish():e.coach.cancel()}catch{}e.coach=void 0}for(let t of e.stream?.getTracks()??[])t.stop();e.stream=void 0}function l(){if(!s)return;let e=s;s=void 0,t();try{e.recorder?.state===`recording`&&e.recorder.stop()}catch{}finally{c(e),e.draft.mic=e.draft.clip?`review`:`ready`}}function u(t,n){s===t&&(l(),t.draft.micError=n,e(`[data-action="record"]`))}function d(n){let r=s;if(r){if(!r.recorder)l(),e(),n?.();else if(n&&(r.afterSave??=n),r.draft.mic!==`stopping`&&r.recorder.state===`recording`){r.draft.mic=`stopping`,t();try{r.recorder.stop()}catch{return u(r,`未能完成錄音，請重試或切換打字。`)}c(r),s===r&&e()}}}return{start:async function(l){if(s)return;if(l.micError=``,!a.MediaRecorder||!a.navigator?.mediaDevices?.getUserMedia){l.micError=`目前環境未能錄音。請用 HTTPS 或本機預覽，亦可切換打字。`,e(`[data-action="record"]`);return}a.speechSynthesis?.cancel();let f=n(),p=s={draft:l,chunks:[]};l.mic=`requesting`,t(),e();try{if(p.stream=await a.navigator.mediaDevices.getUserMedia({audio:!0}),s!==p)return c(p);let n=p.recorder=new a.MediaRecorder(p.stream);n.addEventListener(`dataavailable`,e=>{e.data.size&&s===p&&p.chunks.push(e.data)}),n.addEventListener(`error`,()=>u(p,`錄音中斷，請重試或切換打字。`)),n.addEventListener(`stop`,()=>{if(c(p),s===p){if(!p.chunks.length)return u(p,`未有錄到聲音。請再試一次。`);s=void 0,l.clip=new Blob(p.chunks,{type:n.mimeType||p.chunks[0].type}),l.voice=p.stats,l.mic=`review`,t(),e(p.afterSave?void 0:`[data-action="record"]`),p.afterSave?.()}}),n.start(),l.mic=`recording`,r({wasRunning:f,retake:!!l.clip})||(p.timeout=setTimeout(()=>{s===p&&d()},9e4));try{p.coach=o(p.stream,i)}catch{}e(`[data-action="stop-record"]`)}catch(e){u(p,[`NotAllowedError`,`SecurityError`].includes(e.name)?`未能取得咪高峰權限。請允許後重試，或切換打字。`:`暫時無法使用咪高峰。請檢查裝置，或切換打字。`)}},stop:d,cancel:l,get busy(){return!!s}}}({onLevel:function(e){let t=globalThis.document?.getElementById(`voice-meter`);t&&Number.isFinite(e)&&(t.parentElement.hidden=!1,t.value=Math.sqrt(ii(e*3)))},refresh:e=>l_(k.open?void 0:e),running:()=>L.running,halt:()=>Q(),resume:function({wasRunning:e,retake:t}){let n=S.style===`timed`,r=O.querySelector(`#speech-status`);return r&&(r.textContent=``),(n||e)&&L.start(m(S),n&&t),n}}),M=new Map,rc=new URLSearchParams(location.search),N=ie(rc),ic=rc.get(`shared`)===`1`||rc.has(`lesson`),P,F=ic,ac=new Map,I=new Map,oc;function sc(){ac.clear(),I.clear(),P=oc=void 0,Object.assign(S,{style:`standard`,timeLimit:void 0,retry:null,round:0,short:null})}var cc=[],L=it({onChange:a1,onExpire:function(){let e=O.querySelector(`#speech-status`);S.style===`timed`?(j.busy&&j.stop(),e&&(e.textContent=r1)):e&&A?.mic===`recording`&&(e.textContent=i1)}}),lc,uc=3e3,dc=2,el=new Map,R,tl,nl={year:``,autoYear:!1,institution:``,subject:``,level:``,funding:``,interview:``,search:``,byJob:!1,job:``,browse:!1,page:1},z={...nl},B=[],V,rl=0;function il(){B.length=0,z.byJob=!1,z.job=``,z.browse=!1}function al(){let e=O.querySelector(`#career-tray`);e&&(e.innerHTML=V?.comparisonTray(B)??``)}function ol(e){$(`畢業出路`,V.profileView(e,B,z.job.trim()),!0)}function sl(){if(!B.length)return k.close();$(`比較課程出路`,V.comparisonView(B),!0)}function cl(e){k.open&&k.close(),Object.assign(z,{job:e,byJob:!0,page:1,browse:!1}),q=null,ip(),ap(O.querySelector(`#occupation`))}async function ll(e){if(![0,dl].includes(S.page))return;let t=e.dataset,n=++rl,r=O.querySelector(`#career-status`);if(!V){if(!r)return;r.textContent=`正在載入職業資料…`;try{V=await ct(()=>import(`./career-view-Dx1dzggl.js`),__vite__mapDeps([3,4,5]),import.meta.url)}catch{if(!e.isConnected||n!==rl||k.open!==k.contains(e))return;let t=`暫時未能載入職業資料，請檢查連線後重新整理。其他練習仍可使用。`;k.open?$(`畢業出路`,`<p role="alert">`+t+`</p>`):r.textContent=t;return}r.textContent=``}if(!e.isConnected||n!==rl||k.open!==k.contains(e))return;if(t.careers!==void 0)return ol(Number(t.careers));if(t.careerRelated!==void 0)return Object.assign(z,nl,{year:z.year}),cl(t.careerRelated);if(t.careerMode!==void 0){if(t.careerMode===`close`)return Object.assign(z,{byJob:!1,job:``,page:1}),q=null,ip();let e=``;return t.careerMode===`use-query`&&(e=ua(z.search).withoutYear,z.search=``,z.autoYear=!1),cl(e)}if(t.job!==void 0)return cl(t.job);if(t.careerList!==void 0){let e=ua(z.search),t=K().filter(t=>da(t,e));return $(`職業一覽`,V.jobList(t),!0)}if(t.careerWiden!==void 0){let e=z.job;return Object.assign(z,nl),cl(e)}if(t.careerStart!==void 0){let e=V.careerLesson(Number(t.careerStart),Number(t.occupation),k.querySelector(`#career-lang`).value);return e?nd(e):void 0}if(t.careerClear!==void 0)return B.length=0,al(),ap(O.querySelector(`#catalog-search`));if(t.careerCompare!==void 0)return sl();let i=Number(t.careerToggle??t.careerRemove);if(!v[i])return;let a=R?.closest(`#career-tray`),o=B.indexOf(i);if(o>=0?B.splice(o,1):t.careerToggle!==void 0&&B.length<2&&B.push(i),al(),a&&(R=O.querySelector(`#career-tray button`)??O.querySelector(`#catalog-search`)),t.careerRemove!==void 0)return B.length||(R=O.querySelector(`#catalog-search`)),sl();let s=k.querySelector(`#career-lang`).value;ol(i),k.querySelector(`#career-lang`).value=s,k.querySelector(`[data-career-toggle]`).focus()}var ul=15,dl=7,eu=8,tu=3,nu=5e3,ru=g.map(function(e){return JSON.stringify([e.institution,e.code||e.title,...e.archived?[e.year||`unknown`]:[]])}),iu=new Map(ru.map((e,t)=>[e,t])),H=new Map,au=!0,U=[],ou=!0,su=null,cu;function lu(){if(F)return[];if(!ou)return U;try{let e=JSON.parse(localStorage.getItem(`interview.recentCourses.v1`)??`[]`);if(Array.isArray(e))return[...new Set(e.filter(e=>iu.has(e)))].slice(0,tu)}catch{}return U}function uu(e){if(F)return;let t=ru[e],n=lu();if(U=[t,...n.filter(e=>e!==t)].slice(0,tu),ou&&n[0]!==t)try{localStorage.setItem(to,JSON.stringify(U))}catch{ou=!1}}function du(e){let t;try{t=localStorage,e.length?t.setItem(to,JSON.stringify(e)):t.removeItem(to)}catch{if(t)return!1}return U=e,!0}function W(e){let t={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`};return String(e).replace(/[&<>"']/g,e=>t[e])}function ed(){let e=no+ru[S.course],t=H.get(e);if(au&&!F)try{t=JSON.parse(localStorage.getItem(e))??t}catch{}S.round=dt(t?.round);let n=r(S.course,S.lang,S.round);S.draw=l(n,t,S.lang);let i=Object.fromEntries(Object.entries(S.draw).map(([e,t])=>[e,t.id]));if(i.round=S.round,H.set(e,i),au&&!F)try{localStorage.setItem(e,JSON.stringify(i))}catch{au=!1}}function td(t){return ad(()=>{j.cancel(),M.clear(),sc(),A=void 0,Object.assign(S,{course:t,draw:null,groupTask:null,lang:e(g[t]),venue:``,answers:new Map,index:0,queue:null,selfReview:[!1,!1]}),Z(2)})}function nd(e){return ad(()=>{rd(),P={role:0,values:[[``,``],[``,``]]},Object.assign(S,e,{venue:``}),Z(5)})}function rd(){j.cancel(),M.clear(),sc(),A=void 0,Object.assign(S,{draw:null,groupTask:null,answers:new Map,index:0,queue:null,selfReview:[!1,!1]})}function id(){return P?.values.some(e=>e.some(e=>e.trim()))||I.size>0||!!S.retry||[...S.answers.values()].some(e=>![`skip`,`pending`].includes(e.mode))||[...M.values()].some(ao)||S.page===5&&(ao(A)||j.busy)}function ad(e){if(!id())return e();tl=e,$(`清除作答紀錄？`,`<p>繼續會清除本局答案、草稿、錄音、自評同觀察表。</p>
    <div class="actions end"><button class="quiet" data-action="close">留低回顧</button>
      <button class="cta" data-action="confirm-exit">清除並繼續</button></div>`)}function od(e,t,n=``){return`<header class="screen-head"><p class="eyebrow">${e}</p><h1>${t}</h1>${n?`<p class="sub">${n}</p>`:``}</header>`}function sd(e,t,n=`cta`){return`<button class="${n}" data-step="${e}">${t}</button>`}function G(e,t,n){return`<option value="${W(e)}" ${e===n?`selected`:``}>${W(t)}</option>`}function cd(e){return[e.institution,e.code].filter(Boolean).map(W).join(` · `)}function ld(e,t){let n=new Map;for(let r of e){let e=r[t];n.has(e)||n.set(e,[]),n.get(e).push(r)}return[...n.entries()].sort(([e],[t])=>e.localeCompare(t,`zh-HK`))}function ud(){return!!(z.year||z.institution||z.subject||z.level||z.funding||z.interview)}function K(e){let{institution:t,subject:n,level:r,funding:i}=z;return v.filter(a=>st(a,z.year)&&(e===`institution`||!t||a.institution===t)&&(e===`subject`||function(e,t){return!t||t===`area:`+e.area||t===`subject:`+e.subject}(a,n))&&(e===`level`||!r||a.level===r)&&(e===`interview`||ca(a,z.interview))&&(e===`funding`||!i||a.fundingInfo.type===i))}function dd(){let e=new Map(ld(K(`subject`),`area`));return G(``,`所有學科`,z.subject)+lt.map(t=>{let n=e.get(t);return n?`<optgroup label="${W(t)}">
      ${G(`area:`+t,`全部${t} · ${n.length}`,z.subject)}
      ${ld(n,`subject`).map(([e,n])=>e===t?``:G(`subject:`+e,`${e} · ${n.length}`,z.subject)).join(``)}
    </optgroup>`:``}).join(``)}function ef(){let e=K(`funding`);return G(``,`所有資助類別`,z.funding)+Object.entries(a).map(([t,n])=>{let r=e.filter(e=>e.fundingInfo.type===t).length;return r?G(t,`${n} · ${r}`,z.funding):``}).join(``)}function tf({type:e,label:t}){return`<span class="funding-badge" data-funding="${e}">${W(t)}</span>`}function nf({fundingInfo:e,fundingNote:t}){return`<p class="funding-details hint">${tf(e)} ${W(e.detail)}</p>${t?`<p class="hint year-note">${W(t)}</p>`:``}`}function rf(e,t){return`<button class="course" data-start-course="${e.index}" aria-label="${W(e.title)} · ${cd(e)} · ${W(e.fundingInfo.label)} · ${W(d(e))} · ${W(e.interviewLabel)} · 開始模擬面試">
    ${tf(e.fundingInfo)}
    <strong>${W(e.title)}</strong>
    <small>${t}</small>
    <span class="course-cohort">${W(d(e))} · ${W(e.interviewLabel)}</span>
    ${e.fundingNote?.includes(`須獲評審批准`)?`<small>轉辦須獲評審批准，請先核實</small>`:``}
    <span class="course-arrow" aria-hidden="true">→</span>
  </button>`}function af(e){let{index:t}=e,r=[e.institution,e.subject,e.level,e.code].filter(Boolean).map(W).join(` · `);return`<article class="course-tile" style="--stripe:${n[t].color}">
    ${rf(e,r)}
    ${z.job.trim()?`<p class="career-match">相關職業 · `+V.matchRoles(t,z.job).map(e=>W(e.title)+(e.gated?`（核對資格）`:``)).join(`、`)+`</p>`:``}
    <div class="tile-actions">
      <button class="back small tile-link" data-library="${t}" aria-label="${W(e.title)} · ${cd(e)} · ${W(d(e))} · 課程詳情及題庫">詳情及題庫 <span aria-hidden="true">↗</span></button>
      <button class="back small tile-path" data-careers="${t}" aria-label="${W(e.title)} · 畢業出路">畢業出路</button>
      ${ln(t)}
    </div>
  </article>`}function of(e){if(!z.browse&&!ud()&&!e.terms.length&&!e.year&&!z.job.trim())return`<p class="hint catalog-count" id="catalog-count" role="status">共 ${K().length} 個選項。<button type="button" class="path-text" data-browse-all>瀏覽全部課程 →</button></p>`;let t=z.job.trim(),n=e.withoutYear.toUpperCase().replace(/^JS[ -]+/,`JS`),r=K().filter(n=>da(n,e)&&(!t||V.matchRoles(n.index,t).length)).sort((e,t)=>Number(t.code===n)-Number(e.code===n)||e.title.localeCompare(t.title,`zh-HK`)||e.institution.localeCompare(t.institution,`zh-HK`)),i=Math.ceil(r.length/ul);z.page=Math.min(z.page,Math.max(1,i));let a=(z.page-1)*ul,o=r.slice(a,a+ul);return`<p class="hint catalog-count" id="catalog-count" tabindex="-1" role="status">${r.length?`共 ${r.length} 個課程${i>1?` · 顯示 ${a+1}–${a+o.length}`:``}`:`搵唔到符合嘅課程，試吓改關鍵字。`}</p>
  ${!r.length&&t&&!uf(e)?`<div class="no-path">
    <button class="outline small" data-career-list>瀏覽職業一覽</button>
    ${ud()||z.search?`<button class="outline small" data-career-widen>只按職業搜尋</button>`:``}</div>`:``}
  ${!r.length&&!t&&e.terms.length&&!uf(e)?`<button class="outline small" data-career-mode="use-query">改按職業搜尋</button>`:``}
  ${!r.length&&ud()&&e.terms.length&&!uf(e)?`<button class="outline small" data-catalog-query="clear-filters">只按關鍵字搜尋</button>`:``}
  ${o.length?`<div class="courses">${o.map(af).join(``)}</div>`:``}
  ${i>1?`<nav class="catalog-pagination" aria-label="課程分頁">
    <button class="outline small" data-catalog-page="${z.page-1}" ${z.page===1?`disabled`:``}>← 上一頁</button>
    <span class="hint">第 ${z.page}／${i} 頁</span>
    <button class="outline small" data-catalog-page="${z.page+1}" ${z.page===i?`disabled`:``}>下一頁 →</button>
  </nav>`:``}`}var q=null;function sf(){return q??!(z.search.trim()||z.byJob)}function cf(){let e=sf(),t=O.querySelector(`[data-action="toggle-filters"]`);t.setAttribute(`aria-expanded`,String(e)),t.textContent=e?`收起篩選`:`更多篩選`,O.querySelector(`.catalog-hints`).hidden=!!z.search.trim()||z.byJob;let n=O.querySelector(`.job-hints`);n&&(n.hidden=!!z.job)}function lf(){let e=K(`interview`),t=Object.entries(oa).map(([t,n])=>{let r=e.filter(e=>ca(e,t)).length;return r?G(t,`${n} · ${r}`,z.interview):``}).join(``);return`<div class="catalog-filter-header">
      <div class="catalog-field cohort-field">
        <label for="catalog-year">收生學年</label>
        <select id="catalog-year" class="select" data-catalog-filter="year" aria-describedby="catalog-guidance">
          ${[[``,`每項最新記錄（跨學年）`],...ea.map(e=>[e,e]),[`unknown`,`學年待核實`]].map(([e,t])=>G(e,t,z.year)).join(``)}
        </select>
      </div>
      <button type="button" class="outline small" data-action="toggle-filters" aria-controls="catalog-advanced" aria-expanded="${sf()}">${sf()?`收起篩選`:`更多篩選`}</button>
    </div>
    <div class="catalog-filters" id="catalog-advanced">
      <div class="catalog-field">
        <label for="catalog-funding">資助類別</label>
        <select id="catalog-funding" class="select" data-catalog-filter="funding">
          ${ef()}
        </select>
      </div>
      <div class="catalog-field">
        <label for="catalog-institution">院校</label>
        <select id="catalog-institution" class="select" data-catalog-filter="institution">
          ${G(``,`所有院校`,z.institution)+ld(K(`institution`),`institution`).map(([e,t])=>G(e,`${e} · ${t.length}`,z.institution)).join(``)}
        </select>
      </div>
      <div class="catalog-field">
        <label for="catalog-subject">細分學科</label>
        <select id="catalog-subject" class="select" data-catalog-filter="subject">
          ${dd()}
        </select>
      </div>
      <div class="catalog-field">
        <label for="catalog-level">課程程度</label>
        <select id="catalog-level" class="select" data-catalog-filter="level">
          ${function(){let e={學士:0,副學士:1,高級文憑:2},t=ld(K(`level`),`level`).sort(([t],[n])=>(e[t]??3)-(e[n]??3));return G(``,`所有程度`,z.level)+t.map(([e,t])=>G(e,`${e} · ${t.length}`,z.level)).join(``)}()}
        </select>
      </div>
      <div class="catalog-field">
        <label for="catalog-interview">面試安排（按名錄）</label>
        <select id="catalog-interview" class="select" data-catalog-filter="interview" aria-describedby="catalog-guidance">
          ${G(``,`所有安排`,z.interview)}${t}
        </select>
      </div>
    </div>
    <p class="hint" id="catalog-guidance">${z.year?`只顯示所選學年已有記錄。`:`每項只顯示最新記錄。`}面試安排以院校通知為準。</p>`}function uf(e){return e.unsupported||e.years.length>1||e.year&&e.year!==z.year}function df(e){let t=e=>e===`unknown`?`學年待核實`:W(e);if(uf(e))return`<span>${e.unsupported?`名錄未收錄搜尋中嘅學年。`:e.years.length>1?`每次只可以搜尋一個學年。`:`搜尋嘅 ${t(e.year)} 同已選嘅 ${t(z.year)} 唔一致。`}</span>${(e.unsupported?ea:e.years).map(e=>`<button data-catalog-query="year:${W(e)}" data-year-switch="${W(e)}">切換至 ${t(e)}</button>`).join(``)}
      <button data-catalog-query="keep-year">移除搜尋中嘅學年</button>`;let n=[];z.autoYear&&n.push(`已按搜尋切換至 ${t(e.year)}，移除學年字眼可返回最新記錄。`);for(let t of e.terms)t.alias&&n.push(`「${t.alias}」按學銜「${t.title}」搜尋。`),t.practice===`group`&&n.push(`模擬練習，非院校安排。<button data-catalog-query="group-official">只看小組面試課程</button>`),t.interview===`group`&&n.push(`名錄列明設小組面試。<button data-catalog-query="group-practice">不限課程練小組討論</button>`);return[...new Set(n)].join(` `)}function ep(){let e=ua(z.search);return rp(e),`<div class="panel catalog-picker">
    <div class="catalog-header">
      <h2 id="catalog-heading" tabindex="-1">揀課程開始面試</h2>
      <button class="back small" data-action="reset-catalogue" ${ud()||z.search||z.byJob||z.browse?``:`disabled`}>重設篩選</button>
    </div>
    <div class="path-line search-header">
      <label for="catalog-search">搜尋課程</label>
      <button type="button" class="path-text" data-career-mode="${z.byJob?`close`:`open`}" aria-expanded="${z.byJob}">
        ${z.byJob?`移除職業條件`:`按職業搵課程`} <span aria-hidden="true">${z.byJob?`−`:`＋`}</span></button>
    </div>
    <div class="catalog-field catalog-search">
      <input type="search" id="catalog-search" data-catalog-search value="${W(z.search)}" placeholder="例如 PolyU護理、港大社工、JS3648" aria-describedby="catalog-query-note catalog-count" enterkeyhint="search">
    </div>
    <p role="status" class="hint" id="career-status"></p>
    ${z.byJob?V.jobSearch(z.job):``}
    <div class="catalog-hints" role="group" aria-label="搜尋例子" ${z.search.trim()||z.byJob?`hidden`:``}>
      <span>試吓</span>
      ${[`理大 護理`,`SSSDP ${ea.at(-1)}`,`小組面試`].map(e=>`<button data-catalog-query="${W(e)}">${W(e)}</button>`).join(``)}
    </div>
    <div id="catalog-controls">${lf()}</div>
    <div id="catalog-query-note" class="hint" role="status">${df(e)}</div>
    </div>
    <div id="career-tray">${V?.comparisonTray(B)??``}</div>
    <div id="catalog-results">${of(e)}</div>`}function tp(){return`<div class="course-directory" data-course-directory>
    ${ep()}
  </div>`}function np(e,t=!1){let n=eo(v,z,e);Object.assign(z,n,{year:e,autoYear:t,page:1})}function rp(e){if(z.year&&!z.autoYear)return!1;let t=e.years.length===1&&!e.unsupported?e.year:``;return t!==z.year&&(np(t,!!t),!0)}function ip(e){let t=O.querySelector(`[data-course-directory]`);t.innerHTML=ep();let n=e&&t.querySelector(`[data-catalog-filter="${e}"]`);ap(n?.getClientRects().length?n:t.querySelector(`#catalog-search`))}function ap(e){if(!e)return;e.focus({preventScroll:!0});let t=e.getBoundingClientRect();(t.top<4||t.bottom>innerHeight-4)&&e.scrollIntoView({block:`center`})}var op;document.addEventListener(`click`,e=>{if(![0,dl].includes(S.page)||k.open)return;let t=e.target.closest(`.course-tile button`);if(!t)return;let n=t.closest(`.course-tile`);op={index:Number(n.querySelector(`[data-start-course]`).dataset.startCourse),recent:!!n.closest(`.recent-courses`),button:[...n.querySelectorAll(`button`)].indexOf(t),scroll:window.scrollY}},!0);function sp(){if(!op)return;let{index:e,recent:t,button:n,scroll:r}=op;op=null;let i=t?`#recent-practices`:`#catalog-results`,a=O.querySelector(`${i} [data-start-course="${e}"]`)?.closest(`.course-tile`);a&&(window.scrollTo(0,r),ap(a.querySelectorAll(`button`)[n]))}function cp(e){let t=ua(z.search);if(e.startsWith(`year:`)){let n=e.slice(5);if(!ea.includes(n)&&n!==`unknown`)return;np(n),z.search=t.withoutYear}else e===`group-practice`||e===`group-official`?(z.search=function(e,t){let n=t?`練習小組討論`:`小組面試`;return e.normalize(`NFKC`).replace(/練習小組討論|設小組面試|小組面試|小組討論|\bgroup[ -]+(?:discussion|interview)\b/gi,n)}(z.search,e===`group-practice`),e===`group-practice`&&(z.interview=``)):e===`keep-year`?z.search=t.withoutYear:e===`clear-filters`?Object.assign(z,nl,{search:z.search,byJob:z.byJob,job:z.job}):z.search=e;q=null,z.page=1,ip()}function lp(e,t){e===`year`?(t||(z.search=ua(z.search).withoutYear),np(t)):e?Object.assign(z,{[e]:t,page:1}):(q=null,Object.assign(z,nl)),ip(e)}function up(){let e=ua(z.search);rp(e)&&(O.querySelector(`#catalog-controls`).innerHTML=lf()),O.querySelector(`.catalog-hints`).hidden!==(!!z.search.trim()||z.byJob)&&(q=null),cf(),O.querySelector(`#catalog-query-note`).innerHTML=df(e),O.querySelector(`[data-action="reset-catalogue"]`).disabled=!ud()&&!z.search&&!z.byJob&&!z.browse,O.querySelector(`#catalog-results`).innerHTML=of(e)}function dp(e,t){return`<label class="library-language">切換課程
    <select class="select" data-field="${t}" data-course-switcher>
      ${ld(v.filter(t=>st(t,z.year)||t.index===e),`institution`).map(([t,n])=>`<optgroup label="${W(t)}">
        ${n.map(t=>G(t.index,[t.title,t.code,t.fundingInfo.label,d(t)].filter(Boolean).join(` · `),e)).join(``)}
      </optgroup>`).join(``)}
    </select>
  </label>`}function em(e){return e?.length?`<section class="library-bank published-examples">
    <h3>院校公開甄選資料</h3>
    ${e.map(e=>`<div class="library-question">
      <p class="hint">${W(e.context)}</p>
      ${e.items.map(e=>`<p lang="${e.lang||`zh-HK`}">${W(e.text)}</p>`).join(``)}
      <a class="official-link" href="${W(e.url)}" target="_blank" rel="noopener noreferrer">${W(e.label)} ↗</a>
    </div>`).join(``)}
  </section>`:``}function tm(e,t=`outline small`){return`<button class="${t}" data-admissions="${e}">查看 DSE 入讀要求</button>`}function nm(e){if(!e.review)return``;let{reviewed:t,scope:n,note:r}=e.review;return`<p class="note admission-review"><strong>${W(n)}</strong><br>${W(r)}<br>查閱日期 <time>${t}</time> · 名錄${W(d(e))}</p>`}function rm(e){let t=v[e];return`<div class="library-actions" role="group" aria-label="${W(t.title)} · ${W(d(t))}">
    <button type="button" class="cta small" data-start-course="${e}">開始這個課程</button>
    ${ln(e)}
  </div>`}function im(t,n,r,i=0){let a=e(g[t]);return`<button class="outline small" data-practise-this="${t}" data-topic="${n}" data-set="${r}" data-round="${i}">
    直接練這題 · ${ae(a,n)===`en`?`英文`:a===`cmn`?`普通話`:`廣東話`} →</button>`}function am(n){let i=g[n],a=t[n];if(!i||!a)return;let{area:o,subject:s}=v[n],l=e(i),u=r(n,l),f=[u,r(n,l,1),r(n,l,2)],p=k.open;$(`院校資料及題庫`,`
    ${dp(n,`library-course`)}
    <article class="admission-card">
      <p class="admission-school">${cd(i)}</p>
      <h3>${W(i.title)}</h3>
      <p class="course-cohort">${W(d(i))} · ${W(v[n].interviewLabel)}</p>
      ${rm(n)}
      <button class="outline small library-careers" data-careers="${n}">畢業出路及升學方向 →</button>
      ${nf(i)}
      <p class="hint">${[o,s===o?``:s,a.duration,i.route].filter(Boolean).map(W).join(` · `)}</p>
      ${a.modules?.length?`<h4>官方課程單元</h4><ul class="list admission-notes">
        ${a.modules.map(([e,t])=>`<li>${W(e)} <span class="hint" lang="en">· ${W(t)}</span></li>`).join(``)}
      </ul>`:``}
      <h4>${W(a.focusLabel||`課程重點`)}</h4>
      <ul class="list admission-notes">${a.subjects.map(e=>`<li>${W(e)}</li>`).join(``)}</ul>
      <h4>面試資料</h4><p class="hint">${ca(v[n],`unknown`)?`名錄未有確定面試安排，請向院校核實。下方題庫只供模擬練習。`:W(a.interview)}</p>
      ${nm(i)}
      <div class="admission-entry">${tm(n)}</div>
      <ul class="admission-sources" aria-label="官方資料">
        ${i.sources.map(([e,t])=>`<li><a href="${W(t)}" target="_blank" rel="noopener noreferrer">${W(e)} ↗</a></li>`).join(``)}
      </ul>
    </article>
    ${em(a.publicExamples)}
    <section class="library-bank">
      <h3>模擬題庫</h3>
      <p class="hint">模擬練習語言為${oe[l]}，實際面試語言以院校通知為準。標準面試每局自動抽題，追問會跟返本局嘅主問題同作答。</p>
      ${c.map(e=>{let t=ns(e),r=u.map(({questions:n})=>n[e]||n[t].openFollow),i=ae(l,e),a=i===`en`,s=a?`en`:`zh`;if(e===`evidence`||e===`collaboration`){let t=e===`evidence`;return`<details class="library-set">
            <summary>${C(e,n)} · 3 組${t?`材料`:`情境`}</summary>
            ${f.map((r,a)=>{let c=r[0].questions[e],u=!t&&!c.activity?_(o,i,a):null;return`<h4>情境 ${a+1}</h4>
              ${t?ng(c.material,i):c.activity?X(c.activity,i):``}
              ${[...new Map(r.map(t=>[t.questions[e][s],t])).values()].slice(0,t?2:1).map(t=>om(t.questions[e],l===`cmn`)+(u?``:im(n,e,t.id,a))).join(``)}
              ${u?X(u.activity,i)+om(u,l===`cmn`)+im(n,e,r[0].id,a):``}`}).join(``)}
          </details>`}let c=[...new Map(r.map(e=>[e[s]+(e.activity?.brief?.[+!!a]||``),e])).values()];return`<details class="library-set">
          <summary>${C(e,n)} · ${c.length} 條${t?`追問例子`:`題目`}</summary>
          ${c.map(a=>(a.activity?.kind===`group`?X(a.activity,i):``)+om(a,l===`cmn`)+(t?``:im(n,e,u[r.indexOf(a)].id))).join(``)}
        </details>`}).join(``)}
    </section>`,!0),p&&k.querySelector(`[data-course-switcher]`).focus()}function om(e,t){return`<div class="library-question">
    <p lang="${t?`cmn-Hant`:`zh-HK`}">${W(e.zh)}</p>
    ${t?``:`<p lang="en">${W(e.en)}</p>`}
  </div>`}function sm(e){let t=g[e];if(!t)return;let n=k.open;$(`真實課程 DSE 入讀要求`,`
    <p class="admission-context">資料適用於本地 HKDSE 申請人。個別資格及計分方法請參閱院校官方資料。</p>
    ${dp(e,`admission-course`)}
    <article class="admission-card" aria-label="${W(t.title)}">
      <header>
        <p class="admission-school">${cd(t)}</p>
        <h3>${W(t.title)}</h3>
        ${nf(t)}
        <p class="hint">${[d(t),t.route].filter(Boolean).map(W).join(` · `)}</p>
      </header>
      ${rm(e)}
      <button class="outline small library-careers" data-careers="${e}">畢業出路及升學方向 →</button>
      <button class="back small" data-library="${e}">院校資料及題庫</button>
      <h4>HKDSE 最低科目要求</h4>
      ${t.requirements.length?`<dl class="admission-levels">
        ${t.requirements.map(([e,t])=>`<div><dt>${W(e)}</dt><dd>${W(t)}</dd></div>`).join(``)}
      </dl>`:`<p class="hint">最低科目要求待核實。名錄未收錄完整科目等級，請按下方官方來源核對指定選修及認可資格。</p>`}
      ${nm(t)}
      <ul class="list admission-notes">${t.notes.map(e=>`<li>${W(e)}</li>`).join(``)}</ul>
      ${t.history?`<aside class="admission-history">
        <h4>${t.history.year} 實際收生成績</h4>
        <p><strong class="admission-score">${t.history.score}</strong> <span>平均分</span></p>
        <p class="hint">${t.history.method}</p>
      </aside>`:``}
      <p class="hint admission-disclaimer">達到最低要求後，仍須經院校甄選。歷屆收生成績及計分方法以院校公布為準。</p>
      <ul class="admission-sources" aria-label="官方資料">
        ${t.sources.map(([e,t])=>`<li><a href="${W(t)}" target="_blank" rel="noopener noreferrer">${W(e)} ↗</a></li>`).join(``)}
      </ul>
    </article>`,!0),n&&k.querySelector(`[data-course-switcher]`).focus()}function cm(){let e=lu();return e.length?`<section class="recent-practices" aria-labelledby="recent-heading">
    <div class="recent-header">
      <h2 id="recent-heading">最近練過</h2>
      <button class="back small" data-action="clear-recent-courses">清除最近課程</button>
    </div>
    <div class="courses recent-courses">${e.map(e=>{let t=iu.get(e),r=v[t];return`<div class="course-tile" style="--stripe:${n[t].color}">
        ${rf(r,cd(r))}
        <button class="back small recent-remove" data-action="remove-recent-course" data-recent-course-id="${W(e)}"
          aria-label="移除 ${W(r.title)} · ${cd(r)} · ${W(d(r))} 嘅紀錄">移除</button>
      </div>`}).join(``)}</div>
  </section>`:``}function lm(){let e=O.querySelector(`#recent-practices`);e&&(e.innerHTML=cm())}function J(e){let t=O.querySelector(`#recent-status`);if(!t)return;let n=O.querySelector(`#recent-undo`);return t.textContent=e,n.hidden=!su,su?n:t}function Y(){clearTimeout(cu),cu=void 0,su=null}function um(){let e=document.activeElement?.id===`recent-undo`;Y(),J(``),e&&O.focus({preventScroll:!0})}function dm(){return ic?`學校共用入口已啟用。重新整理後仍不會讀取或寫入最近課程和抽題紀錄。`:F?`本分頁暫停讀寫最近課程及抽題紀錄。重載後模式會重設。`:`本機只記住課程及抽題編號。`}function eh(){il(),ip(),Y(),H.clear(),U=[];let e=!0;try{ro(localStorage)}catch{e=!1}lm(),J(e?`已清除本機所有面試見課程及抽題紀錄。`:`已清除分頁紀錄，但未能確認本機儲存。請檢查瀏覽器網站資料。`)?.focus()}function th(){let{slot:e,schoolDocument:t}=lo(),{englishTitle:n,code:r}=uo();return`<article class="interview-email" lang="en-HK">
    <header class="email-header">
      <p class="email-simulation">Simulated email</p>
      <h2>Invitation to an Admissions Interview${r?` · `+W(r):``}</h2>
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
      <dt>Programme</dt><dd>${W(n)}</dd>
      <dt>Date</dt><dd><time datetime="07-15">15 July</time></dd>
      <dt>Check-in time</dt><dd><time datetime="${e.checkIn}">${e.checkIn}</time> (Hong Kong time)</dd>
      <dt>Interview time</dt><dd><time datetime="${e.start}">${e.start}</time> (Hong Kong time)</dd>
      <dt>Venue</dt><dd>Reception desk outside Room ${e.room}, Block ${e.block}, Teaching Building</dd>
      <dt>Interview language</dt><dd>${{mixed:`Cantonese and English`,yue:`Cantonese`,en:`English`,cmn:`Putonghua`}[S.lang]}</dd>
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
  </article>`}function nh({block:e,room:t}){return`${e} 座 ${t} 室`}function rh(e){let t=el.get(e)??17;return el.set(e,t+dc+1),{block:e,number:t,issuedAt:performance.now()}}function ih({block:e,number:t,issuedAt:n}){let r=Math.max(0,performance.now()-n),i=Math.max(0,dc-Math.floor(r/uc));return{current:e+String(t-i).padStart(3,`0`),ticket:e+String(t).padStart(3,`0`),remaining:i,delay:uc-r%uc}}function ah({current:e,ticket:t,remaining:n},r){return n?`現正叫號 ${e}。你嘅候考號碼係 ${t}，前面仲有 ${n} 位。`:`${t}，輪到你喇。請到 ${nh(r)} 面試。`}function oh(e,t){let n={en:`Good to meet you. Please come in and take a seat. I’m Ms Lee, and this is my colleague Mr Chan.`,cmn:`你好，請進來坐。我姓李，旁邊是陳老師。我們先請你介紹自己。`,yue:`你好，請入嚟坐。我姓李，旁邊係陳老師。我哋會先請你介紹自己。`},r={en:`en`,cmn:`cmn-Hant`,yue:`zh-HK`};return`<p class="hint">面試場次 <time datetime="${e.start}">${e.start}</time> · ${nh(e)}</p>
    <dl class="waiting-board" data-ready="${!t.remaining}">
      <div class="waiting-current"><dt>現正叫號</dt><dd data-current-call>${t.current}</dd></div>
      <div class="waiting-ticket"><dt>你嘅候考號碼</dt><dd>${t.ticket}</dd></div>
    </dl>
    <p class="waiting-status" role="status" aria-atomic="true" data-call-status>${ah(t,e)}</p>
    <p class="note" data-door-greeting lang="${r[S.lang]||r.yue}" ${t.remaining?`hidden`:``}>${n[S.lang]||n.yue}</p>
    <button class="cta waiting-entry" data-action="enter" ${t.remaining?`disabled`:``}>入場 →</button>`}function sh(){if(S.page!==4||!S.queue)return;let e=ih(S.queue),t=O.querySelector(`[data-current-call]`);t.textContent!==e.current&&(t.textContent=e.current,O.querySelector(`[data-call-status]`).textContent=ah(e,lo().slot)),e.remaining?lc=setTimeout(sh,e.delay):(O.querySelector(`.screen-head h1`).textContent=`輪到你入場`,O.querySelector(`.waiting-board`).dataset.ready=`true`,O.querySelector(`[data-door-greeting]`).hidden=!1,O.querySelector(`[data-action="enter"]`).disabled=!1,tc.setReady(!0))}function ch(){return A.mode===`choice`?A.choice!==null:A.mode===`type`?!!A.typed.trim():A.mic===`review`&&!!A.clip}function lh(e){let t=URL.createObjectURL(e);return cc.push(t),`<audio controls preload="metadata" src="${t}" aria-label="回聽語音回答"></audio>`}function uh(){for(let e of document.querySelectorAll(`audio`))e.pause()}function dh(){uh();for(let e of cc)URL.revokeObjectURL(e);cc.length=0}function eg(){let e=`<p class="mic-error" role="status">${W(A.micError)}</p>`;return A.mic===`review`?`<div class="mic-panel"><p><strong>回聽你的回答</strong> · 咪已關閉</p>
      ${lh(A.clip)}${di(A.voice)}
      <p class="hint">確認後可在本局報告再聽一次。</p>${e}
      <button class="outline small" data-action="record">重新錄音</button>
      ${S.style===`timed`?`<p class="hint">重新錄音會由 ${m(S)} 秒重新計時。只按「繼續計時」唔會開咪。</p>`:``}</div>`:A.mic===`recording`?`<div class="mic-panel"><p role="status"><strong>正在錄音</strong> · ${S.style===`timed`?`倒數完結時自動停錄`:`最長 90 秒，自選計時只作提醒`}</p>
      <div class="voice-input" hidden>
    <label for="voice-meter">即時音量</label>
    <meter id="voice-meter" min="0" max="1" value="0"></meter>
  </div><button class="outline" data-action="stop-record">停止錄音</button></div>`:A.mic===`requesting`||A.mic===`stopping`?`<div class="mic-panel"><p role="status">${A.mic===`requesting`?`請在瀏覽器提示中允許咪高峰。等候期間不計時。`:`咪已關閉，正在準備錄音回放…`}</p>
      ${A.mic===`requesting`?`<button class="outline small" data-action="cancel-record-request">取消等候</button>`:``}</div>`:`<div class="mic-panel"><p>錄音只留在本局分頁，開新一局或關閉分頁即清除。聲音強弱及停頓只在裝置內估算，不會轉寫或評分。請勿說出姓名、電話或證件號碼。</p>${e}
    <button class="outline" data-action="record">開始錄音</button></div>`}function tg(e){if(!e||e.mode===`skip`)return``;if(e.closingReply)return e.closingReply;if(e.language===`cmn-Hant`)return`謝謝你的回應。我們還有最後一問。`;let t=e.language===`en`;return e?.choice===0?t?`You can find the learning activities and study arrangements on the programme website.`:`院校課程頁有列出學習活動同修讀安排。`:e?.choice===1?t?`You could review the introductory materials and note down questions to discuss with your tutor.`:`可以先睇入門課程資料，有疑問可以記低同導師傾。`:t?`Thank you. We have one last question.`:`多謝你。我哋仲有最後一問。`}function ng(e,t){let n=t===`en`,r=n?`en`:`zh`,i=n?`Interview handout · simulated`:`即場閱讀 · 模擬材料`,a=n?`Record`:`資料`;return`<figure class="reading-material" lang="${t}">
    <figcaption><span>${i}</span><strong>${W(e.title[+!!n])}</strong></figcaption>
    <p>${W(e.context[+!!n])}</p>
    <dl class="reading-records">${e.records.map(e=>`<div><dt>${a} ${e.id}</dt><dd>${W(e[r])}</dd></div>`).join(``)}</dl>
  </figure>`}function X(e,t,n=!1,r){let i=t===`en`,a=+!!i;if(e.kind===`group`)return`<section class="panel interview-activity" lang="${t}">
      <h2>${i?`Simulated group discussion`:`模擬小組討論`}</h2>
      <p>${W(e.brief[a])}</p>
      <ol class="candidate-turns">${e.turns.map((e,t)=>`<li>
        <div class="candidate-label">
          <strong>${i?`Candidate`:`考生`} ${t===0?`A`:`B`}</strong>
          ${n?`<button class="outline small" data-read-candidate="${t}">${i?`Read Candidate`:`朗讀考生`} ${t===0?`A`:`B`}</button>`:``}
        </div>
        <p>${W(e[a])}</p>
      </li>`).join(``)}</ol>
    </section>`;let o=e.kind===`portfolio`,s=r?r.timeLimit:S.page===5&&S.style===`timed`?m(S):null,c=o?[`可以用課堂習作、個人創作或小組作品。小組作品請講清楚自己負責嘅部分。`,`You can use a class project, personal work or a group piece. For group work, explain your own contribution.`]:s?[`請在 ${s} 秒內直接示範你會點向新手解說。`,`Demonstrate how to explain this to a beginner in ${s} seconds.`]:[`用約一分鐘，直接示範你會點向新手解說。`,`Take about a minute and demonstrate how you would explain it to a beginner.`];return`<section class="panel interview-activity" lang="${t}">
    <h2>${o?i?`Portfolio walkthrough`:`作品講解`:i?`Short demonstration`:`短示範`}</h2>
    <p>${c[a]}</p>
  </section>`}function rg(){let e=T(),t;return t=A.mode===`choice`?`<p class="hint">揀一個答題方向。完整參考答法會喺報告顯示。</p><div class="answers">${D(e).choices.map((t,n)=>`<button class="choice" data-answer="${n}" aria-pressed="${A.choice===n}">
        <span class="letter" aria-hidden="true">${`ABC`[n]}</span><span>${W(ss(e,n))}</span>
      </button>`).join(``)}</div>`:A.mode===`type`?`<label class="group-label" for="typed">你的回答</label><textarea id="typed" maxlength="1000" data-field="typed" autocomplete="off" placeholder="寫下你的回答，可以先記幾個重點。">${W(A.typed)}</textarea>`:eg(),`<div class="row-buttons" role="group" aria-label="回答方式">${Object.entries(ds).filter(([t])=>t!==`choice`||!ts(e)).map(([e,t])=>`<button class="segment" data-mode="${e}" aria-pressed="${A.mode===e}">${t}</button>`).join(``)}</div>
  ${u_(A)?`<p class="hint draft-warning" role="status">已暫存另一種回答。可以切換返去繼續，提交前會再確認。</p>`:``}
  ${t}
  ${e===`evidence`?function(e){return`<fieldset class="material-citations">
    <legend>標記引用資料（可選）</legend>
    <div class="row-buttons">
      ${e.records.map(e=>`<button type="button" class="segment" data-material-citation="${e.id}" aria-pressed="${A.materialCitation===e.id}">資料 ${e.id}</button>`).join(``)}
    </div>
    <p class="hint">打字可以直接引用材料。如果提及兩項資料，會以你手動標記嘅一項為準。錄音時亦可以手動標記。</p>
  </fieldset>`}(D(e).material):``}
  <div class="actions">
    <button class="back" data-action="skip">${e===`motive`?`略過 · 標為未練習`:`跳過這題`}</button>
    ${A.mode===`choice`?``:`<button class="cta" data-action="submit" ${ch()?``:`disabled`}>確認回答 →</button>`}
  </div>`}function ig(e){return[`motive`,`scenario`,`evidence`].includes(ns(e)||e)?`chan`:`lee`}function ag(e){return ig(e)===`chan`?`陳老師 · 課程導師`:`李老師 · 面試主持`}function og(e){let t=es(),n=t.modules?.length?t.modules.map(t=>t[+!!e]):e?t.subjectsEn:t.subjects;return`<div class="motivation-time"><span>建議約一分鐘</span>
    <button class="timer" data-action="timer">開始 60 秒計時</button></div>
    <details><summary>展開答題提示</summary>
      <ul class="list" lang="${e?`en`:`zh-HK`}">${(e?[`What happened in one real experience?`,`What did you actually do or notice?`,`How does that detail connect to something you want to learn?`]:[`邊一件真實經歷？發生咗咩事？`,`你自己做過或者留意到咩？`,`嗰個細節點樣連到你想學嘅一項能力？`]).map(e=>`<li>${e}</li>`).join(``)}</ul>
      <p>${e?`Try a group project, a class activity, a hobby or something from daily life.`:`可以由小組習作、班會、興趣或日常生活搵例子。`} </p>
      <p class="subject-hint">${e?`Course links`:`課程重點`} · ${n.map(W).join(e?` / `:`、`)}</p>
    </details>
    `}function sg(e){return e.clip?lh(e.clip)+di(e.voice):e.text?`<p class="answer-quote" lang="${e.language}">${W(e.text)}</p>`:`<p class="hint">這題沒有提交回答。</p>`}function cg(e){return`<p class="review-prompt" lang="${e.language}">${W(e.prompt)}</p>`}function lg(e,t){let n=e.some(e=>e.clip),r=t?null:S.answers.get(`closing`),i=D(`collaboration`).activity;return`<details class="panel report-review">
    <summary>${n?`逐題回顧及錄音`:`逐題回顧`}</summary>
    ${e.map(e=>`<details class="review">
      <summary>${C(e.key)} · ${ds[e.mode]||(e.mode===`pending`?`未練習`:`已略過`)}</summary>
      <div class="review-inner">
        ${cg(e)}
        ${e.key===`evidence`?`<details><summary>重看即場材料</summary>
          ${ng(D(e.key).material,e.language)}</details>`:``}
        ${e.key===`collaboration`&&i?`<details><summary>重看小組討論</summary>
          ${X(i,e.language)}</details>`:``}
        ${e.citedMaterial?`<p class="hint">引用資料 ${e.citedMaterial.id}${e.citedMaterial.detail?` · `+W(e.citedMaterial.detail):``}</p>`:``}
        ${e.clip||e.text?sg(e):``}
        ${e.key===`closing`&&r&&tg(r)?`<p class="note" lang="${r.language}">${W(tg(r))}</p>`:``}
        ${e.mode===`choice`?``:`<p>${W(e.skill)}</p>`}
        <p class="hint">${W(e.next)}</p>
        ${e.example?`<details><summary>${e.guideOnly?`答題思路`:`參考答法`}</summary><p lang="${e.language}">${W(e.example)}</p></details>`:``}
        ${t||S.short||ns(e.key)?``:dg(e.key)}
      </div>
    </details>`).join(``)}
  </details>`}function ug(e,t,n,r){return`<div class="report-cards">
    <section class="panel"><h2>${W(r)}</h2><p>${W(t)}</p></section>
    <section class="panel"><h2>下一步練習</h2><p>${W(n)}</p></section>
  </div>
  <section class="report-card reference-answer">
    <div class="reference-heading"><h2>${e.guideOnly?`答題思路`:`參考答法`}</h2><p class="hint">${C(e.key)}</p></div>
    <blockquote lang="${e.language}">${W(e.example)}</blockquote>
    <details><summary>重看題目</summary>${cg(e)}</details>
  </section>`}function dg(e){if(S.short)return`<div class="retry-buttons"><button class="cta" data-retry-topic="${S.short.topic}">重答主題</button></div>`;let t=ut(e);return`<div class="retry-buttons">
    <button type="button" class="cta" data-retry-topic="${t}">重答這題</button>
    ${en(t)?`<button type="button" class="outline" data-retry-topic="${t}" data-change-context="true">換情境再試</button>`:``}
  </div>`}function e_(){let e=()=>t_(!1);if(!S.index&&!ao(A)&&!j.busy&&![...M.values()].some(ao)&&!S.retry.keys.some(e=>S.answers.has(e)))return e();tl=e,$(`取消今次練習？`,`<p>只會捨棄今次重答。原有報告和上次完成的對照會保留。</p>
    <div class="actions"><button class="quiet" data-action="close">繼續練習</button>
    <button class="cta" data-action="confirm-exit">取消並返回報告</button></div>`)}function t_(e){j.cancel();let t=nn(S,e);t&&(I.delete(t.topic),I.set(t.topic,t)),oc=t?.topic,M.clear(),A=void 0,Z(6);let n=t?document.getElementById(`compare-`+t.topic):O.querySelector(S.short?`.short-retry button`:`#retry-select`);n?.focus({preventScroll:!0}),n?.scrollIntoView({block:`start`})}function n_(e,t,n){let r=t[0]?.language;return`<section class="attempt"><h3>${e}</h3>
    ${n?.material?`<details><summary>查看材料 · ${W(n.material.title[0])}</summary>${ng(n.material,r)}</details>`:``}
    ${n?.activity?.kind===`group`?`<details><summary>重看小組發言</summary>${X(n.activity,r)}</details>`:``}
    ${t.map((e,t)=>`<div class="attempt-entry"><p class="attempt-tag">${t?`追問`:`主題`} · ${ds[e.mode]||`已略過`}</p>
      ${cg(e)}
      ${e.citedMaterial?`<p class="hint">資料 ${e.citedMaterial.id} ${W(e.citedMaterial.detail||``)}</p>`:``}
      ${sg(e)}
      <p class="hint">${W(e.next)}</p>
      <details><summary>${e.guideOnly?`答題思路`:`參考答法`}</summary>
        <p lang="${e.language}">${W(e.example)}</p></details></div>`).join(``)}
  </section>`}function r_(){return I.size?`<section class="comparisons"><h2>前後對照</h2>
    <p class="hint">練習後的自評及筆記只留在本局，不會更改原報告。</p>
    ${[...I.values()].reverse().map(e=>{let t=e.topic,n=[S.answers.get(t),S.answers.get(at(t))].filter(Boolean),r=e.entries[0]?.followUp?.probe,i=r===`exploreInterest`?[`我有提出想了解的問題`,`我有說明如何探索`]:r===`firstTry`?[`我有講想嘗試的第一步`,`我有解釋原因`]:rn(t);return`<details class="comparison" ${t===oc?`open`:``}>
        <summary id="compare-${t}">${C(t)} · ${e.changed?`新情境`:`原題重答`}</summary>
        <div class="attempts">${n_(`第一次`,n,D(t))}
        ${n_(e.changed?`換情境後`:`最近重答`,e.entries,e.context)}</div>
        <fieldset class="reflection"><legend>回顧今次練習</legend>
          ${i.map((n,r)=>`<label><input type="checkbox" data-compare-key="${t}" data-compare-point="${r}" ${e.checks[r]?`checked`:``}>${n}</label>`).join(``)}
          <label class="note-label" for="note-${t}">下次想改善的一點</label>
          <textarea id="note-${t}" data-compare-key="${t}" maxlength="240" placeholder="例如，下次我會先講一個數字，再解釋原因。">${W(e.note)}</textarea>
        </fieldset>${dg(t)}
      </details>`}).join(``)}</section>`:``}function i_(e,t){if(t)return``;let n=e.followUp?.probe===`exploreInterest`;return[`skip`,`pending`].includes(e.mode)?`<p class="note">報讀動機 · 未練習</p>`:`<section class="panel self-review" aria-label="報讀動機自評">
    <div><h2>報讀動機自評</h2><p class="hint">自選 · 以報讀動機主答為準</p></div>
    <div class="self-checks">
      <label><input type="checkbox" data-self="0" ${S.selfReview[0]?`checked`:``}> ${n?`我講出一個想了解嘅問題。`:`我有講真實親身例子，同一個具體細節。`}</label>
      <label><input type="checkbox" data-self="1" ${S.selfReview[1]?`checked`:``}> ${n?`我講咗想點探索呢個問題。`:`我有解釋嗰個細節點樣連到想學嘅課程內容或能力。`}</label>
    </div>
    <p class="hint" id="motivation-feedback" aria-live="polite">${W(ee(S.selfReview,e))}</p>
    <details><summary>${e.clip?`回聽錄音`:`重讀答案`}</summary>${sg(e)}</details>
  </section>`}function a_(){let e=ls(!1),{topic:t}=S.short,{target:n,good:r,next:i,heading:a}=te(e,C),o=cs(),s=o>0||I.has(t),c=N?.short===S.short;return`<header class="report-intro">
    <div><h1>${c?`同題練習`:`短練`}回顧</h1><p class="sub">${W(uo().title)}</p></div>
    <span class="tag">已回答 ${o} / ${e.length}</span></header>
    ${x(`exit`,{className:`campus-strip campus-report`})}
    ${S.short.career?`<p class="path-practice"><strong>職業方向 · ${W(S.short.career.title)}</strong><br>回聽或重讀時，看看自己有否把一項工作、一個例子及一項想學的能力連起來。</p>`:``}
    <p class="hint" id="drill-progress">${s?`已練主題`:`尚未作答`} · ${ue[t]}　${I.has(t)?`已完成重答。`:`可重答主題，再比較兩次回答。`} 只列出今次短練的題目。</p>
    <section class="panel short-retry"><h2>用自己的話再答一次</h2>
      <p>保留首答與追問，重答只練主題。再練會更新最近一次對照。</p>
      ${dg(t)}</section>
    ${r_()}
    <p class="hint">以下回饋按首輪回答整理。參考答法為虛構例子，錄音只供自行回聽。</p>
    ${ug(n,r,i,a)}
    ${lg(e,!1)}
    ${t===`motive`?i_(e[0],!1):``}
    ${rr(P)}
    <div class="actions"><button class="back" data-step="0">清除本局，返回選課</button>
    ${c?`<button class="cta" data-step="9">下一位同學 →</button>`:`<button class="cta" data-quick="${S.course}">揀另一項短練</button>`}</div>`}var o_={9:function(){var e;let t=N?(e=N,`<section class="lesson-welcome">
    <p class="eyebrow">學校共用模式 · 面試見</p>
    <h1>同題練習</h1>
    <p class="sub">${dn(v[e.course])}</p>
    <div class="panel"><h2>${er(e)}</h2>
      <p>先答主題，再回應追問。回顧時可重答主題，並邀請同伴寫下兩點觀察。</p>
      <p class="note">這是模擬練習。毋須輸入姓名，答案、錄音及觀察只留在本局，不會交給老師。完成後請清除本局再交機。</p>
      <div class="actions"><button class="back" data-step="0">返回選課</button>
        <button class="cta" data-action="join-lesson">開始練習 →</button></div>
    </div></section>`):`<section class="lesson-welcome"><h1>同題連結已失效</h1><p role="alert">題本版本、學年或材料不符。請向老師索取新連結，或返回共用名錄重新選題。</p><button class="cta" data-step="0">重新選題</button></section>`;return x(`campus`,{className:`campus-strip`})+t},0:function(){return`<section class="hero">
  <div class="hero-copy"><p class="eyebrow">為香港中四至中六學生而設</p>
  <h1>升學面試模擬器</h1>
  <p class="sub">揀課程、睇出路，試短練或完整模擬面試。</p>
  </div>${x(`campus`,{className:`campus-hero`})}</section>
  <div class="privacy-controls">
    <label><input type="checkbox" id="shared-device" ${F?`checked`:``} ${ic?`disabled`:``}> 共用電腦模式</label>
    ${ic?``:`<button class="back small" data-action="clear-device">清除此裝置的練習紀錄</button>`}
  </div>
  <p class="hint" id="privacy-hint">${dm()}</p>
  ${ic?``:`<a class="school-entry" href="?shared=1">學校共用入口 ↗</a>`}
  <section class="course-section" aria-label="揀課程開始">
    ${tp()}
    <div class="catalog-extras">
      <button class="back small" data-action="catalog-scope">名錄覆蓋及來源</button>
    </div>
  </section>
  <div id="recent-practices">${cm()}</div>
  <div class="recent-feedback">
    <p id="recent-status" class="hint" role="status" tabindex="-1"></p>
    <button id="recent-undo" class="quiet small" data-action="undo-recent-change" hidden>撤銷</button>
  </div>`},2:function(){return`${od(`面試通知`,`你收到一封電郵`)}
  ${x(`study`,{className:`campus-strip`})}
  <div class="panel">
    <p class="simulation-info">${W(d(uo()))} · ${W(v[S.course].interviewLabel)}<br>以下為模擬邀請。日期、地點和語言供練習，實際安排以院校通知為準。</p>
    ${re(S.style)}
    ${th()}<p class="note prep-note">報到時可以直接出示模擬文件。</p></div>
  <div class="actions">${sd(0,`← 返回`,`back`)}${sd(4,`前往報到 →`)}</div>`},4:function(){let e=lo().slot,t=S.venue===nh(e),n=S.queue&&ih(S.queue),r=`你到達接待處`,i=`你好，你嚟邊一間房面試？可以睇返通知。`,a=p.map(nh).map(e=>`<button class="choice" data-venue="${e}" aria-pressed="${S.venue===e}">${e}</button>`).join(``);return S.venue&&!t&&(i=`呢間房係另一個面試。麻煩再睇一睇通知上嘅樓座同房號。`),t&&(i=`係呢度。麻煩出示面試通知同通知要求嘅文件。`,a=`<button class="cta" data-action="show-documents">出示文件 →</button>`),n&&(r=n.remaining?`在面試室外等候`:`輪到你入場`,i=``,a=oh(e,n)),`${od(`校園報到`,r)}
  ${x(n?`waiting`:`reception`,{className:`campus-check-in`})}
  <section class="panel reception-panel">
    <p class="eyebrow">${n?`等候區`:`接待職員`}</p>
    ${i?`<h2 class="check-in-line" aria-live="polite">${i}</h2>`:``}
    <div class="directions">${a}</div>
    <button class="outline small prep-note" data-action="notice">重看面試通知</button>
  </section>
  <div class="actions">${sd(2,`← 返回面試通知`,`back`)}</div>`},5:function(){let e=T(),t=D(e),n=rs(e),r=E(e),i=C(e),a=is(e),o=S.answers.get(`closing`),s=e===`final-remarks`?tg(o):``,c=S.index,l=w().length;return`<div class="scene-header">
    <p>${S.short?N&&S.short===N.short?`教師同題 · `:`短練 · `:``}${S.retry?S.retry.changed?`換情境 · `:`原題重答 · `:``}${c+1} / ${l} · ${i}</p>
    ${c>0?`<button class="back small previous-question" data-action="previous">← 上一題</button>`:``}
  </div>${function(){let e=w().length,t=S.index;return`<div class="progress" aria-hidden="true">${Array.from({length:e},(e,n)=>`<span class="${n<=t?`on`:``}"></span>`).join(``)}</div>`}()}
  ${S.retry?`<div class="retry-back"><span>不影響原報告</span><button class="back small" data-action="cancel-retry">取消練習，返回報告</button></div>`:``}
  ${S.style&&S.style!==`standard`?`<div class="active-style"><span>${de[S.style][0]}</span>
    ${S.style===`timed`?`<span id="timer-mic-state" role="status"></span><button class="timer" data-action="timer">開始 ${m(S)} 秒計時</button>`:``}
    </div>`:``}
  ${x(`interview`,{className:`campus-interview`,note:`${W(uo().title)} · 模擬練習`})}
  ${!S.short&&!S.retry&&e===`collaboration`&&(!t.activity||t.activity.optional)?`<button class="outline small group-toggle" data-action="group-toggle">${S.groupTask?`返回原協作題`:`改練模擬小組討論`}</button>`:``}
  ${t.activity?.kind===`group`?X(t.activity,r,!0):``}
  ${S.short?.career&&e===`motive`?`<aside class="path-practice"><strong>${W(S.short.career.title)} · 探索示例</strong><p>${W(S.short.career.task)}</p>${S.short.career.gated?`<small>這個職業另需核對專業資格或訓練要求。</small>`:``}</aside>`:``}
  <div class="prompt">
    <div class="prompt-label">
      <p class="speaker">${ag(e)} <span aria-hidden="true"> · </span> ${n?`ENGLISH`:S.lang===`cmn`?`普通話`:`廣東話`}</p>
      <button type="button" class="prompt-read" data-action="speak">朗讀題目</button>
    </div>
    ${S.style===`challenge`&&ce(S.style,e,r)?`<p class="challenge-badge">臨場變化 · 留意新增條件</p>`:``}
    ${S.lang===`mixed`&&e===`scenario`?`<p class="handover" lang="en">Let’s switch to English for the next part.</p>`:``}
    ${s?`<p class="handover" lang="${o.language}">${W(s)}</p>`:``}
    <h1 lang="${r}">${W(as(e))}</h1>
    ${ns(e)&&a?.mode===`choice`?`<details><summary>重看上一題揀嘅思路</summary><p lang="${a.language}">${W(a.text)}</p></details>`:``}
    ${t.personalized&&a?.text?`<details><summary>重看上一題答案</summary><p lang="${a.language}">${W(a.text)}</p></details>`:``}
    ${e===`motive`&&![`quiet`,`timed`].includes(S.style)?og(n):``}
    ${n?`<details><summary>查看中文題意</summary><p>${W([ne(t.meaning,e,S),ce(S.style,e,`zh-HK`)].filter(Boolean).join(` `))}</p></details>`:``}
    <details class="question-tools"><summary>答題工具</summary>
      <div class="tools"><button data-action="think">請老師稍等</button>
      <button data-action="clarify">請老師澄清題意</button>
      <button data-action="reference">看資料卡</button>
      ${S.style===`timed`||e===`motive`&&S.style!==`quiet`?``:`<button class="timer" data-action="timer">開始 60 秒計時</button>`}
      </div>
    </details>
    <p class="hint scene-status" id="speech-status" aria-live="polite">${A.status}</p>
  </div>
  ${t.activity&&t.activity.kind!==`group`?X(t.activity,r):``}
  ${t.material?ng(t.material,r):``}
  <section class="panel response" aria-label="回答問題" id="response-panel">${rg()}</section>`},6:function(){if(S.short)return a_();let e=S.answers.size===0,t=ls(e),n=t.find(e=>e.key===`motive`),{target:r,good:i,next:a,heading:o}=te(t,C),s=e?w().length:cs(),c=t.filter(e=>e.mode===`skip`).map(e=>C(e.key));return`<header class="report-intro">
    <div><h1>面試報告</h1><p class="sub">${W(uo().title)} · ${de[S.style||`standard`][0]}</p></div>
    <span class="tag">${e?`示例報告`:`已回答 ${s} / ${w().length}`}</span>
  </header>
  ${x(`exit`,{className:`campus-strip campus-report`})}
  ${e?``:`<p class="hint" id="skipped-topics">略過 ${c.length} 題${c.length?` · `+W(c.join(`、`)):``}${S.answers.get(`motive`)?.mode===`skip`?`。相關動機追問未抽出，不計入題數。`:``}</p>`}
  <p class="hint">全局回顧按作答方式、略過題目同材料標記整理。錄音可供回聽，音量及停頓只喺本機估算，唔會轉寫或評分。參考答法係虛構例子，請用自己嘅經歷練習。</p>
  <div id="report-feedback">${ug(r,e?`示例報告可預覽點樣檢查答題重點。`:i,a,o)}</div>
  ${e?``:function(e){let t=ut(e.key);return`<section class="panel retry-picker" id="retry-picker">
    <h2>即時再練</h2>
    <p class="hint">保留原局及每題最近一次練習，不用重新報到。主題與追問會一起練。</p>
    <label for="retry-select">選擇題目</label>
    <select class="select" id="retry-select">
    ${w().filter(e=>!ns(e)).map(e=>G(e,C(e),t)).join(``)}
    </select>
    <div id="retry-buttons">${dg(t)}</div>
  </section>`}(r)}
  ${e?``:r_()}
  ${e?``:dr(t,C,ac,lh)}
  ${n?i_(n,e):``}
  <div class="report-actions" id="report-actions"><button class="quiet" data-action="switch-course">換課程</button>
    <button class="cta" data-start-course="${S.course}">再練一局</button></div>
  ${lg(t,e)}`},7:function(){return`<section aria-label="換課程">
    ${sd(6,`← 返回面試報告`,`back`)}
    ${x(`campus`,{className:`campus-strip`})}
    ${id()?`<p class="hint">開始新一局後，今局嘅答案、錄音同自評會清除。</p>`:``}
    ${tp()}
  </section>`},[eu]:function(){let e=E(`final-remarks`);return`${od(`離場`,`面試已完成`)}
  ${x(`exit`,{className:`campus-strip`})}
  <section class="panel">
    <h2>老師交代下一步</h2>
    <p class="hint">模擬結果通知</p>
    <p lang="${e}">${W(u(e))}</p>
  </section>
  <div class="actions end">${sd(6,`查看練習報告 →`)}</div>`}};function s_(){dh(),document.body.dataset.page=S.page,document.body.toggleAttribute(`data-lesson`,!!S.short||S.page===9),O.innerHTML=o_[S.page](),tc.show(O,{speaker:S.page===5?ig(T()):void 0,ready:S.page===4&&S.queue!==null&&!ih(S.queue).remaining})}function c_(e,t,n){n&&tc.show(O,{name:n});let r=document.querySelector(`[data-skip-transition]`),i=()=>{nc=void 0,delete O.dataset.sceneMotion,r&&(r.hidden=!0),t()};if(!tc.play(e,i))return i();nc=e,O.dataset.sceneMotion=e,r&&e!==`nod`&&(r.hidden=!1,window.innerWidth<900&&window.scrollTo(0,0),r.focus({preventScroll:!0}))}function Z(e){let t=S.page;clearTimeout(lc),tc.cancel(),j.cancel(),Q(!0),`speechSynthesis`in window&&window.speechSynthesis.cancel(),Y();let n=e===5&&S.page!==5;S.page=e,F&&(e===0||e===9)&&t>=5&&(op=null,il(),Object.assign(z,nl),q=null),e===5&&(S.draw||ed(),S.index=Math.min(S.index,w().length-1),A=M.get(T())??os()),s_(),e===4&&S.queue&&sh(),n&&!S.retry&&(uu(S.course),d1()),e===5&&S.style===`timed`&&o1(),k.open&&k.close(),k.replaceChildren(),O.focus({preventScroll:!0}),window.scrollTo(0,0),e===0&&(t===2||t>=5)&&sp()}function l_(e){dh(),document.querySelector(`#response-panel`).innerHTML=rg(),a1(),e&&document.querySelector(e)?.focus({preventScroll:!0})}function u_(e){return!!(e.mode!==`type`&&e.typed?.trim()||e.mode!==`mic`&&e.clip)}function d_(e=!1){if(j.busy)return n1(e?()=>d_(!0):void 0);if(!e&&!ch())return;let t=T(),n=us(t,e,A);if(n.needsCitationChoice)return $(`你想引用哪項資料？`,`<p>未能確定你引用哪一項。選擇後會按你的標記提交。亦可以返回修改。</p>
      <div class="actions"><button class="outline" data-cite="A">資料 A</button>
      <button class="outline" data-cite="B">資料 B</button>
      <button class="quiet" data-cite="none">暫未引用</button>
      <button class="back" data-action="close">繼續編輯</button></div>`);let r=at(t),i=!io(S.answers.get(t),n)&&(ao(M.get(r))||S.answers.has(r)&&S.answers.get(r).mode!==`skip`),a=!e&&u_(A);return a||i||e&&(ao(A)||S.answers.has(t)&&S.answers.get(t).mode!==`skip`)?(tl=()=>e1(t,n),$(`確認更改回答？`,`<p>${a?`提交「`+ds[n.mode]+`」會清除另一種回答的文字或錄音。`:``}${i?`改動上一題的答案會清除相關追問的舊答案及草稿。`:``}${e?`略過會清除本題的草稿或錄音。`:``}</p>
      <div class="actions"><button class="quiet" data-action="close">繼續編輯</button>
      <button class="cta" data-action="confirm-exit">確認更改</button></div>`)):(Q(!0),e||S.style===`quiet`?e1(t,n):c_(`nod`,()=>e1(t,n)))}function e1(e,t){if(!S.retry&&e===`motive`&&(S.selfReview=[!1,!1]),M.delete(e),io(S.answers.get(e),t)||(M.delete(at(e)),S.answers.delete(at(e))),S.answers.set(e,t),S.retry&&S.index===w().length-1)return t_(!0);if(S.short&&S.index===w().length-1)return Z(6);if(S.index===w().length-1)return c_(`walk`,()=>Z(eu),`exit`);S.index++,Z(5)}function t1(){if(!(S.index<=0)){if(j.busy)return n1(t1);M.set(T(),{...A,status:``}),S.index--,Z(5)}}function n1(e){let t=A;j.stop(()=>{S.page===5&&A===t&&!k.open&&!document.hidden&&e?.()})}var r1=`時間到，已暫停。你可重試或確認回答，系統不會自動交卷。`,i1=`自選計時已結束，錄音仍在進行。`;function a1(){if(S.page!==5)return;let e=O.querySelector(`.timer`);if(!e)return;let t=L.remaining,n=A?.mic===`recording`,r=A?.mic===`requesting`;if(e.disabled=r||A?.mic===`stopping`,r)e.textContent=`等候授權 · 不計時`;else if(t===void 0)e.textContent=`開始 ${m(S)} 秒計時`;else if(!t)e.textContent=`時間到 · 重設`;else{let r=L.running?n?`暫停計時並停錄`:`暫停計時`:`繼續計時`;e.textContent=`${ec(t)} 秒 · ${r}`}let i=O.querySelector(`#timer-mic-state`);if(i){let e=A?.mode===`mic`?n?`咪已開啟`:r?`等候咪高峰授權`:`咪已關閉`:``;i.textContent!==e&&(i.textContent=e),i.hidden=!e}let a=O.querySelector(`#speech-status`);a&&(r||!n&&a.textContent===i1||L.running&&a.textContent===r1)&&(a.textContent=``)}function Q(e=!1){L.pause(e)}function o1(){A?.mic!==`requesting`&&A?.mic!==`stopping`&&(L.running?(j.busy&&j.stop(),Q()):L.start(m(S)))}function s1(e,t){let n=document.querySelector(`#speech-status`),r=`speechSynthesis`in window?window.speechSynthesis.getVoices():[],i=t===`en`?/^en\b/i:t===`cmn-Hant`?/^(?:cmn\b|zh(?:-Hans)?[-_](?:CN|TW|SG)\b)/i:/^(yue|zh[-_]HK)/i,a=r.find(e=>e.localService&&i.test(e.lang));if(!a)return!1;window.speechSynthesis.cancel();let o=new SpeechSynthesisUtterance(e);return o.voice=a,o.lang=a.lang,n.textContent=`正在朗讀…`,o.onend=()=>{n.textContent=``},o.onerror=()=>{n.textContent=`暫時無法播放，請看畫面文字。`},window.speechSynthesis.speak(o),!0}function c1(){s1(as(T()),E(T()))||(document.querySelector(`#speech-status`).textContent=`暫時搵唔到適合嘅本機語音，請睇上面嘅題目，或稍後再試。`)}function $(e,t,n=!1,r=`關閉`){S.page===5&&Q(),j.busy&&(j.stop(),t=`<p role="status" class="note">咪高峰已停止。返回後可回聽或重新錄音。</p>`+t),k.open||(R=document.activeElement);let i=R;k.classList.toggle(`admission-dialog`,n),k.innerHTML=`<div class="dialog-head"><h2 id="dialog-title">${e}</h2><button class="quiet small" data-action="close" autofocus>${W(r)}</button></div>${t}`,k.open?k.querySelector(`[data-action="close"]`).focus():k.showModal(),k.scrollTop=0,n?k.style.scrollPaddingTop=Math.ceil(k.querySelector(`.dialog-head`).getBoundingClientRect().height+8)+`px`:k.style.removeProperty(`scroll-padding-top`),R=i}k.addEventListener(`close`,()=>{k.open||(tl=void 0,k.replaceChildren(),R?.isConnected&&!k.contains(R)&&[document.body,R].includes(document.activeElement)&&ap(R),R=void 0)});function l1(e){j.busy?e!==`mic`&&n1(()=>l1(e)):(A.mode=e,l_(`[data-mode="${e}"]`))}document.addEventListener(`click`,t=>{let n=t.target.closest(`button`);if(!n)return;let r=n.dataset;if(r.skipTransition!==void 0)return tc.skip();if(!nc){if(Object.keys(r).some(e=>e.startsWith(`career`)||e===`job`))return ll(n);if(r.browseAll!==void 0)return z.browse=!0,up(),ap(O.querySelector(`#catalog-count`));if(r.practiseThis!==void 0){let t=Number(r.practiseThis),n=le({course:t,topic:r.topic,round:Number(r.round),set:r.set,lang:e(g[t]),seconds:0});return n?nd(n):void 0}if(r.quick!==void 0||r.teacher!==void 0)return tr(Number(r.quick??r.teacher),r.teacher!==void 0,{dialog:k,openDialog:$,start:nd,renderMaterial:ng,renderActivity:X});if(r.action===`join-lesson`&&N&&S.page===9)return nd(N);if(r.role!==void 0&&S.short&&S.page===6)P.role=Number(r.role),O.querySelector(`.observation`).outerHTML=rr(P),O.querySelector(`.observation [aria-pressed="true"]`).focus();else{if(r.action===`print-feedback`&&S.short&&S.page===6)return ir(S,P.role,P.values[P.role]);if(r.cite&&S.page===5&&T()===`evidence`)return A.materialCitation=r.cite,k.close(),l_(),d_();if(r.catalogQuery!==void 0)return cp(r.catalogQuery);if(r.retryTopic&&S.page===6)return function(e,t){tn(S,e,t,I.get(ut(e)))&&(M.clear(),Z(5))}(r.retryTopic,r.changeContext===`true`);if(r.action===`cancel-retry`&&S.retry)return e_();if(r.startCourse!==void 0)return td(Number(r.startCourse));if(r.catalogPage!==void 0){z.page=Number(r.catalogPage),up();let e=document.querySelector(`#catalog-count`);e&&(e.focus({preventScroll:!0}),e.scrollIntoView({block:`start`}))}else{if(r.admissions!==void 0)return sm(Number(r.admissions));if(r.library!==void 0)return am(Number(r.library));if(r.step!==void 0)return(Number(r.step)<5||r.step===`9`)&&S.page>=5?ad(()=>{rd(),Z(Number(r.step))}):r.step===`0`?(rd(),Z(0)):S.page===2&&r.step===`4`?S.queue?Z(4):(S.venue=``,c_(`walk`,()=>Z(4),`reception`)):Z(Number(r.step));if(r.venue)S.venue=r.venue,s_(),O.querySelector(`[data-action="show-documents"], [data-venue][aria-pressed="true"]`)?.focus();else{if(r.mode)return l1(r.mode);if(r.readCandidate!==void 0&&S.page===5){let e=E(T()),t=D(T()).activity?.turns?.[Number(r.readCandidate)];!j.busy&&t&&!s1(t[+(e===`en`)],e)&&(document.querySelector(`#speech-status`).textContent=`呢部裝置暫時無法朗讀，請睇上面考生嘅發言。`)}else if(r.materialCitation&&S.page===5&&T()===`evidence`){A.materialCitation=A.materialCitation===r.materialCitation?``:r.materialCitation;for(let e of O.querySelectorAll(`[data-material-citation]`))e.setAttribute(`aria-pressed`,e.dataset.materialCitation===A.materialCitation)}else if(r.answer!==void 0){let e=A.choice;A.choice=Number(r.answer),d_(),k.open&&A&&(A.choice=e)}else switch(r.action){case`flow`:return S.short||S.page===9?$(`同題與短練流程`,`<ol><li>先閱讀題目或材料。</li><li>回答主題和追問。</li><li>回顧首答，按「重答主題」再練一次。</li><li>填寫觀察表後清除本局，再交給下一位同學。</li></ol>`):$(`流程總覽`,`<ol class="steps">${co.map(([e,t,n],r)=>`<li class="dialog-step" ${S.page===e?`aria-current="step"`:``}><strong>${ec(r+1)} · ${t}</strong><span>${n}</span></li>`).join(``)}</ol>`);case`clear-device`:return $(`清除本機練習紀錄？`,`<p>將清除本瀏覽器內所有面試見最近課程和抽題紀錄，清除後無法撤銷。</p>
        <div class="actions"><button data-action="close" class="quiet">取消</button>
        <button class="cta" data-action="confirm-clear-device">確認清除</button></div>`);case`confirm-clear-device`:k.close(),eh();return;case`clear-recent-courses`:case`remove-recent-course`:{let e=r.recentCourseId,t=lu(),n=e?t.filter(t=>t!==e):[];if(!du(n)){J(e?`暫時移除唔到呢個課程紀錄，請再試一次。`:`暫時清除唔到課程紀錄，請再試一次。`);return}if(Y(),n.length<t.length){let r=e?new Set([e]):null;e?H.delete(no+e):H.clear();try{ro(localStorage,r)}catch{lm(),J(`最近清單已更新，但未能清除所有抽題紀錄。`);return}let i=performance.now()+nu;su={previous:t,remaining:n,cleared:!e,expiresAt:i},cu=setTimeout(um,nu)}lm(),J(e?`已移除呢個課程紀錄。`:`已清除最近練過嘅課程。`).focus();return}case`undo-recent-change`:{if(!su)return;let{previous:e,remaining:t,cleared:n,expiresAt:r}=su;if(performance.now()>=r)return um();let i=lu();if(i.length!==t.length||i.some((e,n)=>e!==t[n])){Y(),lm(),J(`課程紀錄已喺另一個分頁更新。`).focus();return}if(!du(e)){J(`暫時未能恢復課程紀錄，請再試。`);return}Y(),lm(),J(n?`已按原本次序還原所有課程。`:`已將課程放返原本位置。`).focus({preventScroll:!0});return}case`toggle-filters`:q=!sf(),cf();return;case`reset-catalogue`:return lp();case`switch-course`:z.autoYear&&np(``),z.search=``,z.byJob=!1,z.job=``,z.browse=!1,z.page=1,Z(dl),O.querySelector(`#catalog-heading`)?.focus({preventScroll:!0});return;case`catalog-scope`:return $(`名錄覆蓋及來源`,`<p class="hint">每項最新記錄合共 ${v.filter(e=>!e.archived).length} 個課程及專修選項，不同途徑及學年可有不同資助。名錄以中六可報讀嘅學士、副學士同高級文憑為範圍，直接招生課程按可核對嘅官方來源納入。</p>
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
          ${o.map(e=>`<li><strong>${W(e.title)}</strong><p>${W(e.detail)}</p>
          <a href="${W(e.url)}" target="_blank" rel="noopener noreferrer">開啟官方名錄 ↗</a></li>`).join(``)}
        </ul>
        <p class="hint">課程安排及試題來源以院校公佈為準。遊戲內題目標示為模擬練習；已核實嘅官方公開甄選資料列喺相關課程頁。</p>`,!0);case`sources`:return $(`題庫參考`,`<p>各課程嘅官方資料同公開甄選題目會列明出處。雙語模擬題庫按課程資料編寫，供個人練習。</p>
        <ul class="list">
          <li><a href="https://www.polyu.edu.hk/study/ug/admissions/jupas/jupas-interview-arrangement" target="_blank" rel="noopener noreferrer">香港理工大學 · 聯招面試安排</a></li>
          <li><a href="https://www.jupas.edu.hk/en/application-procedures/other-information/interviews-or-assessments" target="_blank" rel="noopener noreferrer">大學聯招辦法 · 面試及評核</a></li>
          <li><a href="https://www.vtc.edu.hk/admission/en/faq/" target="_blank" rel="noopener noreferrer">職業訓練局 · 中六或以上入學常見問題</a></li>
        </ul>`);case`notice`:return $(`面試通知`,th());case`reference`:return $(`面試資料卡`,`<h3>${W(uo().title)}</h3><p>${W(lo().info)}</p>
        <button class="outline small prep-note" data-action="notice">查看面試通知</button>`);case`close`:return k.close();case`confirm-exit`:{let e=tl;return tl=void 0,k.close(),e?e():void 0}case`show-documents`:{let e=lo().slot;return S.page!==4||S.queue||S.venue!==nh(e)?void 0:c_(`walk`,()=>{S.queue=rh(e.block),Z(4)},`waiting`)}case`enter`:return S.page!==4||!S.queue||ih(S.queue).remaining?void 0:(S.index=0,c_(`door`,()=>Z(5)));case`group-toggle`:{if(S.short||S.retry||S.page!==5||T()!==`collaboration`||D(`collaboration`).activity&&!S.groupTask)return;let e=()=>{S.groupTask=S.groupTask?null:_(v[S.course].area,E(`collaboration`),S.round),S.answers.delete(`collaboration`),M.delete(`collaboration`),Z(5)};return!ao(A)&&!j.busy&&!S.answers.has(`collaboration`)?e():(tl=e,$(`更換協作題？`,`<p>更換後會清除這題的回答及錄音，其他題目會保留。</p>
        <div class="actions"><button class="quiet" data-action="close">保留原題</button>
        <button class="cta" data-action="confirm-exit">更換題目</button></div>`))}case`previous`:return t1();case`speak`:return j.busy?void 0:c1();case`clarify`:{if(S.page!==5)return;Q();let e=T(),t=E(e);return $(`請老師澄清題意`,`
        <p class="eyebrow">${ag(e)}</p>
        <p class="note prep-note" lang="${t}">${W(i(e,D(e),t))}</p>
        <p class="hint prep-note">原題</p>
        <p lang="${t}">${W(as(e))}</p>`,!1,`繼續答原題`)}case`think`:{let e=j.busy;e&&j.stop(),Q();let t=T(),n={en:`「May I have a moment to think?」 “Of course. Take your time.”`,"cmn-Hant":`「可以讓我想一想嗎？」老師回答：「可以，準備好再開始。」`,"zh-HK":`「可唔可以俾我幾秒諗一諗？」老師答「可以，諗好先開始。」`};document.querySelector(`#speech-status`).textContent=(e?`咪高峰已停止。如有錄音，可回聽或重新錄音。`:``)+n[E(t)];return}case`timer`:return o1();case`record`:return uh(),j.start(A);case`cancel-record-request`:case`stop-record`:return j.stop();case`skip`:return d_(!0);case`submit`:return d_()}}}}}}),document.addEventListener(`change`,e=>{let{field:t,catalogFilter:n}=e.target.dataset;if(e.target.id===`interviewer-style`&&S.page===2){let t=e.target.value;Object.hasOwn(de,t)&&(S.style=t,document.getElementById(`style-description`).textContent=de[t][1])}else e.target.id===`retry-select`?document.getElementById(`retry-buttons`).innerHTML=dg(e.target.value):e.target.id===`shared-device`?(F=ic||e.target.checked,il(),Object.assign(z,nl),q=null,O.querySelector(`[data-course-directory]`).innerHTML=ep(),Y(),H.clear(),U=[],lm(),J(``),document.querySelector(`#privacy-hint`).textContent=dm()):(n&&lp(n,e.target.value),t===`library-course`&&am(Number(e.target.value)),t===`admission-course`&&sm(Number(e.target.value)))}),window.addEventListener(`storage`,e=>{if(!F&&((e.key===null||e.key===`interview.recentCourses.v1`&&e.newValue===null)&&H.clear(),e.key?.startsWith(`interview.lastDraw.v1:`)&&H.delete(e.key),e.key===`interview.recentCourses.v1`||e.key===null)&&(e.newValue===null&&(U=[]),lm(),su)){Y();let e=O.querySelector(`#recent-undo`),t=e&&document.activeElement===e,n=J(`課程紀錄已喺另一個分頁更新。`);t&&n.focus({preventScroll:!0})}}),document.addEventListener(`input`,e=>{let t=e.target,n=t.dataset.field;if(S.page===6&&S.short&&t.dataset.observe!==void 0)P.values[P.role][Number(t.dataset.observe)]=t.value;else{if(S.page===6&&t.hasAttribute(`data-competency-check`))return ei(t,ls(!1),ac);if(S.page===6&&t.dataset.compareKey){let e=I.get(t.dataset.compareKey);t.type===`checkbox`?e.checks[Number(t.dataset.comparePoint)]=t.checked:e.note=t.value}else t.id===`occupation`?(z.job=t.value,z.page=1,up()):(t.hasAttribute(`data-catalog-search`)&&(z.search=t.value,z.page=1,up()),t.dataset.self!==void 0&&(S.selfReview[Number(t.dataset.self)]=t.checked,function(){let e=document.querySelector(`#motivation-feedback`);e&&(e.textContent=ee(S.selfReview,S.answers.get(`motive`)))}()),n===`typed`&&(A[n]=t.value,A.materialCitation===`none`&&(A.materialCitation=``),document.querySelector(`[data-action="submit"]`).disabled=!ch()))}});function u1(){S.page===5&&Q(),j.busy&&j.stop(),uh(),window.speechSynthesis?.cancel()}window.addEventListener(`pagehide`,u1),document.addEventListener(`visibilitychange`,()=>{document.hidden&&u1()});function d1(){if(!history.state?.practice)try{history.pushState({practice:!0},``)}catch{}}window.addEventListener(`popstate`,()=>{[5,6,7,8].includes(S.page)&&(nc&&tc.skip(),k.open?(d1(),k.close()):(id()&&d1(),ad(()=>{rd(),Z(N?9:0)})))}),window.addEventListener(`beforeunload`,e=>{id()&&(e.preventDefault(),e.returnValue=!0)}),Z(rc.has(`lesson`)?9:0);