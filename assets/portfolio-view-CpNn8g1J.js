import{a as e}from"./classroom-DXCkCoQR.js";import{n as t}from"./interview-view-BWBoOuxh.js";import{B as n,F as r,H as i}from"./course-library-KcwWfqBx.js";import"./subject-guide-BroSd99G.js";import{n as a,r as o,t as s}from"./study-preferences-HpyxLc4J.js";import{a as c,c as l,o as u,r as d,s as f}from"./dse-D-Li72mA.js";import{d as p,i as m,l as h,p as g,s as _,t as v}from"./junior-plan-DocUvvO5.js";import{r as y,s as b,u as x}from"./progress-data-DDhU88By.js";import{n as S,r as C,t as w}from"./portfolio-base-B6Wjk0QG.js";import{t as T}from"./junior-reference-BaHdjIAO.js";import{c as E,l as D,r as O,s as k}from"./catalogue-search-ByosKafA.js";function A(){throw Error(`檔案版本或內容不符。請使用完整的「生涯檔案」備份。`)}function j(e,t){(!e||typeof e!=`object`||Array.isArray(e)||Object.keys(e).length!==t.length||t.some(t=>!Object.hasOwn(e,t)))&&A()}function M(e,t){return(typeof e!=`string`||e.length>t||/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/u.test(e))&&A(),e}function N(e,t,n=t.length){return(!Array.isArray(e)||e.length>n||new Set(e).size!==e.length||!e.every(e=>t.includes(e)))&&A(),e.slice()}function P(e){return e===null?null:(j(e,[`areas`,`skills`,`styles`,`year`,`level`,`job`]),[``,`2027/28`,`2026/27`,`unknown`].includes(e.year)&&[``,`學士`,`副學士`,`高級文憑`].includes(e.level)||A(),{areas:N(e.areas,Object.keys(s)),skills:N(e.skills,o.map((e,t)=>t)),styles:N(e.styles,a.map((e,t)=>t)),year:e.year,level:e.level,job:M(e.job,70)})}function F(e){if(j(e,Object.keys(w())),[`zh`,`en`,`math`,`extGrade`].every(t=>e[t]===``||d.includes(e[t]))&&[``,`pass`,`fail`].includes(e.csd)&&[``,`M1`,`M2`].includes(e.ext)&&typeof e.complete==`boolean`&&Array.isArray(e.electives)&&e.electives.length===3&&e.electives.every(e=>Array.isArray(e)&&e.length===2&&e.every(e=>typeof e==`string`)&&(e[0]===``||Object.hasOwn(l,e[0]))&&(e[1]===``||d.includes(e[1])))||A(),e.ext||e.extGrade||e.electives.some(([e,t])=>e||t)){let t=f(e).errors;if(t.length)throw Error(`請檢查目標及預計成績。`+t.join(` `))}return{...e,electives:e.electives.map(e=>e.slice())}}var I=[`format`,`version`,`day`,`profile`,`match`,`junior`,`progress`,`grades`];function L(e,t){j(e,I),e.format===`min-si-gin.portfolio`&&e.version===1&&n(e.day)||A();let{profile:i,grades:a}=e;j(i,[`interests`,`job`,`experiences`,`next`,`targets`]);let o=new Set(t.map(r));if((!Array.isArray(i.targets)||i.targets.length>12||new Set(i.targets).size!==i.targets.length)&&A(),!i.targets.every(e=>o.has(e)))throw Error(`暫時無法對應一個或以上的目標課程，請核對學年與名錄版本。`);let s={interests:M(i.interests,500),job:M(i.job,100),experiences:M(i.experiences,1800),next:M(i.next,500),targets:i.targets.slice()};a!==null&&j(a,[`goals`,`forecast`]),e.junior===void 0&&A();let c=e.junior===null?null:m(_(e.junior));if(c?.target&&!t.some(e=>e.code===c.target&&T(e)))throw Error(`找不到此備份所選的聯招例子，請核對學年與名錄版本。`);return{format:e.format,version:1,day:e.day,profile:s,match:P(e.match),junior:c,progress:x(e.progress),grades:a===null?null:{goals:F(a.goals),forecast:a.forecast===null?null:F(a.forecast)}}}function R(e,t,n=!1,r=i()){let{job:a,interests:o,experiences:s,next:c,targets:l,goals:u}=e.profile??S(),d=e.match,f=d?{job:d.job,areas:d.areas,skills:d.skills,styles:d.styles,level:d.level,year:d.year}:null,p=n?{goals:u,forecast:e.dse?.input?{...w(),...e.dse.input}:null}:null;return L({format:`min-si-gin.portfolio`,version:1,day:r,profile:{job:a,interests:o,experiences:s,next:c,targets:l},match:f,grades:p,junior:m(e.junior),progress:e.progress??y()},t)}function z(e,t){(typeof e!=`string`||e.length>24e4||new TextEncoder().encode(e).length>24e4)&&A();let n;try{n=JSON.parse(e)}catch{A()}return L(n,t)}function B(e,t){let{profile:n,match:r,grades:i,junior:a,progress:o}=t,s={profile:{...n,goals:i?.goals??e.profile?.goals??w()},junior:a?_(a):void 0,progress:o,match:r?{...r,limit:6,show:!!(r.job||r.areas.length||r.skills.length||r.styles.length)}:void 0};i?.forecast&&(s.dse={input:i.forecast,checked:!1,query:``,level:``,status:`all`,limit:8}),delete e.folioSearch,Object.assign(e,s)}function V(e,t=()=>window.localStorage){let n,r=!1;function i(){if(e)throw Error(`共用模式不會讀寫私人檔案。`);try{return t().getItem(C)}catch{throw Error(`無法讀取本機。請使用檔案備份。`)}}return{load:function(){return n=i(),r=!0,n},write:function(e){let a=i();if(!r||a!==n)throw Error(`另一分頁已更改本機副本，請先下載備份，再重新開啟生涯檔案。`);try{e===null?t().removeItem(C):t().setItem(C,e)}catch{throw Error(`裝置未能儲存或刪除檔案。請檢查瀏覽器設定，或下載備份。`)}n=e}}}var H=e=>[e.code,e.title,e.institution,e.year||`學年待核實`].filter(Boolean).join(` · `);function U(e){return e?[...e.areas.map(e=>s[e][0]),...e.skills.map(e=>o[e]),...e.styles.map(e=>a[e]),e.job].filter(Boolean).join(`、`):``}function W(e){return[...e.ids,...e.ext?[e.ext]:[]].map(t=>(g[t]||t)+`（`+v[e.blocks[t]||``]+`）`).join(`、`)||`未選科`}function G(e){return(e?.plans??[]).map((n,r)=>`<p><strong>${h[r]}</strong>　${t(W(n))}</p>`+p(n,e.school).map(e=>`<p class="folio-warning">${t(e)}</p>`).join(``)).join(``)||`<p>還未試排選科組合。</p>`}var K=e=>c(e).map(([e,t])=>u[e]+` `+t).join(`、`)||`未填寫`,q=(e,t)=>`<option value="">未填</option>`+e.map(([e,n])=>`<option value="${e}" ${t===e?`selected`:``}>${n}</option>`).join(``),J=d.map(e=>[e,e]);function Y(e,n){let r=(e,t,n,r)=>`<label class="plan-field">${t}
    <select data-goal="${e}" autocomplete="off">${q(n,r)}</select></label>`;return`<p>預計成績來自「DSE 配對」。在下方填上自己希望達到的等級。</p>
    <p class="plan-note" data-estimate>預計　${t(K(n))}</p>
    <div class="folio-grades">
    ${[`zh`,`en`,`math`,`csd`].map(t=>r(t,u[t]+`目標`,t===`csd`?[[`pass`,`達標`],[`fail`,`未達標`]]:J,e[t])).join(``)}
    ${e.electives.map(([e,t],n)=>r(`id`+n,`選修 `+(n+1),Object.entries(l),e)+r(`value`+n,`目標等級 `+(n+1),J,t)).join(``)}
    ${r(`ext`,`數學延伸`,[[`M1`,`M1`],[`M2`,`M2`]],e.ext)}
    ${r(`extGrade`,`延伸目標`,J,e.extGrade)}</div>
    <p data-goal-gap aria-live="polite"></p>
    <button class="outline small" type="button" data-folio-dse>填寫預計成績及配對</button>`}function X(e,t){let n=new Map(c(t)),r=[];for(let[t,i]of c(e))n.has(t)&&r.push(`${u[t]}　預計 ${n.get(t)} → 目標 ${i}`);return r.join(`
`)||`填寫同一科的目標及預計成績，就可並排對照。`}function Z(n,r){let{profile:i,match:a,junior:o,progress:s,grades:c,day:l}=n,u=document.createElement(`article`);u.className=`lesson-print folio-print`;let d=e=>t(e||`尚未填寫`);u.innerHTML=`<h1>面試見　我的生涯規劃</h1><p>${l}　·　個人討論用</p>
    <h2>興趣與強項</h2><p>${d(U(a))}</p><p>${d(i.interests)}</p>
    <h2>高中選科</h2>${G(o)}
    <h2>職業目標</h2><p>${d(i.job)}</p>
    <h2>目標課程</h2>${i.targets.map(e=>`<p>${d(H(r.get(e)))}</p>`).join(``)||`<p>尚未選擇</p>`}
    ${c?`<h2>DSE 學習目標</h2><p>目標　${d(K(c.goals))}</p>
      <p>預計　${d(K(c.forecast))}</p>`:``}
    <h2>課外活動與經歷</h2><p>${d(i.experiences)}</p>
    <h2>面試練習與自評</h2><p>${d(b(s))}</p>
    <h2>下一步</h2><p>${d(i.next)}</p>
    <p>升學條件與校內選科安排須按適用學年再核實。自評只供反思。</p>`,e(u)}function Q(e){let t=URL.createObjectURL(new Blob([e],{type:`application/json`})),n=document.createElement(`a`);n.download=`min-si-gin-portfolio.json`,n.href=t,n.click(),setTimeout(()=>URL.revokeObjectURL(t),3e4)}function $(e,n){let{state:i,store:a,rows:o}=n,s=new Map(o.map(e=>[r(e),e])),c=i.profile??=S(),l=V(a.shared),u=t=>e.querySelector(t),d=null,f=``,p=0,m=i.folioSearch??={query:``,selected:``};if(!a.shared)try{d=l.load()}catch(e){f=e.message}let h=(e,n,r,i)=>`<label class="plan-field">${n}
    <textarea data-folio-field="${e}" maxlength="${r}" rows="3" autocomplete="off"
      placeholder="${t(i)}">${t(c[e])}</textarea></label>`,g=i.match?.job;e.innerHTML=`<div class="folio">
    <div class="plan-overview"><div><small>個人規劃 · 本分頁</small><h3>我的生涯檔案</h3></div>
      <span data-folio-count></span></div>
    <p class="plan-note">${a.shared?`共用模式不讀寫本機副本，離開前請清除資料並交機。`:`現時只在這個分頁編輯。要下次繼續，可手動儲存或下載備份，重開時再載入。`} 請勿輸入姓名、聯絡資料或證件號碼。</p>
    ${a.shared?``:`<div class="plan-row" data-copy-controls>
      <button class="outline small" type="button" data-folio-load ${d===null?`disabled`:``}>載入本機副本</button>
      <button class="back small" type="button" data-folio-import>匯入備份</button>
      <input type="file" hidden accept="application/json,.json" data-folio-file>
      <small data-copy-status>${t(f||(d===null?`尚未儲存本機副本`:`本機已有副本，未自動載入`))}</small></div>`}
    <div class="plan-grid">
      <section class="plan-card"><h3>興趣與強項</h3>
        <p>${t(U(i.match)||`可從課程探索選擇興趣和強項。`)}</p>
        <button class="path-text" type="button" data-folio-explore>前往課程探索 →</button>
        ${h(`interests`,`我擅長或喜歡做的事`,500,`例如組織班會活動、分析數據`)}
      </section>
      <section class="plan-card"><h3>職業目標</h3>
        <label class="plan-field">我想了解的職業<input type="text" data-folio-field="job" autocomplete="off"
          maxlength="100" placeholder="例如物理治療師" value="${t(c.job)}"></label>
        ${g?`<button class="path-text" type="button" data-folio-use>帶入「${t(g)}」</button>`:``}
        <div class="plan-row">
          <button class="path-text" type="button" data-folio-role>${c.job.trim()?`查看工作內容與出路`:`瀏覽全部職業`} →</button>
        </div>
        <h4>我的選科組合</h4>${G(i.junior)}
        <button class="path-text" type="button" data-folio-junior>編輯選科 →</button>
      </section>
    </div>
    <section class="plan-card">
      <h3>目標課程</h3>
      <p>最多 12 項。由「我的清單」加入時只複製課程，申請進度及日期仍留在原有清單。</p>
      <div data-folio-targets></div>
      <div class="plan-grid">
        <label class="plan-field">輸入課程編號、院校或名稱<input type="search" data-folio-query maxlength="80" autocomplete="off" placeholder="例如 JS3648"></label>
        <label class="plan-field"><span data-folio-options></span><select data-folio-course></select></label>
      </div>
      <div class="plan-row"><button class="outline small" data-folio-add>加入目標</button>
        <button class="outline small" data-folio-shortlist ${a.records.size?``:`disabled`}>從清單加入</button></div>
      <small data-target-message role="status"></small>
    </section>
    <details class="plan-card" ${n.grade===5?`open`:``}><summary>DSE 目標及預計成績</summary>${Y(c.goals,i.dse?.input)}</details>
    <div class="plan-grid">
      <section class="plan-card"><h3>活動與經歷</h3>
        ${h(`experiences`,`記下一件值得分享的事`,1800,[`我遇到的問題、做了甚麼、結果和反思……`,`哪次活動最好玩？你最喜歡哪一步？`,`比較兩次活動，哪種做法你最想再試？`,`哪項活動影響了你的首選和後備？`,`你在科目專題中負責哪一步？用到甚麼技巧？`,`哪件事能說明你已具備目標課程需要的能力？`,`用具體行動、結果和反思解釋報讀動機。`][n.grade??0])}</section>
      <section class="plan-card"><h3>練習與下一步</h3>
        <p class="folio-lines">${t(b(i.progress))}</p>
        <button class="path-text" data-folio-progress>查看面試訓練 →</button>
        ${h(`next`,`下一步及完成時間`,500,`例如星期五前問老師選科安排`)}</section>
    </div>
    <section class="plan-card">
      <h3>保留我的計劃</h3>
      <label class="folio-tick"><input type="checkbox" data-folio-include>今次儲存、下載或列印時一併加入 DSE 目標及預計成績</label>
      <p class="hint">檔案包括以上內容、選科表、課程探索偏好及自選練習紀錄，不含回答、錄音或同伴筆記。${a.shared?`列印後請帶走紙本。`:`本機副本及 JSON 備份沒有加密，使用此瀏覽器的人可載入本機副本。儲存後如有修改，請再次手動儲存。`}</p>
      <div class="plan-row">
        ${a.shared?``:`<button class="cta small" data-folio-save>儲存本機副本</button>
        <button class="outline small" data-folio-export>下載備份</button>`}
        <button class="outline small" data-folio-print>列印或另存 PDF</button></div>
      <div class="plan-row">${a.shared?`<button class="outline small" data-folio-hand>清除資料並交機</button>`:`<button class="back small" data-folio-clear>清除分頁內的規劃</button><button class="back small plan-remove" data-folio-delete>刪除本機副本</button>`}</div>
      <p role="status" tabindex="-1" class="plan-feedback" data-folio-message></p>
    </section></div>`;let _=e=>{let t=u(`[data-folio-message]`);t.textContent=e,t.focus({preventScroll:!0}),t.scrollIntoView({block:`nearest`})},v=e=>{u(`[data-copy-status]`).textContent=e,u(`[data-folio-load]`).disabled=d===null};function y(e=``){u(`[data-folio-targets]`).innerHTML=c.targets.map(e=>{let n=s.get(e);return`<div class="folio-target"><button type="button" class="path-text" data-view-goal="${n.index}">${t(H(n))}</button>
        <button type="button" class="back small plan-remove" data-drop-goal="${n.index}" aria-label="移除目標 ${t(n.code||n.title)}">移除</button></div>`}).join(``),u(`[data-folio-count]`).textContent=`目標 ${c.targets.length} / 12　·　練習 ${i.progress?.history.length??0} 次`,u(`[data-target-message]`).textContent=e}function x(){u(`[data-folio-role]`).textContent=c.job.trim()?`查看工作內容與出路 →`:`瀏覽全部職業 →`}u(`[data-folio-query]`).value=m.query;function C(){m.query=u(`[data-folio-query]`).value;let e=E(m.query),n=o.filter(t=>k(t,e));u(`[data-folio-options]`).textContent=`選擇目標課程 · ${n.length} 項 ${D(e)||O(e)}`.trim(),u(`[data-folio-course]`).innerHTML=n.map(e=>`<option value="${e.index}">${t(H(e))}</option>`).join(``)||`<option>沒有結果</option>`,n.some(e=>String(e.index)===m.selected)&&(u(`[data-folio-course]`).value=m.selected),m.selected=u(`[data-folio-course]`).value,u(`[data-folio-add]`).disabled=u(`[data-folio-course]`).disabled=!n.length}if(n.grade===5){let e=u(`[data-goal-gap]`).closest(`details`);u(`[data-folio-field=interests]`).closest(`.plan-grid`).before(e)}let w=()=>{u(`[data-goal-gap]`).textContent=X(c.goals,i.dse?.input)};y(),C(),w();let T=()=>!!u(`[data-folio-include]`).checked,A=()=>R(i,o,T()),j=()=>{let e=JSON.stringify(A(),null,2);return z(e,o),e};function M(t){let r=z(t,o),a=r.grades?.forecast?`包括目標和預計成績。`:r.grades?`包含目標成績，保留分頁的預計成績。`:`不含成績，保留分頁的成績。`;confirm(`載入 ${r.day} 的檔案？有 ${r.profile.targets.length} 個目標及 ${r.progress.history.length} 次練習。將取代分頁內的生涯規劃、興趣、選科和訓練，保留申請清單。${a}`)&&(B(i,r),n.forgetTrail(!0),$(e,n),u(`[data-copy-status]`).textContent=`已載入 `+r.day+` 的資料，`+a+`本機副本未更改。`)}e.oninput=({target:e})=>{let t=e.dataset.folioField;[`interests`,`experiences`,`next`,`job`].includes(t)&&(c[t]=e.value),t===`job`&&x(),e.hasAttribute(`data-folio-query`)&&C()},e.onchange=async({target:e})=>{e.hasAttribute(`data-folio-course`)&&(m.selected=e.value);let t=e.dataset.goal;if(t){/^(id|value)[0-2]$/.test(t)?c.goals.electives[Number(t.at(-1))][+!t.startsWith(`id`)]=e.value:[`zh`,`en`,`math`,`csd`,`ext`,`extGrade`].includes(t)&&(c.goals[t]=e.value),w();return}if(!e.hasAttribute(`data-folio-file`)||a.shared)return;let n=++p,r=e.files[0];if(e.value=``,r)try{if(r.size>24e4)throw Error(`備份檔案過大。`);let t=await r.text();n===p&&e.isConnected&&M(t)}catch(t){n===p&&e.isConnected&&_(`未有匯入。`+t.message)}},e.onclick=t=>{let f=t.target.closest(`button`);if(!f)return;let p=f.dataset,m=e=>Object.hasOwn(p,`folio`+e);if(m(`Explore`))return n.openMatch(``);if(m(`Junior`))return n.openJunior(i.junior?.target);if(m(`Role`))return n.openRole(null,c.job.trim());if(m(`Dse`))return n.openDse(null);if(m(`Progress`))return n.openProgress();if(m(`Use`))c.job=g,u(`[data-folio-field="job"]`).value=c.job,x();else{if(m(`Hand`)&&a.shared)return n.handover();if(p.viewGoal!==void 0)return n.openCourse(Number(p.viewGoal));if(p.dropGoal!==void 0)c.targets=c.targets.filter(e=>s.get(e).index!==Number(p.dropGoal)),y(`已從目標移除，申請清單不變。`);else if(m(`Add`)||m(`Shortlist`)){let e=m(`Add`)?[Number(u(`[data-folio-course]`).value)]:[...a.records.keys()],t=new Set(e),n=o.filter(e=>t.has(e.index)).map(r).filter(e=>!c.targets.includes(e)),i=Math.min(n.length,12-c.targets.length);c.targets.push(...n.slice(0,i)),y(n.length?`已加入 ${i} 項。`+(n.length>i?`已達上限，尚有 `+(n.length-i)+` 項未加入。`:``):`已在目標內。`)}else try{if(m(`Print`))return Z(A(),s);if(a.shared)return;if(m(`Save`)){let e=j();if(!confirm((d===null?`儲存於這部私人裝置？`:`以目前檔案取代本機副本？`)+(T()?`會連同成績儲存。`:`這份副本將不含成績。`)+`此瀏覽器的其他使用者也能載入。`))return;l.write(e),d=e,v(`已手動儲存`),_(`已儲存本機副本。再次修改後請重新儲存。`);return}if(m(`Export`)){Q(j()),_(`已建立備份，請妥善保管檔案。`);return}if(m(`Import`)){u(`[data-folio-file]`).click();return}if(m(`Load`)){if((d=l.load())===null){v(`已沒有本機副本。`);return}M(d);return}if(m(`Delete`)&&confirm(`刪除本機的生涯檔案副本？本分頁資料會保留。`)){l.write(null),d=null,v(`尚未儲存本機副本`),_(`已刪除本機副本。`);return}if(m(`Clear`)&&confirm(`清除本分頁的生涯規劃、成績、興趣、選科、嘉年華進度、印章、造型、收藏及訓練紀錄？保留申請清單及本機副本。`)){for(let e of Object.keys(i))delete i[e];n.forgetTrail(),$(e,n),_(`已清除分頁內的規劃。`)}}catch(e){_(`操作未完成。`+e.message)}}}}export{$ as renderPortfolio};