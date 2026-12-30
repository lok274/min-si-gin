import{n as e}from"./interview-view-Br8x1CGL.js";import{a as t,c as n,i as r,l as i,n as a,o,r as s,s as c,t as l}from"./occupation-view-hcbo-YpE.js";import{t as u}from"./student-help-C9Z2IETB.js";import{a as d,c as f,i as p,o as m,r as h,s as g,t as _}from"./career-plan-DKd2CgWR.js";import{a as v}from"./classroom-DEMRO6bP.js";import{u as y,y as b}from"./interview-review-C1e1ITxn.js";var x={direction:[`想探索的方向（可留空）`,`例如 設計遊戲、照顧動物`],strengths:[`我的興趣和強項`,`例如 我喜歡畫畫，擅長用圖解釋事情。`],example:[`哪次經歷讓我有這個發現？`,`例如 我畫了運動會場地圖，同學很快便找到集合點。`],action:[`我會做甚麼？`,`例如 星期五前找一位設計師，問他怎樣處理修改意見。`],reflection:[`試過後，我有甚麼發現？`,`哪一步最投入？哪一點跟想像不同？`],next:[`我想繼續或改試甚麼？`,`寫下一件可以跟進的事。`]};function S(t){let n=document.createElement(`article`);n.className=`lesson-print career-sheet`;let r=(t,n)=>`<section><h2>${e(t)}</h2><p>${e(n.trim()||`　`)}</p></section>`,i=e=>r(x[e][0],t[e]);n.innerHTML=`<h1>面試見　中四生涯規劃</h1>
    ${i(`direction`)}${i(`strengths`)}${i(`example`)}
    ${r(`我重視的工作條件`,t.values.join(`、`))}
    ${i(`action`)}
    <p>回顧日期　${e(t.day||`＿＿＿＿＿＿`)}　　${t.done?`已完成行動`:`□ 已完成行動`}</p>
    ${i(`reflection`)}${i(`next`)}`,v(n)}function C(n,a){let{state:o,shared:s}=a,c=_(s),l=e=>n.querySelector(e),h=e=>l(`[data-career-field="${e}"]`);function g(t){let[n,r]=x[t],i=`data-career-field="${t}" maxlength="${d[t]}" autocomplete="off" placeholder="${e(r)}"`,a=e(o.plan[t]);return`<label class="plan-field">${n}
      ${t===`direction`?`<input type="text" ${i} value="${a}">`:`<textarea rows="2" ${i}>${a}</textarea>`}</label>`}function v(e){l(`[data-career-status]`).textContent=e}function C(){let e=i(o.plan.direction.trim()),n=e?[[`試做任務`,r(e.name)],[`訪問從業員`,`請老師協助訪問一位從業員，問「`+t(e.name)+`」記下最意外的答案。`]]:[[`試做活動`,`參加一次校內活動，記下最投入的一個步驟和用到的強項。`],[`訪問從業員`,`請一位認識的在職人士分享一天的工作，記下最有興趣和最難的部分。`]];n.push([`比較招聘廣告`,`找兩份同類職位的招聘廣告，比較日常職責、能力要求和上班時間。`]);let a=l(`[data-career-ideas]`);a.innerHTML=n.map(([e],t)=>`<button class="outline small" data-career-idea="${t}">${e}</button>`).join(``),a.onclick=e=>{let t=e.target.closest(`[data-career-idea]`);if(!t)return;let r=n[Number(t.dataset.careerIdea)][1],i=o.plan;if(i.action!==r){if(i.action.trim()&&!confirm(`以這個建議取代現有行動？其他內容會保留。`))return;h(`action`).value=i.action=r,i.done=!1,w(),v(``)}u(h(`action`))}}function w(){let e=l(`[data-career-done]`);e.disabled=!o.plan.action.trim(),e.disabled&&(o.plan.done=!1),e.checked=o.plan.done,l(`[data-career-countdown]`).textContent=o.plan.day&&b(o.plan.day)?y(o.plan.day):``}function T(){let t=o.plan;n.innerHTML=`<div class="career-plan">
      <section class="plan-card career-direction">
        ${g(`direction`)}
        <button class="outline small" data-career-lookup>到職業探索看看 →</button>
      </section>
      <section class="plan-card">
        <h3>認識自己</h3>
        ${g(`strengths`)}${g(`example`)}
        <fieldset class="career-values"><legend>工作時，我重視甚麼？<small>最多選三項</small></legend>
          ${f.map(e=>`<label><input type="checkbox" value="${e}" ${t.values.includes(e)?`checked`:``}>${e}</label>`).join(``)}
          <span role="status"></span>
        </fieldset>
      </section>
      <section class="plan-card career-action">
        <h3>下一步行動</h3>
        <div class="student-help" data-career-ideas aria-label="行動建議"></div>
        ${g(`action`)}
        <div class="plan-row">
          <label class="plan-field">回顧日期<input type="date" min="2000-01-01" max="2099-12-31" data-career-day value="${e(t.day)}"></label>
          <span data-career-countdown></span>
          <label class="career-done"><input type="checkbox" data-career-done>已完成行動</label>
        </div>
      </section>
      <section class="plan-card">
        <h3>回顧和調整</h3>
        ${g(`reflection`)}${g(`next`)}
      </section>
      <section class="plan-card career-files">
        <div class="student-help">
          ${s?``:`<button class="cta small" data-career-save>儲存到這部裝置</button><button class="outline small" data-career-load>讀取已存計劃</button>`}
          <button class="${s?`cta`:`outline`} small" data-career-print>列印或另存 PDF</button>
        </div>
        <p role="status" data-career-status></p>
        <small>${s?`重載或交機會清除這份計劃。`:`只儲存這份計劃，不包括搜尋和比較。重載會清除未儲存的內容。`}</small>
        <div class="plan-row"><button class="back small" data-career-reset>清空本頁計劃</button>
        ${s?``:`<button class="back small" data-career-delete>刪除已存計劃</button>`}</div>
      </section>
    </div>`,C(),w()}n.addEventListener(`focusin`,({target:e})=>{let t=e.closest(`.plan-field`);t&&requestAnimationFrame(()=>{document.activeElement===e&&t.scrollIntoView({block:`nearest`,behavior:`instant`})})}),n.oninput=({target:e})=>{let t=e.dataset.careerField;t&&(o.plan[t]=e.value,v(``),t===`direction`&&C(),t===`action`&&(o.plan.done=!1,w()))},n.onchange=({target:e})=>{let t=o.plan;if(e.matches(`.career-values input`)){let r=[...n.querySelectorAll(`.career-values input:checked`)].map(e=>e.value),i=l(`.career-values [role=status]`);if(r.length>3){e.checked=!1,i.textContent=`已選三項。先取消一項，再選另一項。`;return}t.values=r,i.textContent=``}e.matches(`[data-career-day]`)&&(t.day=e.value),e.matches(`[data-career-done]`)&&(t.done=e.checked),w(),v(``)},n.onclick=e=>{let t=e.target.closest(`button`);if(!t)return;let n=t.dataset,r=o.plan;if(n.careerLookup!==void 0)return o.lookup=r.direction.trim(),a.open(`role`);if(n.careerReset!==void 0)return confirm(`清空本頁的中四計劃？職業比較和已儲存的副本會保留。`)?(o.plan=m(),T(),u(h(`direction`))):void 0;if(n.careerPrint===void 0&&n.careerSave===void 0||l(`[data-career-day]`).reportValidity()){if(n.careerPrint!==void 0)return S(r);if(!s)try{if(n.careerSave!==void 0){if(!p(r))return v(`先寫下一個想法或選一項工作條件。`);c.save(r,e=>confirm(e))&&v(`已儲存中四計劃。下次可在這裏按「讀取已存計劃」。`)}if(n.careerLoad!==void 0){let e=c.load();if(p(r)&&!confirm(`以已儲存的計劃取代本頁內容？`))return;o.plan=e,T(),u(h(`direction`)),v(`已讀取中四計劃。`)}n.careerDelete!==void 0&&c.remove(e=>confirm(e))&&v(`已刪除本機副本。本頁內容仍然保留。`)}catch(e){v(e.message)}}},T()}var w=[`幫助別人`,`畫畫`,`整遊戲`,`做實驗`,`做運動`,`煮嘢食`,`做生意`],T=`<h3>你喜歡做甚麼？</h3>
  <div class="career-topics">${[...w,`我仲未知道`].map((e,t)=>`<button class="outline small" data-career-topic="${t<w.length?e:``}">${e}</button>`).join(``)}</div>`,E=[`遊戲設計師`,`註冊護士（普通科）`,`廚師`],D=t=>`<span class="plan-tag">${e(t.field.name)}</span>
  <strong>${e(t.role.title)}</strong><span>${e(t.role.task)}</span>`,O=t=>`<button class="outline small" data-occ-goal="${e(t)}">加入生涯規劃</button>`;function k(t,i){let{role:a,field:o,english:c}=t,u=e(a.title),d=n(a.title);return`<article data-occ-detail="${u}" class="plan-list">
    <section class="plan-card career-role">
      <span class="plan-tag">${e(o.name)}</span>
      ${a.gated?`<span class="plan-tag">另需核對資格</span>`:``}
      <h3 tabindex="-1">${u} <small lang="en">${e(c)}</small></h3>
      <p><b>日常工作例子</b>　${e(a.task)}</p>
      <div class="student-help" data-next-steps="occupation">
        <button class="cta small" data-occ-steps data-occ-task>試做工作任務</button>
        <button class="outline small" data-career-add="${u}">加入比較</button>
        ${O(a.title)}
      </div>
      <details><summary>工作環境、特質和工時</summary>
        <p><b>工作環境</b>　${e(o.setting)}</p>
        <p><b>常用特質</b>　${e(o.traits)}</p>
        ${s(a.title,o.name)}
      </details>
      <details><summary data-occ-entry>入職資格與發展</summary>
        <p data-occ-qualification><b>入職前核對</b>　${e(o.entry)}</p>
        <p><b>發展方向</b>　${e(o.progress)}</p>
        <p><b>想一想</b>　${e(o.question)}</p>
      </details>
      <details><summary>${d?`薪酬參考及來源`:`怎樣查薪酬？`}</summary>${l(d,a.title)}</details>
    </section>
    <section class="plan-card career-trial" data-occ-route data-occ-activity tabindex="-1">
      <h4>試做任務 · ${u}</h4><p>${e(r(o.name))}</p>
      <button class="outline small" data-career-task="${u}">把任務放入計劃</button>
      <details><summary>工作上會遇到甚麼難題？</summary>${e(o.challenge)}</details>
    </section>
    ${i.length?`<section><h4>同一範疇的其他工作</h4><div class="student-help">
      ${i.map(t=>`<button class="outline small" data-career-view="${e(t)}">${e(t)}</button>`).join(``)}
    </div></section>`:``}
  </article>`}function A(t,n,i){let[a,o]=t.map(n),s=t=>`<button class="back small" data-career-remove="${e(t)}">移除${e(t)}</button>`;if(!o)return`<div class="plan-note"><b>已選一個職業，再揀一個比較。</b>
    <div class="student-help">${s(a.role.title)}<button class="outline small" data-career-find>再找一個</button></div></div>`;let c=(t,n)=>`<div class="career-line"><h4>${t}</h4>
    ${[a,o].map(t=>`<div><b>${e(t.role.title)}</b>${e(n(t))}</div>`).join(``)}</div>`,l=a.field===o.field,u=(t,n)=>l?`<div class="career-common"><h4>${t}</h4>${e(n(a))}</div>`:c(t,n);return`<details class="plan-card career-compare" ${i?`open`:``}>
    <summary>比較職業 · ${e(t.join(`、`))}</summary>
    ${c(`日常工作`,e=>e.role.task)}
    ${l?`<p class="plan-note">以下是「${e(a.field.name)}」範疇的共同參考，實際要求按職位而異。</p>`:``}
    ${u(`工作環境`,e=>e.field.setting)}
    ${u(`常用特質`,e=>e.field.traits)}
    ${u(`入職前核對`,e=>e.field.entry)}
    ${u(`可以試甚麼？`,e=>r(e.field.name))}
    <p>哪種工作更合你的興趣和生活習慣？</p>
    <div class="career-line">${t.map(t=>`<div><button class="outline small" data-career-view="${e(t)}">查看${e(t)}</button>
      ${s(t)}</div>`).join(``)}</div>
    <button class="back small" data-career-clear>清空比較</button>
  </details>`}function j(t,s){let{state:l}=s,d=l.pair??=[],f=o(s.rows),p=[...f.roles.keys()],m=e=>c(f.roles.get(e)[0],e),h=e=>t.querySelector(e),_=()=>h(`#occupation-with-pay`).checked;function v(e=!1){let t=h(`[data-career-pair]`);t.hidden=!d.length,t.innerHTML=d.length?A(d,m,e):``;let n=h(`[data-career-add]`);if(n){let e=d.includes(n.dataset.careerAdd);n.textContent=e?`移出比較`:d.length===2?`換入比較`:`加入比較`,n.setAttribute(`aria-pressed`,String(e))}h(`[data-career-swap]`)?.remove()}let y={directory:f,topics:T,draw(e,r){let a=h(`#occupation-query`).value.trim();for(let e of t.querySelectorAll(`[data-career-topic]`))e.dataset.careerTopic&&e.setAttribute(`aria-pressed`,String(e.dataset.careerTopic===a));if(r){let t=m(r),a=_();e.innerHTML=k(t,p.filter(e=>e!==r&&i(e)===t.field&&(!a||n(e))).slice(0,4))}else e.innerHTML=a||_()?``:function(e){return`<section data-career-examples><h3 tabindex="-1">先看一個工作例子</h3>
    <div class="career-examples">${E.map(t=>`<button data-career-view="${t}">${D(e(t))}
      <span class="career-go">看看工作內容 →</span></button>`).join(``)}</div></section>`}(m);v()}};if(a(t,s,y),l.lookup){let e=l.lookup;delete l.lookup,y.browse(e,f.roles.has(e))}function b(){v(!0);let e=h(`[data-career-pair] summary`)||h(`[data-career-find]`)||h(`#occupation-query`);u(e)}t.onclick=t=>{let a=t.target.closest(`button`);if(!a)return;let o=a.dataset;if(o.careerTopic!==void 0)return y.browse(o.careerTopic,!1,!!o.careerTopic&&_());if(o.careerView)return y.browse(o.careerView,!0,_()&&!!n(o.careerView));if(o.occTask!==void 0)return u(h(`[data-occ-activity]`));if(o.careerFind!==void 0)return h(`#occupation-query`).select(),u(h(`#occupation-query`));let c=o.occGoal||o.careerTask;if(c){let e=o.careerTask?r(i(c).name):``;g(l.plan,c,e,e=>confirm(e))&&s.open(`portfolio`);return}if(o.careerClear!==void 0)return d.length=0,b();if(o.careerReplace!==void 0)return d[Number(o.careerReplace)]=h(`[data-career-add]`).dataset.careerAdd,b();if(o.careerCancel!==void 0)return h(`[data-career-swap]`).remove(),u(h(`[data-career-add]`));let f=o.careerRemove||o.careerAdd;if(f){if(d.includes(f))d.splice(d.indexOf(f),1);else if(d.length<2)d.push(f);else return h(`[data-career-swap]`)?.remove(),a.parentElement.insertAdjacentHTML(`afterend`,`<div class="student-help" data-career-swap><b>想換走哪一個？</b>
        ${d.map((t,n)=>`<button class="outline small" data-career-replace="${n}">${e(t)}</button>`).join(``)}
        <button class="back small" data-career-cancel>取消</button></div>`),u(h(`[data-career-replace]`));b()}}}function M(e,t){t.state.plan??=m(),e.innerHTML=`<div class="career-tabs" role="group" aria-label="中四活動">
    ${Object.entries(h).map(([e,n])=>`<button data-career-tab="${e}" ${e===t.tab?`aria-current="page"`:``}>${n}</button>`).join(``)}
  </div>
  <div class="career-panel"></div>
  ${t.shared?`<div class="plan-row"><button class="outline small" data-career-end>清除並交機</button></div>`:``}`;for(let n of e.querySelectorAll(`[data-career-tab]`))n.onclick=()=>{n.dataset.careerTab===t.tab?e.closest(`dialog`).scrollTop=0:t.open(n.dataset.careerTab)};let n=e.querySelector(`[data-career-end]`);n&&(n.onclick=t.handover);let r=e.querySelector(`.career-panel`);t.tab===`role`?j(r,t):C(r,t)}export{M as renderCareer};