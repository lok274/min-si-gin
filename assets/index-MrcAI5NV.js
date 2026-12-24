(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`modulepreload`,t=function(e,t){return new URL(e,t).href},n={},r={},i=function(e){return e.pathname.endsWith(`.css`)},a=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},o=function(o,s,c){let l=Promise.resolve();if(s&&s.length>0){let o,u=document.querySelector(`meta[property=csp-nonce]`),d=u?.nonce||u?.getAttribute(`nonce`);l=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(s.map(s=>{var l;s=t(s,c);let u=(l=s,import.meta.resolve?new URL(import.meta.resolve(l)):new URL(l,import.meta.url)),f=i(u);return a(n,u.href,()=>{if(o===void 0){o={all:new Set,styles:new Set};let e=document.getElementsByTagName(`link`);for(let t=e.length-1;t>=0;t--){let n=e[t];o.all.add(n.href),n.rel===`stylesheet`&&o.styles.add(n.href)}}let t=f?o.styles:o.all,n=f?r[u.href]:void 0;if(!n&&t.has(u.href))return;let i=document.createElement(`link`);if(i.rel=f?`stylesheet`:e,f||(i.as=`script`),i.crossOrigin=``,i.href=u.href,d&&i.setAttribute(`nonce`,d),n&&delete r[u.href],n?.isConnected?n.replaceWith(i):document.head.appendChild(i),f)return new Promise((e,t)=>{let n=a=>{i.removeEventListener(`load`,n),i.removeEventListener(`error`,n),a.type===`error`?(r[u.href]=i,t(Error(`Unable to preload CSS for ${u}`))):e(a)};i.addEventListener(`load`,n),i.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function u(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return l.then(e=>{for(let t of e||[])t.status===`rejected`&&u(t.reason);return o().catch(u)})},s=[{topic:`自我介紹`,prompt:`可唔可以用一分鐘介紹下自己？`,hint:`由你而家做緊嘅嘢講起，揀一項同職位有關嘅經驗，再講你想帶嚟咩貢獻。`},{topic:`經驗分享`,prompt:`講一次你遇到困難，又點樣處理。`,hint:`簡單交代當時嘅情況，重點講你做咗咩同最後有咩結果。`},{topic:`職位動機`,prompt:`你點解想申請呢份工？`,hint:`講一個令你對職位有興趣嘅具體原因，再連返你嘅經驗或者目標。`}],c=document.querySelector(`#app`),l=`./room.webp`,u=()=>{};function d(e){c.innerHTML=`
    <header class="site-header">
      <div class="container header-row">
        <a class="brand" href="#" aria-label="面試見首頁">
          <span class="brand-mark" aria-hidden="true"><i></i></span>
          面試見
        </a>
      </div>
    </header>
    <main class="container" id="main">${e}</main>
  `}function f(){c.querySelector(`h1`).focus()}function p(){d(`
    <section class="hero">
      <div class="hero-copy">
        <p class="kicker"><span></span>廣東話面試練習</p>
        <h1 tabindex="-1">下一場面試，<br><em>由練習開始。</em></h1>
        <p class="intro">用三條常見問題練習點樣組織答案。<br class="desktop-break">想先適應面試氣氛，可以由 3D 等候室入場。</p>
        <div class="hero-actions">
          <a class="button primary" href="#practice">開始三題速練 <span aria-hidden="true">→</span></a>
          <a class="button secondary" href="#waiting-room"><i class="door-icon" aria-hidden="true"></i> 3D 等候室</a>
        </div>
      </div>
      <figure class="hero-figure">
        <img src="${l}" width="1200" height="880" alt="有梳化、盆栽同面試室門嘅 3D 等候室">
        <figcaption><span aria-hidden="true"></span>3D 等候室預覽</figcaption>
      </figure>
    </section>
    <section class="topics" aria-labelledby="topics-heading">
      <h2 id="topics-heading">三條示範題</h2>
      <ol>
        ${s.map(({topic:e},t)=>`
          <li><span class="topic-index" aria-hidden="true">${t+1}</span>${e}</li>
        `).join(``)}
      </ol>
    </section>
  `)}function m(){d(`
    <a class="back-link" href="#"><span aria-hidden="true">←</span> 返回首頁</a>
    <section class="room-layout">
      <div class="room-copy">
        <h1 tabindex="-1">3D 等候室</h1>
        <p class="intro">等面試室門口嘅提示燈亮起，就可以撳「入內」。</p>
        <p class="room-status" data-state="waiting" role="status"><i aria-hidden="true"></i><span>準備緊等候室…</span></p>
        <div class="room-actions">
          <button class="button primary" type="button" id="enter" disabled>入內 <span aria-hidden="true">→</span></button>
          <a href="#practice" class="text-link">跳過等候室</a>
        </div>
      </div>
      <div class="room-stage" id="room-stage">
        <img src="${l}" width="1200" height="880" alt="" aria-hidden="true">
        <div class="room-canvas" aria-hidden="true"></div>
      </div>
    </section>
  `);let e=c.querySelector(`.room-canvas`),t=c.querySelector(`.room-status`),n=c.querySelector(`#enter`),r=new AbortController,{signal:i}=r,a,s;function f(e,n){t.dataset.state=e,t.querySelector(`span`).textContent=n}function p(){a?.dispose(),a=void 0,e.hidden=!0,clearTimeout(s),f(`ready`,`未能顯示 3D，可以直接入內`),n.disabled=!1}n.addEventListener(`click`,async()=>{n.disabled=!0,f(`opening`,`門打開緊…`);let e=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;await a?.openDoor(e),i.aborted||window.location.replace(`#practice`)},{signal:i}),u=()=>{r.abort(),clearTimeout(s),a?.dispose()},async function(){try{let{mountWaitingRoom:t}=await o(async()=>{let{mountWaitingRoom:e}=await import(`./waiting-room-D8F5mZXy.js`);return{mountWaitingRoom:e}},[],import.meta.url);if(i.aborted)return;a=t(e,p),f(`waiting`,`等候提示燈亮起`),s=window.setTimeout(()=>{a.setReady(),f(`ready`,`提示燈已亮，可以入內`),n.disabled=!1},2200)}catch{i.aborted||p()}}()}function h(){let e=s.map(()=>``),t=0;function n(r=!0){let{topic:i,prompt:a,hint:o}=s[t],l=t===s.length-1;d(`
      <a class="back-link" href="#"><span aria-hidden="true">←</span> 返回首頁</a>
      <section class="practice" aria-label="三題速練">
        <div class="practice-heading">
          <p class="kicker"><span></span>三題速練 · 示範題</p>
          <p>第 ${t+1} / ${s.length} 題</p>
        </div>
        <div class="progress" aria-hidden="true">
          ${s.map((e,n)=>`<span class="${n<=t?`active`:``}"></span>`).join(``)}
        </div>
        <form class="question-card">
          <p class="question-topic">${i}</p>
          <h1 tabindex="-1">${a}</h1>
          <p class="hint">${o}</p>
          <label for="answer">答案筆記 <span>（選填）</span></label>
          <textarea id="answer" rows="5" placeholder="可以先講一次，再寫低幾個重點。"></textarea>
          <div class="practice-actions">
            ${t>0?`<button class="button secondary" id="previous" type="button">上一題</button>`:``}
            <button class="button primary" type="submit">${l?`完成速練`:`下一題`} <span aria-hidden="true">→</span></button>
          </div>
        </form>
      </section>
    `);let u=c.querySelector(`#answer`);u.value=e[t],u.addEventListener(`input`,()=>{e[t]=u.value}),c.querySelector(`form`).addEventListener(`submit`,e=>{e.preventDefault(),l?(d(`
      <section class="practice complete">
        <div class="question-card">
          <p class="kicker"><span></span>三題速練</p>
          <h1 tabindex="-1">完成速練</h1>
          <p class="hint">三條示範題都練完喇。</p>
          <div class="practice-actions">
            <button type="button" class="button secondary" id="review">重溫題目</button>
            <a class="button primary" href="#">返回首頁 <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>
    `),c.querySelector(`#review`).addEventListener(`click`,()=>{t=0,n()}),f()):(t+=1,n())}),c.querySelector(`#previous`)?.addEventListener(`click`,()=>{--t,n()}),r&&f()}n(!1)}function g(e=!0){switch(u(),u=()=>{},location.hash){case`#waiting-room`:m();break;case`#practice`:h();break;default:p()}window.scrollTo(0,0),e&&f()}window.addEventListener(`hashchange`,()=>g()),g(!1);