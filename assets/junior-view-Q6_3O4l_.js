import{i as e,n as t,r as n}from"./next-steps-D4pBbUZw.js";/* empty css                   */import{T as r,w as i}from"./course-library-Dt33eECU.js";import{n as a,r as o,t as s}from"./student-help-vpAh54hm.js";import{a as c}from"./classroom-CE178Zsu.js";import{t as l}from"./subject-guide-BzmQ8AhW.js";import{n as u}from"./interview-view-Br8x1CGL.js";import{c as d,l as f,r as p,s as m}from"./catalogue-search-D-J43Dou.js";import{i as h,n as g,r as _,t as v}from"./junior-subjects-QlWMSb9q.js";import{C as y,S as b,_ as x,a as S,b as C,c as w,d as ee,f as T,g as E,h as D,i as O,l as k,m as te,n as A,p as ne,s as j,t as M,u as N,v as P,w as F,x as re,y as I}from"./junior-plan-C8Fxg6NH.js";import{t as L}from"./preload-helper-R788qrqa.js";import{t as R}from"./junior-reference-fK75dRNb.js";var z=(e,t,n)=>`<label class="plan-field">${t}
  <select name="${e}">${[1,2,3].map(e=>`<option value="${e}" ${e===n?`selected`:``}>${e} 科</option>`).join(``)}</select></label>`,B=e=>O[e]||T[e],ie=e=>e===`other`?`獨立`:`X`+e,V=()=>({version:1,min:2,max:3,slots:{}});function ae(e){let{school:t}=e,n=e.gridDraft??t??V();return`<h3>校本選科表</h3>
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
      <div class="plan-dates">${z(`min`,`最少選修`,n.min)}${z(`max`,`最多選修`,n.max)}</div>
      <p class="hint">M1、M2 另計，不佔上述科數，最多選一個。如會佔用選科時段，請在下方勾選相應欄次。</p>
      <div data-grid-notice role="status" tabindex="-1">${u(e.gridNotice??(e.gridDraft?`草稿未套用。`:``))}</div>
      <div class="jr-grid-cells">
        ${y.map(e=>`<fieldset data-grid-id="${e}"><legend>${B(e)}</legend><div>
          ${F.map(t=>`<label><input type="checkbox" name="${e}" value="${t}" aria-label="${B(e)} ${M[t]}" ${n.slots[e]?.includes(t)?`checked`:``}>
            <span>${ie(t)}</span></label>`).join(``)}</div></fieldset>`).join(``)}
      </div>
      <div class="jr-apply"><button class="cta small" type="submit">套用並安排欄次</button></div>
    </form>`}function oe(e){let t=new FormData(e),n=V();n.min=Number(t.get(`min`)),n.max=Number(t.get(`max`));for(let e of y)t.has(e)&&(n.slots[e]=t.getAll(e));return n}function se(e){let t=document.createElement(`a`);t.download=`school-subjects.json`,t.href=URL.createObjectURL(new Blob([JSON.stringify(C(e),null,2)],{type:`application/json`})),t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)}async function ce(e,t){let n=b(e,location.href);t.innerHTML=`<label class="plan-field">共用入口 · 學生開啟後載入這份選科表
    <input type="text" readonly value="${u(n)}"></label>
    <button class="outline small" data-grid-action="copy">複製連結</button><span role="status"></span>
    ${[`127.0.0.1`,`localhost`,`[::1]`].includes(location.hostname)?`<p>本機預覽連結只可在這部機使用。在正式網站上建立連結才可跨裝置分享。</p>`:``}
    <div class="jr-grid-qr">正在產生 QR 碼…</div>`;let r=t.querySelector(`.jr-grid-qr`);try{let{qrSvg:e}=await L(async()=>{let{qrSvg:e}=await import(`./classroom-qr-DqGh0wLE.js`);return{qrSvg:e}},[],import.meta.url);r.innerHTML=e(n),r.querySelector(`svg`).setAttribute(`aria-label`,`掃描開啟校本選科表`)}catch{r.textContent=`未能產生 QR 碼，請使用上方連結。`}}function le(e,t,n,r){let i=e.querySelector(`.jr-grid-editor`),a=e.querySelector(`[data-grid-input]`),o=e.querySelector(`[data-grid-notice]`),s=e.querySelector(`[data-grid-share]`),c=e.querySelector(`[data-grid-query]`);function l(){let e=c.value.trim().normalize(`NFKC`).toLowerCase(),n=0;for(let t of i.querySelectorAll(`[data-grid-id]`)){let r=t.dataset.gridId;t.hidden=!(B(r)+` `+r).toLowerCase().includes(e),t.hidden||n++}o.textContent=e?n?`只顯示 ${n} 個選項，其他欄次會保留。`:`未找到科目，請縮短關鍵字或顯示全部。`:t.gridNotice||``}c.oninput=l,e.querySelector(`[data-grid-all]`).onclick=()=>{c.value=``,l(),c.focus()};function u(e){o.textContent=t.gridNotice=e,o.focus()}function d(r,i){t.gridDraft=r,t.gridNotice=i,n(),e.querySelector(`[data-grid-notice]`).focus()}i.addEventListener(`input`,()=>{t.gridDraft=oe(i),o.textContent=t.gridNotice=`草稿未套用，請按「套用並安排欄次」。`}),i.onsubmit=e=>{e.preventDefault();try{let e=C(oe(i));if(t.plans.some(e=>Object.keys(e.blocks).length)&&!confirm(`套用後會重新安排兩個組合的欄次，已選科目會保留。繼續？`))return;t.school=e,t.offered=!1,t.gridDraft=null,t.gridNotice=`已套用選科表。`,t.linkNotice=``,t.plans.forEach(t=>D(t,e)),r(`compare`)}catch(e){u(e.message)}},a.onchange=async()=>{let e=a.files?.[0];if(e){a.value=``;try{if(e.size>8192)throw Error();let n=C(JSON.parse(await e.text()));i.isConnected&&(!t.gridDraft||confirm(`以匯入的選科表取代草稿？`))&&d(n,`已讀取檔案。請核對科數及欄次，再按套用。`)}catch{i.isConnected&&u(`未能讀取。請使用本網站匯出、8 KB 以內且有效的校本選科表 JSON。`)}}},e.querySelectorAll(`[data-grid-action]`).forEach(e=>e.onclick=()=>{let r=e.dataset.gridAction;if(r===`import`)return a.click();if(r===`share`)return ce(t.school,s);if(r===`export`)return se(t.school);if(r===`off`)return confirm(`停用校本選科表及清除兩組欄次？保留所選科目。`)?(t.plans.forEach(e=>e.blocks={}),t.school=null,t.offered=!1,t.gridDraft=null,t.gridNotice=`已停用，現在可逐科手動填欄。`,t.linkNotice=``,n()):void 0;(!t.gridDraft||confirm(`取代未套用的草稿？`))&&(r===`example`&&d(x(),`已填入虛構示例，請按校方資料修改後再套用。`),r===`restore`&&d(null,`已還原。`),r===`clear`&&d(V(),`已清空草稿，請勾選開辦科目。`))}),s.onclick=async e=>{if(!e.target.closest(`[data-grid-action=copy]`))return;let t=s.querySelector(`input`),n=s.querySelector(`[role=status]`);try{await navigator.clipboard.writeText(t.value),n.textContent=` 已複製。`}catch{t.select(),n.textContent=` 已選取，請手動複製。`}}}var H={covered:`涵蓋指定科`,missing:`尚欠科目`,open:`不指定科目`,review:`需核對`},U=()=>({covered:0,missing:0,open:0,review:0,short:0}),ue=e=>e.ids.length||e.ext,de=e=>e.ids.some(e=>e===`apl`||e===`lang`);function W(e,t){let n=R(e,t.ids,t.ext);return n?de(t)&&!n.slotsFilled&&!n.conditional?{...n,status:`review`,explanation:`應用學習或其他語言是否獲認可，請向院校核實。只計可對照的科目時，`+n.explanation}:n:null}function et(e,t){let n=t.map(U),r=new Map,i=[],a=t.map(e=>!!ue(e)),o={loss:0,gain:0};for(let s of e){let e=t.map(e=>W(s,e));if(!e[0]||!e[1])continue;r.has(s.area)||r.set(s.area,{area:s.area,n:0,totals:t.map(U)});let c=r.get(s.area);c.n++;for(let[t,r]of e.entries())if(a[t])for(let e of[n[t],c.totals[t]])e[r.status]++,r.status===`open`&&!r.slotsFilled&&e.short++;let l=``;a.every(Boolean)&&(e[0].status===`covered`&&e[1].status===`missing`&&(l=`loss`),e[0].status===`missing`&&e[1].status===`covered`&&(l=`gain`),l&&o[l]++),i.push({row:s,info:e,change:l})}return{totals:n,fields:[...r.values()].sort((e,t)=>t.n-e.n),items:i,active:a,changes:o}}function tt(e,t){let n=e.ids.filter(e=>!t.ids.includes(e)),r=t.ids.filter(t=>!e.ids.includes(t)),i=e.ext!==t.ext;return{remove:n,add:r,ext:i,count:Math.max(n.length,r.length)+Number(i)}}function nt(e,t,n=null){let r=n?R(n):null;if(n&&(!r||r.conditional))return{review:!0,choices:[]};let i=[];for(let r of E(t,e.ids)){let a=tt(e,r);if(n||a.count){if(!t){for(let t of I(r))e.blocks[t]&&(r.blocks[t]=e.blocks[t]);if(P(r).status===`blocked`)continue}if(n){if(a.add.some(e=>e===`apl`||e===`lang`))continue;let e=W(n,r);if(!e.slotsFilled||e.status===`review`)continue}i.push({plan:r,change:a})}}return i.sort((t,n)=>t.change.count-n.change.count||Math.abs(t.plan.ids.length-e.ids.length)-Math.abs(n.plan.ids.length-e.ids.length)||Number(t.change.ext)-Number(n.change.ext)||t.change.remove.length-n.change.remove.length),{review:!1,choices:i.slice(0,3)}}var rt=e=>T[e]||e,G=e=>e.map(rt).join(`、`),it=Object.keys(H),at=(e,t)=>t?H[e.status]+(e.status===`open`&&!e.slotsFilled?` · 科數不足`:``):`尚未選科`,ot=(e,t)=>{let n=P(e,t);return`<div class="jr-fit" data-j-fit="${n.status}">校內 · ${n.message}</div>`},st=(e,t)=>t?`<div class="jr-counters">${it.map(t=>`<span><b>${e[t]}</b>${H[t]}</span>`).join(``)}</div>
  ${e.short?`<small>不指定科目中有 ${e.short} 個例子尚欠認可選修科數目。</small>`:``}`:`<p>加入科目後即可查看這個組合的統計。</p>`;function ct(e){return`<details data-j-chart><summary>按學科範疇查看 · ${e.fields.length} 個範疇</summary>
    <p class="hint">長條只表示涵蓋指定科的課程數佔該範疇的比例。另列不指定科目、尚欠科目及需核對數目，可按範疇查看明細。</p>
    ${e.fields.map(t=>`<div class="jr-field">
      <button class="path-text" data-j-field="${u(t.area)}">${u(t.area)} · ${t.n} 個 →</button>
      ${t.totals.map((n,r)=>e.active[r]?`<div><b>${w[r]}</b>
        <progress aria-label="${u(t.area)}${w[r]}涵蓋指定科" value="${n.covered}" max="${t.n}"></progress>
        <span>${n.covered} / ${t.n}</span></div>
        <small>不指定 ${n.open}　尚欠 ${n.missing}　核對 ${n.review}</small>`:``).join(``)}
      </div>`).join(``)}</details>`}function lt(e){return`<option value="all">全部課程</option>
    ${e.active.every(Boolean)?`<option value="changed">轉科後有變化</option>
      <option value="loss">由涵蓋變尚欠</option><option value="gain">由尚欠變涵蓋</option>`:``}
    ${e.active.map((e,t)=>e?it.map(e=>`<option value="${t}-${e}">${w[t]} · ${H[e]}</option>`).join(``):``).join(``)}`}function ut(e,t,n){if(t&&e.row.area!==t)return!1;if(n===`all`)return!0;if(n===`changed`)return!!e.change;if(n===`gain`||n===`loss`)return e.change===n;let[r,i]=n.split(`-`);return e.info[r]?.status===i}function dt({row:e,info:t,change:n},r){return`<article><span>${u(e.code)} · ${u(e.institution)}${n?` · `+(n===`gain`?`後備新增涵蓋`:`後備不再涵蓋`):``}</span>
    <h4>${u(e.title)}</h4>
    <small>${u(t[0].requirement)}</small>
    <div>${t.map((e,t)=>`<span class="jr-chip">${w[t]} · ${at(e,r[t])}</span>`).join(``)}</div>
    <button class="path-text" data-j-target="${u(e.code)}">對照這個課程及試排選科 →</button></article>`}function en(e,t,n,r){if(!n.plans.some(e=>e.ids.length||e.ext)){e.innerHTML=`<p class='plan-note'>揀科後可一次比較全份名錄。也可先在下方選擇目標課程，試排選修組合。</p>`;return}let i=et(t,n.plans),{loss:a,gain:o}=i.changes;e.innerHTML=`<h3>兩種選法的出路</h3>
    <p>一次對照 ${i.items.length} 個 2027/28 聯招例子，按選修科名稱及數目分類。未計成績、加權、學額或面試。請按報考年度再核實。</p>
    <div class="plan-grid">${i.totals.map((e,t)=>`<article class="jr-total" data-j-total="${t}">
      <b>${w[t]}</b>　${G(I(n.plans[t]))}${ot(n.plans[t],n.school)}
      ${st(e,i.active[t])}</article>`).join(``)}</div>
    ${i.active.every(Boolean)?`<div class="jr-delta"><b>由首選轉到後備</b>
      <button class="outline small" data-j-shift="loss">${a} 個不再涵蓋</button>
      <button class="outline small" data-j-shift="gain">${o} 個新增涵蓋</button></div>`:``}
    <p class="hint">先核對「校內」欄次及科數，再看課程涵蓋情況；涵蓋指定科不代表校內一定可安排或符合所有入學要求。「不指定科目」仍有選修科數目要求。另有條件或需依賴應用學習、其他語言認可的例子列入「需核對」。轉科統計只比較明確的指定科變化，沒有把不指定或需核對計入。</p>
    ${ct(i)}
    <details data-j-list><summary>查看轉科影響及課程明細</summary>
      <div class="plan-dates">
        <label class="plan-field">學科範疇<select data-j-region><option value="">全部範疇</option>
          ${i.fields.map(e=>`<option>${u(e.area)}</option>`).join(``)}</select></label>
        <label class="plan-field">篩選結果<select data-j-scope>${lt(i)}</select></label>
      </div><p data-j-tally role="status" tabindex="-1"></p><div class="jr-list"></div>
      <div class="plan-row"><button class="outline small" data-j-prev>上一頁</button>
      <button class="outline small" data-j-next>下一頁</button></div>
    </details>`;let s=t=>e.querySelector(t),c=s(`[data-j-region]`),l=s(`[data-j-scope]`),d=s(`[data-j-list]`),f=s(`[data-j-prev]`),p=s(`[data-j-next]`),m=0;function h(e=!1){let t=i.items.filter(e=>ut(e,c.value,l.value)),n=t.length;s(`[data-j-tally]`).textContent=n?`共 ${n} 個 · 第 ${m+1} / ${Math.ceil(n/8)} 頁`:`沒有符合這組篩選的課程。`,s(`.jr-list`).innerHTML=t.slice(m*8,m*8+8).map(e=>dt(e,i.active)).join(``),f.disabled=!m,p.disabled=(m+1)*8>=n,e&&s(`[data-j-tally]`).focus({preventScroll:!0})}c.onchange=l.onchange=()=>{m=0,h()},e.onclick=e=>{let t=e.target.closest(`button`);if(!t)return;let{jShift:n,jField:i,jTarget:a}=t.dataset;if(a)return r(a);(n||i)&&(m=0,l.value=n||`all`,c.value=i||``,d.open=!0,h(!0),d.scrollIntoView({block:`start`})),(t===f||t===p)&&(m+=t===p?1:-1,h(!0))},h()}function tn(e,t){let n=[];return e.remove.length&&n.push(`移除`+G(e.remove)),e.add.length&&n.push(`加入`+G(e.add)),e.ext&&n.push(t.ext?`改選 `+t.ext:`取消數學延伸`),n.join(`，`)||`保留原科目`}function nn(e,t,n,r,i){let a=t.plans[n],o=r?n:1,{review:s,choices:c}=nt(a,t.school,r),l=r?`按 ${u(r.code)} 試排${w[n]}`:`由首選試排校本後備`,d=s?`此課程另有條件，請先核對上列要求及向院校查詢。`:`在現有科目和欄次下找不到合適方案。請檢查未開辦科目或向老師查詢其他時段。`;e.innerHTML=`<section tabindex="-1" class="jr-proposals"><h4>${l}</h4>
    ${c.length?`<p>${r?`只對照科名及認可科數。`:`只按校本選科表，未套用目標課程要求。`}
      ${t.school?`已按校本表排欄，學額及獨立安排需另查。`:`假設可選 2 至 3 科，新增科目的欄次待查。`}
      增、減或替換一科各計一次，改動數學延伸另計一次。下列為改動較少的例子，同分只列部分。</p>
      ${c.map(({plan:e,change:n},r)=>`<div class="jr-proposal"><div><b>${G(I(e))}</b>
        <p>${n.count} 次改動 · ${tn(n,e)}</p>
        ${I(e).sort().join(`|`)===I(t.plans[1-o]).sort().join(`|`)?`<small>與${w[1-o]}選科相同，請再考慮另一個組合。</small><br>`:``}
        <small>${I(e).map(t=>rt(t)+` `+M[e.blocks[t]||``]).join(` · `)}</small></div>
        <button class="outline small" data-j-adopt="${r}">用作${w[o]}</button></div>`).join(``)}`:`<p>${d}</p>`}
    </section>`,e.querySelector(`section`).focus(),e.onclick=e=>{let n=e.target.closest(`[data-j-adopt]`);n&&(!I(t.plans[o]).length||confirm(`以這個組合取代`+w[o]+`及欄次？`))&&i(o,c[Number(n.dataset.jAdopt)].plan)}}var rn=`https://lifeplanning.edb.gov.hk/tc/parents/junior-senior-secondary-level.html`,K=(e,t)=>`<a target="_blank" rel="noopener noreferrer" href="${u(e)}">${u(t)} ↗</a>`,an={intro:`選科入門`,pick:`探索科目`,compare:`比較組合`,school:`校本選科`},q={1:[`中一`,`找出喜歡的學習方式`,`回想最近一份做得投入的功課。你最享受搜集資料、動手做，還是向同學解釋？試做一個科目活動，記下想追問的問題。`],2:[`中二`,`試一試兩種不同的科目`,`同樣喜歡環保，可以做科學實驗，也可以用地圖研究社區。揀兩科各試一個活動，問老師借閱高中課本或功課，看看哪種練習你願意多做。`],3:[`中三`,`先揀喜歡的科目，再排後備`,`帶上學校的選科表，看看哪些科目能一起讀。試排首選和後備兩個組合，想想如果沒有獲派第一志願，你仍想保留哪一科。`]},on=Object.entries(l).filter(([e])=>Object.values(_).some(t=>t.areas.includes(e))),sn=[...h,{label:`其他選擇`,ids:[`apl`,`lang`]}],cn={bio:`biology 生物科 做實驗`,phy:`physics 物理科 做實驗`,chem:`chemistry 化學科 做實驗`,bafs:`bafs 會計 商科`,ict:`ict 電腦科 編程 寫程式 寫code 打機 遊戲`,geog:`geography 地理科`,chist:`中史`,history:`西史 世史`,econ:`econ economics 經濟科`,art:`va 美術 畫畫 繪畫 影相 攝影`,pe:`pe sport 做運動 打波 踢波`,health:`hmsc 護士 護理`,tourism:`ths 旅行`,clit:`中文文學`,elit:`英文文學`,design:`dat 做手工 模型`,living:`tl fashion 整衫`,food:`tl food 煮嘢食 煮食 烹飪 烘焙`,music:`唱歌 彈琴 樂器`,apl:`應用學習 乙類 apl`,lang:`其他語言 丙類 外語 lang`},J=[`學校會開哪些科？同一欄有沒有其他上課時段？`,`怎樣分配學額？哪些成績、志願次序或其他條件會影響分配？`,`M1／M2、應用學習或其他語言怎樣排課？會否與其他科目撞堂？`,`選科表幾時交？何時公布結果？改選或轉科有甚麼安排？`],Y=e=>e.map(e=>T[e]??e).join(`、`),X=(e,t,n)=>`<option value="${u(e)}" ${e===n?`selected`:``}>${u(t)}</option>`,ln=(e,t)=>Object.entries(e).map(([e,n])=>X(e,n,t)).join(``),Z=`<p>高中數學有必修部分。若想再深入，可按學校安排加讀一個延伸單元，成績分開列出。</p>
  <ul><li><b>M1 微積分與統計</b>　想用數據和概率解釋現象，例如比較兩組調查結果。</li>
  <li><b>M2 代數與微積分</b>　想由公式推理和證明，例如分析函數圖像的變化。</li></ul>
  <p>兩者同屬數學科。大學的一般要求、個別課程的指定科目和計分方法可有不同。${K(`https://www.edb.gov.hk/tc/curriculum-development/kla/ma/q-a.html`,`教育局數學科問答`)}</p>`;function un(e){let[,t,n]=q[e.grade];return`<div class="jr-lead">
    <div class="plan-row" role="group" aria-label="我就讀的年級">${Object.entries(q).map(([t,[n]])=>`<button class="outline small" data-j-grade="${t}" aria-pressed="${Number(t)===e.grade}">${n}</button>`).join(``)}</div>
    <div><h3>${t}</h3><p>${n}</p></div>
    </div>
    <div class="plan-row"><h3 class="jr-title">升中四要讀甚麼？</h3>
      <a class="jr-guide" href="./Junior-Subject-Guide.pdf" target="_blank" rel="noopener noreferrer">選科手冊及工作紙（PDF） ↗</a></div>
    <div class="jr-basics">
      <div><b>4 科核心</b><p>中國語文、英國語文、數學及公民與社會發展。</p></div>
      <div><b>通常選 2 至 3 科</b><p>從學校提供的高中選修科（甲類）、應用學習（乙類）或其他語言（丙類）中選擇。</p></div>
      <div><b>其他學習經歷</b><p>包括價值觀教育、藝術和體育發展、社會服務及與工作有關的經驗。</p></div>
    </div>
    <p class="plan-note">學校開甚麼科、能否跨組選修和怎樣分配學額，請看你這一屆的校本選科表。${K(rn,`教育局中三選科指南`)}</p>
    <details><summary>數學延伸 M1 和 M2 有甚麼分別？</summary>${Z}</details>
    <details><summary>想讀應用學習或其他語言？</summary>
      ${Object.entries(v).map(([e,t])=>`<p><b>${T[e]}</b>　${t.learn} ${t.tryIt} ${K(t.url,e===`apl`?`教育局課程資料`:`考評局報考安排`)}</p>`).join(``)}
      <p>這兩類課程的開辦、報考和大學認可安排各有不同。其他語言須另向指定的考試行政機構報名。</p></details>
    <details><summary>跟家長和老師怎樣討論？</summary>
      <p>試說「我想揀＿＿，因為上次做＿＿時，我特別喜歡＿＿。我擔心＿＿，所以打算先＿＿。」</p>
      <p>家長可以問「如果朋友選了另一科，你還會選這科嗎？如果功課比預期多，你打算怎樣分配時間？」</p>
      <p>把首選和後備組合拿給老師看，問清校內分配方法。比較頁有四條問題可逐項勾選。</p></details>`}function dn(e,t){let n=[``,`先試一個活動。你喜歡哪一步？`,`試兩個活動。你較喜歡哪個？`,`先揀首選，再揀後備。按「比較組合」檢查撞堂。`][e.grade];return`<p class="jr-task"><b>${t?[``,`試活動`,`比較活動`,`揀選修科`][t]:q[e.grade][0]}</b>　${n}</p>
    ${e.grade===1?`<details class="jr-example"><summary>唔知點開始？睇個例子</summary>
      <p>試畫兩張校運會海報。一張把跑手畫在中間，另一張放在左邊。問同學第一眼看到甚麼。</p>
      <p>試完可以這樣說：「我最鍾意移動跑手的位置，因為同一幅畫會有不同感覺。」</p>
      <button type="button" class="outline recovery" data-j-start>試做海報活動</button></details>
      <div class="student-help" data-j-topics>${[`畫畫及設計`,`做實驗`,`電腦及遊戲`,`閱讀及創作`,`幫助別人`,`我仲未知道`].map(e=>`<button class="outline recovery" data-j-topic="${e}">${e}</button>`).join(``)}</div>`:``}
    <label class="plan-field">搜尋科目或活動<input id="jr-query" type="search" placeholder="例如 我鍾意畫畫、做實驗" maxlength="60" value="${u(e.search)}"></label>
    <details class="jr-more" ${e.area||e.group?`open`:``}>
      <summary>按興趣或學習領域篩選</summary>
      <div class="plan-dates jr-filters">
      <label class="plan-field">感興趣的活動<select id="jr-area"><option value="">不限興趣</option>
        ${on.map(([t,n])=>X(t,n[0],e.area)).join(``)}</select></label>
      <label class="plan-field">學習領域<select id="jr-group"><option value="">全部領域</option>
        ${sn.map(t=>X(t.label,t.label,e.group)).join(``)}</select></label>
      </div>
    </details>
    <div class="plan-row"><button class="back small" data-j-all>清除篩選</button>
      ${e.school?`<label class="plan-chip"><input type="checkbox" data-j-offered ${e.offered?`checked`:``}>只看校本開辦科目</label>`:``}
      <span data-j-count tabindex="-1" role="status"></span></div>
    <div class="student-help" data-j-help></div>
    ${e.grade===2?`<section class="study-step" data-j-pair tabindex="-1" hidden></section>`:``}
    <div class="jr-basket" data-j-basket aria-live="polite"></div>
    <p class="plan-feedback" role="status" data-j-message></p>
    <div class="plan-grid" data-j-cards></div>
    <p class="hint">共 19 個甲類選修科，另有應用學習及其他語言。科技與生活分兩個範疇，只計一科。每個組合最多三科，可在「比較組合」加選 M1 或 M2。大專入學要求以報讀當年為準。</p>`}function Q(t,n){return`<button class="outline recovery" data-j-role="${t}">${n}${u(e[t])}</button>`}function er(e,t,r){let i=g[t],a=t===`apl`?`乙類`:t===`lang`?`丙類`:`甲類`,o=`<div class="jr-actions${e.grade===1?` jr-optional`:``}">${w.map((n,r)=>`<button class="outline small" data-j-add="${t}" data-j-plan="${r}"
       aria-label="${T[t]} · ${n}" aria-pressed="${e.plans[r].ids.includes(t)}">${n}</button>`).join(``)}</div>`,s=e.grade===1?i.tryIt.split(/(?<=，)(?=再|然後|請|比較|試|記下|寫下|想想)/u).map(e=>`<span>${u(e)}</span>`).join(``):u(i.tryIt),c=i.areas?`<p><b>可探索的方向</b>　${i.areas.map(u).join(`、`)}</p>`:``;return`<article class="plan-card jr-card" data-j-subject="${t}">
    <h4>${T[t]}</h4>
    ${e.school?`<span class="jr-chip">校本表 · ${function(e,t){return e.slots[t]?.map(ie).join(` / `)||`未開辦`}(e.school,t)}</span>`:``}
    ${e.grade===3?`${o}<p>${u(i.learn)}</p>`:`<p class="jr-try"><b>試一試</b>${s}</p>`}
    ${e.grade===2?`<p><b>想一想</b>　${u(i.interest)}</p>${c}`:``}
    ${e.grade===2?`<button class="outline recovery" data-pair-id="${t}">加入對照</button>`:``}
    ${e.grade===1?function(e){let t=n[e];return`<div class="student-help" data-next-steps="activity">
    <b>試完之後想做咩？</b>
    <button class="outline recovery" data-j-related="${t}">試做${T[t]}活動</button>
    ${Q(e,`看看工作例子 · `)}
    <button class="path-text" data-j-again>再試一個活動</button>
  </div>`}(t):``}
    <details><summary>${e.grade<3?`我適合讀這科嗎？`:`看看科目活動和升學方向`}</summary>
      <small>${a} · ${r}</small>
      ${e.grade===3?`<p class="jr-try">${u(i.tryIt)}</p>`:`<p>${u(i.learn)}</p>`}
      ${e.grade===2?``:`<p>${u(i.interest)}</p>`}
      ${i.areas?`${e.grade===2?``:c}
      <button class="path-text" data-j-explore="${t}">按這些興趣看大專課程 →</button>`:`<p>這裡只記錄一個方向。實際課程及認可安排要另行核實。</p>`}
      ${t===`chist`||t===`history`?`<p>2027/28 中四起採用優化課程，適用於 2030 年及以後的文憑試。${K(`https://www.hkeaa.edu.hk/DocLibrary/Media/2026_03_12_response_Hist_ChiHist.pdf`,`考評局說明`)}</p>`:``}
      <p>${K(i.url,i.areas?`教育局課程資料 PDF`:`官方資料`)}</p>
      ${e.grade===3?``:o}
    </details>
    </article>`}function $(e){let{text:t,activity:n,job:i,negative:a}=r(e.search);if(a)return[];let o=n??i,s=sn.filter(t=>!e.group||t.label===e.group).flatMap(n=>n.ids.filter(n=>{let r=g[n];return(!e.school||!e.offered||e.school.slots[n])&&(!e.area||r.areas?.includes(e.area))&&(o&&t!==`畫畫`?o.subjects.includes(n):[T[n],r.learn,r.interest,r.tryIt,cn[n],...(r.areas??[]).flatMap(e=>[e,l[e][0]])].join(` `).normalize(`NFKC`).toLowerCase().includes(t))}).map(e=>({id:e,label:n.label})));return e.grade===3&&e.school&&s.sort((t,n)=>Number(!!e.school.slots[n.id])-Number(!!e.school.slots[t.id])),s}function tr(e,t,n){if(!t.length)return``;let r=t.map(r=>{let i=T[r]??r,a=S(e,r,n),o=k(e,r,n);return`<div class="clash-item">
      <button type="button" class="outline recovery" data-j-locate="${r}">檢查${i}的選科欄</button>
      ${n?a.length?`<p>校本表可改到${a.map(e=>M[e]).join(`、`)}。</p>
        ${a.map(e=>`<button class="back small" data-move-id="${r}" data-slot="${e}">${i}改到${M[e]}</button>`).join(``)}`:`<p>按現有安排，這科暫無其他空欄。</p>`:``}
      ${o.length?`<details><summary>保留${Y(t.filter(e=>e!==r))}，換走${i}</summary>
      <label class="plan-field">改選科目<select data-replace="${r}">
        <option value="">請選擇</option>
        ${o.map(e=>`<option value="${e}">${T[e]}</option>`).join(``)}
      </select></label>
      <button class="outline small" data-swap="${r}" disabled>確認換科</button></details>`:``}</div>`});return`<div class="study-step">${n?`建議只按校本表及目前空欄，學額須向學校確認。`:`未載入校本表。請先查學校選科表，換科後要重新填欄。`}${r.join(``)}</div>`}function nr(e,t,n){let r=N(e,n),i=[...e.ids,...e.ext?[e.ext]:[]],a=i.filter(t=>{let n=e.blocks[t];return/^[1-6]$/.test(n)&&i.some(r=>r!==t&&e.blocks[r]===n)});return`<article class="plan-card" data-j-combination="${t}">
    <h4>${w[t]}組合 · ${e.ids.length} 科${e.ext?` ＋ `+e.ext:``}</h4>
    ${r.length?`<div role="status" class="jr-warning"><strong>先檢查${w[t]}</strong>${r.map(e=>`<p>${u(e)}</p>`).join(``)}</div>`:``}
    ${tr(e,a,n)}
    <div>${e.ids.map(e=>`<button class="jr-item" data-j-remove="${e}" aria-label="從${w[t]}移除${T[e]}">${T[e]} ×</button>`).join(``)||`<p class="hint">按上方「探索科目」加入選修科。</p>`}</div>
    <label class="plan-field">數學延伸部分<select data-j-ext="${t}">${ln({"":`暫不選讀`,...O},e.ext)}</select></label>
    ${i.length?`<div class="jr-slots"><b>${n?`按校本表編排`:`按學校選科表填欄次`}</b>
      ${i.map(r=>`<label><span>${T[r]??r}</span>
        <select data-j-block="${r}" aria-label="${w[t]} ${T[r]??r} 選科欄">${ln(n?Object.fromEntries((n.slots[r]||[`closed`]).map(e=>[e,M[e]])):M,e.blocks[r]||``)}</select></label>`).join(``)}</div>
      ${r.length?``:`<div role="status" class="jr-warning"><p>未見同欄重複。仍須核對學校的開科、時段及學額。</p></div>`}
      ${n?`<button class="path-text" data-j-arrange="${t}">自動重排欄次</button>`:``}`:``}
    </article>`}function rr(e){let n=A(e.plans),r=e.plans.every(e=>!e.ids.length&&!e.ext),i=e.plans.map(t=>P(t,e.school)),{message:a,steps:o}=t(i,e.plans[0].ids.length>0),s=`<button class="path-text" data-j-jump>按目標課程試排 →</button>`;return`<h3>比較首選和後備</h3>
    ${e.grade===3?`<section class="study-step" data-next-steps="plan"><strong>下一步 · ${a}</strong>
      <div class="student-help">${o.map((e,t)=>`<button class="${t===0?`cta`:`back`} small" data-plan-guide="${e}">${[`揀首選`,`核對欄次`,`排後備`,`看升學方向`][e]}</button>`).join(``)}
      ${s}</div></section>`:``}
    <p>這是練習，不會向學校提交志願。<br>${e.school?`已按校本表排欄，如要試其他時段，可手動改選。`:`對照學校選科表逐科填欄。X1 即第 1 欄。也可用校本表自動排欄。`}</p>
    ${e.grade===3?``:`<div class="plan-row">${s}</div>`}
    ${r?`<button class="outline small" data-j-example>試用例子 · 生物配化學或經濟</button>`:``}
    <details data-j-maths><summary>M1 還是 M2？</summary>${Z}</details>
    <div class="plan-grid">${e.plans.map((t,n)=>nr(t,n,e.school)).join(``)}</div>
    ${e.school&&e.plans[0].ids.length?`<button class="outline small" data-j-backup>根據首選試排後備</button><div data-j-backup-options></div>`:``}
    ${n?`<div class="plan-note" data-j-diff><b>兩邊都選了</b>　${Y(n.common)||`沒有相同科目`}
      <p>${!n.onlyFirst.length&&!n.onlySecond.length?`組合選科相同，可再看時段有沒有不同。`:`只在首選　`+(Y(n.onlyFirst)||`無`)+`<br>只在後備　`+(Y(n.onlySecond)||`無`)}</p></div>`:``}
    <section class="jr-analysis" data-j-analysis></section>
    <section class="jr-reference">
      <h3>大專課程會指定選修科嗎？</h3>
      <p><b>以下是 2027/28 學年聯招例子。</b> 例如 2026/27 年讀中三的同學，正常進度是 2030 年考 DSE，屆時要求可能改變。現階段先了解科目，報名前再看當屆公布。</p>
      <p class="hint">「指定」是課程列出的條件，「優先考慮」和「計分比重較高」則各有不同意思。這裏只比對選修科名稱及數目，未核對成績、加權、面試或其他要求。</p>
      <div class="plan-row">${[[`JS1801`,`獸醫`],[`JS4733`,`數學與信息工程`],[`JS3648`,`護理`]].map(([e,t])=>`<button class="outline small" data-j-example-course="${e}">${t}</button>`).join(``)}</div>
      <label class="plan-field">搜尋聯招例子<input type="search" id="jr-course-search" maxlength="80" value="${u(e.courseQuery)}" placeholder="輸入 JS 編號、院校或課程"></label>
      <label class="plan-field"><span data-j-course-count></span><select id="jr-course"></select></label>
      <div data-j-reference aria-live="polite"></div>
    </section>
    <details class="jr-tasks" open><summary>帶去問老師的四個問題 <span data-j-progress>${e.checks.length} / 4</span></summary>
      ${J.map((t,n)=>`<label><input type="checkbox" data-j-check="${n}" ${e.checks.includes(n)?`checked`:``}>${t}</label>`).join(``)}
    </details>
    <div class="plan-row"><button class="outline small" data-j-print>列印選科討論表</button>
      <small>只印出兩個組合、欄次和討論問題，可在列印視窗另存為 PDF。</small></div>`}function ir(e){let t=document.createElement(`article`);t.className=`lesson-print jr-print`,t.innerHTML=`<h1>面試見　初中選科討論表</h1>
    <p>用這張表與家長和老師商量。實際選科請按學校最新的選科表辦理。</p>
    ${e.plans.map((t,n)=>{let r=[...t.ids,...t.ext?[t.ext]:[]];return`<h2>${w[n]}組合</h2>
        <p>${r.map(e=>(O[e]??T[e])+`（`+M[t.blocks[e]||``]+`）`).join(`　`)||`尚未選科，可在下方寫出想試的組合。`}</p>
        ${N(t,e.school).map(e=>`<p>留意　${e}</p>`).join(``)}
        <div>我想保留哪一科？哪次活動或功課令我想繼續讀？</div>`}).join(``)}
    <h2>向老師確認</h2>
    ${J.map((t,n)=>`<p>${e.checks.includes(n)?`已問`:`待問`}　${t}</p>`).join(``)}
    <h2>下一步</h2><div>我還想了解甚麼？可以找誰幫忙？幾時跟進？</div>`,c(t)}function ar(t,n){let c=n.state.junior??=j();n.grade>=1&&n.grade<=3&&(c.grade=n.grade);let l=()=>n.visit.taskMode?{...c,grade:n.visit.taskMode}:c;if(location.hash.startsWith(`#school=`)&&!c.schoolHash){c.schoolHash=!0;try{c.school=re(location.hash),c.plans.forEach(e=>D(e,c.school)),c.linkNotice=`從分享連結載入，請先核對本屆校方通告。`,c.step===`intro`&&(c.step=`pick`)}catch{c.linkNotice=`分享連結無效，未有套用。請向老師索取新連結。`}}let h=e=>t.querySelector(e),_=e=>t.querySelectorAll(e),v,y=n.visit.pair??=[];function b(){let e=h(`[data-j-pair]`);if(!e)return;for(let e of _(`[data-pair-id]`)){let t=y.includes(e.dataset.pairId);e.disabled=!t&&y.length===2,e.setAttribute(`aria-pressed`,String(t)),e.textContent=t?`取消對照`:`加入對照`,e.setAttribute(`aria-label`,e.textContent+` · `+T[e.dataset.pairId])}if(e.hidden=!y.length,!y.length){e.replaceChildren();return}let t=(e,t)=>`<div class="pair-line"><strong>${e}</strong>${y.map(e=>`<p><b>${T[e]}</b>　${u(t(g[e]))}</p>`).join(``)}</div>`;e.innerHTML=`<h3 tabindex="-1">活動對照 · ${y.length}/2</h3>
      <div class="student-help">${y.map(e=>`<button class="back small" data-pair-remove="${e}">換走${T[e]}</button>`).join(``)}</div>
      ${y.length===1?`<p>再揀一科。可改搜尋詞，已揀的活動會保留。</p>`:t(`試做甚麼`,e=>e.tryIt)+t(`喜歡哪種學習方式`,e=>e.interest)+t(`探索方向`,e=>e.areas?.join(`、`)||e.learn)+`<p>下一步 · 比較兩份工作的日常任務。哪份工作會用到你剛才試的技巧？</p>
        <div class="student-help" data-next-steps="pair">
          ${y.map(e=>Q(e,T[e]+` · `)).join(``)}
          <button class="outline recovery" data-pair-more="both">${y.every(e=>g[e].areas)?`兩科都想了解`:`按興趣探索課程`}</button>
        </div>
        <details><summary>分開看每科的升學方向</summary>
          <div class="student-help">${y.map(e=>g[e].areas?`<button class="outline recovery" data-pair-more="${e}">了解${T[e]}</button>`:K(g[e].url,T[e]+`官方資料`)).join(``)}</div>
        </details>
        <p class="hint">職業只供探索。這裏不會改動首選和後備。</p>
        <button class="back small" data-pair-clear>重新揀兩科</button>`}
      `}function x(e,t=``){let n={search:c.search,area:c.area,group:c.group,offered:c.offered};c.search=h(`#jr-query`).value=e,t&&!$(l()).some(e=>e.id===t)&&(c.area=c.group=h(`#jr-area`).value=h(`#jr-group`).value=``,c.offered=!1,h(`[data-j-offered]`)&&(h(`[data-j-offered]`).checked=!1)),E(n);let r=t&&h(`[data-j-subject="${t}"] .jr-try`)||h(`[data-j-count]`);r.tabIndex=-1,s(r)}function C(){let e=h(`[data-j-basket]`);e.hidden=!c.plans.some(e=>e.ids.length),e.innerHTML=c.plans.map((e,t)=>`<div><b>${w[t]} ${e.ids.length}/3</b>　${Y(e.ids)||`尚未選科`}</div>`).join(``);for(let e of _(`[data-j-add]`)){let t=Number(e.dataset.jPlan),n=c.plans[t].ids.includes(e.dataset.jAdd);e.setAttribute(`aria-pressed`,String(n)),e.textContent=(n?`✓ 已加`:`＋ 加入`)+w[t]}}function E(e){let t=h(`[data-j-help]`);t.replaceChildren();let u=h(`[data-j-count]`);function d(e,t){Object.assign(c,e),h(`#jr-query`).value=c.search,h(`#jr-area`).value=c.area,h(`#jr-group`).value=c.group,h(`[data-j-offered]`)&&(h(`[data-j-offered]`).checked=c.offered),E(t),s(u)}let f=l(),p=$(f),{text:m,activity:g,job:_,negative:v}=r(c.search),y=m===`畫畫`?null:g??_;u.textContent=v?i:p.length+` 個選項`+(y?` · 按「`+y.label+`」探索，並非必修科目`:``),h(`[data-j-all]`).hidden=!c.search&&!c.area&&!c.group&&!c.offered,h(`.jr-more summary`).textContent=c.area||c.group?`已篩選 · `+[c.area,c.group].filter(Boolean).join(`、`):`按興趣或學習領域篩選`,h(`[data-j-cards]`).before(h(`[data-j-message]`)),h(`[data-j-message]`).textContent=``;let x=f.grade===1&&!c.search&&!c.group&&!c.area&&!c.offered&&!n.visit.showAll;f.grade===1&&(h(`[data-j-topics]`).hidden=!!c.search,x&&(u.textContent=`先試 3 個活動`,a(t,`查看全部 `+p.length+` 個選項`,()=>{n.visit.showAll=!0,E(),s(u)})));let S=x?p.filter(e=>[`bio`,`art`,`clit`].includes(e.id)):p;if(h(`[data-j-cards]`).innerHTML=S.map(e=>er(f,e.id,e.label)).join(``),e&&(u.textContent+=c.search?` · 已改用「`+c.search+`」`:` · 已清除關鍵字`,a(t,`復原搜尋`,()=>d(e))),!p.length){let e={search:c.search,area:c.area,group:c.group},n=e=>$({...c,search:e}).length,r=o(c.search,n),i=v?[]:[...new Set([r,`做實驗`,`畫畫`,`電腦科`,`煮嘢食`].filter(e=>e&&n(e)))].slice(0,3);if(i.length){u.textContent+=` · 試另一個活動，保留篩選`;for(let n of i)a(t,`試搜「`+n+`」`,()=>d({search:n},e))}else c.search&&n(``)&&a(t,`只清除關鍵字`,()=>d({search:``},e));a(t,`返回修改關鍵字`,()=>s(h(`#jr-query`))),h(`[data-j-cards]`).innerHTML=`<p>找不到科目。可修改關鍵字，或按「清除篩選」再揀。</p>`}C(),b()}function O(){let e=v.find(e=>e.code===c.target),t=h(`[data-j-reference]`);for(let e of _(`[data-j-example-course]`))e.setAttribute(`aria-pressed`,String(e.dataset.jExampleCourse===c.target));if(!e){t.innerHTML=`<p>這個名錄沒有可比對的例子。請換個關鍵字或查閱院校公告，不能據此推斷沒有指定科目。</p>`;return}let n=c.plans.map(t=>W(e,t));t.innerHTML=`<h4>${u(e.code)} · ${u(e.title)}</h4>
      <p>${u(e.institution)}　${K(n[0].url,`聯招原文`)}</p>
      <p><b>選修條件</b>　${u(n[0].requirement)}</p>
      <div class="plan-grid">${n.map((e,t)=>function(e,t,n,r){let i=!!(t.ids.length||t.ext),a=P(t,n).status===`blocked`?e.explanation.replaceAll(`已選齊列出的科目組合。`,`只看科名可涵蓋要求，請先解決校內限制。`):e.explanation;return`<div class="plan-note" data-j-result="${e.status}">
    <b>${w[r]}</b>${ot(t,n)}
    <p><strong>課程 · ${at(e,i)}</strong><br>${u(a)}</p></div>`}(e,c.plans[t],c.school,t)).join(``)}</div>
      <div class="plan-row">
        ${w.map((e,t)=>`<button class="outline small" data-j-suggest="${t}">按目標試排${e}</button>`).join(``)}
        <button class="path-text" data-j-course-detail="${e.index}">查看課程詳情及要求</button></div>
      <div data-j-proposals></div>`}function A(){v??=n.rows.filter(e=>R(e)).sort((e,t)=>e.code.localeCompare(t.code));let e=d(c.courseQuery),t=v.filter(t=>m(t,e));t.some(e=>e.code===c.target)||(c.target=t[0]?.code??``),h(`#jr-course`).innerHTML=t.map(e=>X(e.code,e.code+` · `+e.title+` · `+e.institution,c.target)).join(``)||`<option>未有結果</option>`,h(`#jr-course`).disabled=!t.length,h(`[data-j-course-count]`).textContent=`選擇課程 · `+t.length+` 個例子 `+(f(e)||p(e)),O()}function N(e){c.target=e,c.courseQuery=h(`#jr-course-search`).value=``,A(),h(`#jr-course`).focus({preventScroll:!0}),h(`.jr-reference`).scrollIntoView({block:`start`})}function F(e,t){c.plans[e]=t,I(),h(`[data-j-ext="${e}"]`).focus({preventScroll:!0}),h(`[data-j-combination="${e}"]`).scrollIntoView({block:`start`})}function I(){t.innerHTML=`<div class="junior">
      <div class="jr-steps" role="group" aria-label="初中選科步驟">${Object.entries(an).map(([e,t],n)=>`<button type="button" data-j-step="${e}" ${c.step===e?`aria-current="step"`:``}><span>${n+1}</span>${t}</button>`).join(``)}</div>
      ${c.school||c.linkNotice?`<aside class="jr-school-status" role="status"><span>${u(c.linkNotice||``)}
      ${c.school?`已套用校本表 · ${c.school.min===c.school.max?c.school.min:c.school.min+` 至 `+c.school.max} 科，M1／M2 另計。`:``}</span>
      </aside>`:``}
      <div class="jr-page">${c.step===`intro`?un(c):c.step===`pick`?dn(l(),n.visit.taskMode):c.step===`school`?ae(c):rr(l())}</div>
      <div class="jr-foot"><small>${n.store.shared?`共用模式下選科練習只留在本分頁。`:`可在生涯檔案保存選科組合，未保存的選擇會在重載後清除。`}資料整理於 2026 年 12 月。</small>
      <button class="outline small" data-j-portfolio>生涯檔案</button>
      <button class="back small" data-j-reset>重設選科練習</button>
      ${n.store.shared?`<button class="outline small" data-j-handover>清除資料並交機</button>`:``}</div></div>`;let e=t.closest(`dialog`);t.style.setProperty(`--jr-sticky-top`,Math.ceil(e.querySelector(`.dialog-head`).getBoundingClientRect().height)+`px`),c.step===`pick`&&E(),c.step===`school`&&le(t,c,I,L),c.step===`compare`&&(A(),en(h(`[data-j-analysis]`),v,c,N))}function L(e){c.step=e,I(),h(`.jr-steps [aria-current]`).focus({preventScroll:!0}),t.closest(`dialog`).scrollTop=0}function z(e,n,r){let i=e.getBoundingClientRect().top,a=h(`[data-j-maths]`)?.open,o=h(`.jr-tasks`)?.open;n(),I(),a&&(h(`[data-j-maths]`).open=!0),o===!1&&(h(`.jr-tasks`).open=!1);let s=h(r);s.focus({preventScroll:!0}),t.closest(`dialog`).scrollTop+=s.getBoundingClientRect().top-i}t.oninput=({target:e})=>{e.id===`jr-query`&&(c.search=e.value,E()),e.id===`jr-course-search`&&(c.courseQuery=e.value,A())},t.onchange=({target:e})=>{let t=e.dataset;if(t.replace&&(e.closest(`details`).querySelector(`[data-swap]`).disabled=!e.value),t.jOffered!==void 0&&(c.offered=e.checked,E()),(e.id===`jr-area`||e.id===`jr-group`)&&(c.area=h(`#jr-area`).value,c.group=h(`#jr-group`).value,E()),e.id===`jr-course`&&(c.target=e.value,O()),t.jExt!==void 0&&z(e,()=>{ne(c.plans[t.jExt],e.value),D(c.plans[t.jExt],c.school)},`[data-j-ext="${t.jExt}"]`),t.jBlock){let n=e.closest(`[data-j-combination]`).dataset.jCombination,r=c.plans[n],i=t.jBlock,o=r.blocks[i]||``,s=`[data-j-combination="${n}"] [data-j-block="${i}"]`;z(e,()=>ee(r,i,e.value),s);let l=h(s),u=document.createElement(`div`);u.className=`student-help`;let d=document.createElement(`span`);d.setAttribute(`role`,`status`),u.append(d),l.closest(`label`).after(u),d.textContent=(T[i]??i)+`已改為「`+M[l.value]+`」。`+(l.closest(`[data-j-combination]`).querySelector(`[data-j-locate]`)?`仍有同欄科目。`:``),a(u,`復原欄次`,()=>z(l,()=>ee(r,i,o),s))}t.jCheck!==void 0&&(c.checks=[..._(`[data-j-check]:checked`)].map(e=>Number(e.dataset.jCheck)),h(`[data-j-progress]`).textContent=c.checks.length+` / `+J.length)},t.onclick=r=>{let i=r.target.closest(`button`);if(!i)return;let o=i.dataset;if(o.jRole)return n.openRole(null,e[o.jRole]);if(o.jRelated)return x(T[o.jRelated],o.jRelated);if(o.jStart!==void 0)return x(`畫畫`,`art`);if(o.jTopic||o.jAgain!==void 0)return o.jAgain!==void 0||o.jTopic===`我仲未知道`?(n.visit.showAll=!1,x(``),o.jAgain===void 0?void 0:s(h(`[data-j-topics] button`))):x(o.jTopic);if(o.pairMore){let e=o.pairMore===`both`?y:[o.pairMore],t=[...new Set(e.flatMap(e=>g[e].areas||[]))];return t.length?n.exploreAreas(t):n.openMatch(``)}if(o.pairId||o.pairRemove||o.pairClear!==void 0){let e=o.pairId||o.pairRemove;if(e?y.includes(e)?y.splice(y.indexOf(e),1):y.length<2&&y.push(e):y.length=0,b(),y.length===2)return s(h(`[data-j-pair] h3`));if(!o.pairId)return s(h(`#jr-query`));i.textContent=y.includes(e)?`已揀一科，再揀一科`:`加入對照`,s(i)}else{if(o.planGuide!==void 0){let e=Number(o.planGuide);if(e===0||e===2&&!c.plans[1].ids.length){L(`pick`);let t=h(`[data-j-message]`);return t.textContent=e===0?`在科目卡按「加入首選」。`:`在科目卡按「加入後備」。`,t.tabIndex=-1,s(t)}let t=h(e===3?`[data-j-analysis]`:`[data-j-combination="${e-1}"]`),n=t.querySelector(`[data-j-locate], [data-j-block]`)||t.querySelector(`h3,h4`)||t;return n.matches(`button,select`)||(n.tabIndex=-1),s(n)}if(o.moveId){let e=i.closest(`[data-j-combination]`).querySelector(`[data-j-block="${o.moveId}"]`),t=e.closest(`[data-j-combination]`).dataset.jCombination;S(c.plans[t],o.moveId,c.school).includes(o.slot)&&(e.value=o.slot,e.dispatchEvent(new Event(`change`,{bubbles:!0})),s(h(`[data-j-combination="${t}"] [data-j-block="${o.moveId}"]`)))}else{if(o.swap){let e=i.closest(`[data-j-combination]`).dataset.jCombination,t=c.plans[e],n=o.swap,r=i.closest(`details`).querySelector(`select`).value;if(!k(t,n,c.school).includes(r))return;let l={ids:[...t.ids],blocks:{...t.blocks}};t.ids.splice(t.ids.indexOf(n),1,r),delete t.blocks[n],c.school&&(t.blocks[r]=S(t,r,c.school)[0]),I();let u=h(`[data-j-combination="${e}"]`),d=document.createElement(`div`);return d.className=`student-help`,d.tabIndex=-1,d.textContent=T[n]+`已換為`+T[r]+`。`+(c.school?`按校本表排到`+M[t.blocks[r]]+`。`:`請核對新科目的欄次。`),u.querySelector(`h4`).after(d),a(d,`復原換科`,()=>{Object.assign(t,l),I(),s(h(`[data-j-combination="${e}"] [data-j-block="${n}"]`))}),s(d)}if(o.jLocate)return s(i.closest(`[data-j-combination]`).querySelector(`[data-j-block="${o.jLocate}"]`));if(o.jPrint!==void 0)return ir(c);if(o.jStep)o.jStep===c.step?t.closest(`dialog`).scrollTop=0:L(o.jStep);else{if(o.jPortfolio!==void 0)return n.openPortfolio();if(o.jJump!==void 0)h(`#jr-course-search`).focus({preventScroll:!0}),h(`.jr-reference`).scrollIntoView({block:`start`});else{if(o.jArrange!==void 0)return z(i,()=>D(c.plans[o.jArrange],c.school),`[data-j-arrange="${o.jArrange}"]`);if(o.jBackup!==void 0)return nn(h(`[data-j-backup-options]`),c,0,null,F);if(o.jSuggest!==void 0)return nn(h(`[data-j-proposals]`),c,Number(o.jSuggest),v.find(e=>e.code===c.target),F);if(o.jGrade)return z(i,()=>{c.grade=Number(o.jGrade),n.changeJuniorGrade(c.grade)},`[data-j-grade="${o.jGrade}"]`);if(o.jAll!==void 0&&(c.offered=!1,h(`[data-j-offered]`)&&(h(`[data-j-offered]`).checked=!1),c.area=c.group=c.search=h(`#jr-area`).value=h(`#jr-group`).value=h(`#jr-query`).value=``,E(),h(`#jr-query`).focus()),o.jAdd){let e=te(c.plans[o.jPlan],o.jAdd);e.startsWith(`已加入`)&&c.school&&(c.school.slots[o.jAdd]||(e+=`這份校本表未開辦此科，請另選科目或向老師確認。`),c.plans[o.jPlan].ids.length>c.school.max&&(e+=`已超出校本科數限制，請調整組合。`)),D(c.plans[o.jPlan],c.school);let n=i.getBoundingClientRect().top;C();let r=h(`[data-j-message]`);i.closest(`.jr-actions`).after(r),r.textContent=w[o.jPlan]+`組合　`+e,l().grade===3&&c.plans[o.jPlan].ids.length&&a(r,`下一步 · 查欄次`,()=>{L(`compare`);let e=h(`[data-j-combination="${o.jPlan}"]`);s(e.querySelector(`[data-j-locate], [data-j-block]`))}),t.closest(`dialog`).scrollTop+=i.getBoundingClientRect().top-n}if(o.jExplore)return n.exploreAreas(g[o.jExplore].areas);if(o.jRemove){let e=i.closest(`[data-j-combination]`).dataset.jCombination;z(i,()=>{te(c.plans[e],o.jRemove),D(c.plans[e],c.school)},`[data-j-combination="${e}"] :is([data-j-remove],[data-j-ext])`)}if(o.jExample!==void 0&&(c.plans[0].ids=[`bio`,`chem`],c.plans[1].ids=[`bio`,`econ`],c.plans.forEach(e=>D(e,c.school)),c.target=`JS1801`,c.courseQuery=``,I(),h(`[data-j-combination] [data-j-remove]`).focus()),o.jExampleCourse&&(c.target=o.jExampleCourse,c.courseQuery=h(`#jr-course-search`).value=``,A(),h(`[data-j-reference]`).scrollIntoView({block:`nearest`})),o.jCourseDetail)return n.openCourse(Number(o.jCourseDetail));if(o.jHandover!==void 0&&n.store.shared)return n.handover();o.jReset!==void 0&&confirm(`清除兩個選科組合、選科篩選、未套用的草稿和問題清單？已套用的校本表會保留。`)&&(y.length=0,n.visit.showAll=!1,Object.assign(c,j(),{grade:n.grade&&n.grade<=3?c.grade:3,school:c.school,gridDraft:null,gridNotice:``}),L(`intro`))}}}}},I()}export{ar as renderJunior};