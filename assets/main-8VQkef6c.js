const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./scene-world-CbbB_0Lv.js","./three.core-CIdYnsiW.js","./preload-helper-R788qrqa.js","./career-view-Cxmgskkr.js","./short-practice-mOFPjnCj.js","./practice-materials-Bln3ZDq9.js"])))=>i.map(i=>d[i]);
import{A as e,B as t,C as n,D as r,E as i,F as a,H as o,I as s,L as c,M as l,N as u,O as d,P as f,R as p,S as m,T as h,U as g,V as ee,_,a as te,b as v,c as ne,d as re,f as ie,g as ae,h as oe,i as se,j as ce,k as le,l as ue,m as de,n as et,o as tt,p as nt,r as rt,s as it,t as at,u as ot,v as st,w as ct,x as y,y as lt,z as ut}from"./short-practice-mOFPjnCj.js";import{t as dt}from"./preload-helper-R788qrqa.js";import{o as en}from"./practice-materials-Bln3ZDq9.js";function tn(e=new Date){return new Intl.DateTimeFormat(`sv-SE`,{timeZone:`Asia/Hong_Kong`}).format(e)}function nn(e,t=tn()){return e.filter(e=>!e.intake&&!e.archived).flatMap(e=>e.schedule.dates.map((t,n)=>({row:e,event:t,position:n}))).filter(({event:e})=>(e.end??e.date)>=t).sort((e,t)=>e.event.date.localeCompare(t.event.date)||e.row.index-t.row.index)}var rn=e=>e.replaceAll(`-`,``),an=e=>e.replaceAll(`\\`,`\\\\`).replace(/\r\n?|\n/g,`\\n`).replace(/[,;]/g,`\\$&`),on=new TextEncoder;function sn(e){let t=0,n=``;for(let r of e){let e=on.encode(r).length;t+e>75&&(n+=`\r
 `,t=1),n+=r,t+=e}return n}function cn(e,t,n=new Date){let r=e?.schedule.dates[t];if(!r||e.archived||e.intake||(r.end??r.date)<tn(n))return;let i=new Date((r.end??r.date)+`T00:00:00Z`);i.setUTCDate(i.getUTCDate()+1);let a=`暫定 · `+(e.code||e.title)+` · `+r.label,o=[e.institution,e.title,e.schedule.note,`這是公開日程提醒，不代表已獲邀。請核對最新院校通知。`,...e.schedule.sources.map(([,e])=>e)].join(`
`);return[`BEGIN:VCALENDAR`,`VERSION:2.0`,`PRODID:-//Min Si Gin//Admissions//ZH-HK`,`BEGIN:VEVENT`,`UID:`+[e.index,rn(r.date),t].join(`-`)+`@min-si-gin`,`DTSTAMP:`+n.toISOString().replace(/[-:]|\.\d+/g,``),`DTSTART;VALUE=DATE:`+rn(r.date),`DTEND;VALUE=DATE:`+rn(i.toISOString().slice(0,10)),`SUMMARY:`+an(a),`DESCRIPTION:`+an(o),`STATUS:TENTATIVE`,`TRANSP:TRANSPARENT`,`BEGIN:VALARM`,`ACTION:DISPLAY`,`TRIGGER:-P1D`,`DESCRIPTION:`+an(a),`END:VALARM`,`END:VEVENT`,`END:VCALENDAR`,``].map(sn).join(`\r
`)}function ln(e,t){let n=cn(e,t);if(!n)return;let r=document.createElement(`a`);r.href=URL.createObjectURL(new Blob([n],{type:`text/calendar;charset=utf-8`})),r.download=`min-si-gin-`+e.index+`-`+e.schedule.dates[t].date+`.ics`,r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),3e4)}function b(e){let t={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`};return String(e).replace(/[&<>"']/g,e=>t[e])}var x=b,un=e=>e.sources.map(([e,t])=>`<a href="${x(t)}" target="_blank" rel="noopener noreferrer">${x(e)} ↗</a>`).join(``);function dn(e,t,n){let r=e.schedule.dates[t],i=(r.end??r.date)<n;return`<div class="review-date"><div><time datetime="${x(r.date)}">${x(r.date)}</time>${r.end?` 至 `+x(r.end):``}<br>${x(r.label)}</div>${i?`<span class="hint">已過</span>`:`<button class="back small" data-reminder="${e.index}" data-event="${t}">加入日曆</button>`}</div>`}var er=`日期按香港時間列出。下載 .ics 後匯入日曆，內附前一天提醒。公開日程可能更改，請以個人通知為準。`;function tr(e){let t=tn(),n=nn(e,t),r=[...new Set(n.map(({row:e})=>e.institution))];return`<p class="hint">只列有確實日期的申請限期和暫定場次。只公布月份的安排可在課程詳情查看。核對日期 ${c}。</p>
    <p class="hint">${er}</p>
    ${n.length?`<label class="library-language">按院校查看
      <select class="select" data-calendar-school><option value="">所有院校</option>
      ${r.map(e=>`<option value="${x(e)}">${x(e)}</option>`).join(``)}</select></label>
      <p role="status" class="hint" data-calendar-count>共 ${n.length} 項日程</p>`:``}
    ${n.length?n.map(({row:e,position:n})=>`<article class="review-block" data-school="${x(e.institution)}"><p class="hint">${x(e.institution)}</p>
       <button class="path-text" data-library="${e.index}">${x([e.code,e.title].filter(Boolean).join(` · `))} →</button>
       ${dn(e,n,t)}</article>`).join(``):`<p class="note">目前沒有已公布確實日期的未來場次。</p>`}`}function nr(e){let{kind:t,tags:n}=e.schedule;if([`none`,`changed`,`assessment`].includes(t))return``;let[r,i]=n.includes(`group`)?[`collaboration`,`練習小組回應`]:n.includes(`portfolio`)?[`experience`,`練習講解創作經歷`]:n.includes(`audition`)?[`intro`,`練習試演前自我介紹`]:n.includes(`written`)||n.includes(`test`)?[`evidence`,`練習材料分析`]:[];return r?`<button type="button" class="outline small" data-practise-this="${e.index}" data-topic="${r}" data-set="base-0" data-round="0">${i} →</button> <span class="hint">模擬練習</span>`:``}function rr(e,n){let{schedule:r,intake:i}=e,a=i?.successor&&n.find(t=>!t.archived&&!t.intake&&t.institution===e.institution&&t.title===i.successor),o=tn();return`<section class="review-block" data-interview="${r.kind}" aria-label="面試資料">
    <h4>面試資料 · ${x(t(r))}</h4>
    <p>${x(r.note)}</p>
    ${a?`<button class="path-text" data-library="${a.index}">查看現行課程 · ${x(a.title)} →</button>`:``}
    ${e.formerTitles?`<p class="hint">舊名錄曾列作「${e.formerTitles.map(x).join(`」、「`)}」。</p>`:``}
    ${r.dates.map((t,n)=>dn(e,n,o)).join(``)}
    ${r.dates.length?`<p class="hint">${er}</p>`:``}
    <p class="hint">${r.checkedOn?`核對日期 `+r.checkedOn:`歷年紀錄，只供參考`} · ${un(r)}</p>
    ${nr(e)}
  </section>`}var ir=e=>e.replace(/-follow$/,``);function ar(e){return[0,1,2].includes(e)?(e+1)%3:0}function or(e){return[`evidence`,`collaboration`,`scenario`,`course-case`].includes(ir(e))}function sr(e,t,n=!1,r,a=Math.random){let o=ir(t);if(e.retry||!l.includes(o)||!e.answers.has(o)||n&&!or(o))return!1;let s={answers:e.answers,index:e.index,groupTask:e.groupTask,draw:e.draw,round:e.round},c=e.short?[o]:u.filter(e=>ir(e)===o),d=new Map(e.answers);for(let t of e.short?.keys??c)d.delete(t);let f={topic:o,keys:c,saved:s,changed:n};if(n){let t=y[e.course],n=e.round??0;e.round=[ar(n),ar(ar(n))].find(e=>e!==r?.round);let s=i(e.course,e.lang,e.round),c=e.draw[o],l=ce(e.lang,o)===`en`?`en`:`zh`,u=s.filter(e=>e.questions[o][l]!==c.questions[o][l]),d=u.filter(e=>e.questions[o][l]!==r?.entries[0].rawPrompt),f=d.length?d:u.length?u:s.filter(e=>e.id!==c.id),p=f[Math.floor(a()*f.length)];e.draw={...e.draw,[o]:p},o===`collaboration`&&e.groupTask&&(e.groupTask=ne(t.area,e.answers.get(o).language,e.round))}return Object.assign(e,{answers:d,retry:f,index:0}),!0}function cr(e,t=!0){if(!e.retry)return;let{topic:n,saved:r,keys:i,changed:a}=e.retry,o=i.map(t=>e.answers.get(t)).filter(Boolean),s=t&&o.some(e=>e.mode!==`skip`)?{topic:n,changed:a,entries:o,round:e.round,checks:[!1,!1],note:``,context:n===`collaboration`&&e.groupTask||e.draw[n].questions[n]}:void 0;return Object.assign(e,r,{retry:null}),s}function lr(e){return{intro:[`我有講一個個人特點`,`我有用例子說明這個特點`],motive:[`我有提到一項課程內容`,`我有解釋這項內容與自己的關係`],experience:[`我有講自己做過或觀察到的事`,`我有交代結果或反思`],"study-plan":[`我有講具體的學習目標`,`我有講如何檢查進度`],scenario:[`我有指出情境限制`,`我有提出可行的做法和理由`],"course-case":[`我有用學科知識回應`,`我有說明如何核實結果`],practical:[`我有按次序講解`,`我有照顧聽眾的需要`],evidence:[`我有引用數字或具體觀察`,`我有交代判斷的限制`],collaboration:[`我有回應他人意見`,`我有提出下一步行動`],closing:[`我有清晰地提出問題`,`我有連結自己的學習需要`],"final-remarks":[`我有簡潔地總結`,`我有補充自己的學習方向`]}[e]}var S=e=>String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`),ur=e=>`ABCDE`[e],dr=e=>e?`每題 `+e+` 秒`:`自行計時`,ei=[`一個具體例子`,`下一次可改善的一點`],ti=[`同儕互評`,`教師觀察`];function ni(e){return`<button class="back small" type="button" data-quick="${e}">5 分鐘短練</button>
    <button class="back small" type="button" data-teacher="${e}">教師同題</button>`}function ri(e,t,n,r){return`<label>${t}<select class="select" name="${e}">${n.map(([e,t])=>`<option value="${S(e)}" ${e===r?`selected`:``}>${S(t)}</option>`).join(``)}</select></label>`}function ii(e){return[e.institution,e.code,e.title,o(e),e.interviewLabel,e.intake?`只供歷史課程練習`:``].filter(Boolean).map(S).join(` · `)}function ai({short:{topic:e,settings:t}}){let{round:n,set:r,lang:i,seconds:a}=t;return[tt[e],[`collaboration`,`evidence`].includes(e)?`材料 `+(n+1):`題本 `+ur(te.indexOf(r)),le[i],dr(a)].join(` · `)}function oi(e,t,{dialog:n,openDialog:r,start:i,renderMaterial:a,renderActivity:s}){let c=it(e),l=t?Object.keys(tt):rt,u=`<section class="lesson-setup">
    <p class="hint">${t?`先選課程及學年，再設定全班共用的練習。追問會隨學生的回答改變。`:`不用報到。建議 1 分鐘閱讀、2 分鐘答主題和追問、2 分鐘回顧和重答。時間到也可繼續。`}</p>
    <form id="lesson-form" class="lesson-grid">
      ${ri(`course`,`課程與學年`,c.map(e=>[e.index,o(e)+` · `+e.title]),e)}
      ${ri(`topic`,`練習主題`,l.map(e=>[e,tt[e]]),t?`evidence`:`intro`)}
      ${ri(`lang`,`作答語言`,Object.entries(le).filter(([e])=>e!==`mixed`),`yue`)}
      ${ri(`round`,`材料版本`,[0,1,2].map(e=>[e,`第 `+(e+1)+` 組`]),0)}
      ${ri(`set`,`題目版本`,te.map((e,t)=>[e,`題本 `+ur(t)]),te[0])}
      ${ri(`seconds`,`作答時間`,[0,...lt].map(e=>[e,dr(e)]),t?45:0)}
    </form>
    <p class="hint" id="lesson-course"></p>
    <div id="lesson-brief"></div>
    <div class="actions">
      <button class="back small" data-action="close">返回選課</button>
      <button class="cta" data-launch>${t?`產生同題連結及 QR 碼`:`開始短練 →`}</button>
    </div>
    <div id="lesson-share"></div></section>`;r(t?`教師同題練習`:`5 分鐘短練`,u,!0);let d=n.querySelector(`#lesson-form`),f=n.querySelector(`#lesson-share`),p=n.querySelector(`#lesson-brief`),m=n.querySelector(`[data-launch]`),h;function g(){f.replaceChildren();let e=Object.fromEntries(new FormData(d)),r=[`collaboration`,`evidence`].includes(e.topic);if(d.elements.round.parentElement.hidden=!r,d.elements.set.parentElement.hidden=r,h=et({...e,round:r?Number(e.round):0,set:r?te[0]:e.set,seconds:Number(e.seconds),course:Number(e.course)}),m.disabled=!h,!h){p.textContent=`請重新選擇有效的練習設定。`;return}n.querySelector(`#lesson-course`).innerHTML=ii(y[h.course]);let{topic:i,language:o,prompt:c}=h.short,l=h.groupTask??h.draw[i].questions[i],u=l.material?a(l.material,o):l.activity?s(l.activity,o,!1,h):``;p.innerHTML=`<details class="lesson-preview" ${t?`open`:``}><summary>預覽題目${u?`和材料`:``}</summary>
      <p lang="${o}">${S(c)}</p>${u}</details>`}d.addEventListener(`change`,g),d.addEventListener(`submit`,e=>e.preventDefault()),g(),m.addEventListener(`click`,()=>{if(h){if(!t)return i(h);si(f,h)}})}async function si(e,t){let n=at(t,location.href),r=[`127.0.0.1`,`localhost`,`[::1]`].includes(location.hostname);e.innerHTML=`<section aria-label="同題連結" class="share-panel">
    <h3 tabindex="-1">同題練習已準備好</h3>
    <p>${ai(t)}</p>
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
    </section>`;let i=e.querySelector(`input`),a=e.querySelector(`.qr-frame`),o=e.querySelector(`#copy-status`);e.querySelector(`[data-copy-link]`).onclick=async()=>{try{await navigator.clipboard.writeText(n),o.textContent=`已複製同題連結。`}catch{i.select(),o.textContent=`請手動複製已選取的連結。`}};for(let n of e.querySelectorAll(`[data-print-blank]`))n.onclick=()=>li(t,Number(n.dataset.printBlank));e.querySelector(`h3`).focus({preventScroll:!0}),e.scrollIntoView({block:`start`});try{let{qrSvg:t}=await dt(async()=>{let{qrSvg:e}=await import(`./classroom-qr-DqGh0wLE.js`);return{qrSvg:e}},[],import.meta.url);a.innerHTML=t(n),a.isConnected&&e.scrollIntoView({block:`start`})}catch{a.textContent=`未能製作 QR 碼，請使用同題連結。`}}function ci(e){return`<section class="panel observation"><h2>課堂觀察表</h2>
    <p class="hint">交由同學或老師填寫。只記具體表現，請勿填寫姓名或聯絡資料。只保留在本局。</p>
    <div class="row-buttons">${ti.map((t,n)=>`<button class="segment" data-role="${n}" aria-pressed="${e.role===n}">${t}</button>`).join(``)}</div>
    ${ei.map((t,n)=>`<label>${t}<textarea autocomplete="off" maxlength="180" rows="2" data-observe="${n}" placeholder="${n?`例如，下一次先說選擇，再說原因。`:`例如，能引用材料內的數字解釋取捨。`}">${S(e.values[e.role][n])}</textarea></label>`).join(``)}
    <button class="outline small" data-action="print-feedback">列印${ti[e.role]}表</button></section>`}function li(e,t,n=[``,``]){let r=document.createElement(`article`);r.className=`lesson-print`,r.innerHTML=`<h1>面試見　${ti[t]}表</h1>
    <p>${ii(y[e.course])}</p>
    <h2>${ai(e)}</h2>
    <p lang="${e.short.language}">${S(e.short.prompt)}</p>
    <p>請留意同學能否做到以下兩點</p><p>${lr(e.short.topic).map(e=>S(e)).join(`　／　`)}</p>
    <p>毋須填寫姓名或分數。先記下聽到的具體例子，再給一個下次可試的做法。</p>
    ${ei.map((e,t)=>`<h3>${t+1}　${e}</h3><div>${S(n[t].replace(/\s+/g,` `))}</div>`).join(``)}`,document.body.append(r),document.body.classList.add(`printing-lesson`);try{window.print()}finally{r.remove(),document.body.classList.remove(`printing-lesson`)}}var ui=[[`自我認識`,[`intro`,`experience`,`experience-follow`],`揀一次經歷，講出自己做過嘅一步，再講你從中認識到自己邊個特點。`],[`課程認識`,[`motive`,`motive-follow`,`study-plan`],`揀一項課程內容，講清楚點解想學，同埋你打算點樣練習。`],[`邏輯思維`,[`evidence`,`evidence-follow`],`指出一項數字或觀察，講清楚佢點樣影響你嘅判斷，再諗一項要核對嘅資料。`],[`解難能力`,[`scenario`,`scenario-follow`,`course-case`],`先講一個限制，再提出可行嘅第一步，同埋點樣知道有冇改善。`],[`溝通表達`,[`practical`,`closing`,`final-remarks`],`先用一句話講重點，再按聽眾需要示範、補充或者提問。`],[`團隊協作`,[`collaboration`],`先回應一位組員嘅具體意見，再提議點分工、試行或者核對結果。`]],di={intro:[`我講出自己一個特點。`,`我用親身經歷說明呢個特點。`],experience:[`我交代咗自己喺件事入面嘅角色。`,`我講出自己做過嘅一步同結果。`],"experience-follow":[`我用原本嘅經歷回應追問。`,`我講出一項觀察或者可以改善嘅地方。`],motive:[`我指出一項課程內容或想學嘅技能。`,`我解釋咗呢一點同報讀原因嘅關係。`],"motive-follow":[`我直接回應老師追問嘅細節。`,`我講清楚呢點對我學習嘅意義。`],"study-plan":[`我提出一個具體學習目標。`,`我交代咗實際練習或者檢查進度嘅方法。`],evidence:[`我引用咗材料入面嘅數字或觀察。`,`我解釋咗呢項資料點樣影響結論。`],"evidence-follow":[`我沿用材料入面一項具體資料。`,`我解釋咗要再核對乜嘢，或乜嘢會改變判斷。`],scenario:[`我指出呢個處境最需要處理嘅問題。`,`我提出第一步同選擇呢一步嘅原因。`],"scenario-follow":[`我回應咗新條件。`,`我解釋咗點樣調整原來嘅做法。`],"course-case":[`我提出一個符合情境嘅做法。`,`我交代咗點樣檢查成效或者處理限制。`],practical:[`我用聽眾容易明白嘅方式介紹重點。`,`我用例子或者實際步驟示範。`],closing:[`我清楚提出一個問題，或者表明冇補充。`,`我用合適嘅語氣回應老師。`],"final-remarks":[`我簡明咁補充重點，或者禮貌道謝。`,`我用完整嘅句子結束面試。`],collaboration:[`我指出一位組員嘅意見或需要。`,`我提出全組可以試行嘅下一步。`]},C=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),ea={firstTry:[`我講出一個可行嘅第一步。`,`我解釋咗點解會由呢一步開始。`],exploreInterest:[`我講出一個想了解嘅問題。`,`我講咗想點探索呢個問題。`],observation:[`我指出一個親眼見到或聽到嘅細節。`,`我分開咗實際觀察同自己嘅推測。`],teamRole:[`我指出小組要完成嘅工作。`,`我講清楚邊一步由我負責。`],personalAction:[`我交代自己有冇參與。`,`我解釋咗自己做過或觀察到嘅一步。`],assessAction:[`我講出檢查做法有冇幫助嘅方法。`,`我講出一項前後差異或冇改變嘅地方。`],verifyResult:[`我指出一項資料來源。`,`我解釋咗點樣核對結果。`],fairComparison:[`我指出比較時要保持相同嘅條件。`,`我解釋咗點解呢個條件重要。`],evidenceLimit:[`我講出證據嘅一項限制。`,`我解釋咗可以點樣再核對。`],transfer:[`我指出下次可以用到嘅經驗。`,`我講出會點樣實際應用。`],testPlan:[`我提出一項可以觀察嘅指標。`,`我講出比較結果嘅方法。`],verifyPlan:[`我講出打算先核對嘅資料。`,`我解釋咗佢可以確認邊一點。`],addressChallenge:[`我講出一個可行嘅第一步。`,`我解釋咗呢一步可以處理邊個問題。`],planLimit:[`我指出一項可能影響結果嘅限制。`,`我講出可以點樣處理。`],tradeOff:[`我指出有資源限制時會保留嘅部分。`,`我解釋咗自己嘅取捨。`],shortExperience:[`我講出一個具體情況。`,`我指出一個觀察或打算嘗試嘅做法。`],shortScenario:[`我指出想先了解嘅一件事。`,`我講出佢點樣影響判斷。`],shortMotive:[`我講出想學嘅內容。`,`我講出令我感興趣嘅原因。`],courseLink:[`我講出一個具體細節。`,`我解釋咗佢點樣影響我揀課程。`],applyLearning:[`我指出一個實際問題。`,`我解釋想學嘅技能可以點樣幫到我。`]};function ta(e){let t=e.preceding?.followUp?.probe,n=e.followUp?.probe,r=ea[t]??di[e.key];return[`firstTry`,`exploreInterest`,`observation`].includes(n)&&(r=ea[n]),e.key===`experience`&&[`testPlan`,`planLimit`,`tradeOff`].includes(n)&&(r=[`我分清楚計劃同已做過嘅事。`,`我提出一個可行嘅做法。`]),e.mode===`mic`&&e.clip?[`我已回聽呢段錄音。`,...r]:e.mode===`type`&&!ot(e)?r:[]}function na(e,t=new Map){let n=new Map(e.map(e=>[e.key,e]));return ui.map(([e,r,i])=>{let a=r.map(e=>n.get(e)).filter(Boolean),o=a.filter(e=>![`skip`,`pending`].includes(e.mode)),s=o.find(e=>{let n=ta(e);return n.length&&n.every((n,r)=>t.get(e.key)?.[r]===!0)}),c=s?`已展示`:o.length?`可以加強`:`尚未練習`,l=s?`按你嘅自評，以下至少一題已做到該題全部重點。`:o.length?o.some(e=>ta(e).length)?`重讀或回聽原答，再勾選自己有做到嘅重點。`:`未有可供自評嘅完整回答。試用自己嘅說話重答一次。`:`今局未有提交相關答案。`,u=a.find(e=>e.followUp?.probe)?.followUp.probe;return{title:e,status:c,reason:l,questions:a,tip:u===`firstTry`?`未試過都可以。提出一個可行嘅第一步，再解釋點解會咁做。`:u===`observation`?`描述一項你見到嘅細節，講明邊部分仲要確認。`:u===`exploreInterest`?`諗一個自己想了解嘅問題，再講會點搵答案。`:i,retry:a.find(e=>!e.key.endsWith(`-follow`))?.key}})}function ra(e,t,n,r){let i=ta(e),a=e.key,o;o=e.mode===`skip`?`你略過咗呢題。`:e.mode===`pending`?`呢題未作答。`:e.mode===`mic`?e.clip?r(e.clip):`未有可回聽嘅錄音。`:e.mode===`choice`?`只揀咗答題方向「`+C(e.text)+`」。`:`<blockquote lang="`+C(e.language)+`">`+C(e.text)+`</blockquote>`+(ot(e)?`可以先請老師澄清，再試答一個具體例子。`:``);let s=i.map((e,t)=>`<label>
    <input type="checkbox" data-competency-check="${a}" data-point="${t}" ${n.get(a)?.[t]?`checked`:``}>
    <span>${e}</span></label>`).join(``);return`<div class="competency-answer">
    <h4>${C(t(a))}</h4>
    <p class="hint" lang="${C(e.language)}">${C(e.prompt)}</p>
    <div class="competency-evidence">${o}</div>
    ${s?`<fieldset><legend>${C(t(a))}自評</legend>${s}</fieldset>`:``}
  </div>`}function ia(e,t,n,r){return`<section class="panel competency-review" aria-labelledby="competency-title">
    <h2 id="competency-title">六項能力回顧</h2>
    <p class="hint">展開每項睇原答。按你嘅自評，同一題勾齊重點就會標為「已展示」。未完成自評或只揀方向會顯示「可以加強」。呢度唔會按錄音內容評分。自評只留喺今局，唔影響上面嘅摘要。</p>
    ${na(e,n).map((e,i)=>`<details data-competency="${i}">
      <summary>${e.title}<span data-competency-status="${e.status}">${e.status}</span></summary>
      <p role="status" class="hint" data-competency-reason>${e.reason}</p>
      ${e.questions.map(e=>ra(e,t,n,r)).join(``)}
      <p class="note">${e.tip}</p>
      ${e.retry?`<button type="button" class="outline" data-retry-topic="${e.retry}">重答「${C(t(e.retry))}」</button>`:``}
    </details>`).join(``)}
  </section>`}function aa(e,t,n){let r=e.closest(`[data-competency]`);if(!r)return;let i=e.dataset.competencyCheck,a=Number(e.dataset.point),o=t.find(e=>e.key===i);if(!o||!Object.hasOwn(di,i)||!Number.isInteger(a)||a<0||a>=ta(o).length)return;let s=[...n.get(i)||[]];s[a]=e.checked,n.set(i,s);let c=na(t,n)[Number(r.dataset.competency)],l=r.querySelector(`[data-competency-status]`);l.dataset.competencyStatus=l.textContent=c.status,r.querySelector(`[data-competency-reason]`).textContent=c.reason}var oa=50,sa=1500,ca=.014,la=e=>Math.max(0,Math.min(1,e));function ua(e,t){return e[Math.floor((e.length-1)*t)]}function da(e,t){let n=Array(60).fill(0);for(let{ms:r,rms:i}of e){let e=Math.min(n.length-1,Math.floor(r/t*n.length));n[e]=Math.max(n[e],i)}return n}function eo(e,t){if(!Number.isFinite(t)||t<=0||!e.length)return;let n=0,r=0;for(let{ms:i,rms:a}of e){if(!Number.isFinite(i)||i<n||i>t||!Number.isFinite(a)||a<0||a>1)return;r=Math.max(r,i-n),n=i}if(Math.max(r,t-n)>300||e.length*oa<t*.7)return;let i={durationMs:t,wave:da(e,t)};if(t<2e3)return{...i,status:`short`};let a=e.map(e=>e.rms).sort((e,t)=>e-t),o=ua(a,.1),s=ua(a,.97);if(s<.003||s<o*1.9)return{...i,status:`unclear`};let c=Math.max(.002,s*.09,Math.min(o*2.5,s*.4)),l=e.filter(e=>e.rms>=c),u=[];for(let{ms:e}of l){let t=u.at(-1);!t||e-t.end>200?u.push({start:e,end:e,count:1}):(t.end=e,t.count++)}let d=u.filter(e=>e.count>=3);if(d.reduce((e,t)=>e+t.count,0)*oa<600)return{...i,status:`unclear`};let f=0;for(let e=1;e<d.length;e++)d[e].start-d[e-1].end-oa>=sa&&f++;let p=ua(l.map(e=>e.rms).sort((e,t)=>e-t),.8);return{...i,status:`measured`,waitMs:Math.max(0,d[0].start-oa),pauses:f,lowVolume:p<ca}}function to(e,t=()=>{},n=globalThis){let r,i,a,o,s,c=!1,l=[];function u(){if(!c){c=!0,o!==void 0&&n.clearInterval(o);try{i?.disconnect()}catch{}try{a?.disconnect()}catch{}try{r?.close()?.catch(()=>{})}catch{}l.length=0}}try{let d=n.AudioContext||n.webkitAudioContext;if(!d)throw Error(`Web Audio unavailable`);s=n.performance.now(),r=new d,i=r.createMediaStreamSource(e),a=r.createAnalyser(),a.fftSize=2048,i.connect(a);let f=typeof a.getFloatTimeDomainData==`function`,p=f?new Float32Array(a.fftSize):new Uint8Array(a.fftSize);r.state===`suspended`&&r.resume().catch(u),o=n.setInterval(()=>{if(!(c||r.state!==`running`))try{f?a.getFloatTimeDomainData(p):a.getByteTimeDomainData(p);let e=0;for(let t=0;t<p.length;t++){let n=f?p[t]:(p[t]-128)/128;e+=n*n}let r=la(Math.sqrt(e/p.length));l.push({ms:n.performance.now()-s,rms:r}),t(r)}catch{u()}},oa)}catch{u()}return{finish:function(){if(!c)try{return eo(l,n.performance.now()-s)}finally{u()}},cancel:u}}function no(e){let t=Math.max(.03,...e);return`<svg class="voice-wave" viewBox="0 0 300 48" preserveAspectRatio="none" role="img" aria-label="錄音音量波形，由左至右顯示聲音強弱">
    ${e.map((e,n)=>{let r=Math.max(1,Math.round(21*Math.sqrt(la(e/t)))),i=n*5+2.5;return`<line x1="${i}" x2="${i}" y1="${24-r}" y2="${24+r}"/>`}).join(``)}
  </svg>`}var ro=e=>(e/1e3).toFixed(1)+` 秒`;function io(e){if(!e||!Number.isFinite(e.durationMs)||!Array.isArray(e.wave)||!e.wave.every(Number.isFinite))return``;let t=e.status===`measured`&&Number.isFinite(e.waitMs)&&Number.isInteger(e.pauses),n=[];return t?(e.lowVolume&&n.push(`收音偏細。試吓將咪移近少少，再回聽第一句。`),e.waitMs>=3e3&&n.push(`開口前可以先諗一個關鍵詞，用一句短答講重點，再補例子。`),e.pauses&&n.push(`回聽較長嘅停頓。如果當時搵緊字，試用「例如」接住講一件具體嘅事。`),n.length||n.push(`回聽第一句，試吓喺重點同例子之間停一停，俾聽眾跟上。`)):n.push(e.status===`short`?`錄音較短，未能估計等候同停頓。試講一個完整例子再回聽。`:`未能分辨說話同背景聲。試吓先回聽，再喺安靜位置試咪。`),`<section class="voice-feedback" aria-label="錄音回顧">
    <dl>
      <div><dt>錄音時長</dt><dd>${ro(e.durationMs)}</dd></div>
      ${t?`<div><dt>開口前等候</dt><dd>約 ${ro(e.waitMs)}</dd></div>
        <div><dt>較長停頓</dt><dd>${e.pauses} 次</dd></div>`:``}
    </dl>
    ${no(e.wave)}
    ${n.map(e=>`<p>${e}</p>`).join(``)}
    ${t?`<p class="hint">按音量估算，背景聲會影響結果。只計回答中途至少 ${ro(sa)} 嘅停頓。</p>`:``}
  </section>`}var ao=[...new Set(y.map(e=>e.year).filter(Boolean))].sort().reverse(),oo=[[`香港大學`,`港大`,`hku`,`university of hong kong`,`the university of hong kong`],[`香港中文大學`,`中大`,`中文大學`,`cuhk`,`chinese university of hong kong`,`the chinese university of hong kong`],[`香港理工大學`,`理大`,`理工大學`,`polyu`,`poly u`,`hong kong polytechnic university`,`the hong kong polytechnic university`],[`香港科技大學`,`科大`,`科技大學`,`hkust`,`ust`,`hong kong university of science and technology`,`the hong kong university of science and technology`],[`香港城市大學`,`城大`,`城市大學`,`cityu`,`cityuhk`,`city university of hong kong`],[`香港教育大學`,`教大`,`教育大學`,`eduhk`,`education university of hong kong`,`the education university of hong kong`],[`香港浸會大學`,`浸大`,`浸會大學`,`hkbu`,`bu`,`hong kong baptist university`],[`嶺南大學`,`嶺大`,`嶺南`,`lu`,`lingnan`,`lingnan university`],[`香港都會大學`,`都大`,`都會大學`,`hkmu`,`hong kong metropolitan university`],[`香港恒生大學`,`恒大`,`恆大`,`恒生大學`,`恆生大學`,`香港恆生大學`,`hsuhk`,`hang seng university of hong kong`,`the hang seng university of hong kong`],[`香港樹仁大學`,`樹仁`,`樹仁大學`,`hksyu`,`hong kong shue yan university`],[`聖方濟各大學`,`聖方濟各`,`sfu`,`saint francis university`],[`東華學院`,`東華`,`twc`,`tung wah college`],[`香港珠海學院`,`珠海學院`,`珠海`,`hkchc`],[`香港高等教育科技學院`,`thei`],[`香港演藝學院`,`演藝學院`,`hkapa`],[`香港伍倫貢學院`,`伍倫貢`,`uowchk`,`uow college hong kong`],[`職業訓練局（VTC）`,`職業訓練局`,`職訓局`,`vtc`],[`理大香港專上學院（HKCC）`,`理大香港專上學院`,`香港專上學院`,`理大專上學院`,`hkcc`,`polyu hkcc`],[`香港理工大學專業進修學院`,`理大專業進修學院`,`speed`,`polyu speed`],[`香港大學附屬學院`,`港大附屬學院`,`hku space cc`,`hku space community college`,`hkuspace cc`],[`香港大學專業進修學院`,`港大專業進修學院`,`hku space`,`hkuspace`],[`香港大學專業進修學院保良局何鴻燊社區書院`,`hpshcc`,`保良局何鴻燊社區書院`],[`香港中文大學專業進修學院`,`中大專業進修學院`,`cuscs`],[`香港都會大學李嘉誠專業進修學院`,`李嘉誠專業進修學院`,`lipace`,`hkmu lipace`],[`香港浸會大學國際學院`,`浸大國際學院`,`cie`,`hkbu cie`],[`香港浸會大學持續教育學院`,`浸大持續教育學院`,`hkbu sce`],[`嶺南大學持續進修學院`,`嶺大持續進修學院`,`lingnan life`]],so=new Map(y.map(({institution:e})=>[m(e),e]));for(let[e,...t]of oo)for(let n of t)so.set(n,e);var co=Math.max(...Array.from(so.keys(),e=>e.split(` `).length)),lo=[...so.keys()].filter(e=>/^[\p{Script=Han}]+$/u.test(e)).sort((e,t)=>t.length-e.length),uo=new Map([[`ugc`,`ugc`],[`教資會`,`ugc`],[`教資會資助`,`ugc`],[`ugc-funded`,`ugc`],[`sssdp`,`sssdp`],[`指定專業`,`sssdp`],[`指定專業/界別課程資助計劃`,`sssdp`],[`一般自資`,`self`],[`自資`,`self`],[`self-financing`,`self`],[`其他公帑資助`,`public`]]),es={...ut,...p},ts=new Map([...Object.entries(es).map(([e,t])=>[m(t),e]),[`試演`,`audition`],[`試音`,`audition`],[`體能`,`physical`],[`體測`,`physical`],[`資料有差異`,`conflict`],[`資料不一致`,`conflict`],[`免面試`,`none`],[`小組面試`,`group`],[`小組討論`,`group`],[`無面試`,`none`],[`不用面試`,`none`],[`毋須面試`,`none`],[`邀請面試`,`invited`],[`面試待核實`,`unknown`],[`group-interview`,`group`]]);function ns(e,t){return!t||e.schedule.kind===t||e.schedule.tags.includes(t)}function rs(e){let t=e.replace(/([a-z])(?=\p{Script=Han})/gu,`$1 `).replace(/\bgroup interview\b/g,`group-interview`).replace(/\bgroup discussion\b/g,`小組討論`).split(` `).filter(Boolean),n=[];for(let e=0;e<t.length;e++){let r=t[e];for(let n=Math.min(co,t.length-e);n>1;n--){let i=t.slice(e,e+n).join(` `);if(so.has(i)){r=i,e+=n-1;break}}let i=so.has(r)?r:lo.find(e=>r.startsWith(e));i&&(n.push({school:so.get(i)}),r=r.slice(i.length)),r&&(uo.has(r)?n.push({funding:uo.get(r)}):r===`首志願須面試`?n.push({label:r}):ts.has(r)?n.push({interview:ts.get(r)}):[`不收新生`,`已合併`,`已更名`].includes(r)?n.push({change:r}):r===`練習小組討論`?n.push({practice:`group`}):r===`醫科`?n.push({alias:`醫科`,title:`內外全科`}):r===`社工`?n.push({alias:`社工`,title:`社會工作`}):r===`ai`?n.push({pattern:/\bai\b|人工智能|artificial intelligence/}):/^[a-z]{2,3}$/.test(r)?n.push({pattern:RegExp(`\\b`+r+`(?=\\b|\\d)`)}):n.push({text:r}))}return n}function is(e){let t=new Set,n=e.normalize(`NFKC`).replace(/收生異動|已停收|不收新生|停收|已合併|已更名/g,e=>(t.add(`changes`),e===`收生異動`?` `:` `+(e===`已停收`||e===`停收`?`不收新生`:e)+` `)).replace(/\bjs[ -]+(?=\d{4}\b)/gi,`JS`).replace(/\b(ugc|sssdp)(?=20\d{2}\b)/gi,`$1 `).replace(/學年待核實|(?<![a-z0-9])((?:20)?\d{2})\s*[/–-]\s*((?:20)?\d{2})(?![a-z0-9])(?:\s*學年)?|(?<![a-z0-9])(20\d{2})(?![a-z0-9])(?:\s*學年)?/gi,(e,n,r,i)=>(i?t.add(i+`/`+String(Number(i)+1).slice(-2)):n?t.add((n.length===2?`20`:``)+n+`/`+r.slice(-2)):t.add(`unknown`),` `)).trim().replace(/\s+/g,` `),[r=``]=t,i=[...t].some(e=>e!==`unknown`&&e!==`changes`&&!ao.includes(e));return{year:r,years:[...t],unsupported:i,withoutYear:n,terms:rs(m(n))}}function as(e,t){return t.unsupported||t.years.length>1||t.year&&!g(e,t.year)?!1:t.terms.every(t=>t.label?e.schedule.label===t.label:t.change?e.intake?.label.includes(t.change)??!1:t.school?e.institution===t.school:t.funding?e.fundingInfo.type===t.funding:t.interview?ns(e,t.interview):t.practice===`group`?!0:t.title?e.title.includes(t.title)&&!/社會工作[）)]?除外/.test(e.title):t.pattern?t.pattern.test(e.searchText):e.searchText.includes(t.text))}function os(e,t,n){let r=[`funding`,`institution`,`subject`,`level`,`interview`].filter(e=>t[e]);if(!r.length)return{};let i=[],a=-1;for(let o of e){if(!g(o,n))continue;let e=r.filter(e=>{let n=t[e];return e===`subject`?n===`area:`+o.area||n===`subject:`+o.subject:e===`interview`?ns(o,n):(e===`funding`?o.fundingInfo.type:o[e])===n}),s=e.length*2**r.length+r.reduce((t,n)=>t*2+Number(e.includes(n)),0);if(s>a&&(a=s,i=e),i.length===r.length)break}return Object.fromEntries(r.map(e=>[e,i.includes(e)?t[e]:``]))}var ss=`interview.recentCourses.v1`,cs=`interview.lastDraw.v1:`;function ls(e,t){let n=[];for(let r=0;r<e.length;r++){let i=e.key(r);i?.startsWith(`interview.lastDraw.v1:`)&&(!t||t.has(i.slice(22)))&&n.push(i)}for(let t of n)e.removeItem(t);t||e.removeItem(ss)}function us(e,t){return e&&e.mode===t.mode&&e.text===t.text&&e.clip===t.clip&&e.choice===t.choice&&e.materialCitation===t.materialCitation&&e.followUp?.zh===t.followUp?.zh}function ds(e){return!!(e?.typed?.trim()||e?.clip||e?.materialCitation)}var ec={campus:`從考生視角望向校園入口，學校門外掛有面試日指示牌`,study:`校園自修室，書桌上擺放面試準備文件`,reception:`從考生視角望向校園報到櫃位，職員坐喺櫃位後面`,waiting:`從考生座位望向面試室門口，旁邊有兩位考生等候`,interview:`李老師和陳老師坐在面試桌對面`,exit:`面試結束後從校園走廊望向學校出口`},tc=(e,t=!1)=>`./scenes/${e}${t?`-mobile`:``}.webp`;function w(e,t={}){let{className:n=``,note:r=``}=t;return`<div class="campus-stage ${n}" data-campus-stage="${e}">
    <span class="campus-picture" role="img" aria-label="${ec[e]}"></span>
    ${r?`<span class="art-note">${r}</span>`:``}
  </div>`}var nc=[[0,`主畫面`,`揀課程後由面試通知開始。`],[2,`面試通知`,`閱讀報到時間、地點、文件和語言，然後前往接待處。`],[4,`校園報到`,`核對房間並出示文件，領取候考號碼。等候區叫到你嘅號碼先可以入場。`],[5,`面試室`,`可以喺答題工具請老師澄清題意。面試途中會按課程安排實作，小組協作題亦可以練習回應模擬考生。`],[8,`離場`,`補充最後一點後，聽老師交代模擬結果通知渠道，離場再睇練習報告。`],[6,`面試報告`,`答完即睇一個優點、一個改進重點和一個參考答法。可展開逐題回顧。`]],T={page:0,course:2,lang:e(v[2]),venue:``,index:0,draw:null,answers:new Map,queue:null,selfReview:[!1,!1]},{programme:rc,officialCourse:ic,courseDetails:ac,freeQuestion:oc,parentOf:sc,questionLabel:E,route:D,question:O,isEnglish:cc,questionLanguage:lc,parentEntry:uc,content:k,currentPrompt:dc,defaultResponse:el,choiceOutline:tl,answeredCount:nl,reportEntries:rl,entryFor:il}=ue(T),al={choice:`選擇題`,type:`打字`,mic:`錄音`},ol=e=>String(e).padStart(2,`0`),A=document.querySelector(`#screen`),j=document.querySelector(`#dialog`),sl=function({view:e=window,loadWorld:t=()=>dt(()=>import(`./scene-world-CbbB_0Lv.js`),__vite__mapDeps([0,1,2]),import.meta.url)}={}){let{document:n,navigator:r}=e,i=e.matchMedia(`(prefers-reduced-motion: reduce)`),a=e.matchMedia(`(prefers-reduced-data: reduce)`),o=n.querySelector(`#scene-mode`),s=n.querySelector(`#scene-feedback`),c=n.querySelector(`#scene-backdrop`),l=c.querySelector(`.campus-model`),u=c.querySelector(`source`),d=c.querySelector(`img`),f,p,m,h=i.matches||a.matches||r.connection?.saveData===!0,g=!h&&o.querySelector?.(`option[value=auto]`)!=null,ee;o.value=h?`static`:g?`auto`:`live`,o.addEventListener(`change`,()=>{if(s.textContent=``,g=o.value===`auto`,o.value===`static`)return ne();h=!1,ie()});function _(e){c.dataset.sceneMode=e,f&&(f.stage.dataset.sceneMode=e)}function te(e,t){let n=e===`waiting`&&t?`waiting-ready`:e;u.srcset=tc(n,!0),d.src=tc(n)}function v(){let e=ee;ee=void 0,e?.()}function ne(){if(h)return;h=!0,g=!1,o.value=`static`,_(`static`);let e=p;p=void 0,e?.dispose(),delete l.dataset.roomModel,f?.onStatic?.(),v()}function re(){h||(s.textContent=`暫時未能顯示 3D，已轉用靜態場景。你可以繼續練習。`,ne())}function ie(){if(f&&f.stage.isConnected){if(g&&f.name===`campus`)p&&(p.dispose(),p=void 0,delete l.dataset.roomModel),_(`static`);else if(h)_(`static`),f.onStatic?.();else if(p)try{p.present(l,f.name,{...f,fullScreen:!0}),h||_(`live`)}catch{re()}else m||=t().then(({createSceneWorld:e})=>{h||g&&f?.name===`campus`||(p=e(re),ie())}).catch(re).finally(()=>{m=void 0})}}return{show:function(e,t={}){let n=e.querySelector(`[data-campus-stage]`);if(!n)return;let r=t.name||n.dataset.campusStage,i=n.querySelector(`.campus-picture`);f?.stage!==n&&f&&delete f.stage.dataset.sceneMode,c.dataset.campusScene=r,te(r,t.ready),i.setAttribute(`aria-label`,ec[r]),f={...t,stage:n,name:r},ie()},setReady(e){f&&(f.ready=e,f.name===`waiting`&&te(f.name,e)),p?.setReady(e)},play(e,t){return!p||h||i.matches?!1:(ee=t,p.play(e,v)?!0:(ee=void 0,!1))},skip(){p?.cancel(),v()},cancel(){p?.cancel(),ee=void 0}}}(),cl,M,N=function({refresh:e,halt:t,running:n,resume:r,onLevel:i,device:a=globalThis,analyze:o=to}){let s;function c(e){if(clearTimeout(e.timeout),e.coach){try{s===e?e.stats=e.coach.finish():e.coach.cancel()}catch{}e.coach=void 0}for(let t of e.stream?.getTracks()??[])t.stop();e.stream=void 0}function l(){if(!s)return;let e=s;s=void 0,t();try{e.recorder?.state===`recording`&&e.recorder.stop()}catch{}finally{c(e),e.draft.mic=e.draft.clip?`review`:`ready`}}function u(t,n){s===t&&(l(),t.draft.micError=n,e(`[data-action="record"]`))}function d(n){let r=s;if(r){if(!r.recorder)l(),e(),n?.();else if(n&&(r.afterSave??=n),r.draft.mic!==`stopping`&&r.recorder.state===`recording`){r.draft.mic=`stopping`,t();try{r.recorder.stop()}catch{return u(r,`未能完成錄音，請重試或切換打字。`)}c(r),s===r&&e()}}}return{start:async function(l){if(s)return;if(l.micError=``,!a.MediaRecorder||!a.navigator?.mediaDevices?.getUserMedia){l.micError=`目前環境未能錄音。請用 HTTPS 或本機預覽，亦可切換打字。`,e(`[data-action="record"]`);return}a.speechSynthesis?.cancel();let f=n(),p=s={draft:l,chunks:[]};l.mic=`requesting`,t(),e();try{if(p.stream=await a.navigator.mediaDevices.getUserMedia({audio:!0}),s!==p)return c(p);let n=p.recorder=new a.MediaRecorder(p.stream);n.addEventListener(`dataavailable`,e=>{e.data.size&&s===p&&p.chunks.push(e.data)}),n.addEventListener(`error`,()=>u(p,`錄音中斷，請重試或切換打字。`)),n.addEventListener(`stop`,()=>{if(c(p),s===p){if(!p.chunks.length)return u(p,`未有錄到聲音。請再試一次。`);s=void 0,l.clip=new Blob(p.chunks,{type:n.mimeType||p.chunks[0].type}),l.voice=p.stats,l.mic=`review`,t(),e(p.afterSave?void 0:`[data-action="record"]`),p.afterSave?.()}}),n.start(),l.mic=`recording`,r({wasRunning:f,retake:!!l.clip})||(p.timeout=setTimeout(()=>{s===p&&d()},9e4));try{p.coach=o(p.stream,i)}catch{}e(`[data-action="stop-record"]`)}catch(e){u(p,[`NotAllowedError`,`SecurityError`].includes(e.name)?`未能取得咪高峰權限。請允許後重試，或切換打字。`:`暫時無法使用咪高峰。請檢查裝置，或切換打字。`)}},stop:d,cancel:l,get busy(){return!!s}}}({onLevel:function(e){let t=globalThis.document?.getElementById(`voice-meter`);t&&Number.isFinite(e)&&(t.parentElement.hidden=!1,t.value=Math.sqrt(la(e*3)))},refresh:e=>o0(j.open?void 0:e),running:()=>z.running,halt:()=>Q(),resume:function({wasRunning:e,retake:t}){let n=T.style===`timed`,r=A.querySelector(`#speech-status`);return r&&(r.textContent=``),(n||e)&&z.start(_(T),n&&t),n}}),P=new Map,ll=new URLSearchParams(location.search),F=se(ll),ul=ll.get(`shared`)===`1`||ll.has(`lesson`),I,L=ul,dl=new Map,R=new Map,eu;function tu(){dl.clear(),R.clear(),I=eu=void 0,Object.assign(T,{style:`standard`,timeLimit:void 0,retry:null,round:0,short:null})}var nu=[],z=st({onChange:nv,onExpire:function(){let e=A.querySelector(`#speech-status`);T.style===`timed`?(N.busy&&N.stop(),e&&(e.textContent=ev)):e&&M?.mic===`recording`&&(e.textContent=tv)}}),ru,iu=3e3,au=2,ou=new Map,B,su,V={year:``,autoYear:!1,institution:``,subject:``,level:``,funding:``,interview:``,search:``,byJob:!1,job:``,browse:!1,page:1},H={...V},U=[],W,cu=0;function lu(){U.length=0,H.byJob=!1,H.job=``,H.browse=!1}function uu(){let e=A.querySelector(`#career-tray`);e&&(e.innerHTML=W?.comparisonTray(U)??``)}function du(e){$(`畢業出路`,W.profileView(e,U,H.job.trim()),!0)}function ed(){if(!U.length)return j.close();$(`比較課程出路`,W.comparisonView(U),!0)}function td(e){j.open&&j.close(),Object.assign(H,{job:e,byJob:!0,page:1,browse:!1}),J=null,um(),dm(A.querySelector(`#occupation`))}async function nd(e){if(![0,id].includes(T.page))return;let t=e.dataset,n=++cu,r=A.querySelector(`#career-status`);if(!W){if(!r)return;r.textContent=`正在載入職業資料…`;try{W=await dt(()=>import(`./career-view-Cxmgskkr.js`),__vite__mapDeps([3,4,5]),import.meta.url)}catch{if(!e.isConnected||n!==cu||j.open!==j.contains(e))return;let t=`暫時未能載入職業資料，請檢查連線後重新整理。其他練習仍可使用。`;j.open?$(`畢業出路`,`<p role="alert">`+t+`</p>`):r.textContent=t;return}r.textContent=``}if(!e.isConnected||n!==cu||j.open!==j.contains(e))return;if(t.careers!==void 0)return du(Number(t.careers));if(t.careerRelated!==void 0)return Object.assign(H,V,{year:H.year}),td(t.careerRelated);if(t.careerMode!==void 0){if(t.careerMode===`close`)return Object.assign(H,{byJob:!1,job:``,page:1}),J=null,um();let e=``;return t.careerMode===`use-query`&&(e=is(H.search).withoutYear,H.search=``,H.autoYear=!1),td(e)}if(t.job!==void 0)return td(t.job);if(t.careerList!==void 0){let e=is(H.search),t=ap().filter(t=>as(t,e));return $(`職業一覽`,W.jobList(t),!0)}if(t.careerWiden!==void 0){let e=H.job;return Object.assign(H,V),td(e)}if(t.careerStart!==void 0){let e=W.careerLesson(Number(t.careerStart),Number(t.occupation),j.querySelector(`#career-lang`).value);return e?cf(e):void 0}if(t.careerClear!==void 0)return U.length=0,uu(),dm(A.querySelector(`#catalog-search`));if(t.careerCompare!==void 0)return ed();let i=Number(t.careerToggle??t.careerRemove);if(!y[i])return;let a=B?.closest(`#career-tray`),o=U.indexOf(i);if(o>=0?U.splice(o,1):t.careerToggle!==void 0&&U.length<2&&U.push(i),uu(),a&&(B=A.querySelector(`#career-tray button`)??A.querySelector(`#catalog-search`)),t.careerRemove!==void 0)return U.length||(B=A.querySelector(`#catalog-search`)),ed();let s=j.querySelector(`#career-lang`).value;du(i),j.querySelector(`#career-lang`).value=s,j.querySelector(`[data-career-toggle]`).focus()}var rd=15,id=7,ad=8,od=3,sd=5e3,cd=v.map(function(e){return JSON.stringify([e.institution,e.code||e.title,...e.archived?[e.year||`unknown`]:[]])}),ld=new Map(cd.map((e,t)=>[e,t])),G=new Map,ud=!0,K=[],dd=!0,ef=null,tf;function nf(){if(L)return[];if(!dd)return K;try{let e=JSON.parse(localStorage.getItem(`interview.recentCourses.v1`)??`[]`);if(Array.isArray(e))return[...new Set(e.filter(e=>ld.has(e)))].slice(0,od)}catch{}return K}function rf(e){if(L)return;let t=cd[e],n=nf();if(K=[t,...n.filter(e=>e!==t)].slice(0,od),dd&&n[0]!==t)try{localStorage.setItem(ss,JSON.stringify(K))}catch{dd=!1}}function af(e){let t;try{t=localStorage,e.length?t.setItem(ss,JSON.stringify(e)):t.removeItem(ss)}catch{if(t)return!1}return K=e,!0}function of(){let e=cs+cd[T.course],t=G.get(e);if(ud&&!L)try{t=JSON.parse(localStorage.getItem(e))??t}catch{}T.round=ar(t?.round);let n=i(T.course,T.lang,T.round);T.draw=d(n,t,T.lang);let r=Object.fromEntries(Object.entries(T.draw).map(([e,t])=>[e,t.id]));if(r.round=T.round,G.set(e,r),ud&&!L)try{localStorage.setItem(e,JSON.stringify(r))}catch{ud=!1}}function sf(t){return df(()=>{N.cancel(),P.clear(),tu(),M=void 0,Object.assign(T,{course:t,draw:null,groupTask:null,lang:e(v[t]),venue:``,answers:new Map,index:0,queue:null,selfReview:[!1,!1]}),Z(2)})}function cf(e){return df(()=>{lf(),I={role:0,values:[[``,``],[``,``]]},Object.assign(T,e,{venue:``}),Z(5)})}function lf(){N.cancel(),P.clear(),tu(),M=void 0,Object.assign(T,{draw:null,groupTask:null,answers:new Map,index:0,queue:null,selfReview:[!1,!1]})}function uf(){return I?.values.some(e=>e.some(e=>e.trim()))||R.size>0||!!T.retry||[...T.answers.values()].some(e=>![`skip`,`pending`].includes(e.mode))||[...P.values()].some(ds)||T.page===5&&(ds(M)||N.busy)}function df(e){if(!uf())return e();su=e,$(`清除作答紀錄？`,`<p>繼續會清除本局答案、草稿、錄音、自評同觀察表。</p>
    <div class="actions end"><button class="quiet" data-action="close">留低回顧</button>
      <button class="cta" data-action="confirm-exit">清除並繼續</button></div>`)}function ep(e,t,n=``){return`<header class="screen-head"><p class="eyebrow">${e}</p><h1>${t}</h1>${n?`<p class="sub">${n}</p>`:``}</header>`}function tp(e,t,n=`cta`){return`<button class="${n}" data-step="${e}">${t}</button>`}function q(e,t,n){return`<option value="${b(e)}" ${e===n?`selected`:``}>${b(t)}</option>`}function np(e){return[e.institution,e.code].filter(Boolean).map(b).join(` · `)}function rp(e,t){let n=new Map;for(let r of e){let e=r[t];n.has(e)||n.set(e,[]),n.get(e).push(r)}return[...n.entries()].sort(([e],[t])=>e.localeCompare(t,`zh-HK`))}function ip(){return!!(H.year||H.institution||H.subject||H.level||H.funding||H.interview)}function ap(e){let{institution:t,subject:n,level:r,funding:i}=H;return y.filter(a=>g(a,H.year)&&(e===`institution`||!t||a.institution===t)&&(e===`subject`||function(e,t){return!t||t===`area:`+e.area||t===`subject:`+e.subject}(a,n))&&(e===`level`||!r||a.level===r)&&(e===`interview`||ns(a,H.interview))&&(e===`funding`||!i||a.fundingInfo.type===i))}function op(){let e=new Map(rp(ap(`subject`),`area`));return q(``,`所有學科`,H.subject)+en.map(t=>{let n=e.get(t);return n?`<optgroup label="${b(t)}">
      ${q(`area:`+t,`全部${t} · ${n.length}`,H.subject)}
      ${rp(n,`subject`).map(([e,n])=>e===t?``:q(`subject:`+e,`${e} · ${n.length}`,H.subject)).join(``)}
    </optgroup>`:``}).join(``)}function sp(){let e=ap(`funding`);return q(``,`所有資助類別`,H.funding)+Object.entries(s).map(([t,n])=>{let r=e.filter(e=>e.fundingInfo.type===t).length;return r?q(t,`${n} · ${r}`,H.funding):``}).join(``)}function cp({type:e,label:t}){return`<span class="funding-badge" data-funding="${e}">${b(t)}</span>`}function lp({fundingInfo:e,fundingNote:t}){return`<p class="funding-details hint">${cp(e)} ${b(e.detail)}</p>${t?`<p class="hint year-note">${b(t)}</p>`:``}`}function up(e,n){return e.intake?`<button class="course" data-change-info="${e.index}">
    <span class="change-label">${b(e.intake.label)}</span>
    <strong>${b(e.title)}</strong><small>${n}</small>
    <span class="course-cohort">查閱異動及官方來源 →</span></button>`:`<button class="course" data-start-course="${e.index}" aria-label="${b(e.title)} · ${np(e)} · ${b(e.fundingInfo.label)} · ${b(o(e))} · ${b(t(e.schedule))} · 開始模擬面試">
    ${cp(e.fundingInfo)}
    ${e.schedule.kind===`conflict`?`<span class="change-label">先向院校確認</span>`:``}
    <strong>${b(e.title)}</strong>
    <small>${n}</small>
    <span class="course-cohort">${b(o(e))} · ${b(t(e.schedule))}</span>
    ${e.formerTitles?`<small>曾用名 · `+e.formerTitles.map(b).join(`、`)+`</small>`:``}
    ${e.fundingNote?.includes(`須獲評審批准`)?`<small>轉辦須獲評審批准，請先核實</small>`:``}
    <span class="course-arrow" aria-hidden="true">→</span>
  </button>`}function dp(e){let{index:t}=e,n=[e.institution,e.subject,e.level,e.code].filter(Boolean).map(b).join(` · `);return e.intake?`<article class="course-tile change-tile">${up(e,n)}</article>`:`<article class="course-tile" style="--stripe:${r[t].color}">
    ${up(e,n)}
    ${H.job.trim()?`<p class="career-match">相關職業 · `+W.matchRoles(t,H.job).map(e=>b(e.title)+(e.gated?`（核對資格）`:``)).join(`、`)+`</p>`:``}
    <div class="tile-actions">
      <button class="back small tile-link" data-library="${t}" aria-label="${b(e.title)} · ${np(e)} · ${b(o(e))} · 課程詳情及題庫">詳情及題庫 <span aria-hidden="true">↗</span></button>
      <button class="back small tile-path" data-careers="${t}" aria-label="${b(e.title)} · 畢業出路">畢業出路</button>
      ${ni(t)}
    </div>
  </article>`}function em(e){if(!H.browse&&!ip()&&!e.terms.length&&!e.year&&!H.job.trim())return`<p class="hint catalog-count" id="catalog-count" role="status">共 ${ap().length} 個選項。<button type="button" class="path-text" data-browse-all>瀏覽全部課程 →</button></p>`;let t=H.job.trim(),n=e.withoutYear.toUpperCase().replace(/^JS[ -]+/,`JS`),r=ap().filter(n=>as(n,e)&&(!t||W.matchRoles(n.index,t).length)).sort((e,t)=>Number(t.code===n)-Number(e.code===n)||e.title.localeCompare(t.title,`zh-HK`)||e.institution.localeCompare(t.institution,`zh-HK`)),i=!H.year&&!t&&e.terms.length&&!ip()?y.filter(t=>t.intake&&as(t,e)):[],a=Math.ceil(r.length/rd);H.page=Math.min(H.page,Math.max(1,a));let o=(H.page-1)*rd,s=r.slice(o,o+rd);return`<p class="hint catalog-count" id="catalog-count" tabindex="-1" role="status">${r.length?`共 ${r.length} 個課程${a>1?` · 顯示 ${o+1}–${o+s.length}`:``}`:i.length?`符合的舊課程已有收生異動。`:`搵唔到符合嘅課程，試吓改關鍵字。`}</p>
  ${i.length?`<div class="review-matches"><span>另有 ${i.length} 個舊條目</span>
    ${i.slice(0,3).map(e=>`<button class="path-text" data-change-info="${e.index}">${b(e.code||e.title)} · ${b(e.intake.label)} ↗</button>`).join(``)}
    ${i.length>3?`<button class="back small" data-catalog-query="year:changes">查看全部異動</button>`:``}</div>`:``}
  ${!r.length&&t&&!im(e)?`<div class="no-path">
    <button class="outline small" data-career-list>瀏覽職業一覽</button>
    ${ip()||H.search?`<button class="outline small" data-career-widen>只按職業搜尋</button>`:``}</div>`:``}
  ${!r.length&&!i.length&&!t&&e.terms.length&&!im(e)?`<button class="outline small" data-career-mode="use-query">改按職業搜尋</button>`:``}
  ${!r.length&&ip()&&e.terms.length&&!im(e)?`<button class="outline small" data-catalog-query="clear-filters">只按關鍵字搜尋</button>`:``}
  ${s.length?`<div class="courses">${s.map(dp).join(``)}</div>`:``}
  ${a>1?`<nav class="catalog-pagination" aria-label="課程分頁">
    <button class="outline small" data-catalog-page="${H.page-1}" ${H.page===1?`disabled`:``}>← 上一頁</button>
    <span class="hint">第 ${H.page}／${a} 頁</span>
    <button class="outline small" data-catalog-page="${H.page+1}" ${H.page===a?`disabled`:``}>下一頁 →</button>
  </nav>`:``}`}var J=null;function tm(){return J??!(H.search.trim()||H.byJob)}function nm(){let e=tm(),t=A.querySelector(`[data-action="toggle-filters"]`);t.setAttribute(`aria-expanded`,String(e)),t.textContent=e?`收起篩選`:`更多篩選`,A.querySelector(`.catalog-hints`).hidden=!!H.search.trim()||H.byJob;let n=A.querySelector(`.job-hints`);n&&(n.hidden=!!H.job)}function rm(){let e=ap(`interview`),t=Object.entries(es).map(([t,n])=>{let r=e.filter(e=>ns(e,t)).length;return r?q(t,`${n} · ${r}`,H.interview):``}).join(``);return`<div class="catalog-filter-header">
      <div class="catalog-field cohort-field">
        <label for="catalog-year">收生學年</label>
        <select id="catalog-year" class="select" data-catalog-filter="year" aria-describedby="catalog-guidance">
          ${[[``,`課程名錄（跨學年）`],...ao.map(e=>[e,e]),[`unknown`,`學年待核實`],[`changes`,`收生異動（停收及更名）`]].map(([e,t])=>q(e,t,H.year)).join(``)}
        </select>
      </div>
      <button type="button" class="outline small" data-action="toggle-filters" aria-controls="catalog-advanced" aria-expanded="${tm()}">${tm()?`收起篩選`:`更多篩選`}</button>
    </div>
    <div class="catalog-filters" id="catalog-advanced">
      <div class="catalog-field">
        <label for="catalog-funding">資助類別</label>
        <select id="catalog-funding" class="select" data-catalog-filter="funding">
          ${sp()}
        </select>
      </div>
      <div class="catalog-field">
        <label for="catalog-institution">院校</label>
        <select id="catalog-institution" class="select" data-catalog-filter="institution">
          ${q(``,`所有院校`,H.institution)+rp(ap(`institution`),`institution`).map(([e,t])=>q(e,`${e} · ${t.length}`,H.institution)).join(``)}
        </select>
      </div>
      <div class="catalog-field">
        <label for="catalog-subject">細分學科</label>
        <select id="catalog-subject" class="select" data-catalog-filter="subject">
          ${op()}
        </select>
      </div>
      <div class="catalog-field">
        <label for="catalog-level">課程程度</label>
        <select id="catalog-level" class="select" data-catalog-filter="level">
          ${function(){let e={學士:0,副學士:1,高級文憑:2},t=rp(ap(`level`),`level`).sort(([t],[n])=>(e[t]??3)-(e[n]??3));return q(``,`所有程度`,H.level)+t.map(([e,t])=>q(e,`${e} · ${t.length}`,H.level)).join(``)}()}
        </select>
      </div>
      <div class="catalog-field">
        <label for="catalog-interview">面試安排及評核形式</label>
        <select id="catalog-interview" class="select" data-catalog-filter="interview" aria-describedby="catalog-guidance">
          ${q(``,`所有安排`,H.interview)}${t}
        </select>
      </div>
    </div>
    <p class="hint" id="catalog-guidance">${H.year===`changes`?`舊條目僅供查閱，可按課程查看公告和新名稱。`:`名錄學年與面試通告可能不同。未列明不等於免試。`}</p>`}function im(e){return e.unsupported||e.years.length>1||e.year&&e.year!==H.year}function am(e){let t=e=>e===`changes`?`收生異動`:e===`unknown`?`學年待核實`:b(e);if(im(e))return`<span>${e.unsupported?`名錄未收錄搜尋中嘅學年。`:e.years.length>1?`每次只可以搜尋一個學年。`:`搜尋嘅 ${t(e.year)} 同已選嘅 ${t(H.year)} 唔一致。`}</span>${(e.unsupported?ao:e.years).map(e=>`<button data-catalog-query="year:${b(e)}" data-year-switch="${b(e)}">切換至 ${t(e)}</button>`).join(``)}
      <button data-catalog-query="keep-year">移除搜尋中嘅學年</button>`;let n=[];H.autoYear&&e.year!==`changes`&&n.push(`已按搜尋切換至 ${t(e.year)}，移除學年字眼可返回最新記錄。`);for(let t of e.terms)t.alias&&n.push(`「${t.alias}」按學銜「${t.title}」搜尋。`),t.practice===`group`&&n.push(`模擬練習，非院校安排。<button data-catalog-query="group-official">只看小組面試課程</button>`),t.interview===`group`&&n.push(`名錄列明設小組面試。<button data-catalog-query="group-practice">不限課程練小組討論</button>`);return[...new Set(n)].join(` `)}function om(){let e=is(H.search);return lm(e),`<div class="panel catalog-picker">
    <div class="catalog-header">
      <h2 id="catalog-heading" tabindex="-1">揀課程開始面試</h2>
      <button class="back small" data-action="reset-catalogue" ${ip()||H.search||H.byJob||H.browse?``:`disabled`}>重設篩選</button>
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
      ${[`理大 護理`,`SSSDP ${ao.at(-1)}`,`小組面試`].map(e=>`<button data-catalog-query="${b(e)}">${b(e)}</button>`).join(``)}
    </div>
    <div class="review-links">
      <button class="path-text" data-interview-calendar>面試日程及限期</button>
      <button class="path-text" data-catalog-query="收生異動">停收及更名</button>
    </div>
    <div id="catalog-controls">${rm()}</div>
    <div id="catalog-query-note" class="hint" role="status">${am(e)}</div>
    </div>
    <div id="career-tray">${W?.comparisonTray(U)??``}</div>
    <div id="catalog-results">${em(e)}</div>`}function sm(){return`<div class="course-directory" data-course-directory>
    ${om()}
  </div>`}function cm(e,t=!1){let n=os(y,H,e);Object.assign(H,n,{year:e,autoYear:t,page:1})}function lm(e){if(H.year&&!H.autoYear)return!1;let t=e.years.length===1&&!e.unsupported?e.year:``;return t!==H.year&&(cm(t,!!t),!0)}function um(e){let t=A.querySelector(`[data-course-directory]`);t.innerHTML=om();let n=e&&t.querySelector(`[data-catalog-filter="${e}"]`);dm(n?.getClientRects().length?n:t.querySelector(`#catalog-search`))}function dm(e){if(!e)return;e.focus({preventScroll:!0});let t=e.getBoundingClientRect();(t.top<4||t.bottom>innerHeight-4)&&e.scrollIntoView({block:`center`})}var eh;document.addEventListener(`click`,e=>{if(![0,id].includes(T.page)||j.open)return;let t=e.target.closest(`.course-tile button`);if(!t)return;let n=t.closest(`.course-tile`),r=n.querySelector(`[data-start-course]`);r&&(eh={index:Number(r.dataset.startCourse),recent:!!n.closest(`.recent-courses`),button:[...n.querySelectorAll(`button`)].indexOf(t),scroll:window.scrollY})},!0);function th(){if(!eh)return;let{index:e,recent:t,button:n,scroll:r}=eh;eh=null;let i=t?`#recent-practices`:`#catalog-results`,a=A.querySelector(`${i} [data-start-course="${e}"]`)?.closest(`.course-tile`);a&&(window.scrollTo(0,r),dm(a.querySelectorAll(`button`)[n]))}function nh(e,t){return t===`changes`?e.withoutYear:e.withoutYear.replace(/不收新生|已更名|已合併/g,``).trim().replace(/\s+/g,` `)}function rh(e){let t=is(H.search);if(e===`收生異動`)Object.assign(H,V,{search:`收生異動`});else if(e.startsWith(`year:`)){let n=e.slice(5);if(!ao.includes(n)&&n!==`unknown`&&n!==`changes`)return;cm(n),H.search=nh(t,n)}else e===`group-practice`||e===`group-official`?(H.search=function(e,t){let n=t?`練習小組討論`:`小組面試`;return e.normalize(`NFKC`).replace(/練習小組討論|設小組面試|小組面試|小組討論|\bgroup[ -]+(?:discussion|interview)\b/gi,n)}(H.search,e===`group-practice`),e===`group-practice`&&(H.interview=``)):e===`keep-year`?H.search=nh(t,H.year):e===`clear-filters`?Object.assign(H,V,{search:H.search,byJob:H.byJob,job:H.job}):H.search=e;J=null,H.page=1,um()}function ih(e,t){e===`year`?(t&&H.year!==`changes`||(H.search=nh(is(H.search),t)),cm(t)):e?Object.assign(H,{[e]:t,page:1}):(J=null,Object.assign(H,V)),um(e)}function ah(){let e=is(H.search);lm(e)&&(A.querySelector(`#catalog-controls`).innerHTML=rm()),A.querySelector(`.catalog-hints`).hidden!==(!!H.search.trim()||H.byJob)&&(J=null),nm(),A.querySelector(`#catalog-query-note`).innerHTML=am(e),A.querySelector(`[data-action="reset-catalogue"]`).disabled=!ip()&&!H.search&&!H.byJob&&!H.browse,A.querySelector(`#catalog-results`).innerHTML=em(e)}function oh(e,t){return`<label class="library-language">切換課程
    <select class="select" data-field="${t}" data-course-switcher>
      ${rp(y.filter(t=>g(t,H.year)||t.index===e),`institution`).map(([t,n])=>`<optgroup label="${b(t)}">
        ${n.map(t=>q(t.index,[t.title,t.code,t.fundingInfo.label,o(t)].filter(Boolean).join(` · `),e)).join(``)}
      </optgroup>`).join(``)}
    </select>
  </label>`}function sh(e){return e?.length?`<section class="library-bank published-examples">
    <h3>院校公開甄選資料</h3>
    ${e.map(e=>`<div class="library-question">
      <p class="hint">${b(e.context)}</p>
      ${e.items.map(e=>`<p lang="${e.lang||`zh-HK`}">${b(e.text)}</p>`).join(``)}
      <a class="official-link" href="${b(e.url)}" target="_blank" rel="noopener noreferrer">${b(e.label)} ↗</a>
    </div>`).join(``)}
  </section>`:``}function ch(e,t=`outline small`){return`<button class="${t}" data-admissions="${e}">查看 DSE 入讀要求</button>`}function lh(e){if(!e.review)return``;let{reviewed:t,scope:n,note:r}=e.review;return`<p class="note admission-review"><strong>${b(n)}</strong><br>${b(r)}<br>查閱日期 <time>${t}</time> · 名錄${b(o(e))}</p>`}function uh(e){let t=y[e];return`<div class="library-actions" role="group" aria-label="${b(t.title)} · ${b(o(t))}">
    <button type="button" class="cta small" data-start-course="${e}">開始這個課程</button>
    ${ni(e)}
  </div>`}function dh(t,n,r,i=0){let a=e(v[t]);return`<button class="outline small" data-practise-this="${t}" data-topic="${n}" data-set="${r}" data-round="${i}">
    直接練這題 · ${ce(a,n)===`en`?`英文`:a===`cmn`?`普通話`:`廣東話`} →</button>`}function eg(e){let t=y[e];t?.intake&&$(`收生異動`,`<article class="admission-card"><p class="hint">${np(t)}</p>
    <h3>${b(t.title)}</h3>${rr(t,y)}</article>`,!0)}function tg(r){let a=v[r],s=n[r];if(!a||!s)return;if(a.intake)return eg(r);let{area:c,subject:l}=y[r],d=e(a),f=i(r,d),p=[f,i(r,d,1),i(r,d,2)],m=j.open;$(`院校資料及題庫`,`
    ${oh(r,`library-course`)}
    <article class="admission-card">
      <p class="admission-school">${np(a)}</p>
      <h3>${b(a.title)}</h3>
      <p class="course-cohort">${b(o(a))} · ${b(t(y[r].schedule))}</p>
      ${uh(r)}
      <button class="outline small library-careers" data-careers="${r}">畢業出路及升學方向 →</button>
      ${rr(y[r],y)}
      ${lp(a)}
      <p class="hint">${[c,l===c?``:l,s.duration,a.route].filter(Boolean).map(b).join(` · `)}</p>
      ${s.modules?.length?`<h4>官方課程單元</h4><ul class="list admission-notes">
        ${s.modules.map(([e,t])=>`<li>${b(e)} <span class="hint" lang="en">· ${b(t)}</span></li>`).join(``)}
      </ul>`:``}
      <h4>${b(s.focusLabel||`課程重點`)}</h4>
      <ul class="list admission-notes">${s.subjects.map(e=>`<li>${b(e)}</li>`).join(``)}</ul>
      ${lh(a)}
      <div class="admission-entry">${ch(r)}</div>
      <ul class="admission-sources" aria-label="官方資料">
        ${a.sources.map(([e,t])=>`<li><a href="${b(t)}" target="_blank" rel="noopener noreferrer">${b(e)} ↗</a></li>`).join(``)}
      </ul>
    </article>
    ${sh(s.publicExamples)}
    <section class="library-bank">
      <h3>模擬題庫</h3>
      <p class="hint">模擬練習語言為${le[d]}，實際面試語言以院校通知為準。標準面試每局自動抽題，追問會跟返本局嘅主問題同作答。</p>
      ${u.map(e=>{let t=sc(e),n=f.map(({questions:n})=>n[e]||n[t].openFollow),i=ce(d,e),a=i===`en`,o=a?`en`:`zh`;if(e===`evidence`||e===`collaboration`){let t=e===`evidence`;return`<details class="library-set">
            <summary>${E(e,r)} · 3 組${t?`材料`:`情境`}</summary>
            ${p.map((n,a)=>{let s=n[0].questions[e],l=!t&&!s.activity?ne(c,i,a):null;return`<h4>情境 ${a+1}</h4>
              ${t?d_(s.material,i):s.activity?X(s.activity,i):``}
              ${[...new Map(n.map(t=>[t.questions[e][o],t])).values()].slice(0,t?2:1).map(t=>ng(t.questions[e],d===`cmn`)+(l?``:dh(r,e,t.id,a))).join(``)}
              ${l?X(l.activity,i)+ng(l,d===`cmn`)+dh(r,e,n[0].id,a):``}`}).join(``)}
          </details>`}let s=[...new Map(n.map(e=>[e[o]+(e.activity?.brief?.[+!!a]||``),e])).values()];return`<details class="library-set">
          <summary>${E(e,r)} · ${s.length} 條${t?`追問例子`:`題目`}</summary>
          ${s.map(a=>(a.activity?.kind===`group`?X(a.activity,i):``)+ng(a,d===`cmn`)+(t?``:dh(r,e,f[n.indexOf(a)].id))).join(``)}
        </details>`}).join(``)}
    </section>`,!0),m&&j.querySelector(`[data-course-switcher]`).focus()}function ng(e,t){return`<div class="library-question">
    <p lang="${t?`cmn-Hant`:`zh-HK`}">${b(e.zh)}</p>
    ${t?``:`<p lang="en">${b(e.en)}</p>`}
  </div>`}function rg(e){let t=v[e];if(t?.intake)return eg(e);if(!t)return;let n=j.open;$(`真實課程 DSE 入讀要求`,`
    <p class="admission-context">資料適用於本地 HKDSE 申請人。個別資格及計分方法請參閱院校官方資料。</p>
    ${oh(e,`admission-course`)}
    <article class="admission-card" aria-label="${b(t.title)}">
      <header>
        <p class="admission-school">${np(t)}</p>
        <h3>${b(t.title)}</h3>
        ${lp(t)}
        <p class="hint">${[o(t),t.route].filter(Boolean).map(b).join(` · `)}</p>
      </header>
      ${uh(e)}
      <button class="outline small library-careers" data-careers="${e}">畢業出路及升學方向 →</button>
      <button class="back small" data-library="${e}">院校資料及題庫</button>
      ${rr(y[e],y)}
      <h4>HKDSE 最低科目要求</h4>
      ${t.requirements.length?`<dl class="admission-levels">
        ${t.requirements.map(([e,t])=>`<div><dt>${b(e)}</dt><dd>${b(t)}</dd></div>`).join(``)}
      </dl>`:`<p class="hint">最低科目要求待核實。名錄未收錄完整科目等級，請按下方官方來源核對指定選修及認可資格。</p>`}
      ${lh(t)}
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
    </article>`,!0),n&&j.querySelector(`[data-course-switcher]`).focus()}function ig(){let e=nf();return e.length?`<section class="recent-practices" aria-labelledby="recent-heading">
    <div class="recent-header">
      <h2 id="recent-heading">最近練過</h2>
      <button class="back small" data-action="clear-recent-courses">清除最近課程</button>
    </div>
    <div class="courses recent-courses">${e.map(e=>{let t=ld.get(e),n=y[t];return`<div class="course-tile" style="--stripe:${r[t].color}">
        ${up(n,np(n))}
        <button class="back small recent-remove" data-action="remove-recent-course" data-recent-course-id="${b(e)}"
          aria-label="移除 ${b(n.title)} · ${np(n)} · ${b(o(n))} 嘅紀錄">移除</button>
      </div>`}).join(``)}</div>
  </section>`:``}function ag(){let e=A.querySelector(`#recent-practices`);e&&(e.innerHTML=ig())}function Y(e){let t=A.querySelector(`#recent-status`);if(!t)return;let n=A.querySelector(`#recent-undo`);return t.textContent=e,n.hidden=!ef,ef?n:t}function og(){clearTimeout(tf),tf=void 0,ef=null}function sg(){let e=document.activeElement?.id===`recent-undo`;og(),Y(``),e&&A.focus({preventScroll:!0})}function cg(){return ul?`學校共用入口已啟用。重新整理後仍不會讀取或寫入最近課程和抽題紀錄。`:L?`本分頁暫停讀寫最近課程及抽題紀錄。重載後模式會重設。`:`本機只記住課程及抽題編號。`}function lg(){lu(),um(),og(),G.clear(),K=[];let e=!0;try{ls(localStorage)}catch{e=!1}ag(),Y(e?`已清除本機所有面試見課程及抽題紀錄。`:`已清除分頁紀錄，但未能確認本機儲存。請檢查瀏覽器網站資料。`)?.focus()}function ug(){let{slot:e,schoolDocument:t}=rc(),{englishTitle:n,code:r}=ic();return`<article class="interview-email" lang="en-HK">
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
  </article>`}function dg({block:e,room:t}){return`${e} 座 ${t} 室`}function e_(e){let t=ou.get(e)??17;return ou.set(e,t+au+1),{block:e,number:t,issuedAt:performance.now()}}function t_({block:e,number:t,issuedAt:n}){let r=Math.max(0,performance.now()-n),i=Math.max(0,au-Math.floor(r/iu));return{current:e+String(t-i).padStart(3,`0`),ticket:e+String(t).padStart(3,`0`),remaining:i,delay:iu-r%iu}}function n_({current:e,ticket:t,remaining:n},r){return n?`現正叫號 ${e}。你嘅候考號碼係 ${t}，前面仲有 ${n} 位。`:`${t}，輪到你喇。請到 ${dg(r)} 面試。`}function r_(e,t){let n={en:`Good to meet you. Please come in and take a seat. I’m Ms Lee, and this is my colleague Mr Chan.`,cmn:`你好，請進來坐。我姓李，旁邊是陳老師。我們先請你介紹自己。`,yue:`你好，請入嚟坐。我姓李，旁邊係陳老師。我哋會先請你介紹自己。`},r={en:`en`,cmn:`cmn-Hant`,yue:`zh-HK`};return`<p class="hint">面試場次 <time datetime="${e.start}">${e.start}</time> · ${dg(e)}</p>
    <dl class="waiting-board" data-ready="${!t.remaining}">
      <div class="waiting-current"><dt>現正叫號</dt><dd data-current-call>${t.current}</dd></div>
      <div class="waiting-ticket"><dt>你嘅候考號碼</dt><dd>${t.ticket}</dd></div>
    </dl>
    <p class="waiting-status" role="status" aria-atomic="true" data-call-status>${n_(t,e)}</p>
    <p class="note" data-door-greeting lang="${r[T.lang]||r.yue}" ${t.remaining?`hidden`:``}>${n[T.lang]||n.yue}</p>
    <button class="cta waiting-entry" data-action="enter" ${t.remaining?`disabled`:``}>入場 →</button>`}function i_(){if(T.page!==4||!T.queue)return;let e=t_(T.queue),t=A.querySelector(`[data-current-call]`);t.textContent!==e.current&&(t.textContent=e.current,A.querySelector(`[data-call-status]`).textContent=n_(e,rc().slot)),e.remaining?ru=setTimeout(i_,e.delay):(A.querySelector(`.screen-head h1`).textContent=`輪到你入場`,A.querySelector(`.waiting-board`).dataset.ready=`true`,A.querySelector(`[data-door-greeting]`).hidden=!1,A.querySelector(`[data-action="enter"]`).disabled=!1,sl.setReady(!0))}function a_(){return M.mode===`choice`?M.choice!==null:M.mode===`type`?!!M.typed.trim():M.mic===`review`&&!!M.clip}function o_(e){let t=URL.createObjectURL(e);return nu.push(t),`<audio controls preload="none" src="${t}" aria-label="回聽語音回答"></audio>`}function s_(){for(let e of document.querySelectorAll(`audio`))e.pause()}function c_(){for(let e of document.querySelectorAll(`audio`))e.pause(),e.removeAttribute(`src`),e.load();for(let e of nu)URL.revokeObjectURL(e);nu.length=0}function l_(){let e=`<p class="mic-error" role="status">${b(M.micError)}</p>`;return M.mic===`review`?`<div class="mic-panel"><p><strong>回聽你的回答</strong> · 咪已關閉</p>
      ${o_(M.clip)}${io(M.voice)}
      <p class="hint">確認後可在本局報告再聽一次。</p>${e}
      <button class="outline small" data-action="record">重新錄音</button>
      ${T.style===`timed`?`<p class="hint">重新錄音會由 ${_(T)} 秒重新計時。只按「繼續計時」唔會開咪。</p>`:``}</div>`:M.mic===`recording`?`<div class="mic-panel"><p role="status"><strong>正在錄音</strong> · ${T.style===`timed`?`倒數完結時自動停錄`:`最長 90 秒，自選計時只作提醒`}</p>
      <div class="voice-input" hidden>
    <label for="voice-meter">即時音量</label>
    <meter id="voice-meter" min="0" max="1" value="0"></meter>
  </div><button class="outline" data-action="stop-record">停止錄音</button></div>`:M.mic===`requesting`||M.mic===`stopping`?`<div class="mic-panel"><p role="status">${M.mic===`requesting`?`請在瀏覽器提示中允許咪高峰。等候期間不計時。`:`咪已關閉，正在準備錄音回放…`}</p>
      ${M.mic===`requesting`?`<button class="outline small" data-action="cancel-record-request">取消等候</button>`:``}</div>`:`<div class="mic-panel"><p>錄音只留在本局分頁，開新一局或關閉分頁即清除。聲音強弱及停頓只在裝置內估算，不會轉寫或評分。請勿說出姓名、電話或證件號碼。</p>${e}
    <button class="outline" data-action="record">開始錄音</button></div>`}function u_(e){if(!e||e.mode===`skip`)return``;if(e.closingReply)return e.closingReply;if(e.language===`cmn-Hant`)return`謝謝你的回應。我們還有最後一問。`;let t=e.language===`en`;return e?.choice===0?t?`You can find the learning activities and study arrangements on the programme website.`:`院校課程頁有列出學習活動同修讀安排。`:e?.choice===1?t?`You could review the introductory materials and note down questions to discuss with your tutor.`:`可以先睇入門課程資料，有疑問可以記低同導師傾。`:t?`Thank you. We have one last question.`:`多謝你。我哋仲有最後一問。`}function d_(e,t){let n=t===`en`,r=n?`en`:`zh`,i=n?`Interview handout · simulated`:`即場閱讀 · 模擬材料`,a=n?`Record`:`資料`;return`<figure class="reading-material" lang="${t}">
    <figcaption><span>${i}</span><strong>${b(e.title[+!!n])}</strong></figcaption>
    <p>${b(e.context[+!!n])}</p>
    <dl class="reading-records">${e.records.map(e=>`<div><dt>${a} ${e.id}</dt><dd>${b(e[r])}</dd></div>`).join(``)}</dl>
  </figure>`}function X(e,t,n=!1,r){let i=t===`en`,a=+!!i;if(e.kind===`group`)return`<section class="panel interview-activity" lang="${t}">
      <h2>${i?`Simulated group discussion`:`模擬小組討論`}</h2>
      <p>${b(e.brief[a])}</p>
      <ol class="candidate-turns">${e.turns.map((e,t)=>`<li>
        <div class="candidate-label">
          <strong>${i?`Candidate`:`考生`} ${t===0?`A`:`B`}</strong>
          ${n?`<button class="outline small" data-read-candidate="${t}">${i?`Read Candidate`:`朗讀考生`} ${t===0?`A`:`B`}</button>`:``}
        </div>
        <p>${b(e[a])}</p>
      </li>`).join(``)}</ol>
    </section>`;let o=e.kind===`portfolio`,s=r?r.timeLimit:T.page===5&&T.style===`timed`?_(T):null,c=o?[`可以用課堂習作、個人創作或小組作品。小組作品請講清楚自己負責嘅部分。`,`You can use a class project, personal work or a group piece. For group work, explain your own contribution.`]:s?[`請在 ${s} 秒內直接示範你會點向新手解說。`,`Demonstrate how to explain this to a beginner in ${s} seconds.`]:[`用約一分鐘，直接示範你會點向新手解說。`,`Take about a minute and demonstrate how you would explain it to a beginner.`];return`<section class="panel interview-activity" lang="${t}">
    <h2>${o?i?`Portfolio walkthrough`:`作品講解`:i?`Short demonstration`:`短示範`}</h2>
    <p>${c[a]}</p>
  </section>`}function e1(){let e=O(),t;return t=M.mode===`choice`?`<p class="hint">揀一個答題方向。完整參考答法會喺報告顯示。</p><div class="answers">${k(e).choices.map((t,n)=>`<button class="choice" data-answer="${n}" aria-pressed="${M.choice===n}">
        <span class="letter" aria-hidden="true">${`ABC`[n]}</span><span>${b(tl(e,n))}</span>
      </button>`).join(``)}</div>`:M.mode===`type`?`<label class="group-label" for="typed">你的回答</label><textarea id="typed" maxlength="1000" data-field="typed" autocomplete="off" placeholder="寫下你的回答，可以先記幾個重點。">${b(M.typed)}</textarea>`:l_(),`<div class="row-buttons" role="group" aria-label="回答方式">${Object.entries(al).filter(([t])=>t!==`choice`||!oc(e)).map(([e,t])=>`<button class="segment" data-mode="${e}" aria-pressed="${M.mode===e}">${t}</button>`).join(``)}</div>
  ${s0(M)?`<p class="hint draft-warning" role="status">已暫存另一種回答。可以切換返去繼續，提交前會再確認。</p>`:``}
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
    ${M.mode===`choice`?``:`<button class="cta" data-action="submit" ${a_()?``:`disabled`}>確認回答 →</button>`}
  </div>`}function t1(e){return[`motive`,`scenario`,`evidence`].includes(sc(e)||e)?`chan`:`lee`}function n1(e){return t1(e)===`chan`?`陳老師 · 課程導師`:`李老師 · 面試主持`}function r1(e){let t=ac(),n=t.modules?.length?t.modules.map(t=>t[+!!e]):e?t.subjectsEn:t.subjects;return`<div class="motivation-time"><span>建議約一分鐘</span>
    <button class="timer" data-action="timer">開始 60 秒計時</button></div>
    <details><summary>展開答題提示</summary>
      <ul class="list" lang="${e?`en`:`zh-HK`}">${(e?[`What happened in one real experience?`,`What did you actually do or notice?`,`How does that detail connect to something you want to learn?`]:[`邊一件真實經歷？發生咗咩事？`,`你自己做過或者留意到咩？`,`嗰個細節點樣連到你想學嘅一項能力？`]).map(e=>`<li>${e}</li>`).join(``)}</ul>
      <p>${e?`Try a group project, a class activity, a hobby or something from daily life.`:`可以由小組習作、班會、興趣或日常生活搵例子。`} </p>
      <p class="subject-hint">${e?`Course links`:`課程重點`} · ${n.map(b).join(e?` / `:`、`)}</p>
    </details>
    `}function i1(e){return e.clip?o_(e.clip)+io(e.voice):e.text?`<p class="answer-quote" lang="${e.language}">${b(e.text)}</p>`:`<p class="hint">這題沒有提交回答。</p>`}function a1(e){return`<p class="review-prompt" lang="${e.language}">${b(e.prompt)}</p>`}function o1(e,t){let n=e.some(e=>e.clip),r=t?null:T.answers.get(`closing`),i=k(`collaboration`).activity;return`<details class="panel report-review">
    <summary>${n?`逐題回顧及錄音`:`逐題回顧`}</summary>
    ${e.map(e=>`<details class="review">
      <summary>${E(e.key)} · ${al[e.mode]||(e.mode===`pending`?`未練習`:`已略過`)}</summary>
      <div class="review-inner">
        ${a1(e)}
        ${e.key===`evidence`?`<details><summary>重看即場材料</summary>
          ${d_(k(e.key).material,e.language)}</details>`:``}
        ${e.key===`collaboration`&&i?`<details><summary>重看小組討論</summary>
          ${X(i,e.language)}</details>`:``}
        ${e.citedMaterial?`<p class="hint">引用資料 ${e.citedMaterial.id}${e.citedMaterial.detail?` · `+b(e.citedMaterial.detail):``}</p>`:``}
        ${e.clip||e.text?i1(e):``}
        ${e.key===`closing`&&r&&u_(r)?`<p class="note" lang="${r.language}">${b(u_(r))}</p>`:``}
        ${e.mode===`choice`?``:`<p>${b(e.skill)}</p>`}
        <p class="hint">${b(e.next)}</p>
        ${e.example?`<details><summary>${e.guideOnly?`答題思路`:`參考答法`}</summary><p lang="${e.language}">${b(e.example)}</p></details>`:``}
        ${t||T.short||sc(e.key)?``:c1(e.key)}
      </div>
    </details>`).join(``)}
  </details>`}function s1(e,t,n,r){return`<div class="report-cards">
    <section class="panel"><h2>${b(r)}</h2><p>${b(t)}</p></section>
    <section class="panel"><h2>下一步練習</h2><p>${b(n)}</p></section>
  </div>
  <section class="report-card reference-answer">
    <div class="reference-heading"><h2>${e.guideOnly?`答題思路`:`參考答法`}</h2><p class="hint">${E(e.key)}</p></div>
    <blockquote lang="${e.language}">${b(e.example)}</blockquote>
    <details><summary>重看題目</summary>${a1(e)}</details>
  </section>`}function c1(e){if(T.short)return`<div class="retry-buttons"><button class="cta" data-retry-topic="${T.short.topic}">重答主題</button></div>`;let t=ir(e);return`<div class="retry-buttons">
    <button type="button" class="cta" data-retry-topic="${t}">重答這題</button>
    ${or(t)?`<button type="button" class="outline" data-retry-topic="${t}" data-change-context="true">換情境再試</button>`:``}
  </div>`}function l1(){let e=()=>u1(!1);if(!T.index&&!ds(M)&&!N.busy&&![...P.values()].some(ds)&&!T.retry.keys.some(e=>T.answers.has(e)))return e();su=e,$(`取消今次練習？`,`<p>只會捨棄今次重答。原有報告和上次完成的對照會保留。</p>
    <div class="actions"><button class="quiet" data-action="close">繼續練習</button>
    <button class="cta" data-action="confirm-exit">取消並返回報告</button></div>`)}function u1(e){N.cancel();let t=cr(T,e);t&&(R.delete(t.topic),R.set(t.topic,t)),eu=t?.topic,P.clear(),M=void 0,Z(6);let n=t?document.getElementById(`compare-`+t.topic):A.querySelector(T.short?`.short-retry button`:`#retry-select`);n?.focus({preventScroll:!0}),n?.scrollIntoView({block:`start`})}function d1(e,t,n){let r=t[0]?.language;return`<section class="attempt"><h3>${e}</h3>
    ${n?.material?`<details><summary>查看材料 · ${b(n.material.title[0])}</summary>${d_(n.material,r)}</details>`:``}
    ${n?.activity?.kind===`group`?`<details><summary>重看小組發言</summary>${X(n.activity,r)}</details>`:``}
    ${t.map((e,t)=>`<div class="attempt-entry"><p class="attempt-tag">${t?`追問`:`主題`} · ${al[e.mode]||`已略過`}</p>
      ${a1(e)}
      ${e.citedMaterial?`<p class="hint">資料 ${e.citedMaterial.id} ${b(e.citedMaterial.detail||``)}</p>`:``}
      ${i1(e)}
      <p class="hint">${b(e.next)}</p>
      <details><summary>${e.guideOnly?`答題思路`:`參考答法`}</summary>
        <p lang="${e.language}">${b(e.example)}</p></details></div>`).join(``)}
  </section>`}function e0(){return R.size?`<section class="comparisons"><h2>前後對照</h2>
    <p class="hint">練習後的自評及筆記只留在本局，不會更改原報告。</p>
    ${[...R.values()].reverse().map(e=>{let t=e.topic,n=[T.answers.get(t),T.answers.get(ct(t))].filter(Boolean),r=e.entries[0]?.followUp?.probe,i=r===`exploreInterest`?[`我有提出想了解的問題`,`我有說明如何探索`]:r===`firstTry`?[`我有講想嘗試的第一步`,`我有解釋原因`]:lr(t);return`<details class="comparison" ${t===eu?`open`:``}>
        <summary id="compare-${t}">${E(t)} · ${e.changed?`新情境`:`原題重答`}</summary>
        <div class="attempts">${d1(`第一次`,n,k(t))}
        ${d1(e.changed?`換情境後`:`最近重答`,e.entries,e.context)}</div>
        <fieldset class="reflection"><legend>回顧今次練習</legend>
          ${i.map((n,r)=>`<label><input type="checkbox" data-compare-key="${t}" data-compare-point="${r}" ${e.checks[r]?`checked`:``}>${n}</label>`).join(``)}
          <label class="note-label" for="note-${t}">下次想改善的一點</label>
          <textarea id="note-${t}" data-compare-key="${t}" maxlength="240" placeholder="例如，下次我會先講一個數字，再解釋原因。">${b(e.note)}</textarea>
        </fieldset>${c1(t)}
      </details>`}).join(``)}</section>`:``}function t0(e,t){if(t)return``;let n=e.followUp?.probe===`exploreInterest`;return[`skip`,`pending`].includes(e.mode)?`<p class="note">報讀動機 · 未練習</p>`:`<section class="panel self-review" aria-label="報讀動機自評">
    <div><h2>報讀動機自評</h2><p class="hint">自選 · 以報讀動機主答為準</p></div>
    <div class="self-checks">
      <label><input type="checkbox" data-self="0" ${T.selfReview[0]?`checked`:``}> ${n?`我講出一個想了解嘅問題。`:`我有講真實親身例子，同一個具體細節。`}</label>
      <label><input type="checkbox" data-self="1" ${T.selfReview[1]?`checked`:``}> ${n?`我講咗想點探索呢個問題。`:`我有解釋嗰個細節點樣連到想學嘅課程內容或能力。`}</label>
    </div>
    <p class="hint" id="motivation-feedback" aria-live="polite">${b(re(T.selfReview,e))}</p>
    <details><summary>${e.clip?`回聽錄音`:`重讀答案`}</summary>${i1(e)}</details>
  </section>`}function n0(){let e=rl(!1),{topic:t}=T.short,{target:n,good:r,next:i,heading:a}=ie(e,E),o=nl(),s=o>0||R.has(t),c=F?.short===T.short;return`<header class="report-intro">
    <div><h1>${c?`同題練習`:`短練`}回顧</h1><p class="sub">${b(ic().title)}</p></div>
    <span class="tag">已回答 ${o} / ${e.length}</span></header>
    ${w(`exit`,{className:`campus-strip campus-report`})}
    ${T.short.career?`<p class="path-practice"><strong>職業方向 · ${b(T.short.career.title)}</strong><br>回聽或重讀時，看看自己有否把一項工作、一個例子及一項想學的能力連起來。</p>`:``}
    <p class="hint" id="drill-progress">${s?`已練主題`:`尚未作答`} · ${tt[t]}　${R.has(t)?`已完成重答。`:`可重答主題，再比較兩次回答。`} 只列出今次短練的題目。</p>
    <section class="panel short-retry"><h2>用自己的話再答一次</h2>
      <p>保留首答與追問，重答只練主題。再練會更新最近一次對照。</p>
      ${c1(t)}</section>
    ${e0()}
    <p class="hint">以下回饋按首輪回答整理。參考答法為虛構例子，錄音只供自行回聽。</p>
    ${s1(n,r,i,a)}
    ${o1(e,!1)}
    ${t===`motive`?t0(e[0],!1):``}
    ${ci(I)}
    <div class="actions"><button class="back" data-step="0">清除本局，返回選課</button>
    ${c?`<button class="cta" data-step="9">下一位同學 →</button>`:`<button class="cta" data-quick="${T.course}">揀另一項短練</button>`}</div>`}var r0={9:function(){var e;let t=F?(e=F,`<section class="lesson-welcome">
    <p class="eyebrow">學校共用模式 · 面試見</p>
    <h1>同題練習</h1>
    <p class="sub">${ii(y[e.course])}</p>
    <div class="panel"><h2>${ai(e)}</h2>
      <p>先答主題，再回應追問。回顧時可重答主題，並邀請同伴寫下兩點觀察。</p>
      <p class="note">這是模擬練習。毋須輸入姓名，答案、錄音及觀察只留在本局，不會交給老師。完成後請清除本局再交機。</p>
      <div class="actions"><button class="back" data-step="0">返回選課</button>
        <button class="cta" data-action="join-lesson">開始練習 →</button></div>
    </div></section>`):`<section class="lesson-welcome"><h1>同題連結已失效</h1><p role="alert">題本版本、學年或材料不符。請向老師索取新連結，或返回共用名錄重新選題。</p><button class="cta" data-step="0">重新選題</button></section>`;return w(`campus`,{className:`campus-strip`})+t},0:function(){return`<section class="hero">
  <div class="hero-copy"><p class="eyebrow">為香港中四至中六學生而設</p>
  <h1>升學面試模擬器</h1>
  <p class="sub">揀課程、睇出路，試短練或完整模擬面試。</p>
  </div>${w(`campus`,{className:`campus-hero`})}</section>
  <div class="privacy-controls">
    <label><input type="checkbox" id="shared-device" ${L?`checked`:``} ${ul?`disabled`:``}> 共用電腦模式</label>
    ${ul?``:`<button class="back small" data-action="clear-device">清除此裝置的練習紀錄</button>`}
  </div>
  <p class="hint" id="privacy-hint">${cg()}</p>
  ${ul?``:`<a class="school-entry" href="?shared=1">學校共用入口 ↗</a>`}
  <section class="course-section" aria-label="揀課程開始">
    ${sm()}
    <div class="catalog-extras">
      <button class="back small" data-action="catalog-scope">名錄覆蓋及來源</button>
    </div>
  </section>
  <div id="recent-practices">${ig()}</div>
  <div class="recent-feedback">
    <p id="recent-status" class="hint" role="status" tabindex="-1"></p>
    <button id="recent-undo" class="quiet small" data-action="undo-recent-change" hidden>撤銷</button>
  </div>`},2:function(){return`${ep(`面試通知`,`你收到一封電郵`)}
  ${w(`study`,{className:`campus-strip`})}
  <div class="panel">
    <p class="simulation-info">${b(o(ic()))} · ${b(t(y[T.course].schedule))}<br>以下為模擬邀請。日期、地點和語言供練習，實際安排以院校通知為準。</p>
    ${y[T.course].schedule.kind===`conflict`?rr(y[T.course],y):``}
    ${oe(T.style)}
    ${ug()}<p class="note prep-note">報到時可以直接出示模擬文件。</p></div>
  <div class="actions">${tp(0,`← 返回`,`back`)}${tp(4,`前往報到 →`)}</div>`},4:function(){let e=rc().slot,t=T.venue===dg(e),n=T.queue&&t_(T.queue),r=`你到達接待處`,i=`你好，你嚟邊一間房面試？可以睇返通知。`,a=h.map(dg).map(e=>`<button class="choice" data-venue="${e}" aria-pressed="${T.venue===e}">${e}</button>`).join(``);return T.venue&&!t&&(i=`呢間房係另一個面試。麻煩再睇一睇通知上嘅樓座同房號。`),t&&(i=`係呢度。麻煩出示面試通知同通知要求嘅文件。`,a=`<button class="cta" data-action="show-documents">出示文件 →</button>`),n&&(r=n.remaining?`在面試室外等候`:`輪到你入場`,i=``,a=r_(e,n)),`${ep(`校園報到`,r)}
  ${w(n?`waiting`:`reception`,{className:`campus-check-in`})}
  <section class="panel reception-panel">
    <p class="eyebrow">${n?`等候區`:`接待職員`}</p>
    ${i?`<h2 class="check-in-line" aria-live="polite">${i}</h2>`:``}
    <div class="directions">${a}</div>
    <button class="outline small prep-note" data-action="notice">重看面試通知</button>
  </section>
  <div class="actions">${tp(2,`← 返回面試通知`,`back`)}</div>`},5:function(){let e=O(),t=k(e),n=cc(e),r=lc(e),i=E(e),a=uc(e),o=T.answers.get(`closing`),s=e===`final-remarks`?u_(o):``,c=T.index,l=D().length;return`<div class="scene-header">
    <p>${T.short?F&&T.short===F.short?`教師同題 · `:`短練 · `:``}${T.retry?T.retry.changed?`換情境 · `:`原題重答 · `:``}${c+1} / ${l} · ${i}</p>
    ${c>0?`<button class="back small previous-question" data-action="previous">← 上一題</button>`:``}
  </div>${function(){let e=D().length,t=T.index;return`<div class="progress" aria-hidden="true">${Array.from({length:e},(e,n)=>`<span class="${n<=t?`on`:``}"></span>`).join(``)}</div>`}()}
  ${T.retry?`<div class="retry-back"><span>不影響原報告</span><button class="back small" data-action="cancel-retry">取消練習，返回報告</button></div>`:``}
  ${T.style&&T.style!==`standard`?`<div class="active-style"><span>${nt[T.style][0]}</span>
    ${T.style===`timed`?`<span id="timer-mic-state" role="status"></span><button class="timer" data-action="timer">開始 ${_(T)} 秒計時</button>`:``}
    </div>`:``}
  ${w(`interview`,{className:`campus-interview`,note:`${b(ic().title)} · 模擬練習`})}
  ${!T.short&&!T.retry&&e===`collaboration`&&(!t.activity||t.activity.optional)?`<button class="outline small group-toggle" data-action="group-toggle">${T.groupTask?`返回原協作題`:`改練模擬小組討論`}</button>`:``}
  ${t.activity?.kind===`group`?X(t.activity,r,!0):``}
  ${T.short?.career&&e===`motive`?`<aside class="path-practice"><strong>${b(T.short.career.title)} · 探索示例</strong><p>${b(T.short.career.task)}</p>${T.short.career.gated?`<small>這個職業另需核對專業資格或訓練要求。</small>`:``}</aside>`:``}
  <div class="prompt">
    <div class="prompt-label">
      <p class="speaker">${n1(e)} <span aria-hidden="true"> · </span> ${n?`ENGLISH`:T.lang===`cmn`?`普通話`:`廣東話`}</p>
      <button type="button" class="prompt-read" data-action="speak">朗讀題目</button>
    </div>
    ${T.style===`challenge`&&de(T.style,e,r)?`<p class="challenge-badge">臨場變化 · 留意新增條件</p>`:``}
    ${T.lang===`mixed`&&e===`scenario`?`<p class="handover" lang="en">Let’s switch to English for the next part.</p>`:``}
    ${s?`<p class="handover" lang="${o.language}">${b(s)}</p>`:``}
    <h1 lang="${r}">${b(dc(e))}</h1>
    ${sc(e)&&a?.mode===`choice`?`<details><summary>重看上一題揀嘅思路</summary><p lang="${a.language}">${b(a.text)}</p></details>`:``}
    ${t.personalized&&a?.text?`<details><summary>重看上一題答案</summary><p lang="${a.language}">${b(a.text)}</p></details>`:``}
    ${e===`motive`&&![`quiet`,`timed`].includes(T.style)?r1(n):``}
    ${n?`<details><summary>查看中文題意</summary><p>${b([ae(t.meaning,e,T),de(T.style,e,`zh-HK`)].filter(Boolean).join(` `))}</p></details>`:``}
    <details class="question-tools"><summary>答題工具</summary>
      <div class="tools"><button data-action="think">請老師稍等</button>
      <button data-action="clarify">請老師澄清題意</button>
      <button data-action="reference">看資料卡</button>
      ${T.style===`timed`||e===`motive`&&T.style!==`quiet`?``:`<button class="timer" data-action="timer">開始 60 秒計時</button>`}
      </div>
    </details>
    <p class="hint scene-status" id="speech-status" aria-live="polite">${M.status}</p>
  </div>
  ${t.activity&&t.activity.kind!==`group`?X(t.activity,r):``}
  ${t.material?d_(t.material,r):``}
  <section class="panel response" aria-label="回答問題" id="response-panel">${e1()}</section>`},6:function(){if(T.short)return n0();let e=T.answers.size===0,t=rl(e),n=t.find(e=>e.key===`motive`),{target:r,good:i,next:a,heading:o}=ie(t,E),s=e?D().length:nl(),c=t.filter(e=>e.mode===`skip`).map(e=>E(e.key));return`<header class="report-intro">
    <div><h1>面試報告</h1><p class="sub">${b(ic().title)} · ${nt[T.style||`standard`][0]}</p></div>
    <span class="tag">${e?`示例報告`:`已回答 ${s} / ${D().length}`}</span>
  </header>
  ${w(`exit`,{className:`campus-strip campus-report`})}
  ${e?``:`<p class="hint" id="skipped-topics">略過 ${c.length} 題${c.length?` · `+b(c.join(`、`)):``}${T.answers.get(`motive`)?.mode===`skip`?`。相關動機追問未抽出，不計入題數。`:``}</p>`}
  <p class="hint">全局回顧按作答方式、略過題目同材料標記整理。錄音可供回聽，音量及停頓只喺本機估算，唔會轉寫或評分。參考答法係虛構例子，請用自己嘅經歷練習。</p>
  <div id="report-feedback">${s1(r,e?`示例報告可預覽點樣檢查答題重點。`:i,a,o)}</div>
  ${e?``:function(e){let t=ir(e.key);return`<section class="panel retry-picker" id="retry-picker">
    <h2>即時再練</h2>
    <p class="hint">保留原局及每題最近一次練習，不用重新報到。主題與追問會一起練。</p>
    <label for="retry-select">選擇題目</label>
    <select class="select" id="retry-select">
    ${D().filter(e=>!sc(e)).map(e=>q(e,E(e),t)).join(``)}
    </select>
    <div id="retry-buttons">${c1(t)}</div>
  </section>`}(r)}
  ${e?``:e0()}
  ${e?``:ia(t,E,dl,o_)}
  ${n?t0(n,e):``}
  <div class="report-actions" id="report-actions"><button class="quiet" data-action="switch-course">換課程</button>
    <button class="cta" data-start-course="${T.course}">再練一局</button></div>
  ${o1(t,e)}`},7:function(){return`<section aria-label="換課程">
    ${tp(6,`← 返回面試報告`,`back`)}
    ${w(`campus`,{className:`campus-strip`})}
    ${uf()?`<p class="hint">開始新一局後，今局嘅答案、錄音同自評會清除。</p>`:``}
    ${sm()}
  </section>`},[ad]:function(){let e=lc(`final-remarks`);return`${ep(`離場`,`面試已完成`)}
  ${w(`exit`,{className:`campus-strip`})}
  <section class="panel">
    <h2>老師交代下一步</h2>
    <p class="hint">模擬結果通知</p>
    <p lang="${e}">${b(f(e))}</p>
  </section>
  <div class="actions end">${tp(6,`查看練習報告 →`)}</div>`}};function i0(){c_(),document.body.dataset.page=T.page,document.body.toggleAttribute(`data-lesson`,!!T.short||T.page===9),A.innerHTML=r0[T.page](),sl.show(A,{speaker:T.page===5?t1(O()):void 0,ready:T.page===4&&T.queue!==null&&!t_(T.queue).remaining})}function a0(e,t,n){n&&sl.show(A,{name:n});let r=document.querySelector(`[data-skip-transition]`),i=()=>{cl=void 0,delete A.dataset.sceneMotion,r&&(r.hidden=!0),t()};if(!sl.play(e,i))return i();cl=e,A.dataset.sceneMotion=e,r&&e!==`nod`&&(r.hidden=!1,window.innerWidth<900&&window.scrollTo(0,0),r.focus({preventScroll:!0}))}function Z(e){let t=T.page;clearTimeout(ru),sl.cancel(),N.cancel(),Q(!0),`speechSynthesis`in window&&window.speechSynthesis.cancel(),og();let n=e===5&&T.page!==5;T.page=e,L&&(e===0||e===9)&&t>=5&&(eh=null,lu(),Object.assign(H,V),J=null),e===5&&(T.draw||of(),T.index=Math.min(T.index,D().length-1),M=P.get(O())??el()),i0(),e===4&&T.queue&&i_(),n&&!T.retry&&(rf(T.course),cv()),e===5&&T.style===`timed`&&rv(),j.open&&j.close(),j.replaceChildren(),A.focus({preventScroll:!0}),window.scrollTo(0,0),e===0&&(t===2||t>=5)&&th()}function o0(e){c_(),document.querySelector(`#response-panel`).innerHTML=e1(),nv(),e&&document.querySelector(e)?.focus({preventScroll:!0})}function s0(e){return!!(e.mode!==`type`&&e.typed?.trim()||e.mode!==`mic`&&e.clip)}function c0(e=!1){if(N.busy)return d0(e?()=>c0(!0):void 0);if(!e&&!a_())return;let t=O(),n=il(t,e,M);if(n.needsCitationChoice)return $(`你想引用哪項資料？`,`<p>未能確定你引用哪一項。選擇後會按你的標記提交。亦可以返回修改。</p>
      <div class="actions"><button class="outline" data-cite="A">資料 A</button>
      <button class="outline" data-cite="B">資料 B</button>
      <button class="quiet" data-cite="none">暫未引用</button>
      <button class="back" data-action="close">繼續編輯</button></div>`);let r=ct(t),i=!us(T.answers.get(t),n)&&(ds(P.get(r))||T.answers.has(r)&&T.answers.get(r).mode!==`skip`),a=!e&&s0(M);return a||i||e&&(ds(M)||T.answers.has(t)&&T.answers.get(t).mode!==`skip`)?(su=()=>l0(t,n),$(`確認更改回答？`,`<p>${a?`提交「`+al[n.mode]+`」會清除另一種回答的文字或錄音。`:``}${i?`改動上一題的答案會清除相關追問的舊答案及草稿。`:``}${e?`略過會清除本題的草稿或錄音。`:``}</p>
      <div class="actions"><button class="quiet" data-action="close">繼續編輯</button>
      <button class="cta" data-action="confirm-exit">確認更改</button></div>`)):(Q(!0),e||T.style===`quiet`?l0(t,n):a0(`nod`,()=>l0(t,n)))}function l0(e,t){if(!T.retry&&e===`motive`&&(T.selfReview=[!1,!1]),P.delete(e),us(T.answers.get(e),t)||(P.delete(ct(e)),T.answers.delete(ct(e))),T.answers.set(e,t),T.retry&&T.index===D().length-1)return u1(!0);if(T.short&&T.index===D().length-1)return Z(6);if(T.index===D().length-1)return a0(`walk`,()=>Z(ad),`exit`);T.index++,Z(5)}function u0(){if(!(T.index<=0)){if(N.busy)return d0(u0);P.set(O(),{...M,status:``}),T.index--,Z(5)}}function d0(e){let t=M;N.stop(()=>{T.page===5&&M===t&&!j.open&&!document.hidden&&e?.()})}var ev=`時間到，已暫停。你可重試或確認回答，系統不會自動交卷。`,tv=`自選計時已結束，錄音仍在進行。`;function nv(){if(T.page!==5)return;let e=A.querySelector(`.timer`);if(!e)return;let t=z.remaining,n=M?.mic===`recording`,r=M?.mic===`requesting`;if(e.disabled=r||M?.mic===`stopping`,r)e.textContent=`等候授權 · 不計時`;else if(t===void 0)e.textContent=`開始 ${_(T)} 秒計時`;else if(!t)e.textContent=`時間到 · 重設`;else{let r=z.running?n?`暫停計時並停錄`:`暫停計時`:`繼續計時`;e.textContent=`${ol(t)} 秒 · ${r}`}let i=A.querySelector(`#timer-mic-state`);if(i){let e=M?.mode===`mic`?n?`咪已開啟`:r?`等候咪高峰授權`:`咪已關閉`:``;i.textContent!==e&&(i.textContent=e),i.hidden=!e}let a=A.querySelector(`#speech-status`);a&&(r||!n&&a.textContent===tv||z.running&&a.textContent===ev)&&(a.textContent=``)}function Q(e=!1){z.pause(e)}function rv(){M?.mic!==`requesting`&&M?.mic!==`stopping`&&(z.running?(N.busy&&N.stop(),Q()):z.start(_(T)))}function iv(e,t){let n=document.querySelector(`#speech-status`),r=`speechSynthesis`in window?window.speechSynthesis.getVoices():[],i=t===`en`?/^en\b/i:t===`cmn-Hant`?/^(?:cmn\b|zh(?:-Hans)?[-_](?:CN|TW|SG)\b)/i:/^(yue|zh[-_]HK)/i,a=r.find(e=>e.localService&&i.test(e.lang));if(!a)return!1;window.speechSynthesis.cancel();let o=new SpeechSynthesisUtterance(e);return o.voice=a,o.lang=a.lang,n.textContent=`正在朗讀…`,o.onend=()=>{n.textContent=``},o.onerror=()=>{n.textContent=`暫時無法播放，請看畫面文字。`},window.speechSynthesis.speak(o),!0}function av(){iv(dc(O()),lc(O()))||(document.querySelector(`#speech-status`).textContent=`暫時搵唔到適合嘅本機語音，請睇上面嘅題目，或稍後再試。`)}function $(e,t,n=!1,r=`關閉`){T.page===5&&Q(),N.busy&&(N.stop(),t=`<p role="status" class="note">咪高峰已停止。返回後可回聽或重新錄音。</p>`+t),j.open||(B=document.activeElement);let i=B;j.classList.toggle(`admission-dialog`,n),j.innerHTML=`<div class="dialog-head"><h2 id="dialog-title">${e}</h2><button class="quiet small" data-action="close" autofocus>${b(r)}</button></div>${t}`,j.open?j.querySelector(`[data-action="close"]`).focus():j.showModal(),j.scrollTop=0,n?j.style.scrollPaddingTop=Math.ceil(j.querySelector(`.dialog-head`).getBoundingClientRect().height+8)+`px`:j.style.removeProperty(`scroll-padding-top`),B=i}j.addEventListener(`close`,()=>{j.open||(su=void 0,j.replaceChildren(),B?.isConnected&&!j.contains(B)&&[document.body,B].includes(document.activeElement)&&dm(B),B=void 0)});function ov(e){N.busy?e!==`mic`&&d0(()=>ov(e)):(M.mode=e,o0(`[data-mode="${e}"]`))}document.addEventListener(`click`,t=>{let n=t.target.closest(`button`);if(!n)return;let r=n.dataset;if(r.skipTransition!==void 0)return sl.skip();if(!cl){if(Object.keys(r).some(e=>e.startsWith(`career`)||e===`job`))return nd(n);if(r.interviewCalendar!==void 0)$(`面試日程及限期`,tr(y),!0),j.querySelector(`[data-calendar-school]`)?.addEventListener(`change`,({target:e})=>{let t=0;for(let n of j.querySelectorAll(`[data-school]`))n.hidden=!!(e.value&&e.value!==n.dataset.school),n.hidden||t++;j.querySelector(`[data-calendar-count]`).textContent=`共 `+t+` 項日程`});else{if(r.reminder!==void 0)return ln(y[Number(r.reminder)],Number(r.event));if(r.changeInfo!==void 0)return eg(Number(r.changeInfo));if(r.browseAll!==void 0)return H.browse=!0,ah(),dm(A.querySelector(`#catalog-count`));if(r.practiseThis!==void 0){let t=Number(r.practiseThis),n=et({course:t,topic:r.topic,round:Number(r.round),set:r.set,lang:e(v[t]),seconds:0});return n?cf(n):void 0}if(r.quick!==void 0||r.teacher!==void 0)return oi(Number(r.quick??r.teacher),r.teacher!==void 0,{dialog:j,openDialog:$,start:cf,renderMaterial:d_,renderActivity:X});if(r.action===`join-lesson`&&F&&T.page===9)return cf(F);if(r.role!==void 0&&T.short&&T.page===6)I.role=Number(r.role),A.querySelector(`.observation`).outerHTML=ci(I),A.querySelector(`.observation [aria-pressed="true"]`).focus();else{if(r.action===`print-feedback`&&T.short&&T.page===6)return li(T,I.role,I.values[I.role]);if(r.cite&&T.page===5&&O()===`evidence`)return M.materialCitation=r.cite,j.close(),o0(),c0();if(r.catalogQuery!==void 0)return rh(r.catalogQuery);if(r.retryTopic&&T.page===6)return function(e,t){sr(T,e,t,R.get(ir(e)))&&(P.clear(),Z(5))}(r.retryTopic,r.changeContext===`true`);if(r.action===`cancel-retry`&&T.retry)return l1();if(r.startCourse!==void 0)return sf(Number(r.startCourse));if(r.catalogPage!==void 0){H.page=Number(r.catalogPage),ah();let e=document.querySelector(`#catalog-count`);e&&(e.focus({preventScroll:!0}),e.scrollIntoView({block:`start`}))}else{if(r.admissions!==void 0)return rg(Number(r.admissions));if(r.library!==void 0)return tg(Number(r.library));if(r.step!==void 0)return(Number(r.step)<5||r.step===`9`)&&T.page>=5?df(()=>{lf(),Z(Number(r.step))}):r.step===`0`?(lf(),Z(0)):T.page===2&&r.step===`4`?T.queue?Z(4):(T.venue=``,a0(`walk`,()=>Z(4),`reception`)):Z(Number(r.step));if(r.venue)T.venue=r.venue,i0(),A.querySelector(`[data-action="show-documents"], [data-venue][aria-pressed="true"]`)?.focus();else{if(r.mode)return ov(r.mode);if(r.readCandidate!==void 0&&T.page===5){let e=lc(O()),t=k(O()).activity?.turns?.[Number(r.readCandidate)];!N.busy&&t&&!iv(t[+(e===`en`)],e)&&(document.querySelector(`#speech-status`).textContent=`呢部裝置暫時無法朗讀，請睇上面考生嘅發言。`)}else if(r.materialCitation&&T.page===5&&O()===`evidence`){M.materialCitation=M.materialCitation===r.materialCitation?``:r.materialCitation;for(let e of A.querySelectorAll(`[data-material-citation]`))e.setAttribute(`aria-pressed`,e.dataset.materialCitation===M.materialCitation)}else if(r.answer!==void 0){let e=M.choice;M.choice=Number(r.answer),c0(),j.open&&M&&(M.choice=e)}else switch(r.action){case`flow`:return T.short||T.page===9?$(`同題與短練流程`,`<ol><li>先閱讀題目或材料。</li><li>回答主題和追問。</li><li>回顧首答，按「重答主題」再練一次。</li><li>填寫觀察表後清除本局，再交給下一位同學。</li></ol>`):$(`流程總覽`,`<ol class="steps">${nc.map(([e,t,n],r)=>`<li class="dialog-step" ${T.page===e?`aria-current="step"`:``}><strong>${ol(r+1)} · ${t}</strong><span>${n}</span></li>`).join(``)}</ol>`);case`clear-device`:return $(`清除本機練習紀錄？`,`<p>將清除本瀏覽器內所有面試見最近課程和抽題紀錄，清除後無法撤銷。</p>
        <div class="actions"><button data-action="close" class="quiet">取消</button>
        <button class="cta" data-action="confirm-clear-device">確認清除</button></div>`);case`confirm-clear-device`:j.close(),lg();return;case`clear-recent-courses`:case`remove-recent-course`:{let e=r.recentCourseId,t=nf(),n=e?t.filter(t=>t!==e):[];if(!af(n)){Y(e?`暫時移除唔到呢個課程紀錄，請再試一次。`:`暫時清除唔到課程紀錄，請再試一次。`);return}if(og(),n.length<t.length){let r=e?new Set([e]):null;e?G.delete(cs+e):G.clear();try{ls(localStorage,r)}catch{ag(),Y(`最近清單已更新，但未能清除所有抽題紀錄。`);return}let i=performance.now()+sd;ef={previous:t,remaining:n,cleared:!e,expiresAt:i},tf=setTimeout(sg,sd)}ag(),Y(e?`已移除呢個課程紀錄。`:`已清除最近練過嘅課程。`).focus();return}case`undo-recent-change`:{if(!ef)return;let{previous:e,remaining:t,cleared:n,expiresAt:r}=ef;if(performance.now()>=r)return sg();let i=nf();if(i.length!==t.length||i.some((e,n)=>e!==t[n])){og(),ag(),Y(`課程紀錄已喺另一個分頁更新。`).focus();return}if(!af(e)){Y(`暫時未能恢復課程紀錄，請再試。`);return}og(),ag(),Y(n?`已按原本次序還原所有課程。`:`已將課程放返原本位置。`).focus({preventScroll:!0});return}case`toggle-filters`:J=!tm(),nm();return;case`reset-catalogue`:return ih();case`switch-course`:H.autoYear&&cm(``),H.search=``,H.byJob=!1,H.job=``,H.browse=!1,H.page=1,Z(id),A.querySelector(`#catalog-heading`)?.focus({preventScroll:!0});return;case`catalog-scope`:return $(`名錄覆蓋及來源`,`<p class="hint">預設顯示 ${y.filter(e=>g(e,``)).length} 個課程及專修選項，另有 ${y.filter(e=>e.intake).length} 個停收、更名或合併條目供查閱，不同途徑及學年可有不同資助。名錄以中六可報讀嘅學士、副學士同高級文憑為範圍，直接招生課程按可核對嘅官方來源納入。</p>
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
          ${ee.map(e=>`<li><strong>${b(e.title)}</strong><p>${b(e.detail)}</p>
          <a href="${b(e.url)}" target="_blank" rel="noopener noreferrer">開啟官方名錄 ↗</a></li>`).join(``)}
        </ul>
        <p class="hint">課程安排及試題來源以院校公佈為準。遊戲內題目標示為模擬練習；已核實嘅官方公開甄選資料列喺相關課程頁。</p>`,!0);case`sources`:return $(`題庫參考`,`<p>各課程嘅官方資料同公開甄選題目會列明出處。雙語模擬題庫按課程資料編寫，供個人練習。</p>
        <ul class="list">
          <li><a href="https://www.polyu.edu.hk/study/ug/admissions/jupas/jupas-interview-arrangement" target="_blank" rel="noopener noreferrer">香港理工大學 · 聯招面試安排</a></li>
          <li><a href="https://www.jupas.edu.hk/en/application-procedures/other-information/interviews-or-assessments" target="_blank" rel="noopener noreferrer">大學聯招辦法 · 面試及評核</a></li>
          <li><a href="https://www.vtc.edu.hk/admission/en/faq/" target="_blank" rel="noopener noreferrer">職業訓練局 · 中六或以上入學常見問題</a></li>
        </ul>`);case`notice`:return $(`面試通知`,ug());case`reference`:return $(`面試資料卡`,`<h3>${b(ic().title)}</h3><p>${b(rc().info)}</p>
        <button class="outline small prep-note" data-action="notice">查看面試通知</button>`);case`close`:return j.close();case`confirm-exit`:{let e=su;return su=void 0,j.close(),e?e():void 0}case`show-documents`:{let e=rc().slot;return T.page!==4||T.queue||T.venue!==dg(e)?void 0:a0(`walk`,()=>{T.queue=e_(e.block),Z(4)},`waiting`)}case`enter`:return T.page!==4||!T.queue||t_(T.queue).remaining?void 0:(T.index=0,a0(`door`,()=>Z(5)));case`group-toggle`:{if(T.short||T.retry||T.page!==5||O()!==`collaboration`||k(`collaboration`).activity&&!T.groupTask)return;let e=()=>{T.groupTask=T.groupTask?null:ne(y[T.course].area,lc(`collaboration`),T.round),T.answers.delete(`collaboration`),P.delete(`collaboration`),Z(5)};return!ds(M)&&!N.busy&&!T.answers.has(`collaboration`)?e():(su=e,$(`更換協作題？`,`<p>更換後會清除這題的回答及錄音，其他題目會保留。</p>
        <div class="actions"><button class="quiet" data-action="close">保留原題</button>
        <button class="cta" data-action="confirm-exit">更換題目</button></div>`))}case`previous`:return u0();case`speak`:return N.busy?void 0:av();case`clarify`:{if(T.page!==5)return;Q();let e=O(),t=lc(e);return $(`請老師澄清題意`,`
        <p class="eyebrow">${n1(e)}</p>
        <p class="note prep-note" lang="${t}">${b(a(e,k(e),t))}</p>
        <p class="hint prep-note">原題</p>
        <p lang="${t}">${b(dc(e))}</p>`,!1,`繼續答原題`)}case`think`:{let e=N.busy;e&&N.stop(),Q();let t=O(),n={en:`「May I have a moment to think?」 “Of course. Take your time.”`,"cmn-Hant":`「可以讓我想一想嗎？」老師回答：「可以，準備好再開始。」`,"zh-HK":`「可唔可以俾我幾秒諗一諗？」老師答「可以，諗好先開始。」`};document.querySelector(`#speech-status`).textContent=(e?`咪高峰已停止。如有錄音，可回聽或重新錄音。`:``)+n[lc(t)];return}case`timer`:return rv();case`record`:return s_(),N.start(M);case`cancel-record-request`:case`stop-record`:return N.stop();case`skip`:return c0(!0);case`submit`:return c0()}}}}}}}),document.addEventListener(`change`,e=>{let{field:t,catalogFilter:n}=e.target.dataset;if(e.target.id===`interviewer-style`&&T.page===2){let t=e.target.value;Object.hasOwn(nt,t)&&(T.style=t,document.getElementById(`style-description`).textContent=nt[t][1])}else e.target.id===`retry-select`?document.getElementById(`retry-buttons`).innerHTML=c1(e.target.value):e.target.id===`shared-device`?(L=ul||e.target.checked,lu(),Object.assign(H,V),J=null,A.querySelector(`[data-course-directory]`).innerHTML=om(),og(),G.clear(),K=[],ag(),Y(``),document.querySelector(`#privacy-hint`).textContent=cg()):(n&&ih(n,e.target.value),t===`library-course`&&tg(Number(e.target.value)),t===`admission-course`&&rg(Number(e.target.value)))}),window.addEventListener(`storage`,e=>{if(!L&&((e.key===null||e.key===`interview.recentCourses.v1`&&e.newValue===null)&&G.clear(),e.key?.startsWith(`interview.lastDraw.v1:`)&&G.delete(e.key),e.key===`interview.recentCourses.v1`||e.key===null)&&(e.newValue===null&&(K=[]),ag(),ef)){og();let e=A.querySelector(`#recent-undo`),t=e&&document.activeElement===e,n=Y(`課程紀錄已喺另一個分頁更新。`);t&&n.focus({preventScroll:!0})}}),document.addEventListener(`input`,e=>{let t=e.target,n=t.dataset.field;if(T.page===6&&T.short&&t.dataset.observe!==void 0)I.values[I.role][Number(t.dataset.observe)]=t.value;else{if(T.page===6&&t.hasAttribute(`data-competency-check`))return aa(t,rl(!1),dl);if(T.page===6&&t.dataset.compareKey){let e=R.get(t.dataset.compareKey);t.type===`checkbox`?e.checks[Number(t.dataset.comparePoint)]=t.checked:e.note=t.value}else if(t.id===`occupation`)H.job=t.value,H.page=1,ah();else{if(t.hasAttribute(`data-catalog-search`)&&(H.search=t.value,H.page=1,ah(),innerWidth<=550&&!tm()&&!e.isComposing)){let e=A.querySelector(`#catalog-results .course-tile`);if(e){let n=e.getBoundingClientRect().bottom+8-innerHeight,r=t.getBoundingClientRect().top-72;n>0&&r>0&&window.scrollBy({top:Math.ceil(Math.min(n,r)),behavior:`instant`})}}t.dataset.self!==void 0&&(T.selfReview[Number(t.dataset.self)]=t.checked,function(){let e=document.querySelector(`#motivation-feedback`);e&&(e.textContent=re(T.selfReview,T.answers.get(`motive`)))}()),n===`typed`&&(M[n]=t.value,M.materialCitation===`none`&&(M.materialCitation=``),document.querySelector(`[data-action="submit"]`).disabled=!a_())}}});function sv(){T.page===5&&Q(),N.busy&&N.stop(),s_(),window.speechSynthesis?.cancel()}window.addEventListener(`pagehide`,sv),document.addEventListener(`visibilitychange`,()=>{document.hidden&&sv()});function cv(){if(!history.state?.practice)try{history.pushState({practice:!0},``)}catch{}}window.addEventListener(`popstate`,()=>{[5,6,7,8].includes(T.page)&&(cl&&sl.skip(),j.open?(cv(),j.close()):(uf()&&cv(),df(()=>{lf(),Z(F?9:0)})))}),window.addEventListener(`beforeunload`,e=>{uf()&&(e.preventDefault(),e.returnValue=!0)}),Z(ll.has(`lesson`)?9:0);