import{c as e,d as t,h as n,m as r,p as i,r as a}from"./course-library-BxUkOz7_.js";import{s as o}from"./interview-review-CXN89bYx.js";import{a as s,c,n as l,o as u,r as d,s as f,t as p,y as m}from"./short-practice-JHYmyic2.js";import{t as h}from"./preload-helper-R788qrqa.js";var g=e=>e.replace(/-follow$/,``);function _(e){return[0,1,2].includes(e)?(e+1)%3:0}function v(e){return[`evidence`,`collaboration`,`scenario`,`course-case`].includes(g(e))}function y(t,o,s=!1,l,u=Math.random){let d=g(o);if(t.retry||!r.includes(d)||!t.answers.has(d)||s&&!v(d))return!1;let f={answers:t.answers,index:t.index,groupTask:t.groupTask,draw:t.draw,round:t.round},p=t.short?[d]:n.filter(e=>g(e)===d),m=new Map(t.answers);for(let e of t.short?.keys??p)m.delete(e);let h={topic:d,keys:p,saved:f,changed:s};if(s){let n=a[t.course],r=t.round??0;t.round=[_(r),_(_(r))].find(e=>e!==l?.round);let o=e(t.course,t.lang,t.round),s=t.draw[d],f=i(t.lang,d)===`en`?`en`:`zh`,p=o.filter(e=>e.questions[d][f]!==s.questions[d][f]),m=p.filter(e=>e.questions[d][f]!==l?.entries[0].rawPrompt),h=m.length?m:p.length?p:o.filter(e=>e.id!==s.id),g=h[Math.floor(u()*h.length)];t.draw={...t.draw,[d]:g},d===`collaboration`&&t.groupTask&&(t.groupTask=c(n.area,t.answers.get(d).language,t.round))}return Object.assign(t,{answers:m,retry:h,index:0}),!0}function b(e,t=!0){if(!e.retry)return;let{topic:n,saved:r,keys:i,changed:a}=e.retry,o=i.map(t=>e.answers.get(t)).filter(Boolean),s=t&&o.some(e=>e.mode!==`skip`)?{topic:n,changed:a,entries:o,round:e.round,checks:[!1,!1],note:``,context:n===`collaboration`&&e.groupTask||e.draw[n].questions[n]}:void 0;return Object.assign(e,r,{retry:null}),s}function x(e){return{intro:[`我有講一個個人特點`,`我有用例子說明這個特點`],motive:[`我有提到一項課程內容`,`我有解釋這項內容與自己的關係`],experience:[`我有講自己做過或觀察到的事`,`我有交代結果或反思`],"study-plan":[`我有講具體的學習目標`,`我有講如何檢查進度`],scenario:[`我有指出情境限制`,`我有提出可行的做法和理由`],"course-case":[`我有用學科知識回應`,`我有說明如何核實結果`],practical:[`我有按次序講解`,`我有照顧聽眾的需要`],evidence:[`我有引用數字或具體觀察`,`我有交代判斷的限制`],collaboration:[`我有回應他人意見`,`我有提出下一步行動`],closing:[`我有清晰地提出問題`,`我有連結自己的學習需要`],"final-remarks":[`我有簡潔地總結`,`我有補充自己的學習方向`]}[e]}var S=e=>String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`),C=e=>`ABCDE`[e],w=e=>e?`每題 `+e+` 秒`:`自行計時`,T=[`一個具體例子`,`下一次可改善的一點`],E=[`同儕互評`,`教師觀察`];function D(e){return`<button class="back small" type="button" data-quick="${e}">5 分鐘短練</button>
    <button class="back small" type="button" data-teacher="${e}">教師同題</button>`}function O(e,t,n,r){return`<label>${t}<select class="select" name="${e}">${n.map(([e,t])=>`<option value="${S(e)}" ${e===r?`selected`:``}>${S(t)}</option>`).join(``)}</select></label>`}function k(e){return[e.institution,e.code,e.title,o(e),e.interviewLabel,e.intake?`只供歷史課程練習`:``].filter(Boolean).map(S).join(` · `)}function A({short:{topic:e,settings:n}}){let{round:r,set:i,lang:a,seconds:o}=n;return[u[e],[`collaboration`,`evidence`].includes(e)?`材料 `+(r+1):`題本 `+C(s.indexOf(i)),t[a],w(o)].join(` · `)}function j(e,n,{dialog:r,openDialog:i,start:c,renderMaterial:p,renderActivity:h}){let g=f(e),_=n?Object.keys(u):d,v=`<section class="lesson-setup">
    <p class="hint">${n?`先選課程及學年，再設定全班共用的練習。追問會隨學生的回答改變。`:`不用報到。建議 1 分鐘閱讀、2 分鐘答主題和追問、2 分鐘回顧和重答。時間到也可繼續。`}</p>
    <form id="lesson-form" class="lesson-grid">
      ${O(`course`,`課程與學年`,g.map(e=>[e.index,o(e)+` · `+e.title]),e)}
      ${O(`topic`,`練習主題`,_.map(e=>[e,u[e]]),n?`evidence`:`intro`)}
      ${O(`lang`,`作答語言`,Object.entries(t).filter(([e])=>e!==`mixed`),`yue`)}
      ${O(`round`,`材料版本`,[0,1,2].map(e=>[e,`第 `+(e+1)+` 組`]),0)}
      ${O(`set`,`題目版本`,s.map((e,t)=>[e,`題本 `+C(t)]),s[0])}
      ${O(`seconds`,`作答時間`,[0,...m].map(e=>[e,w(e)]),n?45:0)}
    </form>
    <p class="hint" id="lesson-course"></p>
    <div id="lesson-brief"></div>
    <div class="actions">
      <button class="back small" data-action="close">返回選課</button>
      <button class="cta" data-launch>${n?`產生同題連結及 QR 碼`:`開始短練 →`}</button>
    </div>
    <div id="lesson-share"></div></section>`;i(n?`教師同題練習`:`5 分鐘短練`,v,!0);let y=r.querySelector(`#lesson-form`),b=r.querySelector(`#lesson-share`),x=r.querySelector(`#lesson-brief`),T=r.querySelector(`[data-launch]`),E;function D(){b.replaceChildren();let e=Object.fromEntries(new FormData(y)),t=[`collaboration`,`evidence`].includes(e.topic);if(y.elements.round.parentElement.hidden=!t,y.elements.set.parentElement.hidden=t,E=l({...e,round:t?Number(e.round):0,set:t?s[0]:e.set,seconds:Number(e.seconds),course:Number(e.course)}),T.disabled=!E,!E){x.textContent=`請重新選擇有效的練習設定。`;return}r.querySelector(`#lesson-course`).innerHTML=k(a[E.course]);let{topic:i,language:o,prompt:c}=E.short,u=E.groupTask??E.draw[i].questions[i],d=u.material?p(u.material,o):u.activity?h(u.activity,o,!1,E):``;x.innerHTML=`<details class="lesson-preview" ${n?`open`:``}><summary>預覽題目${d?`和材料`:``}</summary>
      <p lang="${o}">${S(c)}</p>${d}</details>`}y.addEventListener(`change`,D),y.addEventListener(`submit`,e=>e.preventDefault()),D(),T.addEventListener(`click`,()=>{if(E){if(!n)return c(E);M(b,E)}})}async function M(e,t){let n=p(t,location.href),r=[`127.0.0.1`,`localhost`,`[::1]`].includes(location.hostname);e.innerHTML=`<section aria-label="同題連結" class="share-panel">
    <h3 tabindex="-1">同題練習已準備好</h3>
    <p>${A(t)}</p>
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
    </section>`;let i=e.querySelector(`input`),a=e.querySelector(`.qr-frame`),o=e.querySelector(`#copy-status`);e.querySelector(`[data-copy-link]`).onclick=async()=>{try{await navigator.clipboard.writeText(n),o.textContent=`已複製同題連結。`}catch{i.select(),o.textContent=`請手動複製已選取的連結。`}};for(let n of e.querySelectorAll(`[data-print-blank]`))n.onclick=()=>F(t,Number(n.dataset.printBlank));e.querySelector(`h3`).focus({preventScroll:!0}),e.scrollIntoView({block:`start`});try{let{qrSvg:t}=await h(async()=>{let{qrSvg:e}=await import(`./classroom-qr-DqGh0wLE.js`);return{qrSvg:e}},[],import.meta.url);a.innerHTML=t(n),a.isConnected&&e.scrollIntoView({block:`start`})}catch{a.textContent=`未能製作 QR 碼，請使用同題連結。`}}function N(e){return`<section class="lesson-welcome">
    <p class="eyebrow">學校共用模式 · 面試見</p>
    <h1>同題練習</h1>
    <p class="sub">${k(a[e.course])}</p>
    <div class="panel"><h2>${A(e)}</h2>
      <p>先答主題，再回應追問。回顧時可重答主題，並邀請同伴寫下兩點觀察。</p>
      <p class="note">這是模擬練習。毋須輸入姓名，答案、錄音及觀察只留在本局，不會交給老師。完成後請清除本局再交機。</p>
      <div class="actions"><button class="back" data-step="0">返回選課</button>
        <button class="cta" data-action="join-lesson">開始練習 →</button></div>
    </div></section>`}function P(e){return`<section class="panel observation"><h2>課堂觀察表</h2>
    <p class="hint">交由同學或老師填寫。只記具體表現，請勿填寫姓名或聯絡資料。只保留在本局。</p>
    <div class="row-buttons">${E.map((t,n)=>`<button class="segment" data-role="${n}" aria-pressed="${e.role===n}">${t}</button>`).join(``)}</div>
    ${T.map((t,n)=>`<label>${t}<textarea autocomplete="off" maxlength="180" rows="2" data-observe="${n}" placeholder="${n?`例如，下一次先說選擇，再說原因。`:`例如，能引用材料內的數字解釋取捨。`}">${S(e.values[e.role][n])}</textarea></label>`).join(``)}
    <button class="outline small" data-action="print-feedback">列印${E[e.role]}表</button></section>`}function F(e,t,n=[``,``]){let r=document.createElement(`article`);r.className=`lesson-print`,r.innerHTML=`<h1>面試見　${E[t]}表</h1>
    <p>${k(a[e.course])}</p>
    <h2>${A(e)}</h2>
    <p lang="${e.short.language}">${S(e.short.prompt)}</p>
    <p>請留意同學能否做到以下兩點</p><p>${x(e.short.topic).map(e=>S(e)).join(`　／　`)}</p>
    <p>毋須填寫姓名或分數。先記下聽到的具體例子，再給一個下次可試的做法。</p>
    ${T.map((e,t)=>`<h3>${t+1}　${e}</h3><div>${S(n[t].replace(/\s+/g,` `))}</div>`).join(``)}`,I(r)}function I(e){document.body.append(e),document.body.classList.add(`printing-lesson`);try{window.print()}finally{e.remove(),document.body.classList.remove(`printing-lesson`)}}export{F as a,y as c,_ as d,x as f,D as i,v as l,P as n,I as o,j as r,g as s,N as t,b as u};