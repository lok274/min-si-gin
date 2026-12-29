import{c as e,d as t,h as n,m as r,p as i,r as a}from"./course-library-DyD17Hxt.js";import{s as o}from"./interview-review-C1e1ITxn.js";import{S as s,a as c,c as l,n as u,o as d,r as f,s as p,t as m}from"./short-practice-CTfZAVB4.js";import{t as h}from"./preload-helper-R788qrqa.js";var g=[[`activity`,`我仲未知道自己鍾意啲咩`,`試一個科目活動`,`M12 21V9m0 6C5 15 4 11 4 6c5 0 8 3 8 9Zm0-4c0-5 3-8 8-8 0 5-3 8-8 8Z`],[`subjects`,`我想知道高中應該揀咩科`,`揀首選，再核對欄次`,`M4 5h16v14H4zM4 10h16M10 10v9m5-9v9`],[`role`,`我想了解將來可以做咩工作`,`由興趣找職業`,`M3 7h18v13H3zM8 7V4h8v3M3 12q9 4 18 0M12 13v3`],[`match`,`我想知道有咩大專課程適合我`,`按興趣和強項探索`,`m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v8`],[`dse`,`我想用預計 DSE 成績揀課程`,`先填一科也可以`,`M5 3h14v18H5zM9 7h6M9 12h1m4 0h1M9 16h1m4 0h1`],[`catalogue`,`我想練習面試`,`搜尋課程，體驗模擬面試`,`M4 4h16v13h-9l-6 4v-4H3V4zM8 9h8m-8 4h5`],[`quick`,`我只有五分鐘時間`,`試答一條主題和一條追問`,`M9 2h6m-3 0v3m0 0a8 8 0 1 0 .1 0M12 9v4l3 2`],[`unsure`,`我唔知由邊度開始`,`跟提示行第一步`,`M12 2a10 10 0 1 0 .1 0M16 8l-3 5-5 3 3-5z`]],_=[`activity`,`activity`,`activity`,`subjects`,`role`,`dse`,`catalogue`];function v(e,t){if(!g.some(([t])=>t===e))return null;let n=e===`unsure`?_[t]??`activity`:e;return n===`activity`?{tab:`junior`,mode:t===2?2:1}:n===`subjects`?{tab:`junior`,mode:3}:{tab:n}}function y(e){let t=[`試一個科目活動`,`試一個科目活動`,`揀兩科比較活動`,`試排首選組合`,`按興趣找職業`,`填一科預計成績`,`揀一個課程練面試`][e??0];return`<p class="hint">有 8 個選擇。揀一件想做的事，隨時可以再揀。</p>
    <div class="task-grid">${g.map(([n,r,i,a])=>`<button type="button" data-student-task="${n}">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${a}"/></svg>
        <span>${r}<small>${n===`unsure`?`建議先`+t:n===`activity`&&e===2?`揀兩科比較活動`:i}</small></span><span aria-hidden="true">›</span></button>`).join(``)}</div>`}var b=e=>`<button type="button" class="path-text student-assist" data-help-guide="${e}" aria-haspopup="dialog">教我點做</button>`,x=e=>e.replace(/-follow$/,``);function S(e){return[0,1,2].includes(e)?(e+1)%3:0}function C(e){return[`evidence`,`collaboration`,`scenario`,`course-case`].includes(x(e))}function w(t,o,s=!1,c,u=Math.random){let d=x(o);if(t.retry||!r.includes(d)||!t.answers.has(d)||s&&!C(d))return!1;let f={answers:t.answers,index:t.index,groupTask:t.groupTask,draw:t.draw,round:t.round},p=t.short?[d]:n.filter(e=>x(e)===d),m=new Map(t.answers);for(let e of t.short?.keys??p)m.delete(e);let h={topic:d,keys:p,saved:f,changed:s};if(s){let n=a[t.course],r=t.round??0;t.round=[S(r),S(S(r))].find(e=>e!==c?.round);let o=e(t.course,t.lang,t.round),s=t.draw[d],f=i(t.lang,d)===`en`?`en`:`zh`,p=o.filter(e=>e.questions[d][f]!==s.questions[d][f]),m=p.filter(e=>e.questions[d][f]!==c?.entries[0].rawPrompt),h=m.length?m:p.length?p:o.filter(e=>e.id!==s.id),g=h[Math.floor(u()*h.length)];t.draw={...t.draw,[d]:g},d===`collaboration`&&t.groupTask&&(t.groupTask=l(n.area,t.answers.get(d).language,t.round))}return Object.assign(t,{answers:m,retry:h,index:0}),!0}function T(e,t=!0){if(!e.retry)return;let{topic:n,saved:r,keys:i,changed:a}=e.retry,o=i.map(t=>e.answers.get(t)).filter(Boolean),s=t&&o.some(e=>e.mode!==`skip`)?{topic:n,changed:a,entries:o,round:e.round,checks:[!1,!1],note:``,context:n===`collaboration`&&e.groupTask||e.draw[n].questions[n]}:void 0;return Object.assign(e,r,{retry:null}),s}function E(e){return{intro:[`我有講一個個人特點`,`我有用例子說明這個特點`],motive:[`我有提到一項課程內容`,`我有解釋這項內容與自己的關係`],experience:[`我有講自己做過或觀察到的事`,`我有交代結果或反思`],"study-plan":[`我有講具體的學習目標`,`我有講如何檢查進度`],scenario:[`我有指出情境限制`,`我有提出可行的做法和理由`],"course-case":[`我有用學科知識回應`,`我有說明如何核實結果`],practical:[`我有按次序講解`,`我有照顧聽眾的需要`],evidence:[`我有引用數字或具體觀察`,`我有交代判斷的限制`],collaboration:[`我有回應他人意見`,`我有提出下一步行動`],closing:[`我有清晰地提出問題`,`我有連結自己的學習需要`],"final-remarks":[`我有簡潔地總結`,`我有補充自己的學習方向`]}[e]}var D=e=>String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`),O=e=>`ABCDE`[e],k=e=>e?`每題 `+e+` 秒`:`自行計時`,A=[`一個具體例子`,`下一次可改善的一點`],j=[`同儕互評`,`教師觀察`];function M(e){return`<button class="back small" type="button" data-quick="${e}">5 分鐘短練</button>`}function N(e){return`<button class="back small" type="button" data-teacher="${e}">教師同題</button>`}function P(e,t,n,r){return`<label>${t}<select class="select" name="${e}">${n.map(([e,t])=>`<option value="${D(e)}" ${e===r?`selected`:``}>${D(t)}</option>`).join(``)}</select></label>`}function F(e){return[e.institution,e.code,e.title,o(e),e.interviewLabel,e.intake?`只供歷史課程練習`:``].filter(Boolean).map(D).join(` · `)}function I({short:{topic:e,settings:n}}){let{round:r,set:i,lang:a,seconds:o}=n;return[d[e],[`collaboration`,`evidence`].includes(e)?`材料 `+(r+1):`題本 `+O(c.indexOf(i)),t[a],k(o)].join(` · `)}function L(e,n,{dialog:r,openDialog:i,start:l,renderMaterial:m,renderActivity:h,grade:g,back:_=``,sample:v=``}){let y=p(e),x=n?Object.keys(d):f,S=_||`<button class="back small" data-action="close">返回選課</button>`,C=`<button class="cta" data-launch>${n?`產生同題連結及 QR 碼`:`開始短練 →`}</button>`,w=`<div class="actions">${n?S+C:C+S}</div>`,T=`<section class="lesson-setup">
    ${n?``:`<div class="study-step quick-start">
      ${v?`<p class="hint">${D(v)}</p>`:``}
      <strong id="lesson-summary" role="status"></strong>
      ${w}
      <button type="button" class="path-text" data-change-lesson>更改練習設定 ↓</button>
      ${b(`practice`)}
    </div>`}
    <p class="hint">${n?`先選課程及學年，再設定全班共用的練習。追問會隨學生的回答改變。`:`不用報到。建議 1 分鐘閱讀、2 分鐘答主題和追問、2 分鐘回顧和重答。時間到也可繼續。`}</p>
    <form id="lesson-form" class="lesson-grid">
      ${P(`course`,`課程與學年`,y.map(e=>[e.index,o(e)+` · `+e.title]),e)}
      ${P(`topic`,`練習主題`,x.map(e=>[e,d[e]]),n?`evidence`:[null,`intro`,`intro`,`motive`,`intro`,`motive`,`evidence`][g]??`intro`)}
      ${P(`lang`,`作答語言`,Object.entries(t).filter(([e])=>e!==`mixed`),`yue`)}
      ${P(`round`,`材料版本`,[0,1,2].map(e=>[e,`第 `+(e+1)+` 組`]),0)}
      ${P(`set`,`題目版本`,c.map((e,t)=>[e,`題本 `+O(t)]),c[0])}
      ${P(`seconds`,`作答時間`,[0,...s].map(e=>[e,k(e)]),n?45:0)}
    </form>
    <p class="hint" id="lesson-course"></p>
    <div id="lesson-brief"></div>
    ${n?w:``}
    <div id="lesson-share"></div></section>`;i(n?`教師同題練習`:`5 分鐘短練`,T,!0);let E=r.querySelector(`#lesson-form`),A=r.querySelector(`#lesson-share`),j=r.querySelector(`#lesson-brief`),M=r.querySelector(`[data-launch]`),N;function L(){A.replaceChildren();let e=Object.fromEntries(new FormData(E)),t=[`collaboration`,`evidence`].includes(e.topic);if(E.elements.round.parentElement.hidden=!t,E.elements.set.parentElement.hidden=t,N=u({...e,round:t?Number(e.round):0,set:t?c[0]:e.set,seconds:Number(e.seconds),course:Number(e.course)}),M.disabled=!N,!N){j.textContent=`請重新選擇有效的練習設定。`;return}if(r.querySelector(`#lesson-course`).innerHTML=F(a[N.course]),!n){let e=a[N.course];r.querySelector(`#lesson-summary`).textContent=[e.code,e.title].filter(Boolean).join(` · `)+` ｜ 兩題 · `+I(N)}let{topic:i,language:o,prompt:s}=N.short,l=N.groupTask??N.draw[i].questions[i],d=l.material?m(l.material,o):l.activity?h(l.activity,o,!1,N):``;j.innerHTML=`<details class="lesson-preview" ${n?`open`:``}><summary>預覽題目${d?`和材料`:``}</summary>
      <p lang="${o}">${D(s)}</p>${d}</details>`}if(!n){r.querySelector(`[data-change-lesson]`).onclick=()=>E.elements.topic.focus();let e=document.createElement(`button`);e.type=`button`,e.className=`outline recovery`,e.textContent=`按目前設定開始`,e.onclick=()=>M.click(),j.after(e)}E.addEventListener(`change`,L),E.addEventListener(`submit`,e=>e.preventDefault()),L(),M.addEventListener(`click`,()=>{if(N){if(!n)return l(N);R(A,N)}})}async function R(e,t){let n=m(t,location.href),r=[`127.0.0.1`,`localhost`,`[::1]`].includes(location.hostname);e.innerHTML=`<section aria-label="同題連結" class="share-panel">
    <h3 tabindex="-1">同題練習已準備好</h3>
    <p>${I(t)}</p>
    <div class="share-grid">
      <div class="qr-frame" aria-live="polite">製作 QR 碼中…</div>
      <div><p class="hint">掃碼會鎖定共用模式。連結只包含公開題目設定，不含姓名、答案、錄音或評語。</p>
      ${r?`<p class="local-warning">本機預覽連結只可在這部電腦使用。跨裝置掃碼請在已部署此版本的網站產生連結。</p>`:``}
      <label for="lesson-link">同題連結</label>
      <input id="lesson-link" readonly value="${D(n)}">
      <div class="row-buttons">
        <button class="cta small" data-copy-link>複製連結</button>
        <a class="outline small" href="${D(n)}" rel="noopener noreferrer" target="_blank">試開學生版 ↗</a>
      </div><p role="status" class="hint" id="copy-status"></p></div>
    </div>
    <div class="row-buttons"><button class="outline small" data-print-blank="1">列印教師觀察表</button>
      <button class="outline small" data-print-blank="0">列印同儕互評表</button></div>
    </section>`;let i=e.querySelector(`input`),a=e.querySelector(`.qr-frame`),o=e.querySelector(`#copy-status`);e.querySelector(`[data-copy-link]`).onclick=async()=>{try{await navigator.clipboard.writeText(n),o.textContent=`已複製同題連結。`}catch{i.select(),o.textContent=`請手動複製已選取的連結。`}};for(let n of e.querySelectorAll(`[data-print-blank]`))n.onclick=()=>V(t,Number(n.dataset.printBlank));e.querySelector(`h3`).focus({preventScroll:!0}),e.scrollIntoView({block:`start`});try{let{qrSvg:t}=await h(async()=>{let{qrSvg:e}=await import(`./classroom-qr-DqGh0wLE.js`);return{qrSvg:e}},[],import.meta.url);a.innerHTML=t(n),a.isConnected&&e.scrollIntoView({block:`start`})}catch{a.textContent=`未能製作 QR 碼，請使用同題連結。`}}function z(e){return`<section class="lesson-welcome">
    <p class="eyebrow">學校共用模式 · 面試見</p>
    <h1>同題練習</h1>
    <p class="sub">${F(a[e.course])}</p>
    <div class="panel"><h2>${I(e)}</h2>
      <p>先答主題，再回應追問。回顧時可重答主題，並邀請同伴寫下兩點觀察。</p>
      <p class="note">這是模擬練習。毋須輸入姓名，答案、錄音及觀察只留在本局，不會交給老師。完成後請清除本局再交機。</p>
      <div class="actions"><button class="back" data-step="0">返回選課</button>
        <button class="cta" data-action="join-lesson">開始練習 →</button></div>
    </div></section>`}function B(e){return`<section class="panel observation"><h2>課堂觀察表</h2>
    <p class="hint">交由同學或老師填寫。只記具體表現，請勿填寫姓名或聯絡資料。只保留在本局。</p>
    <div class="row-buttons">${j.map((t,n)=>`<button class="segment" data-role="${n}" aria-pressed="${e.role===n}">${t}</button>`).join(``)}</div>
    ${A.map((t,n)=>`<label>${t}<textarea autocomplete="off" maxlength="180" rows="2" data-observe="${n}" placeholder="${n?`例如，下一次先說選擇，再說原因。`:`例如，能引用材料內的數字解釋取捨。`}">${D(e.values[e.role][n])}</textarea></label>`).join(``)}
    <button class="outline small" data-action="print-feedback">列印${j[e.role]}表</button></section>`}function V(e,t,n=[``,``]){let r=document.createElement(`article`);r.className=`lesson-print`,r.innerHTML=`<h1>面試見　${j[t]}表</h1>
    <p>${F(a[e.course])}</p>
    <h2>${I(e)}</h2>
    <p lang="${e.short.language}">${D(e.short.prompt)}</p>
    <p>請留意同學能否做到以下兩點</p><p>${E(e.short.topic).map(e=>D(e)).join(`　／　`)}</p>
    <p>毋須填寫姓名或分數。先記下聽到的具體例子，再給一個下次可試的做法。</p>
    ${A.map((e,t)=>`<h3>${t+1}　${e}</h3><div>${D(n[t].replace(/\s+/g,` `))}</div>`).join(``)}`,H(r)}function H(e){document.body.append(e),document.body.classList.add(`printing-lesson`);try{window.print()}finally{e.remove(),document.body.classList.remove(`printing-lesson`)}}export{H as a,x as c,T as d,S as f,v as g,y as h,V as i,w as l,b as m,B as n,M as o,E as p,L as r,N as s,z as t,C as u};