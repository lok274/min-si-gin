import{i as e,n as t}from"./junior-subjects-QlWMSb9q.js";import{f as n,v as r}from"./junior-plan-C8Fxg6NH.js";import{n as i}from"./interview-view-Br8x1CGL.js";import{r as a}from"./course-library-DyD17Hxt.js";import{t as o}from"./junior-reference-fK75dRNb.js";import{c as s,i as c,s as l}from"./study-entry-DGiIov0j.js";var u={1:[[`海報設計師`,`創意達人`,`art`,`聽日就開檔！幫我哋設計一張一眼就認得嘅海報。`],[`校園探險家`,`校園探險家`,`tree`,`海報印好喇！揀個地方開檔，再諗點樣招呼同學。`],[`機械人助手`,`指令達人`,`bot`,`小機械人要送海報。排好方向，帶佢由校門行到你嘅攤位。`]],2:[[`小店長`,`小店長`,`shop`,`班會用咗 $120 印 30 張書籤。試吓改售價，睇吓賣幾多張先回本。`],[`入場管理員`,`管理高手`,`ticket`,`有 8 位持票、4 位要即場取票。你有 3 位幫手，點安排條隊？`],[`突發事件`,`應變高手`,`idea`,`拍檔收到兩個消息。揀一邊幫手，另一邊交畀佢處理。`]],3:[[`我的活動地圖`,`探索達人`,`map`,`嘉年華咁多嘢玩！揀兩至三個你最想去嘅攤位。`],[`時間安排挑戰`,`解難高手`,`clock`,`大家都想去朝早十點嗰場！每個時段只去到一個攤位，試吓改時間。`],[`後備方案`,`策劃達人`,`change`,`有一場已經滿額。你可以改去加開場，或者換個新活動。`]]},d={rocket:`火箭`,flower:`小花`,ice:`雪糕`},f=[`一齊嚟玩`,`校園尋寶`,`開心市集`],p={gate:{name:`校門旁`,target:12,need:`rail`,hint:`校門旁人多，留條通道畀人出入啦。`,effect:`排隊帶分開人流，校門口就暢通喇。`},trees:{name:`大樹下`,target:2,need:`sign`,hint:`樹蔭好涼爽，但離校門有啲遠，點畀同學搵到你？`,effect:`路牌指住大樹，同學可以順住箭嘴行。`},court:{name:`操場邊`,target:4,need:`shade`,hint:`操場夠闊，但中午好曬，點幫排隊嘅同學遮太陽？`,effect:`太陽傘擋住陽光，等候區有樹蔭以外嘅選擇。`}},m={sign:`放路牌`,shade:`加太陽傘`,rail:`排隊帶`},h={up:[0,-1,`上`,`↑`],left:[-1,0,`左`,`←`],right:[1,0,`右`,`→`],down:[0,1,`下`,`↓`]},g={cols:5,rows:3,start:10,blocked:[1,6,8]},ee=[4,5,6,7,8],te=[18,24,30],_={art:[`版畫工房`,`art`],ict:[`機械人迷宮`,`bot`],bio:[`生態觀察`,`tree`],bafs:[`義賣小店`,`shop`],music:[`樂隊體驗`,`music`],pe:[`投籃挑戰`,`ball`]},v={1:`10:00`,2:`11:00`,3:`12:00`,4:`14:00`};function ne(e,t=0){if(![1,2,3].includes(e))throw Error(`Unknown route`);return{grade:e,phase:`play`,earned:t,log:[],favorite:null,...e===1?{motif:``,headline:null,center:!0,place:``,extra:``,path:[g.start],moves:[]}:e===2?{price:null,sales:null,queue:``,helpers:1,branch:``,newPrice:null,newHelpers:1,newQueue:``}:{ids:[],blocks:{},first:null}}}function y(e,t,n=g){let[r,i]=h[t],a=e%n.cols+r,o=Math.floor(e/n.cols)+i,s=o*n.cols+a;return a<0||a>=n.cols||o<0||o>=n.rows||n.blocked.includes(s)?null:s}function re(e,t,n=g){let r=new Set([e]),i=[[e,null]];for(let[e,a]of i){if(Array.isArray(t)?t.includes(e):e===t)return a;for(let t of Object.keys(h)){let o=y(e,t,n);o!==null&&!r.has(o)&&(i.push([o,a??t]),r.add(o))}}return null}function ie(e,t){if(t===`undo`)return e.moves.length&&(e.moves.pop(),e.path.pop()),``;if(t===`reset`)return e.path=[g.start],e.moves=[],``;let n=e.path.at(-1);if(n===p[e.place].target)return`路線排好喇，可以出發！`;if(t===`hint`&&(t=re(n,p[e.place].target)),!Object.hasOwn(h,t))return``;let r=y(n,t);return r===null?`呢邊行唔到，試另一個方向。無扣步數。`:e.moves.length>=12?`指令卡放滿喇。可退一步，或者清空再試。`:(e.moves.push(t),e.path.push(r),``)}function ae(e,t,n=120){return{needed:Math.ceil(n/e),income:t*e,balance:t*e-n}}function b(e,t,n=!1){let r=n?16:12,i=n?4:3;if(e===`single`)return{people:r,staff:i,left:r-i*3};let a=Math.max(0,8-t*4),o=Math.max(0,r-8-(i-t)*4);return{people:r,staff:i,tickets:a,walkIn:o,left:a+o}}function oe(e,t){Object.hasOwn(_,t)&&(e.ids.includes(t)?e.ids.splice(e.ids.indexOf(t),1):e.ids.length<3&&e.ids.push(t))}function se(e,t,n){e.ids.includes(t)&&!e.ids.includes(n)&&Object.hasOwn(_,n)&&(e.ids[e.ids.indexOf(t)]=n,e.blocks[n]=e.blocks[t]===`4`?`1`:e.blocks[t],delete e.blocks[t])}function ce(e,t){let n=[`1`,`2`,`3`];return t===e.first?.ids[0]?n.filter(n=>n!==e.first.blocks[t]).concat(`4`):n}var le=e=>e.first&&e.first.ids[0],x=e=>e.ids.slice().sort((t,n)=>Number(e.blocks[t])-Number(e.blocks[n])).map(t=>v[e.blocks[t]]+` `+_[t][0]).join(`、`);function ue(e){if(e.phase!==`play`||e.log.length>2)return!1;let t=e.log.length;return e.grade===1?t===0?!!(d[e.motif]&&f[e.headline]):t===1?!!(e.place&&e.extra===p[e.place].need):e.path.at(-1)===p[e.place].target:e.grade===2?t===0?ee.includes(e.price)&&te.includes(e.sales):t===1?[`single`,`split`].includes(e.queue):e.branch===`cost`?ee.includes(e.newPrice)&&ae(e.newPrice,24,150).balance>=0:e.branch===`rush`&&e.newQueue===`split`&&!b(e.newQueue,e.newHelpers,!0).left:t?function(e){let t=Object.fromEntries(Object.keys(_).map(t=>[t,ce(e,t)]));return r({ids:e.ids,blocks:e.blocks,ext:``},{slots:t,min:2,max:3})}(e).status===`fit`:e.ids.length>=2&&e.ids.length<=3}function S(e,t){if(e.grade===1)return t?t===1?{text:`你揀咗${p[e.place].name}。${p[e.place].effect}`,ids:[`geog`,e.place===`court`?`phy`:`design`]}:{text:`你用 ${e.moves.length} 步送到海報。將一條路拆成指令，就係寫程式嘅第一步。`,ids:[`ict`]}:{text:`你用${d[e.motif]}配上「${f[e.headline]}」，${e.positions?`自己排好圖案同標題嘅位置`:e.center?`大圖放中間，先吸引視線`:`大標題放上面，先帶出訊息`}。`,ids:[`art`,`design`]};if(e.grade===2){if(!t){let{needed:t,balance:n}=ae(e.price,e.sales);return{text:`每張 $${e.price}，賣 ${t} 張回本。試賣 ${e.sales} 張，${n<0?`尚欠 $`+-n:n?`盈餘 $`+n:`啱啱回本`}。`,ids:[`bafs`,`econ`]}}let n=b(e.queue,e.helpers);return t===1?{text:`你揀${e.queue===`single`?`排一隊`:`分兩隊`}，一輪有 ${n.people-n.left} 位入場，${n.left?`仲有 `+n.left+` 位等緊`:`冇人要等下一輪`}。`,ids:[`ict`,`tourism`]}:e.branch===`cost`?{text:`成本升到 $150，你將售價定為 $${e.newPrice}。賣 24 張可以收回成本，仲有 $${e.newPrice*24-150} 盈餘。`,ids:[`bafs`,`econ`]}:{text:`你將 4 位幫手平均分配，16 位同學都可以喺同一輪入場。`,ids:[`ict`,`tourism`]}}return t?t===1?{text:`首選排好喇！`+x(e)+`。每個時段去一個攤位。`,ids:e.ids.slice()}:{text:`後備排好喇！`+x(e)+`。`,ids:e.ids.slice()}:{text:`你想試 `+e.ids.map(e=>_[e][0]).join(`、`)+`。睇吓時間夾唔夾！`,ids:e.ids.slice()}}function de(e){if(!ue(e))return!1;let t=e.log.length;return e.log.push(S(e,t)),e.grade===3&&t===0&&(e.blocks=Object.fromEntries(e.ids.map(e=>[e,`1`]))),e.grade===3&&t===1&&(e.first={ids:e.ids.slice(),blocks:{...e.blocks}}),e.earned=Math.max(e.earned,e.log.length),e.phase=`stamp`,!0}function et(e){return e.grade===1?[`設計海報`,`揀地點`,`寫指令`,`我仲未知道`]:e.grade===2?[`小店長`,`入場管理員`,`兩樣都想試`,`我仲未知道`]:[...new Set([...e.first.ids,...e.ids])].map(e=>_[e][0]).concat(`我仲未知道`)}function tt(e,t){if(e.phase!==`reflect`)return;let n=et(e)[t];n&&(e.favorite=n,e.phase=`done`)}var C={left:78,right:402,top:28,bottom:239};function w(e){return e.positions?e.positions:e.center?{art:{x:240,y:108,w:128,h:128},text:{x:240,y:202,w:142,h:48}}:{art:{x:240,y:168,w:96,h:96},text:{x:240,y:74,w:184,h:62}}}var T=e=>e===`art`?`圖案`:`標題`,E=(e,t)=>t===`art`?!!e.motif:t===`text`&&e.headline!==null;function nt(e,t,n,r){if(!E(e,t)||![n,r].every(Number.isFinite))return!1;let i=w(e),a=i[t],o=i[t===`art`?`text`:`art`],s=C.left+a.w/2,c=C.right-a.w/2,l=C.top+a.h/2,u=C.bottom-a.h/2,d=(a.w+o.w)/2+4,f=(a.h+o.h)/2+4;n=Math.max(s,Math.min(c,Math.round(n))),r=Math.max(l,Math.min(u,Math.round(r)));let p=[[n,r],[o.x-d,r],[o.x+d,r],[n,o.y-f],[n,o.y+f]],m=([e,t])=>(e-n)**2+(t-r)**2,h=p.filter(([e,t])=>e>=s&&e<=c&&t>=l&&t<=u&&(Math.abs(e-o.x)>=d||Math.abs(t-o.y)>=f)).sort((e,t)=>m(e)-m(t))[0];return!h||a.x===h[0]&&a.y===h[1]?!1:(e.positions={...i,[t]:{...a,x:h[0],y:h[1]}},!0)}function rt(e,t){if(!Object.hasOwn(h,t)||!E(e,e.editing))return``;let{x:n,y:r}=w(e)[e.editing],[i,a,o]=h[t];return nt(e,e.editing,n+i*16,r+a*16)?T(e.editing)+`向`+o+`移咗。`+it(e,e.editing):`呢邊冇位喇。可以先移開另一件，或者試另一個方向。`}function it(e,t){let{x:n,y:r}=w(e)[t],i=(e,t,n)=>Math.round(100*(e-t)/(n-t))+`%`;return`中心由左起 ${i(n,C.left,C.right)}，由上起 ${i(r,C.top,C.bottom)}。`}var D=e=>`translate(${e.x} ${e.y})`;function O(e,t,n){let r=w(e)[t];return`<g transform="${D(r)}" ${E(e,t)?`data-cf-drag="${t}"`:``}>
    <rect x="${-r.w/2}" y="${-r.h/2}" width="${r.w}" height="${r.h}" rx="10" fill="transparent"
      stroke="${e.editing===t?`#17695b`:`none`}" stroke-dasharray="7 6" stroke-width="3"/>
    ${n}</g>`}function k(e,t,n){let r;function i(e,t){let n=e.getScreenCTM();if(n)return new DOMPoint(t.clientX,t.clientY).matrixTransform(n.inverse())}e.addEventListener(`pointerdown`,e=>{let n=t(),a=e.target.closest(`[data-cf-drag]`);if(!n||!a||r||e.button!==0||!e.isPrimary)return;let o=a.dataset.cfDrag,s=a.ownerSVGElement,c=i(s,e);if(!c)return;let{x:l,y:u}=w(n)[o];a.setPointerCapture(e.pointerId),r={g:n,target:a,svg:s,id:o,pointer:e.pointerId,before:n.positions,dx:l-c.x,dy:u-c.y}});function a(e){if(!r||e.pointerId!==r.pointer)return;let{g:t,target:n,svg:a,id:o,dx:s,dy:c}=r,l=i(a,e);l&&nt(t,o,l.x+s,l.y+c)&&n.setAttribute(`transform`,D(w(t)[o]))}e.addEventListener(`pointermove`,a);function o(e){if(!r||e.pointerId!==r.pointer)return;let{g:i,target:o,id:s,before:c}=r;e.type===`pointerup`?a(e):(c?i.positions=c:delete i.positions,o.setAttribute(`transform`,D(w(i)[s]))),r=null,t()===i&&o.isConnected&&i.positions!==c&&n(T(s)+`放好喇！`+it(i,s))}for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,o)}var at=new URL(new URL(`fair-campus-BX2XTKYv.svg`,import.meta.url).href,``+import.meta.url).href,A=`#173f46`,j=`#ffbe38`,M=`#f57a55`,ot=`#43b79e`,st=`#499ec3`,N=`#fffbea`,ct={poster:`<rect x="9" y="8" width="46" height="48" rx="6" fill="#fff6ce"/><path d="M18 19h28M32 19v21m-7 0h14" stroke="#127766" stroke-width="5"/>
    <path d="M17 49h30" stroke="${M}" stroke-width="4"/>`,arrow:`<path d="M27 16h9v42h-9Z" fill="#cd894b"/><path d="M5 12h37V6l18 18-18 18v-7H5Z" fill="#ffd155"/><path d="M15 23h27m-6-6 6 6-6 6" stroke-width="4"/>`,stop:`<path fill="${M}" d="M20 6h24l14 14v24L44 58H20L6 44V20Z"/><path d="M19 32h26" stroke="#fff8dc" stroke-width="8"/>`,pond:`<ellipse cx="31" cy="40" rx="28" ry="15" fill="#7ad5ed"/><path d="M15 36q5-4 10 0m9 10q5-4 10 0" stroke="#fff8e3"/>
    <path d="M20 24Q8 16 12 11q5-4 16 9 10-16 17-10 4 6-10 14l-7-2Z" fill="#fbe585"/><path d="m33 14-9 16" stroke-width="4"/>`,cash:`<rect x="4" y="11" width="47" height="31" rx="4" fill="#6fc9a1"/><path d="M10 21v11m34-11v11"/><circle cx="27" cy="26" r="9" fill="#fff8cf"/>
    <circle cx="43" cy="42" r="15" fill="#ffbe38"/><circle cx="43" cy="42" r="8" stroke="#fff5c9"/>`,mic:`<g transform="rotate(34 32 31)"><rect x="26" y="23" width="12" height="35" rx="5" fill="${st}"/><circle cx="32" cy="20" r="15" fill="#dbefea"/>
    <path d="M18 21h28M23 13h18M23 28h18M32 39v4"/></g>`,drum:`<path d="M8 24v24q24 16 48 0V24" fill="${M}"/><path d="M11 30l10 21 11-18 11 18 10-21" stroke="#fff4c2"/>
    <ellipse cx="32" cy="25" rx="24" ry="8" fill="#fffdec"/><path d="M5 7l20 17m34-17L39 24" stroke-width="4"/>`,guitar:`<path d="M24 24q-8-1-10 8Q1 36 6 49q7 15 21 6 4-3 4-8 12-3 8-13Z" fill="#f9ab3b"/>
    <path d="M23 38 49 8l7 6-26 30Z" fill="#a36542"/><path d="m45 12 8-7 6 6-7 8Z" fill="${M}"/>
    <circle cx="22" cy="41" r="6" fill="${A}"/><path d="m14 45 5 5"/>`,hoop:`<rect x="5" y="5" width="54" height="33" rx="6" fill="#e1f5ee"/><path d="M21 29V16h22v13"/>
    <path d="m15 32 8 24h18l8-24-24 22m-8-22 22 22" fill="#fff9e3"/><path d="M11 31h42" stroke="#d45436" stroke-width="6"/>`,art:`<path fill="#ffd48b" d="M32 5C13 5 4 18 5 35q2 22 25 24c15 1 2-12 11-16 5-2 17 3 18-10C60 17 46 5 32 5Z"/>
    <circle cx="17" cy="26" r="5" fill="${M}"/><circle cx="30" cy="17" r="5" fill="${ot}"/><circle cx="18" cy="42" r="5" fill="${st}"/>
    <path d="M39 39 53 8q5-8 7 0L47 43Z" fill="#ed7748"/><path d="M27 54q8-2 8-11 2-11 12-4 8 13-20 15Z" fill="${ot}"/>`,tree:`<path d="M29 56h7V36h-7Z" fill="#b88141"/><path d="M16 22Q11 7 32 5q16 0 16 17 17 9 7 21-6 9-23 1-26 9-26-11 0-7 10-11Z" fill="#73c469"/><path stroke="#f5fbcb" d="M18 19q1-6 8-7"/><path d="M32 52V21m0 14 10-9m-10 14-10-9M7 57h50"/>`,bot:`<path d="M32 7v12"/><circle cx="32" cy="8" r="4" fill="${M}"/><rect x="3" y="27" width="58" height="14" rx="4" fill="${j}"/>
    <rect x="9" y="16" width="46" height="37" rx="12" fill="#f6fcf4"/><rect x="14" y="23" width="36" height="21" rx="8" fill="#134753"/>
    <path d="M23 30v4m18-4v4m-13 3q4 5 8 0" stroke="#97f0cf"/><path d="M20 53v4m24-4v4" stroke-width="6"/>`,shop:`<path d="M10 22v35h44V22Z" fill="#ffe19b"/><path d="M17 57V35h13v22M36 35h11v10H36Z" fill="#76d0cf"/>
    <path d="M4 21l7-13h42l7 13v4q-7 10-14 0-7 10-14 0-7 10-14 0-7 10-14 0Z" fill="${M}"/>
    <path d="M22 8l-4 13v4q7 10 14 0V8M42 8l4 13v4q7 10 14 0v-4L53 8Z" fill="#fff2cd"/>`,ticket:`<g transform="rotate(-22 32 32)"><path d="M4 14H60V26a6 6 0 0 0 0 12V50H4V38a6 6 0 0 0 0-12Z" fill="#ffd064"/>
    <path d="M44 16v32" stroke-dasharray="4 5"/><path d="M26 20l4 8 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1Z" fill="${M}"/></g>`,idea:`<path d="M25 48c0-12-9-11-9-23a16 16 0 1 1 32 0c0 10-9 14-9 23Z" fill="#ffcf45"/>
    <path d="M25 48h14v7H25Zm4 11h6" fill="${ot}"/><path d="M32 47V33l-6-7m6 7 6-7"/><path d="M6 25h4m44 0h4M10 9l4 4M50 13l4-4" stroke="#e56936" stroke-width="4"/>`,map:`<path d="m5 18 18-6 18 6 18-6v38l-18 6-18-6-18 6Z" fill="#a6e0c7"/><path d="M23 12v38l18 6V18Z" fill="#ffda76"/>
    <path d="M13 41q10-8 20 1t18-7" stroke-dasharray="3 6"/><path d="M32 33Q9 6 32 4q23 1 0 29Z" fill="${M}"/><circle cx="32" cy="15" r="4" fill="#fffbea"/>`,clock:`<circle cx="32" cy="35" r="23" fill="#ffd251"/><circle cx="32" cy="35" r="17" fill="${N}"/>
    <path d="M32 24v11l9 4M9 11l9-5m28 0 9 5" stroke-width="4"/><path d="M14 53l-4 5m40-5 4 5"/>`,change:`<path d="M11 30C9 12 30 5 43 14l6-7 7 21-22-3 5-5q-14-7-20 10Z" fill="#f9c242"/>
    <path d="M53 34c2 18-19 25-32 16l-6 7-7-21 22 3-5 5q14 7 20-10Z" fill="${ot}"/>`,music:`<path d="M20 47V14l33-7v35M20 24l33-7" stroke-width="5"/><ellipse cx="13" cy="49" rx="9" ry="8" fill="${M}"/><ellipse cx="46" cy="42" rx="9" ry="8" fill="${j}"/>`,ball:`<circle cx="32" cy="32" r="26" fill="#f48c48"/><path d="M13 14l38 36M12 48l39-32M31 7q-1 24 26 26M6 32q22 0 24 26"/>`,rocket:`<g transform="rotate(33 32 32)"><path d="M23 30Q6 34 11 51l15-7m15-14q17 4 12 21l-15-7" fill="${ot}"/>
    <path d="M26 43q-2 11 6 17 8-7 6-17Z" fill="${j}"/><path d="M23 45Q12 19 32 3q20 16 9 42Z" fill="#fffef3"/>
    <path d="M22 16Q25 8 32 3q7 5 10 13Z" fill="${M}"/><circle cx="32" cy="28" r="6" fill="#76cced"/></g>`,flower:`<path d="M32 13C41-7 60 10 48 23c21-4 18 21 1 18 11 16-10 26-17 11-6 15-30 5-17-11C-3 45-5 20 15 23 5 8 25-5 32 13Z" fill="#ff906f"/>
    <circle cx="32" cy="32" r="14" fill="#ffdc64"/><path d="M27 28v2m10-2v2m-9 6q4 5 8 0"/>`,ice:`<path d="M16 27L31 59q2 4 4 0l13-32Z" fill="#ffbf58"/><path d="M21 34l14 16m-7-4 10-12" stroke="#b16d33"/>
    <path d="M14 24Q12 6 32 5q18 0 19 18 9 11-4 12-7 2-11-3-6 11-14 3-16 3-8-11Z" fill="#ffa29e"/><path stroke="#fff5d4" d="M24 17l4-3m8 5 5 3"/>`,partner:`<path d="M5 65Q9 44 31 43q22 0 28 22" fill="${N}"/><path d="M23 49l9 7 10-7-6 14h-8Z" fill="#259890"/>
    <path d="M9 30Q6 3 32 3q22 1 23 25c9 0 6 11-1 12q-5 13-22 13T10 40C0 38 3 27 9 30Z" fill="#ffcd99"/>
    <path d="M9 31Q0 14 13 10Q27-2 36 5q26-3 20 27L46 22q-8 0-16-9l3 8q-6 3-13-4L14 28Z" fill="#203b4e"/>
    <circle cx="21" cy="32" r="9"/><circle cx="43" cy="32" r="9"/>
    <path d="M30 32h4m-14-1v2m23-2v2M28 43q4 5 8 0"/>`,guide:`<path d="M6 64Q8 44 33 44q21 0 25 20" fill="${N}"/><path d="M25 48l7 8 6-8v15H26Z" fill="${j}"/>
    <path d="M15 21C4 15-2 30 7 45L18 52L23 27Z" fill="#2b3a51"/><path d="M12 30Q8 1 35 3q28 0 25 30" fill="#2c3c52"/>
    <path d="M14 29Q4 29 11 37l6 2q7 18 29 10 15-5 12-25-12 1-24-11l2 8-11-4-8 15Z" fill="#ffd4af"/>
    <path d="M27 31q2-4 5-1m11 0q2-4 5 0M34 39q4 7 9 0"/><path d="M17 15l4 3m0-7 4 3" stroke="${j}"/>`},P=(e,t,n,r)=>`<use href="#cf-${e}" transform="translate(${t} ${n}) scale(${r/64})"/>`,F=(e,t=``)=>`<svg viewBox="0 0 64 64" aria-hidden="true" class="cf-icon ${t}">${P(e,0,0,64)}</svg>`;function lt(e){return`<svg viewBox="-50 -50 100 100" class="cf-seal" aria-hidden="true"><g fill="currentColor">${Array.from({length:16},(e,t)=>`<circle cy="-38" r="10" transform="rotate(${t*22.5})"/>`).join(``)}<circle r="41"/></g>
    <circle r="39" fill="#fffbe8" stroke="#ffeab3" stroke-width="2"/>
    <circle r="35" stroke="currentColor" stroke-width="2" stroke-dasharray="2 4" fill="none"/>${P(e,-30,-30,60)}</svg>`}var I=(e,t=248)=>`<svg viewBox="0 0 480 ${t}" class="cf-illustration" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round" fill="none">${e}</svg>`,L=(e,t,n,r=20,i=A)=>`<text x="${e}" y="${t}" font-weight="800" fill="${i}" text-anchor="middle" font-size="${r}">${n}</text>`,R=(e,t,n=1)=>`<g transform="translate(${e} ${t})scale(${n})">
  <ellipse rx="31" ry="8" fill="#328d6c" opacity=".33"/><path d="M0-23v21" stroke="#85543e" stroke-width="8"/>
  <path d="M-21-46Q-19-70 0-72Q18-71 22-48Q42-9 2-15Q-38-10-21-46Z" fill="#278468"/>
  <path d="M-20-47Q-15-72 2-72Q17-69 10-46Q9-20-12-25Q-28-29-20-47Z" fill="#72bf63"/></g>`,ut=(e,t,n=1,r=M)=>`<g transform="translate(${e} ${t})scale(${n})">
  <ellipse cx="0" cy="1" rx="52" ry="9" fill="#226055" opacity=".22"/>
  <rect x="-41" y="-53" width="82" height="53" fill="#f7d999" rx="3"/>
  <rect x="-35" y="-50" width="70" height="30" fill="#735145"/>
  <rect x="-45" y="-19" width="90" height="19" rx="3" fill="${r}"/>
  <rect x="-47" y="-23" width="94" height="6" rx="2" fill="#fff4c2"/>
  <path d="M-48-56L0-85L48-56V-45H-48Z" fill="#fff8df"/>
  <path d="M-48-56L0-85L-29-56V-44Q-38-39-48-44ZM-10-56L0-85L10-56V-44Q0-39-10-44ZM29-56L0-85L48-56V-44Q38-39 29-44Z" fill="${r}"/>
  <path d="M0-84v-20" stroke="${A}" stroke-width="2"/><path d="M1-105l20 6-20 6Z" fill="${r}"/></g>`,dt=`<path d="M0 0h480v248H0Z" fill="url(#cf-sky)"/><circle cx="404" cy="52" r="31" fill="#ffcd63" stroke="#fff3b5" stroke-width="6"/>
  <path fill="#fffdf1" d="M28 48q4-18 25-15 8-34 37-6 21-3 24 21ZM264 61q4-13 20-12 7-21 25-4 12-3 18 16Z"/>
  <path d="M0 141Q52 90 139 123L238 87Q249 83 283 103L337 128Q450 76 480 103V200H0Z" fill="#68bc98"/>
  <path d="M0 148Q214 136 480 156V248H0Z" fill="#afcf77"/>`,en=`<path d="M-12 7Q210 72 501 4" stroke="${A}" stroke-width="2"/>${Array.from({length:13},(e,t)=>{let n=9+t*37;return`<path d="M0 0L10 21L21 0Z" fill="${[M,`#ffb42f`,`#208f88`][t%3]}" transform="translate(${n} ${37-(n-210)**2/1820})rotate(${(210-n)/14})"/>`}).join(``)}`;function tn(e){let t={rocket:`#a1dedb`,ice:`#ffd3c4`,flower:`#ffe27b`}[e.motif]||`#eee7ce`,n=w(e).art.w;return I(`<path d="M0 0h480v288H0Z" fill="#afcf77"/>${dt}${R(26,184,1.4)}${R(451,193,1.4)}${ut(32,236,.92,`#188c86`)}${en}
    <ellipse cx="243" cy="269" rx="171" ry="10" fill="#639557"/>
    <path d="M116 268l21-164M365 268L342 104" stroke="#99633c" stroke-width="14"/>
    <rect x="65" y="21" width="350" height="235" rx="12" fill="#9d6334"/>
    <rect x="69" y="17" width="342" height="230" rx="9" fill="${t}" stroke="#fffbee" stroke-width="8"/>
    <rect x="74" y="21" width="332" height="221" fill="url(#cf-dots)"/>
    <path d="M206 6h68v18h-68Z" fill="#e5993d" opacity=".85"/>
    ${O(e,`art`,e.motif?P(e.motif,-n/2,-n/2,n):`<circle r="37" stroke="#82988c" stroke-dasharray="6 7" stroke-width="3"/>${L(0,14,`?`,40,`#617464`)}`)}
    ${O(e,`text`,e.headline===null?`<path d="M-65 0h130" stroke="#819384" stroke-dasharray="10 9" stroke-width="6"/>`:L(0,e.center?11:15,f[e.headline],e.center?32:42))}
    ${P(`guide`,404,193,82)}`,288)}function nn(e){let t={gate:[172,206],trees:[238,116],court:[384,108]},[n,r]=t[e.place]||[0,0],i=Object.entries(t).map(([t,[n,r]],i)=>`<g transform="translate(${n} ${r})">
    ${e.place===t?ut(0,0,.86)+P(e.motif,-17,-39,34):`<circle cy="-11" r="19" fill="#fff9d8" stroke="${A}" stroke-width="2.5"/>${L(0,-4,[`A`,`B`,`C`][i],22)}`}</g>`).join(``),a={sign:`<path d="M105 212v-37" stroke="#996139" stroke-width="6"/><path d="M77 170h40l16 12-16 11H77Z" fill="#ffd05b" stroke="${A}" stroke-width="2"/>
      <path d="M91 181h25m-9-6 9 6-9 6" stroke="${A}" stroke-width="3"/>`,rail:`<path d="M${n-100} ${r+8}h60m-60 12h60" stroke="#cc604d" stroke-width="5"/>${[0,1,2].map(e=>`<path d="M${n-100+30*e} ${r+5}v19" stroke="${A}" stroke-width="5"/>`).join(``)}`,shade:`<g transform="translate(${n-72} ${r})"><path d="M0 0v-46" stroke="${A}" stroke-width="4"/><path d="M-32-35Q-6-78 32-35Z" fill="#267697"/><path d="M-13-35Q-2-72 13-35Z" fill="#fff4bc"/><ellipse rx="32" ry="7" opacity=".3" fill="#264867"/></g>`};return I(`${dt}<path d="M0 89Q197 72 480 97V248H0Z" fill="#b1d57d"/>
    <path d="M280 68l169 7 15 60-181-5Z" fill="#e3946b" stroke="#fff1db" stroke-width="4"/>
    <path d="M361 72l15 60M281 95l25 1v15l-24-1" stroke="#fff4d6" stroke-width="3"/>
    <path d="M-4 231Q50 192 87 188T210 161Q254 133 282 139L466 161M269 137L230 81M229 160L336 265" stroke="#f7d193" stroke-width="31"/>
    <path d="M-4 231Q50 192 87 188T210 161Q254 133 282 139L466 161" stroke="#fff5d4" stroke-width="3" stroke-dasharray="6 10"/>
    ${R(22,144,1.4)}${R(103,128,1.35)}${R(152,111,1.04)}${R(235,124,1.1)}
    <g fill="#b96946" stroke="#fff9d6" stroke-width="3"><rect x="22" y="163" width="14" height="62"/><rect x="57" y="149" width="14" height="61"/>
    <path d="M12 166l68-23 2 17-67 23Z" fill="#ffc05b"/></g>
    ${i}${a[e.extra]||``}
    ${Object.keys(t).map((n,r)=>`<g transform="translate(${t[n][0]} ${t[n][1]+23})"><rect x="-55" y="-14" width="110" height="28" rx="13" fill="${e.place===n?A:N}"/>
     ${L(0,7,`ABC`[r]+` `+p[n].name,19,e.place===n?N:A)}</g>`).join(``)}
    ${Object.entries(t).map(([e,[t,n]])=>`<rect data-cf-pin="place" data-value="${e}" x="${t-60}" y="${n-52}" width="120" height="92" fill="transparent"/>`).join(``)}`)}function rn(e){let t=p[e.place].target,n=e=>78+81*(e%g.cols),r=e=>47+81*Math.floor(e/g.cols),i=Array.from({length:g.rows*g.cols},(i,a)=>{let o=g.blocked.includes(a);return`<g transform="translate(${n(a)} ${r(a)})">
      <rect x="-38" y="-38" width="76" height="76" rx="12" fill="${o?`#b4da90`:a===t?`#ffe498`:a===g.start?`#91d9d2`:`#fffbe6`}"/>
      ${o?R(0,31,.89):a===t?ut(0,29,.69)+P(e.motif,-13,-3,26):a===g.start?L(0,29,`校門`,17):``}</g>`}).join(``),a=e.path.map(e=>n(e)+`,`+r(e)).join(` `),o=e.path.at(-1);return I(`<path d="M0 0h480v257H0Z" fill="#75b592"/><path d="M0 0h480v257H0Z" fill="url(#cf-dots)"/>
    ${i}<polyline points="${a}" stroke="#168275" stroke-width="7" stroke-dasharray="3 11"/>
    <g data-bot-art transform="translate(${n(o)-32} ${r(o)-36})">${P(`bot`,0,0,64)}</g>
    ${Object.keys(h).map(i=>{let a=y(o,i);return a===null||o===t||e.moves.length>=12?``:`<rect data-cf-pin="move" data-value="${i}" x="${n(a)-37}" y="${r(a)-37}" width="74" height="74" rx="12" fill="transparent" stroke="#177260" stroke-width="3" stroke-dasharray="6 6"/>`}).join(``)}`,257)}function an(e,t,n=!1){let r=n?24:e.sales,i=n?e.newPrice:e.price,a=Array.from({length:30},(e,n)=>`<rect x="${188+n%10*24}" y="${113+Math.floor(n/10)*33}" width="17" height="27" rx="4" fill="${n<r?!t||n<t.needed?`#11887b`:`#f0a23c`:`#dbdfd0`}"/>`).join(``);return I(`<rect width="480" height="248" fill="#95d3cf"/><rect width="480" height="248" fill="url(#cf-dots)"/>
    <path d="M0 14h480v34H0Z" fill="#1c5661"/>
    ${Array.from({length:10},(e,t)=>`<path d="M${t*48} 0h48v23a24 21 0 0 1-48 0Z" fill="${t%2?`#fff4d0`:`#f48561`}"/>`).join(``)}
    <rect x="0" y="195" width="480" height="53" fill="#bd7251"/><rect y="191" width="480" height="11" fill="#ffcf8f"/>
    <g transform="rotate(-12 65 131)"><rect x="31" y="68" width="57" height="128" rx="6" fill="#fbdf72" stroke="${A}" stroke-width="3"/>
      ${P(`flower`,35,78,50)}<path d="M59 138v37" stroke="#31957e" stroke-width="4"/></g>
    <g transform="rotate(10 112 120)"><rect x="87" y="62" width="55" height="141" rx="6" fill="#ffb899" stroke="${A}" stroke-width="3"/>
      ${P(`rocket`,90,74,50)}<path d="M106 134v20m13-20v37" stroke="white" stroke-width="3"/></g>
    <rect x="39" y="154" width="99" height="58" rx="8" fill="#fff8d2" stroke="${A}" stroke-width="3"/>
    ${L(88,193,i?`$`+i:`$ ?`,32)}
    <rect x="169" y="63" width="272" height="165" rx="12" fill="#fffcef" stroke="${A}" stroke-width="3"/>
    ${L(305,96,r?`已賣 `+r+` / 30 張`:`書籤義賣 · 30 張`,22)}${a}`)}function on(e,t){let{people:n}=t,r=e?t.left:n,i=(e,t)=>Array.from({length:t},(t,n)=>function(e,t,n,r){let i=[`#ffcca2`,`#fedabb`,`#ba785c`][n%3],a=[ot,j,st,M][n%4];return`<g transform="translate(${e} ${t})" opacity="${r?1:.75}">
    <ellipse cy="14" rx="15" ry="4" fill="#165c4a" opacity=".2"/>
    <path d="M-12 12q0-16 12-16T12 12Z" fill="${a}" stroke="${A}" stroke-width="1.5"/>
    <circle cy="-9" r="10" fill="${i}" stroke="${A}" stroke-width="2"/>
    <path d="M-11-9Q-13-21 0-21T11-8L2-15Q-2-11-11-9Z" fill="${A}"/>
    ${r?`<path d="M-4-9v2m8-2v2" stroke="#194249" stroke-width="2"/>`:`<path d="M-4 6l3 3 6-7" stroke="#123d42" stroke-width="3"/>`}</g>`}(58+n%8*52,e+Math.floor(n/8)*41,n,e<120)).join(``);return I(`<path d="M0 0h480v248H0Z" fill="#c3ebe0"/><path d="M0 0h480v130H0Z" fill="#ffe1b2"/>
    <path d="M0 130h480" stroke="white" stroke-width="6" stroke-dasharray="10 6"/>
    ${L(240,31,`等緊入場 · `+r+` 位`,23)}${i(67,r)}
    ${r?``:L(240,85,`大家入晒場喇！`,24,`#994a2d`)}
    ${L(240,163,`已入場 · `+(n-r)+` 位`,23)}${i(194,n-r)}
    ${e?``:L(240,209,`揀一種排隊方法試吓`,22,`#327262`)}`)}function sn(e){let t=[[87,77],[238,54],[388,77],[97,190],[245,166],[389,190]];return I(`${dt}<path d="M0 86Q114 27 289 78T480 62V248H0Z" fill="#b4d67d"/>
    <path d="M-20 188Q90 130 233 118T510 119M154 5Q204 46 152 118T180 254M317 31Q365 80 313 133T327 250" stroke="#ffde9f" stroke-width="22"/>
    <path d="M-20 188Q90 130 233 118T510 119" stroke="#fffdec" stroke-width="3" stroke-dasharray="7 9"/>
    ${R(14,104,.8)}${R(452,204,1.1)}${R(198,236)}${R(446,89,.84)}
    ${Object.entries(_).map(([n,[r,i]],a)=>{let[o,s]=t[a],c=e.ids.includes(n);return`<g transform="translate(${o} ${s})">
        <circle r="35" fill="${c?`#fff3a5`:N}" stroke="${c?A:`#6d9b63`}" stroke-width="${c?5:2}"/>
        ${P(i,-27,-27,54)}
        <rect x="-61" y="25" width="122" height="28" rx="14" fill="${c?A:N}"/>
        ${L(0,46,r,19,c?`white`:A)}
        ${c?`<circle cx="31" cy="-22" r="14" fill="${A}"/>${L(31,-15,`✓`,20,`white`)}`:``}
        <rect data-cf-pin="event" data-value="${n}" x="-63" y="-38" width="126" height="92" fill="transparent"/></g>`}).join(``)}`)}function cn(e){let t=e.first?[`1`,`2`,`3`,`4`]:[`1`,`2`,`3`],n=412/t.length;return I(`<rect width="480" height="218" fill="#b2e1dc"/><rect width="480" height="218" fill="url(#cf-dots)"/>
    <rect x="20" y="25" width="440" height="172" rx="13" fill="${N}" stroke="${A}" stroke-width="3"/>
    ${[0,1,2,3,4,5].map(e=>`<path d="M${56+e*73} 14v24" stroke="${A}" stroke-width="9"/>`).join(``)}
    ${t.map((t,r)=>{let i=e.ids.filter(n=>e.blocks[n]===t),a=e.first&&i.includes(e.first.ids[0])&&t===e.first.blocks[e.first.ids[0]],o=a||i.length>1;return`<g transform="translate(${34+n*(r+.5)} 70)">
        ${L(0,0,v[t],22)}
        <rect x="${-n/2+3}" y="13" width="${n-6}" height="99" rx="9" fill="${o?`#fed0b4`:i.length?`#cfefce`:`#e8eee2`}"/>
        ${i.map((e,t)=>P(_[e][1],(t-(i.length-1)/2)*23-24,18+t*3,48)).join(``)}
        ${L(0,98,a?`滿額`:o?`撞時間`:i.length?`已排好`:`空檔`,18,o?`#922e19`:A)}
      </g>`}).join(``)}`,218)}var z=(e,t,n=``,r=null,i=``)=>`<button type="button" data-cf="${e}" data-value="${n}"${r===null?``:` aria-pressed="${r}"`} ${i}>${t}</button>`,B=(e,t,n=``)=>`<div role="group" aria-label="${e}" class="cf-group">
  <h4>${e}</h4><div class="cf-options ${n}">${t}</div></div>`,V=(e,t,n)=>t.map(([t,r])=>z(e,r,t,n===t)).join(``),ln=(e,t,n)=>V(e,Object.entries(t),n),H=e=>_[e][0];function un(e){let t=e.editing?B(`逐步移動`+(e.editing===`art`?`圖案`:`標題`),Object.entries(h).map(([e,[,,t,n]])=>z(`shift`,n,e,null,`aria-label="向${t}移"`)).join(``),`cf-controls`):``,n=e.motif||e.headline!==null?`<div class="cf-adjust"><p>拖動海報上嘅圖案或標題，或者揀一件用方向鍵移。</p>
    <div class="cf-options">${e.motif?z(`piece`,`移圖案`,`art`,e.editing===`art`):``}
    ${e.headline===null?``:z(`piece`,`移標題`,`text`,e.editing===`text`)}
    ${z(`restore`,`還原位置`,``,null,e.positions?``:`disabled`)}</div>${t}</div>`:``,r=B(`揀一個圖案`,ln(`motif`,Object.fromEntries(Object.entries(d).map(([e,t])=>[e,F(e)+t])),e.motif),`cf-motifs`)+B(`配一句標題`,V(`headline`,f.map((e,t)=>[t,e]),e.headline))+B(`試吓改版面`,V(`layout`,[[`art`,`圖案搶眼`],[`text`,`標題搶眼`]],e.center?`art`:`text`)),i=e.motif?e.headline===null?`揀咗${d[e.motif]}，再揀一句標題。`:`${d[e.motif]}配「${f[e.headline]}」。${e.center?`大圖吸引同學行近睇。`:`大字方便遠處嘅同學睇清楚。`}`:`先揀圖案，再配標題。可以隨時換。`;return{art:tn(e),adjust:n,tools:r,outcome:i,cta:`掛起海報`}}function dn(e){let t=p[e.place],n=m[e.extra],r=B(`喺邊度開檔？`,V(`place`,Object.entries(p).map(([e,t],n)=>[e,`<b>${`ABC`[n]}</b> ${t.name}`]),e.place))+(t?B(`帶一樣裝備`,ln(`extra`,m,e.extra)):``),i=t?ue(e)?t.effect:n?`${n}可以留番下次用。${t.hint}試吓「${m[t.need]}」。`:t.hint:`A 喺校門邊，B 有樹蔭，C 靠近操場。揀一個試吓。`;return{art:nn(e),tools:r,outcome:i,cta:`喺呢度開檔`}}function er(e){let t=e.path.at(-1),{name:n,target:r}=p[e.place],i=e=>`第 ${Math.floor(e/g.cols)+1} 行第 ${e%g.cols+1} 格`,a=Object.entries(h).map(([n,[,,i,a]])=>z(`move`,a,n,null,`aria-label="向${i}一步" ${e.moves.length>=12||t===r?`disabled`:``}`)).join(``),o=`<p class="cf-sr">地圖有 ${g.rows} 行，每行 ${g.cols} 格。樹喺${g.blocked.map(i).join(`、`)}。</p>`+B(`按方向鍵或點相鄰虛線格`,a,`cf-controls`)+`<div class="cf-sequence"><span aria-hidden="true">${e.moves.map(e=>h[e][3]).join(` `)||`…`} </span>
    <span class="cf-sr">${e.moves.map(e=>h[e][2]).join(`、`)}</span>${e.moves.length} / 12 步</div>
    <div class="cf-options cf-subtools">
    ${z(`move`,`退一步`,`undo`,null,e.moves.length?``:`disabled`)}
    ${z(`move`,`清空`,`reset`,null,e.moves.length?``:`disabled`)}
    ${z(`move`,`提示一步`,`hint`,null,e.moves.length>=12||t===r?`disabled`:``)}</div>`,s=t===r?`已排到${n}，按「出發」睇機械人送海報！`:e.moves.length>=12?`指令卡放滿喇。退一步或清空再試。`:`你喺${i(t)}。${n}喺${i(r)}。避開樹，或者用「提示一步」。`;return{art:rn(e),tools:o,outcome:s,cta:`出發`}}function tr(e,t=!1){let n=t?e.newPrice:e.price,r=t?24:e.sales,i=n?ae(n,r,t?150:120):null,a=B(`每張賣幾錢？`,V(t?`newPrice`:`price`,ee.map(e=>[e,`$`+e]),n),`cf-prices`)+(t?``:B(`假設今日賣出…`,V(`sales`,te.map(e=>[e,e+` 張`]),r))),o=`先揀一個售價，睇吓要賣幾多張。`;if(n){let{needed:e,income:n,balance:a}=i,s=a===0?`剛好回本。`:a>0?`多出 $${a}。`:`仲差 $${-a}。`;o=(e>30?`要賣 ${e} 張先回本，但得 30 張。`:`賣 ${e} 張回本。`)+(r?`賣 ${r} 張收到 $${n}，${s}`:`再揀試賣數量。`),t&&a<0&&(o+=`加少少價再試吓。`)}return{art:an(e,i,t),tools:a,outcome:o,cta:t?`確定新售價`:`用呢個價`}}function nr(e,t=!1){let n=t?e.newQueue:e.queue,r=t?e.newHelpers:e.helpers,i=b(n,r,t),a=B(`揀一種排隊方法`,V(t?`newQueue`:`queue`,[[`single`,`排一隊`],[`split`,`分兩隊`]],n))+`<p class="cf-note">排一隊，每位幫手一輪處理 3 人。分兩隊，每位處理 4 人，只顧自己嗰隊。</p>`+(n===`split`?B(`分配幫手 · 持票 / 取票`,V(t?`newHelpers`:`helpers`,Array.from({length:i.staff-1},(e,t)=>[t+1,`${t+1} 人 / ${i.staff-t-1} 人`]),r)):``),o=n===`split`?`持票區有 ${i.tickets} 位等緊，取票區有 ${i.walkIn} 位等緊。`:`${i.staff} 位幫手一輪處理 ${i.staff*3} 位，剩低 ${i.left} 位。`,s=n?i.left?o+(t?`試吓分兩隊，每隊兩位幫手。`:`可以再試另一個安排。`):`${i.people} 位同學一輪就入晒場，兩邊都唔使等！`:`點一下就會試行一輪。可以改安排，睇吓條隊點變。`;return{art:on(n,i),tools:a,outcome:s,cta:t?`安排好喇`:`確定入場安排`}}function rr(e){let t=B(`你想處理邊一件？`,V(`branch`,[[`cost`,`印費加價`],[`rush`,`人流急增`]],e.branch));if(!e.branch)return{art:`<img class="cf-banner" src="${at}" alt="">`,tools:t,outcome:`揀定一邊之後，都可以換去另一邊試。`,cta:`完成挑戰`};let n=e.branch===`cost`,r=n?`原價每張 $${e.price}，而家成本升到 $150。只賣到 24 張，點樣先回到本？`:`頭先${e.queue===`single`?`排一隊`:`分兩隊`}。而家持票、即場取票各 8 位，點分配 4 位幫手先可以一輪入晒場？`,i=n?tr(e,!0):nr(e,!0);return{...i,tools:t+`<p class="cf-news">${r}</p>`+i.tools}}function ir(e){let t=Object.entries(_).map(([t,[n,r]])=>z(`event`,F(r)+n,t,e.ids.includes(t))).join(``),n=B(`揀你想玩嘅活動 · ${e.ids.length} / 3`,t,`cf-booths`),r=e.ids.length?`已揀${e.ids.map(H).join(`、`)}。`+(e.ids.length===1?`再揀一個啦！`:e.ids.length===3?`想換就先取消一個。`:`可以去排時間，或者再揀多一個。`):`任揀兩至三個。再按同一個就可以取消。`;return{art:sn(e),tools:n,outcome:r,cta:`試排時間`}}function ar(e,t){let n=le(e),r=Object.keys(v).filter(t=>e.ids.filter(n=>e.blocks[n]===t).length>1),i=e.ids.map(n=>{let r=ce(e,n).map(t=>z(`slot`,v[t],n+`-`+t,e.blocks[n]===t,`aria-label="${H(n)} ${v[t]}"`)).join(``),i=t===n?`<div class="cf-options cf-subtools">${Object.keys(_).filter(t=>!e.ids.includes(t)).map(e=>z(`swap`,H(e),n+`-`+e)).join(``)}</div>`:``;return`<div class="cf-period" role="group" aria-label="${H(n)}">
      <h4>${F(_[n][1])}${H(n)}
      ${z(`change`,t===n?`收起`:`換活動`,n,null,`aria-expanded="${t===n}" aria-label="${t===n?`收起`:`換活動`} · ${H(n)}"`)}</h4>
      ${i}<div class="cf-options cf-hours">${r}</div></div>`}).join(``),a=(n?`<p class="cf-news">${H(n)} ${v[e.first.blocks[n]]} 滿額，另加開 14:00 場。</p>`:``)+i,o=ue(e)?`時間冇重疊！`+x(e)+`。`:n&&e.blocks[n]===e.first.blocks[n]?`試吓將${H(n)}改到 14:00，或者換走佢。`:r.length?`${v[r[0]]} 有兩個或以上活動，將其中一個改到空檔啦。`:`揀另一個可用時段。`;return{art:cn(e),tools:a,outcome:o,cta:n?`比較兩個方案`:`保留首選時間表`}}var or=[{name:`樹蔭小徑`,start:15,goal:4,blocked:[1,3,6,8,11,13],spots:[0,7,19],items:[`水樽`,`相機`,`太陽帽`]},{name:`花園彎路`,start:19,goal:0,blocked:[2,5,7,13,16],spots:[4,12,15],items:[`畫簿`,`小熊`,`鉛筆盒`]},{name:`球場外圍`,start:0,goal:14,blocked:[3,5,12,16,17],spots:[4,10,18],items:[`籃球`,`手帶`,`隊旗`]}].map(e=>({...e,cols:5,rows:4})),sr=[{title:`落大雨喇！`,news:`露天攤位少咗人，之後兩位各買一張。留意佢哋嘅預算。`,orders:[[1,4],[1,5]]},{title:`供應商缺貨！`,news:`今日冇得再入貨。睇吓手上有幾多張，唔夠可以分畀兩位同學。`,orders:[[2,6],[2,5]],closed:!0},{title:`人流急增！`,news:`兩位班代表嚟幫同學買，仲想要 7 張。可以用賣書籤收到嘅錢補貨。`,orders:[[4,5],[3,4]]}],cr=[4,5,6];function lr(e,t,n){let r={grade:e,card:t,deck:n};if(e===1)return{...r,path:[or[t].start]};if(e===2)return{...r,bought:0,price:5,turn:-1,sold:[0,0,0],income:0};if(e===3)return{...r,role:``,projects:{}};throw Error(`Unknown mission`)}function ur(e,t=null,n=Math.random){let r=t?.grade===e?t:null,i=r?.deck.length?[...r.deck]:[0,1,2],a=i.filter(e=>e!==r?.card),o=a[Math.floor(n()*a.length)];return lr(e,o,i.filter(e=>e!==o))}var dr=e=>lr(e.grade,e.card,e.deck.slice()),ei=e=>`第 ${Math.floor(e/5)+1} 行第 ${e%5+1} 格`;function ti(e){let t=or[e.card],n=e.path.at(-1),r=t.spots.flatMap((n,r)=>e.path.includes(n)?[t.items[r]]:[]);return{board:t,pos:n,found:r,hidden:t.spots.filter(t=>!e.path.includes(t)),home:n===t.goal,complete:n===t.goal&&r.length>0}}function ni(e,t){if(e.grade!==1||e.end)return``;let{pos:n,board:r,found:i,hidden:a,home:o}=ti(e);if(t===`undo`)return e.path.length>1&&e.path.pop(),``;if(t===`reset`)return e.path=[r.start],``;if(t===`hint`||t===`find`){let e=t===`hint`&&i.length;if(e?o:!a.length)return``;t=re(n,e?r.goal:a,r)}if(typeof t==`number`&&(t=Object.keys(h).find(e=>y(n,e,r)===t)),!Object.hasOwn(h,t))return`每次行一格。揀隔籬有箭嘴嘅格，或者按方向。`;let s=y(n,t,r);return s===null?`呢邊行唔到，原地等你。可以試吓「提示一步」。`:(e.path.push(s),a.includes(s)?`搵到${r.items[r.spots.indexOf(s)]}！可以送去失物站，或者去另一個問號。`:``)}function ri(e){let t=sr[e.card],n=[[2,5],...t.orders],r=e.bought*3,i=e.income-r,a=24+i,o=e.sold.reduce((e,t)=>e+t,0),s=e.bought-o,[c,l]=n[e.turn]??[0,0],u=c-(e.sold[e.turn]??0),d=!(e.turn>0&&t.closed);return{event:t,cost:r,net:i,cash:a,sold:o,stock:s,want:c,budget:l,left:u,supply:d,space:d?Math.min(8-s,Math.floor(a/3)):0,canSell:e.turn>=0&&u>0&&s>0&&e.price<=l,demand:n.reduce((e,[t])=>e+t,0)}}function ii(e,t,n){if(e.grade!==2||e.end)return``;let r=ri(e);return t===`price`&&cr.includes(n)&&(e.price=n),t===`buy`&&[1,3].includes(n)&&n<=r.space&&(e.bought+=n),t===`return`&&e.turn===-1&&r.stock&&e.bought--,t===`open`&&e.turn===-1&&r.stock&&(e.turn=0),t===`sell`&&r.canSell&&(e.sold[e.turn]++,e.income+=e.price),t===`next`&&e.turn>=0&&e.turn<2&&e.turn++,``}function ai(e){return e===0?`啱啱回本`:e>0?`盈餘 $`+e:`未回本，仲差 $`+-e}function oi(e){let{board:t,found:n,complete:r}=ti(e);return r?{title:[``,`物歸原主`,`雙份驚喜`,`失物大團圓`][n.length],icon:`bot`,text:`你帶機械人行過${t.name}，將${n.join(`、`)}交到失物站。${n.length===3?`三件都有人認領！`:`同學可以先攞返急用嘅物品。`}`,links:[`ict`,`geog`]}:null}function si(e){if(e.turn!==2)return null;let{event:t,net:n,stock:r,demand:i,sold:a,cost:o}=ri(e),s=a===i?`人人有份`:a?n<0?`留貨再出發`:n===0?`收支平衡`:`小店有盈餘`:`下次再開檔`,c=a===i?`三位同學都買齊喇。`:r?`剩貨可以留到下次，今次先計晒入貨成本。`:`書籤賣晒，仲有人想買。下次試吓預留多幾張。`;return{title:s,icon:`shop`,text:`${t.title}你賣出 ${a} / ${i} 張，剩 ${r} 張。收到 $${e.income}，扣除 $${o} 入貨費，${ai(n)}。${c}`,links:[`bafs`,`econ`]}}var U={art:[`平面設計師`,`art`,`排海報版面`,`用圖形同留白引導視線，令路過嘅人一眼睇到活動重點。`,`試吓將一張海報縮到手掌咁細，睇吓仲讀唔讀到標題。`,`JS3569`],design:[`展覽設計師`,`idea`,`用紙盒砌攤位`,`畫草圖、整模型，再試吓參觀者從唔同角度睇唔睇得清。`,`用紙盒砌一個攤位，留一條通道畀人試行。`,`JS3569`],geog:[`地理資訊系統分析員`,`map`,`畫校園路線`,`將位置同人流畫喺地圖上，睇吓邊度需要路牌。`,`畫兩條由校門去禮堂嘅路，標出轉彎位同樓梯。`,`JS8702`],phy:[`環境工程師`,`tree`,`比較兩處溫度`,`量度陽光同溫度變化，比較唔同遮陽設計。`,`比較操場同有蓋走廊嘅溫度。要公平，應該幾時量？`,`JS8011`],ict:[`程式員`,`bot`,`帶機械人搵路`,`將路線拆成指令，測試遇到障礙時，程式會點處理。`,`請同學扮機械人，跟你嘅三個指令行。加個障礙物再試吓。`,`JS1205`],bafs:[`會計文員`,`shop`,`記低收入同支出`,`整理單據，核對收款、成本同存貨，搵出數字唔啱嘅地方。`,`畫個小帳簿，將一日嘅收入同支出分兩欄記低。`,`JS1002`],econ:[`市場研究助理`,`ticket`,`試兩個價錢`,`比較唔同定價下，顧客願意買幾多，再整理成圖表。`,`同一款書籤試兩個價錢，諗吓仲有咩會影響銷量。`,`JS1007`],tourism:[`活動統籌員`,`clock`,`畫入場指示圖`,`按訪客需要安排人手同動線，預備落雨或滿額時嘅後備方案。`,`畫一張入場指示圖，請同學搵出即場取票嘅位置。`,`JS9291`],bio:[`保育項目助理`,`tree`,`觀察昆蟲`,`記錄生物喺唔同環境嘅分佈，用相同方法再觀察一次。`,`揀兩個地方，每處觀察五分鐘，記低見到嘅昆蟲種類。`,`JS8011`],music:[`音樂製作人`,`music`,`分辨鼓聲同人聲`,`聽清楚各種樂器點配合，調整音量同進入嘅時間。`,`聽一段自己熟悉嘅音樂，先留意鼓聲，再留意人聲。`,`JS8685`],pe:[`運動教練`,`ball`,`設計籃球練習`,`觀察動作同隊友點配合，再按需要調整練習次序。`,`為第一次打籃球嘅同學安排兩個簡單練習，講出先後原因。`,`JS8726`]},ci={art:{task:`幫嘉年華整三格指示牌`,tools:[[`畫圖示`,`有小朋友未識睇字。`,`小朋友跟住圖案搵到攤位。`,`flower`],[`放大標題`,`排隊嘅人離塊牌好遠。`,`後排都睇到活動名。`,`poster`],[`加箭嘴`,`入口搬到轉角位。`,`同學跟住箭嘴轉彎。`,`arrow`]]},ict:{task:`為送貨機械人安排三次測試`,tools:[[`試轉彎`,`走廊加咗個急彎。`,`你驗證咗機械人喺彎位點轉。`,`change`],[`試停車`,`有同學會橫過通道。`,`你試過有障礙時點停低。`,`stop`],[`試回程`,`送完一轉又有新訂單。`,`你試咗點樣返起點接貨。`,`map`]]},bio:{task:`幫生態小隊安排三次觀察`,tools:[[`看花圃`,`蝴蝶飛到花圃。`,`相簿多咗蝴蝶訪花嘅紀錄。`,`flower`],[`看樹冠`,`樹上傳嚟雀仔叫聲。`,`小隊記低咗雀仔停留嘅位置。`,`tree`],[`看水池`,`同學見到池邊有蜻蜓。`,`你記低蜻蜓喺水面附近嘅活動。`,`pond`]]},bafs:{task:`幫義賣隊安排三次查帳`,tools:[[`點存貨`,`架上少咗一盒書籤。`,`你核對咗實際存貨同帳簿。`,`shop`],[`查收據`,`有張收據可能重複入帳。`,`你逐張核對收據編號。`,`ticket`],[`對現金`,`拍檔話找續時可能攞錯錢。`,`你對過錢箱同銷售紀錄。`,`cash`]]},music:{task:`幫校園樂隊排三段試音次序`,tools:[[`試人聲`,`後排聽唔清楚主音。`,`你特別留意人聲有冇被蓋過。`,`mic`],[`試鼓聲`,`鼓手換咗位置。`,`你聽過新位置嘅鼓聲。`,`drum`],[`試結他`,`結他手帶咗新音箱。`,`你核對咗新音箱嘅音量。`,`guitar`]]},pe:{task:`幫籃球隊編排三節練習`,tools:[[`練運球`,`有新隊員想練控球。`,`隊員有機會試慢速運球。`,`ball`],[`練傳球`,`兩隊第一次一齊合作。`,`隊員練習咗點樣接應新拍檔。`,`change`],[`練投籃`,`大家想熟習新球架。`,`隊員有機會試新球架嘅距離。`,`hoop`]]}};function li(e){if(e.grade!==3||!Object.hasOwn(ci,e.role))return null;let{task:t,tools:n}=ci[e.role],r=e.projects[e.role];return{task:t,tools:n,steps:r,focus:n[e.card],count:r.filter(t=>t===e.card).length}}function ui(e,t,n){if(!(e.grade!==3||e.end)){if(t===`visit`&&Object.hasOwn(ci,n))e.role=n,e.projects[n]??=[];else if(t===`leave`)e.role=``;else{let r=li(e);if(!r)return;t===`add`&&[0,1,2].includes(n)&&r.steps.length<3&&r.steps.push(n),t===`remove`&&Number.isInteger(n)&&n>=0&&n<r.steps.length&&r.steps.splice(n,1),t===`rotate`&&r.steps.length>1&&r.steps.push(r.steps.shift())}}}function di(e){let t=li(e);if(t?.steps.length!==3)return null;let{tools:n,steps:r,focus:i,count:a}=t,[,o]=U[e.role],s=a>=2?`集中出擊`:a?r[0]===e.card?`早有準備`:`靈活應變`:`拍檔支援`,c=a?i[2]:`拍檔幫你「${i[0]}」，你照原定計劃完成工作。`;return{title:s,text:`${U[e.role][0]} · ${r.map(e=>n[e][0]).join(` → `)}。${i[1]}${c}`,icon:o,links:[e.role]}}function ea(e){return!e.favorite||e.favorite===`我仲未知道`?[]:e.grade===1?e.log[[`設計海報`,`揀地點`,`寫指令`].indexOf(e.favorite)]?.ids??[]:e.grade===2?e.favorite===`兩樣都想試`?[`bafs`,`tourism`]:e.favorite===`小店長`?[`bafs`,`econ`]:[`tourism`,`ict`]:Object.keys(_).filter(t=>_[t][0]===e.favorite)}function ta(e,t){return e.grade===2&&(t===1||t===2&&e.branch===`rush`)?[`tourism`,`ict`]:e.grade===3&&t===1?[`tourism`,...e.log[t].ids]:e.log[t].ids}function na(e,t=`想試吓邊份工作？`,r=null){let i=[...new Set(e)].filter(e=>Object.hasOwn(U,e));return i.length?`<div class="cf-bridges">${t?`<h4>${t}</h4>`:``}<div class="cf-paths">
    ${i.map(e=>{let[t,i,a]=U[e];return r?z(`connect`,`${F(i)}<span>${a}${r.has(e)?`<small>✓ 想再試</small>`:``}</span><span aria-hidden="true">→</span>`,e):z(`connect`,`${F(i)}<span><b>${t}</b><small>${n[e]}</small></span><span aria-hidden="true">→</span>`,e)}).join(``)}</div></div>`:``}var ra=e=>`<h3 tabindex="-1" data-cf-title>${e}</h3>`;function ia(e){return`<div class="cf-discovery">${ra(`今日想試咩？`)}
    ${na(Object.keys(U).filter(t=>e.has(t)),`我想再試`,e)}
    ${na(Object.keys(U).filter(t=>!e.has(t)),e.size?`其他活動`:``,e)}
  </div>`}function aa(e){let[r,a,o,s,c]=U[e],l=n[e];return`<div class="cf-directory cf-discovery">
    <div class="cf-work-title">${F(a)}<div><span>由「${o}」出發</span>${ra(r)}</div></div>
    <h4>工作時會點做？</h4><p>${s}</p>
    <h4>相關科目 · ${l}</h4><p>${i(t[e].learn)}</p>
    <p class="cf-news">自己試吓　${c}</p>
    <p class="cf-note">入行未必一定要讀呢科。遊戲唔會判斷你適唔適合。</p>
    <div class="cf-options">${z(`sample`,`試換一科，睇課程要求 →`,e,null,`class="cf-main"`)}
    ${z(`read`,`了解`+l,e)}</div>
    <div class="cf-actions">${z(`back`,`← 返回活動`)}</div></div>`}function oa(e){let t=e===`econ`?`art`:`econ`;return{fixed:t,options:[...new Set([e,`art`,`bio`,`ict`,`geog`,`chem`])].filter(e=>e!==t)}}function sa(e,t,n=a){let{fixed:r,options:i}=oa(e);if(!i.includes(t))return[];let s=U[e][5];return[s,[`JS1205`,`JS8011`,`JS8702`].includes(s)?`JS3569`:`JS8011`].flatMap(e=>{let i=n.find(t=>t.code===e&&t.year===`2027/28`&&!t.intake&&!t.archived),a=o(i,[r,t]);return a?[{row:i,result:a,label:a.status===`open`?`不指定科目`:a.status===`covered`?`有指定科目，例子已包括`:a.status===`missing`?`例子未包括所需科目`:`另有條件要核實`}]:[]})}function ca(e,t){let{fixed:r,options:a}=oa(e),o=sa(e,t);return`<div class="cf-directory cf-sample">
    ${ra(`換一科，結果點變？`)}
    <p>保留「${n[r]}」，試換另一科。唔會改你嘅選科表。</p>
    <div class="cf-options" role="group" aria-label="換另一科">${a.map(e=>z(`elective`,n[e],e,t===e)).join(``)}</div>
    <p class="cf-response" data-cf-feedback>${n[r]} ＋ ${n[t]}。${o.map(({row:e,label:t})=>e.code+` `+t+`。`).join(``)}</p>
    <p class="cf-note">2027/28 聯招課程例子，只對照選修科。未計成績、必修科或面試，不能判斷入學資格。報讀時要再查當年要求。</p>
    <div class="cf-examples">${o.map(({row:e,result:t,label:n})=>`<section>
      <b>${n}</b><h4>${i(e.institution)} · ${e.code}</h4>
      <p>${i(e.title)}</p><p>${i(t.requirement)}</p>
      <a href="${i(t.url)}" target="_blank" rel="noopener noreferrer">聯招官網 · ${e.code}（另開分頁）↗</a>
    </section>`).join(``)}</div>
    ${o.length<2?`<p>部分課程暫時未有可核對嘅例子，請查看選科工具嘅最新資料。</p>`:``}
    <div class="cf-actions">${z(`career`,`← 返回工作介紹`)}${z(`back`,`返回活動`)}</div>
  </div>`}var la=e=>`<h3 data-cf-title tabindex="-1">${e}</h3>`,W=(e,t,n=!0,r=``,i=``)=>z(e,t,r,null,`class="${i}" ${n?``:`disabled`}`),ua=(e,t)=>W(`finish`,e,t,``,`cf-main`),da=e=>`<p class="cf-response" data-cf-feedback>${e}</p>`,eo=(e,t,n=``)=>`<div><h4>${e}</h4><div class="cf-options ${n}">${t}</div></div>`,to=()=>z(`redeal`,`換個任務`,``,null,`class="cf-link"`);function no(e){let{board:t,pos:n,found:r,hidden:i,home:a,complete:o}=ti(e),s=Object.entries(h).map(([e,[,,t,n]])=>z(`walk`,n,e,null,`aria-label="向${t}行一步"`)).join(``),c=Object.fromEntries(Object.keys(h).map(e=>[y(n,e,t),e])),l=Array.from({length:t.rows*t.cols},(r,a)=>{let o=t.blocked.includes(a),s=a===t.goal,l=o?`tree`:s?`return`:i.includes(a)?`hidden`:e.path.includes(a)?`visited`:`open`,u=a===n?F(`bot`):o?F(`tree`):s?F(`shop`):i.includes(a)?`?`:e.path.includes(a)?`•`:``,d=c[a];return`<span class="cf-tile cf-${l} ${a===n?`cf-here`:``}" ${d?`data-cf-pin="walk" data-value="${d}"`:``}>
      ${u}${d?`<b>${h[d][3]}</b>`:``}</span>`}).join(``),u=o?i.length?`到站喇！可以交還，或者繼續搵。`:`搵齊喇！可以交還。`:r.length?`送去失物站（小店）`+(i.length?`，或者繼續搵問號。`:`。`):a?`呢度係失物站，先去問號格搵失物。`:`點隔籬嘅箭嘴，去問號格搵失物。`,d=`你喺${ei(n)}。${u}`;return`<div class="cf-arcade cf-hunt">
    <div>${la(t.name)}<p>搵到一件就可以交還。</p>
      <div class="cf-maze" aria-hidden="true">${l}</div>
      <div class="cf-legend"><span><b>?</b> 藏寶格</span><span>${F(`shop`)} 失物站</span><span>${F(`tree`)} 唔通行</span></div>
      <p class="cf-sr">地圖四行五列。樹喺${t.blocked.map(ei).join(`、`)}。失物站喺${ei(t.goal)}。</p>
    </div>
    <div class="cf-panel">
      <div class="cf-pocket">${F(`map`)}<span>已搵到 ${r.length} / 3 件<b>${r.join(`、`)||`背囊仲有位`}</b></span></div>
      ${eo(`用方向鍵帶機械人行`,s,`cf-controls`)}
      <div class="cf-options cf-subtools">
        ${W(`walk`,`退一步`,e.path.length>1,`undo`)}
        ${W(`walk`,`重新搵`,e.path.length>1,`reset`)}
        ${W(`walk`,r.length?`回站一步`:`提示一步`,!o,`hint`)}
        ${r.length&&i.length?W(`walk`,`尋寶一步`,!0,`find`):``}</div>
      ${da(d)}
      <span class="cf-sr" data-cf-detail>${r.length?`背囊有`+r.join(`、`):`背囊係空嘅`}。${i.length?`問號喺`+i.map(ei).join(`、`):``}</span>
      ${ua(`交還失物 →`,o)}
    </div>
  </div>`}function ro(e,t){let n=e.turn<0?`本錢 $24，先入貨，再招呼三位客人。`:`第 ${e.turn+1} / 3 位 · ${t.left?`仲想買 ${t.left} 張，每張最多 $${t.budget}。`:`收到喇，唔該晒！`}`,r=Array.from({length:8},(e,n)=>`<span>${n<t.stock?F([`rocket`,`flower`,`ice`][n%3]):``}</span>`).join(``);return`<div class="cf-shopfront">
    <div class="cf-awning"></div>
    <div class="cf-customer">${F(e.turn%2?`partner`:`guide`)}<b>${n}</b></div>
    <div class="cf-stock" aria-hidden="true">${r}</div>
    <div class="cf-counter"><span>現金<b>$${t.cash}</b></span><span>存貨<b>${t.stock} 張</b></span><span>已售<b>${t.sold} 張</b></span></div>
  </div>`}function io(e){let t=ri(e),n=e.turn<0,r=e.turn===2,i=cr.map(t=>z(`tag`,`$`+t,t,e.price===t)).join(``),a=W(`buy`,`入 1 張`,t.space>=1,1)+W(`buy`,`入 3 張`,t.space>=3,3)+(n?W(`refund`,`退 1 張`,t.stock):``),o=e.turn>0?`<p class="cf-news"><b>${t.event.title}</b>${e.turn===1?t.event.news:`最後一位客人喇，留意佢嘅預算。`}</p>`:``,s=n?t.stock?`開檔後可以改價，唔可以退貨。`:`記得留錢補貨。`:t.left?t.stock?e.price>t.budget?`每張最多 $${t.budget}。可以減價，或者留貨畀下次。`:`每張賣 $${e.price}，仲要交 ${t.left} 張。`:t.supply?`貨架空咗，補貨就可以再賣。`:`今日補唔到貨。可以同顧客講聲唔好意思，再繼續。`:`呢位同學買齊喇。`,c=r?`收檔睇結局`:`下一位`,l=t.left?`跳過餘下 ${t.left} 張 · ${c}`:c+` →`;return`<div class="cf-arcade cf-market">
    <div>${la(`書籤小店`)}${ro(e,t)}
      <p class="cf-note">收款 $${e.income} − 入貨 $${t.cost} · ${n?`未開檔`:ai(t.net)}</p>${o}
    </div>
    <div class="cf-panel">
      ${eo(t.supply?`入貨 · 每張 $3，最多放 8 張`:`供應商缺貨 · 今日冇得補貨`,a)}
      ${eo(`每張賣幾錢？`,i)}
      ${da(s)}
      <span class="cf-sr" data-cf-detail>${e.turn===1?t.event.title:``}現金 $${t.cash}，存貨 ${t.stock} 張，售出 ${t.sold} 張。${n?``:`第 ${e.turn+1} 位客人，仲想買 ${t.left} 張，每張最多 $${t.budget}。`}</span>
      ${n?W(`openShop`,`開檔招呼客人 →`,t.stock,``,`cf-main`):W(`sell`,t.left?`交 1 張 · 收 $${e.price}`:`已交齊`,t.canSell,``,`cf-main`)+W(r?`finish`:`customer`,l,!0,``,t.left?``:`cf-main`)}
    </div>
  </div>`}function ao(e){let t=li(e);if(!t){let t=Object.entries(ci).map(([t,n])=>{let[r,i]=U[t],a=e.projects[t]?.length;return z(`visit`,`<span class="cf-awning"></span>${F(i)}<b>${r}</b>
        <span>${n.task}</span>${a?`<small>繼續 · ${a}/3</small>`:``}`,t)}).join(``);return`<div class="cf-street">${la(`職業體驗街`)}
      <p>揀一檔試吓，轉檔會保留進度。</p>
      <div class="cf-stalls">${t}</div></div>`}let{task:n,tools:r,steps:i,focus:a,count:o}=t,[s,c]=U[e.role],l=Array.from({length:3},(e,t)=>{if(i[t]===void 0)return`<span class="cf-empty">${t+1}</span>`;let[n,,,a]=r[i[t]];return z(`remove`,`<span class="cf-sr">第 ${t+1} 格</span>${F(a)}<b>${n}</b><small>移走 ×</small>`,t)}).join(``),u=r.map(([e,,,t],n)=>W(`add`,F(t)+e,i.length<3,n)).join(``),d=i.length?`<p class="cf-news"><b>臨時消息　</b>${a[1]}</p>`:``,f=i.length?(o?a[2]:`可以試「${a[0]}」，或者交畀拍檔處理。`)+(i.length===3?`三格排好喇，可以睇結局。`:`再放一格啦！`):`放低第一張卡就有新消息。`;return`<div class="cf-arcade cf-work">
    <div>
      <div class="cf-work-title">${F(c)}<div>${la(s)}<p>${n}。</p></div></div>
      <div class="cf-project"><div class="cf-awning"></div>
        <div class="cf-slots">${l}</div>
        <p>已排 ${i.length} / 3 格</p>
        ${new Set(i).size>1?z(`rotate`,`將第一格搬到最後`,``,null,`class="cf-link"`):``}
      </div>${d}
    </div>
    <div class="cf-panel">
      ${eo(`揀工作卡，可重複`,u,`cf-jobs`)}
      ${da(f)}
      <span class="cf-sr" data-cf-detail>${i.length?a[1]:``}已排 ${i.length} 格。${i.map(e=>r[e][0]).join(`、`)}</span>
      ${ua(`開場睇結局 →`,i.length===3)}
      ${z(`leave`,`← 試其他職業`)}
    </div></div>`}function oo(e,t,n){let{title:r,text:i,icon:a,links:o}=e.end;return`<div class="cf-ending">
    <div class="cf-finale">${F(a)}</div>
    <p class="cf-kicker">今次結局</p>${la(r)}<p class="cf-result">${i}</p>
    ${t}
    ${na(o,n?`仲想試咩？`:`由遊戲睇工作同選科`,n)}
    <div class="cf-actions">${W(`draw`,`再抽一個任務 →`,!0,``,`cf-main`)}
      ${e.grade===3?z(`street`,`返體驗街`):``}
      ${z(`repeat`,e.grade===3?`同一檔再試`:`同一局再試`)}</div>
  </div>`}function so(e,t=``,n=null){let r=e.grade===1?no:e.grade===2?io:ao;return`<div data-cf-mission="${e.grade}" data-card="${e.card}">
    ${e.end?oo(e,t,n):r(e)}
    <div class="cf-mission-foot"><span>任務唔影響主線同印章。</span>${e.end?``:to()}</div>
  </div>`}var co={short:`短髮`,bob:`齊蔭`,bun:`丸子頭`,cat:`橘貓`},lo={light:`淺杏`,warm:`蜜糖`,deep:`深棕`},uo={lagoon:`湖水綠`,sun:`向日葵`,berry:`珊瑚紅`,sea:`海洋藍`},es={plain:`無配飾`,glasses:`眼鏡`,phones:`耳機`,cap:`鴨舌帽`},ts={face:co,tone:lo,coat:uo,extra:es},ns=()=>({face:`short`,tone:`warm`,coat:`lagoon`,extra:`plain`});function rs(e){let{face:t,tone:n,coat:r,extra:i}=e;return[co[t],t===`cat`?``:lo[n]+`膚色`,uo[r]+`外套`,es[i]].filter(Boolean).join(`、`)}function is(e,t=Math.random){let n={...e};for(let[r,i]of Object.entries(ts)){let a=Object.keys(i).filter(t=>t!==e[r]);(r!==`tone`||n.face!==`cat`)&&(n[r]=a[Math.floor(t()*a.length)])}return n}var G=[``,`中一`,`中二`,`中三`],K={studio:{year:1,name:`海報工房`,icon:`rocket`,gift:`飛天火箭`,prompt:`幫工房換旗，想路過嘅同學留意咩？`,choices:[[`火箭`,`火箭向上飛，好似邀請大家上樓睇展覽。`],[`小花`,`花旗同花圃嘅顏色呼應，喺花園都認得工房。`]]},garden:{year:1,mission:!0,name:`尋寶花園`,icon:`pond`,gift:`池邊蜻蜓`,prompt:`花園有動靜！想望吓邊度？`,choices:[[`望水面`,`蜻蜓點一點水，泛起一圈圈波紋。`],[`望樹頂`,`樹葉郁一郁，原來有隻雀仔匿咗喺度。`]]},fair:{year:2,name:`義賣廣場`,icon:`ticket`,gift:`彩色戲票`,prompt:`太陽曬到正，幫手揀個位放太陽傘。`,choices:[[`遮貨架`,`書本唔怕曬到褪色，等緊嘅同學可以去樹蔭。`],[`遮條隊`,`排隊嘅同學涼爽啲，貨架可以移入檔口。`]]},shop:{year:2,mission:!0,name:`書籤小店`,icon:`shop`,gift:`迷你小店`,prompt:`試吓擺三張書籤，點樣吸引人行近睇？`,choices:[[`並排擺`,`三張排開，同學一眼就比較到款式。`],[`扇形擺`,`扇形慳位，旁邊仲放到收錢箱。`]]},hall:{year:3,name:`活動中心`,icon:`ball`,gift:`活力籃球`,prompt:`仲有個空場，想點用？`,choices:[[`投籃場`,`掛起籃框！記住留位畀同學排隊同執波。`],[`小舞台`,`掛好咪高峰，幫樂隊試吓後排聽唔聽得清楚。`]]},street:{year:3,mission:!0,name:`職業街`,icon:`idea`,gift:`靈感燈泡`,prompt:`街角有個新攤位，試吓換招牌。`,choices:[[`畫筆`,`畫筆同顏料一出，路過嘅人就知道有設計工作可以試。`],[`機械人`,`有機械人做招牌，同學都想試吓寫指令。`]]}},as=Object.keys(K),os=(e,t=!1)=>as.find(n=>K[n].year===e&&!!K[n].mission===t),ss={both:[`換個角度`,`change`,`喺同一個地方試兩個玩法。`,`同一站嘅兩個小發現，你都試過喇。`,`studio`],campus:[`校園通`,`map`,`每幢建築物都有一張貼紙。`,`六個地方都留低咗你嘅足跡。`,`garden`],layout:[`我有我排`,`poster`,`掛起海報之前，試吓自己移動圖案或者標題。`,`你自己排好版面，再將海報掛出嚟。`,`studio`],lines:[`兩邊兼顧`,`clock`,`試吓分兩隊，令持票同取票嘅同學一輪就入到場。`,`你安排好兩條隊，所有同學都入到場。`,`fair`],switch:[`意外收穫`,`flower`,`活動滿額嗰陣，試吓換一個未揀過嘅攤位。`,`你用新活動代替滿額嘅一場，排好後備時間表。`,`hall`],replay:[`另一種可能`,`ice`,`同一年級嘅隨機任務，試吓玩出兩款結局。`,`你試過唔同做法，睇到兩個唔同嘅結局。`,`garden`]},cs=[[`garden`,`物歸原主`,`bot`,`帶一件失物返去。`],[`garden`,`雙份驚喜`,`ticket`,`今次帶兩件失物返去。`],[`garden`,`失物大團圓`,`map`,`搵齊三件失物再返站。`],[`shop`,`人人有份`,`shop`,`試吓滿足晒三位客人嘅訂單。`],[`shop`,`小店有盈餘`,`cash`,`試吓有盈餘，但未接晒全部訂單。`],[`shop`,`收支平衡`,`clock`,`試吓令收款同入貨費剛好一樣。`],[`shop`,`留貨再出發`,`change`,`試吓有賣出，但未收回所有入貨費。`],[`shop`,`下次再開檔`,`stop`,`如果今次冇賣出，下次可以點改？`],[`street`,`早有準備`,`idea`,`第一張工作卡啱啱好應付到消息，另外兩張試吓揀其他工作。`],[`street`,`靈活應變`,`art`,`收到消息後，揀一張對應嘅工作卡。`],[`street`,`拍檔支援`,`guitar`,`試吓交畀拍檔處理消息，你做其他工作。`],[`street`,`集中出擊`,`hoop`,`按消息重點，試吓重複安排同一張卡。`]],ls={stickers:`地圖貼紙`,cards:`結局卡`,badges:`隱藏徽章`},us=[...as.map(e=>({id:e,shelf:`stickers`,spot:e,name:K[e].gift,icon:K[e].icon,hint:`去`+K[e].name+`試一個小發現。`})),...cs.map(([e,t,n,r],i)=>({id:`end`+i,shelf:`cards`,spot:e,name:t,icon:n,hint:r})),...Object.entries(ss).map(([e,[t,n,r,i,a]])=>({id:e,shelf:`badges`,name:t,icon:n,hint:r,text:i,spot:a}))],q=e=>us.find(t=>t.id===e),ds=e=>us.filter(t=>t.shelf===e),J=(e,t)=>e.collection.has(t),ec=()=>({look:ns(),pin:``,at:``,collection:new Map,discoveries:new Map,interests:new Set});function Y(e,t,n=``){let r=!J(e,t);return e.collection.set(t,n||q(t).text),r?[t]:[]}function tc(e,t,n){if(!Object.hasOwn(K,t)||![0,1].includes(n))return[];let r=e.discoveries.get(t);e.discoveries.set(t,n);let i=Y(e,t,K[t].choices[n][1]);return r!==void 0&&n!==r&&i.push(...Y(e,`both`)),e.discoveries.size===as.length&&i.push(...Y(e,`campus`)),i}function nc(e,t){return t.phase===`stamp`?t.grade===1&&t.log.length===1&&t.positions?Y(e,`layout`):t.grade===2&&t.log.length===2&&t.queue===`split`&&!b(t.queue,t.helpers).left?Y(e,`lines`):t.grade===3&&t.log.length===3&&t.ids.some(e=>!t.first.ids.includes(e))?Y(e,`switch`):[]:[]}function rc(e,t){if(!t.end)return[];let n=os(t.grade,!0),r=us.find(e=>e.shelf===`cards`&&e.spot===n&&e.name===t.end.title);if(!r)return[];let i=Y(e,r.id,t.end.text);return ds(`cards`).some(t=>t.spot===n&&t.id!==r.id&&J(e,t.id))&&i.push(...Y(e,`replay`)),i}var ic=`#244b4b`,ac=`#fff8db`,X=`#f27959`,oc=`#4bb9b8`,sc=`#ffc552`,Z=(e,t)=>Array.from({length:e},(e,n)=>t(n)).join(``),Q=(e,t,n,r)=>`<use href="#cf-${e}" transform="translate(${t} ${n})scale(${r/64})"/>`,cc=(e,t,n,r)=>`<circle cx="${t}" cy="${n}" r="${r}" fill="${ac}"/>${Q(e,t-r*.8,n-r*.8,r*1.6)}`,$=(e,t,n=1)=>`<g transform="translate(${e} ${t})scale(${n})">
  <ellipse rx="16" ry="5" fill="#6bb976" stroke="none"/><path d="M0 0v-25" stroke="#976334" stroke-width="5"/>
  <path d="M-15-27Q-10-54 0-54Q10-54 16-27Q22-10 1-10Q-19-10-15-27Z" fill="#2da574"/>
  <path d="M-13-28Q-8-52 0-52Q6-47 6-32Q6-19-10-16Q-16-18-13-28" fill="#88cf69" stroke="none"/>
  <path d="M-7-37l3-6" stroke="#f3f5a6" stroke-width="3"/></g>`,lc=(e,t,n,r=15)=>Z(n,n=>`<g transform="translate(${e+n*(r+5)} ${t})">
  <rect width="${r}" height="17" rx="2" fill="#80d8df"/><path d="M3 12l8-9" stroke="#d6ffef" stroke-width="2"/>
  <path d="M-1 18h${r+2}"/></g>`),uc=(e,t,n,r)=>`<g transform="translate(${e} ${t})">
  <path d="M0 0l9-21h${n-18}l9 21Z" fill="${r}"/>
  ${Z(Math.floor((n-14)/11),e=>`<path d="M${10+11*e}-3l2-14" stroke="#fff1c5" opacity=".47"/>`)}
  <rect x="-2" y="-2" width="${n+4}" height="6" rx="2" fill="${ac}"/></g>`,dc=(e,t,n,r)=>`<g transform="translate(${e} ${t})">
  <path d="M0 0L9-19H${n-9}L${n} 0Z" fill="${ac}"/>
  ${Z(7,e=>{let t=n/7,i=e*t;return`<path d="M${i} 0L${9+e*(n-18)/7}-19h${(n-18)/7}L${i+t} 0v4q${-t/2} 9 ${-t} 0Z" fill="${e%2?ac:r}" stroke-width="1.5"/>`})}</g>`,el={studio:e=>`${$(22,92,.82)}
    <rect x="31" y="42" width="93" height="53" rx="3" fill="#ffd783"/>
    <path d="M31 77h93v18H31Z" fill="${X}"/>${lc(38,54,2)}
    <rect x="84" y="57" width="24" height="38" rx="2" fill="#268d89"/><path d="M90 78v6" stroke="#ffefab"/>
    ${uc(25,45,105,X)}
    <path d="M32 59h-9m0 0v26" stroke-width="4"/>${cc(`art`,27,77,18)}
    <path d="M114 26V5" stroke-width="3"/>
    <path d="M114 7h40l-4 14 4 14h-40Z" fill="${e===1?`#fff3a5`:`#d7f9f4`}"/>
    ${Q(e===1?`flower`:e===0?`rocket`:`art`,121,8,26)}
    <path d="M121 97l12-36 13 36M119 88h28" stroke="#835537" stroke-width="4"/>
    <rect x="119" y="65" width="29" height="22" rx="1" fill="#fff7dc"/>
    ${Q(e===1?`flower`:`rocket`,124,66,19)}`,garden:e=>`<ellipse cx="85" cy="77" rx="70" ry="26" fill="#88dde7"/>
    <path d="M37 87h16m23 8h19m24-10h9M52 74h41" stroke="#efffeb" stroke-width="3"/>
    ${$(32,72,1.03)}${$(49,69,.76)}${$(133,71,1.12)}
    <path d="M53 69Q83 46 113 69v7Q83 54 53 76Z" fill="#f9ad52"/>
    <path d="M56 66V52M82 57V43M109 66V52M52 57Q80 32 114 57" stroke="#b64f3c" stroke-width="4"/>
    <path d="M13 89Q7 74 18 86Q26 71 28 89M133 91q-3-16 9-3 8-21 11 3" fill="#99cf62"/>
    ${e===0?`${Q(`pond`,54,48,55)}<ellipse cx="81" cy="86" rx="27" ry="6" stroke="#f5ffff" stroke-width="2"/>`:Q(`flower`,30,69,22)}
    ${e===1?`<g transform="translate(85 26)">
      <path d="M-17 10Q-19-8 1-14Q25-22 17 3Q14 19-17 10L-27 6Z" fill="#ffdb66"/>
      <path d="M17-7L27-1L17 3Z" fill="${X}"/><circle cx="8" cy="-6" r="2" fill="${ic}"/>
      <path d="M-16 1q12-7 17 2-7 7-17-2" fill="#f8875e"/></g>`:Q(`flower`,119,70,24)}`,fair:e=>`<rect x="32" y="41" width="89" height="53" fill="#ffc155"/>
    <rect x="41" y="47" width="70" height="30" fill="#674437"/>
    <path d="M40 73l9-14 15 7v10m3 0V56h15v20m3 0V64h17v12" fill="#7ddcc8"/>
    <path d="M28 74h97v21H28Z" fill="${X}"/><path d="M27 75h99" stroke="#fff6dd" stroke-width="4"/>
    <path d="M76 25V4l24 6-24 9" fill="${X}"/>${dc(24,46,105,X)}
    ${cc(`ticket`,77,35,17)}${$(141,88,.73)}
    <g transform="translate(${e===0?38:135} 54) scale(${e===void 0?`.42 1`:1})">
     <path d="M0 0v42m-9 0H9" stroke-width="4"/>
     <path d="M-26 0q7-28 26-27Q19-28 26 0q-6 9-13 0-13 9-26 0-6 9-13 0" fill="${oc}"/>
     <path d="M-13 0Q-10-22 0-27Q10-22 13 0Q0 9-13 0Z" fill="${ac}"/></g>`,shop:e=>`${$(24,92,.8)}
    <rect x="32" y="30" width="101" height="65" rx="4" fill="#ffe19b"/>
    <rect x="43" y="47" width="78" height="34" fill="#664639"/>
    ${dc(26,44,114,`#28b398`)}
    <rect x="47" y="7" width="70" height="20" rx="5" fill="#f9fff1"/>
    <path d="M56 14h25m-18 6h12" stroke-width="3" stroke="#28958b"/>${Q(`flower`,86,2,30)}
    <rect x="28" y="77" width="109" height="18" rx="4" fill="#3ab9a4"/><path d="M29 79h106" stroke="#fff4d1" stroke-width="3"/>
    ${Z(3,t=>`<g transform="translate(${e===void 0?76+t*5:e===1?82:58+24*t} 88) rotate(${e===1?(t-1)*40:0})">
      <path d="M-10-32H10V5L0 0-10 5Z" fill="${[sc,`#ff998b`,`#a0dff3`][t]}"/>
      <circle cy="-24" r="2" fill="white"/><path d="M-4-16h8m-8 5h5" stroke-width="2.5"/></g>`)}
    ${e===1?Q(`cash`,117,71,31):Q(`flower`,126,77,23)}`,hall:e=>`<rect x="18" y="49" width="132" height="45" rx="2" fill="#ffd885"/>
    ${uc(13,49,142,`#5185aa`)}${lc(25,59,2,12)}${lc(113,59,2,12)}
    <path d="M55 95V27L84 8l29 19v68Z" fill="#fff3cc"/>
    <path d="M50 28L84 5l34 23" stroke-linecap="round" stroke="#bd5736" stroke-width="7"/>
    <rect x="66" y="61" width="35" height="34" rx="8" fill="#2c8c91"/>
    <path d="M84 64v30M28 85h22m66 0h21" stroke="#e9ae57" stroke-width="5"/>
    ${cc(e===1?`mic`:e===0?`ball`:`clock`,84,40,19)}
    ${e===1?Q(`music`,14,62,41)+Q(`drum`,110,66,39):e===0?Q(`hoop`,14,60,42)+Q(`ball`,117,78,26):$(18,95,.6)+$(144,95,.73)}`,street:e=>`<rect x="11" y="42" width="47" height="51" rx="3" fill="#fbaf88"/>
    ${uc(8,42,53,X)}${lc(17,52,2,13)}
    <rect x="105" y="34" width="47" height="60" rx="3" fill="#ffc45d"/>
    ${uc(103,35,52,`#349795`)}${lc(116,44,2,12)}
    <rect x="47" y="24" width="72" height="73" fill="#f8d792"/>
    <rect x="45" y="18" width="76" height="11" rx="3" fill="#368ea1"/>
    <rect x="57" y="54" width="52" height="39" fill="#95513e"/>
    ${dc(40,55,85,`#9a81d3`)}
    ${cc(e===0?`art`:e===1?`bot`:`idea`,82,26,22)}
    <path d="M47 83h72v14H47Z" fill="#4fc0a5"/>${$(23,94,.52)}${$(141,95,.64)}
    ${Q(e===0?`art`:e===1?`bot`:`guitar`,67,65,30)}`},tl=(e,t)=>`<svg class="cf-building" aria-hidden="true" viewBox="0 0 166 110" fill="none" stroke="${ic}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
  <ellipse cx="83" cy="94" rx="73" ry="11" fill="#21523d" opacity=".22" stroke="none"/>${el[e](t)}</svg>`;function nl(e){let t=e?2:3,n=e?3:2,r=t*200,i=n*190,a=Z(t,e=>`M${100+200*e} 80V${i-74}`)+Z(n,e=>`M0 ${104+e*190}H${r}`),o=Z(n-1,e=>`M-12 ${(e+1)*190}Q70 ${(e+1)*190-35} 99 ${(e+1)*190}T211 ${(e+1)*190}`);return`<svg viewBox="0 0 ${r} ${i}" preserveAspectRatio="none" class="cf-land ${e?`cf-tall`:`cf-wide`}" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <rect width="100%" height="100%" fill="#b9df91"/>
    <path d="M0 84Q95 40 191 51T401 46T616 51V0H0Z" fill="#74c681"/>
    ${Z(24,e=>`<ellipse cx="${(e*243+28)%r}" cy="${(e*59+74)%i}" rx="29" ry="14" fill="#9bd879"/>`)}
    <path d="M${r+3} ${i-133}q-55 30-47 67t-130 83" stroke="#fbefb8" stroke-width="66"/>
    <path d="M${r+3} ${i-133}q-55 30-47 67t-130 83" stroke="#77cdd7" stroke-width="48"/>
    <path d="M${r-25} ${i-98}q-24 28-21 46t-89 55" stroke="#daf8e4" stroke-width="4" stroke-dasharray="12 16"/>
    <path d="${o}" stroke="#76c674" stroke-width="35"/>
    <path d="${a}" stroke="#dcad65" stroke-width="34"/><path d="${a}" stroke="#ffe6a9" stroke-width="29"/>
    <path d="${a}" stroke="#fff8dc" stroke-dasharray="9 11" stroke-width="4"/>
    <g stroke="${ic}" stroke-width="2">
     ${Z(t,e=>$(e*200+8,69,1.35)+$(e*200+29,71,.87)+$(e*200+182,58,1.15))}
     ${Z(n-1,e=>Z(t,t=>$(200*t+9,193+190*e,1.23)+$(200*t+188,209+190*e,.79)+$(200*t+22,215+190*e,.93)))}
     ${Z(t-1,e=>$(e*200+40,i,.84)+$(e*200+19,i,1.18)+$(e*200+194,i-10,.78))}
    </g>
    ${Z(42,e=>`<g transform="translate(${(e*127+38)%r} ${(e*73+9)%i})"><circle r="3" fill="${e%2?`#fff2aa`:`#fff9e6`}"/><circle cx="6" cy="-4" r="2" fill="#fff9e7"/></g>`)}
  </svg>`}var rl=`#173d47`,il={light:`#ffdfbf`,warm:`#ecad7b`,deep:`#a6684d`},al={lagoon:[`#29b599`,`#0c776d`],sun:[`#ffbd3d`,`#dc791f`],berry:[`#f6806d`,`#bf4b49`],sea:[`#59aedb`,`#296f9a`]},ol={short:`#223e50`,bob:`#5e3f3e`,bun:`#393750`},sl={short:`<path d="M25 84Q12 58 29 41L21 31L44 30Q67 12 104 24Q127 22 136 46Q143 60 134 83L125 82L115 57Q100 58 84 43L89 58Q72 57 62 48L66 60Q53 61 48 56L35 83Z"/>
    <path d="M40 46l9-6m3 1l8-5" stroke="#65929c" stroke-width="5"/>`,bob:`<path d="M30 97Q16 88 20 60Q22 21 79 19Q134 17 140 59Q144 87 129 101L122 60L97 65L93 52L89 66H62L56 56L55 66L38 64L35 96Z"/>
    <path d="M38 48l8-8m-2 14 8-8" stroke="#ffdc64" stroke-width="5"/>`,bun:`<path d="M28 88Q14 82 19 66Q9 49 29 39Q32 19 55 24Q69 9 88 20Q107 11 118 32Q144 33 139 54Q157 73 131 92L123 71Q107 71 107 54Q84 60 78 44Q70 65 50 60Q47 74 36 74L35 91Z"/>
    <path d="M34 52Q39 42 45 45m19-10q8-7 15-3" stroke="#787192" stroke-width="5"/>`};function cl(e,t=``,n=!1){let{face:r,tone:i,extra:a,coat:o}=e,[s,c]=al[o],l=q(t);return`<svg aria-hidden="true" class="cf-avatar" viewBox="0 0 160 ${n?140:182}" stroke="${rl}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">
    ${n?``:`<path d="M20 174Q18 121 80 115Q142 121 140 174Z" fill="${s}"/>
      <path d="M44 174Q40 132 59 125M116 174Q120 132 101 125" stroke-width="15"/>
      <path d="M44 172Q40 132 59 125M116 172Q120 132 101 125" stroke="#f1b450" stroke-width="7"/>
      <path d="M80 144Q22 130 37 116Q80 92 123 116Q138 130 80 144Z" fill="${c}"/>
      <path d="M80 144V174M58 153v4m40-4v4" stroke-width="3"/><path d="M65 139v16m30-16v16" stroke="#fffce7" stroke-width="4"/>`}
    ${r===`cat`?`<path fill="#ffae49" d="M21 68L23 18Q26 11 47 27L56 34Q80 29 104 34L117 24Q134 10 137 18L140 69C164 151 -5 151 21 68Z"/>
    <path fill="#ff877a" stroke="none" d="M30 53l1-25 18 15ZM130 53l-1-25-18 15Z"/>
    <path d="M66 36l2 12m12-15v19m14-16-2 12" stroke-width="7" stroke="#d77834"/>
    <path d="M26 102Q42 114 60 102Q80 77 100 102Q118 114 134 102C120 139 40 139 26 102Z" fill="#fff6d9" stroke="none"/>
    <path d="M75 102h10l-5 5Z" fill="${rl}"/><path d="M80 107q-3 11-13 5m13-5q3 11 13 5M33 98L8 95m26 10-23 4m116-11 25-3m-26 10 23 4" fill="none"/>`:function(e,t){return`<g fill="${ol[e]}">
    ${e===`bob`?`<path d="M20 63Q19 112 11 120Q45 143 80 121Q117 143 149 120Q140 105 140 63Z"/>`:``}
    ${e===`bun`?`<circle cx="42" cy="28" r="23"/><circle cx="118" cy="28" r="23"/><path d="M22 29q14-8 25 1m70 0q12-8 22 0" stroke="#ffc44a" stroke-width="6"/>`:``}
    <path fill="${il[t]}" d="M28 77C20 11 138 10 132 77C149 73 153 103 131 102C124 145 34 145 29 102C8 102 9 74 28 77Z"/>
    ${sl[e]}
    <path d="M71 112q9 11 18 0" fill="none"/>
  </g>`}(r,i)}
    <g fill="${rl}" stroke="none">
      <ellipse cx="56" cy="86" rx="5.5" ry="8.5"/><ellipse cx="104" cy="86" rx="5.5" ry="8.5"/>
      <circle cx="58" cy="83" r="2" fill="white"/><circle cx="106" cy="83" r="2" fill="white"/>
      <g fill="#ef775f" opacity=".64"><ellipse cx="44" cy="101" rx="9" ry="4.5"/><ellipse cx="116" cy="101" rx="9" ry="4.5"/></g>
    </g>
    ${function(e,t,n){return e===`glasses`?`<g fill="none"><circle cx="56" cy="86" r="18"/><circle cx="104" cy="86" r="18"/><path d="M74 85q6-5 12 0M38 82l-9-4m93 4 9-4"/>
    <path d="M45 83l5-6m43 6 5-6" stroke="#fff9ea" stroke-width="3"/></g>`:e===`phones`?`<path d="M16 84Q10 14 80 14T144 84" fill="none" stroke-width="11"/>
    <path d="M16 77Q12 14 80 14T144 77" fill="none" stroke="#ffdb7c" stroke-width="4"/>
    <g fill="${n}"><rect x="8" y="71" width="24" height="40" rx="11"/><rect x="128" y="71" width="24" height="40" rx="11"/></g>
    <path d="M17 81v15m126-15v15" stroke="${t}" stroke-width="6"/>`:e===`cap`?`<g transform="rotate(-7 80 54)"><circle cx="78" cy="11" r="6" fill="#ffdf63"/>
    <path d="M23 54Q29 12 77 11Q126 10 135 54Z" fill="${t}"/>
    <path d="M50 51Q56 20 77 12Q96 19 101 51Z" fill="#fff6d2" stroke-width="2.2"/>
    <path d="M69 35l6 5 10-13" stroke="${n}" stroke-width="5" fill="none"/>
    <path d="M23 54Q78 43 137 52Q160 72 101 62L66 56L24 59Z" fill="${n}"/></g>`:``}(a,s,c)}
    ${!n&&l?`<circle cx="116" cy="152" r="21" fill="#fff9d1" stroke-width="3"/>
      <use href="#cf-${l.icon}" transform="translate(101 137)scale(.47)"/>`:``}
  </svg>`}var ll=(e,t,n)=>t===`face`?cl({...e,face:n,extra:`plain`},``,!0):t===`tone`||t===`coat`?`<i aria-hidden="true" style="background:${t===`tone`?il[n]:al[n][0]}"></i>`:``;function ul(e,t){let n=rs(e),r=Object.entries(ts).map(([t,n],r)=>{if(t===`tone`&&e.face===`cat`)return``;let i=[`角色`,`膚色`,`外套`,`配飾`][r];return`<div class="cf-variants" data-part="${t}" role="group" aria-label="${i}"><h4>${i}</h4>
      <div class="cf-options">${Object.entries(n).map(([n,r])=>z(`dress`,ll(e,t,n)+r,t+`-`+n,e[t]===n)).join(``)}</div></div>`}).join(``);return`<section class="cf-mirror">
    <div class="cf-portrait">
      <div role="img" aria-label="造型預覽，${n}">${cl(e,t)}</div>
      <p data-cf-feedback>${n}</p>
      ${t?`<small>已佩戴 · ${q(t).name}</small>`:``}
      ${z(`shuffle`,`隨機試穿 ↻`)}
    </div>
    <div class="cf-closet">${r}
      <p class="cf-note">三個年級共用。按「用呢個造型」先會換。</p>
      ${z(`applyLook`,`用呢個造型 ✓`,``,null,`class="cf-main"`)}
    </div></section>`}var dl=e=>`<h3 data-cf-title tabindex="-1">${e}</h3>`,eu=(e,t)=>`<span class="cf-patch cf-${e.shelf} ${t?``:`cf-mystery`}" aria-hidden="true">${t?F(e.icon):`?`}</span>`;function tu(e){let t=`換造型，而家係`+rs(e.look)+(e.pin?`，佩戴`+q(e.pin).name:``);return z(`wardrobe`,cl(e.look,e.pin)+`<span>換造型</span>`,``,null,`class="cf-look" aria-label="${t}"`)}function nu(e){return tu(e)+z(`album`,F(`ticket`)+`收藏冊`,``,null,`class="cf-pouch"`)}function ru(e){if(!e.length)return``;let t=e.map(q);return`<div class="cf-gains">${z(`album`,eu(t[0],!0)+`<span><b>新收藏</b>　${t.map(e=>e.name).join(`、`)}</span><span aria-hidden="true">→</span>`,t[0].id)}</div>`}function iu(e,t){let n=ds(t),r=q(e.pin),i=e.collection.size===us.length?`全部 ${us.length} 件都搵齊喇！`:n.every(t=>J(e,t.id))?ls[t]+`搵齊喇！`:{stickers:`每站玩「小發現」可攞一張貼紙。`,cards:`每種任務結局一張卡，各自保留最新故事。`,badges:`點問號睇提示，唔使集齊。`}[t];return`<div class="cf-album">
    <div class="cf-identity">${cl(e.look,e.pin)}<div>${dl(`我的收藏冊`)}
      ${r?`<p>已佩戴 · `+r.name+`</p>`:e.collection.size?`<p>揀一件扣喺外套。</p>`:``}</div></div>
    <div class="cf-tabs" role="group" aria-label="收藏種類">${Object.entries(ls).map(([n,r])=>{let i=ds(n);return z(`shelfType`,r+`<small>${i.filter(t=>J(e,t.id)).length} / ${i.length}</small>`,n,n===t)}).join(``)}</div>
    <p class="cf-note" data-cf-feedback>${i}</p>
    <div class="cf-case">${n.map((r,i)=>{let a=J(e,r.id),o=e.pin===r.id,s=a?r.name:r.shelf===`badges`?`神秘徽章 `+(i+1):K[r.spot].name+(t===`cards`?` `+(n.slice(0,i).filter(e=>e.spot===r.spot).length+1):``);return z(`inspect`,eu(r,a)+`<b>${s}</b><small>${o?`✓ 已佩戴`:a?`查看收藏`:`睇提示`}</small>`,r.id,null,`class="cf-piece${a?` is-found`:``}${o?` is-pinned`:``}"`)}).join(``)}</div>
    </div>`}function au(e,t){let n=q(t),r=J(e,t),a=e.pin===t,o=t===`campus`?ds(`stickers`).find(t=>!J(e,t.id))?.spot??n.spot:n.spot;return`<section class="cf-inspect">
    ${eu(n,r)}
    <p class="cf-kicker">${ls[n.shelf]} · ${r?`已收藏`:`提示`}</p>
    ${dl(r?n.name:`可以點樣搵到？`)}
    <p class="cf-result">${i(r?e.collection.get(t):n.hint)}</p>
    ${r?`<div class="cf-wearing">${cl(e.look,t)}
      <div><p data-cf-feedback>${a?`已佩戴 · `:`效果預覽 · `}${n.name}</p>
      ${z(`pin`,a?`放回收藏冊`:`扣喺外套`,t,a,`class="cf-main"`)}</div></div>`:``}
    <div class="cf-actions">${z(`locate`,`去`+K[o].name+` →`,o,null,r?``:`class="cf-main"`)}</div>
    </section>`}function ou(e){let t=null,n=null,r=`stickers`,i=``,a=()=>{let e=t;return t=null,n=null,i=``,{focus:e}};return{act:function(o,s){if(!t){if(o===`wardrobe`)n={...e.look};else if(o===`album`)(i=q(s)?.id??``)&&(r=q(i).shelf);else return null;return t=[o,s],{}}if(o===`returnToFair`)return a();if(n){if(o===`applyLook`)return e.look=n,{...a(),say:`已換造型。`+rs(e.look)};o===`shuffle`&&(n=is(n)),o===`dress`&&(n=function(e,t,n){return!Object.hasOwn(ts,t)||!Object.hasOwn(ts[t],n)||t===`tone`&&e.face===`cat`?e:{...e,[t]:n}}(n,...s.split(`-`)))}else if(o===`inspect`&&q(s))return i=s,{};else if(o===`showAlbum`){let e=[`inspect`,i];return i=``,{focus:e}}else if(o===`shelfType`&&Object.hasOwn(ls,s))r=s;else if(o===`pin`&&i===s&&function(e,t){return J(e,t)?(e.pin=e.pin===t?``:t,!0):!1}(e,s))return{focus:[o,s],say:(e.pin?`已佩戴`:`已放回收藏冊，`)+q(s).name};else if(o===`showMap`||o===`locate`)return a(),{map:!0,spot:s};return{focus:[o,s]}},page:function(){return t?`<div class="cf-toolbar cf-drawerbar">${z(`returnToFair`,`← `+(n?`取消`:`返回`))}${n?dl(`換個造型`):i?z(`showAlbum`,`全部收藏`):z(`showMap`,`自由探索 →`)}</div>`+(n?ul(n,e.pin):i?au(e,i):iu(e,r)):``},get open(){return!!t}}}var su=[``,`發現自己`,`體驗不同工作`,`選擇自己的路`],cu=[``,`設計海報、揀地點，再指揮機械人送貨。`,`試賣書籤、安排入場，再幫拍檔解決難題。`,`揀活動、排時間表，再為滿額嘅活動諗個後備方案。`];function lu(e,t){let n=e?.log.length??0;return`<div class="cf-journey">
    <ol>${u[t].map(([e,,t],r)=>`<li ${n===r?`aria-current="step"`:``}>
      ${r<n?lt(t):F(t)}
      <b>${e}</b><small>${r<n?`已過關`:r===n?`而家喺呢度`:`第 ${r+1} 關`}</small></li>`).join(``)}</ol>
  </div>`}function uu(e,t){let{name:n}=K[t],r=e.at===t,i=e.discoveries.get(t),a=i!==void 0,o=r?`<span class="cf-you">${cl(e.look,e.pin)}</span>`:``;return z(`travel`,`<span class="cf-building-frame">${tl(t,i)}${o}</span>
    <span class="cf-caption">${a?`<i aria-hidden="true">✓</i>`:``}${n}</span>`,t,r,`class="cf-place" aria-label="${n}，${G[K[t].year]}${K[t].mission?`隨機任務`:`主線`}${a?`，已有貼紙`:``}"`)}function du(e,t,n){let r=e.at,i=K[r],a=e.discoveries.get(r),o=i.year,u=t(o),d=i.mission?s[o]:su[o],f=u?c(u):`去`+K[os(o)].name,p=i.mission?l(u):f;return`<section class="cf-campus">
    <div class="cf-map-title">${dl(`自由探索`)}<span>地圖貼紙　${e.discoveries.size} / 6</span></div>
    <p>點建築物或按方向鍵換站，可跨年級。</p>
    <div class="cf-outing">
      <div class="cf-grounds" role="group" aria-label="校園六個地點">
        ${nl(!1)}${nl(!0)}${as.map(t=>uu(e,t)).join(``)}
      </div>
      <div class="cf-destination">
        <div class="cf-stop">${tl(r,a)}<h4>${i.name}</h4></div>
        <div class="cf-door"><b>${G[o]} · ${i.mission?`隨機任務`:`主線 3 關`}</b>
          ${z(i.mission?`mission`:`play`,`${p} · ${d} →`,``,null,`class="cf-main"`)}</div>
        <div class="cf-find">
          <p><b>小發現</b>　${i.prompt}</p>
          <div class="cf-options">${i.choices.map(([e],t)=>z(`observe`,e,t,a===t)).join(``)}</div>
          <p class="cf-response" data-cf-feedback>${a===void 0?`揀一個攞貼紙。`:i.choices[a][1]}</p>
          ${ru(n)}
        </div>
      </div>
    </div>
    <div class="cf-map-tools">
      ${z(`returnMap`,`↑ 返地圖`,``,null,`class="cf-link"`)}
      ${z(i.mission?`play`:`mission`,i.mission?G[o]+`主線 · `+f+` →`:G[o]+` · `+s[o]+` →`)}
      ${u&&!u.onlyMission?z(`restart`,`重新玩`+G[o]+`主線`,``,null,`class="cf-link"`):``}
    </div>
    <details class="cf-route"><summary>${G[o]} · 冒險地圖　${u?.log.length??0} / 3 關</summary>
      <p>${cu[o]}</p>${lu(u,o)}</details>
  </section>`}function ed(e,t,n){let r=as.indexOf(e);if(r<0)return e;let i=n?r%2:Math.floor(r/2),a=n?Math.floor(r/2):r%2,o=i+(t===`left`?-1:+(t===`right`)),s=a+(t===`up`?-1:+(t===`down`));return o<0||o>=(n?2:3)||s<0||s>=(n?3:2)?e:as[n?s*2+o:o*2+s]}function td(e,t){let n=e.querySelector(`.cf-you`);if(!n?.animate||matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let r=e.querySelector(`[data-cf=travel][data-value="${t}"]`)?.getBoundingClientRect();if(!r)return;let i=n.closest(`button`).getBoundingClientRect(),a=r.left-i.left,o=r.top-i.top;if(!a&&!o)return;let s=Math.abs(a)+Math.abs(o),c=Math.abs(a)/s,l=[{transform:`translate(${a}px,${o}px)`}];a&&o&&l.push({transform:`translate(0,${o}px)`,offset:c}),l.push({transform:`translate(0,0)`}),n.animate(l,{duration:Math.min(550,200+s*.65),easing:`ease-in-out`})}var nd=[``,`發現自己`,`體驗不同工作`,`選擇自己的路`],rd=[...e,{label:`其他選擇`,ids:[`apl`,`lang`]}],id=(e,t=``)=>`<h3 tabindex="-1" class="${t}" data-cf-title>${e}</h3>`,ad=(e,t,n=!0)=>z(e,t,``,null,`class="cf-main" ${n?``:`disabled`}`),od=e=>!e||e.onlyMission?`開始冒險`:e.phase===`done`?`重溫冒險`:`繼續冒險`,sd=()=>z(`restart`,`重新玩今個年級`,``,null,`class="cf-link"`),cd=(e,t)=>`<div class="cf-bubble"><span>${F(e===2?`partner`:`guide`)}</span><p>
  <b>${e===2?`阿朗`:`阿晴`}</b>　${t}</p></div>`,ld=e=>`<div class="cf-compare">
  <div><b>首選</b><p>${x(e.first)}</p></div>
  <div><b>後備</b><p>${x(e)}</p></div>
</div>`;function ud(e,t,n){let[r,,,i]=u[e.grade][e.log.length],{art:a,tools:o,outcome:s,cta:c,adjust:l=``}=function(e,t){let n={1:[un,dn,er],2:[tr,nr,rr],3:[ir,ar,ar]}[e.grade][e.log.length];return n===ar?ar(e,t):n(e)}(e,t);return`<div class="cf-stage" data-cf-level="${e.grade}-${e.log.length+1}">
    <div class="cf-mission">${id(r)}${cd(e.grade,i)}</div>
    <div class="cf-scene"><div class="cf-picture">${a}</div>${l}</div>
    <div class="cf-panel">${o}
      <p class="cf-response" data-cf-feedback>${n||s}</p>
      ${ad(`stamp`,c+` →`,ue(e))}
    </div>
  </div>`}function dd(e,t,n){return e.log[t].text+(!n&&e.grade===3&&t===2?`真正選科前，要向學校核對欄次同學額。`:``)}function ef(e,t,n){let r=e.log.length-1,[,i,a]=u[e.grade][r];return`<div class="cf-award">
    <div class="cf-reveal">${lt(a)}</div>
    <p class="cf-kicker">第 ${r+1} 關完成 · 護照已蓋章</p>${id(i)}
    <p class="cf-result">${dd(e,r,n)}</p>
    ${ru(t)}
    ${e.grade===3&&r===2?ld(e):``}
    <div class="cf-actions">${ad(`next`,r===2?`回顧今次冒險 →`:`下一關 · `+u[e.grade][r+1][0]+` →`)}
    ${z(`retry`,`今關再試一次`)}</div>
    ${na(ta(e,r),n?`仲想試咩？`:`呢關同咩工作、科目有關？`,n)}</div>`}function tf(e,t){return`<div class="cf-review">${id([``,`邊樣最好玩？`,`邊份工作想再試？`,`你最想保留邊個活動？`][e.grade])}
    ${e.grade===3?ld(e):`<div class="cf-recap">${e.log.slice(0,e.grade===2?2:3).map(({text:t},n)=>{let[r,,i]=u[e.grade][n];return`<div>${F(i)}<b>${r}</b><p>${t}</p></div>`}).join(``)}</div>`}
    <p>${e.grade===3&&!t?`選科時可以先諗一科想保留嘅科目，再核對其他科有冇撞堂。`:`冇標準答案。`}未決定都可以攞齊印章。</p>
    <div class="cf-options">${et(e).map((e,t)=>z(`reflect`,e,t)).join(``)}</div>
    </div>`}function nf(e,t,r,i,a){let o=t(e),c=t(r),l=[1,2,3].reduce((e,n)=>e+(t(n)?.earned??0),0),d=[...new Set(c?.log.flatMap(e=>e.ids)??[])],f=c?ea(c):[],p=c?.latest,m=o?.phase===`done`;return`<div class="cf-book">
    <div class="cf-bookhead">${id(`我的探索護照`)}<span>${l} / 9 枚印章</span></div>
    <div class="cf-pocketbar">${nu(i)}</div>
    <div class="cf-shelves">${[1,2,3].map(e=>{let n=t(e)?.earned??0,i=u[e].map(([,e,t],r)=>`<span class="cf-badge ${r>=n?`is-empty`:``}">
        ${lt(t)}<small>${e}</small><span class="cf-sr">${r<n?`已取得`:`未取得`}</span></span>`).join(``);return z(`shelf`,`<span>${G[e]} · ${nd[e]}</span><span class="cf-stamps">${i}</span>`,e,r===e)}).join(``)}</div>
    <div class="cf-journal">
      <h4>${G[r]} · ${c?.phase===`done`?`今局完成`:`活動紀錄`}</h4>
      ${c?.favorite?`<p class="cf-favorite">${c.favorite===`我仲未知道`?`我仲未知道 · 慢慢試，唔使急。`:`${r===3?`我想保留`:`我想再試`} · ${c.favorite}`}
      ${r===e?z(`rethink`,`改一改`,r):``}</p>`:``}
      ${p?`<p class="cf-last"><b>上次任務 · ${p.title}</b>${p.text}</p>`:``}
      ${na([...f,...p?.links??[],...d],a?`延伸活動`:`由活動認識工作同科目`,a)}
      ${d.length?`<div class="cf-diary">${c.log.map((e,t)=>`<p><b>${u[r][t][0]}</b>　${dd(c,t,a)}</p>`).join(``)}</div>
        ${a?``:`<p>相關科目只供探索，唔會替你揀科。</p>
        <div class="cf-options">${d.map(e=>z(`subject`,n[e]+` ↗`,e)).join(``)}</div>`}`:`<p>過咗第一關就有主線紀錄。</p>`}
      ${r===e?``:z(`locateYear`,`去`+G[r]+`嘅地圖 →`,r)}
      ${a?z(`interests`,`探索興趣 →`):z(`catalogue`,`查看全部 22 個選項 →`,``,null,`class="cf-link"`)}
    </div>
    <div class="cf-actions">${function(e,t){let n=e?.mission?.end?`重溫結局`:e?.mission?`繼續任務`:`隨機任務`;return z(`mission`,F(`ticket`)+n+` · `+s[t]+` →`,``,null,`class="cf-invite"`)}(o,e)}${m?ad(`restart`,`再玩一次 · `+G[e]):o&&!o.onlyMission?sd():``}</div>
    </div>`}function rf(e,r,a=!1){let o=t[e];return`<div class="cf-directory">${id(n[e])}
    <h4>會學啲咩？</h4><p>${i(o.learn)}</p>
    <h4>你可以試吓</h4><p>${i(o.tryIt)}</p>
    <p class="cf-response">開科、欄次同學額要問學校。</p>
    <a href="${i(o.url)}" rel="noopener noreferrer" target="_blank">查閱官方資料（另開分頁）↗</a>
    <div class="cf-actions">${a?z(`career`,`← 返回工作介紹`)+z(`back`,`返回活動`):z(`book`,`← 返回護照`)+z(`catalogue`,r?`返回全部選項`:`查看全部 22 個選項`)}</div></div>`}function af(e,t,n,r){let i=e?.log.length??0,a=n===`book`&&e?.phase!==`done`,o=n===`play`;return`<div class="cf-toolbar">
    ${n===`restart`?``:z(`map`,`地圖`)}
    <div class="cf-track">${n===`play`?tu(r):``}<strong>${G[t]}</strong><span aria-hidden="true">${[1,2,3].map(e=>`<i class="${e<=i?`cf-got`:``}">${e<=i?`✓`:e}</i>`).join(``)}</span>
    <span class="cf-sr">今局 3 關，已完成 ${i} 關</span></div>
    ${a?z(`play`,od(e)+` →`):o?z(`book`,`護照`+(e?.earned?` <small>`+e.earned+`/3</small>`:``)):``}
  </div>`}async function of(e,t){let n=e.querySelector(`[data-bot-art]`);if(!n?.animate||matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let r=t.path.map(e=>({transform:`translate(${46+81*(e%g.cols)}px, ${11+81*Math.floor(e/g.cols)}px)`}));await n.animate(r,{duration:250*t.moves.length,easing:`linear`}).finished.catch(()=>{})}function sf(e,{grade:t,mode:r,trip:i,shared:a,exploring:o=!1,getGame:s,rememberGame:c}){let l=o?i.interests:null,u=s(t),f=o&&r===`interests`?`interests`:r===`map`||r===`mission`?r:r===`book`||u?.phase===`done`?`book`:`play`,h=ou(i),g=0,_=[],v=``,y=t,re=``,ae=!1,b=!1,le=`book`,x=``,S=``,et=``,C=e.closest(`dialog`);e.innerHTML=`<svg width="0" height="0" aria-hidden="true" class="cf-defs"><defs>${Object.entries(ct).map(([e,t])=>`<g id="cf-${e}" fill="none" stroke="${A}" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round">${t}</g>`).join(``)}
    <linearGradient id="cf-sky" x2="0" y2="1"><stop stop-color="#a3e1ee"/><stop offset="1" stop-color="#f4fae1"/></linearGradient>
    <pattern id="cf-dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="4" cy="5" r="1.6" fill="#fffada" opacity=".53"/></pattern>
  </defs></svg><div class="cf-screen"></div>
    <div class="cf-foot"><span>重新載入或關閉分頁會清除所有遊戲紀錄。</span>
      ${a?`<button type="button" data-finish-shared>清除並交機</button>`:``}</div>
    <div class="cf-sr" role="status" data-cf-live aria-atomic="true"></div>`;let w=e.querySelector(`.cf-screen`),T=e.querySelector(`[data-cf-live]`),E=()=>c(u);w.addEventListener(`focusin`,e=>{if(!e.target.closest(`.cf-closet`))return;let t=w.querySelector(`.cf-portrait`);if(getComputedStyle(t).position!==`sticky`)return;let n=e.target.getBoundingClientRect(),r=t.getBoundingClientRect(),i=n.top-r.bottom-8;r.right>n.left&&i<0&&C.scrollBy({top:i,behavior:`instant`})});function nt(e){i.at=e||i.at||os(t),_=[],f=`map`}function it(){u||={...ne(t),onlyMission:!0},u.mission??=ur(t),u.inMission=!0,y=t,f=`mission`,E()}f===`map`?nt():f===`mission`?it():(f===`play`||f===`book`&&u)&&(u??=ne(t),f===`play`&&(u.onlyMission=!1,u.inMission=!1),E());function D(){return f===`interests`?ia(l):f===`activity`?function(e,t){let[,n,r,,i]=U[e],a=t.has(e);return`<div class="cf-directory cf-discovery">
    <div class="cf-work-title">${F(n)}${ra(r)}</div>
    <p class="cf-news">${i}</p>
    ${z(`interest`,a?`✓ 想再試`:`想再試`,e,a)}
  </div>`}(S,l):f===`mission`?so(u.mission,ru(_),l):f===`redeal`?`<div class="cf-review">${la(`換個隨機任務？`)}
    <p>會取代呢個年級今次任務嘅進度。主線、印章同上次結局會保留。</p>
    <div class="cf-actions">${W(`mission`,`繼續今次任務`,!0,``,`cf-main`)}${z(`draw`,`確認換任務`)}</div></div>`:f===`career`?aa(S):f===`sample`?ca(S,et):f===`read`?rf(S,!1,!0):f===`subject`?rf(re,ae):f===`catalogue`?`<div class="cf-directory">${id(`探索高中科目`)}
    <p>睇介紹唔會更改選科組合。</p>
    ${rd.map(({label:e,ids:t})=>`<h4>${e}</h4>
      <div class="cf-options">${t.map(e=>z(`subject`,n[e],e)).join(``)}</div>`).join(``)}
    ${z(`book`,`← 返回護照`)}</div>`:f===`book`?nf(t,s,y,i,l):f===`map`?du(i,s,_):f===`restart`?`<div class="cf-review">${id(`再玩一次`+G[t]+`？`)}
      <p>會換走主線嘅選擇同活動紀錄。已蓋嘅章、隨機任務、造型、收藏同其他年級嘅進度會保留。</p>
      <div class="cf-actions">${ad(le,`保留進度`)}${z(`again`,`確認重玩`)}</div></div>`:u.phase===`stamp`?ef(u,_,l):u.phase===`reflect`?tf(u,o):ud(u,v,``)}function O(e=null,n=``,r=null,a=!1,o=C.scrollTop){let s=f===`activity`?`<div class="cf-toolbar">${z(`back`,`← 返回`)}<b>興趣小挑戰</b></div>`:f===`interests`?`<div class="cf-toolbar">${z(`map`,`地圖`)}${z(`book`,`護照`)}</div>`:f===`map`?function(e){return`<div class="cf-toolbar cf-kit">${nu(e)}${z(`book`,`護照`)}</div>`}(i):[`mission`,`redeal`].includes(f)?function(e,t){return`<div class="cf-toolbar cf-gamebar">${z(`map`,`地圖`)}${z(`play`,`主線`)}
    <b>${e}<span> · 隨機任務</span></b>${t}${z(`book`,`護照`)}</div>`}(G[t],tu(i)):[`career`,`sample`,`read`].includes(f)?`<div class="cf-toolbar">${z(`back`,`← 返回活動`)}<b>工作與選科</b></div>`:af(u,t,f,i);w.innerHTML=h.open?h.page():s+D();let c=w.querySelector(`.cf-portrait`);c&&c.parentElement.style.setProperty(`--portrait-height`,c.offsetHeight+`px`),n&&(w.querySelector(`[data-cf-feedback]`).textContent=n);let l=w.querySelector(`[data-cf-title]`),d=(e,t)=>w.querySelector(`button[data-cf="${e}"][data-value="${t}"]`),p=r?d(...r):e&&d(e.dataset.cf,e.dataset.value);if(e||r){let t=w.querySelector(`[data-cf-feedback]`);T.textContent=(t?.textContent||``)+(w.querySelector(`[data-cf-detail]`)?.textContent||``),C.scrollTop=o;let i=w.querySelector(`[data-cf=stamp]:enabled,[data-cf=finish]:enabled`),s=p&&!p.disabled?p:i??w.querySelector(`[data-cf=move]:enabled,.cf-panel button:enabled`)??l;s.focus({preventScroll:!0});let u=C.getBoundingClientRect(),d=Math.max(u.top,C.querySelector(`.dialog-head`).getBoundingClientRect().bottom),f=s.getBoundingClientRect();if(c&&s.closest(`.cf-closet`)&&getComputedStyle(c).position===`sticky`){let e=c.getBoundingClientRect();e.right>f.left&&(d=Math.max(d,e.bottom))}if(a)return;(f.top<d||f.bottom>u.bottom)&&s.scrollIntoView({block:`nearest`,behavior:`instant`});let m=e?.dataset.cf,h=m===`walk`?w.querySelector(`.cf-maze`):[`move`,`piece`,`shift`].includes(m)?w.querySelector(`.cf-picture`):null;if(h&&s!==i){let e=h.getBoundingClientRect().top,t=d+4-e;t>0&&s.getBoundingClientRect().bottom+t<u.bottom-4&&C.scrollBy({top:-t,behavior:`instant`})}if(t&&r?.[0]!==`travel`&&![`change`,`piece`,`shift`,`restore`,`walk`].includes(m)&&(m!==`move`||n||s===i)){let e=(m===`observe`&&w.querySelector(`.cf-gains`)||t).getBoundingClientRect().bottom-u.bottom+12;e>0&&s.getBoundingClientRect().top-e>=d+6&&C.scrollBy({top:e,behavior:`instant`})}let g=w.querySelector(`.cf-toolbar button`)?.getBoundingClientRect();if(g&&g.top<d&&g.bottom>u.top){let e=g.bottom-u.top+4;s.getBoundingClientRect().top-e>d+4&&C.scrollBy({top:e,behavior:`instant`})}}else T.textContent=w.querySelector(`.cf-gains`)?.textContent??``,l.focus({preventScroll:!0}),C.scrollTop=0}let at=()=>!h.open&&f===`play`&&t===1&&u.phase===`play`&&!u.log.length?u:null;k(e,at,e=>{w.querySelector(`[data-cf-feedback]`).textContent=e,w.querySelector(`[data-cf=restore]`).disabled=!1,T.textContent=e}),e.addEventListener(`keydown`,e=>{if(b||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!w.contains(e.target))return;let n={ArrowLeft:`left`,ArrowUp:`up`,ArrowDown:`down`,ArrowRight:`right`}[e.key];if(!n||h.open)return;if(f===`map`&&e.target.matches(`[data-cf=travel]`)){e.preventDefault();let t=w.querySelector(`.cf-tall`).getBoundingClientRect().width>0,r=ed(e.target.dataset.value,n,t);r!==e.target.dataset.value&&j(r,!1);return}let r=f===`mission`&&t===1?`walk`:f===`play`&&t===1&&u.phase===`play`&&u.log.length===2?`move`:at()?.editing&&e.target.matches(`[data-cf=piece],[data-cf=shift]`)?`shift`:``,i=r&&w.querySelector(`[data-cf="${r}"][data-value="${n}"]:enabled`);i&&(e.preventDefault(),i.click())});function j(e,t,n=!1){if(!Object.hasOwn(K,e))return;let r=i.at;if(nt(e),O(null,``,[`travel`,e]),td(w,r),T.textContent=K[e].name+`。`+K[e].prompt,!t)return;let a=w.querySelector(`.cf-destination`);n&&a.querySelector(`.cf-main`).focus({preventScroll:!0});let o=C.getBoundingClientRect().bottom;a.querySelector(`.cf-options`).getBoundingClientRect().bottom>o&&a.scrollIntoView({block:`nearest`,behavior:`instant`})}function M(e,n){let{cf:r,value:a}=e.dataset,o=u.mission;if(t===3&&(r===`street`||r===`repeat`))return _=[],r===`street`?o.role=``:o.projects[o.role]=[],delete o.end,O();if(r===`draw`||r===`repeat`)return _=[],u.mission=r===`repeat`?dr(o):ur(t,o),f=`mission`,O();if(o.end)return;if(r===`redeal`)return f=`redeal`,O();if(r===`finish`){let e=[null,oi,si,di][t](o);return e?(o.end=e,u.latest=e,_=rc(i,o),O()):void 0}if(t===1)return O(e,ni(o,a),null,n);if(t===2){if(ii(o,{tag:`price`,buy:`buy`,refund:`return`,openShop:`open`,sell:`sell`,customer:`next`}[r],Number(a)),r===`openShop`||r===`customer`)return O();let t=ri(o),n=null;return r===`sell`&&!t.canSell&&(n=t.left&&t.space?[`buy`,`1`]:[o.turn===2?`finish`:`customer`,``]),r===`refund`&&!t.stock&&(n=[`buy`,`1`]),r===`buy`&&t.space<Number(a)&&(n=[`tag`,o.price]),O(e,``,n)}let s=o.role;return ui(o,r,[`add`,`remove`].includes(r)?Number(a):a),r===`visit`?O():r===`leave`?O(null,``,[`visit`,s]):O(e)}e.addEventListener(`click`,async n=>{let r=n.target.closest(`[data-cf-pin]`),a=r?w.querySelector(`button[data-cf="${r.dataset.cfPin}"][data-value="${r.dataset.value}"]`):n.target.closest(`button[data-cf]`);if(!a||a.disabled||b||!e.isConnected)return;let{cf:c,value:D}=a.dataset,k=Number(D),at=h.open,A=h.act(c,D);if(A)at||(g=C.scrollTop),A.map&&nt(A.spot||(f===`map`?i.at:os(t,f===`mission`))),O(null,``,A.focus,!1,h.open?C.scrollTop:g),A.say&&(T.textContent=A.say);else{if(c===`map`||c===`locateYear`)return nt(c===`locateYear`?os(k):os(t,f===`mission`||f===`redeal`)),O();if(f===`map`){if(c===`travel`)return j(D,!0,n.detail===0);if(c===`returnMap`){let e=w.querySelector(`[data-cf=travel][aria-pressed=true]`);e.focus({preventScroll:!0}),C.scrollTop=0,e.scrollIntoView({block:`nearest`,behavior:`instant`});return}if(c===`observe`){_=tc(i,i.at,k),O(a),T.textContent+=w.querySelector(`.cf-gains`)?.textContent??``;return}{let e=K[i.at].year;t!==e&&(t=e,u=s(e),v=``),y=e}}if([`play`,`mission`,`next`,`retry`,`book`,`restart`].includes(c)&&(_=[]),c===`mission`)it();else if(c===`connect`)x=f,S=D,et=S,f=o?`activity`:`career`;else if(c===`interests`&&o)f=`interests`;else if(c===`interest`&&f===`activity`){l.has(S)?l.delete(S):l.add(S),O(a),T.textContent=l.has(S)?`已加入「我想再試」。`:`已移出「我想再試」。`;return}else if(c===`sample`||c===`career`||c===`read`)f=c;else if(c===`elective`)return et=D,O(a);else if(c===`back`)return f=x,O(null,``,[`connect`,S]);else if(c===`play`)u??=ne(t),u.onlyMission=!1,u.inMission=!1,E(),y=t,f=u.phase===`done`?`book`:`play`;else if(c===`shelf`)return y=k,O(a);else if(c===`subject`)ae=f===`catalogue`,f=`subject`,re=D;else if(c===`book`||c===`catalogue`||c===`restart`){if(c===`catalogue`&&f===`subject`&&ae)return f=c,O(null,``,[`subject`,re]);c===`restart`&&(le=f),f=c}else if(f===`mission`||f===`redeal`)return M(a,!!r);else if(c===`again`)u={...ne(t,u.earned),mission:u.mission,latest:u.latest},E(),v=``,y=t,f=`play`;else if(c===`rethink`)u.phase=`reflect`,u.inMission=!1,f=`play`;else if(c===`next`){let e=u;e.phase===`stamp`&&(e.phase=e.log.length===3?`reflect`:`play`)}else if(c===`retry`){let e=u;e.phase===`stamp`&&(e.log.pop(),e.phase=`play`,e.grade===3&&e.log.length===1&&(e.first=null))}else if(c===`reflect`)tt(u,k),y=t,f=`book`;else if(c===`stamp`){if(!ue(u))return;if(t===1&&u.log.length===2){b=!0;try{await of(e,u)}finally{b=!1}if(!e.isConnected||!C.open)return}if(!de(u))return;_=nc(i,u),v=``}else{if(f!==`play`||u.phase!==`play`)return;let e=``,t;if(c===`motif`&&Object.hasOwn(d,D))u.motif=D;else if(c===`headline`)u.headline=k;else if(c===`layout`||c===`restore`)(function(e,t){e.center=t,delete e.positions,delete e.editing})(u,c===`layout`?D===`art`:u.center),c===`restore`&&(t=[`layout`,u.center?`art`:`text`]);else if(c===`piece`)u.editing=u.editing===D?``:D;else if(c===`shift`)e=rt(u,D);else if(c===`place`&&Object.hasOwn(p,D))D!==u.place&&(u.extra=``),u.place=D;else if(c===`extra`&&Object.hasOwn(m,D))u.extra=D;else if(c===`move`)e=ie(u,D);else if((c===`price`||c===`newPrice`)&&ee.includes(k))u[c]=k;else if(c===`sales`&&te.includes(k))u.sales=k;else if(c===`queue`||c===`newQueue`||c===`branch`)u[c]=D;else if(c===`helpers`||c===`newHelpers`)u[c]=k;else if(c===`event`)u.ids.length===3&&!u.ids.includes(D)&&(e=`已經揀咗三個，先按一個已揀嘅活動取消，再揀新活動。`),oe(u,D);else if(c===`slot`){let[e,t]=D.split(`-`);u.ids.includes(e)&&ce(u,e).includes(t)&&(u.blocks[e]=t),v=``}else if(c===`change`)v=D===v?``:D;else if(c===`swap`){let[e,n]=D.split(`-`);se(u,e,n),v=``,t=[`change`,n]}return O(a,e,t,!!r)}O()}}),O()}export{ec as newTrip,sf as renderFair};