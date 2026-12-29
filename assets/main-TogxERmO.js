const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./progress-BwFMS9n3.js","./catalogue-search-D-J43Dou.js","./course-library-Dt33eECU.js","./interview-review-C1e1ITxn.js","./practice-materials-Bln3ZDq9.js","./career-directory-DCQ6O_NB.js","./short-practice-DRBVp6Kx.js","./progress-data-DXM8sHid.js","./interview-view-Br8x1CGL.js","./preload-helper-R788qrqa.js","./portfolio-view-bCTQZnN7.js","./junior-plan-BBirwkNz.js","./dse-DvTnUQVQ.js","./subject-guide-YaajlgAb.js","./study-entry-BLOgiUpK.js","./portfolio-base-B6Wjk0QG.js","./junior-reference-fK75dRNb.js","./portfolio-view-2jTtcTxi.css","./updates-yjGHbVif.js","./updates-summary-De_UiZo-.js","./updates-DYBnOqG9.css","./junior-view-CFKc30q-.js","./next-steps-D4pBbUZw.js","./student-help-vpAh54hm.js","./junior-view-qIEv0o3u.css","./next-steps-CcrnOMdt.css","./plan-list-DfAHbmwq.js","./dse-view-BNTcMTSK.js","./filter-feedback-CNh-LQX5.js","./dse-vDKj-p-k.css","./subject-guide-DKxvHvzt.js","./education-path-AdHDQsY2.js","./occupation-view-CxWNuJLh.js","./occupation-view-hGLmgmul.css","./scene-world-yZI3i0Fn.js","./three.core-CIdYnsiW.js","./career-directory-Dg7vtfHZ.js","./career-view-Ck-Qr6Gc.js"])))=>i.map(i=>d[i]);
import{A as e,B as t,D as n,E as r,F as i,I as a,L as o,M as s,N as c,O as l,P as u,R as d,T as f,j as p,s as m,z as h}from"./junior-plan-BBirwkNz.js";import{T as g,a as _,b as ee,c as v,d as y,f as b,h as te,l as x,o as ne,p as re,r as S,s as ie,t as C,u as ae,w as oe,x as se,y as ce}from"./course-library-Dt33eECU.js";import{r as le,t as ue}from"./student-help-vpAh54hm.js";import{i as w,o as de,r as et}from"./progress-data-DXM8sHid.js";import{a as tt,i as nt,n as rt,o as it,r as at}from"./study-entry-BLOgiUpK.js";import{r as ot}from"./updates-summary-De_UiZo-.js";import{n as st,r as ct}from"./portfolio-base-B6Wjk0QG.js";import{a as lt,b as ut,c as dt,d as en,g as tn,o as nn,s as rn}from"./interview-review-C1e1ITxn.js";import{n as T,r as an,t as on}from"./interview-view-Br8x1CGL.js";import{t as E}from"./preload-helper-R788qrqa.js";import{t as sn}from"./filter-feedback-CNh-LQX5.js";import{_ as cn,b as ln,c as un,d as dn,f as er,g as tr,h as nr,i as rr,l as ir,m as ar,n as or,o as sr,p as cr,u as lr,v as ur,x as dr,y as ei}from"./short-practice-DRBVp6Kx.js";import{a as ti,c as ni,i as ri,n as ii,o as ai,r as oi,s as si,t as ci,u as li}from"./catalogue-search-D-J43Dou.js";import{o as ui}from"./practice-materials-Bln3ZDq9.js";var di=()=>document.documentElement.classList.contains(`reading-large`),ea=()=>`<button type="button" data-large-text aria-label="大字模式" aria-pressed="${di()}">大字</button>`,ta=e=>`<button type="button" class="back small reading-return" data-reading-return="${e}" hidden>↑ 回到頂部</button>`;function na(e){if(e.dataset.readingReturn===`catalogue`)return document.querySelector(`#occupation`)??document.querySelector(`#catalog-search`);let t=e.closest(`dialog`);return[...t.querySelectorAll(`input[type="search"]`)].find(e=>!e.disabled&&e.getClientRects().length)??t.querySelector(`.dialog-head [data-action=close]`)}function ra(e,t){let n=e.nextElementSibling;n?.matches(`.reading-choice`)||(n=null);let r=e.selectedOptions[0],i=r?.label.trim()??``,a=!1;if(e.clientWidth&&r&&!r.disabled&&i.length>=4){let n=getComputedStyle(e);t.font=n.font||[n.fontWeight,n.fontSize,n.fontFamily].join(` `);let r=e.clientWidth-parseFloat(n.paddingLeft)-parseFloat(n.paddingRight)-22;a=t.measureText(i).width>r}a?(n||(n=document.createElement(`span`),n.className=`reading-choice`,n.setAttribute(`aria-hidden`,`true`),e.after(n)),n.textContent!==i&&(n.textContent=i)):n?.remove()}var ia;function aa(e){if(ia??=document.createElement(`canvas`).getContext(`2d`))for(let t of e.querySelectorAll(`label > select:not([multiple]),.catalog-field > select`))ra(t,ia)}var oa={title:`試一個科目活動`,steps:[[`揀一樣有興趣的事`,`在「探索科目」按「畫畫及設計」，或在搜尋欄打「畫畫」。`,`[data-j-topic='畫畫及設計'], #jr-query`],[`看看「試一試」`,`照卡上的小任務做一次。想了解這科平日學甚麼，可展開「我適合讀這科嗎？」。`,`[data-j-subject] details > summary`],[`想想哪一步最好玩`,`試講一句「我最鍾意＿＿，因為＿＿」。再按「再試一個活動」比較一下。`,`[data-j-again]`]],demo:[[`阿晴喜歡畫畫`,`畫畫及設計`,`她揀了這個興趣，在結果找到「視覺藝術」。`],[`試做海報`,`同一個跑手，兩個位置`,`她畫兩張校運會海報，一張把跑手放中間，另一張放左邊，請同學說出第一眼看到甚麼。`],[`說出自己的發現`,`「跑手移到左邊，大家就先睇到日期！」`,`阿晴發現自己鍾意安排畫面。下次她想試試為故事畫分鏡。`]],terms:[[`試一試`,`做個小任務，睇吓自己鍾唔鍾意。唔使交功課，亦唔計分。`],[`學習領域`,`將有關連嘅科目放埋一組，例如音樂同視覺藝術都屬於藝術教育。`]]},sa={title:`對照兩個科目活動`,steps:[[`搵第一科`,`在「探索科目」搜尋「做實驗」，或輸入科目名稱。`,`#jr-query`],[`加入兩科`,`在第一張科目卡按「加入對照」，再揀另一科。改搜尋詞會保留第一科。`,`[data-pair-id][aria-pressed=false]`],[`比較做法`,`在「活動對照」看看兩個任務，揀一科繼續了解。想改選，可按「換走」其中一科。`,`[data-j-pair] h3`]],demo:[[`小文想做實驗`,`生物　1 / 2`,`她在生物卡按「加入對照」，打算比較樹蔭下和空地上的植物。`],[`再揀一科`,`生物、化學　2 / 2`,`她搜尋「化學」，再按「加入對照」。化學活動是比較兩件鐵製品的鏽跡。`],[`揀想追查的問題`,`「點解有油漆嗰邊冇乜鏽？」`,`她想研究金屬為何生鏽，展開「分開看每科的升學方向」，再按「了解化學」。`]],terms:[[`活動對照`,`將兩個活動放埋一齊睇，諗吓想再做邊種。唔會改動首選或後備。`],[`探索方向`,`可以繼續了解嘅學科或工作。你仲可以試其他方向。`]]},ca={title:`排首選和後備`,steps:[[`揀首選`,`在「探索科目」找到想讀的科目，逐科按「加入首選」。`,`[data-j-add][data-j-plan='0'][aria-pressed=false]`],[`核對學校選科欄`,`按「比較組合」，照學校的選科表填欄。同欄時先問清楚有沒有其他時段，才改欄或換科。`,`[data-j-combination='0'] [data-j-block]`],[`再排一個可接受的組合`,`按「排後備」再選科。在「比較組合」查看兩邊保留了甚麼科目，帶着問題問老師。`,`[data-plan-guide='2']`]],demo:[[`小澄的首選`,`生物、化學`,`她在兩張科目卡按「加入首選」，再到「比較組合」。`],[`發現撞欄`,`生物第 2 欄　化學第 2 欄`,`兩科同一時間上堂。這份虛構選科表顯示生物還有第 3 欄，化學只有第 2 欄。`],[`改一欄，保留兩科`,`生物第 3 欄　化學第 2 欄`,`時段分開了。她再試排後備，並向學校核對實際開科及學額。`]],terms:[[`首選、後備`,`首選係最想讀嘅組合。萬一派唔到，可以考慮第二個組合，叫做後備。`],[`撞欄`,`兩科排喺同一節上堂，可能只可以揀一科。要用自己學校嘅選科表核對。`],[`M1、M2`,`數學延伸部分。M1 係微積分與統計，M2 係代數與微積分，最多揀一個。`]]},la={title:`核對校本選科表`,steps:[[`找學校通告`,`先核對學年及選科數目，按通告設定最少和最多選修科數。`,`.jr-grid-editor select`],[`逐科對照`,`在「快速找欄次」搜尋科目，勾選校方列出的所有可選欄次。不要猜測未公布的時段。`,`[data-grid-query]`],[`再看組合`,`確認開科和欄次後，按「套用並安排欄次」。看看首選和後備有沒有撞欄。`,`.jr-apply button`]],demo:[[`小澄查看示例通告`,`最少 2 科　最多 3 科`,`她先把選修科數目填入表格。這些只是虛構的示範數字。`],[`核對各科欄次`,`生物第 2、3 欄　化學第 2 欄`,`她在生物一行勾選兩欄，在化學一行只勾選第 2 欄。`],[`套用並安排欄次`,`生物第 3 欄　化學第 2 欄`,`兩科可分開上堂。小澄還要問學校有多少學額。`]],terms:[[`校本選科表`,`你學校列出嘅科目同上堂時段。每間學校可以唔同。`],[`草稿`,`改咗但未套用嘅選科表。套用之後先會用新表排欄。`]]},ua={role:{title:`由興趣搵職業`,steps:[[`試講你鍾意做甚麼`,`在「搜尋職業名稱」打「我想幫人」或「我鍾意動物」。已有目標也可直接打職業名稱。`,`#occupation-query`],[`揀一份工作`,`打開「選擇職業」，揀一個感興趣的例子。沒有結果時可試較短的字詞。`,`#occupation-role`],[`看看日常任務`,`看看這份工作每日做甚麼。想知道要讀甚麼，可按「配對相關課程」。`,`[data-occ-match]`]],demo:[[`阿言想照顧動物`,`我鍾意動物`,`他輸入這句話，找到與動物照顧有關的職業。`],[`揀一個職業`,`獸醫`,`他想知道除了照顧動物，獸醫還要怎樣向主人解釋病情。`],[`看看入行準備`,`配對相關課程`,`他記下要核對的問題：「讀完呢個課程，可唔可以申請註冊？」再查看相關院校及專業機構的要求。`]],terms:[[`入行準備`,`做呢份工之前要學嘅技能、要讀嘅課程或者要攞嘅資格。`],[`註冊`,`有啲工要符合專業機構嘅要求，獲准登記先做得。讀完有關課程都要再核對。`]]},match:{title:`按興趣探索課程`,steps:[[`從一個興趣開始`,`在「感興趣的活動」勾選一項，例如「教學與助人」。可以多選。`,`input[name=areas]`],[`按需要加條件`,`想縮小範圍，可填職業目標。未有目標就留空，直接按「探索合適課程」。`,`[data-guide-submit]`],[`看看配對原因`,`先看課程卡列出的興趣或強項，再按「詳情」核對課程內容和學年。`,`[data-guide-course]`]],demo:[[`阿欣愛幫同學溫習`,`教學與助人`,`她勾選這項興趣，暫時留空職業目標。`],[`探索合適課程`,`興趣 · 教學與助人`,`她看見教育及社會服務方向的建議，留意每張卡上的配對原因。`],[`試一個小任務`,`設計五分鐘教學`,`她試向同學解釋一道數學題，發現自己喜歡用圖解說。之後再按「詳情」看看課程會學甚麼。`]],terms:[[`強項`,`你做得比較順手嘅事，例如解釋、分析或者製作。`],[`配對原因`,`話你知點解會見到呢個建議。實際入學資格要另外核對。`]]},catalogue:{title:`搵課程練面試`,steps:[[`輸入一個關鍵字`,`在「搜尋課程」試打「護理」或課程編號。未有方向，可按「瀏覽全部課程」。`,`#catalog-search`],[`認清課程和學年`,`看看院校、編號和學年。展開「詳情、出路及教師同題」可先看課程詳情。`,`#catalog-results .tile-more summary`],[`揀練習長度`,`想先練兩題可按「5 分鐘短練」。有充足時間才揀「完整面試」。`,`#catalog-results [data-quick]`]],demo:[[`阿鋒想學寫程式`,`VTC 軟件工程`,`他把機構和學科一起輸入搜尋欄。`],[`確認課程`,`IT114105 · 軟件工程高級文憑`,`他對照課程編號和報讀學年，展開詳情，先看題庫。`],[`試練兩題`,`5 分鐘短練`,`他核對課程名稱及作答語言，再按「開始短練」。`]],terms:[[`學年`,`課程所屬嘅入學年度，例如 2027/28。唔同學年嘅要求可能會變。`],[`課程編號`,`院校用嚟分辨課程嘅代號。兩個課程個名好似，可以再核對編號同院校。`]]},dse:{title:`用預計成績配對課程`,steps:[[`先填一科`,`例如在「中國語文」揀預計等級。未知的科目留空。填選修科時記得同時揀科目和等級。`,`#dse-zh`],[`看看初步結果`,`按「先看初步結果」或「配對課程」。想找指定課程，可在結果區輸入關鍵字。`,`[data-dse-check]`],[`分清欠成績和待核實`,`有「補填」按鈕可回去填成績。若要向院校核實，展開「查看完整要求及來源」。`,`.dse-details summary`]],demo:[[`阿琳只知道中文成績`,`中國語文　4 級`,`其他先留空，她按「先看初步結果」，再搜尋「VTC 軟件工程」。`],[`補一科成績`,`英國語文　3 級`,`看到「尚欠成績」，她按「補填英文成績」，揀 3 級，再按「更新並返回課程」。`],[`回到原課程`,`還要核對其他科目`,`搜尋詞仍然保留。她展開完整要求，記下還欠哪些成績。試算不能預測取錄。`]],terms:[[`預計成績`,`估計自己有機會考到嘅等級。未有把握就留空，唔好當成零分。`],[`尚欠成績`,`仲有資料未填，暫時核對唔到部分要求。`],[`須向院校核實`,`有要求要再查院校公布。即使填齊成績，都未必判斷得到。`]]},practice:{title:`開始 5 分鐘短練`,steps:[[`核對課程`,`看看課程名稱和學年。想改選，可在「課程與學年」揀另一項。`,`#lesson-form [name=course]`],[`按需要改設定`,`可改主題、語言和作答時間。想慢慢想，選「自行計時」。`,`#lesson-form [name=topic]`],[`開始答兩題`,`按「開始短練」，答第一題和追問。答完看回饋，揀一點試改。`,`[data-launch]`]],demo:[[`阿琪想練自我介紹`,`自我介紹 · 廣東話 · 自行計時`,`她核對課程，改好設定後按「開始短練」。`],[`先答題，再補充`,`「我鍾意幫同學整筆記。」`,`她在追問補充一次整理筆記的經歷，解釋自己做過甚麼。`],[`看回顧，再說一次`,`「我將實驗步驟畫成流程圖，方便大家核對。」`,`重答時，她補上一個聽得明、看得見的例子。`]],terms:[[`追問`,`答完第一題，面試官再問多一條，等你講多啲細節。`],[`自行計時`,`你可以按自己步速練習。五分鐘係建議用時。`]]},interview:{title:`答一道面試題`,steps:[[`先聽清楚問題`,`可按「朗讀題目」。想問清楚，可展開「需要幫忙？」再按「解釋題目」。`,`.question-tools summary`],[`用自己舒服的方式回答`,`可按「打字」先寫一句，再補一個例子。揀錄音時，錄完可先回聽。`,`[data-mode=type]`],[`檢查再確認`,`有引用材料可標記資料。準備好才按「確認回答」。按鈕未能使用時，先檢查有沒有填寫答案。`,`[data-action=submit]`]],demo:[[`看看模擬題目`,`你怎樣解決小組合作的困難？`,`小健揀「打字」，先想起一次同學重複做了同一部分的經歷。`],[`寫下做法`,`「我開咗一張分工表，每人揀一項工作。」`,`他再補充結果：「大家知道邊個做緊咩，冇再重複做。」`],[`確認再聽追問`,`「如果有人趕唔切，你會點做？」`,`他按「確認回答」，再想下一步怎樣協調。你的題目和追問可能不同。`]],terms:[[`引用材料`,`用題目提供嘅資料去支持自己嘅講法，例如講出一個數字，再解釋佢有咩意思。`],[`重答`,`再試一次，集中改一點，例如補一件自己做過嘅事。`]]}};function da(e,t,n){if(e!==`junior`)return Object.hasOwn(ua,e)?ua[e]:null;if(n===`school`)return la;if(n===`compare`)return{...ca,steps:[[`核對首選`,`看看首選組合。未揀科目時，先回「探索科目」加入首選。`,`[data-j-combination='0'] h4`],...ca.steps.slice(1)]};let r=t===1?oa:t===2?sa:{...ca,steps:[ca.steps[0],[...ca.steps[1].slice(0,2),`[data-j-step=compare]`],[`揀後備`,`回到「探索科目」，按「加入後備」。再到「比較組合」核對兩邊的欄次。`,`[data-j-add][data-j-plan='1'][aria-pressed=false]`]]};return n===`intro`?{...r,steps:[[`先開「探索科目」`,`選好自己的年級，再按「探索科目」。`,`[data-j-step=pick]`],...r.steps]}:r}function eo(e,t,n){if(e!==`junior`)return da(e);let r=n.querySelector(`[data-j-step][aria-current]`)?.dataset.jStep;return da(e,Number(n.querySelector(`[data-j-grade][aria-pressed=true]`)?.dataset.jGrade)||(n.querySelector(`[data-j-topics]`)?1:n.querySelector(`[data-j-pair]`)?2:r===`pick`?3:t),r)}function to(e,{grade:t,trigger:n,root:r}){if(!r?.isConnected||document.querySelector(`dialog[data-student-guide][open]`))return;let i=eo(e,t,r);if(!i)return;let a=document.createElement(`dialog`);a.dataset.studentGuide=e,a.setAttribute(`aria-labelledby`,`student-guide-title`),a.innerHTML=`
    <header>
      <h2 id="student-guide-title" data-guide-title></h2>
      ${ea()}
      <button type="button" data-guide-close aria-label="關閉操作指引">關閉</button>
    </header>
    <div class="sg-modes" role="group" aria-label="選擇指引方式">
      <button type="button" data-guide-mode="steps" autofocus>教我點做</button>
      <button type="button" data-guide-mode="demo">示範一次</button>
      <button type="button" data-guide-mode="terms">我睇唔明</button>
    </div>
    <section data-guide-body tabindex="-1"></section>
    <div class="sg-pages">
      <button type="button" data-guide-back>上一步</button>
      <button type="button" data-guide-next>下一步</button>
      <button type="button" data-guide-repeat>再看一次</button>
    </div>
    <button type="button" data-guide-try>我想自己試</button>`;let o=e=>a.querySelector(e);o(`[data-guide-title]`).textContent=i.title;let s=o(`[data-guide-body]`),c=n||document.activeElement,l=`steps`,u=0;function d(){let e=i.steps[u][2];return[...r.querySelectorAll(e)].find(e=>e.getClientRects().length&&!e.matches(`:disabled`)&&!e.closest(`[hidden]`))}function f(e,t,n){let r=document.createElement(t);return r.textContent=n,e.append(r),r}function p(){let e=i[l],t=l===`demo`,n=l===`terms`,r=u===e.length-1;for(let e of a.querySelectorAll(`[data-guide-mode]`))e.setAttribute(`aria-pressed`,String(e.dataset.guideMode===l));if(s.replaceChildren(),n){f(s,`h3`,`用廣東話講清楚`);let t=f(s,`dl`,``);for(let[n,r]of e)f(t,`dt`,n),f(t,`dd`,r)}else{let[n,r,i]=e[u],a=f(s,`div`,(t?`虛構示範`:`操作指引`)+` · 第 `+(u+1)+` / `+e.length+` 步`);if(a.className=`sg-progress`,f(s,`h3`,n),t)f(s,`strong`,r),f(s,`p`,i),f(s,`small`,`只供示範，不會改動你的資料。`);else if(f(s,`p`,r),d()){let e=f(s,`button`,`帶我到這一步 →`);e.type=`button`,e.dataset.guideFocus=``}else f(s,`small`,`這個位置暫時未能使用，可先完成前面的操作。`)}o(`[data-guide-back]`).hidden=n||u===0,o(`[data-guide-next]`).hidden=n||r,o(`[data-guide-repeat]`).hidden=n||!r,o(`.sg-pages`).hidden=n,a.open&&(s.focus({preventScroll:!0}),a.scrollTop=0,s.getBoundingClientRect().top>a.getBoundingClientRect().bottom-80&&s.scrollIntoView({block:`start`,behavior:`instant`}))}function m(e){a.close(),a.remove();let t=e?.isConnected?e:c;t?.isConnected&&(e&&!t.matches(`button,input,select,textarea,summary,[tabindex]`)&&(t.tabIndex=-1,t.addEventListener(`blur`,()=>t.removeAttribute(`tabindex`),{once:!0})),t.focus({preventScroll:!0}),e&&t.scrollIntoView({block:`center`,behavior:`instant`}))}return a.onclick=e=>{e.stopPropagation();let t=e.target.closest(`button`);if(!t)return;let n=t.dataset;if(n.largeText===void 0){if(n.guideClose!==void 0||n.guideTry!==void 0)return m();if(n.guideFocus!==void 0)return m(d());n.guideMode?(l=n.guideMode,u=0):n.guideNext===void 0?n.guideBack===void 0?n.guideRepeat!==void 0&&(u=0):u--:u++,p()}},a.oncancel=e=>{e.preventDefault(),m()},a.onclose=()=>a.remove(),a.onkeydown=e=>{if(e.stopPropagation(),e.key!==`Tab`)return;let t=o(`[data-large-text]`),n=o(`[data-guide-try]`);e.target===(e.shiftKey?t:n)&&(e.preventDefault(),(e.shiftKey?n:t).focus())},p(),document.body.append(a),a.showModal(),a}var no={intro:`選科入門`,pick:`探索科目`,compare:`比較組合`,school:`校本選科`},ro=[``,`中一`,`中二`,`中三`,`中四`,`中五`,`中六`];function io({tab:e,visit:t},n,r){let{junior:i,match:a,dse:o,progress:s,profile:c}=n;switch(e){case`junior`:{let e=t.pair?.length;if(e&&i.step===`pick`)return e===1?`已揀 1 科，再揀一科對照`:`已揀 2 科，對照學習活動`;let[n,r]=i.plans.map(e=>e.ids.length);return i.step===`school`?i.school?`已套用校本表，核對欄次`:`繼續核對校本選科表`:n||r?`首選 ${n} 科，後備 ${r} 科`:no[i.step]}case`match`:{let e=a.areas.length+a.skills.length+a.styles.length;return e?`已選 ${e} 項興趣、強項或學習方式`:a.job?`按職業查看課程`:`試揀一項興趣`}case`role`:return t.occupation?.title?`繼續看工作內容和入行準備`:`試換一個職業或興趣`;case`dse`:{let e=t.dsePair?.length;if(o.checked)return e===2?`繼續比較 2 個課程`:e===1?`已選 1 個課程，可再選一個`:`查看配對及入學要求`;let{zh:n,en:r,math:i,csd:a,extGrade:s,electives:c}=o.input;return[n,r,i,a,s,...c.map(e=>e[1])].some(Boolean)?`已填部分資料，繼續配對`:`可以先填一科成績`}case`list`:return r?`已收藏 ${r} 項，核對申請進度`:`看看如何收藏課程`;case`path`:return`查看升學途徑和預計開支`;case`progress`:return s.history.length?`已記錄 ${s.history.length} 次練習，可再練習`:`看看面試準備清單`;case`updates`:return`核對課程及院校消息`;case`portfolio`:return c.targets.length?`已設 ${c.targets.length} 個課程目標`:`整理興趣和下一步`;case`catalogue`:return`返回課程搜尋和面試練習`}}function ao(e,t,n,r,i,a){if(!e.length&&!i)return``;let o=e.map(e=>{let{tab:i,visit:a}=e,o=ro[a.grade],s=i===`catalogue`?`課程名錄`:r[i];return{id:i,title:(o?o+` · `:``)+s,hint:io(e,t,n)}});i&&o.unshift(i);let s=({id:e,title:t,hint:n},r=!1)=>`<div class="continue-row">
    <div><strong>${t}</strong><p>${n}</p></div>
    <button type="button" class="${r?`cta`:`outline`} small" data-resume="${e}" aria-label="繼續${t}">繼續 →</button>
  </div>`;return`<section class="continue-card" aria-label="本分頁進度">
    <div class="continue-head"><h2>接住做</h2>${a?`<button type="button" class="back small" data-finish-shared>清除並交機</button>`:``}</div>
    ${s(o[0],!0)}
    ${o.length>1?`<details><summary>其他進度（${o.length-1}）</summary>${o.slice(1).map(e=>s(e)).join(``)}</details>`:``}
    <p class="continue-hint">只限本分頁，重新載入或關閉後會失去接續位置。${a?`用完請按「清除並交機」。`:`可在生涯檔案另存規劃。`}${i?`答案和錄音不會存入檔案。`:``}</p>
    <div class="continue-options">
      ${i?`<button type="button" class="path-text" data-discard-practice>清除這次練習</button>`:``}
      ${e.length?`<button type="button" class="path-text" data-toggle-visits aria-expanded="true">隱藏工具進度</button>`:``}
    </div>
  </section>`}var D={junior:`初中選科`,match:`課程探索`,role:`職業探索`,dse:`DSE 配對`,path:`升學路線`,list:`我的清單`,progress:`面試訓練`,updates:`院校更新`,portfolio:`生涯檔案`},oo={portfolio:`M4 4h5l2 3h9v13H4z M8 11h8 M8 15h5`,progress:`M3 4v16h18 M7 15l4-5 3 2 6-8 M15 4h5v5`,updates:`M4 17h16l-2-3V9a6 6 0 0 0-12 0v5z M10 20h4 M12 3V1`,junior:`M2 5c3-1 7-1 10 1 3-2 7-2 10-1v14c-3-1-7-1-10 1-3-2-7-2-10-1z M12 6v14`,list:`M6 3h12v18l-6-4-6 4z M9 7h6`,dse:`M4 4h16v16H4z M8 8h8 M8 13h1m3 0h1m3 0h1M8 17h1m3 0h1m3 0h1`,match:`M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z`,role:`M3 7h18v13H3z M8 7V4h8v3 M3 11l9 3 9-3 M12 12v4`,path:`M4 5h12a4 4 0 0 1 0 8H8a3 3 0 0 0 0 6h11M16 16l3 3-3 3`},so={progress:()=>E(()=>import(`./progress-BwFMS9n3.js`).then(e=>e.renderProgress),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]),import.meta.url),portfolio:()=>E(()=>import(`./portfolio-view-bCTQZnN7.js`).then(e=>e.renderPortfolio),__vite__mapDeps([10,11,9,2,3,4,6,12,8,13,14,5,7,15,16,1,17]),import.meta.url),updates:()=>E(()=>import(`./updates-yjGHbVif.js`).then(e=>e.renderUpdates),__vite__mapDeps([18,2,3,4,8,19,1,20]),import.meta.url),junior:()=>E(()=>import(`./junior-view-CFKc30q-.js`).then(e=>e.renderJunior),__vite__mapDeps([21,22,2,3,4,23,11,9,6,12,13,14,5,8,1,16,24,25]),import.meta.url),list:()=>E(()=>import(`./plan-list-DfAHbmwq.js`).then(e=>e.renderList),__vite__mapDeps([26,3,8]),import.meta.url),dse:()=>Promise.all([E(()=>import(`./dse-view-BNTcMTSK.js`),__vite__mapDeps([27,22,23,2,3,4,12,1,28,25]),import.meta.url),E(()=>Promise.resolve({}),__vite__mapDeps([29]),import.meta.url)]).then(([e])=>e.renderDse),match:()=>E(()=>import(`./subject-guide-DKxvHvzt.js`).then(e=>e.renderMatch),__vite__mapDeps([30,13,14,2,3,4,5,6]),import.meta.url),path:()=>E(()=>import(`./education-path-AdHDQsY2.js`).then(e=>e.renderPath),__vite__mapDeps([31,2,3,4,5,6,1,8]),import.meta.url),role:()=>E(()=>import(`./occupation-view-CxWNuJLh.js`).then(e=>e.renderOccupation),__vite__mapDeps([32,2,3,4,23,12,16,5,6,8,33,25]),import.meta.url)},co=S.filter(e=>!e.intake&&!e.archived),lo=new Set(co.map(e=>e.index)),uo=e=>`<svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${oo[e]}"/></svg>`,es={junior:`data-j-subject`,updates:`data-update-index`,list:`data-application`,match:`data-guide-result`,path:`data-route-index`,dse:`data-dse-index`};function ts(e,t,n){let r=es[n],i=e.closest(`dialog`),a=i.querySelector(`.tool-switch`);function o(){t.sections=Array.from(e.querySelectorAll(`details`),(e,t)=>{if(!e.open||e.matches(`.plan-check`))return null;let n=r&&e.closest(`[${r}]`)?.getAttribute(r);return{index:t,key:r,id:n,label:e.querySelector(`summary`)?.textContent}}).filter(Boolean)}return a.querySelector(`summary`).addEventListener(`click`,()=>{a.open||(t.scroll=i.scrollTop,o(),t.focus=`menu`)}),e.addEventListener(`click`,n=>{let a=n.target.closest(`button`),s=r&&a?.closest(`[${r}]`),c=a?.getAttributeNames().find(e=>e.startsWith(`data-`));if(delete t.focus,a&&o(),t.scroll=i.scrollTop,!c)return;let l=(e,t)=>`[${t}="${CSS.escape(e.getAttribute(t))}"]`,u=(s?l(s,r)+` `:``)+`button`+l(a,c);e.querySelectorAll(u).length===1&&(t.focus=u,t.y=a.getBoundingClientRect().top-i.getBoundingClientRect().top)},!0),()=>{o(),delete t.focus,i.open&&(t.scroll=i.scrollTop)}}function ns(e,t){let n=e.closest(`dialog`),r=t.focus===`menu`,i=r?n.querySelector(`.tool-switch summary`):t.focus&&e.querySelector(t.focus);if(delete t.focus,t.sections?.length){let n=e.querySelectorAll(`details`);for(let{index:e,key:r,id:i,label:a}of t.sections){let t=n[e];(i===void 0||t?.closest(`[${r}]`)?.getAttribute(r)===i)&&t&&a&&t.querySelector(`summary`)?.textContent===a&&(t.open=!0)}delete t.sections}if(!r&&i)for(let e=i.closest(`details`);e;e=e.parentElement?.closest(`details`))e.open=!0;if(t.scroll!==void 0&&(n.scrollTop=t.scroll),(i||e).focus({preventScroll:!0}),r&&i){let e=n.scrollTop,t=new AbortController;for(let e of[`pointerdown`,`keydown`,`wheel`,`touchmove`])n.addEventListener(e,()=>t.abort(),{once:!0,passive:!0,signal:t.signal});requestAnimationFrame(()=>requestAnimationFrame(()=>{!t.signal.aborted&&document.activeElement===i&&!i.parentElement.open&&(n.scrollTop=e),t.abort()}));return}if(!i)return;let a=n.getBoundingClientRect();n.scrollTop+=i.getBoundingClientRect().top-a.top-t.y;let o=i.getBoundingClientRect(),s=Math.max(n.querySelector(`.dialog-head`).getBoundingClientRect().bottom,e.querySelector(`.jr-steps`)?.getBoundingClientRect().bottom??0);(o.top<s||o.bottom>a.bottom)&&i.scrollIntoView({block:`center`,behavior:`instant`})}var rs=[[`自我認識`,[`intro`,`experience`,`experience-follow`],`揀一次經歷，講出自己做過嘅一步，再講你從中認識到自己邊個特點。`],[`課程認識`,[`motive`,`motive-follow`,`study-plan`],`揀一項課程內容，講清楚點解想學，同埋你打算點樣練習。`],[`邏輯思維`,[`evidence`,`evidence-follow`],`指出一項數字或觀察，講清楚佢點樣影響你嘅判斷，再諗一項要核對嘅資料。`],[`解難能力`,[`scenario`,`scenario-follow`,`course-case`],`先講一個限制，再提出可行嘅第一步，同埋點樣知道有冇改善。`],[`溝通表達`,[`practical`,`closing`,`final-remarks`],`先用一句話講重點，再按聽眾需要示範、補充或者提問。`],[`團隊協作`,[`collaboration`],`先回應一位組員嘅具體意見，再提議點分工、試行或者核對結果。`]],is={intro:[`我講出自己一個特點。`,`我用親身經歷說明呢個特點。`],experience:[`我交代咗自己喺件事入面嘅角色。`,`我講出自己做過嘅一步同結果。`],"experience-follow":[`我用原本嘅經歷回應追問。`,`我講出一項觀察或者可以改善嘅地方。`],motive:[`我指出一項課程內容或想學嘅技能。`,`我解釋咗呢一點同報讀原因嘅關係。`],"motive-follow":[`我直接回應老師追問嘅細節。`,`我講清楚呢點對我學習嘅意義。`],"study-plan":[`我提出一個具體學習目標。`,`我交代咗實際練習或者檢查進度嘅方法。`],evidence:[`我引用咗材料入面嘅數字或觀察。`,`我解釋咗呢項資料點樣影響結論。`],"evidence-follow":[`我沿用材料入面一項具體資料。`,`我解釋咗要再核對乜嘢，或乜嘢會改變判斷。`],scenario:[`我指出呢個處境最需要處理嘅問題。`,`我提出第一步同選擇呢一步嘅原因。`],"scenario-follow":[`我回應咗新條件。`,`我解釋咗點樣調整原來嘅做法。`],"course-case":[`我提出一個符合情境嘅做法。`,`我交代咗點樣檢查成效或者處理限制。`],practical:[`我用聽眾容易明白嘅方式介紹重點。`,`我用例子或者實際步驟示範。`],closing:[`我清楚提出一個問題，或者表明冇補充。`,`我用合適嘅語氣回應老師。`],"final-remarks":[`我簡明咁補充重點，或者禮貌道謝。`,`我用完整嘅句子結束面試。`],collaboration:[`我指出一位組員嘅意見或需要。`,`我提出全組可以試行嘅下一步。`]},as=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),os={firstTry:[`我講出一個可行嘅第一步。`,`我解釋咗點解會由呢一步開始。`],exploreInterest:[`我講出一個想了解嘅問題。`,`我講咗想點探索呢個問題。`],observation:[`我指出一個親眼見到或聽到嘅細節。`,`我分開咗實際觀察同自己嘅推測。`],teamRole:[`我指出小組要完成嘅工作。`,`我講清楚邊一步由我負責。`],personalAction:[`我交代自己有冇參與。`,`我解釋咗自己做過或觀察到嘅一步。`],assessAction:[`我講出檢查做法有冇幫助嘅方法。`,`我講出一項前後差異或冇改變嘅地方。`],verifyResult:[`我指出一項資料來源。`,`我解釋咗點樣核對結果。`],fairComparison:[`我指出比較時要保持相同嘅條件。`,`我解釋咗點解呢個條件重要。`],evidenceLimit:[`我講出證據嘅一項限制。`,`我解釋咗可以點樣再核對。`],transfer:[`我指出下次可以用到嘅經驗。`,`我講出會點樣實際應用。`],testPlan:[`我提出一項可以觀察嘅指標。`,`我講出比較結果嘅方法。`],verifyPlan:[`我講出打算先核對嘅資料。`,`我解釋咗佢可以確認邊一點。`],addressChallenge:[`我講出一個可行嘅第一步。`,`我解釋咗呢一步可以處理邊個問題。`],planLimit:[`我指出一項可能影響結果嘅限制。`,`我講出可以點樣處理。`],tradeOff:[`我指出有資源限制時會保留嘅部分。`,`我解釋咗自己嘅取捨。`],shortExperience:[`我講出一個具體情況。`,`我指出一個觀察或打算嘗試嘅做法。`],shortScenario:[`我指出想先了解嘅一件事。`,`我講出佢點樣影響判斷。`],shortMotive:[`我講出想學嘅內容。`,`我講出令我感興趣嘅原因。`],courseLink:[`我講出一個具體細節。`,`我解釋咗佢點樣影響我揀課程。`],applyLearning:[`我指出一個實際問題。`,`我解釋想學嘅技能可以點樣幫到我。`]};function ss(e){let t=e.preceding?.followUp?.probe,n=e.followUp?.probe,r=os[t]??ar(e.grade)?.checks??is[e.key];return[`firstTry`,`exploreInterest`,`observation`].includes(n)&&(r=os[n]),e.key===`experience`&&[`testPlan`,`planLimit`,`tradeOff`].includes(n)&&(r=[`我分清楚計劃同已做過嘅事。`,`我提出一個可行嘅做法。`]),e.mode===`mic`&&e.clip?[`我已回聽呢段錄音。`,...r]:e.mode===`type`&&!lr(e)?r:[]}function cs(e,t=new Map){let n=new Map(e.map(e=>[e.key,e]));return rs.map(([e,r,i])=>{let a=r.map(e=>n.get(e)).filter(Boolean),o=a.filter(e=>![`skip`,`pending`].includes(e.mode)),s=o.find(e=>{let n=ss(e);return n.length&&n.every((n,r)=>t.get(e.key)?.[r]===!0)}),c=s?`已展示`:o.length?`可以加強`:`尚未練習`,l=s?`按你嘅自評，以下至少一題已做到該題全部重點。`:o.length?o.some(e=>ss(e).length)?`重讀或回聽原答，再勾選自己有做到嘅重點。`:`未有可供自評嘅完整回答。試用自己嘅說話重答一次。`:`今局未有提交相關答案。`,u=a.find(e=>e.followUp?.probe)?.followUp.probe;return{title:e,status:c,reason:l,questions:a,tip:u===`firstTry`?`未試過都可以。提出一個可行嘅第一步，再解釋點解會咁做。`:u===`observation`?`描述一項你見到嘅細節，講明邊部分仲要確認。`:u===`exploreInterest`?`諗一個自己想了解嘅問題，再講會點搵答案。`:i,retry:a.find(e=>!e.key.endsWith(`-follow`))?.key}})}function ls(e,t,n,r){let i=ss(e),a=e.key,o;o=e.mode===`skip`?`你略過咗呢題。`:e.mode===`pending`?`呢題未作答。`:e.mode===`mic`?e.clip?r(e.clip):`未有可回聽嘅錄音。`:e.mode===`choice`?`只揀咗答題方向「`+as(e.text)+`」。`:`<blockquote lang="`+as(e.language)+`">`+as(e.text)+`</blockquote>`+(lr(e)?`可以先請老師澄清，再試答一個具體例子。`:``);let s=i.map((e,t)=>`<label>
    <input type="checkbox" data-competency-check="${a}" data-point="${t}" ${n.get(a)?.[t]?`checked`:``}>
    <span>${e}</span></label>`).join(``);return`<div class="competency-answer">
    <h4>${as(t(a))}</h4>
    <p class="hint" lang="${as(e.language)}">${as(e.prompt)}</p>
    <div class="competency-evidence">${o}</div>
    ${s?`<fieldset><legend>${as(t(a))}自評</legend>${s}</fieldset>`:``}
  </div>`}function us(e,t,n,r){return`<section class="panel competency-review" aria-labelledby="competency-title">
    <h2 id="competency-title">六項能力回顧</h2>
    <p class="hint">展開每項睇原答。按你嘅自評，同一題勾齊重點就會標為「已展示」。未完成自評或只揀方向會顯示「可以加強」。呢度唔會按錄音內容評分。自評只留喺今局，唔影響上面嘅摘要。</p>
    ${cs(e,n).map((e,i)=>`<details data-competency="${i}">
      <summary>${e.title}<span data-competency-status="${e.status}">${e.status}</span></summary>
      <p role="status" class="hint" data-competency-reason>${e.reason}</p>
      ${e.questions.map(e=>ls(e,t,n,r)).join(``)}
      <p class="note">${e.tip}</p>
      ${e.retry?`<button type="button" class="outline" data-retry-topic="${e.retry}">重答「${as(t(e.retry))}」</button>`:``}
    </details>`).join(``)}
  </section>`}function ds(e,t,n){let r=e.closest(`[data-competency]`);if(!r)return;let i=e.dataset.competencyCheck,a=Number(e.dataset.point),o=t.find(e=>e.key===i);if(!o||!Object.hasOwn(is,i)||!Number.isInteger(a)||a<0||a>=ss(o).length)return;let s=[...n.get(i)||[]];s[a]=e.checked,n.set(i,s);let c=cs(t,n)[Number(r.dataset.competency)],l=r.querySelector(`[data-competency-status]`);l.dataset.competencyStatus=l.textContent=c.status,r.querySelector(`[data-competency-reason]`).textContent=c.reason}var ec=50,tc=1500,nc=.014,rc=e=>Math.max(0,Math.min(1,e));function ic(e,t){return e[Math.floor((e.length-1)*t)]}function ac(e,t){let n=Array(60).fill(0);for(let{ms:r,rms:i}of e){let e=Math.min(n.length-1,Math.floor(r/t*n.length));n[e]=Math.max(n[e],i)}return n}function oc(e,t){if(!Number.isFinite(t)||t<=0||!e.length)return;let n=0,r=0;for(let{ms:i,rms:a}of e){if(!Number.isFinite(i)||i<n||i>t||!Number.isFinite(a)||a<0||a>1)return;r=Math.max(r,i-n),n=i}if(Math.max(r,t-n)>300||e.length*ec<t*.7)return;let i={durationMs:t,wave:ac(e,t)};if(t<2e3)return{...i,status:`short`};let a=e.map(e=>e.rms).sort((e,t)=>e-t),o=ic(a,.1),s=ic(a,.97);if(s<.003||s<o*1.9)return{...i,status:`unclear`};let c=Math.max(.002,s*.09,Math.min(o*2.5,s*.4)),l=e.filter(e=>e.rms>=c),u=[];for(let{ms:e}of l){let t=u.at(-1);!t||e-t.end>200?u.push({start:e,end:e,count:1}):(t.end=e,t.count++)}let d=u.filter(e=>e.count>=3);if(d.reduce((e,t)=>e+t.count,0)*ec<600)return{...i,status:`unclear`};let f=0;for(let e=1;e<d.length;e++)d[e].start-d[e-1].end-ec>=tc&&f++;let p=ic(l.map(e=>e.rms).sort((e,t)=>e-t),.8);return{...i,status:`measured`,waitMs:Math.max(0,d[0].start-ec),pauses:f,lowVolume:p<nc}}function sc(e,t=()=>{},n=globalThis){let r,i,a,o,s,c=!1,l=[];function u(){if(!c){c=!0,o!==void 0&&n.clearInterval(o);try{i?.disconnect()}catch{}try{a?.disconnect()}catch{}try{r?.close()?.catch(()=>{})}catch{}l.length=0}}try{let d=n.AudioContext||n.webkitAudioContext;if(!d)throw Error(`Web Audio unavailable`);s=n.performance.now(),r=new d,i=r.createMediaStreamSource(e),a=r.createAnalyser(),a.fftSize=2048,i.connect(a);let f=typeof a.getFloatTimeDomainData==`function`,p=f?new Float32Array(a.fftSize):new Uint8Array(a.fftSize);r.state===`suspended`&&r.resume().catch(u),o=n.setInterval(()=>{if(!(c||r.state!==`running`))try{f?a.getFloatTimeDomainData(p):a.getByteTimeDomainData(p);let e=0;for(let t=0;t<p.length;t++){let n=f?p[t]:(p[t]-128)/128;e+=n*n}let r=rc(Math.sqrt(e/p.length));l.push({ms:n.performance.now()-s,rms:r}),t(r)}catch{u()}},ec)}catch{u()}return{finish:function(){if(!c)try{return oc(l,n.performance.now()-s)}finally{u()}},cancel:u}}function cc(e){let t=Math.max(.03,...e);return`<svg class="voice-wave" viewBox="0 0 300 48" preserveAspectRatio="none" role="img" aria-label="錄音音量波形，由左至右顯示聲音強弱">
    ${e.map((e,n)=>{let r=Math.max(1,Math.round(21*Math.sqrt(rc(e/t)))),i=n*5+2.5;return`<line x1="${i}" x2="${i}" y1="${24-r}" y2="${24+r}"/>`}).join(``)}
  </svg>`}var lc=e=>(e/1e3).toFixed(1)+` 秒`;function uc(e){if(!e||!Number.isFinite(e.durationMs)||!Array.isArray(e.wave)||!e.wave.every(Number.isFinite))return``;let t=e.status===`measured`&&Number.isFinite(e.waitMs)&&Number.isInteger(e.pauses),n=[];return t?(e.lowVolume&&n.push(`收音偏細。試吓將咪移近少少，再回聽第一句。`),e.waitMs>=3e3&&n.push(`開口前可以先諗一個關鍵詞，用一句短答講重點，再補例子。`),e.pauses&&n.push(`回聽較長嘅停頓。如果當時搵緊字，試用「例如」接住講一件具體嘅事。`),n.length||n.push(`回聽第一句，試吓喺重點同例子之間停一停，俾聽眾跟上。`)):n.push(e.status===`short`?`錄音較短，未能估計等候同停頓。試講一個完整例子再回聽。`:`未能分辨說話同背景聲。試吓先回聽，再喺安靜位置試咪。`),`<section class="voice-feedback" aria-label="錄音回顧">
    <dl>
      <div><dt>錄音時長</dt><dd>${lc(e.durationMs)}</dd></div>
      ${t?`<div><dt>開口前等候</dt><dd>約 ${lc(e.waitMs)}</dd></div>
        <div><dt>較長停頓</dt><dd>${e.pauses} 次</dd></div>`:``}
    </dl>
    ${cc(e.wave)}
    ${n.map(e=>`<p>${e}</p>`).join(``)}
    ${t?`<p class="hint">按音量估算，背景聲會影響結果。只計回答中途至少 ${lc(tc)} 嘅停頓。</p>`:``}
  </section>`}var dc=`interview.recentCourses.v1`,el=`interview.lastDraw.v1:`;function tl(e,t){let n=[];for(let r=0;r<e.length;r++){let i=e.key(r);i?.startsWith(`interview.lastDraw.v1:`)&&(!t||t.has(i.slice(22)))&&n.push(i)}for(let t of n)e.removeItem(t);t||e.removeItem(dc)}function nl(e,t){return e&&e.mode===t.mode&&e.text===t.text&&e.clip===t.clip&&e.choice===t.choice&&e.materialCitation===t.materialCitation&&e.followUp?.zh===t.followUp?.zh}function rl(e){return!!(Number.isInteger(e?.choice)||e?.typed?.trim()||e?.clip||e?.materialCitation)}var il={campus:`從考生視角望向校園入口，學校門外掛有面試日指示牌`,study:`校園自修室，書桌上擺放面試準備文件`,reception:`從考生視角望向校園報到櫃位，職員坐喺櫃位後面`,waiting:`從考生座位望向面試室門口，旁邊有兩位考生等候`,interview:`李老師和陳老師坐在面試桌對面`,exit:`面試結束後從校園走廊望向學校出口`},al=(e,t=!1)=>`./scenes/${e}${t?`-mobile`:``}.webp`;function ol(e,t={}){let{className:n=``,note:r=``}=t;return`<div class="campus-stage ${n}" data-campus-stage="${e}">
    <span class="campus-picture" role="img" aria-label="${il[e]}"></span>
    ${r?`<span class="art-note">${r}</span>`:``}
  </div>`}var sl=[[0,`主畫面`,`揀課程後由面試通知開始。`],[2,`面試通知`,`閱讀報到時間、地點、文件和語言，然後前往接待處。`],[4,`校園報到`,`核對房間並出示文件，領取候考號碼。等候區叫到你嘅號碼先可以入場。`],[5,`面試室`,`可以喺答題工具請老師澄清題意。面試途中會按課程安排實作，小組協作題亦可以練習回應模擬考生。`],[8,`離場`,`補充最後一點後，聽老師交代模擬結果通知渠道，離場再睇練習報告。`],[6,`面試報告`,`答完即睇一個優點、一個改進重點和一個參考答法。可展開逐題回顧。`]],O={page:0,course:2,lang:b(C[2]),venue:``,index:0,draw:null,answers:new Map,queue:null,selfReview:[!1,!1]},{programme:cl,officialCourse:ll,courseDetails:ul,freeQuestion:dl,parentOf:eu,questionLabel:k,route:tu,question:A,isEnglish:nu,questionLanguage:ru,parentEntry:iu,content:au,currentPrompt:ou,cueFor:su,defaultResponse:cu,choiceOutline:lu,answeredCount:uu,reportEntries:du,entryFor:ed}=ir(O),td={choice:`選擇題`,type:`打字`,mic:`錄音`},nd=e=>String(e).padStart(2,`0`),j=document.querySelector(`#screen`),M=document.querySelector(`#dialog`);document.querySelector(`#scene-mode`).insertAdjacentHTML(`afterend`,ea());var rd=function(e,t){let n=document.documentElement,r;function i(){r=void 0;let n=t.open?t:e;aa(n);let i=n.querySelector(`[data-reading-return]`);if(!i)return;let a=na(i),o=t.open?t:e.querySelector(`#catalog-results`),s=t.open?t.clientHeight:innerHeight;if(!a||!o){i.hidden||=!0;return}let c=o.scrollHeight-(t.open?i.offsetHeight:0)<=s*1.35;i.hidden!==c&&(i.hidden=c);let l=a.matches(`input`)?`↑ 返回搜尋`:`↑ 回到頂部`;i.textContent!==l&&(i.textContent=l)}function a(){r??=requestAnimationFrame(i)}function o(){let e=window.visualViewport,t=e&&e.scale===1?Math.round(e.height):innerHeight;t<innerHeight-80?n.style.setProperty(`--available-height`,t+`px`):n.style.removeProperty(`--available-height`),n.classList.toggle(`short-view`,t<460),a()}document.addEventListener(`click`,e=>{let r=e.target.closest(`[data-large-text],[data-reading-return]`);if(!r)return;if(r.hasAttribute(`data-large-text`)){n.classList.toggle(`reading-large`);for(let e of document.querySelectorAll(`[data-large-text]`))e.setAttribute(`aria-pressed`,String(di()));a();return}let i=na(r);i&&(i.matches(`input`)?i.scrollIntoView({block:`center`,behavior:`instant`}):t.scrollTop=0,i.focus({preventScroll:!0}))},!0);let s=new MutationObserver(e=>{e.some(e=>e.type===`attributes`||e.target.matches?.(`select`)||e.addedNodes[0]?.nodeType===1||e.removedNodes[0]?.nodeType===1)&&a()}),c=new ResizeObserver(a);for(let n of[t,e])s.observe(n,{childList:!0,subtree:!0,attributeFilter:[`open`,`hidden`,`selected`]}),c.observe(n);return document.addEventListener(`change`,a),window.addEventListener(`resize`,o),window.visualViewport?.addEventListener(`resize`,o),o(),()=>{cancelAnimationFrame(r),i()}}(j,M),id=function({view:e=window,loadWorld:t=()=>E(()=>import(`./scene-world-yZI3i0Fn.js`),__vite__mapDeps([34,35,9]),import.meta.url)}={}){let{document:n,navigator:r}=e,i=e.matchMedia(`(prefers-reduced-motion: reduce)`),a=e.matchMedia(`(prefers-reduced-data: reduce)`),o=n.querySelector(`#scene-mode`),s=n.querySelector(`#scene-feedback`),c=n.querySelector(`#scene-backdrop`),l=c.querySelector(`.campus-model`),u=c.querySelector(`source`),d=c.querySelector(`img`),f,p,m,h=i.matches||a.matches||r.connection?.saveData===!0,g=!h&&o.querySelector?.(`option[value=auto]`)!=null,_,ee;o.value=h?`static`:g?`auto`:`live`,o.addEventListener(`change`,()=>{if(s.textContent=``,g=o.value===`auto`,o.value===`static`)return te();h=!1,ne()});function v(e){c.dataset.sceneMode=e,f&&(f.stage.dataset.sceneMode=e)}function y(e,t){let n=e===`waiting`&&t?`waiting-ready`:e;ee!==n&&(ee=n,u.srcset=al(n,!0),d.src=al(n))}function b(){let e=_;_=void 0,e?.()}function te(){if(h)return;h=!0,g=!1,o.value=`static`,v(`static`);let e=p;p=void 0,e?.dispose(),delete l.dataset.roomModel,f?.onStatic?.(),b()}function x(){h||(s.textContent=`暫時未能顯示 3D，已轉用靜態場景。你可以繼續練習。`,te())}function ne(){if(f&&f.stage.isConnected){if(g&&f.name===`campus`)p&&(p.dispose(),p=void 0,delete l.dataset.roomModel),v(`static`);else if(h)v(`static`),f.onStatic?.();else if(p)try{p.present(l,f.name,{...f,fullScreen:!0}),h||v(`live`)}catch{x()}else m||=t().then(({createSceneWorld:e})=>{h||!f?.stage.isConnected||g&&f.name===`campus`||(p=e(x),ne())}).catch(x).finally(()=>{m=void 0})}}return{show:function(e,t={}){let n=e.querySelector(`[data-campus-stage]`);if(!n)return;let r=t.name||n.dataset.campusStage,i=n.querySelector(`.campus-picture`);f?.stage!==n&&f&&delete f.stage.dataset.sceneMode,c.dataset.campusScene=r,y(r,t.ready),i.setAttribute(`aria-label`,il[r]),f={...t,stage:n,name:r},ne()},setReady(e){f&&(f.ready=e,f.name===`waiting`&&y(f.name,e)),p?.setReady(e)},play(e,t){return!p||h||i.matches?!1:(_=t,p.play(e,b)?!0:(_=void 0,!1))},skip(){p?.cancel(),b()},cancel(){p?.cancel(),_=void 0}}}(),ad,N,P=function({refresh:e,halt:t,running:n,resume:r,onLevel:i,device:a=globalThis,analyze:o=sc,clock:s=globalThis}){let c;function l(e){if(s.clearTimeout(e.permissionTimeout),s.clearTimeout(e.timeout),s.clearTimeout(e.finalizeTimeout),e.coach){try{c===e?e.stats=e.coach.finish():e.coach.cancel()}catch{}e.coach=void 0}for(let t of e.stream?.getTracks()??[]){e.onEnded&&t.removeEventListener?.(`ended`,e.onEnded);try{t.stop()}catch{}}e.stream=void 0}function u(){if(!c)return;let e=c;c=void 0,t();try{e.recorder&&e.recorder.state!==`inactive`&&e.recorder.stop()}catch{}finally{l(e),e.draft.mic=e.draft.clip?`review`:`ready`}}function d(t,n){c===t&&(u(),t.draft.micError=n,e(`[data-action="record"]`))}function f(n){let r=c;if(r){if(!r.recorder)u(),e(),n?.();else if(n&&(r.afterSave??=n),r.draft.mic!==`stopping`){r.draft.mic=`stopping`,t();try{r.recorder.state!==`inactive`&&r.recorder.stop()}catch{return d(r,`未能完成錄音，請重試或切換打字。`)}l(r),c===r&&(r.finalizeTimeout=s.setTimeout(()=>{d(r,`未能完成錄音回放。原有錄音及打字答案仍保留，可重試或切換打字。`)},5e3),e())}}}return{start:async function(u){if(c)return;if(u.micError=``,!a.MediaRecorder||!a.navigator?.mediaDevices?.getUserMedia){u.micError=`目前環境未能錄音。請用 HTTPS 或本機預覽，亦可切換打字。`,e(`[data-action="record"]`);return}a.speechSynthesis?.cancel();let p=n(),m=c={draft:u,chunks:[]};u.mic=`requesting`,t(),e();try{if(m.permissionTimeout=s.setTimeout(()=>{c===m&&!m.recorder&&d(m,`等候咪高峰授權逾時。請檢查權限後重試，或切換打字。`)},3e4),m.stream=await a.navigator.mediaDevices.getUserMedia({audio:!0}),s.clearTimeout(m.permissionTimeout),m.permissionTimeout=void 0,c!==m)return l(m);if(m.stream.active===!1||m.stream.getAudioTracks?.().every(e=>e.readyState===`ended`))return d(m,`咪高峰已斷線，請重新連接或切換打字。`);let n=m.recorder=new a.MediaRecorder(m.stream);n.addEventListener(`dataavailable`,e=>{e.data?.size&&c===m&&m.chunks.push(e.data)}),n.addEventListener(`error`,()=>d(m,`錄音中斷，請重試或切換打字。`)),n.addEventListener(`stop`,()=>{if(l(m),c===m){if(!m.chunks.length)return d(m,`未有錄到聲音。請再試一次。`);c=void 0,u.clip=new Blob(m.chunks,{type:n.mimeType||m.chunks[0].type}),m.chunks.length=0,u.voice=m.stats,u.mic=`review`,t(),e(m.afterSave?void 0:`[data-action="record"]`),m.afterSave?.()}}),n.start(),u.mic=`recording`,m.onEnded=()=>{c===m&&u.mic===`recording`&&f()};for(let e of m.stream?.getTracks()??[])e.addEventListener?.(`ended`,m.onEnded,{once:!0});r({wasRunning:p,retake:!!u.clip})||(m.timeout=s.setTimeout(()=>{c===m&&f()},9e4));try{m.coach=o(m.stream,i)}catch{}e(`[data-action="stop-record"]`)}catch(e){d(m,[`NotAllowedError`,`SecurityError`].includes(e.name)?`未能取得咪高峰權限。可先切換打字，或允許使用咪高峰後再試。`:`暫時無法使用咪高峰。請檢查裝置，或切換打字。`)}},stop:f,cancel:u,get busy(){return!!c}}}({onLevel:function(e){let t=globalThis.document?.getElementById(`voice-meter`);t&&Number.isFinite(e)&&(t.parentElement.hidden=!1,t.value=Math.sqrt(rc(e*3)))},refresh:e=>a2(M.open?void 0:e),running:()=>tf.running,halt:()=>Q(),resume:function({wasRunning:e,retake:t}){let n=O.style===`timed`,r=j.querySelector(`#speech-status`);return r&&(r.textContent=``),(n||e)&&tf.start(ln(O),n&&t),n}}),F=new Map,od=new URLSearchParams(location.search),I=rr(od),sd=location.hash.startsWith(`#school=`),cd=sd||od.get(`shared`)===`1`||od.has(`lesson`),L,R,z=cd,B=function({dialog:e,shared:t,openDialog:n,openCourse:r,search:i,start:a,handover:o,pausedPractice:s}){let c={},l=en(co,{shared:t()}),u=null,f=``,p=[],h,g=!1,_=new Map;function ee(e){_.delete(e.tab),_.set(e.tab,e)}function v(){let e=ao(g?[]:[..._.values()].reverse(),c,l.records.size,D,s(),t());return g&&_.size?e+`<button type="button" class="path-text" data-toggle-visits aria-expanded="false">顯示工具進度</button>`:e}function y(){let e=document.querySelector(`[data-learning-progress]`);if(!e)return;let t=e.querySelector(`details[open]`);e.innerHTML=v();let n=e.querySelector(`details`);t&&n&&(n.open=!0)}let b=()=>rt[f]?.grade,te=Object.keys(D),x=(e,t=!1)=>`<button type="button" ${t===!0?`data-switch-tool`:``} data-planner="${e}">${uo(e)}<span>${D[e]}</span>${e===`list`?`<b data-count-plan>${l.records.size}</b>`:``}</button>`,ne=e=>it(te,f).filter(t=>t!==e).map(e=>x(e,!0)).join(``),re=()=>{let e=ot(co,l);return e?`收藏待看 `+e+` 項，前往院校更新 →`:``},ie=()=>`<div class="entry-guide" data-planner-home><div data-learning-progress>${v()}</div>${at(f)}
    <nav class="planner-home" aria-label="升學規劃" aria-live="polite">${nt(f,te,x)}</nav>
    <button class="path-text saved-alert" type="button" data-saved-alert>${re()}</button></div>`;function C(e){if(e!==``&&!Object.hasOwn(rt,e))return;let t=f===`teacher`!=(e===`teacher`);if(f=e,t)for(let t of document.querySelectorAll(`.tile-more`))t.open=e===`teacher`;let n=document.querySelector(`[data-teacher-note]`);n&&e!==`teacher`&&(n.hidden=!0);for(let t of document.querySelectorAll(`[data-audience]`))t.setAttribute(`aria-pressed`,String(t.dataset.audience===e));let r=document.querySelector(`.planner-home`);r&&(r.innerHTML=nt(e,te,x));let i=document.querySelector(`details.course-section`);i&&(i.open=!(b()<=5),i.querySelector(`summary`).hidden=!(b()<=5));let a=document.querySelector(`[data-study-title]`);a&&(a.textContent=rt[e]?.label??`中一至中六`)}function ae(t){if(b()>3||f===`teacher`)return;C(Object.keys(rt).find(e=>rt[e].grade===t));let n=e.querySelector(`.planner-nav`);n&&(n.innerHTML=ne(`junior`))}function oe(e){if(e===`catalogue`||e===`teacher`){let t=document.querySelector(`#catalog-search`);if(!t)return;let n=t.closest(`details.course-section`);n&&(n.open=!0),t.focus({preventScroll:!0}),t.closest(`.course-section`)?.scrollIntoView({block:`start`});let r=document.querySelector(`[data-teacher-note]`);r&&(r.hidden=e!==`teacher`)}else{if(e===`junior`||e===`school`){let t=c.junior??=m();return t.step=e===`school`?`school`:b()<=3?`pick`:`intro`,w(`junior`)}return w(e)}}let se=e=>l.records.has(e)?`查看清單`:`＋ 加入清單`;function ce(){document.querySelectorAll(`[data-saved-alert]`).forEach(e=>e.textContent=re()),document.querySelectorAll(`[data-count-plan]`).forEach(e=>e.textContent=l.records.size),document.querySelectorAll(`[data-bookmark]`).forEach(e=>e.textContent=se(Number(e.dataset.bookmark)))}function le(t){if(!l.save(t))return alert(`清單最多可收藏 50 個預設名錄選項，請先核對清單。`),!1;ce();let n=e.querySelector(`[data-plan-feedback]`);return n&&(n.textContent=l.warning||`已加入清單 · `+S[t].title+(l.remember?`（已記於本機）`:`（只限本分頁）`)),!0}function ue(e){c={},u=null,p=[],h=null,g=!1,_.clear(),C(``),l=en(co,{shared:t(),storage:e}),ce(),y()}async function w(t,s=null,f=``,v=null,y=null){if(!Object.hasOwn(D,t))return;let te=v!==null,x=v??{grade:b(),...y?{fromTask:!0,taskMode:y.mode}:{}};h=null,e.open||(p=[]),!te&&e.open&&u&&u.tab!==t&&(p=[...p.slice(-8),u]);let re=u={tab:t,index:s,role:f,visit:x};n(D[t],`<div class="planner">
      <div class="tool-bar">
        ${p.length?`<button type="button" class="path-text previous-tool" data-prev-tool>← 返回${D[p.at(-1).tab]}</button>`:``}
        ${[`junior`,`match`,`role`,`dse`].includes(t)?d(t):``}
        <details class="tool-switch"><summary>切換工具</summary>
          <nav class="planner-nav" aria-label="其他升學規劃工具">${ne(t)}</nav>
        </details>
      </div>
      <p class="plan-feedback" role="status" data-plan-feedback></p>
      <section aria-label="${D[t]}" data-planning="${t}" tabindex="-1" aria-busy="true"><p role="status">正在載入${D[t]}…</p></section></div>`,!0);let S=e.querySelector(`[data-planning]`),ie=e.querySelector(`.dialog-head`);ie.classList.add(`planner-head`),ie.append(e.querySelector(`.tool-bar`));let C=new ResizeObserver(()=>{if(!S.isConnected||!e.open){C.disconnect();return}if(ie.querySelector(`.tool-switch[open]`))return;let t=ie.offsetHeight,n=S.querySelector(`.jr-steps`)?.offsetHeight??0,r=e.clientHeight,i=t<=r*.4;ie.classList.toggle(`flow-head`,!i),S.classList.toggle(`flow-steps`,!i||t+n>r*.4),S.style.setProperty(`--jr-sticky-top`,t+`px`),e.style.scrollPaddingTop=(i?t:0)+8+`px`});C.observe(ie),C.observe(S),C.observe(e),e.style.scrollPaddingTop=ie.offsetHeight+8+`px`;let oe={handover:o,rows:co,state:c,visit:x,get grade(){return x.grade},changeJuniorGrade(e){delete x.taskMode,ae(e),x.grade=b()},escapeHTML:T,index:s,role:te&&t===`match`?``:f,store:l,openCourse:r,refresh:ce,saveCourse:le,isSaved:e=>l.records.has(e),openProgress:()=>w(`progress`),forgetTrail(t=!1){if(p=[],g=!1,_.clear(),e.querySelector(`[data-prev-tool]`)?.remove(),t){for(let e of[`junior`,`match`,`dse`,`progress`])c[e]&&ee({tab:e,index:null,role:``,visit:{grade:e===`junior`?c.junior.grade:b()}});ee(re)}},resume:te,replaceOrigin(e,t=``){S.isConnected&&Object.assign(re,{index:e,role:t})},startLesson:a,openPortfolio:()=>w(`portfolio`),openUpdates:e=>w(`updates`,e),setJob(e){let t=c.profile??=st();if(!t.job||t.job===e||confirm(`以「`+e+`」取代生涯檔案的現有職業目標？`))return t.job=e,w(`portfolio`)},openJunior(e){let t=c.junior??=m();return e?Object.assign(t,{target:e,courseQuery:``,step:`compare`}):t.step=`intro`,w(`junior`)},exploreAreas(e){return c.match=tt(c.match,e),w(`match`)},openPlan:e=>w(`list`,e),openPath:e=>w(`path`,e),openMatch:e=>w(`match`,null,e),openRole:(e,t)=>w(`role`,e,t),openDse:e=>w(`dse`,e),search:i,async practiceRole(t,n){try{let{careerLesson:r}=await E(async()=>{let{careerLesson:e}=await import(`./career-directory-Dg7vtfHZ.js`);return{careerLesson:e}},__vite__mapDeps([36,5,2,3,4,6]),import.meta.url);if(!S.isConnected||!e.open)return;let i=r(t,n);i&&a(i)}catch{S.isConnected&&S.querySelector(`[role=status]`)?.replaceChildren(`練習未能載入，請重試。`)}}},se=()=>S.isConnected&&e.open;async function ue(e=!1){if(se()){S.setAttribute(`aria-busy`,`true`),e&&(S.innerHTML=`<p role="status">正在重新載入${D[t]}…</p>`);try{let n=await so[t]();if(!se())return;n(S,oe),ee(re),h=ts(S,x,t),te?(aa(S),ns(S,x)):e&&S.focus({preventScroll:!0})}catch(e){if(!se())return;S.innerHTML=`<p role="alert">未能載入「${D[t]}」。請檢查連線，再按「重新載入」。也可以先返回。</p><button type="button" class="outline small" data-retry-tool>重新載入</button>`;let n=S.querySelector(`[data-retry-tool]`);n.onclick=()=>ue(!0),n.focus({preventScroll:!0}),console.error(e)}finally{se()&&S.removeAttribute(`aria-busy`)}}}await ue()}let de=e=>w(e.tab,e.index,e.role,e.visit);function lt(){e.querySelector(`[data-planning]`)&&h?.()}return e.addEventListener(`cancel`,lt),e.addEventListener(`click`,e=>{e.target.closest(`[data-action="close"]`)&&lt()},!0),e.addEventListener(`close`,()=>{e.open||(u&&y(),u=null,p=[],h=null)}),window.addEventListener(`storage`,n=>{t()||n.key!==null&&n.key!==`min-si-gin.study-plan.v1`||l.remember&&(l.reload(),ce(),y(),e.open&&e.querySelector(`[data-planning="list"],[data-planning="updates"]`)&&u&&de(u))}),{entry:ie,tools:function(e){return lo.has(e)?`<div class="plan-row plan-commands">
      <button class="outline small" data-bookmark="${e}">${se(e)}</button>
      <button class="back small" data-planner="dse" data-index="${e}">DSE 配對</button>
      <button class="back small" data-planner="path" data-index="${e}">升學路線</button>
    </div>`:``},action:function(e){if(e.resume){if(e.resume===`catalogue`)return oe(`catalogue`);let t=_.get(e.resume);return t?de(t):void 0}if(e.toggleVisits!==void 0){g=!g,y();let e=document.querySelector(g?`[data-toggle-visits]`:`[data-learning-progress] [data-resume]`);e?.focus({preventScroll:!0}),e?.scrollIntoView({block:`nearest`,behavior:`instant`})}else{if(e.finishShared!==void 0&&t())return o();if(e.planBack!==void 0&&u)return de(u);if(e.prevTool!==void 0&&p.length)return de(p.pop());if(e.audience)return C(e.audience);if(e.entryAction)return oe(e.entryAction);if(e.savedAlert!==void 0)return w(`updates`,null,`saved`);if(e.bookmark!==void 0){let t=Number(e.bookmark);return!l.records.has(t)&&!le(t)?void 0:w(`list`,t)}if(e.switchTool!==void 0){let t=p.findLastIndex(t=>t.tab===e.planner);if(t>=0)return de(p.splice(t)[0])}e.planner&&w(e.planner,e.index===void 0?null:Number(e.index),e.occupationTitle??``)}},reset:ue,back:function(){return e.open&&u?`<button class="path-text" data-plan-back>← 返回${D[u.tab]}</button>`:``},refreshProgress:y,catalogue(e){if(!e&&!_.has(`catalogue`)||e&&[..._.keys()].at(-1)===`catalogue`&&_.get(`catalogue`).visit.grade===b())return;let t=document.querySelector(`.course-section`),n=t?.getBoundingClientRect().top;if(e?ee({tab:`catalogue`,visit:{grade:b()}}):_.delete(`catalogue`),y(),t&&t.open){let e=t.getBoundingClientRect().top-n;Math.abs(e)>1&&window.scrollBy({top:e,behavior:`instant`})}},task(e){return e.tab===`catalogue`?oe(e.tab):(e.tab===`junior`&&((c.junior??=m()).step=`pick`),w(e.tab,null,``,null,e))},get grade(){return b()},get isTeacher(){return f===`teacher`},get label(){return rt[f]?.label??`中一至中六`},get progress(){return c.progress??=et()},clear(){try{return window.localStorage.removeItem(tn),window.localStorage.removeItem(ct),ue(),!0}catch{return ue(()=>{throw Error(`unavailable`)}),!1}}}}({dialog:M,pausedPractice:function(){if(!R)return null;let e=O.retry?`重答`:O.short?`短練`:`面試`,t=R.page===6?`重看回饋和自評`:`第 ${O.index+1} / ${tu().length} 題 · ${tf.remaining===void 0?`返回原題`:`計時已暫停`}`;return{id:`practice`,title:e+(R.page===6?`回顧`:`已暫停`),hint:t}},shared:()=>z,openDialog:$,openCourse:i1,start:um,handover:()=>{z&&confirm(`清除本分頁的選科、成績、清單、面試答案、錄音及暫存資料，然後交機？`)&&(dp.clear(),of.clear(),tm=[],cf++,sf=void 0,r_=null,lf(),Object.assign(W,U),Y=!1,dm(),Z(0))},search:()=>{M.close();let e=j.querySelector(`details.course-section`);e&&(e.open=!0),Object.assign(W,U),Y=!1,n_()}}),ld=new Map,V=new Map,ud;function dd(){R=void 0,ld.clear(),V.clear(),L=ud=void 0,Object.assign(O,{style:`standard`,grade:void 0,styleChoice:void 0,timeLimit:void 0,retry:null,round:0,short:null})}var ef=new Map,tf=dr({onChange:t4,onExpire:function(){let e=j.querySelector(`#speech-status`);O.style===`timed`?(P.busy&&P.stop(),e&&(e.textContent=d2)):e&&N?.mic===`recording`&&(e.textContent=e4)}}),nf,rf=3e3,af=2,of=new Map,H,sf,U={year:``,autoYear:!1,institution:``,subject:``,level:``,funding:``,interview:``,search:``,byJob:!1,job:``,browse:!1,page:1},W={...U},G=[],K,cf=0;function lf(){G.length=0,W.byJob=!1,W.job=``,W.browse=!1}function uf(){let e=j.querySelector(`#career-tray`);e&&(e.innerHTML=K?.comparisonTray(G)??``)}var df;function ep(e){$(`畢業出路`,B.back()+K.profileView(e,G,W.job.trim()),!0);let t=df;if(t?.index!==e)return;let n=M.querySelector(t.library?`[data-library]`:`[data-admissions]`);n&&(n.textContent=t.library?`← 返回詳情及題庫`:`← 返回入讀要求`,M.querySelector(`.dialog-head`).after(n),n.onclick=n=>{n.stopPropagation(),df=null,t.library?i1(e):o1(e),M.querySelectorAll(`details`).forEach((e,n)=>{t.sections[n]!==void 0&&(e.open=t.sections[n])}),M.scrollTop=t.scroll,M.querySelector(`.library-careers`)?.focus({preventScroll:!0})})}function tp(){if(!G.length)return M.close();$(`比較課程出路`,B.back()+K.comparisonView(G),!0)}function np(e){M.open&&M.close(),Object.assign(W,{job:e,byJob:!0,page:1,browse:!1}),Y=!1,n_(),X(j.querySelector(`#occupation`))}async function rp(e){if(![0,ap].includes(O.page))return;let t=e.dataset,n=++cf,r=j.querySelector(`#career-status`);if(!K){if(!r)return;r.textContent=`正在載入職業資料…`;try{K=await E(()=>import(`./career-view-Ck-Qr6Gc.js`),__vite__mapDeps([37,3,2,4,5,6]),import.meta.url)}catch{if(!e.isConnected||n!==cf||M.open!==M.contains(e))return;let t=`暫時未能載入職業資料，請檢查連線後重新整理。其他練習仍可使用。`;M.open?$(`畢業出路`,`<p role="alert">`+t+`</p>`):r.textContent=t;return}r.textContent=``}if(!e.isConnected||n!==cf||M.open!==M.contains(e))return;if(t.careers!==void 0){let n=Number(t.careers);return df=e.matches(`.library-careers`)?{index:n,library:!!M.querySelector(`[data-field="library-course"]`),scroll:M.scrollTop,sections:Array.from(M.querySelectorAll(`details`),e=>e.open)}:null,ep(n)}if(t.careerRelated!==void 0)return Object.assign(W,U,{year:W.year}),np(t.careerRelated);if(t.careerMode!==void 0){if(t.careerMode===`close`)return Object.assign(W,{byJob:!1,job:``,page:1}),Y=!1,n_();let e=``;return t.careerMode===`use-query`&&(e=ni(W.search).withoutYear,W.search=``,W.autoYear=!1),np(e)}if(t.job!==void 0)return np(t.job);if(t.careerList!==void 0){let e=ni(W.search),t=sh().filter(t=>si(t,e));return $(`職業一覽`,K.jobList(t),!0)}if(t.careerWiden!==void 0){let e=W.job;return Object.assign(W,U),np(e)}if(t.careerStart!==void 0){let e=K.careerLesson(Number(t.careerStart),Number(t.occupation),M.querySelector(`#career-lang`).value);return e?um(e):void 0}if(t.careerClear!==void 0)return G.length=0,uf(),X(j.querySelector(`#catalog-search`));if(t.careerCompare!==void 0)return tp();let i=Number(t.careerToggle??t.careerRemove);if(!S[i])return;let a=H?.closest(`#career-tray`),o=G.indexOf(i);if(o>=0?G.splice(o,1):t.careerToggle!==void 0&&G.length<2&&G.push(i),uf(),a&&(H=j.querySelector(`#career-tray button`)??j.querySelector(`#catalog-search`)),t.careerRemove!==void 0)return G.length||(H=j.querySelector(`#catalog-search`)),tp();let s=M.querySelector(`#career-lang`).value;ep(i),M.querySelector(`#career-lang`).value=s,M.querySelector(`[data-career-toggle]`).focus()}var ip=15,ap=7,op=8,sp=3,cp=5e3,lp=C.map(function(e){return JSON.stringify([e.institution,e.code||e.title,...e.archived?[e.year||`unknown`]:[]])}),up=new Map(lp.map((e,t)=>[e,t])),dp=new Map,em=!0,tm=[],nm=!0,rm=null,im;function am(){if(z)return[];if(!nm)return tm;try{let e=JSON.parse(localStorage.getItem(`interview.recentCourses.v1`)??`[]`);if(Array.isArray(e))return[...new Set(e.filter(e=>up.has(e)))].slice(0,sp)}catch{}return tm}function om(e){if(z)return;let t=lp[e],n=am();if(tm=[t,...n.filter(e=>e!==t)].slice(0,sp),nm&&n[0]!==t)try{localStorage.setItem(dc,JSON.stringify(tm))}catch{nm=!1}}function sm(e){let t;try{t=localStorage,e.length?t.setItem(dc,JSON.stringify(e)):t.removeItem(dc)}catch{if(t)return!1}return tm=e,!0}function cm(){let e=el+lp[O.course],t=dp.get(e);if(em&&!z)try{t=JSON.parse(localStorage.getItem(e))??t}catch{}O.round=a(t?.round);let n=v(O.course,O.lang,O.round);O.draw=ae(n,t,O.lang);let r=Object.fromEntries(Object.entries(O.draw).map(([e,t])=>[e,t.id]));if(r.round=O.round,dp.set(e,r),em&&!z)try{localStorage.setItem(e,JSON.stringify(r))}catch{em=!1}}function lm(e){return th(()=>{P.cancel(),F.clear(),dd(),N=void 0,Object.assign(O,{course:e,grade:B.grade,draw:null,groupTask:null,styleChoice:`auto`,style:nr(S[e]).style,lang:b(C[e]),venue:``,answers:new Map,index:0,queue:null,selfReview:[!1,!1]}),Z(2)})}function um(e){return th(()=>{dm(),L={role:0,values:[[``,``],[``,``]]},Object.assign(O,e,{venue:``,grade:e===I?void 0:B.grade}),Z(5)})}function dm(){P.cancel(),F.clear(),dd(),N=void 0,Object.assign(O,{draw:null,groupTask:null,answers:new Map,index:0,queue:null,selfReview:[!1,!1]})}function eh(){return!!R||L?.values.some(e=>e.some(e=>e.trim()))||V.size>0||!!O.retry||[...O.answers.values()].some(e=>![`skip`,`pending`].includes(e.mode))||[...F.values()].some(rl)||O.page===5&&(rl(N)||P.busy)}function th(e){if(!eh())return e();sf=e,$(`清除作答紀錄？`,`<p>這次的答案、草稿、錄音、自評和觀察表會被清除。</p>
    <div class="actions end"><button class="quiet" data-action="close">保留練習</button>
      <button class="cta" data-action="confirm-exit">清除並繼續</button></div>`)}function nh(e,t,n=``){return`<header class="screen-head"><p class="eyebrow">${e}</p><h1>${t}</h1>${n?`<p class="sub">${n}</p>`:``}</header>`}function rh(e,t,n=`cta`){return`<button class="${n}" data-step="${e}">${t}</button>`}function q(e,t,n){return`<option value="${T(e)}" ${e===n?`selected`:``}>${T(t)}</option>`}function ih(e){return[e.institution,e.code].filter(Boolean).map(T).join(` · `)}function ah(e,t){let n=new Map;for(let r of e){let e=r[t];n.has(e)||n.set(e,[]),n.get(e).push(r)}return[...n.entries()].sort(([e],[t])=>e.localeCompare(t,`zh-HK`))}function J(){return!!(W.year||W.institution||W.subject||W.level||W.funding||W.interview)}function oh(){let{institution:e,subject:t,level:n,funding:r,interview:i}=W;return{institution:[`院校`,t=>!e||t.institution===e],subject:[`細分學科`,e=>function(e,t){return!t||t===`area:`+e.area||t===`subject:`+e.subject}(e,t)],level:[`課程程度`,e=>!n||e.level===n],interview:[`面試安排及評核形式`,e=>ai(e,i)],funding:[`資助類別`,e=>!r||e.fundingInfo.type===r]}}function sh(e){let t=oh();e&&delete t[e];let n=Object.values(t);return S.filter(e=>dt(e,W.year)&&n.every(([,t])=>t(e)))}function ch(){let e=new Map(ah(sh(`subject`),`area`));return q(``,`所有學科`,W.subject)+ui.map(t=>{let n=e.get(t);return n?`<optgroup label="${T(t)}">
      ${q(`area:`+t,`全部${t} · ${n.length}`,W.subject)}
      ${ah(n,`subject`).map(([e,n])=>e===t?``:q(`subject:`+e,`${e} · ${n.length}`,W.subject)).join(``)}
    </optgroup>`:``}).join(``)}function lh(){let e=sh(`funding`);return q(``,`所有資助類別`,W.funding)+Object.entries(se).map(([t,n])=>{let r=e.filter(e=>e.fundingInfo.type===t).length;return r?q(t,`${n} · ${r}`,W.funding):``}).join(``)}function uh({type:e,label:t}){return`<span class="funding-badge" data-funding="${e}">${T(t)}</span>`}function dh({fundingInfo:e,fundingNote:t}){return`<p class="funding-details hint">${uh(e)} ${T(e.detail)}</p>${t?`<p class="hint year-note">${T(t)}</p>`:``}`}function eg(e,t){return e.intake?`<button class="course" data-change-info="${e.index}">
    <span class="change-label">${T(e.intake.label)}</span>
    <strong>${T(e.title)}</strong><small>${t}</small>
    <span class="course-cohort">查閱異動及官方來源 →</span></button>`:`<div class="course">
    <strong>${T(e.title)}</strong>
    <small>${t}</small>
    <span class="course-cohort">${T(rn(e))} · ${T(lt(e.schedule))}</span>
    ${e.schedule.kind===`conflict`?`<span class="change-label">先向院校確認</span>`:``}
    ${e.formerTitles?`<small>曾用名 · `+e.formerTitles.map(T).join(`、`)+`</small>`:``}
    ${e.fundingNote?.includes(`須獲評審批准`)?`<small>轉辦須獲評審批准，請先核實</small>`:``}
    ${uh(e.fundingInfo)}
  </div>`}function tg(t){return`<div class="tile-actions" role="group" aria-label="${T(t.title)} · ${ih(t)}">
    ${e(t.index)}
    <button type="button" class="outline small" data-start-course="${t.index}">完整面試 →</button>
  </div>`}function ng(e){let{index:t}=e,n=[...new Set([e.institution,e.code,e.level,e.subject].filter(t=>t&&t!==e.title))].map(T).join(` · `);return e.intake?`<article class="course-tile change-tile">${eg(e,n)}</article>`:`<article class="course-tile" style="--stripe:${x[t].color}">
    ${eg(e,n)}
    ${W.job.trim()?`<p class="career-match">相關職業 · `+K.matchRoles(t,W.job).map(e=>T(e.title)+(e.gated?`（核對資格）`:``)).join(`、`)+`</p>`:``}
    ${tg(e)}
    <details class="tile-more" ${B.isTeacher?`open`:``}>
      <summary aria-label="詳情、出路及教師同題 · ${ih(e)}">詳情、出路及教師同題</summary>
      <div class="tile-extra">
        <button class="back small tile-link" data-library="${t}" aria-label="${T(e.title)} · ${ih(e)} · ${T(rn(e))} · 課程詳情及題庫">詳情及題庫 <span aria-hidden="true">↗</span></button>
        <button class="back small tile-path" data-careers="${t}" aria-label="${T(e.title)} · 畢業出路">畢業出路</button>
        ${p(t)}
      </div>
    </details>
  </article>`}var rg;function ig(e,t){if(rg=null,!W.browse&&!J()&&!e.terms.length&&!e.year&&!W.job.trim())return`<p class="hint catalog-count" id="catalog-count" role="status">共 ${sh().length} 個選項。<button type="button" class="path-text" data-browse-all>瀏覽全部課程 →</button></p>`;let n=W.job.trim(),r=ii(e)??(()=>0),i=n?K.roleSearch(n):null,a=sh().filter(t=>si(t,e)&&(!i||i(t.index).length)).sort((e,t)=>r(e,t)||e.title.localeCompare(t.title,`zh-HK`)||e.institution.localeCompare(t.institution,`zh-HK`)),o=!W.year&&!n&&e.terms.length&&!J()?S.filter(t=>t.intake&&si(t,e)):[],s=Math.ceil(a.length/ip);W.page=Math.min(W.page,Math.max(1,s));let c=(W.page-1)*ip,l=a.slice(c,c+ip),u=``;if(!a.length&&!o.length&&!n&&J()&&!sg(e)){let t=S.filter(t=>si(t,e)),n={year:[`學年`,e=>dt(e,W.year),t=>!e.year&&dt(t,``)],...oh()},r=sn(t,Object.values(n));r.count&&(rg={keys:r.indices.map(e=>Object.keys(n)[e]),label:r.label,count:r.count},u=r.hint,e.terms.length&&(u+=`名錄另有 ${t.filter(t=>dt(t,e.year)).length} 個符合關鍵字的選項。`)),!r.count&&t.length&&(u=`請核對收生學年或收生異動。`)}let d=rg,f=!a.length&&!o.length&&!n&&W.search.trim(),p=f&&!d&&!e.years.length&&!sg(e)?le(W.search,e=>{let t=ni(e);return!t.year&&sh().some(e=>si(e,t))}):``;return`<p class="hint catalog-count" id="catalog-count" tabindex="-1" role="status">${a.length?`共 ${a.length} 個課程${s>1?` · 顯示 ${c+1}–${c+l.length}`:``}`:o.length?`符合的舊課程已有收生異動。`:u?`搵唔到符合篩選的課程。${T(u)}`:sg(e)?`搵唔到課程。請先核對上面的學年。`:n?`搵唔到課程。試試較短的職業名稱。`:`搵唔到課程。試試縮短關鍵字。`}${t?` `+T(t.message)+`。`:``}</p>
  ${d?`<button type="button" class="outline recovery" data-action="relax-catalogue">放寬${T(d.label)}，查看 ${d.count} 個課程</button>`:``}
  ${p?`<button type="button" class="outline recovery" data-action="shorter-catalogue" data-shorter="${T(p)}">試搜「${T(p)}」</button>`:``}
  ${f?`<button type="button" class="outline recovery" data-action="edit-catalogue">返回修改關鍵字</button>`:``}
  ${t?`<button type="button" class="outline recovery" data-action="undo-catalogue">${t.search?`復原搜尋`:`復原篩選`}</button>`:``}
  ${o.length?`<div class="review-matches"><span>另有 ${o.length} 個舊條目</span>
    ${o.slice(0,3).map(e=>`<button class="path-text" data-change-info="${e.index}">${T(e.code||e.title)} · ${T(e.intake.label)} ↗</button>`).join(``)}
    ${o.length>3?`<button class="back small" data-catalog-query="year:changes">查看全部異動</button>`:``}</div>`:``}
  ${!a.length&&n&&!sg(e)?`<div class="no-path">
    <button class="outline small" data-career-list>瀏覽職業一覽</button>
    ${J()||W.search?`<button class="outline small" data-career-widen>只按職業搜尋</button>`:``}</div>`:``}
  ${!a.length&&!o.length&&!n&&e.terms.length&&!sg(e)?`<button class="outline small" data-career-mode="use-query">改按職業搜尋</button>`:``}
  ${!a.length&&J()&&e.terms.length&&!sg(e)?`<button class="outline small" data-catalog-query="clear-filters">只按關鍵字搜尋</button>`:``}
  ${l.length?`<div class="courses">${l.map(ng).join(``)}</div>`:``}
  ${s>1?`<nav class="catalog-pagination" aria-label="課程分頁">
    <button class="outline small" data-catalog-page="${W.page-1}" ${W.page===1?`disabled`:``}>← 上一頁</button>
    <span class="hint">第 ${W.page}／${s} 頁</span>
    <button class="outline small" data-catalog-page="${W.page+1}" ${W.page===s?`disabled`:``}>下一頁 →</button>
  </nav>`:``}`}var Y=!1;function ag(){let e=Y,t=j.querySelector(`[data-action="toggle-filters"]`);t.setAttribute(`aria-expanded`,String(e)),t.textContent=e?`收起篩選`:`篩選及日程`,j.querySelector(`.catalog-hints`).hidden=!e||!!W.search.trim()||W.byJob,j.querySelector(`.review-links`).hidden=!e;let n=j.querySelector(`.job-hints`);n&&(n.hidden=!!W.job)}function og(){let e=sh(`interview`),t=Object.entries(ti).map(([t,n])=>{let r=e.filter(e=>ai(e,t)).length;return r?q(t,`${n} · ${r}`,W.interview):``}).join(``);return`<div class="catalog-filter-header">
      <div class="catalog-field cohort-field">
        <label for="catalog-year">收生學年</label>
        <select id="catalog-year" class="select" data-catalog-filter="year" aria-describedby="catalog-guidance">
          ${[[``,`課程名錄（跨學年）`],...li.map(e=>[e,e]),[`unknown`,`學年待核實`],[`changes`,`收生異動（停收及更名）`]].map(([e,t])=>q(e,t,W.year)).join(``)}
        </select>
      </div>
      <button type="button" class="outline small" data-action="toggle-filters" aria-controls="catalog-advanced catalog-examples catalog-dates" aria-expanded="${Y}">${Y?`收起篩選`:`篩選及日程`}</button>
    </div>
    <div class="catalog-filters" id="catalog-advanced">
      <div class="catalog-field">
        <label for="catalog-funding">資助類別</label>
        <select id="catalog-funding" class="select" data-catalog-filter="funding">
          ${lh()}
        </select>
      </div>
      <div class="catalog-field">
        <label for="catalog-institution">院校</label>
        <select id="catalog-institution" class="select" data-catalog-filter="institution">
          ${q(``,`所有院校`,W.institution)+ah(sh(`institution`),`institution`).map(([e,t])=>q(e,`${e} · ${t.length}`,W.institution)).join(``)}
        </select>
      </div>
      <div class="catalog-field">
        <label for="catalog-subject">細分學科</label>
        <select id="catalog-subject" class="select" data-catalog-filter="subject">
          ${ch()}
        </select>
      </div>
      <div class="catalog-field">
        <label for="catalog-level">課程程度</label>
        <select id="catalog-level" class="select" data-catalog-filter="level">
          ${function(){let e={學士:0,副學士:1,高級文憑:2},t=ah(sh(`level`),`level`).sort(([t],[n])=>(e[t]??3)-(e[n]??3));return q(``,`所有程度`,W.level)+t.map(([e,t])=>q(e,`${e} · ${t.length}`,W.level)).join(``)}()}
        </select>
      </div>
      <div class="catalog-field">
        <label for="catalog-interview">面試安排及評核形式</label>
        <select id="catalog-interview" class="select" data-catalog-filter="interview" aria-describedby="catalog-guidance">
          ${q(``,`所有安排`,W.interview)}${t}
        </select>
      </div>
    </div>
    <p class="hint" id="catalog-guidance">${W.year===`changes`?`舊條目僅供查閱，可按課程查看公告和新名稱。`:`名錄學年與面試通告可能不同。未列明不等於免試。`}</p>`}function sg(e){return e.unsupported||e.years.length>1||e.year&&e.year!==W.year}function cg(e){let t=e=>e===`changes`?`收生異動`:e===`unknown`?`學年待核實`:T(e);if(sg(e))return`<span>${e.unsupported?`名錄未收錄搜尋中嘅學年。`:e.years.length>1?`每次只可以搜尋一個學年。`:`搜尋嘅 ${t(e.year)} 同已選嘅 ${t(W.year)} 唔一致。`}</span>${(e.unsupported?li:e.years).map(e=>`<button data-catalog-query="year:${T(e)}" data-year-switch="${T(e)}">切換至 ${t(e)}</button>`).join(``)}
      <button data-catalog-query="keep-year">移除搜尋中嘅學年</button>`;let n=[oi(e)].filter(Boolean);if(W.job.trim()){let e=g(W.job);e.negative&&n.push(oe),e.activity&&n.push(`按「`+T(e.activity.label)+`」尋找相關職業。`)}W.autoYear&&e.year!==`changes`&&n.push(`已按搜尋切換至 ${t(e.year)}，移除學年字眼可返回最新記錄。`);for(let t of e.terms)t.alias&&n.push(`「${t.alias}」按學銜「${t.title}」搜尋。`),t.practice===`group`&&n.push(`模擬練習，非院校安排。<button data-catalog-query="group-official">只看小組面試課程</button>`),t.interview===`group`&&n.push(`名錄列明設小組面試。<button data-catalog-query="group-practice">不限課程練小組討論</button>`);return[...new Set(n)].join(` `)}function lg(e){let t=ni(W.search);return e_(t),`<div class="panel catalog-picker">
    <div class="catalog-header">
      <h2 id="catalog-heading" tabindex="-1">揀課程練習面試</h2>
      ${d(`catalogue`)}
      <button class="back small" data-action="reset-catalogue" ${J()||W.search||W.byJob||W.browse?``:`disabled`}>清除搜尋及篩選</button>
    </div>
    <div class="path-line search-header">
      <label for="catalog-search">搜尋課程</label>
      <button type="button" class="path-text" data-career-mode="${W.byJob?`close`:`open`}" aria-expanded="${W.byJob}">
        ${W.byJob?`移除職業條件`:`按職業搵課程`} <span aria-hidden="true">${W.byJob?`−`:`＋`}</span></button>
    </div>
    <div class="catalog-field catalog-search">
      <input type="search" id="catalog-search" data-catalog-search value="${T(W.search)}" placeholder="例如 我想做護士、VTC、JS3648" aria-describedby="catalog-query-note catalog-count" enterkeyhint="search">
    </div>
    <p role="status" class="hint" id="career-status"></p>
    ${W.byJob?K.jobSearch(W.job):``}
    <div id="catalog-controls">${og()}</div>
    <div id="catalog-examples" class="catalog-hints" role="group" aria-label="搜尋例子" ${!Y||W.search.trim()||W.byJob?`hidden`:``}>
      <span>試吓</span>
      ${[`理大 護理`,`SSSDP ${li.at(-1)}`,`小組面試`].map(e=>`<button data-catalog-query="${T(e)}">${T(e)}</button>`).join(``)}
    </div>
    <div id="catalog-dates" class="review-links" ${Y?``:`hidden`}>
      <button class="path-text" data-interview-calendar>面試日程及限期</button>
      <button class="path-text" data-catalog-query="收生異動">停收及更名</button>
    </div>
    <div id="catalog-query-note" class="hint" role="status">${cg(t)}</div>
    </div>
    <div id="career-tray">${K?.comparisonTray(G)??``}</div>
    <div id="catalog-results">${ig(t,e)}</div>${ta(`catalogue`)}`}function ug(){return`<div class="course-directory" data-course-directory>
    ${lg()}
  </div>`}function dg(e,t=!1){let n=ci(S,W,e);Object.assign(W,n,{year:e,autoYear:t,page:1})}function e_(e){if(W.year&&!W.autoYear)return!1;let t=e.years.length===1&&!e.unsupported?e.year:``;return t!==W.year&&(dg(t,!!t),!0)}function t_(){if(O.page!==0)return;let e=!!(W.search.trim()||J()||W.byJob||W.browse);B.catalogue(e)}function n_(e){t_();let t=j.querySelector(`[data-course-directory]`);t.innerHTML=lg();let n=e&&t.querySelector(`[data-catalog-filter="${e}"]`);X(n?.getClientRects().length?n:t.querySelector(`#catalog-search`))}function X(e){if(!e)return;e.focus({preventScroll:!0});let t=e.getBoundingClientRect();(t.top<4||t.bottom>innerHeight-4)&&e.scrollIntoView({block:`center`})}var r_;document.addEventListener(`click`,e=>{if(![0,ap].includes(O.page)||M.open)return;let t=e.target.closest(`.course-tile button`);if(!t||t.matches(`.recent-remove`))return;t.focus({preventScroll:!0});let n=t.closest(`.course-tile`),r=n.querySelector(`[data-start-course]`);r&&(r_={index:Number(r.dataset.startCourse),recent:!!n.closest(`.recent-courses`),action:t.getAttributeNames().find(e=>e.startsWith(`data-`)),expanded:[...n.parentElement.querySelectorAll(`.tile-more[open]`)].map(e=>e.closest(`.course-tile`).querySelector(`[data-start-course]`).dataset.startCourse),scroll:window.scrollY})},!0);function i_(){if(!r_)return;let{index:e,recent:t,action:n,expanded:r,scroll:i}=r_;r_=null;let a=t?`#recent-practices`:`#catalog-results`,o=j.querySelector(`${a} [data-start-course="${e}"]`)?.closest(`.course-tile`);if(!o)return;let s=o.closest(`details.course-section`);s&&(s.open=!0);for(let e of o.parentElement.querySelectorAll(`.course-tile`)){let t=e.querySelector(`.tile-more`);t&&(t.open=r.includes(e.querySelector(`[data-start-course]`).dataset.startCourse))}let c=o.querySelector(`button[${n}]`);rd(),window.scrollTo(0,i),X(c)}function a_(e,t){return t===`changes`?e.withoutYear:e.withoutYear.replace(/不收新生|已更名|已合併/g,``).trim().replace(/\s+/g,` `)}function o_(e){let t=ni(W.search);if(e===`收生異動`)Object.assign(W,U,{search:`收生異動`});else if(e.startsWith(`year:`)){let n=e.slice(5);if(!li.includes(n)&&n!==`unknown`&&n!==`changes`)return;dg(n),W.search=a_(t,n)}else e===`group-practice`||e===`group-official`?(W.search=ri(W.search,e===`group-practice`),e===`group-practice`&&(W.interview=``)):e===`keep-year`?W.search=a_(t,W.year):e===`clear-filters`?Object.assign(W,U,{search:W.search,byJob:W.byJob,job:W.job}):W.search=e;Y=!1,W.page=1,n_()}function s_(e,t){e===`year`?(t&&W.year!==`changes`||(W.search=a_(ni(W.search),t)),dg(t)):e?Object.assign(W,{[e]:t,page:1}):(Y=!1,Object.assign(W,U)),n_(e)}function c_(){let e=ni(W.search);e_(e)&&(j.querySelector(`#catalog-controls`).innerHTML=og()),t_(),ag(),j.querySelector(`#catalog-query-note`).innerHTML=cg(e),j.querySelector(`[data-action="reset-catalogue"]`).disabled=!J()&&!W.search&&!W.byJob&&!W.browse,j.querySelector(`#catalog-results`).innerHTML=ig(e)}function l_(e,t){return`<label class="library-language">切換課程
    <select class="select" data-field="${t}" data-course-switcher>
      ${ah(S.filter(t=>dt(t,W.year)||t.index===e),`institution`).map(([t,n])=>`<optgroup label="${T(t)}">
        ${n.map(t=>q(t.index,[t.title,t.code,t.fundingInfo.label,rn(t)].filter(Boolean).join(` · `),e)).join(``)}
      </optgroup>`).join(``)}
    </select>
  </label>`}function u_(e){return e?.length?`<section class="library-bank published-examples">
    <h3>院校公開甄選資料</h3>
    ${e.map(e=>`<div class="library-question">
      <p class="hint">${T(e.context)}</p>
      ${e.items.map(e=>`<p lang="${e.lang||`zh-HK`}">${T(e.text)}</p>`).join(``)}
      <a class="official-link" href="${T(e.url)}" target="_blank" rel="noopener noreferrer">${T(e.label)} ↗</a>
    </div>`).join(``)}
  </section>`:``}function d_(e,t=`outline small`){return`<button class="${t}" data-admissions="${e}">查看 DSE 入讀要求</button>`}function e1(e){if(!e.review)return``;let{reviewed:t,scope:n,note:r}=e.review;return`<p class="note admission-review"><strong>${T(n)}</strong><br>${T(r)}<br>查閱日期 <time>${t}</time> · 名錄${T(rn(e))}</p>`}function t1(t){let n=S[t];return`<div class="library-actions" role="group" aria-label="${T(n.title)} · ${T(rn(n))}">
    <button type="button" class="cta small" data-start-course="${t}">開始這個課程</button>
    ${e(t)} ${p(t)}
  </div>`}function n1(e,t,n,r=0){let i=b(C[e]);return`<button class="outline small" data-practise-this="${e}" data-topic="${t}" data-set="${n}" data-round="${r}">
    直接練這題 · ${re(i,t)===`en`?`英文`:i===`cmn`?`普通話`:`廣東話`} →</button>`}function r1(e){let t=S[e];t?.intake&&$(`收生異動`,`${B.back()}<article class="admission-card"><p class="hint">${ih(t)}</p>
    <h3>${T(t.title)}</h3>${an(t,S)}</article>`,!0)}function i1(e){let t=C[e],n=_[e];if(!t||!n)return;if(t.intake)return r1(e);let{area:r,subject:i}=S[e],a=b(t),o=v(e,a),s=[o,v(e,a,1),v(e,a,2)],c=M.open;$(`院校資料及題庫`,`
    ${B.back()}
    ${l_(e,`library-course`)}
    <article class="admission-card">
      <p class="admission-school">${ih(t)}</p>
      <h3>${T(t.title)}</h3>
      <p class="course-cohort">${T(rn(t))} · ${T(lt(S[e].schedule))}</p>
      ${t1(e)}
      ${B.tools(e)}
      <button class="outline small library-careers" data-careers="${e}">畢業出路及升學方向 →</button>
      ${an(S[e],S)}
      ${dh(t)}
      <p class="hint">${[r,i===r?``:i,n.duration,t.route].filter(Boolean).map(T).join(` · `)}</p>
      ${n.modules?.length?`<h4>官方課程單元</h4><ul class="list admission-notes">
        ${n.modules.map(([e,t])=>`<li>${T(e)} <span class="hint" lang="en">· ${T(t)}</span></li>`).join(``)}
      </ul>`:``}
      <h4>${T(n.focusLabel||`課程重點`)}</h4>
      <ul class="list admission-notes">${n.subjects.map(e=>`<li>${T(e)}</li>`).join(``)}</ul>
      ${e1(t)}
      <div class="admission-entry">${d_(e)}</div>
      <ul class="admission-sources" aria-label="官方資料">
        ${t.sources.map(([e,t])=>`<li><a href="${T(t)}" target="_blank" rel="noopener noreferrer">${T(e)} ↗</a></li>`).join(``)}
      </ul>
    </article>
    ${u_(n.publicExamples)}
    <section class="library-bank">
      <h3>模擬題庫</h3>
      <p class="hint">模擬練習語言為${y[a]}，實際面試語言以院校通知為準。標準面試每局自動抽題，追問會跟返本局嘅主問題同作答。</p>
      ${te.map(t=>{let n=eu(t),i=o.map(({questions:e})=>e[t]||e[n].openFollow),c=re(a,t),l=c===`en`,u=l?`en`:`zh`;if(t===`evidence`||t===`collaboration`){let n=t===`evidence`;return`<details class="library-set">
            <summary>${k(t,e)} · 3 組${n?`材料`:`情境`}</summary>
            ${s.map((i,o)=>{let s=i[0].questions[t],l=!n&&!s.activity?un(r,c,o):null;return`<h4>情境 ${o+1}</h4>
              ${n?av(s.material,c):s.activity?ov(s.activity,c):``}
              ${[...new Map(i.map(e=>[e.questions[t][u],e])).values()].slice(0,n?2:1).map(n=>a1(n.questions[t],a===`cmn`)+(l?``:n1(e,t,n.id,o))).join(``)}
              ${l?ov(l.activity,c)+a1(l,a===`cmn`)+n1(e,t,i[0].id,o):``}`}).join(``)}
          </details>`}let d=[...new Map(i.map(e=>[e[u]+(e.activity?.brief?.[+!!l]||``),e])).values()];return`<details class="library-set">
          <summary>${k(t,e)} · ${d.length} 條${n?`追問例子`:`題目`}</summary>
          ${d.map(r=>(r.activity?.kind===`group`?ov(r.activity,c):``)+a1(r,a===`cmn`)+(n?``:n1(e,t,o[i.indexOf(r)].id))).join(``)}
        </details>`}).join(``)}
    </section>`,!0),c&&M.querySelector(`[data-course-switcher]`).focus()}function a1(e,t){return`<div class="library-question">
    <p lang="${t?`cmn-Hant`:`zh-HK`}">${T(e.zh)}</p>
    ${t?``:`<p lang="en">${T(e.en)}</p>`}
  </div>`}function o1(e){let t=C[e];if(t?.intake)return r1(e);if(!t)return;let n=M.open;$(`真實課程 DSE 入讀要求`,`
    <p class="admission-context">資料適用於本地 HKDSE 申請人。個別資格及計分方法請參閱院校官方資料。</p>
    ${B.back()}
    ${l_(e,`admission-course`)}
    <article class="admission-card" aria-label="${T(t.title)}">
      <header>
        <p class="admission-school">${ih(t)}</p>
        <h3>${T(t.title)}</h3>
        ${dh(t)}
        <p class="hint">${[rn(t),t.route].filter(Boolean).map(T).join(` · `)}</p>
      </header>
      ${t1(e)}
      ${B.tools(e)}
      <button class="outline small library-careers" data-careers="${e}">畢業出路及升學方向 →</button>
      <button class="back small" data-library="${e}">院校資料及題庫</button>
      ${an(S[e],S)}
      <h4>HKDSE 最低科目要求</h4>
      ${t.requirements.length?`<dl class="admission-levels">
        ${t.requirements.map(([e,t])=>`<div><dt>${T(e)}</dt><dd>${T(t)}</dd></div>`).join(``)}
      </dl>`:`<p class="hint">最低科目要求待核實。名錄未收錄完整科目等級，請按下方官方來源核對指定選修及認可資格。</p>`}
      ${e1(t)}
      <ul class="list admission-notes">${t.notes.map(e=>`<li>${T(e)}</li>`).join(``)}</ul>
      ${t.history?`<aside class="admission-history">
        <h4>${t.history.year} 實際收生成績</h4>
        <p><strong class="admission-score">${t.history.score}</strong> <span>平均分</span></p>
        <p class="hint">${t.history.method}</p>
      </aside>`:``}
      <p class="hint admission-disclaimer">達到最低要求後，仍須經院校甄選。歷屆收生成績及計分方法以院校公布為準。</p>
      <ul class="admission-sources" aria-label="官方資料">
        ${t.sources.map(([e,t])=>`<li><a href="${T(t)}" target="_blank" rel="noopener noreferrer">${T(e)} ↗</a></li>`).join(``)}
      </ul>
    </article>`,!0),n&&M.querySelector(`[data-course-switcher]`).focus()}function s1(){let e=am();return e.length?`<section class="recent-practices" aria-labelledby="recent-heading">
    <div class="recent-header">
      <h2 id="recent-heading">最近練過</h2>
      <button class="back small" data-action="clear-recent-courses">清除最近課程</button>
    </div>
    <div class="courses recent-courses">${e.map(e=>{let t=up.get(e),n=S[t];return`<div class="course-tile" style="--stripe:${x[t].color}">
        ${eg(n,ih(n))}
        ${tg(n)}
        <button class="back small recent-remove" data-action="remove-recent-course" data-recent-course-id="${T(e)}"
          aria-label="移除 ${T(n.title)} · ${ih(n)} · ${T(rn(n))} 嘅紀錄">移除</button>
      </div>`}).join(``)}</div>
  </section>`:``}function c1(){let e=j.querySelector(`#recent-practices`);e&&(e.innerHTML=s1())}function l1(e){let t=j.querySelector(`#recent-status`);if(!t)return;let n=j.querySelector(`#recent-undo`);return t.textContent=e,n.hidden=!rm,rm?n:t}function u1(){clearTimeout(im),im=void 0,rm=null}function d1(){let e=document.activeElement?.id===`recent-undo`;u1(),l1(``),e&&j.focus({preventScroll:!0})}function e0(){return cd?`共用模式已開啟。網站不會讀取或儲存私人紀錄。`:z?`暫停讀寫私人紀錄。重新載入後要再開啟共用模式。`:`預設只記住最近課程和題號。清單和檔案由你選擇是否儲存。`}function t0(){dm(),Q(!0),r_=null,Object.assign(W,U),Y=!1,lf(),n_(),u1(),dp.clear(),tm=[];let e=B.clear();try{tl(localStorage)}catch{e=!1}c1(),l1(e?`已清除本機所有面試見課程及抽題紀錄。升學規劃已重設。`:`已清除分頁紀錄，但未能確認本機儲存。請檢查瀏覽器網站資料。`)?.focus()}function n0(){let{slot:e,schoolDocument:t}=cl(),{englishTitle:n,code:r}=ll();return`<article class="interview-email" lang="en-HK">
    <header class="email-header">
      <p class="email-simulation">Simulated email</p>
      <h2>Interview invitation${r?` · `+T(r):``}</h2>
    </header>

    <dl class="email-details">
      <dt><span lang="zh-HK">日期</span> <span>Date</span></dt><dd><time datetime="07-15"><span lang="zh-HK">7 月 15 日</span><br>15 July</time></dd>
      <dt><span lang="zh-HK">報到時間</span> <span>Check-in time</span></dt><dd><time datetime="${e.checkIn}">${e.checkIn}</time> <small lang="zh-HK">香港時間</small></dd>
      <dt><span lang="zh-HK">面試時間</span> <span>Interview time</span></dt><dd><time datetime="${e.start}">${e.start}</time> <small lang="zh-HK">香港時間</small></dd>
      <dt><span lang="zh-HK">報到地點</span> <span>Venue</span></dt><dd><strong lang="zh-HK">${r0(e)}外的接待處</strong><br>Reception desk outside Room ${e.room}, Block ${e.block}, Teaching Building</dd>
      <dt><span lang="zh-HK">面試語言</span> <span>Interview language</span></dt><dd><strong lang="zh-HK">${{mixed:`廣東話及英文`,yue:`廣東話`,en:`英文`,cmn:`普通話`}[O.lang]}</strong><br>${{mixed:`Cantonese and English`,yue:`Cantonese`,en:`English`,cmn:`Putonghua`}[O.lang]}</dd>
    </dl>
    <h3><span lang="zh-HK">要帶的文件</span> <span>Documents to bring</span></h3>
    <ul class="list">
      <li><span lang="zh-HK">面試通知</span> · A copy of this invitation, either printed or on your phone</li>
      <li><span lang="zh-HK">學生證</span> · Your student ID card</li>
      <li><span lang="zh-HK">${{"latest school report":`最近一期成績表`,"Student Learning Profile":`學生學習概覽`}[t]??`學校文件`}</span> · Your ${t}</li>
    </ul>
    <p><strong>Programme</strong> · ${T(n)}</p>
    <p lang="zh-HK">先到接待處報到，再等候叫號。</p>
    <details><summary lang="zh-HK">查看寄件人和邀請信</summary>
      <p>Please report to the reception desk by the check-in time above and wait for your number to be called.</p>
      <dl class="email-details email-metadata">
        <dt>From</dt><dd>Admissions Office <span class="email-address">&lt;admissions@campus.example&gt;</span></dd>
        <dt>To</dt><dd>Applicant</dd>
        <dt>Sent</dt><dd><time datetime="07-08">8 July</time></dd>
      </dl>
    <h3>Invitation to an Admissions Interview</h3>
    <p>Dear Applicant,</p>
    <p>Thank you for your application. We are pleased to invite you to an interview for the programme above.</p>
    <p>If you are unable to attend at the scheduled time, please inform the Admissions Office as soon as possible.</p>
    <p>Kind regards,<br>Admissions Office</p></details>
  </article>`}function r0({block:e,room:t}){return`${e} 座 ${t} 室`}function i0(e){let t=of.get(e)??17;return of.set(e,t+af+1),{block:e,number:t,issuedAt:performance.now()}}function a0({block:e,number:t,issuedAt:n}){let r=Math.max(0,performance.now()-n),i=Math.max(0,af-Math.floor(r/rf));return{current:e+String(t-i).padStart(3,`0`),ticket:e+String(t).padStart(3,`0`),remaining:i,delay:rf-r%rf}}function o0({current:e,ticket:t,remaining:n},r){return n?`現正叫號 ${e}。你嘅候考號碼係 ${t}，前面仲有 ${n} 位。`:`${t}，輪到你喇。請到 ${r0(r)} 面試。`}function s0(e,t){let n={en:`Good to meet you. Please come in and take a seat. I’m Ms Lee, and this is my colleague Mr Chan.`,cmn:`你好，請進來坐。我姓李，旁邊是陳老師。我們先請你介紹自己。`,yue:`你好，請入嚟坐。我姓李，旁邊係陳老師。我哋會先請你介紹自己。`},r={en:`en`,cmn:`cmn-Hant`,yue:`zh-HK`};return`<p class="hint">面試場次 <time datetime="${e.start}">${e.start}</time> · ${r0(e)}</p>
    <dl class="waiting-board" data-ready="${!t.remaining}">
      <div class="waiting-current"><dt>現正叫號</dt><dd data-current-call>${t.current}</dd></div>
      <div class="waiting-ticket"><dt>你嘅候考號碼</dt><dd>${t.ticket}</dd></div>
    </dl>
    <p class="waiting-status" role="status" aria-atomic="true" data-call-status>${o0(t,e)}</p>
    <p class="note" data-door-greeting lang="${r[O.lang]||r.yue}" ${t.remaining?`hidden`:``}>${n[O.lang]||n.yue}</p>
    <button class="cta waiting-entry" data-action="enter" ${t.remaining?`disabled`:``}>入場 →</button>`}function c0(){if(O.page!==4||!O.queue)return;let e=a0(O.queue),t=j.querySelector(`[data-current-call]`);t.textContent!==e.current&&(t.textContent=e.current,j.querySelector(`[data-call-status]`).textContent=o0(e,cl().slot)),e.remaining?nf=setTimeout(c0,e.delay):(j.querySelector(`.screen-head h1`).textContent=`輪到你入場`,j.querySelector(`.waiting-board`).dataset.ready=`true`,j.querySelector(`[data-door-greeting]`).hidden=!1,j.querySelector(`[data-action="enter"]`).disabled=!1,id.setReady(!0))}function l0(){return N.mode===`choice`?N.choice!==null:N.mode===`type`?!!N.typed.trim():N.mic===`review`&&!!N.clip}function u0(e){return ef.has(e)||ef.set(e,URL.createObjectURL(e)),`<audio controls preload="none" src="${ef.get(e)}" aria-label="回聽語音回答"></audio>`}var d0;function ev(){if(d0){d0.onend=d0.onerror=null,d0=void 0;let e=j.querySelector(`#speech-status`);e?.textContent===`正在朗讀…`&&(e.textContent=``)}window.speechSynthesis?.cancel()}function tv(e){for(let t of document.querySelectorAll(`audio`))t!==e&&t.pause()}document.addEventListener(`play`,e=>{let t=e.target;if(t instanceof HTMLAudioElement&&!t.paused){if(P.busy||document.hidden)return t.pause();ev(),tv(t)}},!0);function nv(){for(let e of document.querySelectorAll(`audio`))e.pause(),e.removeAttribute(`src`),e.load();for(let e of ef.values())URL.revokeObjectURL(e);ef.clear()}function rv(){let e=`<p class="mic-error" role="status">${T(N.micError)}</p>`;return N.mic===`review`?`<div class="mic-panel"><p><strong>已停止錄音</strong> · 咪已關閉</p>
      ${u0(N.clip)}${uc(N.voice)}
      <p class="hint">先回聽。滿意就按「確認回答」，也可以重新錄音。</p>${e}
      <button class="outline small" data-action="record">重新錄音</button>
      ${O.style===`timed`?`<p class="hint">重新錄音會由 ${ln(O)} 秒重新計時。只按「繼續計時」唔會開咪。</p>`:``}</div>`:N.mic===`recording`?`<div class="mic-panel"><p role="status"><strong>正在錄音</strong> · ${O.style===`timed`?`倒數完結時自動停錄`:`最長 90 秒，自選計時只作提醒`}</p>
      <div class="voice-input" hidden>
    <label for="voice-meter">即時音量</label>
    <meter id="voice-meter" min="0" max="1" value="0"></meter>
  </div><button class="outline" data-action="stop-record">停止錄音</button></div>`:N.mic===`requesting`||N.mic===`stopping`?`<div class="mic-panel"><p role="status">${N.mic===`requesting`?`請在瀏覽器提示中允許咪高峰。等候期間不計時。`:`咪已關閉，正在準備錄音回放…`}</p>
      ${N.mic===`requesting`?`<button class="outline small" data-action="cancel-record-request">取消等候</button>`:``}</div>`:`<div class="mic-panel"><p>錄音只留在本局分頁，開新一局或關閉分頁即清除。聲音強弱及停頓只在裝置內估算，不會轉寫或評分。請勿說出姓名、電話或證件號碼。</p>${e}
    <button class="outline" data-action="record">開始錄音</button></div>`}function iv(e){if(!e||e.mode===`skip`)return``;if(e.closingReply)return e.closingReply;if(e.language===`cmn-Hant`)return`謝謝你的回應。我們還有最後一問。`;let t=e.language===`en`;return e?.choice===0?t?`You can find the learning activities and study arrangements on the programme website.`:`院校課程頁有列出學習活動同修讀安排。`:e?.choice===1?t?`You could review the introductory materials and note down questions to discuss with your tutor.`:`可以先睇入門課程資料，有疑問可以記低同導師傾。`:t?`Thank you. We have one last question.`:`多謝你。我哋仲有最後一問。`}function av(e,t){let n=t===`en`,r=n?`en`:`zh`,i=n?`Interview handout · simulated`:`即場閱讀 · 模擬材料`,a=n?`Record`:`資料`;return`<figure class="reading-material" lang="${t}">
    <figcaption><span>${i}</span><strong>${T(e.title[+!!n])}</strong></figcaption>
    <p>${T(e.context[+!!n])}</p>
    <dl class="reading-records">${e.records.map(e=>`<div><dt>${a} ${e.id}</dt><dd>${T(e[r])}</dd></div>`).join(``)}</dl>
  </figure>`}function ov(e,t,n=!1,r){let i=t===`en`,a=+!!i;if(e.kind===`group`)return`<section class="panel interview-activity" lang="${t}">
      <h2>${i?`Simulated group discussion`:`模擬小組討論`}</h2>
      <p>${T(e.brief[a])}</p>
      <ol class="candidate-turns">${e.turns.map((e,t)=>`<li>
        <div class="candidate-label">
          <strong>${i?`Candidate`:`考生`} ${t===0?`A`:`B`}</strong>
          ${n?`<button class="outline small" data-read-candidate="${t}">${i?`Read Candidate`:`朗讀考生`} ${t===0?`A`:`B`}</button>`:``}
        </div>
        <p>${T(e[a])}</p>
      </li>`).join(``)}</ol>
    </section>`;let o=e.kind===`portfolio`,s=r?r.timeLimit:O.page===5&&O.style===`timed`?ln(O):null,c=o?[`可以用課堂習作、個人創作或小組作品。小組作品請講清楚自己負責嘅部分。`,`You can use a class project, personal work or a group piece. For group work, explain your own contribution.`]:s?[`請在 ${s} 秒內直接示範你會點向新手解說。`,`Demonstrate how to explain this to a beginner in ${s} seconds.`]:[`用約一分鐘，直接示範你會點向新手解說。`,`Take about a minute and demonstrate how you would explain it to a beginner.`];return`<section class="panel interview-activity" lang="${t}">
    <h2>${o?i?`Portfolio walkthrough`:`作品講解`:i?`Short demonstration`:`短示範`}</h2>
    <p>${c[a]}</p>
  </section>`}function sv(){return N.choice===null?`未選答案`:`已選 ${`ABC`[N.choice]}，可以改選。`}function cv(){let e=A(),t;return t=N.mode===`choice`?`<p class="hint">揀一個想法，再按「確認回答」。</p><div class="answers">${au(e).choices.map((t,n)=>`<button class="choice" data-answer="${n}" aria-pressed="${N.choice===n}">
        <span class="letter">${`ABC`[n]}</span><span>${T(lu(e,n))}</span>
      </button>`).join(``)}</div>`:N.mode===`type`?`<label class="group-label" for="typed">你的回答</label><textarea id="typed" maxlength="1000" data-field="typed" autocomplete="off" placeholder="先寫一句。可以再補充例子。">${T(N.typed)}</textarea>`:rv(),`<div class="row-buttons" role="group" aria-label="回答方式">${Object.entries(td).filter(([t])=>t!==`choice`||!dl(e)).map(([e,t])=>`<button class="segment" data-mode="${e}" aria-pressed="${N.mode===e}">${t}</button>`).join(``)}</div>
  ${o2(N)?`<p class="hint draft-warning" role="status">已暫存另一種回答。可以切換返去繼續，提交前會再確認。</p>`:``}
  ${t}
  ${N.mode===`choice`?`<p class="choice-status" role="status" aria-atomic="true">${sv()}</p>`:``}
  ${e===`evidence`?function(e){return`<fieldset class="material-citations">
    <legend>標記引用資料（可選）</legend>
    <div class="row-buttons">
      ${e.records.map(e=>`<button type="button" class="segment" data-material-citation="${e.id}" aria-pressed="${N.materialCitation===e.id}">資料 ${e.id}</button>`).join(``)}
    </div>
    <p class="hint">打字可以直接引用材料。如果提及兩項資料，會以你手動標記嘅一項為準。錄音時亦可以手動標記。</p>
  </fieldset>`}(au(e).material):``}
  <div class="actions">
    <button class="cta" data-action="submit" ${l0()?``:`disabled`}>確認回答 →</button>
    <button class="back" data-action="skip">${e===`motive`?`略過 · 標為未練習`:`跳過這題`}</button>
  </div>`}function lv(e){return[`motive`,`scenario`,`evidence`].includes(eu(e)||e)?`chan`:`lee`}function uv(e){return lv(e)===`chan`?`陳老師 · 課程導師`:`李老師 · 面試主持`}function dv(e){let t=ul(),n=t.modules?.length?t.modules.map(t=>t[+!!e]):e?t.subjectsEn:t.subjects,r=O.styleChoice===`auto`&&ar(O.grade),i=r?[e?r.tip:r.next]:e?[`What happened in one real experience?`,`What did you actually do or notice?`,`How does that detail connect to something you want to learn?`]:[`邊一件真實經歷？發生咗咩事？`,`你自己做過或者留意到咩？`,`嗰個細節點樣連到你想學嘅一項能力？`];return`<div class="motivation-time"><span>建議約一分鐘</span>
    <button class="timer" data-action="timer">開始 60 秒計時</button></div>
    <details><summary>展開答題提示</summary>
      <ul class="list" lang="${e?`en`:`zh-HK`}">${i.map(e=>`<li>${e}</li>`).join(``)}</ul>
      <p>${e?`Try a group project, a class activity, a hobby or something from daily life.`:`可以由小組習作、班會、興趣或日常生活搵例子。`} </p>
      <p class="subject-hint">${e?`Course links`:`課程重點`} · ${n.map(T).join(e?` / `:`、`)}</p>
    </details>
    `}function ey(e){return e.clip?u0(e.clip)+uc(e.voice):e.text?`<p class="answer-quote" lang="${e.language}">${T(e.text)}</p>`:`<p class="hint">這題沒有提交回答。</p>`}function ty(e){return`<p class="review-prompt" lang="${e.language}">${T(e.prompt)}</p>`}function ny(e,t){let n=e.some(e=>e.clip),r=t?null:O.answers.get(`closing`),i=au(`collaboration`).activity;return`<details class="panel report-review">
    <summary>${n?`逐題回顧及錄音`:`逐題回顧`}</summary>
    ${e.map(e=>`<details class="review">
      <summary>${k(e.key)} · ${td[e.mode]||(e.mode===`pending`?`未練習`:`已略過`)}</summary>
      <div class="review-inner">
        ${ty(e)}
        ${e.key===`evidence`?`<details><summary>重看即場材料</summary>
          ${av(au(e.key).material,e.language)}</details>`:``}
        ${e.key===`collaboration`&&i?`<details><summary>重看小組討論</summary>
          ${ov(i,e.language)}</details>`:``}
        ${e.citedMaterial?`<p class="hint">引用資料 ${e.citedMaterial.id}${e.citedMaterial.detail?` · `+T(e.citedMaterial.detail):``}</p>`:``}
        ${e.clip||e.text?ey(e):``}
        ${e.key===`closing`&&r&&iv(r)?`<p class="note" lang="${r.language}">${T(iv(r))}</p>`:``}
        ${e.mode===`choice`?``:`<p>${T(e.skill)}</p>`}
        <p class="hint">${T(e.next)}</p>
        ${e.example?`<details><summary>${e.guideOnly?`答題思路`:`參考答法`}</summary><p lang="${e.language}">${T(e.example)}</p></details>`:``}
        ${t||O.short||eu(e.key)?``:iy(e.key)}
      </div>
    </details>`).join(``)}
  </details>`}function ry(e,t,n,r){return`<div class="report-cards">
    <section class="panel"><h2>${r===`今局作答紀錄`&&O.answers.size?`你已做到`:T(r)}</h2><p>${T(t)}</p></section>
    <section class="panel"><h2>下一步練習${ar(O.grade)?` · `+ar(O.grade).name:``}</h2><p>${T(n)}</p></section>
  </div>
  <details class="report-card reference-answer">
    <summary>${e.guideOnly?`答題思路`:`參考答法`} · ${k(e.key)}</summary>
    <blockquote lang="${e.language}">${T(e.example)}</blockquote>
    <details><summary>重看題目</summary>${ty(e)}</details>
  </details>`}function iy(e){if(O.short)return`<div class="retry-buttons"><button class="cta" data-retry-topic="${O.short.topic}">重答主題</button></div>`;let t=s(e);return`<div class="retry-buttons">
    <button type="button" class="cta" data-retry-topic="${t}">重答這題</button>
    ${u(t)?`<button type="button" class="outline" data-retry-topic="${t}" data-change-context="true">換情境再試</button>`:``}
  </div>`}function ay(){let e=()=>oy(!1);if(!O.index&&!rl(N)&&!P.busy&&![...F.values()].some(rl)&&!O.retry.keys.some(e=>O.answers.has(e)))return e();sf=e,$(`取消今次練習？`,`<p>只會捨棄今次重答。原有報告和上次完成的對照會保留。</p>
    <div class="actions"><button class="quiet" data-action="close">繼續練習</button>
    <button class="cta" data-action="confirm-exit">取消並返回報告</button></div>`)}function oy(e){P.cancel();let t=i(O,e);t&&(V.delete(t.topic),V.set(t.topic,t)),ud=t?.topic,F.clear(),N=void 0,Z(6);let n=t?document.getElementById(`compare-`+t.topic):j.querySelector(O.short?`.short-retry button`:`#retry-select`);n?.focus({preventScroll:!0}),n?.scrollIntoView({block:`start`})}function sy(e,t,n,r=[]){let i=t[0]?.language;return`<section class="attempt"><h3>${e}</h3>
    ${n?.material?`<details><summary>查看材料 · ${T(n.material.title[0])}</summary>${av(n.material,i)}</details>`:``}
    ${n?.activity?.kind===`group`?`<details><summary>重看小組發言</summary>${ov(n.activity,i)}</details>`:``}
    ${t.map((e,t)=>`<div class="attempt-entry"><p class="attempt-tag">${t?`追問`:`主題`} · ${td[e.mode]||`已略過`}</p>
      ${r[t]?.prompt===e.prompt?``:ty(e)}
      ${e.citedMaterial?`<p class="hint">資料 ${e.citedMaterial.id} ${T(e.citedMaterial.detail||``)}</p>`:``}
      ${ey(e)}
      <details><summary>${e.guideOnly?`答題思路`:`參考答法`}</summary>
        <p class="hint">${T(e.next)}</p>
        <p lang="${e.language}">${T(e.example)}</p></details></div>`).join(``)}
  </section>`}function cy(){return V.size?`<section class="comparisons"><h2>前後對照</h2>
    <p class="hint">練習後的自評及筆記只留在本局，不會更改原報告。</p>
    ${[...V.values()].reverse().map(e=>{let t=e.topic,n=[O.answers.get(t),O.answers.get(ne(t))].filter(Boolean),r=e.entries[0]?.followUp?.probe,i=r===`exploreInterest`?[`我有提出想了解的問題`,`我有說明如何探索`]:r===`firstTry`?[`我有講想嘗試的第一步`,`我有解釋原因`]:e.entries[0]?.grade?ar(e.entries[0].grade).checks:o(t);return`<details class="comparison" ${t===ud?`open`:``}>
        <summary id="compare-${t}">${k(t)} · ${e.changed?`新情境`:`原題重答`}</summary>
        <p class="hint retry-hint">${T(cr(n[0],e.entries[0],e.changed,O.grade))}</p>
        <div class="attempts">${sy(`第一次`,n,au(t))}
        ${sy(e.changed?`換情境後`:`最近重答`,e.entries,e.context,n)}</div>
        <fieldset class="reflection"><legend>回顧今次練習</legend>
          ${i.map((n,r)=>`<label><input type="checkbox" data-compare-key="${t}" data-compare-point="${r}" ${e.checks[r]?`checked`:``}>${n}</label>`).join(``)}
          <label class="note-label" for="note-${t}">下次想改善的一點</label>
          <textarea id="note-${t}" data-compare-key="${t}" maxlength="240" placeholder="例如，下次我會先講一個數字，再解釋原因。">${T(e.note)}</textarea>
        </fieldset>${iy(t)}
      </details>`}).join(``)}</section>`:``}function ly(e,t){if(t)return``;let n=ar(e.grade)?.checks,r=e.followUp?.probe===`exploreInterest`;return[`skip`,`pending`].includes(e.mode)?`<p class="note">報讀動機 · 未練習</p>`:`<section class="panel self-review" aria-label="報讀動機自評">
    <div><h2>報讀動機自評</h2><p class="hint">自選 · 以報讀動機主答為準</p></div>
    <div class="self-checks">
      <label><input type="checkbox" data-self="0" ${O.selfReview[0]?`checked`:``}> ${r?`我講出一個想了解嘅問題。`:n?.[0]??`我有講真實親身例子，同一個具體細節。`}</label>
      <label><input type="checkbox" data-self="1" ${O.selfReview[1]?`checked`:``}> ${r?`我講咗想點探索呢個問題。`:n?.[1]??`我有解釋嗰個細節點樣連到想學嘅課程內容或能力。`}</label>
    </div>
    <p class="hint" id="motivation-feedback" aria-live="polite">${T(dn(O.selfReview,e))}</p>
    <details><summary>${e.clip?`回聽錄音`:`重讀答案`}</summary>${ey(e)}</details>
  </section>`}function uy(){let e=du(!1),{topic:t}=O.short,{target:n,good:i,next:a,heading:o}=er(e,k,O.grade),s=uu(),c=s>0||V.has(t),l=I?.short===O.short,u=O.grade&&!l;return`<header class="report-intro">
    <div><h1>${l?`同題練習`:`短練`}回顧</h1><p class="sub">${T(ll().title)}</p></div>
    <span class="tag">已回答 ${s} / ${e.length}</span></header>
    ${ol(`exit`,{className:`campus-strip campus-report`})}
    ${O.short.career?`<p class="path-practice"><strong>職業方向 · ${T(O.short.career.title)}</strong><br>回聽或重讀時，看看自己有否把一項工作、一個例子及一項想學的能力連起來。</p>`:``}
    <p class="hint" id="drill-progress">${c?`已練主題`:`尚未作答`} · ${sr[t]}　${V.has(t)?`已完成重答。`:`先看下一步練習。`}</p>
    ${ry(n,i,a,o)}
    <div ${u?`data-next-steps="practice"`:``}>
    <section class="panel short-retry"><h2>用自己的話再答一次</h2>
      <p>保留首答與追問，重答只練主題。再練會更新最近一次對照。</p>
      ${iy(t)}</section>
    ${u?`<div class="student-help">
      <button type="button" class="outline recovery" data-read-answer>${c?`重溫答題重點`:`先看答題示範`}</button>
      ${O.grade===6&&c?`<button type="button" class="outline recovery" data-full-drill>試同一課程的完整面試</button>`:``}
    </div>`:``}
    </div>
    ${cy()}
    <p class="hint">回饋按首輪回答整理。參考答法為虛構例子，錄音只供自行回聽。</p>
    ${u?`<details class="report-card extra-review"><summary>查看逐題回顧、自評及課堂觀察表</summary>`:``}
    ${ny(e,!1)}
    ${t===`motive`?ly(e[0],!1):``}
    ${de(O,e,B.progress)}
    ${r(L)}
    ${u?`</details>`:``}
    ${n2()}
    <div class="actions"><button class="back" data-step="0">清除本局，返回選課</button>
    ${l?`<button class="cta" data-step="9">下一位同學 →</button>`:`<button class="cta" data-quick="${O.course}">揀另一項短練</button>`}</div>`}var dy={9:function(){let e=I?f(I):`<section class="lesson-welcome"><h1>同題連結已失效</h1><p role="alert">題本版本、學年或材料不符。請向老師索取新連結，或返回共用名錄重新選題。</p><button class="cta" data-step="0">重新選題</button></section>`;return ol(`campus`,{className:`campus-strip`})+e},0:function(){return`<section class="hero">
  <div class="hero-copy"><p class="eyebrow">香港 · <span data-study-title>${B.label}</span></p>
  <h1>你讀中幾？</h1>
  <p class="sub">揀你的年級，看看可以先做甚麼。</p>
  </div>${ol(`campus`,{className:`campus-hero`})}</section>
  ${B.entry()}
  <div class="privacy-controls">
    <label><input type="checkbox" id="shared-device" ${z?`checked`:``} ${cd?`disabled`:``}> 共用電腦模式</label>
    <button type="button" class="back small" data-finish-shared ${z?``:`hidden`}>清除並交機</button>
    ${cd?``:`<button class="back small" data-action="clear-device">清除此裝置的紀錄</button>`}
  </div>
  <p class="hint" id="privacy-hint">${e0()}</p>
  ${cd?``:`<a class="school-entry" href="?shared=1">學校共用入口 ↗</a>`}
  <details class="course-section" ${B.grade<=5&&!W.search&&!J()&&!W.browse&&!W.byJob?``:`open`}>
    <summary ${B.grade<=5?``:`hidden`}>搜尋課程及練習面試</summary>
    <p class="plan-note" data-teacher-note hidden>先搜尋課程，再按「教師同題」。</p>
    ${ug()}
    <div class="catalog-extras">
      <button class="back small" data-action="catalog-scope">名錄覆蓋及來源</button>
    </div>
  </details>
  <div id="recent-practices">${s1()}</div>
  <div class="recent-feedback">
    <p id="recent-status" class="hint" role="status" tabindex="-1"></p>
    <button id="recent-undo" class="quiet small" data-action="undo-recent-change" hidden>撤銷</button>
  </div>`},2:function(){return`${nh(`面試通知`,`先看報到時間和地點`)}
  ${ol(`study`,{className:`campus-strip`})}
  <div class="panel">
    <p class="simulation-info">${T(rn(ll()))} · ${T(lt(S[O.course].schedule))}<br>模擬邀請只供練習，實際安排以院校通知為準。</p>
    ${S[O.course].schedule.kind===`conflict`?an(S[O.course],S):``}
    ${n0()}<p class="note prep-note">報到時可以直接出示模擬文件。</p>
    ${ur(O.styleChoice??O.style,S[O.course])}
    ${ar(O.grade)?`<p class="hint" data-practice-focus>${ar(O.grade).name}練習重點 · ${ar(O.grade).focus}</p>`:``}
    </div>
  <div class="actions">${rh(0,`← 返回`,`back`)}${rh(4,`前往報到 →`)}</div>`},4:function(){let e=cl().slot,t=O.venue===r0(e),n=O.queue&&a0(O.queue),r=`你到達接待處`,i=`你好，你嚟邊一間房面試？`,a=ie.map(r0).map(e=>`<button class="choice" data-venue="${e}" aria-pressed="${O.venue===e}">${e}</button>`).join(``);return O.venue&&!t&&(i=`呢間房係另一個面試。麻煩再睇一睇通知上嘅樓座同房號。`),t&&(i=`係呢度。請出示面試通知同所需文件。`,a=`<button class="cta" data-action="show-documents">出示文件 →</button>`),n&&(r=n.remaining?`在面試室外等候`:`輪到你入場`,i=``,a=s0(e,n)),`${nh(`校園報到`,r)}
  ${ol(n?`waiting`:`reception`,{className:`campus-check-in`})}
  <section class="panel reception-panel">
    <p class="eyebrow">${n?`等候區`:`接待職員`}</p>
    ${i?`<h2 class="check-in-line" aria-live="polite">${i}</h2>`:``}
    <div class="directions">${a}</div>
    <button class="outline small prep-note" data-action="notice">原地查看通知</button>
  </section>
  <div class="actions">${rh(2,`← 返回通知及設定`,`back`)}</div>`},5:function(){var e;let t=A(),n=au(t),r=nu(t),i=ru(t),a=k(t),o=iu(t),s=O.answers.get(`closing`),c=t===`final-remarks`?iv(s):``,l=O.index,u=tu().length;return`<div class="scene-header">
    <p>${O.short?I&&O.short===I.short?`教師同題 · `:`短練 · `:``}${O.retry?O.retry.changed?`換情境 · `:`原題重答 · `:``}${l+1} / ${u} · ${a}</p>
    ${l>0?`<button class="back small previous-question" data-action="previous">← 上一題</button>`:``}
  </div>${function(){let e=tu().length,t=O.index;return`<div class="progress" aria-hidden="true">${Array.from({length:e},(e,n)=>`<span class="${n<=t?`on`:``}"></span>`).join(``)}</div>`}()}
  ${O.retry?`<div class="retry-back"><span>不影響原報告</span><button class="back small" data-action="cancel-retry">取消練習，返回報告</button></div>`:``}
  ${O.style&&(O.style!==`standard`||O.styleChoice===`auto`)?`<div class="active-style"><span>${O.styleChoice===`auto`?`自動 · `:``}${tr[O.style][0]}</span>
    ${O.style===`timed`?`<span id="timer-mic-state" role="status"></span><button class="timer" data-action="timer">開始 ${ln(O)} 秒計時</button>`:``}
    </div>`:``}
  ${ol(`interview`,{className:`campus-interview`,note:`${T(ll().title)} · 模擬練習`})}
  ${!O.short&&!O.retry&&t===`collaboration`&&(!n.activity||n.activity.optional)?`<button class="outline small group-toggle" data-action="group-toggle">${O.groupTask?`返回原協作題`:`改練模擬小組討論`}</button>`:``}
  ${n.activity?.kind===`group`?ov(n.activity,i,!0):``}
  ${O.short?.career&&t===`motive`?`<aside class="path-practice"><strong>${T(O.short.career.title)} · 探索示例</strong><p>${T(O.short.career.task)}</p>${O.short.career.gated?`<small>這個職業另需核對專業資格或訓練要求。</small>`:``}</aside>`:``}
  <div class="prompt">
    <div class="prompt-label">
      <p class="speaker">${uv(t)} <span aria-hidden="true"> · </span> ${r?`ENGLISH`:O.lang===`cmn`?`普通話`:`廣東話`}</p>
      <button type="button" class="prompt-read" data-action="speak">朗讀題目</button>
    </div>
    ${O.style===`challenge`&&su(t,i)?`<p class="challenge-badge">臨場變化 · 留意新增條件</p>`:``}
    ${O.lang===`mixed`&&t===`scenario`?`<p class="handover" lang="en">Let’s switch to English for the next part.</p>`:``}
    ${c?`<p class="handover" lang="${s.language}">${T(c)}</p>`:``}
    <h1 lang="${i}">${((e=ou(t)).length<42?[e]:e.split(/(?<=[。！？])|(?<=[?!])(?=\s+[A-Z])/u)).filter(Boolean).map(e=>`<span>${T(e)}</span>`).join(``)}</h1>
    ${eu(t)&&o?.mode===`choice`?`<details><summary>重看上一題揀嘅思路</summary><p lang="${o.language}">${T(o.text)}</p></details>`:``}
    ${n.personalized&&o?.text?`<details><summary>重看上一題答案</summary><p lang="${o.language}">${T(o.text)}</p></details>`:``}
    ${t===`motive`&&![`quiet`,`timed`].includes(O.style)?dv(r):``}
    ${r?`<details><summary>查看中文題意</summary><p>${T([ei(n.meaning,t,O),su(t,`zh-HK`)].filter(Boolean).join(` `))}</p></details>`:``}
    ${d(`interview`)}
    <details class="question-tools"><summary>需要幫忙？</summary>
      <div class="tools"><button data-action="think">讓我想一想</button>
      <button data-action="clarify">解釋題目</button>
      <button data-action="reference">看資料卡</button>
      ${O.style===`timed`||t===`motive`&&O.style!==`quiet`?``:`<button class="timer" data-action="timer">開始 60 秒計時</button>`}
      </div>
    </details>
    <p class="hint scene-status" id="speech-status" aria-live="polite">${N.status}</p>
  </div>
  ${n.activity&&n.activity.kind!==`group`?ov(n.activity,i):``}
  ${n.material?av(n.material,i):``}
  <section class="panel response" aria-label="回答問題" id="response-panel">${cv()}</section>
  ${n2()}`},6:function(){if(O.short)return uy();let e=O.answers.size===0,t=du(e),n=t.find(e=>e.key===`motive`),{target:r,good:i,next:a,heading:o}=er(t,k,O.grade),c=e?tu().length:uu(),l=t.filter(e=>e.mode===`skip`).map(e=>k(e.key));return`<header class="report-intro">
    <div><h1>面試報告</h1><p class="sub">${T(ll().title)} · ${O.styleChoice===`auto`?`自動 · `:``}${tr[O.style||`standard`][0]}</p></div>
    <span class="tag">${e?`示例報告`:`已回答 ${c} / ${tu().length}`}</span>
  </header>
  ${ol(`exit`,{className:`campus-strip campus-report`})}
  <div id="report-feedback">${ry(r,e?`示例報告可預覽點樣檢查答題重點。`:i,a,o)}</div>
  ${e?``:`<p class="hint" id="skipped-topics">略過 ${l.length} 題${l.length?` · `+T(l.join(`、`)):``}${O.answers.get(`motive`)?.mode===`skip`?`。相關動機追問未抽出，不計入題數。`:``}</p>`}
  ${e?``:function(e){let t=s(e.key);return`<section class="panel retry-picker" id="retry-picker">
    <h2>即時再練</h2>
    <p class="hint">保留原局及每題最近一次練習，不用重新報到。主題與追問會一起練。</p>
    <label for="retry-select">選擇題目</label>
    <select class="select" id="retry-select">
    ${tu().filter(e=>!eu(e)).map(e=>q(e,k(e),t)).join(``)}
    </select>
    <div id="retry-buttons">${iy(t)}</div>
  </section>`}(r)}
  ${e?``:cy()}
  <p class="hint">按首輪作答、略過題目及材料標記整理。錄音只供回聽，音量及停頓在本機估算，不作轉寫或評分。參考答法是虛構例子。</p>
  ${e?``:us(t,k,ld,u0)}
  ${e?``:de(O,t,B.progress)}
  ${n?ly(n,e):``}
  <div class="report-actions" id="report-actions"><button class="quiet" data-action="switch-course">換課程</button>
    <button class="cta" data-start-course="${O.course}">再練一局</button></div>
  ${ny(t,e)}
  ${e?``:n2()}`},7:function(){return`<section aria-label="換課程">
    ${rh(6,`← 返回面試報告`,`back`)}
    ${ol(`campus`,{className:`campus-strip`})}
    ${eh()?`<p class="hint">開始新一局後，今局嘅答案、錄音同自評會清除。</p>`:``}
    ${ug()}
  </section>`},[op]:function(){let e=ru(`final-remarks`);return`${nh(`離場`,`面試已完成`)}
  ${ol(`exit`,{className:`campus-strip`})}
  <section class="panel">
    <h2>老師交代下一步</h2>
    <p class="hint">模擬結果通知</p>
    <p lang="${e}">${T(ce(e))}</p>
  </section>
  <div class="actions end">${rh(6,`查看練習報告 →`)}</div>`}};function e2(){nv(),document.body.dataset.page=O.page,document.body.toggleAttribute(`data-lesson`,!!(O.short&&O.page!==0)||O.page===9),j.innerHTML=dy[O.page](),id.show(j,{speaker:O.page===5?lv(A()):void 0,ready:O.page===4&&O.queue!==null&&!a0(O.queue).remaining})}function t2(e,t,n){n&&id.show(j,{name:n});let r=document.querySelector(`[data-skip-transition]`),i=()=>{ad=void 0,delete j.dataset.sceneMotion,r&&(r.hidden=!0),t()};if(!id.play(e,i))return i();ad=e,j.dataset.sceneMotion=e,r&&e!==`nod`&&(r.hidden=!1,window.innerWidth<900&&window.scrollTo(0,0),r.focus({preventScroll:!0}))}function n2(){return I&&I.short===O.short?``:`<div class="pause-practice">
    <button type="button" class="outline" data-pause-practice>${O.page===5?`暫停，稍後再答`:`暫離，保留回顧`}</button>
    <p>返回首頁後可在本分頁繼續。${z?`交給下一位前，請先清除並交機。`:`重新載入會清除答案和錄音。`}</p>
  </div>`}function r2(){if(![5,6].includes(O.page)||I&&O.short===I.short)return;if(P.busy)return u2(r2);O.page===5&&F.set(A(),{...N,status:``});let e=Array.from(j.querySelectorAll(`details`),e=>e.open);R={page:O.page,sections:e,retry:j.querySelector(`#retry-select`)?.value},Z(0,`pause`),X(j.querySelector(`[data-resume="practice"]`))}function i2(){if(!R||O.page!==0)return;let{page:e,sections:t,retry:n}=R;R=void 0,Z(e,`resume`),j.querySelectorAll(`details`).forEach((e,n)=>e.open=!!t[n]);let r=j.querySelector(`#retry-select`);r&&n&&(r.value=n,j.querySelector(`#retry-buttons`).innerHTML=iy(n)),e===5&&t4()}function Z(e,t){let n=t===`pause`||t===`resume`,r=O.page;clearTimeout(nf),id.cancel(),P.cancel(),Q(!n),ev(),u1();let i=e===5&&O.page!==5;O.page=e,!n&&z&&(e===0||e===9)&&B.reset(),!n&&z&&(e===0||e===9)&&r>=5&&(r_=null,lf(),Object.assign(W,U),Y=!1),e===5&&(O.draw||cm(),O.index=Math.min(O.index,tu().length-1),N=F.get(A())??cu()),e2(),e===4&&O.queue&&c0(),!n&&i&&!O.retry&&(om(O.course),d4()),!n&&e===5&&O.style===`timed`&&n4(),M.open&&M.close(),M.replaceChildren(),j.focus({preventScroll:!0}),window.scrollTo(0,0),!n&&e===0&&(r===2||r>=5)&&i_()}function a2(e){nv(),document.querySelector(`#response-panel`).innerHTML=cv(),t4(),e&&document.querySelector(e)?.focus({preventScroll:!0})}function o2(e){return!!(e.mode!==`type`&&e.typed?.trim()||e.mode!==`mic`&&e.clip)}function s2(e=!1){if(P.busy)return u2(e?()=>s2(!0):void 0);if(!e&&!l0())return;let t=A(),n=ed(t,e,N);if(n.needsCitationChoice)return $(`你想引用哪項資料？`,`<p>未能確定你引用哪一項。選擇後會按你的標記提交。亦可以返回修改。</p>
      <div class="actions"><button class="outline" data-cite="A">資料 A</button>
      <button class="outline" data-cite="B">資料 B</button>
      <button class="quiet" data-cite="none">暫未引用</button>
      <button class="back" data-action="close">繼續編輯</button></div>`);let r=ne(t),i=!nl(O.answers.get(t),n)&&(rl(F.get(r))||O.answers.has(r)&&O.answers.get(r).mode!==`skip`),a=!e&&o2(N);return a||i||e&&(rl(N)||O.answers.has(t)&&O.answers.get(t).mode!==`skip`)?(sf=()=>c2(t,n),$(`確認更改回答？`,`<p>${a?`提交「`+td[n.mode]+`」會清除另一種回答的文字或錄音。`:``}${i?`改動上一題的答案會清除相關追問的舊答案及草稿。`:``}${e?`略過會清除本題的草稿或錄音。`:``}</p>
      <div class="actions"><button class="quiet" data-action="close">繼續編輯</button>
      <button class="cta" data-action="confirm-exit">確認更改</button></div>`)):(Q(!0),e||O.style===`quiet`?c2(t,n):t2(`nod`,()=>c2(t,n)))}function c2(e,t){if(!O.retry&&e===`motive`&&(O.selfReview=[!1,!1]),F.delete(e),nl(O.answers.get(e),t)||(F.delete(ne(e)),O.answers.delete(ne(e))),O.answers.set(e,t),O.retry&&O.index===tu().length-1)return oy(!0);if(O.short&&O.index===tu().length-1)return Z(6);if(O.index===tu().length-1)return t2(`walk`,()=>Z(op),`exit`);O.index++,Z(5)}function l2(){if(!(O.index<=0)){if(P.busy)return u2(l2);F.set(A(),{...N,status:``}),O.index--,Z(5)}}function u2(e){let t=N;P.stop(()=>{O.page===5&&N===t&&!M.open&&!document.hidden&&e?.()})}var d2=`時間到，已暫停。不會自動交卷。你可以重試或確認回答。`,e4=`自選計時已結束，錄音仍在進行。`;function t4(){if(O.page!==5)return;let e=j.querySelector(`.timer`);if(!e)return;let t=tf.remaining,n=N?.mic===`recording`,r=N?.mic===`requesting`;if(e.disabled=r||N?.mic===`stopping`,r)e.textContent=`等候授權 · 不計時`;else if(t===void 0)e.textContent=`開始 ${ln(O)} 秒計時`;else if(!t)e.textContent=`時間到 · 重設`;else{let r=tf.running?n?`暫停計時並停錄`:`暫停計時`:`繼續計時`;e.textContent=`${nd(t)} 秒 · ${r}`}let i=j.querySelector(`#timer-mic-state`);if(i){let e=N?.mode===`mic`?n?`咪已開啟`:r?`等候咪高峰授權`:`咪已關閉`:``;i.textContent!==e&&(i.textContent=e),i.hidden=!e}let a=j.querySelector(`#speech-status`);a&&(r||!n&&a.textContent===e4||tf.running&&a.textContent===d2)&&(a.textContent=``)}function Q(e=!1){tf.pause(e)}function n4(){N?.mic!==`requesting`&&N?.mic!==`stopping`&&(tf.running?(P.busy&&P.stop(),Q()):tf.start(ln(O)))}function r4(e,t){let n=document.querySelector(`#speech-status`),r=`speechSynthesis`in window?window.speechSynthesis.getVoices():[],i=t===`en`?/^en\b/i:t===`cmn-Hant`?/^(?:cmn\b|zh(?:-Hans)?[-_](?:CN|TW|SG)\b)/i:/^(yue|zh[-_]HK)/i,a=r.find(e=>e.localService&&i.test(e.lang));if(!a)return!1;tv(),ev();let o=d0=new SpeechSynthesisUtterance(e);return o.voice=a,o.lang=a.lang,n.textContent=`正在朗讀…`,o.onend=()=>{d0=void 0,n.textContent=``},o.onerror=()=>{d0=void 0,n.textContent=`暫時無法播放，請看畫面文字。`},window.speechSynthesis.speak(o),!0}function i4(){r4(ou(A()),ru(A()))||(document.querySelector(`#speech-status`).textContent=`暫時搵唔到適合嘅本機語音，請睇上面嘅題目，或稍後再試。`)}function $(e,t,n=!1,r=`關閉`){ev(),tv(),O.page===5&&Q(),P.busy&&(P.stop(),t=`<p role="status" class="note">咪高峰已停止。返回後可回聽或重新錄音。</p>`+t),M.open||(H=document.activeElement);let i=H;M.classList.toggle(`admission-dialog`,n),M.innerHTML=`<div class="dialog-head"><h2 id="dialog-title">${e}</h2>${ea()}<button class="quiet small" data-action="close" autofocus>${T(r)}</button></div>${t}${n?ta(`dialog`):``}`;let a=M.querySelector(`[data-action="confirm-exit"],[data-action="confirm-clear-device"]`),o=a?.closest(`.actions`)?.querySelector(`[data-action="close"]`);o&&(a.classList.replace(`cta`,`outline`),o.className=`cta`,M.querySelector(`.dialog-head [autofocus]`).removeAttribute(`autofocus`),o.autofocus=!0),M.open?(o||M.querySelector(`[data-action="close"]`)).focus():M.showModal(),n&&aa(M),M.scrollTop=0,n?M.style.scrollPaddingTop=Math.ceil(M.querySelector(`.dialog-head`).getBoundingClientRect().height+8)+`px`:M.style.removeProperty(`scroll-padding-top`),H=i}M.addEventListener(`keydown`,e=>{if(e.key!==`Tab`||e.altKey||e.ctrlKey||e.metaKey||!M.querySelector(`.library-set`))return;let t=[...M.querySelectorAll(`button,a[href],select,summary,input,textarea,[tabindex]`)].filter(e=>e.tabIndex>=0&&!e.matches(`:disabled`)&&!e.closest(`details:not([open]) > :not(summary)`)&&e.getClientRects().length),n=t[0],r=t.at(-1);n&&e.target===(e.shiftKey?n:r)&&(e.preventDefault(),(e.shiftKey?r:n).focus())}),M.addEventListener(`close`,()=>{if(!M.open){if(df=null,sf=void 0,M.replaceChildren(),H?.isConnected&&!M.contains(H)&&[document.body,H].includes(document.activeElement)&&X(H),H?.dataset?.resume&&!H.isConnected&&document.activeElement===document.body&&X(j.querySelector(`[data-resume="${H.dataset.resume}"]`)??j.querySelector(`[data-task-menu]`)),H?.dataset?.planner&&!H.isConnected&&document.activeElement===document.body){let e=j.querySelector(`.planner-home [data-planner="${H.dataset.planner}"]`);e&&X(e)}H=void 0}});function a4(e){let r=t(e,B.grade);if(!r)return;if(r.tab===`catalogue`)return M.close(),B.task(r);if(r.tab!==`quick`)return B.task(r);let i=j.querySelector(`#catalog-results [data-quick]`),a=S.find(e=>e.code===`IT114105`&&!e.archived&&!e.intake);if(!i&&(W.search.trim()||J()||W.job.trim()||!a))return M.close(),B.task({tab:`catalogue`});n(i?Number(i.dataset.quick):a.index,!1,{dialog:M,openDialog:$,start:um,renderMaterial:av,renderActivity:ov,grade:B.grade,sample:i?`先用目前搜尋結果的第一個可練習課程。`:`先用以下課程試一次。這是示例，可自行更改。`,back:`<button type="button" class="back small" data-student-task="catalogue">自行揀課程</button>`})}function o4(e){let t=e.dataset.helpGuide;if(ev(),tv(),O.page===5&&(Q(),P.busy))return u2(()=>o4(e));let n=e.closest(`dialog`)??j;e.isConnected&&to(t,{grade:B.grade,trigger:e,root:n})}function s4(e){P.busy?e!==`mic`&&u2(()=>s4(e)):(N.mode=e,a2(`[data-mode="${e}"]`))}document.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(!t)return;let i=t.dataset;if(i.skipTransition!==void 0)return id.skip();if(!ad&&!(O.page===5&&e.detail>1&&[`submit`,`skip`,`confirm-exit`].includes(i.action))){if(i.pausePractice!==void 0)return r2();if(O.page===0){if(i.resume===`practice`)return i2();if(i.discardPractice!==void 0&&R)return th(()=>{dm(),Q(!0),B.refreshProgress(),X(j.querySelector(`[data-task-menu]`))});if(i.resume||i.finishShared!==void 0||i.toggleVisits!==void 0)return B.action(i)}if(i.helpGuide)return o4(t);if(i.taskMenu!==void 0&&O.page===0)return t.focus({preventScroll:!0}),$(`今日你想做咩？`,h(B.grade),!0);if(i.studentTask&&O.page===0)return a4(i.studentTask);if(i.readAnswer!==void 0&&O.page===6){let e=j.querySelector(`.reference-answer`);return e.open=!0,ue(e.querySelector(`summary`))}if(i.fullDrill!==void 0&&O.page===6)return lm(O.course);if(i.progressReport!==void 0&&O.page===6)return w(t,O,du(!1),B.progress);if(i.planner||i.bookmark!==void 0||i.planBack!==void 0||i.prevTool!==void 0||i.audience||i.entryAction||i.savedAlert!==void 0)return B.action(i);if(Object.keys(i).some(e=>e.startsWith(`career`)||e===`job`))return rp(t);if(i.interviewCalendar!==void 0)$(`面試日程及限期`,on(S),!0),M.querySelector(`[data-calendar-school]`)?.addEventListener(`change`,({target:e})=>{let t=0;for(let n of M.querySelectorAll(`[data-school]`))n.hidden=!!(e.value&&e.value!==n.dataset.school),n.hidden||t++;M.querySelector(`[data-calendar-count]`).textContent=`共 `+t+` 項日程`});else{if(i.reminder!==void 0)return ut(S[Number(i.reminder)],Number(i.event));if(i.changeInfo!==void 0)return r1(Number(i.changeInfo));if(i.browseAll!==void 0)return W.browse=!0,c_(),X(j.querySelector(`#catalog-count`));if(i.practiseThis!==void 0){let e=Number(i.practiseThis),t=or({course:e,topic:i.topic,round:Number(i.round),set:i.set,lang:b(C[e]),seconds:0});return t?um(t):void 0}if(i.quick!==void 0||i.teacher!==void 0)return n(Number(i.quick??i.teacher),i.teacher!==void 0,{dialog:M,openDialog:$,start:um,renderMaterial:av,renderActivity:ov,grade:B.grade,back:B.back()});if(i.action===`join-lesson`&&I&&O.page===9)return um(I);if(i.role!==void 0&&O.short&&O.page===6)L.role=Number(i.role),j.querySelector(`.observation`).outerHTML=r(L),j.querySelector(`.observation [aria-pressed="true"]`).focus();else{if(i.action===`print-feedback`&&O.short&&O.page===6)return l(O,L.role,L.values[L.role]);if(i.cite&&O.page===5&&A()===`evidence`)return N.materialCitation=i.cite,M.close(),a2(),s2();if(i.catalogQuery!==void 0)return o_(i.catalogQuery);if(i.retryTopic&&O.page===6)return function(e,t){c(O,e,t,V.get(s(e)))&&(F.clear(),Z(5))}(i.retryTopic,i.changeContext===`true`);if(i.action===`cancel-retry`&&O.retry)return ay();if(i.startCourse!==void 0)return lm(Number(i.startCourse));if(i.catalogPage!==void 0){W.page=Number(i.catalogPage),c_();let e=document.querySelector(`#catalog-count`);e&&(e.focus({preventScroll:!0}),e.scrollIntoView({block:`start`}))}else{if(i.admissions!==void 0)return o1(Number(i.admissions));if(i.library!==void 0)return i1(Number(i.library));if(i.step!==void 0)return i.step===`0`&&R&&O.page===0?X(j.querySelector(`[data-resume="practice"]`)):(Number(i.step)<5||i.step===`9`)&&O.page>=5?th(()=>{dm(),Z(Number(i.step))}):i.step===`0`?(dm(),Z(0)):O.page===2&&i.step===`4`?O.queue?Z(4):(O.venue=``,t2(`walk`,()=>Z(4),`reception`)):Z(Number(i.step));if(i.venue)O.venue=i.venue,e2(),j.querySelector(`[data-action="show-documents"], [data-venue][aria-pressed="true"]`)?.focus();else{if(i.mode)return s4(i.mode);if(i.readCandidate!==void 0&&O.page===5){let e=ru(A()),t=au(A()).activity?.turns?.[Number(i.readCandidate)];!P.busy&&t&&!r4(t[+(e===`en`)],e)&&(document.querySelector(`#speech-status`).textContent=`呢部裝置暫時無法朗讀，請睇上面考生嘅發言。`)}else if(i.materialCitation&&O.page===5&&A()===`evidence`){N.materialCitation=N.materialCitation===i.materialCitation?``:i.materialCitation;for(let e of j.querySelectorAll(`[data-material-citation]`))e.setAttribute(`aria-pressed`,e.dataset.materialCitation===N.materialCitation)}else if(i.answer!==void 0){N.choice=Number(i.answer);let e=t.closest(`#response-panel`);for(let n of e.querySelectorAll(`[data-answer]`))n.setAttribute(`aria-pressed`,String(n===t));e.querySelector(`.choice-status`).textContent=sv(),e.querySelector(`[data-action="submit"]`).disabled=!l0()}else switch(i.action){case`flow`:return O.short&&!R||O.page===9?$(`同題與短練流程`,`<ol><li>先閱讀題目或材料。</li><li>回答主題和追問。</li><li>回顧首答，按「重答主題」再練一次。</li><li>填寫觀察表後清除本局，再交給下一位同學。</li></ol>`):$(`流程總覽`,`<ol class="steps">${sl.map(([e,t,n],r)=>`<li class="dialog-step" ${O.page===e?`aria-current="step"`:``}><strong>${nd(r+1)} · ${t}</strong><span>${n}</span></li>`).join(``)}</ol>`);case`clear-device`:return $(`清除本機練習及升學紀錄？`,`<p>清除後不能還原。</p><ul class="list"><li>最近課程和抽題紀錄</li><li>升學清單、申請進度和已存生涯檔案</li><li>本分頁的成績配對、訓練紀錄和暫停中的練習（包括答案及錄音）</li></ul><p>只影響這個瀏覽器內的「面試見」資料。</p>
        <div class="actions"><button data-action="close" class="quiet">保留紀錄</button>
        <button class="cta" data-action="confirm-clear-device">清除這些紀錄</button></div>`);case`confirm-clear-device`:M.close(),t0();return;case`clear-recent-courses`:case`remove-recent-course`:{let e=i.recentCourseId,t=am(),n=e?t.filter(t=>t!==e):[];if(!sm(n)){l1(e?`暫時移除唔到呢個課程紀錄，請再試一次。`:`暫時清除唔到課程紀錄，請再試一次。`);return}if(u1(),n.length<t.length){let r=e?new Set([e]):null;e?dp.delete(el+e):dp.clear();try{tl(localStorage,r)}catch{c1(),l1(`最近清單已更新，但未能清除所有抽題紀錄。`);return}let i=performance.now()+cp;rm={previous:t,remaining:n,cleared:!e,expiresAt:i},im=setTimeout(d1,cp)}c1(),l1(e?`已移除呢個課程紀錄。`:`已清除最近練過嘅課程。`).focus();return}case`undo-recent-change`:{if(!rm)return;let{previous:e,remaining:t,cleared:n,expiresAt:r}=rm;if(performance.now()>=r)return d1();let i=am();if(i.length!==t.length||i.some((e,n)=>e!==t[n])){u1(),c1(),l1(`課程紀錄已喺另一個分頁更新。`).focus();return}if(!sm(e)){l1(`暫時未能恢復課程紀錄，請再試。`);return}u1(),c1(),l1(n?`已按原本次序還原所有課程。`:`已將課程放返原本位置。`).focus({preventScroll:!0});return}case`toggle-filters`:Y=!Y,ag();return;case`edit-catalogue`:return ue(j.querySelector(`#catalog-search`));case`shorter-catalogue`:case`relax-catalogue`:{let e={...W},t;if(i.shorter)W.search=i.shorter,t=`已改用「`+i.shorter+`」`;else{if(!rg)return;let{keys:e,label:n}=rg;for(let t of e)W[t]=U[t];e.includes(`year`)&&(W.autoYear=!1),t=`已放寬`+n}W.page=1,W.browse=!0;let n=j.querySelector(`[data-course-directory]`);n.innerHTML=lg({message:t,search:!!i.shorter}),n.querySelector(`[data-action="undo-catalogue"]`).onclick=()=>{Object.assign(W,e),n.innerHTML=lg(),X(n.querySelector(`#catalog-count`))},X(n.querySelector(`#catalog-count`));return}case`reset-catalogue`:return s_();case`switch-course`:W.autoYear&&dg(``),W.search=``,W.byJob=!1,W.job=``,W.browse=!1,W.page=1,Z(ap),j.querySelector(`#catalog-heading`)?.focus({preventScroll:!0});return;case`catalog-scope`:return $(`名錄覆蓋及來源`,`<p class="hint">預設顯示 ${S.filter(e=>dt(e,``)).length} 個課程及專修選項，另有 ${S.filter(e=>e.intake).length} 個停收、更名或合併條目供查閱，不同途徑及學年可有不同資助。名錄以中六可報讀嘅學士、副學士同高級文憑為範圍，直接招生課程按可核對嘅官方來源納入。</p>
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
          ${nn.map(e=>`<li><strong>${T(e.title)}</strong><p>${T(e.detail)}</p>
          <a href="${T(e.url)}" target="_blank" rel="noopener noreferrer">開啟官方名錄 ↗</a></li>`).join(``)}
        </ul>
        <p class="hint">課程安排及試題來源以院校公佈為準。遊戲內題目標示為模擬練習；已核實嘅官方公開甄選資料列喺相關課程頁。</p>`,!0);case`sources`:return $(`題庫參考`,`<p>各課程嘅官方資料同公開甄選題目會列明出處。雙語模擬題庫按課程資料編寫，供個人練習。</p>
        <ul class="list">
          <li><a href="https://www.polyu.edu.hk/study/ug/admissions/jupas/jupas-interview-arrangement" target="_blank" rel="noopener noreferrer">香港理工大學 · 聯招面試安排</a></li>
          <li><a href="https://www.jupas.edu.hk/en/application-procedures/other-information/interviews-or-assessments" target="_blank" rel="noopener noreferrer">大學聯招辦法 · 面試及評核</a></li>
          <li><a href="https://www.vtc.edu.hk/admission/en/faq/" target="_blank" rel="noopener noreferrer">職業訓練局 · 中六或以上入學常見問題</a></li>
        </ul>`);case`notice`:return $(`面試通知`,n0());case`reference`:return $(`面試資料卡`,`<h3>${T(ll().title)}</h3><p>${T(cl().info)}</p>
        <button class="outline small prep-note" data-action="notice">查看面試通知</button>`);case`close`:return M.close();case`confirm-exit`:{let e=sf;return sf=void 0,M.close(),e?e():void 0}case`show-documents`:{let e=cl().slot;return O.page!==4||O.queue||O.venue!==r0(e)?void 0:t2(`walk`,()=>{O.queue=i0(e.block),Z(4)},`waiting`)}case`enter`:return O.page!==4||!O.queue||a0(O.queue).remaining?void 0:(O.index=0,t2(`door`,()=>Z(5)));case`group-toggle`:{if(O.short||O.retry||O.page!==5||A()!==`collaboration`||au(`collaboration`).activity&&!O.groupTask)return;let e=()=>{O.groupTask=O.groupTask?null:un(S[O.course].area,ru(`collaboration`),O.round),O.answers.delete(`collaboration`),F.delete(`collaboration`),Z(5)};return!rl(N)&&!P.busy&&!O.answers.has(`collaboration`)?e():(sf=e,$(`更換協作題？`,`<p>更換後會清除這題的回答及錄音，其他題目會保留。</p>
        <div class="actions"><button class="quiet" data-action="close">保留原題</button>
        <button class="cta" data-action="confirm-exit">更換題目</button></div>`))}case`previous`:return l2();case`speak`:return P.busy?void 0:i4();case`clarify`:{if(O.page!==5)return;Q();let e=A(),t=ru(e);return $(`解釋題目`,`
        <p class="eyebrow">${uv(e)}</p>
        <p class="note prep-note" lang="${t}">${T(ee(e,au(e),t))}</p>
        <p class="hint prep-note">原題</p>
        <p lang="${t}">${T(ou(e))}</p>`,!1,`繼續答原題`)}case`think`:{let e=P.busy;e&&P.stop(),Q();let t=A(),n={en:`「May I have a moment to think?」 “Of course. Take your time.”`,"cmn-Hant":`「可以讓我想一想嗎？」老師回答：「可以，準備好再開始。」`,"zh-HK":`「可唔可以俾我幾秒諗一諗？」老師答「可以，諗好先開始。」`};document.querySelector(`#speech-status`).textContent=(e?`咪高峰已停止。如有錄音，可回聽或重新錄音。`:``)+n[ru(t)];return}case`timer`:return n4();case`record`:return ev(),tv(),P.start(N);case`cancel-record-request`:case`stop-record`:return P.stop();case`skip`:return s2(!0);case`submit`:return s2()}}}}}}}),document.addEventListener(`change`,e=>{let{field:t,catalogFilter:n}=e.target.dataset;if(e.target.id===`interviewer-style`&&O.page===2){let t=e.target.value;(t===`auto`||Object.hasOwn(tr,t))&&(O.styleChoice=t,O.style=t===`auto`?nr(S[O.course]).style:t,document.getElementById(`style-description`).textContent=cn(t,S[O.course]))}else if(e.target.id===`retry-select`)document.getElementById(`retry-buttons`).innerHTML=iy(e.target.value);else if(e.target.id===`shared-device`){if(R&&!confirm(`轉換模式會清除本分頁的練習、錄音和未另存的規劃。確定轉換？`)){e.target.checked=z;return}dm(),Q(!0),r_=null,z=cd||e.target.checked,B.reset(),j.querySelector(`.privacy-controls [data-finish-shared]`).hidden=!z,lf(),Object.assign(W,U),Y=!1,j.querySelector(`[data-course-directory]`).innerHTML=lg(),u1(),dp.clear(),tm=[],c1(),l1(``),document.querySelector(`#privacy-hint`).textContent=e0()}else n&&s_(n,e.target.value),t===`library-course`&&i1(Number(e.target.value)),t===`admission-course`&&o1(Number(e.target.value))}),window.addEventListener(`storage`,e=>{if(!z&&((e.key===null||e.key===`interview.recentCourses.v1`&&e.newValue===null)&&dp.clear(),e.key?.startsWith(`interview.lastDraw.v1:`)&&dp.delete(e.key),e.key===`interview.recentCourses.v1`||e.key===null)&&(e.newValue===null&&(tm=[]),c1(),rm)){u1();let e=j.querySelector(`#recent-undo`),t=e&&document.activeElement===e,n=l1(`課程紀錄已喺另一個分頁更新。`);t&&n.focus({preventScroll:!0})}}),document.addEventListener(`input`,e=>{let t=e.target,n=t.dataset.field;if(O.page===6&&O.short&&t.dataset.observe!==void 0)L.values[L.role][Number(t.dataset.observe)]=t.value;else{if(O.page===6&&t.hasAttribute(`data-competency-check`))return ds(t,du(!1),ld);if(O.page===6&&t.dataset.compareKey){let e=V.get(t.dataset.compareKey);t.type===`checkbox`?e.checks[Number(t.dataset.comparePoint)]=t.checked:e.note=t.value}else if(t.id===`occupation`)W.job=t.value,W.page=1,c_();else{if(t.hasAttribute(`data-catalog-search`)&&(W.search=t.value,W.page=1,c_(),innerWidth<=550&&!Y&&!e.isComposing)){let e=j.querySelector(`#catalog-results .course-tile`);if(e){let n=e.getBoundingClientRect().bottom+8-innerHeight,r=t.getBoundingClientRect().top-72;n>0&&r>0&&window.scrollBy({top:Math.ceil(Math.min(n,r)),behavior:`instant`})}}t.dataset.self!==void 0&&(O.selfReview[Number(t.dataset.self)]=t.checked,function(){let e=document.querySelector(`#motivation-feedback`);e&&(e.textContent=dn(O.selfReview,O.answers.get(`motive`)))}()),n===`typed`&&(N[n]=t.value,N.materialCitation===`none`&&(N.materialCitation=``),document.querySelector(`[data-action="submit"]`).disabled=!l0())}}});var c4;function l4(){cancelAnimationFrame(c4),c4=requestAnimationFrame(()=>{let e=document.activeElement,t=window.visualViewport;if(!e?.matches(`#typed,textarea[data-compare-key]`)||innerWidth>=900||M.open||t?.scale>1)return;let n=(t?.offsetTop??0)+8,r=n+(t?.height??innerHeight)-16,i=e.getBoundingClientRect(),a=(e.id===`typed`?j.querySelector(`[data-action="submit"]`):e.closest(`.comparison`)?.querySelector(`.retry-buttons`))?.getBoundingClientRect(),o=a&&a.bottom-i.top<=r-n?a.bottom:i.bottom,s=i.top<n?i.top-n:Math.min(i.top-n,Math.max(0,o-r));Math.abs(s)>1&&window.scrollBy({top:s,behavior:`instant`})})}document.addEventListener(`focusin`,e=>{e.target.matches(`#typed,textarea[data-compare-key]`)&&l4()}),window.visualViewport?.addEventListener(`resize`,l4);function u4(){O.page===5&&Q(),P.busy&&P.stop(),tv(),ev()}window.addEventListener(`pagehide`,u4),document.addEventListener(`visibilitychange`,()=>{document.hidden&&u4()});function d4(){if(!history.state?.practice)try{history.pushState({practice:!0},``)}catch{}}window.addEventListener(`popstate`,()=>{if(!R&&![5,6,7,8].includes(O.page))return;ad&&id.skip();let e=document.querySelector(`dialog[data-student-guide][open]`);e?(d4(),e.close()):M.open?(d4(),M.close()):(eh()&&d4(),th(()=>{dm(),Z(I?9:0)}))}),window.addEventListener(`beforeunload`,e=>{eh()&&(e.preventDefault(),e.returnValue=!0)}),Z(od.has(`lesson`)?9:0),sd&&!od.has(`lesson`)&&B.action({planner:`junior`});