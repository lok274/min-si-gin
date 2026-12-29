import {directions,events,eventSlots,extras,fullSession,grid,headlines,itinerary,
  motifs,places,prices,queues,ready,sales,shop,times} from "./fair-game.js";
import {campusArt,icon,poster,mapScene,robotBoard,shopBoard,gateBoard,eventBoard,timeBoard} from "./fair-art.js";

// Actions and values are internal identifiers. No free-text inputs on the boards.
export const button=(key,label,value="",pressed=null,attrs="")=>
  `<button type="button" data-cf="${key}" data-value="${value}"${pressed===null?"":` aria-pressed="${pressed}"`} ${attrs}>${label}</button>`;
const group=(title,html,cls="")=>`<div role="group" aria-label="${title}" class="cf-group">
  <h4>${title}</h4><div class="cf-options ${cls}">${html}</div></div>`;
const row=(key,options,active)=>options.map(([id,label])=>button(key,label,id,active===id)).join("");
const optionList=(key,entries,current)=>row(key,Object.entries(entries),current);
const name=id=>events[id][0];

function design(g){
  const editor=g.editing?group("逐步移動"+(g.editing==="art"?"圖案":"標題"),Object.entries(directions)
    .map(([key,[,,name,symbol]])=>button("shift",symbol,key,null,`aria-label="向${name}移"`)).join(""),"cf-controls"):"";
  const adjust=g.motif||g.headline!==null?`<div class="cf-adjust"><p>拖動海報上嘅圖案或標題，或者揀一件用方向鍵移。</p>
    <div class="cf-options">${g.motif?button("piece","移圖案","art",g.editing==="art"):""}
    ${g.headline!==null?button("piece","移標題","text",g.editing==="text"):""}
    ${button("restore","還原位置","",null,g.positions?"":"disabled")}</div>${editor}</div>`:"";
  const tools=group("揀一個圖案",optionList("motif",Object.fromEntries(Object.entries(motifs)
    .map(([id,label])=>[id,icon(id)+label])),g.motif),"cf-motifs")+
    group("配一句標題",row("headline",headlines.map((t,i)=>[i,t]),g.headline))+
    group("試吓改版面",row("layout",[["art","圖案搶眼"],["text","標題搶眼"]],g.center?"art":"text"));
  const outcome=!g.motif?"先揀圖案，再配標題。可以隨時換。":
    g.headline===null?`揀咗${motifs[g.motif]}，再揀一句標題。`:
    `${motifs[g.motif]}配「${headlines[g.headline]}」。${g.center?"大圖吸引同學行近睇。":"大字方便遠處嘅同學睇清楚。"}`;
  return {art:poster(g),adjust,tools,outcome,cta:"掛起海報"};
}

function locate(g){
  const item=places[g.place], used=extras[g.extra];
  const tools=group("喺邊度開檔？",row("place",Object.entries(places).map(([id,p],i)=>
    [id,`<b>${"ABC"[i]}</b> ${p.name}`]),g.place))+
    (item?group("帶一樣裝備",optionList("extra",extras,g.extra)):"");
  const outcome=!item?"A 喺校門邊，B 有樹蔭，C 靠近操場。揀一個試吓。":
    ready(g)?item.effect:!used?item.hint:`${used}可以留番下次用。${item.hint}試吓「${extras[item.need]}」。`;
  return {art:mapScene(g),tools,outcome,cta:"喺呢度開檔"};
}

function routeBot(g){
  const pos=g.path.at(-1),{name:destination,target}=places[g.place];
  const spot=id=>`第 ${Math.floor(id/grid.cols)+1} 行第 ${id%grid.cols+1} 格`;
  const arrows=Object.entries(directions).map(([key,[,,label,symbol]])=>button("move",symbol,key,null,
    `aria-label="向${label}一步" ${g.moves.length>=12||pos===target?"disabled":""}`)).join("");
  const tools=`<p class="cf-sr">地圖有 ${grid.rows} 行，每行 ${grid.cols} 格。樹喺${grid.blocked.map(spot).join("、")}。</p>`+
    group("按方向鍵或點相鄰虛線格",arrows,"cf-controls")+
    `<div class="cf-sequence"><span aria-hidden="true">${g.moves.map(d=>directions[d][3]).join(" ")||"…"} </span>
    <span class="cf-sr">${g.moves.map(d=>directions[d][2]).join("、")}</span>${g.moves.length} / 12 步</div>
    <div class="cf-options cf-subtools">
    ${button("move","退一步","undo",null,g.moves.length?"":"disabled")}
    ${button("move","清空","reset",null,g.moves.length?"":"disabled")}
    ${button("move","提示一步","hint",null,g.moves.length>=12||pos===target?"disabled":"")}</div>`;
  const outcome=pos===target?`已排到${destination}，按「出發」睇機械人送海報！`:
    g.moves.length>=12?"指令卡放滿喇。退一步或清空再試。":
    `你喺${spot(pos)}。${destination}喺${spot(target)}。避開樹，或者用「提示一步」。`;
  return {art:robotBoard(g),tools,outcome,cta:"出發"};
}

function priceBoard(g,challenge=false){
  const price=challenge?g.newPrice:g.price, sold=challenge?24:g.sales, cost=challenge?150:120;
  const result=price?shop(price,sold,cost):null;
  const tools=group("每張賣幾錢？",row(challenge?"newPrice":"price",prices.map(p=>[p,"$"+p]),price),"cf-prices")+
    (challenge?"":group("假設今日賣出…",row("sales",sales.map(n=>[n,n+" 張"]),sold)));
  let outcome="先揀一個售價，睇吓要賣幾多張。";
  if(price){
    const {needed,income,balance}=result;
    const delta=balance===0?"剛好回本。":balance>0?`多出 $${balance}。`:`仲差 $${-balance}。`;
    const target=needed>30?`要賣 ${needed} 張先回本，但得 30 張。`:`賣 ${needed} 張回本。`;
    outcome=target+(sold?`賣 ${sold} 張收到 $${income}，${delta}`:"再揀試賣數量。");
    if(challenge&&balance<0)outcome+="加少少價再試吓。";
  }
  return {art:shopBoard(g,result,challenge),tools,outcome,cta:challenge?"確定新售價":"用呢個價"};
}

function ticketBoard(g,rush=false){
  const mode=rush?g.newQueue:g.queue,helpers=rush?g.newHelpers:g.helpers;
  const q=queues(mode,helpers,rush);
  const tools=group("揀一種排隊方法",row(rush?"newQueue":"queue",[["single","排一隊"],["split","分兩隊"]],mode))+
    `<p class="cf-note">排一隊，每位幫手一輪處理 3 人。分兩隊，每位處理 4 人，只顧自己嗰隊。</p>`+
    (mode==="split"?group("分配幫手 · 持票 / 取票",row(rush?"newHelpers":"helpers",Array.from({length:q.staff-1},(_,i)=>
      [i+1,`${i+1} 人 / ${q.staff-i-1} 人`]),helpers)):"");
  const result=mode==="split"?`持票區有 ${q.tickets} 位等緊，取票區有 ${q.walkIn} 位等緊。`:
    `${q.staff} 位幫手一輪處理 ${q.staff*3} 位，剩低 ${q.left} 位。`;
  const outcome=!mode?"點一下就會試行一輪。可以改安排，睇吓條隊點變。":
    q.left?result+(rush?"試吓分兩隊，每隊兩位幫手。":"可以再試另一個安排。"):`${q.people} 位同學一輪就入晒場，兩邊都唔使等！`;
  return {art:gateBoard(mode,q),tools,outcome,cta:rush?"安排好喇":"確定入場安排"};
}

function surprise(g){
  const options=group("你想處理邊一件？",row("branch",[["cost","印費加價"],["rush","人流急增"]],g.branch));
  if(!g.branch)return {art:`<img class="cf-banner" src="${campusArt}" alt="">`,tools:options,outcome:"揀定一邊之後，都可以換去另一邊試。",cta:"完成挑戰"};
  const cost=g.branch==="cost";
  const before=cost?`原價每張 $${g.price}，而家成本升到 $150。只賣到 24 張，點樣先回到本？`:
    `頭先${g.queue==="single"?"排一隊":"分兩隊"}。而家持票、即場取票各 8 位，點分配 4 位幫手先可以一輪入晒場？`;
  const board=cost?priceBoard(g,true):ticketBoard(g,true);
  return {...board,tools:options+`<p class="cf-news">${before}</p>`+board.tools};
}

function choose(g){
  const info=Object.entries(events).map(([id,[title,key]])=>
    button("event",icon(key)+title,id,g.ids.includes(id))).join("");
  const tools=group(`揀你想玩嘅活動 · ${g.ids.length} / 3`,info,"cf-booths");
  const outcome=!g.ids.length?"任揀兩至三個。再按同一個就可以取消。":
    `已揀${g.ids.map(name).join("、")}。`+(g.ids.length===1?"再揀一個啦！":g.ids.length===3?"想換就先取消一個。":"可以去排時間，或者再揀多一個。");
  return {art:eventBoard(g),tools,outcome,cta:"試排時間"};
}

function schedule(g,swap){
  const full=fullSession(g);
  const clashes=Object.keys(times).filter(t=>g.ids.filter(id=>g.blocks[id]===t).length>1);
  const rows=g.ids.map(id=>{
    const choices=eventSlots(g,id).map(t=>button("slot",times[t],id+"-"+t,g.blocks[id]===t,`aria-label="${name(id)} ${times[t]}"`)).join("");
    const replacements=swap===id?`<div class="cf-options cf-subtools">${Object.keys(events).filter(k=>!g.ids.includes(k))
      .map(k=>button("swap",name(k),id+"-"+k)).join("")}</div>`:"";
    return `<div class="cf-period" role="group" aria-label="${name(id)}">
      <h4>${icon(events[id][1])}${name(id)}
      ${button("change",swap===id?"收起":"換活動",id,null,`aria-expanded="${swap===id}" aria-label="${swap===id?"收起":"換活動"} · ${name(id)}"`)}</h4>
      ${replacements}<div class="cf-options cf-hours">${choices}</div></div>`;
  }).join("");
  const intro=full?`<p class="cf-news">${name(full)} ${times[g.first.blocks[full]]} 滿額，另加開 14:00 場。</p>`:"";
  const tools=intro+rows;
  const outcome=ready(g)?"時間冇重疊！"+itinerary(g)+"。":
    full&&g.blocks[full]===g.first.blocks[full]?`試吓將${name(full)}改到 14:00，或者換走佢。`:
    clashes.length?`${times[clashes[0]]} 有兩個或以上活動，將其中一個改到空檔啦。`:"揀另一個可用時段。";
  return {art:timeBoard(g),tools,outcome,cta:full?"比較兩個方案":"保留首選時間表"};
}

export function boardFor(g,swap){
  const boards={1:[design,locate,routeBot],2:[priceBoard,ticketBoard,surprise],3:[choose,schedule,schedule]};
  const view=boards[g.grade][g.log.length];
  return view===schedule?schedule(g,swap):view(g);
}
