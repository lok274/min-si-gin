import{c as e,f as t,k as n,o as r,r as i,t as a,u as o}from"./junior-plan-BBirwkNz.js";import{n as s}from"./interview-view-Br8x1CGL.js";import{m as c,x as l,y as u}from"./interview-review-C1e1ITxn.js";import{i as d,n as f,t as p}from"./subject-guide-YaajlgAb.js";import{a as m,o as h,r as g}from"./dse-DvTnUQVQ.js";import{r as _,s as v,u as y}from"./progress-data-DXM8sHid.js";import{n as b,r as x,t as S}from"./portfolio-base-B6Wjk0QG.js";import{t as C}from"./junior-reference-fK75dRNb.js";import{c as w,l as T,r as E,s as D}from"./catalogue-search-D-J43Dou.js";var O={zh:`中文`,en:`英文`,math:`數學必修`,csd:`公民科`,...h,M1:`M1`,M2:`M2`};function k(e){return e?[[`zh`,e.zh],[`en`,e.en],[`math`,e.math],[`csd`,e.csd],...e.electives,[e.ext,e.extGrade]].filter(([e,t])=>e&&t).map(([e,t])=>[e,t===`pass`?`達標`:t===`fail`?`未達標`:t]):[]}function A(){throw Error(`檔案版本或內容不符。請使用完整的「生涯檔案」備份。`)}function j(e,t){(!e||typeof e!=`object`||Array.isArray(e)||Object.keys(e).length!==t.length||t.some(t=>!Object.hasOwn(e,t)))&&A()}function M(e,t){return(typeof e!=`string`||e.length>t||/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/u.test(e))&&A(),e}function N(e,t,n=t.length){return(!Array.isArray(e)||e.length>n||new Set(e).size!==e.length||!e.every(e=>t.includes(e)))&&A(),e.slice()}function P(e){return e===null?null:(j(e,[`areas`,`skills`,`styles`,`year`,`level`,`job`]),[``,`2027/28`,`2026/27`,`unknown`].includes(e.year)&&[``,`學士`,`副學士`,`高級文憑`].includes(e.level)||A(),{areas:N(e.areas,Object.keys(p)),skills:N(e.skills,d.map((e,t)=>t)),styles:N(e.styles,f.map((e,t)=>t)),year:e.year,level:e.level,job:M(e.job,70)})}function F(e){if(j(e,Object.keys(S())),[`zh`,`en`,`math`,`extGrade`].every(t=>e[t]===``||g.includes(e[t]))&&[``,`pass`,`fail`].includes(e.csd)&&[``,`M1`,`M2`].includes(e.ext)&&typeof e.complete==`boolean`&&Array.isArray(e.electives)&&e.electives.length===3&&e.electives.every(e=>Array.isArray(e)&&e.length===2&&e.every(e=>typeof e==`string`)&&(e[0]===``||Object.hasOwn(h,e[0]))&&(e[1]===``||g.includes(e[1])))||A(),e.ext||e.extGrade||e.electives.some(([e,t])=>e||t)){let t=m(e).errors;if(t.length)throw Error(`請檢查目標及預計成績。`+t.join(` `))}return{...e,electives:e.electives.map(e=>e.slice())}}var I=[`format`,`version`,`day`,`profile`,`match`,`junior`,`progress`,`grades`];function L(e,t){j(e,I),e.format===`min-si-gin.portfolio`&&e.version===1&&u(e.day)||A();let{profile:n,grades:a}=e;j(n,[`interests`,`job`,`experiences`,`next`,`targets`]);let o=new Set(t.map(c));if((!Array.isArray(n.targets)||n.targets.length>12||new Set(n.targets).size!==n.targets.length)&&A(),!n.targets.every(e=>o.has(e)))throw Error(`暫時無法對應一個或以上的目標課程，請核對學年與名錄版本。`);let s={interests:M(n.interests,500),job:M(n.job,100),experiences:M(n.experiences,1800),next:M(n.next,500),targets:n.targets.slice()};a!==null&&j(a,[`goals`,`forecast`]),e.junior===void 0&&A();let l=e.junior===null?null:i(r(e.junior));if(l?.target&&!t.some(e=>e.code===l.target&&C(e)))throw Error(`找不到此備份所選的聯招例子，請核對學年與名錄版本。`);return{format:e.format,version:1,day:e.day,profile:s,match:P(e.match),junior:l,progress:y(e.progress),grades:a===null?null:{goals:F(a.goals),forecast:a.forecast===null?null:F(a.forecast)}}}function R(e,t,n=!1,r=l()){let{job:a,interests:o,experiences:s,next:c,targets:u,goals:d}=e.profile??b(),f=e.match,p=f?{job:f.job,areas:f.areas,skills:f.skills,styles:f.styles,level:f.level,year:f.year}:null,m=n?{goals:d,forecast:e.dse?.input?{...S(),...e.dse.input}:null}:null;return L({format:`min-si-gin.portfolio`,version:1,day:r,profile:{job:a,interests:o,experiences:s,next:c,targets:u},match:p,grades:m,junior:i(e.junior),progress:e.progress??_()},t)}function z(e,t){(typeof e!=`string`||e.length>24e4||new TextEncoder().encode(e).length>24e4)&&A();let n;try{n=JSON.parse(e)}catch{A()}return L(n,t)}function B(e,t){let{profile:n,match:i,grades:a,junior:o,progress:s}=t,c={profile:{...n,goals:a?.goals??e.profile?.goals??S()},junior:o?r(o):void 0,progress:s,match:i?{...i,limit:6,show:!!(i.job||i.areas.length||i.skills.length||i.styles.length)}:void 0};a?.forecast&&(c.dse={input:a.forecast,checked:!1,query:``,level:``,status:`all`,limit:8}),delete e.folioSearch,Object.assign(e,c)}function V(e,t=()=>window.localStorage){let n,r=!1;function i(){if(e)throw Error(`共用模式不會讀寫私人檔案。`);try{return t().getItem(x)}catch{throw Error(`無法讀取本機。請使用檔案備份。`)}}return{load:function(){return n=i(),r=!0,n},write:function(e){let a=i();if(!r||a!==n)throw Error(`另一分頁已更改本機副本，請先下載備份，再重新開啟生涯檔案。`);try{e===null?t().removeItem(x):t().setItem(x,e)}catch{throw Error(`裝置未能儲存或刪除檔案。請檢查瀏覽器設定，或下載備份。`)}n=e}}}var H=e=>[e.code,e.title,e.institution,e.year||`學年待核實`].filter(Boolean).join(` · `);function U(e){return e?[...e.areas.map(e=>p[e][0]),...e.skills.map(e=>d[e]),...e.styles.map(e=>f[e]),e.job].filter(Boolean).join(`、`):``}function W(e){return[...e.ids,...e.ext?[e.ext]:[]].map(n=>(t[n]||n)+`（`+a[e.blocks[n]||``]+`）`).join(`、`)||`未選科`}function G(t){return(t?.plans??[]).map((n,r)=>`<p><strong>${e[r]}</strong>　${s(W(n))}</p>`+o(n,t.school).map(e=>`<p class="folio-warning">${s(e)}</p>`).join(``)).join(``)||`<p>還未試排選科組合。</p>`}var K=e=>k(e).map(([e,t])=>O[e]+` `+t).join(`、`)||`未填寫`,q=(e,t)=>`<option value="">未填</option>`+e.map(([e,n])=>`<option value="${e}" ${t===e?`selected`:``}>${n}</option>`).join(``),J=g.map(e=>[e,e]);function Y(e,t){let n=(e,t,n,r)=>`<label class="plan-field">${t}
    <select data-goal="${e}" autocomplete="off">${q(n,r)}</select></label>`;return`<p>預計成績來自「DSE 配對」。在下方填上自己希望達到的等級。</p>
    <p class="plan-note" data-estimate>預計　${s(K(t))}</p>
    <div class="folio-grades">
    ${[`zh`,`en`,`math`,`csd`].map(t=>n(t,O[t]+`目標`,t===`csd`?[[`pass`,`達標`],[`fail`,`未達標`]]:J,e[t])).join(``)}
    ${e.electives.map(([e,t],r)=>n(`id`+r,`選修 `+(r+1),Object.entries(h),e)+n(`value`+r,`目標等級 `+(r+1),J,t)).join(``)}
    ${n(`ext`,`數學延伸`,[[`M1`,`M1`],[`M2`,`M2`]],e.ext)}
    ${n(`extGrade`,`延伸目標`,J,e.extGrade)}</div>
    <p data-goal-gap aria-live="polite"></p>
    <button class="outline small" type="button" data-folio-dse>填寫預計成績及配對</button>`}function X(e,t){let n=new Map(k(t)),r=[];for(let[t,i]of k(e))n.has(t)&&r.push(`${O[t]}　預計 ${n.get(t)} → 目標 ${i}`);return r.join(`
`)||`填寫同一科的目標及預計成績，就可並排對照。`}function Z(e,t){let{profile:r,match:i,junior:a,progress:o,grades:c,day:l}=e,u=document.createElement(`article`);u.className=`lesson-print folio-print`;let d=e=>s(e||`尚未填寫`);u.innerHTML=`<h1>面試見　我的生涯規劃</h1><p>${l}　·　個人討論用</p>
    <h2>興趣與強項</h2><p>${d(U(i))}</p><p>${d(r.interests)}</p>
    <h2>高中選科</h2>${G(a)}
    <h2>職業目標</h2><p>${d(r.job)}</p>
    <h2>目標課程</h2>${r.targets.map(e=>`<p>${d(H(t.get(e)))}</p>`).join(``)||`<p>尚未選擇</p>`}
    ${c?`<h2>DSE 學習目標</h2><p>目標　${d(K(c.goals))}</p>
      <p>預計　${d(K(c.forecast))}</p>`:``}
    <h2>課外活動與經歷</h2><p>${d(r.experiences)}</p>
    <h2>面試練習與自評</h2><p>${d(v(o))}</p>
    <h2>下一步</h2><p>${d(r.next)}</p>
    <p>升學條件與校內選科安排須按適用學年再核實。自評只供反思。</p>`,n(u)}function Q(e){let t=URL.createObjectURL(new Blob([e],{type:`application/json`})),n=document.createElement(`a`);n.download=`min-si-gin-portfolio.json`,n.href=t,n.click(),setTimeout(()=>URL.revokeObjectURL(t),3e4)}function $(e,t){let{state:n,store:r,rows:i}=t,a=new Map(i.map(e=>[c(e),e])),o=n.profile??=b(),l=V(r.shared),u=t=>e.querySelector(t),d=null,f=``,p=0,m=n.folioSearch??={query:``,selected:``};if(!r.shared)try{d=l.load()}catch(e){f=e.message}let h=(e,t,n,r)=>`<label class="plan-field">${t}
    <textarea data-folio-field="${e}" maxlength="${n}" rows="3" autocomplete="off"
      placeholder="${s(r)}">${s(o[e])}</textarea></label>`,g=n.match?.job;e.innerHTML=`<div class="folio">
    <div class="plan-overview"><div><small>個人規劃 · 本分頁</small><h3>我的生涯檔案</h3></div>
      <span data-folio-count></span></div>
    <p class="plan-note">${r.shared?`共用模式不讀寫本機副本，離開前請清除資料並交機。`:`現時只在這個分頁編輯。要下次繼續，可手動儲存或下載備份，重開時再載入。`} 請勿輸入姓名、聯絡資料或證件號碼。</p>
    ${r.shared?``:`<div class="plan-row" data-copy-controls>
      <button class="outline small" type="button" data-folio-load ${d===null?`disabled`:``}>載入本機副本</button>
      <button class="back small" type="button" data-folio-import>匯入備份</button>
      <input type="file" hidden accept="application/json,.json" data-folio-file>
      <small data-copy-status>${s(f||(d===null?`尚未儲存本機副本`:`本機已有副本，未自動載入`))}</small></div>`}
    <div class="plan-grid">
      <section class="plan-card"><h3>興趣與強項</h3>
        <p>${s(U(n.match)||`可從課程探索選擇興趣和強項。`)}</p>
        <button class="path-text" type="button" data-folio-explore>前往課程探索 →</button>
        ${h(`interests`,`我擅長或喜歡做的事`,500,`例如組織班會活動、分析數據`)}
      </section>
      <section class="plan-card"><h3>職業目標</h3>
        <label class="plan-field">我想了解的職業<input type="text" data-folio-field="job" autocomplete="off"
          maxlength="100" placeholder="例如物理治療師" value="${s(o.job)}"></label>
        ${g?`<button class="path-text" type="button" data-folio-use>帶入「${s(g)}」</button>`:``}
        <div class="plan-row">
          <button class="path-text" type="button" data-folio-role>${o.job.trim()?`查看工作內容與出路`:`瀏覽全部職業`} →</button>
        </div>
        <h4>我的選科組合</h4>${G(n.junior)}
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
        <button class="outline small" data-folio-shortlist ${r.records.size?``:`disabled`}>從清單加入</button></div>
      <small data-target-message role="status"></small>
    </section>
    <details class="plan-card" ${t.grade===5?`open`:``}><summary>DSE 目標及預計成績</summary>${Y(o.goals,n.dse?.input)}</details>
    <div class="plan-grid">
      <section class="plan-card"><h3>活動與經歷</h3>
        ${h(`experiences`,`記下一件值得分享的事`,1800,[`我遇到的問題、做了甚麼、結果和反思……`,`哪次活動最好玩？你最喜歡哪一步？`,`比較兩次活動，哪種做法你最想再試？`,`哪項活動影響了你的首選和後備？`,`你在科目專題中負責哪一步？用到甚麼技巧？`,`哪件事能說明你已具備目標課程需要的能力？`,`用具體行動、結果和反思解釋報讀動機。`][t.grade??0])}</section>
      <section class="plan-card"><h3>練習與下一步</h3>
        <p class="folio-lines">${s(v(n.progress))}</p>
        <button class="path-text" data-folio-progress>查看面試訓練 →</button>
        ${h(`next`,`下一步及完成時間`,500,`例如星期五前問老師選科安排`)}</section>
    </div>
    <section class="plan-card">
      <h3>保留我的計劃</h3>
      <label class="folio-tick"><input type="checkbox" data-folio-include>今次儲存、下載或列印時一併加入 DSE 目標及預計成績</label>
      <p class="hint">檔案包括以上內容、選科表、課程探索偏好及自選練習紀錄，不含回答、錄音或同伴筆記。${r.shared?`列印後請帶走紙本。`:`本機副本及 JSON 備份沒有加密，使用此瀏覽器的人可載入本機副本。儲存後如有修改，請再次手動儲存。`}</p>
      <div class="plan-row">
        ${r.shared?``:`<button class="cta small" data-folio-save>儲存本機副本</button>
        <button class="outline small" data-folio-export>下載備份</button>`}
        <button class="outline small" data-folio-print>列印或另存 PDF</button></div>
      <div class="plan-row">${r.shared?`<button class="outline small" data-folio-hand>清除資料並交機</button>`:`<button class="back small" data-folio-clear>清除分頁內的規劃</button><button class="back small plan-remove" data-folio-delete>刪除本機副本</button>`}</div>
      <p role="status" tabindex="-1" class="plan-feedback" data-folio-message></p>
    </section></div>`;let _=e=>{let t=u(`[data-folio-message]`);t.textContent=e,t.focus({preventScroll:!0}),t.scrollIntoView({block:`nearest`})},y=e=>{u(`[data-copy-status]`).textContent=e,u(`[data-folio-load]`).disabled=d===null};function x(e=``){u(`[data-folio-targets]`).innerHTML=o.targets.map(e=>{let t=a.get(e);return`<div class="folio-target"><button type="button" class="path-text" data-view-goal="${t.index}">${s(H(t))}</button>
        <button type="button" class="back small plan-remove" data-drop-goal="${t.index}" aria-label="移除目標 ${s(t.code||t.title)}">移除</button></div>`}).join(``),u(`[data-folio-count]`).textContent=`目標 ${o.targets.length} / 12　·　練習 ${n.progress?.history.length??0} 次`,u(`[data-target-message]`).textContent=e}function S(){u(`[data-folio-role]`).textContent=o.job.trim()?`查看工作內容與出路 →`:`瀏覽全部職業 →`}u(`[data-folio-query]`).value=m.query;function C(){m.query=u(`[data-folio-query]`).value;let e=w(m.query),t=i.filter(t=>D(t,e));u(`[data-folio-options]`).textContent=`選擇目標課程 · ${t.length} 項 ${T(e)||E(e)}`.trim(),u(`[data-folio-course]`).innerHTML=t.map(e=>`<option value="${e.index}">${s(H(e))}</option>`).join(``)||`<option>沒有結果</option>`,t.some(e=>String(e.index)===m.selected)&&(u(`[data-folio-course]`).value=m.selected),m.selected=u(`[data-folio-course]`).value,u(`[data-folio-add]`).disabled=u(`[data-folio-course]`).disabled=!t.length}if(t.grade===5){let e=u(`[data-goal-gap]`).closest(`details`);u(`[data-folio-field=interests]`).closest(`.plan-grid`).before(e)}let O=()=>{u(`[data-goal-gap]`).textContent=X(o.goals,n.dse?.input)};x(),C(),O();let k=()=>!!u(`[data-folio-include]`).checked,A=()=>R(n,i,k()),j=()=>{let e=JSON.stringify(A(),null,2);return z(e,i),e};function M(r){let a=z(r,i),o=a.grades?.forecast?`包括目標和預計成績。`:a.grades?`包含目標成績，保留分頁的預計成績。`:`不含成績，保留分頁的成績。`;confirm(`載入 ${a.day} 的檔案？有 ${a.profile.targets.length} 個目標及 ${a.progress.history.length} 次練習。將取代分頁內的生涯規劃、興趣、選科和訓練，保留申請清單。${o}`)&&(B(n,a),t.forgetTrail(!0),$(e,t),u(`[data-copy-status]`).textContent=`已載入 `+a.day+` 的資料，`+o+`本機副本未更改。`)}e.oninput=({target:e})=>{let t=e.dataset.folioField;[`interests`,`experiences`,`next`,`job`].includes(t)&&(o[t]=e.value),t===`job`&&S(),e.hasAttribute(`data-folio-query`)&&C()},e.onchange=async({target:e})=>{e.hasAttribute(`data-folio-course`)&&(m.selected=e.value);let t=e.dataset.goal;if(t){/^(id|value)[0-2]$/.test(t)?o.goals.electives[Number(t.at(-1))][+!t.startsWith(`id`)]=e.value:[`zh`,`en`,`math`,`csd`,`ext`,`extGrade`].includes(t)&&(o.goals[t]=e.value),O();return}if(!e.hasAttribute(`data-folio-file`)||r.shared)return;let n=++p,i=e.files[0];if(e.value=``,i)try{if(i.size>24e4)throw Error(`備份檔案過大。`);let t=await i.text();n===p&&e.isConnected&&M(t)}catch(t){n===p&&e.isConnected&&_(`未有匯入。`+t.message)}},e.onclick=s=>{let f=s.target.closest(`button`);if(!f)return;let p=f.dataset,m=e=>Object.hasOwn(p,`folio`+e);if(m(`Explore`))return t.openMatch(``);if(m(`Junior`))return t.openJunior(n.junior?.target);if(m(`Role`))return t.openRole(null,o.job.trim());if(m(`Dse`))return t.openDse(null);if(m(`Progress`))return t.openProgress();if(m(`Use`))o.job=g,u(`[data-folio-field="job"]`).value=o.job,S();else{if(m(`Hand`)&&r.shared)return t.handover();if(p.viewGoal!==void 0)return t.openCourse(Number(p.viewGoal));if(p.dropGoal!==void 0)o.targets=o.targets.filter(e=>a.get(e).index!==Number(p.dropGoal)),x(`已從目標移除，申請清單不變。`);else if(m(`Add`)||m(`Shortlist`)){let e=m(`Add`)?[Number(u(`[data-folio-course]`).value)]:[...r.records.keys()],t=new Set(e),n=i.filter(e=>t.has(e.index)).map(c).filter(e=>!o.targets.includes(e)),a=Math.min(n.length,12-o.targets.length);o.targets.push(...n.slice(0,a)),x(n.length?`已加入 ${a} 項。`+(n.length>a?`已達上限，尚有 `+(n.length-a)+` 項未加入。`:``):`已在目標內。`)}else try{if(m(`Print`))return Z(A(),a);if(r.shared)return;if(m(`Save`)){let e=j();if(!confirm((d===null?`儲存於這部私人裝置？`:`以目前檔案取代本機副本？`)+(k()?`會連同成績儲存。`:`這份副本將不含成績。`)+`此瀏覽器的其他使用者也能載入。`))return;l.write(e),d=e,y(`已手動儲存`),_(`已儲存本機副本。再次修改後請重新儲存。`);return}if(m(`Export`)){Q(j()),_(`已建立備份，請妥善保管檔案。`);return}if(m(`Import`)){u(`[data-folio-file]`).click();return}if(m(`Load`)){if((d=l.load())===null){y(`已沒有本機副本。`);return}M(d);return}if(m(`Delete`)&&confirm(`刪除本機的生涯檔案副本？本分頁資料會保留。`)){l.write(null),d=null,y(`尚未儲存本機副本`),_(`已刪除本機副本。`);return}if(m(`Clear`)&&confirm(`清除本分頁的生涯規劃、成績、興趣、選科及訓練紀錄？保留申請清單及本機副本。`)){for(let e of Object.keys(n))delete n[e];t.forgetTrail(),$(e,t),_(`已清除分頁內的規劃。`)}}catch(e){_(`操作未完成。`+e.message)}}}}export{$ as renderPortfolio};