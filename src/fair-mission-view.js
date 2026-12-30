import {button} from "./fair-boards.js";
import {icon} from "./fair-art.js";
import {directions,stepTo} from "./fair-game.js";
import {hunt,location,till,startCash,priceTags,unitCost,cashText} from "./fair-missions.js";
import {workbenches,connections,workshop,activityStory} from "./fair-work.js";
import {bridges} from "./fair-discovery.js";
import {missionTitle} from "./study-entry.js";

const heading=text=>`<h3 data-cf-title tabindex="-1">${text}</h3>`;
const action=(key,text,enabled=true,value="",cls="")=>button(key,text,value,null,`class="${cls}" ${enabled?"":"disabled"}`);
const finish=(text,enabled)=>action("finish",text,enabled,"","cf-main");
const feedback=text=>`<p class="cf-response" data-cf-feedback>${text}</p>`;
const tools=(title,buttons,cls="")=>`<div><h4>${title}</h4><div class="cf-options ${cls}">${buttons}</div></div>`;
const changeButton=()=>button("redeal","換個任務","",null,'class="cf-link"');
export function invitation(g,grade,choosing=false){
  const label=g?.mission?.end?"重溫結局":g?.mission?"繼續任務":"隨機任務";
  return button("mission",icon("ticket")+label+" · "+missionTitle(grade,choosing)+" →","",null,'class="cf-invite"');
}

function treasure(m){
  const {board,pos,found,hidden,home,complete}=hunt(m);
  const controls=Object.entries(directions).map(([d,[,,name,symbol]])=>
    button("walk",symbol,d,null,`aria-label="向${name}行一步"`)).join("");
  const move=Object.fromEntries(Object.keys(directions).map(d=>[stepTo(pos,d,board),d]));
  const tiles=Array.from({length:board.rows*board.cols},(_,i)=>{
    const wall=board.blocked.includes(i),goal=i===board.goal;
    const kind=wall?"tree":goal?"return":hidden.includes(i)?"hidden":m.path.includes(i)?"visited":"open";
    const sprite=i===pos?icon("bot"):wall?icon("tree"):goal?icon("shop"):hidden.includes(i)?"?":m.path.includes(i)?"•":"";
    const d=move[i];
    return `<span class="cf-tile cf-${kind} ${i===pos?"cf-here":""}" ${d?`data-cf-pin="walk" data-value="${d}"`:""}>
      ${sprite}${d?`<b>${directions[d][3]}</b>`:""}</span>`;
  }).join("");
  const guide=complete?(hidden.length?"到站喇！可以交還，或者繼續搵。":"搵齊喇！可以交還。"):
    found.length?"送去失物站（小店）"+(hidden.length?"，或者繼續搵問號。":"。"):
    home?"呢度係失物站，先去問號格搵失物。":"點隔籬嘅箭嘴，去問號格搵失物。";
  const status=`你喺${location(pos)}。${guide}`;
  return `<div class="cf-arcade cf-hunt">
    <div>${heading(board.name)}<p>搵到一件就可以交還。</p>
      <div class="cf-maze" aria-hidden="true">${tiles}</div>
      <div class="cf-legend"><span><b>?</b> 藏寶格</span><span>${icon("shop")} 失物站</span><span>${icon("tree")} 唔通行</span></div>
      <p class="cf-sr">地圖四行五列。樹喺${board.blocked.map(location).join("、")}。失物站喺${location(board.goal)}。</p>
    </div>
    <div class="cf-panel">
      <div class="cf-pocket">${icon("map")}<span>已搵到 ${found.length} / 3 件<b>${found.join("、")||"背囊仲有位"}</b></span></div>
      ${tools("用方向鍵帶機械人行",controls,"cf-controls")}
      <div class="cf-options cf-subtools">
        ${action("walk","退一步",m.path.length>1,"undo")}
        ${action("walk","重新搵",m.path.length>1,"reset")}
        ${action("walk",found.length?"回站一步":"提示一步",!complete,"hint")}
        ${found.length&&hidden.length?action("walk","尋寶一步",true,"find"):""}</div>
      ${feedback(status)}
      <span class="cf-sr" data-cf-detail>${found.length?"背囊有"+found.join("、"):"背囊係空嘅"}。${hidden.length?"問號喺"+hidden.map(location).join("、"):""}</span>
      ${finish("交還失物 →",complete)}
    </div>
  </div>`;
}

function shopFront(m,t){
  const before=m.turn<0;
  const customer=before?`本錢 $${startCash}，先入貨，再招呼三位客人。`:
    `第 ${m.turn+1} / 3 位 · ${!t.left?"收到喇，唔該晒！":`仲想買 ${t.left} 張，每張最多 $${t.budget}。`}`;
  const shelf=Array.from({length:8},(_,i)=>`<span>${i<t.stock?icon(["rocket","flower","ice"][i%3]):""}</span>`).join("");
  return `<div class="cf-shopfront">
    <div class="cf-awning"></div>
    <div class="cf-customer">${icon(m.turn%2?"partner":"guide")}<b>${customer}</b></div>
    <div class="cf-stock" aria-hidden="true">${shelf}</div>
    <div class="cf-counter"><span>現金<b>$${t.cash}</b></span><span>存貨<b>${t.stock} 張</b></span><span>已售<b>${t.sold} 張</b></span></div>
  </div>`;
}
function market(m){
  const t=till(m),before=m.turn<0,last=m.turn===2;
  const prices=priceTags.map(n=>button("tag","$"+n,n,m.price===n)).join("");
  const purchase=action("buy","入 1 張",t.space>=1,1)+action("buy","入 3 張",t.space>=3,3)+
    (before?action("refund","退 1 張",t.stock):"");
  const news=m.turn>0?`<p class="cf-news"><b>${t.event.title}</b>${m.turn===1?t.event.news:"最後一位客人喇，留意佢嘅預算。"}</p>`:"";
  const hint=before?(t.stock?"開檔後可以改價，唔可以退貨。":"記得留錢補貨。"):
    !t.left?"呢位同學買齊喇。":!t.stock?(t.supply?"貨架空咗，補貨就可以再賣。":"今日補唔到貨。可以同顧客講聲唔好意思，再繼續。"):
    m.price>t.budget?`每張最多 $${t.budget}。可以減價，或者留貨畀下次。`:
    `每張賣 $${m.price}，仲要交 ${t.left} 張。`;
  const next=last?"收檔睇結局":"下一位";
  const label=t.left?`跳過餘下 ${t.left} 張 · ${next}`:next+" →";
  return `<div class="cf-arcade cf-market">
    <div>${heading("書籤小店")}${shopFront(m,t)}
      <p class="cf-note">收款 $${m.income} − 入貨 $${t.cost} · ${before?"未開檔":cashText(t.net)}</p>${news}
    </div>
    <div class="cf-panel">
      ${tools(t.supply?`入貨 · 每張 $${unitCost}，最多放 8 張`:"供應商缺貨 · 今日冇得補貨",purchase)}
      ${tools("每張賣幾錢？",prices)}
      ${feedback(hint)}
      <span class="cf-sr" data-cf-detail>${m.turn===1?t.event.title:""}現金 $${t.cash}，存貨 ${t.stock} 張，售出 ${t.sold} 張。${before?"":`第 ${m.turn+1} 位客人，仲想買 ${t.left} 張，每張最多 $${t.budget}。`}</span>
      ${before?action("openShop","開檔招呼客人 →",t.stock,"","cf-main"):
        action("sell",t.left?`交 1 張 · 收 $${m.price}`:"已交齊",t.canSell,"","cf-main")+
        action(last?"finish":"customer",label,true,"",t.left?"":"cf-main")}
    </div>
  </div>`;
}
function workStreet(m,choosing){
  const w=workshop(m);
  if(!w){
    const stalls=Object.entries(workbenches).map(([id,job])=>{
      const [role,symbol,activity]=connections[id],count=m.projects[id]?.length;
      return button("visit",`<span class="cf-awning"></span>${icon(symbol)}<b>${choosing?activity:role}</b>
        <span>${job.task}</span>${count?`<small>繼續 · ${count}/3</small>`:""}`,id);
    }).join("");
    return `<div class="cf-street">${heading(missionTitle(3,choosing))}
      <p>揀一檔試吓，轉檔會保留進度。</p>
      <div class="cf-stalls">${stalls}</div></div>`;
  }
  const {task,tools:items,steps,focus,count}=w;
  const [job,symbol,activity]=connections[m.role];
  const cards=Array.from({length:3},(_,i)=>{
    if(steps[i]===undefined)return `<span class="cf-empty">${i+1}</span>`;
    const [label,,,picture]=items[steps[i]];
    return button("remove",`<span class="cf-sr">第 ${i+1} 格</span>${icon(picture)}<b>${label}</b><small>移走 ×</small>`,i);
  }).join("");
  const buttons=items.map(([label,,,pic],i)=>action("add",icon(pic)+label,steps.length<3,i)).join("");
  const incident=steps.length?`<p class="cf-news"><b>臨時消息　</b>${focus[1]}</p>`:"";
  const result=!steps.length?"放低第一張卡就有新消息。":
    (count?focus[2]:`可以試「${focus[0]}」，或者交畀拍檔處理。`)+(steps.length===3?"三格排好喇，可以睇結局。":"再放一格啦！");
  return `<div class="cf-arcade cf-work">
    <div>
      <div class="cf-work-title">${icon(symbol)}<div>${heading(choosing?activity:job)}<p>${task}。</p></div></div>
      <div class="cf-project"><div class="cf-awning"></div>
        <div class="cf-slots">${cards}</div>
        <p>已排 ${steps.length} / 3 格</p>
        ${new Set(steps).size>1?button("rotate","將第一格搬到最後","",null,'class="cf-link"'):""}
      </div>${incident}
    </div>
    <div class="cf-panel">
      ${tools(choosing?"揀活動卡，可重複":"揀工作卡，可重複",buttons,"cf-jobs")}
      ${feedback(result)}
      <span class="cf-sr" data-cf-detail>${steps.length?focus[1]:""}已排 ${steps.length} 格。${steps.map(i=>items[i][0]).join("、")}</span>
      ${finish("開場睇結局 →",steps.length===3)}
      ${button("leave",choosing?"← 試其他活動":"← 試其他職業")}
    </div></div>`;
}
function ending(m,notice,saved,choosing){
  const {title,text,icon:symbol,links}=m.end;
  return `<div class="cf-ending">
    <div class="cf-finale">${icon(symbol)}</div>
    <p class="cf-kicker">今次結局</p>${heading(title)}<p class="cf-result">${choosing?activityStory(text):text}</p>
    ${notice}
    ${bridges(links,saved?"仲想試咩？":"由遊戲睇工作同選科",saved)}
    <div class="cf-actions">${action("draw","再抽一個任務 →",true,"","cf-main")}
      ${m.grade===3?button("street","返體驗街"):""}
      ${button("repeat",m.grade===3?"同一檔再試":"同一局再試")}</div>
  </div>`;
}
export function missionScreen(m,notice="",saved=null,choosing=false){
  const board=m.grade===1?treasure:m.grade===2?market:workStreet;
  return `<div data-cf-mission="${m.grade}" data-card="${m.card}">
    ${m.end?ending(m,notice,saved,choosing):board(m,choosing)}
    <div class="cf-mission-foot"><span>任務唔影響主線同印章。</span>${m.end?"":changeButton()}</div>
  </div>`;
}
export function missionBar(label,profile){
  return `<div class="cf-toolbar cf-gamebar">${button("map","地圖")}${button("play","主線")}
    <b>${label}<span> · 隨機任務</span></b>${profile}${button("book","護照")}</div>`;
}
export function confirmNew(){
  return `<div class="cf-review">${heading("換個隨機任務？")}
    <p>會取代呢個年級今次任務嘅進度。主線、印章同上次結局會保留。</p>
    <div class="cf-actions">${action("mission","繼續今次任務",true,"","cf-main")}${button("draw","確認換任務")}</div></div>`;
}
