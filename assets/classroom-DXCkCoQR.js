import{c as e,o as t}from"./study-entry-CJiMTxL0.js";import{D as n,c as r,d as i,h as a,m as o,p as s,r as c}from"./course-library-KcwWfqBx.js";import{S as l,a as u,c as d,n as f,o as p,r as m,s as h,t as g}from"./short-practice-ef7TH6ln.js";import{t as _}from"./preload-helper-R788qrqa.js";var v=[[`activity`,`我仲未知道自己鍾意啲咩`,`試一個科目活動`,`M12 21V9m0 6C5 15 4 11 4 6c5 0 8 3 8 9Zm0-4c0-5 3-8 8-8 0 5-3 8-8 8Z`],[`subjects`,`我想知道高中應該揀咩科`,`揀首選，再核對欄次`,`M4 5h16v14H4zM4 10h16M10 10v9m5-9v9`],[`role`,`我想了解將來可以做咩工作`,`由興趣找職業`,`M3 7h18v13H3zM8 7V4h8v3M3 12q9 4 18 0M12 13v3`],[`match`,`我想知道有咩大專課程適合我`,`按興趣和強項探索`,`m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v8`],[`dse`,`我想用預計 DSE 成績揀課程`,`先填一科也可以`,`M5 3h14v18H5zM9 7h6M9 12h1m4 0h1M9 16h1m4 0h1`],[`catalogue`,`我想練習面試`,`搜尋課程`,`M4 4h16v13h-9l-6 4v-4H3V4zM8 9h8m-8 4h5`],[`quick`,`我只有五分鐘時間`,`一條主題、一條追問`,`M9 2h6m-3 0v3m0 0a8 8 0 1 0 .1 0M12 9v4l3 2`],[`unsure`,`我唔知由邊度開始`,`跟提示行第一步`,`M12 2a10 10 0 1 0 .1 0M16 8l-3 5-5 3 3-5z`]],y={3:`subjects`,4:`role`,5:`dse`,6:`catalogue`};function b(t,n){if(e(n)||!v.some(([e])=>e===t))return null;let r=t===`unsure`?y[n]??`activity`:t;return n===6?[`dse`,`catalogue`,`quick`].includes(r)?{tab:r}:null:n===5?[`dse`,`match`].includes(r)?{tab:r}:null:n===4?r===`role`?{tab:r}:null:r===`activity`?{tab:`junior`,mode:1}:r===`subjects`?{tab:`junior`,mode:3}:n===3?null:{tab:r}}function x(e){return t(e)===`full`?`<div class="task-grid">${v.map(([e,t,n,r])=>`<button type="button" data-student-task="${e}">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${r}"/></svg>
        <span>${t}<small>${e===`unsure`?`建議先試一個科目活動`:n}</small></span><span aria-hidden="true">›</span></button>`).join(``)}</div>`:``}var S=e=>`<button type="button" class="path-text student-assist" data-help-guide="${e}" aria-haspopup="dialog">教我點做</button>`,C=e=>e.replace(/-follow$/,``);function w(e){return[0,1,2].includes(e)?(e+1)%3:0}function T(e){return[`evidence`,`collaboration`,`scenario`,`course-case`].includes(C(e))}function E(e,t,n=!1,i,l=Math.random){let u=C(t);if(e.retry||!o.includes(u)||!e.answers.has(u)||n&&!T(u))return!1;let f={answers:e.answers,index:e.index,groupTask:e.groupTask,draw:e.draw,round:e.round},p=e.short?[u]:a.filter(e=>C(e)===u),m=new Map(e.answers);for(let t of e.short?.keys??p)m.delete(t);let h={topic:u,keys:p,saved:f,changed:n};if(n){let t=c[e.course],n=e.round??0;e.round=[w(n),w(w(n))].find(e=>e!==i?.round);let a=r(e.course,e.lang,e.round),o=e.draw[u],f=s(e.lang,u)===`en`?`en`:`zh`,p=a.filter(e=>e.questions[u][f]!==o.questions[u][f]),m=p.filter(e=>e.questions[u][f]!==i?.entries[0].rawPrompt),h=m.length?m:p.length?p:a.filter(e=>e.id!==o.id),g=h[Math.floor(l()*h.length)];e.draw={...e.draw,[u]:g},u===`collaboration`&&e.groupTask&&(e.groupTask=d(t.area,e.answers.get(u).language,e.round))}return Object.assign(e,{answers:m,retry:h,index:0}),!0}function D(e,t=!0){if(!e.retry)return;let{topic:n,saved:r,keys:i,changed:a}=e.retry,o=i.map(t=>e.answers.get(t)).filter(Boolean),s=t&&o.some(e=>e.mode!==`skip`)?{topic:n,changed:a,entries:o,round:e.round,checks:[!1,!1],note:``,context:n===`collaboration`&&e.groupTask||e.draw[n].questions[n]}:void 0;return Object.assign(e,r,{retry:null}),s}function O(e){return{intro:[`我有講一個個人特點`,`我有用例子說明這個特點`],motive:[`我有提到一項課程內容`,`我有解釋這項內容與自己的關係`],experience:[`我有講自己做過或觀察到的事`,`我有交代結果或反思`],"study-plan":[`我有講具體的學習目標`,`我有講如何檢查進度`],scenario:[`我有指出情境限制`,`我有提出可行的做法和理由`],"course-case":[`我有用學科知識回應`,`我有說明如何核實結果`],practical:[`我有按次序講解`,`我有照顧聽眾的需要`],evidence:[`我有引用數字或具體觀察`,`我有交代判斷的限制`],collaboration:[`我有回應他人意見`,`我有提出下一步行動`],closing:[`我有清晰地提出問題`,`我有連結自己的學習需要`],"final-remarks":[`我有簡潔地總結`,`我有補充自己的學習方向`]}[e]}var k=e=>String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`),A=e=>`ABCDE`[e],j=e=>e?`每題 `+e+` 秒`:`自行計時`,M=[`一個具體例子`,`下一次可改善的一點`],N=[`同儕互評`,`教師觀察`];function P(e){return`<button class="back small" type="button" data-quick="${e}">5 分鐘短練</button>`}function F(e){return`<button class="back small" type="button" data-teacher="${e}">教師同題</button>`}function I(e,t,n,r){return`<label>${t}<select class="select" name="${e}">${n.map(([e,t])=>`<option value="${k(e)}" ${e===r?`selected`:``}>${k(t)}</option>`).join(``)}</select></label>`}function L(e){return[e.institution,e.code,e.title,n(e),e.interviewLabel,e.intake?`只供歷史課程練習`:``].filter(Boolean).map(k).join(` · `)}function R({short:{topic:e,settings:t}}){let{round:n,set:r,lang:a,seconds:o}=t;return[p[e],[`collaboration`,`evidence`].includes(e)?`材料 `+(n+1):`題本 `+A(u.indexOf(r)),i[a],j(o)].join(` · `)}function z(e,t,{dialog:r,openDialog:a,start:o,renderMaterial:s,renderActivity:d,grade:g,back:_=``,sample:v=``,topic:y=``}){let b=h(e),x=t?Object.keys(p):m,C=_||`<button class="back small" data-action="close">返回選課</button>`,w=`<button class="cta" data-launch>${t?`產生同題連結及 QR 碼`:`開始短練 →`}</button>`,T=`<div class="actions">${t?C+w:w+C}</div>`,E=`<section class="lesson-setup">
    ${t?``:`<div class="study-step quick-start">
      ${v?`<p class="hint">${k(v)}</p>`:``}
      <strong id="lesson-summary" role="status"></strong>
      ${T}
      <button type="button" class="path-text" data-change-lesson>更改練習設定 ↓</button>
      ${S(`practice`)}
    </div>`}
    <p class="hint">${t?`先選課程及學年，再設定全班共用的練習。追問會隨學生的回答改變。`:`不用報到。建議 1 分鐘閱讀、2 分鐘答主題和追問、2 分鐘回顧和重答。時間到也可繼續。`}</p>
    <form id="lesson-form" class="lesson-grid">
      ${I(`course`,`課程與學年`,b.map(e=>[e.index,n(e)+` · `+e.title]),e)}
      ${I(`topic`,`練習主題`,x.map(e=>[e,p[e]]),t?`evidence`:x.includes(y)?y:[null,`intro`,`intro`,`motive`,`intro`,`motive`,`evidence`][g]??`intro`)}
      ${I(`lang`,`作答語言`,Object.entries(i).filter(([e])=>e!==`mixed`),`yue`)}
      ${I(`round`,`材料版本`,[0,1,2].map(e=>[e,`第 `+(e+1)+` 組`]),0)}
      ${I(`set`,`題目版本`,u.map((e,t)=>[e,`題本 `+A(t)]),u[0])}
      ${I(`seconds`,`作答時間`,[0,...l].map(e=>[e,j(e)]),t?45:0)}
    </form>
    <p class="hint" id="lesson-course"></p>
    <div id="lesson-brief"></div>
    ${t?T:``}
    <div id="lesson-share"></div></section>`;a(t?`教師同題練習`:`5 分鐘短練`,E,!0);let D=r.querySelector(`#lesson-form`),O=r.querySelector(`#lesson-share`),M=r.querySelector(`#lesson-brief`),N=r.querySelector(`[data-launch]`),P;function F(){O.replaceChildren();let e=Object.fromEntries(new FormData(D)),n=[`collaboration`,`evidence`].includes(e.topic);if(D.elements.round.parentElement.hidden=!n,D.elements.set.parentElement.hidden=n,P=f({...e,round:n?Number(e.round):0,set:n?u[0]:e.set,seconds:Number(e.seconds),course:Number(e.course)}),N.disabled=!P,!P){M.textContent=`請重新選擇有效的練習設定。`;return}if(r.querySelector(`#lesson-course`).innerHTML=L(c[P.course]),!t){let e=c[P.course];r.querySelector(`#lesson-summary`).textContent=[e.code,e.title].filter(Boolean).join(` · `)+` ｜ 兩題 · `+R(P)}let{topic:i,language:a,prompt:o}=P.short,l=P.groupTask??P.draw[i].questions[i],p=l.material?s(l.material,a):l.activity?d(l.activity,a,!1,P):``;M.innerHTML=`<details class="lesson-preview" ${t?`open`:``}><summary>預覽題目${p?`和材料`:``}</summary>
      <p lang="${a}">${k(o)}</p>${p}</details>`}if(!t){r.querySelector(`[data-change-lesson]`).onclick=()=>D.elements.topic.focus();let e=document.createElement(`button`);e.type=`button`,e.className=`outline recovery`,e.textContent=`按目前設定開始`,e.onclick=()=>N.click(),M.after(e)}D.addEventListener(`change`,F),D.addEventListener(`submit`,e=>e.preventDefault()),F(),N.addEventListener(`click`,()=>{if(P){if(!t)return o(P);B(O,P)}})}async function B(e,t){let n=g(t,location.href),r=[`127.0.0.1`,`localhost`,`[::1]`].includes(location.hostname);e.innerHTML=`<section aria-label="同題連結" class="share-panel">
    <h3 tabindex="-1">同題練習已準備好</h3>
    <p>${R(t)}</p>
    <div class="share-grid">
      <div class="qr-frame" aria-live="polite">製作 QR 碼中…</div>
      <div><p class="hint">掃碼會鎖定共用模式。連結只包含公開題目設定，不含姓名、答案、錄音或評語。</p>
      ${r?`<p class="local-warning">本機預覽連結只可在這部電腦使用。跨裝置掃碼請在已部署此版本的網站產生連結。</p>`:``}
      <label for="lesson-link">同題連結</label>
      <input id="lesson-link" readonly value="${k(n)}">
      <div class="row-buttons">
        <button class="cta small" data-copy-link>複製連結</button>
        <a class="outline small" href="${k(n)}" rel="noopener noreferrer" target="_blank">試開學生版 ↗</a>
      </div><p role="status" class="hint" id="copy-status"></p></div>
    </div>
    <div class="row-buttons"><button class="outline small" data-print-blank="1">列印教師觀察表</button>
      <button class="outline small" data-print-blank="0">列印同儕互評表</button></div>
    </section>`;let i=e.querySelector(`input`),a=e.querySelector(`.qr-frame`),o=e.querySelector(`#copy-status`);e.querySelector(`[data-copy-link]`).onclick=async()=>{try{await navigator.clipboard.writeText(n),o.textContent=`已複製同題連結。`}catch{i.select(),o.textContent=`請手動複製已選取的連結。`}};for(let n of e.querySelectorAll(`[data-print-blank]`))n.onclick=()=>U(t,Number(n.dataset.printBlank));e.querySelector(`h3`).focus({preventScroll:!0}),e.scrollIntoView({block:`start`});try{let{qrSvg:t}=await _(async()=>{let{qrSvg:e}=await import(`./classroom-qr-DqGh0wLE.js`);return{qrSvg:e}},[],import.meta.url);a.innerHTML=t(n),a.isConnected&&e.scrollIntoView({block:`start`})}catch{a.textContent=`未能製作 QR 碼，請使用同題連結。`}}function V(e){return`<section class="lesson-welcome">
    <p class="eyebrow">學校共用模式 · 面試見</p>
    <h1>同題練習</h1>
    <p class="sub">${L(c[e.course])}</p>
    <div class="panel"><h2>${R(e)}</h2>
      <p>先答主題，再回應追問。回顧時可重答主題，並邀請同伴寫下兩點觀察。</p>
      <p class="note">這是模擬練習。毋須輸入姓名，答案、錄音及觀察只留在本局，不會交給老師。完成後請清除本局再交機。</p>
      <div class="actions"><button class="back" data-step="0">返回選課</button>
        <button class="cta" data-action="join-lesson">開始練習 →</button></div>
    </div></section>`}function H(e){return`<section class="panel observation"><h2>課堂觀察表</h2>
    <p class="hint">交由同學或老師填寫。只記具體表現，請勿填寫姓名或聯絡資料。只保留在本局。</p>
    <div class="row-buttons">${N.map((t,n)=>`<button class="segment" data-role="${n}" aria-pressed="${e.role===n}">${t}</button>`).join(``)}</div>
    ${M.map((t,n)=>`<label>${t}<textarea autocomplete="off" maxlength="180" rows="2" data-observe="${n}" placeholder="${n?`例如，下一次先說選擇，再說原因。`:`例如，能引用材料內的數字解釋取捨。`}">${k(e.values[e.role][n])}</textarea></label>`).join(``)}
    <button class="outline small" data-action="print-feedback">列印${N[e.role]}表</button></section>`}function U(e,t,n=[``,``]){let r=document.createElement(`article`);r.className=`lesson-print`,r.innerHTML=`<h1>面試見　${N[t]}表</h1>
    <p>${L(c[e.course])}</p>
    <h2>${R(e)}</h2>
    <p lang="${e.short.language}">${k(e.short.prompt)}</p>
    <p>請留意同學能否做到以下兩點</p><p>${O(e.short.topic).map(e=>k(e)).join(`　／　`)}</p>
    <p>毋須填寫姓名或分數。先記下聽到的具體例子，再給一個下次可試的做法。</p>
    ${M.map((e,t)=>`<h3>${t+1}　${e}</h3><div>${k(n[t].replace(/\s+/g,` `))}</div>`).join(``)}`,W(r)}function W(e){document.body.append(e),document.body.classList.add(`printing-lesson`);try{window.print()}finally{e.remove(),document.body.classList.remove(`printing-lesson`)}}export{W as a,C as c,D as d,w as f,b as g,x as h,U as i,E as l,S as m,H as n,P as o,O as p,z as r,F as s,V as t,T as u};