import{i as e,n as t,r as n}from"./next-steps-0NuqmC54.js";import{i as r,l as i}from"./study-entry-CJiMTxL0.js";import{C as a,S as o,T as s,_ as c,a as l,b as u,c as d,d as f,f as p,g as m,h,l as g,m as _,n as v,o as y,p as b,r as ee,t as x,u as te,v as S,w as C,x as w,y as T}from"./junior-plan-DocUvvO5.js";import{i as E,n as D,r as O,t as k}from"./junior-subjects-QlWMSb9q.js";import{t as A}from"./study-preferences-HpyxLc4J.js";/* empty css                   */import{i as ne,r as re}from"./interest-words-BeUNS9pP.js";import{n as j,r as ie,t as M}from"./student-help-C9Z2IETB.js";import{a as N}from"./classroom-CUbkxwun.js";import"./subject-guide-Huzq_kzE.js";import{n as P}from"./interview-view-CwEyemst.js";import{c as ae,l as oe,r as se,s as ce}from"./catalogue-search--8D-0eBI.js";import{t as F}from"./preload-helper-R788qrqa.js";import{t as I}from"./junior-reference-BaHdjIAO.js";var le={activity:`探索興趣`,pick:`探索科目`,compare:`比較組合`,school:`校本選科`},L=[`畫畫及設計`,`做實驗`,`電腦及遊戲`,`閱讀及創作`,`幫助別人`,`我仲未知道`],R=()=>`<div class="student-help" data-j-topics>${L.map(e=>`<button class="outline recovery" data-j-topic="${e}">${e}</button>`).join(``)}</div>`,z=`<p>高中數學有必修部分。按學校安排，可加讀一個延伸單元。</p>
  <ul><li><b>M1 微積分與統計</b>　用數據和概率解釋現象，例如比較兩組調查結果。</li>
  <li><b>M2 代數與微積分</b>　用公式推理和證明，例如分析函數圖像的變化。</li></ul>`,ue={apl:{learn:`在實際情境中學習，例如設計、媒體製作、商業管理或應用科學。`,interest:`你喜歡邊做邊學，把想法變成實物。`,tryIt:`為校園開放日設計一段 30 秒短片，畫出開場、介紹和結尾三個鏡頭。`},lang:{learn:`按學校安排學習另一種語言，練習聽、講、讀、寫。`,interest:`你聽到陌生的語言時，會想試着說幾句。`,tryIt:`揀一種想學的語言，試用兩句話打招呼和介紹自己。`}},B=e=>ue[e]??D[e];function de(e,t){return t(`試做甚麼`,e=>e.tryIt)+t(`學些甚麼`,e=>e.learn)+t(`哪種學習方式更吸引你？`,e=>e.interest)+`<div class="student-help">${e.map(e=>`<button class="outline recovery" data-pick-subject="${e}">查看${b[e]}選科卡</button>`).join(``)}
      <button class="back small" data-pair-clear>重新揀兩科</button></div>`}var et=(e,t,n)=>`<label class="plan-field">${t}
  <select name="${e}">${[1,2,3].map(e=>`<option value="${e}" ${e===n?`selected`:``}>${e} 科</option>`).join(``)}</select></label>`,V=e=>l[e]||b[e],H=e=>e===`other`?`獨立`:`X`+e,U=()=>({version:1,min:2,max:3,slots:{}});function tt(e){let{school:t}=e,n=e.gridDraft??t??U();return`<h3>校本選科表</h3>
    <p>按學校本屆選科表勾選開辦欄次。可在多欄開班的科目可複選，系統只會安排其中一欄。不勾選代表未開辦。「獨立」不佔欄，如課後上課，仍須查清實際時間。</p>
    <div class="jr-school-actions plan-note">
      <div class="plan-row"><b>${t?`已套用選科表 · `+Object.keys(t.slots).length+` 個選項`:`未套用 · 可先試填例子`}</b>
      ${t?`<button class="back small" data-grid-action="off">停用並清除欄次</button>`:``}</div>
      <p>只會分享已套用的欄次及科數。未包括個人選科、成績或學校名稱。</p>
      <div class="plan-row"><button class="outline small" data-grid-action="import">匯入選科表</button>
      <input type="file" hidden accept="application/json,.json" data-grid-input>
      ${t?`<button class="outline small" data-grid-action="export">匯出 JSON</button>
        <button class="outline small" data-grid-action="share">分享連結及 QR 碼</button>`:``}</div>
      <div data-grid-share></div>
    </div>
    <div class="jr-grid-search">
      <label class="plan-field">快速找欄次
        <input type="search" data-grid-query maxlength="40" placeholder="例如 化學、ICT、M1"></label>
      <button class="back small" data-grid-all>顯示全部</button>
    </div>
    <form class="jr-grid-editor">
      <div class="plan-row">
        <button type="button" class="back small" data-grid-action="example">填入示例</button>
        <button type="button" class="back small" data-grid-action="clear">清空草稿</button>
        ${t?`<button type="button" class="back small" data-grid-action="restore">還原已套用選科表</button>`:``}
      </div>
      <div class="plan-dates">${et(`min`,`最少選修`,n.min)}${et(`max`,`最多選修`,n.max)}</div>
      <p class="hint">M1、M2 另計，不佔上述科數，最多選一個。如會佔用選科時段，請在下方勾選相應欄次。</p>
      <div data-grid-notice role="status" tabindex="-1">${P(e.gridNotice??(e.gridDraft?`草稿未套用。`:``))}</div>
      <div class="jr-grid-cells">
        ${C.map(e=>`<fieldset data-grid-id="${e}"><legend>${V(e)}</legend><div>
          ${s.map(t=>`<label><input type="checkbox" name="${e}" value="${t}" aria-label="${V(e)} ${x[t]}" ${n.slots[e]?.includes(t)?`checked`:``}>
            <span>${H(t)}</span></label>`).join(``)}</div></fieldset>`).join(``)}
      </div>
      <div class="jr-apply"><button class="cta small" type="submit">套用並安排欄次</button></div>
    </form>`}function nt(e){let t=new FormData(e),n=U();n.min=Number(t.get(`min`)),n.max=Number(t.get(`max`));for(let e of C)t.has(e)&&(n.slots[e]=t.getAll(e));return n}function rt(e){let t=document.createElement(`a`);t.download=`school-subjects.json`,t.href=URL.createObjectURL(new Blob([JSON.stringify(w(e),null,2)],{type:`application/json`})),t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)}async function it(e,t){let n=a(e,location.href);t.innerHTML=`<label class="plan-field">共用入口 · 學生開啟後載入這份選科表
    <input type="text" readonly value="${P(n)}"></label>
    <button class="outline small" data-grid-action="copy">複製連結</button><span role="status"></span>
    ${[`127.0.0.1`,`localhost`,`[::1]`].includes(location.hostname)?`<p>本機預覽連結只可在這部機使用。在正式網站上建立連結才可跨裝置分享。</p>`:``}
    <div class="jr-grid-qr">正在產生 QR 碼…</div>`;let r=t.querySelector(`.jr-grid-qr`);try{let{qrSvg:e}=await F(async()=>{let{qrSvg:e}=await import(`./classroom-qr-DqGh0wLE.js`);return{qrSvg:e}},[],import.meta.url);r.innerHTML=e(n),r.querySelector(`svg`).setAttribute(`aria-label`,`掃描開啟校本選科表`)}catch{r.textContent=`未能產生 QR 碼，請使用上方連結。`}}function at(e,t,n,r){let i=e.querySelector(`.jr-grid-editor`),a=e.querySelector(`[data-grid-input]`),o=e.querySelector(`[data-grid-notice]`),s=e.querySelector(`[data-grid-share]`),c=e.querySelector(`[data-grid-query]`);function l(){let e=c.value.trim().normalize(`NFKC`).toLowerCase(),n=0;for(let t of i.querySelectorAll(`[data-grid-id]`)){let r=t.dataset.gridId;t.hidden=!(V(r)+` `+r).toLowerCase().includes(e),t.hidden||n++}o.textContent=e?n?`只顯示 ${n} 個選項，其他欄次會保留。`:`未找到科目，請縮短關鍵字或顯示全部。`:t.gridNotice||``}c.oninput=l,e.querySelector(`[data-grid-all]`).onclick=()=>{c.value=``,l(),c.focus()};function u(e){o.textContent=t.gridNotice=e,o.focus()}function d(r,i){t.gridDraft=r,t.gridNotice=i,n(),e.querySelector(`[data-grid-notice]`).focus()}i.addEventListener(`input`,()=>{t.gridDraft=nt(i),o.textContent=t.gridNotice=`草稿未套用，請按「套用並安排欄次」。`}),i.onsubmit=e=>{e.preventDefault();try{let e=w(nt(i));if(t.plans.some(e=>Object.keys(e.blocks).length)&&!confirm(`套用後會重新安排兩個組合的欄次，已選科目會保留。繼續？`))return;t.school=e,t.offered=!1,t.gridDraft=null,t.gridNotice=`已套用選科表。`,t.linkNotice=``,t.plans.forEach(t=>m(t,e)),r(`compare`)}catch(e){u(e.message)}},a.onchange=async()=>{let e=a.files?.[0];if(e){a.value=``;try{if(e.size>8192)throw Error();let n=w(JSON.parse(await e.text()));i.isConnected&&(!t.gridDraft||confirm(`以匯入的選科表取代草稿？`))&&d(n,`已讀取檔案。請核對科數及欄次，再按套用。`)}catch{i.isConnected&&u(`未能讀取。請使用本網站匯出、8 KB 以內且有效的校本選科表 JSON。`)}}},e.querySelectorAll(`[data-grid-action]`).forEach(e=>e.onclick=()=>{let r=e.dataset.gridAction;if(r===`import`)return a.click();if(r===`share`)return it(t.school,s);if(r===`export`)return rt(t.school);if(r===`off`)return confirm(`停用校本選科表及清除兩組欄次？保留所選科目。`)?(t.plans.forEach(e=>e.blocks={}),t.school=null,t.offered=!1,t.gridDraft=null,t.gridNotice=`已停用，現在可逐科手動填欄。`,t.linkNotice=``,n()):void 0;(!t.gridDraft||confirm(`取代未套用的草稿？`))&&(r===`example`&&d(S(),`已填入虛構示例，請按校方資料修改後再套用。`),r===`restore`&&d(null,`已還原。`),r===`clear`&&d(U(),`已清空草稿，請勾選開辦科目。`))}),s.onclick=async e=>{if(!e.target.closest(`[data-grid-action=copy]`))return;let t=s.querySelector(`input`),n=s.querySelector(`[role=status]`);try{await navigator.clipboard.writeText(t.value),n.textContent=` 已複製。`}catch{t.select(),n.textContent=` 已選取，請手動複製。`}}}var W={covered:`涵蓋指定科`,missing:`尚欠科目`,open:`不指定科目`,review:`需核對`},ot=()=>({covered:0,missing:0,open:0,review:0,short:0}),st=e=>e.ids.length||e.ext,ct=e=>e.ids.some(e=>e===`apl`||e===`lang`);function G(e,t){let n=I(e,t.ids,t.ext);return n?ct(t)&&!n.slotsFilled&&!n.conditional?{...n,status:`review`,explanation:`應用學習或其他語言是否獲認可，請向院校核實。只計可對照的科目時，`+n.explanation}:n:null}function lt(e,t){let n=t.map(ot),r=new Map,i=[],a=t.map(e=>!!st(e)),o={loss:0,gain:0};for(let s of e){let e=t.map(e=>G(s,e));if(!e[0]||!e[1])continue;r.has(s.area)||r.set(s.area,{area:s.area,n:0,totals:t.map(ot)});let c=r.get(s.area);c.n++;for(let[t,r]of e.entries())if(a[t])for(let e of[n[t],c.totals[t]])e[r.status]++,r.status===`open`&&!r.slotsFilled&&e.short++;let l=``;a.every(Boolean)&&(e[0].status===`covered`&&e[1].status===`missing`&&(l=`loss`),e[0].status===`missing`&&e[1].status===`covered`&&(l=`gain`),l&&o[l]++),i.push({row:s,info:e,change:l})}return{totals:n,fields:[...r.values()].sort((e,t)=>t.n-e.n),items:i,active:a,changes:o}}function ut(e,t){let n=e.ids.filter(e=>!t.ids.includes(e)),r=t.ids.filter(t=>!e.ids.includes(t)),i=e.ext!==t.ext;return{remove:n,add:r,ext:i,count:Math.max(n.length,r.length)+Number(i)}}function dt(e,t,n=null){let r=n?I(n):null;if(n&&(!r||r.conditional))return{review:!0,choices:[]};let i=[];for(let r of c(t,e.ids)){let a=ut(e,r);if(n||a.count){if(!t){for(let t of u(r))e.blocks[t]&&(r.blocks[t]=e.blocks[t]);if(T(r).status===`blocked`)continue}if(n){if(a.add.some(e=>e===`apl`||e===`lang`))continue;let e=G(n,r);if(!e.slotsFilled||e.status===`review`)continue}i.push({plan:r,change:a})}}return i.sort((t,n)=>t.change.count-n.change.count||Math.abs(t.plan.ids.length-e.ids.length)-Math.abs(n.plan.ids.length-e.ids.length)||Number(t.change.ext)-Number(n.change.ext)||t.change.remove.length-n.change.remove.length),{review:!1,choices:i.slice(0,3)}}var en=e=>b[e]||e,K=e=>e.map(en).join(`、`),q=Object.keys(W),tn=(e,t)=>t?W[e.status]+(e.status===`open`&&!e.slotsFilled?` · 科數不足`:``):`尚未選科`,nn=(e,t)=>{let n=T(e,t);return`<div class="jr-fit" data-j-fit="${n.status}">校內 · ${n.message}</div>`},rn=(e,t)=>t?`<div class="jr-counters">${q.map(t=>`<span><b>${e[t]}</b>${W[t]}</span>`).join(``)}</div>
  ${e.short?`<small>不指定科目中有 ${e.short} 個例子尚欠認可選修科數目。</small>`:``}`:`<p>加入科目後即可查看這個組合的統計。</p>`;function an(e){return`<details data-j-chart><summary>按學科範疇查看 · ${e.fields.length} 個範疇</summary>
    <p class="hint">長條只表示涵蓋指定科的課程數佔該範疇的比例。另列不指定科目、尚欠科目及需核對數目，可按範疇查看明細。</p>
    ${e.fields.map(t=>`<div class="jr-field">
      <button class="path-text" data-j-field="${P(t.area)}">${P(t.area)} · ${t.n} 個 →</button>
      ${t.totals.map((n,r)=>e.active[r]?`<div><b>${g[r]}</b>
        <progress aria-label="${P(t.area)}${g[r]}涵蓋指定科" value="${n.covered}" max="${t.n}"></progress>
        <span>${n.covered} / ${t.n}</span></div>
        <small>不指定 ${n.open}　尚欠 ${n.missing}　核對 ${n.review}</small>`:``).join(``)}
      </div>`).join(``)}</details>`}function on(e){return`<option value="all">全部課程</option>
    ${e.active.every(Boolean)?`<option value="changed">轉科後有變化</option>
      <option value="loss">由涵蓋變尚欠</option><option value="gain">由尚欠變涵蓋</option>`:``}
    ${e.active.map((e,t)=>e?q.map(e=>`<option value="${t}-${e}">${g[t]} · ${W[e]}</option>`).join(``):``).join(``)}`}function sn(e,t,n){if(t&&e.row.area!==t)return!1;if(n===`all`)return!0;if(n===`changed`)return!!e.change;if(n===`gain`||n===`loss`)return e.change===n;let[r,i]=n.split(`-`);return e.info[r]?.status===i}function cn({row:e,info:t,change:n},r){return`<article><span>${P(e.code)} · ${P(e.institution)}${n?` · `+(n===`gain`?`後備新增涵蓋`:`後備不再涵蓋`):``}</span>
    <h4>${P(e.title)}</h4>
    <small>${P(t[0].requirement)}</small>
    <div>${t.map((e,t)=>`<span class="jr-chip">${g[t]} · ${tn(e,r[t])}</span>`).join(``)}</div>
    <button class="path-text" data-j-target="${P(e.code)}">對照這個課程及試排選科 →</button></article>`}function ln(e,t,n,r){if(!n.plans.some(e=>e.ids.length||e.ext)){e.innerHTML=`<p class='plan-note'>揀科後可一次比較全份名錄。也可先在下方選擇目標課程，試排選修組合。</p>`;return}let i=lt(t,n.plans),{loss:a,gain:o}=i.changes;e.innerHTML=`<h3>兩種選法的出路</h3>
    <p>一次對照 ${i.items.length} 個 2027/28 聯招例子，按選修科名稱及數目分類。未計成績、加權、學額或面試。請按報考年度再核實。</p>
    <div class="plan-grid">${i.totals.map((e,t)=>`<article class="jr-total" data-j-total="${t}">
      <b>${g[t]}</b>　${K(u(n.plans[t]))}${nn(n.plans[t],n.school)}
      ${rn(e,i.active[t])}</article>`).join(``)}</div>
    ${i.active.every(Boolean)?`<div class="jr-delta"><b>由首選轉到後備</b>
      <button class="outline small" data-j-shift="loss">${a} 個不再涵蓋</button>
      <button class="outline small" data-j-shift="gain">${o} 個新增涵蓋</button></div>`:``}
    <p class="hint">先核對「校內」欄次及科數，再看課程涵蓋情況；涵蓋指定科不代表校內一定可安排或符合所有入學要求。「不指定科目」仍有選修科數目要求。另有條件或需依賴應用學習、其他語言認可的例子列入「需核對」。轉科統計只比較明確的指定科變化，沒有把不指定或需核對計入。</p>
    ${an(i)}
    <details data-j-list><summary>查看轉科影響及課程明細</summary>
      <div class="plan-dates">
        <label class="plan-field">學科範疇<select data-j-region><option value="">全部範疇</option>
          ${i.fields.map(e=>`<option>${P(e.area)}</option>`).join(``)}</select></label>
        <label class="plan-field">篩選結果<select data-j-scope>${on(i)}</select></label>
      </div><p data-j-tally role="status" tabindex="-1"></p><div class="jr-list"></div>
      <div class="plan-row"><button class="outline small" data-j-prev>上一頁</button>
      <button class="outline small" data-j-next>下一頁</button></div>
    </details>`;let s=t=>e.querySelector(t),c=s(`[data-j-region]`),l=s(`[data-j-scope]`),d=s(`[data-j-list]`),f=s(`[data-j-prev]`),p=s(`[data-j-next]`),m=0;function h(e=!1){let t=i.items.filter(e=>sn(e,c.value,l.value)),n=t.length;s(`[data-j-tally]`).textContent=n?`共 ${n} 個 · 第 ${m+1} / ${Math.ceil(n/8)} 頁`:`沒有符合這組篩選的課程。`,s(`.jr-list`).innerHTML=t.slice(m*8,m*8+8).map(e=>cn(e,i.active)).join(``),f.disabled=!m,p.disabled=(m+1)*8>=n,e&&s(`[data-j-tally]`).focus({preventScroll:!0})}c.onchange=l.onchange=()=>{m=0,h()},e.onclick=e=>{let t=e.target.closest(`button`);if(!t)return;let{jShift:n,jField:i,jTarget:a}=t.dataset;if(a)return r(a);(n||i)&&(m=0,l.value=n||`all`,c.value=i||``,d.open=!0,h(!0),d.scrollIntoView({block:`start`})),(t===f||t===p)&&(m+=t===p?1:-1,h(!0))},h()}function un(e,t){let n=[];return e.remove.length&&n.push(`移除`+K(e.remove)),e.add.length&&n.push(`加入`+K(e.add)),e.ext&&n.push(t.ext?`改選 `+t.ext:`取消數學延伸`),n.join(`，`)||`保留原科目`}function dn(e,t,n,r,i){let a=t.plans[n],o=r?n:1,{review:s,choices:c}=dt(a,t.school,r),l=r?`按 ${P(r.code)} 試排${g[n]}`:`由首選試排校本後備`,d=s?`此課程另有條件，請先核對上列要求及向院校查詢。`:`在現有科目和欄次下找不到合適方案。請檢查未開辦科目或向老師查詢其他時段。`;e.innerHTML=`<section tabindex="-1" class="jr-proposals"><h4>${l}</h4>
    ${c.length?`<p>${r?`只對照科名及認可科數。`:`只按校本選科表試排。`}
      ${t.school?`已按校本表排欄，學額及獨立安排需另查。`:`假設可選 2 至 3 科，新增科目的欄次待查。`}
      增、減或替換一科各計一次，改動數學延伸另計一次。下列為改動較少的例子，同分只列部分。</p>
      ${c.map(({plan:e,change:n},r)=>`<div class="jr-proposal"><div><b>${K(u(e))}</b>
        <p>${n.count} 次改動 · ${un(n,e)}</p>
        ${u(e).sort().join(`|`)===u(t.plans[1-o]).sort().join(`|`)?`<small>與${g[1-o]}選科相同，請再考慮另一個組合。</small><br>`:``}
        <small>${u(e).map(t=>en(t)+` `+x[e.blocks[t]||``]).join(` · `)}</small></div>
        <button class="outline small" data-j-adopt="${r}">用作${g[o]}</button></div>`).join(``)}`:`<p>${d}</p>`}
    </section>`,e.querySelector(`section`).focus(),e.onclick=e=>{let n=e.target.closest(`[data-j-adopt]`);n&&(!u(t.plans[o]).length||confirm(`以這個組合取代`+g[o]+`及欄次？`))&&i(o,c[Number(n.dataset.jAdopt)].plan)}}var er=`https://lifeplanning.edb.gov.hk/tc/parents/junior-senior-secondary-level.html`,J=(e,t)=>`<a target="_blank" rel="noopener noreferrer" href="${P(e)}">${P(t)} ↗</a>`,tr={intro:`選科入門`,pick:`探索科目`,compare:`比較組合`,school:`校本選科`},Y={1:`中一`,2:`中二`,3:`中三`},nr=Object.entries(A).filter(([e])=>Object.values(O).some(t=>t.areas.includes(e))),rr=[...E,{label:`其他選擇`,ids:[`apl`,`lang`]}],ir={bio:`biology 生物科 做實驗`,phy:`physics 物理科 做實驗`,chem:`chemistry 化學科 做實驗`,bafs:`bafs 會計 商科`,ict:`ict 電腦科 編程 寫程式 寫code 打機 遊戲`,geog:`geography 地理科`,chist:`中史`,history:`西史 世史`,econ:`econ economics 經濟科`,art:`va 美術 畫畫 繪畫 影相 攝影`,pe:`pe sport 做運動 打波 踢波`,health:`hmsc 護士 護理`,tourism:`ths 旅行`,clit:`中文文學`,elit:`英文文學`,design:`dat 做手工 模型`,living:`tl fashion 整衫`,food:`tl food 煮嘢食 煮食 烹飪 烘焙`,music:`唱歌 彈琴 樂器`,apl:`應用學習 乙類 apl`,lang:`其他語言 丙類 外語 lang`},X=[`學校會開哪些科？同一欄有沒有其他上課時段？`,`怎樣分配學額？哪些成績、志願次序或其他條件會影響分配？`,`M1／M2、應用學習或其他語言怎樣排課？會否與其他科目撞堂？`,`選科表幾時交？何時公布結果？改選或轉科有甚麼安排？`],Z=e=>e.map(e=>b[e]??e).join(`、`),Q=(e,t,n)=>`<option value="${P(e)}" ${e===n?`selected`:``}>${P(t)}</option>`,ar=(e,t)=>Object.entries(e).map(([e,n])=>Q(e,n,t)).join(``),or=`<p>高中數學有必修部分。若想再深入，可按學校安排加讀一個延伸單元，成績分開列出。</p>
  <ul><li><b>M1 微積分與統計</b>　想用數據和概率解釋現象，例如比較兩組調查結果。</li>
  <li><b>M2 代數與微積分</b>　想由公式推理和證明，例如分析函數圖像的變化。</li></ul>
  <p>兩者同屬數學科。大學的一般要求、個別課程的指定科目和計分方法可有不同。${J(`https://www.edb.gov.hk/tc/curriculum-development/kla/ma/q-a.html`,`教育局數學科問答`)}</p>`;function sr(){return`<div class="jr-lead">
    <div class="plan-row" role="group" aria-label="我就讀的年級">${Object.entries(Y).map(([e,t])=>`<button class="outline small" data-j-grade="${e}" aria-pressed="${e===`3`}">${t}</button>`).join(``)}</div>
    <div><h3>先揀喜歡的科目，再排後備</h3><p>對照學校選科表，試排首選和後備。兩個組合都想保留哪一科？</p></div>
    </div>
    <div class="plan-row"><h3 class="jr-title">升中四要讀甚麼？</h3>
      <a class="jr-guide" href="./Junior-Subject-Guide.pdf" target="_blank" rel="noopener noreferrer">選科手冊及工作紙（PDF） ↗</a></div>
    <div class="jr-basics">
      <div><b>4 科核心</b><p>中國語文、英國語文、數學及公民與社會發展。</p></div>
      <div><b>通常選 2 至 3 科</b><p>從學校提供的高中選修科（甲類）、應用學習（乙類）或其他語言（丙類）中選擇。</p></div>
      <div><b>其他學習經歷</b><p>包括價值觀教育、藝術和體育發展、社會服務及與工作有關的經驗。</p></div>
    </div>
    <p class="plan-note">學校開甚麼科、能否跨組選修和怎樣分配學額，請看你這一屆的校本選科表。${J(er,`教育局中三選科指南`)}</p>
    <details><summary>數學延伸 M1 和 M2 有甚麼分別？</summary>${or}</details>
    <details><summary>想讀應用學習或其他語言？</summary>
      ${Object.entries(k).map(([e,t])=>`<p><b>${b[e]}</b>　${t.learn} ${t.tryIt} ${J(t.url,e===`apl`?`教育局課程資料`:`考評局報考安排`)}</p>`).join(``)}
      <p>這兩類課程的開辦、報考和大學認可安排各有不同。其他語言須另向指定的考試行政機構報名。</p></details>
    <details><summary>跟家長和老師怎樣討論？</summary>
      <p>試說「我想揀＿＿，因為上次做＿＿時，我特別喜歡＿＿。我擔心＿＿，所以打算先＿＿。」</p>
      <p>家長可以問「如果朋友選了另一科，你還會選這科嗎？如果功課比預期多，你打算怎樣分配時間？」</p>
      <p>把首選和後備組合拿給老師看，問清校內分配方法。比較頁有四條問題可逐項勾選。</p></details>`}function cr(e,t,n){let a=[``,`先試一個活動。你喜歡哪一步？`,`試兩個活動。你較喜歡哪個？`,`揀首選和後備，再按「比較組合」檢查撞堂。`][e.grade];return`${e.choosing?function(e,t){return e?`<div class="jr-discover">
    <div><h3>你想試做甚麼？</h3>${R()}</div>
    <details class="jr-carnival"><summary>校園嘉年華</summary>
      <div class="jr-games">
        <button class="cta small" data-fair-open="play">${r(t)}</button>
        <button class="outline small" data-fair-open="book">探索護照</button>
        <button class="outline small" data-fair-mission>${i(t)}</button>
        <button class="outline small" data-fair-explore>自由探索</button>
      </div>
    </details></div>`:`<details class="jr-basics-toggle"><summary>選科入門 · 高中要讀甚麼？</summary>
    <p>核心科目有中國語文、英國語文、數學及公民與社會發展。</p>
    <p>一般從學校開辦的科目中選 2 至 3 科。科技與生活有兩個範疇，只算一科。應用學習和其他語言的安排要向學校確認。</p>
    ${z}</details>`}(e.step===`activity`,n):`<p class="jr-task"><b>${t?[``,`試活動`,`比較活動`,`揀選修科`][t]:Y[e.grade]}</b>　${a}</p>`}
    ${e.grade===1?`<details class="jr-example"><summary>唔知點開始？睇個例子</summary>
      <p>試畫兩張校運會海報。一張把跑手畫在中間，另一張放在左邊。問同學第一眼看到甚麼。</p>
      <p>試完可以這樣說：「我最鍾意移動跑手的位置，因為同一幅畫會有不同感覺。」</p>
      <button type="button" class="outline recovery" data-j-start>試做海報活動</button></details>
      ${R()}`:``}
    ${t===1||t===2?`<button type="button" class="back small" data-j-activity-mode>${t===1?`比較兩個活動`:`返回試活動`}</button>`:``}
    <label class="plan-field">搜尋科目或活動<input id="jr-query" type="search" placeholder="例如 我鍾意畫畫、做實驗" maxlength="60" value="${P(e.search)}"></label>
    <details class="jr-more" ${e.area||e.group?`open`:``}>
      <summary>按興趣或學習領域篩選</summary>
      <div class="plan-dates jr-filters">
      <label class="plan-field">感興趣的活動<select id="jr-area"><option value="">不限興趣</option>
        ${nr.map(([t,n])=>Q(t,n[0],e.area)).join(``)}</select></label>
      <label class="plan-field">學習領域<select id="jr-group"><option value="">全部領域</option>
        ${rr.map(t=>Q(t.label,t.label,e.group)).join(``)}</select></label>
      </div>
    </details>
    <div class="plan-row"><button class="back small" data-j-all>清除篩選</button>
      ${e.school?`<label class="plan-chip"><input type="checkbox" data-j-offered ${e.offered?`checked`:``}>只看校本開辦科目</label>`:``}
      <span data-j-count tabindex="-1" role="status"></span></div>
    <div class="student-help" data-j-help></div>
    ${e.grade===2||e.step===`activity`?`<section class="study-step" data-j-pair tabindex="-1" hidden></section>`:``}
    <div class="jr-basket" data-j-basket aria-live="polite"></div>
    <p class="plan-feedback" role="status" data-j-message></p>
    <div class="plan-grid" data-j-cards></div>
    ${e.choosing?``:`<p class="hint">共 19 個甲類選修科，另有應用學習及其他語言。科技與生活分兩個範疇，只計一科。每個組合最多三科，可在「比較組合」加選 M1 或 M2。大專入學要求以報讀當年為準。</p>`}`}function lr(t,n){return`<button class="outline recovery" data-j-role="${t}">${n}${P(e[t])}</button>`}function ur(e,t,r){let i=D[t],a=t===`apl`?`乙類`:t===`lang`?`丙類`:`甲類`,o=`<div class="jr-actions${e.grade===1?` jr-optional`:``}">${g.map((n,r)=>`<button class="outline small" data-j-add="${t}" data-j-plan="${r}"
       aria-label="${b[t]} · ${n}" aria-pressed="${e.plans[r].ids.includes(t)}">${n}</button>`).join(``)}</div>`,s=`<h4>${b[t]}</h4>
    ${e.school?`<span class="jr-chip">校本表 · ${function(e,t){return e.slots[t]?.map(H).join(` / `)||`未開辦`}(e.school,t)}</span>`:``}`;if(e.choosing)return`<article class="plan-card jr-card" data-j-subject="${t}">
    ${s}${function(e,t,n){let{learn:r,tryIt:i,interest:a}=B(e);return`${t?`<p class="jr-try"><b>試一試</b>　${i}</p>
    <button class="outline recovery" data-pair-id="${e}">加入對照</button>`:`<p>${r}</p>${n}`}
    <details><summary>${t?`這科學甚麼？`:`試做科目活動`}</summary>
      ${t?`<p>${r}</p>`:`<p class="jr-try">${i}</p>`}
      <p>${a}</p>
      ${t?n:`<button class="outline recovery" data-try-subject="${e}">用這科比較活動</button>`}
    </details>`}(t,e.step===`activity`,o)}</article>`;let c=e.grade===1?i.tryIt.split(/(?<=，)(?=再|然後|請|比較|試|記下|寫下|想想)/u).map(e=>`<span>${P(e)}</span>`).join(``):P(i.tryIt),l=i.areas?`<p><b>可探索的方向</b>　${i.areas.map(P).join(`、`)}</p>`:``;return`<article class="plan-card jr-card" data-j-subject="${t}">
    ${s}
    ${e.grade===3?`${o}<p>${P(i.learn)}</p>`:`<p class="jr-try"><b>試一試</b>${c}</p>`}
    ${e.grade===2?`<p><b>想一想</b>　${P(i.interest)}</p>${l}`:``}
    ${e.grade===2?`<button class="outline recovery" data-pair-id="${t}">加入對照</button>`:``}
    ${e.grade===1?function(e){let t=n[e];return`<div class="student-help" data-next-steps="activity">
    <b>試完之後想做咩？</b>
    <button class="outline recovery" data-j-related="${t}">試做${b[t]}活動</button>
    ${lr(e,`看看工作例子 · `)}
    <button class="path-text" data-j-again>再試一個活動</button>
  </div>`}(t):``}
    <details><summary>${e.grade<3?`我適合讀這科嗎？`:`看看科目活動和升學方向`}</summary>
      <small>${a} · ${r}</small>
      ${e.grade===3?`<p class="jr-try">${P(i.tryIt)}</p>`:`<p>${P(i.learn)}</p>`}
      ${e.grade===2?``:`<p>${P(i.interest)}</p>`}
      ${i.areas?`${e.grade===2?``:l}
      <button class="path-text" data-j-explore="${t}">按這些興趣看大專課程 →</button>`:`<p>這裡只記錄一個方向。實際課程及認可安排要另行核實。</p>`}
      ${t===`chist`||t===`history`?`<p>2027/28 中四起採用優化課程，適用於 2030 年及以後的文憑試。${J(`https://www.hkeaa.edu.hk/DocLibrary/Media/2026_03_12_response_Hist_ChiHist.pdf`,`考評局說明`)}</p>`:``}
      <p>${J(i.url,i.areas?`教育局課程資料 PDF`:`官方資料`)}</p>
      ${e.grade===3?``:o}
    </details>
    </article>`}function $(e){let{text:t,activity:n,job:r,negative:i}=ne(e.search);if(i)return[];let a=n??(e.choosing?null:r),o=rr.filter(t=>!e.group||t.label===e.group).flatMap(n=>n.ids.filter(n=>{let r=e.choosing?B(n):D[n],i=D[n].areas??[];return(!e.school||!e.offered||e.school.slots[n])&&(!e.area||i.includes(e.area))&&(a&&(e.choosing||t!==`畫畫`)?a.subjects.includes(n):[b[n],r.learn,r.interest,r.tryIt,ir[n],...i.flatMap(e=>[e,A[e][0]])].join(` `).normalize(`NFKC`).toLowerCase().includes(t))}).map(e=>({id:e,label:n.label})));return e.grade===3&&e.school&&o.sort((t,n)=>Number(!!e.school.slots[n.id])-Number(!!e.school.slots[t.id])),o}function dr(e,t,n){if(!t.length)return``;let r=t.map(r=>{let i=b[r]??r,a=y(e,r,n),o=te(e,r,n);return`<div class="clash-item">
      <button type="button" class="outline recovery" data-j-locate="${r}">檢查${i}的選科欄</button>
      ${n?a.length?`<p>校本表可改到${a.map(e=>x[e]).join(`、`)}。</p>
        ${a.map(e=>`<button class="back small" data-move-id="${r}" data-slot="${e}">${i}改到${x[e]}</button>`).join(``)}`:`<p>按現有安排，這科暫無其他空欄。</p>`:``}
      ${o.length?`<details><summary>保留${Z(t.filter(e=>e!==r))}，換走${i}</summary>
      <label class="plan-field">改選科目<select data-replace="${r}">
        <option value="">請選擇</option>
        ${o.map(e=>`<option value="${e}">${b[e]}</option>`).join(``)}
      </select></label>
      <button class="outline small" data-swap="${r}" disabled>確認換科</button></details>`:``}</div>`});return`<div class="study-step">${n?`建議只按校本表及目前空欄，學額須向學校確認。`:`未載入校本表。請先查學校選科表，換科後要重新填欄。`}${r.join(``)}</div>`}function ei(e,t,n){let r=f(e,n),i=[...e.ids,...e.ext?[e.ext]:[]],a=i.filter(t=>{let n=e.blocks[t];return/^[1-6]$/.test(n)&&i.some(r=>r!==t&&e.blocks[r]===n)});return`<article class="plan-card" data-j-combination="${t}">
    <h4>${g[t]}組合 · ${e.ids.length} 科${e.ext?` ＋ `+e.ext:``}</h4>
    ${r.length?`<div role="status" class="jr-warning"><strong>先檢查${g[t]}</strong>${r.map(e=>`<p>${P(e)}</p>`).join(``)}</div>`:``}
    ${dr(e,a,n)}
    <div>${e.ids.map(e=>`<button class="jr-item" data-j-remove="${e}" aria-label="從${g[t]}移除${b[e]}">${b[e]} ×</button>`).join(``)||`<p class="hint">到「探索科目」加科。</p>`}</div>
    <label class="plan-field">數學延伸部分<select data-j-ext="${t}">${ar({"":`暫不選讀`,...l},e.ext)}</select></label>
    ${i.length?`<div class="jr-slots"><b>${n?`按校本表編排`:`按學校選科表填欄次`}</b>
      ${i.map(r=>`<label><span>${b[r]??r}</span>
        <select data-j-block="${r}" aria-label="${g[t]} ${b[r]??r} 選科欄">${ar(n?Object.fromEntries((n.slots[r]||[`closed`]).map(e=>[e,x[e]])):x,e.blocks[r]||``)}</select></label>`).join(``)}</div>
      ${r.length?``:`<div role="status" class="jr-warning"><p>未見同欄重複。仍須核對學校的開科、時段及學額。</p></div>`}
      ${n?`<button class="path-text" data-j-arrange="${t}">自動重排欄次</button>`:``}`:``}
    </article>`}function ti(e){let n=ee(e.plans),r=e.plans.every(e=>!e.ids.length&&!e.ext),i=e.plans.map(t=>T(t,e.school)),{message:a,steps:o}=t(i,e.plans[0].ids.length>0,e.choosing),s=e.choosing?``:`<button class="path-text" data-j-jump>按目標課程試排 →</button>`;return`<h3>比較首選和後備</h3>
    ${e.grade===3?`<section class="study-step" data-next-steps="plan"><strong>下一步 · ${a}</strong>
      <div class="student-help">${o.map((e,t)=>`<button class="${t===0?`cta`:`back`} small" data-plan-guide="${e}">${[`揀首選`,`核對欄次`,`排後備`,`看升學方向`,`向老師確認`][e]}</button>`).join(``)}
      ${s}</div></section>`:``}
    <p>這是練習，不會向學校提交志願。<br>${e.school?`已按校本表排欄，如要試其他時段，可手動改選。`:`對照學校選科表逐科填欄。X1 即第 1 欄。也可用校本表自動排欄。`}</p>
    ${e.grade===3?``:`<div class="plan-row">${s}</div>`}
    ${r?`<button class="outline small" data-j-example>試用例子 · 生物配化學或經濟</button>`:``}
    <details data-j-maths><summary>M1 還是 M2？</summary>${e.choosing?z:or}</details>
    <div class="plan-grid">${e.plans.map((t,n)=>ei(t,n,e.school)).join(``)}</div>
    ${e.school&&e.plans[0].ids.length?`<button class="outline small" data-j-backup>根據首選試排後備</button><div data-j-backup-options></div>`:``}
    ${n?`<div class="plan-note" data-j-diff><b>兩邊都選了</b>　${Z(n.common)||`沒有相同科目`}
      <p>${!n.onlyFirst.length&&!n.onlySecond.length?`組合選科相同，可再看時段有沒有不同。`:`只在首選　`+(Z(n.onlyFirst)||`無`)+`<br>只在後備　`+(Z(n.onlySecond)||`無`)}</p></div>`:``}
    ${e.choosing?``:`<section class="jr-analysis" data-j-analysis></section>
    <section class="jr-reference">
      <h3>大專課程會指定選修科嗎？</h3>
      <p><b>以下是 2027/28 學年聯招例子。</b> 例如 2026/27 年讀中三的同學，正常進度是 2030 年考 DSE，屆時要求可能改變。現階段先了解科目，報名前再看當屆公布。</p>
      <p class="hint">「指定」是課程列出的條件，「優先考慮」和「計分比重較高」則各有不同意思。這裏只比對選修科名稱及數目，未核對成績、加權、面試或其他要求。</p>
      <div class="plan-row">${[[`JS1801`,`獸醫`],[`JS4733`,`數學與信息工程`],[`JS3648`,`護理`]].map(([e,t])=>`<button class="outline small" data-j-example-course="${e}">${t}</button>`).join(``)}</div>
      <label class="plan-field">搜尋聯招例子<input type="search" id="jr-course-search" maxlength="80" value="${P(e.courseQuery)}" placeholder="輸入 JS 編號、院校或課程"></label>
      <label class="plan-field"><span data-j-course-count></span><select id="jr-course"></select></label>
      <div data-j-reference aria-live="polite"></div>
    </section>`}
    <details class="jr-tasks" open><summary>帶去問老師的四個問題 <span data-j-progress>${e.checks.length} / 4</span></summary>
      ${X.map((t,n)=>`<label><input type="checkbox" data-j-check="${n}" ${e.checks.includes(n)?`checked`:``}>${t}</label>`).join(``)}
    </details>
    <div class="plan-row"><button class="outline small" data-j-print>列印選科討論表</button>
      <small>只印出兩個組合、欄次和討論問題，可在列印視窗另存為 PDF。</small></div>`}function ni(e){let t=document.createElement(`article`);t.className=`lesson-print jr-print`,t.innerHTML=`<h1>面試見　初中選科討論表</h1>
    <p>用這張表與家長和老師商量。實際選科請按學校最新的選科表辦理。</p>
    ${e.plans.map((t,n)=>{let r=[...t.ids,...t.ext?[t.ext]:[]];return`<h2>${g[n]}組合</h2>
        <p>${r.map(e=>(l[e]??b[e])+`（`+x[t.blocks[e]||``]+`）`).join(`　`)||`尚未選科，可在下方寫出想試的組合。`}</p>
        ${f(t,e.school).map(e=>`<p>留意　${e}</p>`).join(``)}
        <div>我想保留哪一科？哪次活動或功課令我想繼續讀？</div>`}).join(``)}
    <h2>向老師確認</h2>
    ${X.map((t,n)=>`<p>${e.checks.includes(n)?`已問`:`待問`}　${t}</p>`).join(``)}
    <h2>下一步</h2><div>我還想了解甚麼？可以找誰幫忙？幾時跟進？</div>`,N(t)}function ri(t,n){let r=n.state.junior??=d(),{choosing:i}=n,a=()=>({...r,grade:n.visit.taskMode??3,choosing:i});if(i&&r.step===`intro`&&v(r,`pick`),i&&location.hash.startsWith(`#school=`)&&r.schoolHash!==location.hash){r.schoolHash=location.hash;try{r.school=o(location.hash),r.gridDraft=null,r.gridNotice=``,r.offered=!1,r.plans.forEach(e=>m(e,r.school)),r.linkNotice=`從分享連結載入，請先核對本屆校方通告。`}catch{r.linkNotice=`分享連結無效，`+(r.school?`仍沿用原來的選科表。`:`未有套用。`)+`請向老師索取新連結。`}}let s=e=>t.querySelector(e),c=e=>t.querySelectorAll(e),l,u=i?r.pair??=[]:n.visit.pair??=[];function f(){let e=s(`[data-swap-activity]`);e&&(e.previousElementSibling.hidden=!1,e.remove())}function ee(e,t){f();let n=document.createElement(`div`);n.className=`student-help`,n.dataset.swapActivity=t,n.textContent=`已揀兩科，要換走哪一科？`;for(let[e,i]of u.entries())j(n,b[i],()=>{u[e]=t,r.step===`activity`?S():L(`activity`),M(s(`[data-j-pair] h3`))});j(n,`取消`,()=>{f(),e.focus()}),e.hidden=!0,e.after(n),n.querySelector(`button`).focus()}function S(){let e=s(`[data-j-pair]`);if(!e)return;f();for(let e of c(`[data-pair-id]`)){let t=u.includes(e.dataset.pairId);e.disabled=!i&&!t&&u.length===2,e.setAttribute(`aria-pressed`,String(t)),e.textContent=t?`取消對照`:i&&u.length===2?`換入對照`:`加入對照`,e.setAttribute(`aria-label`,e.textContent+` · `+b[e.dataset.pairId])}if(e.hidden=!u.length,!u.length){e.replaceChildren();return}let t=(e,t)=>`<div class="pair-line"><strong>${e}</strong>${u.map(e=>`<p><b>${b[e]}</b>　${P(t(i?B(e):D[e]))}</p>`).join(``)}</div>`;e.innerHTML=`<h3 tabindex="-1">活動對照 · ${u.length}/2</h3>
      <div class="student-help">${u.map(e=>`<button class="back small" data-pair-remove="${e}">換走${b[e]}</button>`).join(``)}</div>
      ${u.length===1?`<p>再揀一科。改搜尋詞會保留已選活動。</p>`:i?de(u,t):t(`試做甚麼`,e=>e.tryIt)+t(`喜歡哪種學習方式`,e=>e.interest)+t(`探索方向`,e=>e.areas?.join(`、`)||e.learn)+`<p>哪份工作會用到剛才試的技巧？</p>
        <div class="student-help" data-next-steps="pair">
          ${u.map(e=>lr(e,b[e]+` · `)).join(``)}
          <button class="outline recovery" data-pair-more="both">${u.every(e=>D[e].areas)?`兩科都想了解`:`按興趣探索課程`}</button>
        </div>
        <details><summary>分開看每科的升學方向</summary>
          <div class="student-help">${u.map(e=>D[e].areas?`<button class="outline recovery" data-pair-more="${e}">了解${b[e]}</button>`:J(D[e].url,b[e]+`官方資料`)).join(``)}</div>
        </details>
        <p class="hint">職業只供探索。這裏不會改動首選和後備。</p>
        <button class="back small" data-pair-clear>重新揀兩科</button>`}
      `}function C(e,t=``){let n={search:r.search,area:r.area,group:r.group,offered:r.offered};r.search=s(`#jr-query`).value=e,(i&&!e&&!t||t&&!$(a()).some(e=>e.id===t))&&(r.area=r.group=s(`#jr-area`).value=s(`#jr-group`).value=``,r.offered=!1,s(`[data-j-offered]`)&&(s(`[data-j-offered]`).checked=!1));let o=Object.keys(n).some(e=>n[e]!==r[e]);E(!i||o?n:void 0);let c=t&&s(`[data-j-subject="${t}"] .jr-try`)||s(`[data-j-count]`);c.tabIndex=-1,M(c)}function w(){let e=s(`[data-j-basket]`);e.hidden=!r.plans.some(e=>e.ids.length),e.innerHTML=r.plans.map((e,t)=>`<div><b>${g[t]} ${e.ids.length}/3</b>　${Z(e.ids)||`尚未選科`}</div>`).join(``);for(let e of c(`[data-j-add]`)){let t=Number(e.dataset.jPlan),n=r.plans[t].ids.includes(e.dataset.jAdd);e.setAttribute(`aria-pressed`,String(n)),e.textContent=(n?`✓ 已加`:`＋ 加入`)+g[t]}}function E(e){let t=s(`[data-j-help]`);t.replaceChildren();let o=s(`[data-j-count]`);function l(e,t){Object.assign(r,e),s(`#jr-query`).value=r.search,s(`#jr-area`).value=r.area,s(`#jr-group`).value=r.group,s(`[data-j-offered]`)&&(s(`[data-j-offered]`).checked=r.offered),E(t),M(o)}let u=a(),d=$(u),{text:f,activity:p,job:m,negative:h}=ne(r.search),g=i?p:f===`畫畫`?null:p??m;o.textContent=h?i?`請直接輸入想試的活動或科目。`:re:d.length+` 個選項`+(g&&!i?` · 按「`+g.label+`」探索，並非必修科目`:``),s(`[data-j-all]`).hidden=!r.search&&!r.area&&!r.group&&!r.offered,s(`.jr-more summary`).textContent=r.area||r.group?`已篩選 · `+[r.area,r.group].filter(Boolean).join(`、`):`按興趣或學習領域篩選`,s(`[data-j-cards]`).before(s(`[data-j-message]`)),s(`[data-j-message]`).textContent=``;let _=u.grade===1||r.step===`activity`,v=_&&!r.search&&!r.group&&!r.area&&!r.offered&&!n.visit.showAll;if(_){if(!i)s(`[data-j-topics]`).hidden=!!r.search;else for(let e of c(`[data-j-topic]`))e.setAttribute(`aria-pressed`,String(e.dataset.jTopic===r.search));v&&(o.textContent=`先試 3 個活動`,j(t,`查看全部 `+d.length+` 個選項`,()=>{n.visit.showAll=!0,E(),M(o)}))}let y=v?d.filter(e=>[`bio`,`art`,`clit`].includes(e.id)):d;if(s(`[data-j-cards]`).innerHTML=y.map(e=>ur(u,e.id,e.label)).join(``),e&&(i||(o.textContent+=r.search?` · 已改用「`+r.search+`」`:` · 已清除關鍵字`),j(t,`復原搜尋`,()=>l(e))),!d.length){let e={search:r.search,area:r.area,group:r.group},n=e=>$({...u,search:e}).length,i=ie(r.search,n),a=h?[]:[...new Set([i,`做實驗`,`畫畫`,`電腦科`,`煮嘢食`].filter(e=>e&&n(e)))].slice(0,3);if(a.length){o.textContent+=` · 試另一個活動，保留篩選`;for(let n of a)j(t,`試搜「`+n+`」`,()=>l({search:n},e))}else r.search&&n(``)&&j(t,`只清除關鍵字`,()=>l({search:``},e));j(t,`返回修改關鍵字`,()=>M(s(`#jr-query`))),s(`[data-j-cards]`).innerHTML=`<p>找不到科目。可修改關鍵字，或按「清除篩選」再揀。</p>`}w(),S()}function O(){let e=l.find(e=>e.code===r.target),t=s(`[data-j-reference]`);for(let e of c(`[data-j-example-course]`))e.setAttribute(`aria-pressed`,String(e.dataset.jExampleCourse===r.target));if(!e){t.innerHTML=`<p>這個名錄沒有可比對的例子。請換個關鍵字或查閱院校公告，不能據此推斷沒有指定科目。</p>`;return}let n=r.plans.map(t=>G(e,t));t.innerHTML=`<h4>${P(e.code)} · ${P(e.title)}</h4>
      <p>${P(e.institution)}　${J(n[0].url,`聯招原文`)}</p>
      <p><b>選修條件</b>　${P(n[0].requirement)}</p>
      <div class="plan-grid">${n.map((e,t)=>function(e,t,n,r){let i=!!(t.ids.length||t.ext),a=T(t,n).status===`blocked`?e.explanation.replaceAll(`已選齊列出的科目組合。`,`只看科名可涵蓋要求，請先解決校內限制。`):e.explanation;return`<div class="plan-note" data-j-result="${e.status}">
    <b>${g[r]}</b>${nn(t,n)}
    <p><strong>課程 · ${tn(e,i)}</strong><br>${P(a)}</p></div>`}(e,r.plans[t],r.school,t)).join(``)}</div>
      <div class="plan-row">
        ${g.map((e,t)=>`<button class="outline small" data-j-suggest="${t}">按目標試排${e}</button>`).join(``)}
        <button class="path-text" data-j-course-detail="${e.index}">查看課程詳情及要求</button></div>
      <div data-j-proposals></div>`}function k(){l??=n.rows.filter(e=>I(e)).sort((e,t)=>e.code.localeCompare(t.code));let e=ae(r.courseQuery),t=l.filter(t=>ce(t,e));t.some(e=>e.code===r.target)||(r.target=t[0]?.code??``),s(`#jr-course`).innerHTML=t.map(e=>Q(e.code,e.code+` · `+e.title+` · `+e.institution,r.target)).join(``)||`<option>未有結果</option>`,s(`#jr-course`).disabled=!t.length,s(`[data-j-course-count]`).textContent=`選擇課程 · `+t.length+` 個例子 `+(oe(e)||se(e)),O()}function A(e){r.target=e,r.courseQuery=s(`#jr-course-search`).value=``,k(),s(`#jr-course`).focus({preventScroll:!0}),s(`.jr-reference`).scrollIntoView({block:`start`})}function N(e,t){r.plans[e]=t,F(),s(`[data-j-ext="${e}"]`).focus({preventScroll:!0}),s(`[data-j-combination="${e}"]`).scrollIntoView({block:`start`})}function F(){let e=r.step===`pick`||r.step===`activity`;t.innerHTML=`<div class="junior${i?` jr-choice`:``}">
      <div class="jr-steps" role="group" aria-label="${i?`選科與興趣探索`:`初中選科步驟`}">${Object.entries(i?le:tr).map(([e,t],n)=>`<button type="button" data-j-step="${e}" ${r.step===e?`aria-current="step"`:``}>${i?``:`<span>${n+1}</span>`}${t}</button>`).join(``)}</div>
      ${r.school||r.linkNotice?`<aside class="jr-school-status" role="status"><span>${P(r.linkNotice||``)}
      ${r.school?`已套用校本表 · ${r.school.min===r.school.max?r.school.min:r.school.min+` 至 `+r.school.max} 科，M1／M2 另計。`:``}</span>
      </aside>`:``}
      <div class="jr-page">${r.step===`intro`?sr():e?cr(a(),n.visit.taskMode,n.fairGame):r.step===`school`?tt(r):ti(a())}</div>
      <div class="jr-foot">${i?`<small>重載後會清除選科紀錄。可在「比較組合」列印或另存 PDF。</small>`:`<small>${n.store.shared?`共用模式下選科練習只留在本分頁。`:`可在生涯檔案保存選科組合，未保存的選擇會在重載後清除。`}資料整理於 2026 年 12 月。</small>
      <button class="outline small" data-j-portfolio>生涯檔案</button>`}
      <button class="back small" data-j-reset>重設選科練習</button>
      ${n.store.shared?`<button class="outline small" data-j-handover>清除資料並交機</button>`:``}</div></div>`;let o=t.closest(`dialog`);t.style.setProperty(`--jr-sticky-top`,Math.ceil(o.querySelector(`.dialog-head`).getBoundingClientRect().height)+`px`),e&&E(),r.step===`school`&&at(t,r,F,L),r.step===`compare`&&!i&&(k(),ln(s(`[data-j-analysis]`),l,r,A))}function L(e){i?(n.rememberChoice(),v(r,e)):r.step=e,F(),s(`.jr-steps [aria-current]`).focus({preventScroll:!0}),t.closest(`dialog`).scrollTop=0}function R(e){n.rememberChoice(),v(r,`pick`),Object.assign(r,{search:b[e],area:``,group:``}),r.school?.slots[e]||(r.offered=!1),F();let t=s(`[data-j-subject="${e}"] h4`);t&&(t.tabIndex=-1,M(t))}function z(e,n,r){let i=e.getBoundingClientRect().top,a=s(`[data-j-maths]`)?.open,o=s(`.jr-tasks`)?.open;n(),F(),a&&(s(`[data-j-maths]`).open=!0),o===!1&&(s(`.jr-tasks`).open=!1);let c=s(r);c.focus({preventScroll:!0}),t.closest(`dialog`).scrollTop+=c.getBoundingClientRect().top-i}if(t.oninput=({target:e})=>{e.id===`jr-query`&&(r.search=e.value,E()),e.id===`jr-course-search`&&(r.courseQuery=e.value,k())},t.onchange=({target:e})=>{let t=e.dataset;if(t.replace&&(e.closest(`details`).querySelector(`[data-swap]`).disabled=!e.value),t.jOffered!==void 0&&(r.offered=e.checked,E()),(e.id===`jr-area`||e.id===`jr-group`)&&(r.area=s(`#jr-area`).value,r.group=s(`#jr-group`).value,E()),e.id===`jr-course`&&(r.target=e.value,O()),t.jExt!==void 0&&z(e,()=>{_(r.plans[t.jExt],e.value),m(r.plans[t.jExt],r.school)},`[data-j-ext="${t.jExt}"]`),t.jBlock){let n=e.closest(`[data-j-combination]`).dataset.jCombination,i=r.plans[n],a=t.jBlock,o=i.blocks[a]||``,c=`[data-j-combination="${n}"] [data-j-block="${a}"]`;z(e,()=>p(i,a,e.value),c);let l=s(c),u=document.createElement(`div`);u.className=`student-help`;let d=document.createElement(`span`);d.setAttribute(`role`,`status`),u.append(d),l.closest(`label`).after(u),d.textContent=(b[a]??a)+`已改為「`+x[l.value]+`」。`+(l.closest(`[data-j-combination]`).querySelector(`[data-j-locate]`)?`仍有同欄科目。`:``),j(u,`復原欄次`,()=>z(l,()=>p(i,a,o),c))}t.jCheck!==void 0&&(r.checks=[...c(`[data-j-check]:checked`)].map(e=>Number(e.dataset.jCheck)),s(`[data-j-progress]`).textContent=r.checks.length+` / `+X.length)},t.onclick=o=>{let c=o.target.closest(`button`);if(!c)return;let f=c.dataset;if(i&&f.pickSubject)return R(f.pickSubject);let p=f.trySubject||f.pairId;if(i&&p&&u.length===2&&!u.includes(p))return ee(c,p);if(i&&f.trySubject){let e=f.trySubject;return u.includes(e)||u.push(e),L(`activity`),u.length===2?M(s(`[data-j-pair] h3`)):(n.visit.showAll=!0,C(``,e))}if(f.jRole)return n.openRole(null,e[f.jRole]);if(f.jRelated)return C(b[f.jRelated],f.jRelated);if(f.jStart!==void 0)return C(`畫畫`,`art`);if(f.jTopic||f.jAgain!==void 0)return f.jAgain!==void 0||f.jTopic===`我仲未知道`?(n.visit.showAll=!1,C(``),f.jAgain===void 0?void 0:M(s(`[data-j-topics] button`))):C(f.jTopic);if(f.pairMore){let e=f.pairMore===`both`?u:[f.pairMore],t=[...new Set(e.flatMap(e=>D[e].areas||[]))];return t.length?n.exploreAreas(t):n.openMatch(``)}if(f.pairId||f.pairRemove||f.pairClear!==void 0){let e=f.pairId||f.pairRemove;if(e?u.includes(e)?u.splice(u.indexOf(e),1):u.length<2&&u.push(e):u.length=0,S(),u.length===2)return M(s(`[data-j-pair] h3`));if(!f.pairId)return M(s(`#jr-query`));i||(c.textContent=u.includes(e)?`已揀一科，再揀一科`:`加入對照`),M(c)}else{if(f.planGuide!==void 0){let e=Number(f.planGuide);if(e===4)return s(`.jr-tasks`).open=!0,M(s(`.jr-tasks summary`));if(e===0||e===2&&!r.plans[1].ids.length){L(`pick`);let t=s(`[data-j-message]`);return t.textContent=e===0?`在科目卡按「加入首選」。`:`在科目卡按「加入後備」。`,t.tabIndex=-1,M(t)}let t=s(e===3?`[data-j-analysis]`:`[data-j-combination="${e-1}"]`),n=t.querySelector(`[data-j-locate], [data-j-block]`)||t.querySelector(`h3,h4`)||t;return n.matches(`button,select`)||(n.tabIndex=-1),M(n)}if(f.moveId){let e=c.closest(`[data-j-combination]`).querySelector(`[data-j-block="${f.moveId}"]`),t=e.closest(`[data-j-combination]`).dataset.jCombination;y(r.plans[t],f.moveId,r.school).includes(f.slot)&&(e.value=f.slot,e.dispatchEvent(new Event(`change`,{bubbles:!0})),M(s(`[data-j-combination="${t}"] [data-j-block="${f.moveId}"]`)))}else{if(f.swap){let e=c.closest(`[data-j-combination]`).dataset.jCombination,t=r.plans[e],n=f.swap,i=c.closest(`details`).querySelector(`select`).value;if(!te(t,n,r.school).includes(i))return;let a={ids:[...t.ids],blocks:{...t.blocks}};t.ids.splice(t.ids.indexOf(n),1,i),delete t.blocks[n],r.school&&(t.blocks[i]=y(t,i,r.school)[0]),F();let o=s(`[data-j-combination="${e}"]`),l=document.createElement(`div`);return l.className=`student-help`,l.tabIndex=-1,l.textContent=b[n]+`已換為`+b[i]+`。`+(r.school?`按校本表排到`+x[t.blocks[i]]+`。`:`請核對新科目的欄次。`),o.querySelector(`h4`).after(l),j(l,`復原換科`,()=>{Object.assign(t,a),F(),M(s(`[data-j-combination="${e}"] [data-j-block="${n}"]`))}),M(l)}if(f.jLocate)return M(c.closest(`[data-j-combination]`).querySelector(`[data-j-block="${f.jLocate}"]`));if(f.jPrint!==void 0)return ni(r);if(f.jStep)f.jStep===r.step?t.closest(`dialog`).scrollTop=0:L(f.jStep);else{if(f.jPortfolio!==void 0)return n.openPortfolio();if(f.jJump!==void 0)s(`#jr-course-search`).focus({preventScroll:!0}),s(`.jr-reference`).scrollIntoView({block:`start`});else{if(f.jArrange!==void 0)return z(c,()=>m(r.plans[f.jArrange],r.school),`[data-j-arrange="${f.jArrange}"]`);if(f.jBackup!==void 0)return dn(s(`[data-j-backup-options]`),r,0,null,N);if(f.jSuggest!==void 0)return dn(s(`[data-j-proposals]`),r,Number(f.jSuggest),l.find(e=>e.code===r.target),N);if(f.jActivityMode!==void 0)n.visit.taskMode=n.visit.taskMode===1?2:1,L(`pick`),s(`[data-j-activity-mode]`).focus();else{if(f.jGrade===`1`||f.jGrade===`2`||f.jGrade===`3`&&!n.grade&&!n.isTeacher)return n.exploreYear(Number(f.jGrade));if(f.jGrade)return z(c,()=>{r.grade=Number(f.jGrade),n.changeJuniorGrade(r.grade)},`[data-j-grade="${f.jGrade}"]`);if(f.jAll!==void 0&&(r.offered=!1,s(`[data-j-offered]`)&&(s(`[data-j-offered]`).checked=!1),r.area=r.group=r.search=s(`#jr-area`).value=s(`#jr-group`).value=s(`#jr-query`).value=``,E(),s(`#jr-query`).focus()),f.jAdd){let e=h(r.plans[f.jPlan],f.jAdd);e.startsWith(`已加入`)&&r.school&&(r.school.slots[f.jAdd]||(e+=`這份校本表未開辦此科，請另選科目或向老師確認。`),r.plans[f.jPlan].ids.length>r.school.max&&(e+=`已超出校本科數限制，請調整組合。`)),m(r.plans[f.jPlan],r.school);let n=c.getBoundingClientRect().top;w();let i=s(`[data-j-message]`);c.closest(`.jr-actions`).after(i),i.textContent=g[f.jPlan]+`組合　`+e,a().grade===3&&r.plans[f.jPlan].ids.length&&j(i,`下一步 · 查欄次`,()=>{L(`compare`);let e=s(`[data-j-combination="${f.jPlan}"]`);M(e.querySelector(`[data-j-locate], [data-j-block]`))}),t.closest(`dialog`).scrollTop+=c.getBoundingClientRect().top-n}if(f.jExplore)return n.exploreAreas(D[f.jExplore].areas);if(f.jRemove){let e=c.closest(`[data-j-combination]`).dataset.jCombination;z(c,()=>{h(r.plans[e],f.jRemove),m(r.plans[e],r.school)},`[data-j-combination="${e}"] :is([data-j-remove],[data-j-ext])`)}if(f.jExample!==void 0&&(r.plans[0].ids=[`bio`,`chem`],r.plans[1].ids=[`bio`,`econ`],r.plans.forEach(e=>m(e,r.school)),i||(r.target=`JS1801`,r.courseQuery=``),F(),s(`[data-j-combination] [data-j-remove]`).focus()),f.jExampleCourse&&(r.target=f.jExampleCourse,r.courseQuery=s(`#jr-course-search`).value=``,k(),s(`[data-j-reference]`).scrollIntoView({block:`nearest`})),f.jCourseDetail)return n.openCourse(Number(f.jCourseDetail));if(f.jHandover!==void 0&&n.store.shared)return n.handover();f.jReset!==void 0&&confirm(`清除兩個選科組合、選科篩選、未套用的草稿和問題清單？已套用的校本表會保留。`)&&(u.length=0,n.visit.showAll=!1,delete r.filters,Object.assign(r,d(),{grade:n.grade&&n.grade<=3?r.grade:3,school:r.school,gridDraft:null,gridNotice:``}),L(i?`pick`:`intro`),n.resetChoice())}}}}}},i&&n.state.fromFair){let e=n.state.fromFair;delete n.state.fromFair,R(e)}else F()}export{ri as renderJunior};