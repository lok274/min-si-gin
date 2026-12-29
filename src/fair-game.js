// One small in-memory game per year. No references to the pupil's real plans,
// school, scores, interview or saved portfolio. Only the clash checker is shared.
import {feasibility} from "./school-grid.js";

export const routes={
  1:[
    ["海報設計師","創意達人","art","聽日就開檔！幫我哋設計一張一眼就認得嘅海報。"],
    ["校園探險家","校園探險家","tree","海報印好喇！揀個地方開檔，再諗點樣招呼同學。"],
    ["機械人助手","指令達人","bot","小機械人要送海報。排好方向，帶佢由校門行到你嘅攤位。"]
  ],
  2:[
    ["小店長","小店長","shop","班會用咗 $120 印 30 張書籤。試吓改售價，睇吓賣幾多張先回本。"],
    ["入場管理員","管理高手","ticket","有 8 位持票、4 位要即場取票。你有 3 位幫手，點安排條隊？"],
    ["突發事件","應變高手","idea","拍檔收到兩個消息。揀一邊幫手，另一邊交畀佢處理。"]
  ],
  3:[
    ["我的活動地圖","探索達人","map","嘉年華咁多嘢玩！揀兩至三個你最想去嘅攤位。"],
    ["時間安排挑戰","解難高手","clock","大家都想去朝早十點嗰場！每個時段只去到一個攤位，試吓改時間。"],
    ["後備方案","策劃達人","change","有一場已經滿額。你可以改去加開場，或者換個新活動。"]
  ]
};
export const motifs={rocket:"火箭",flower:"小花",ice:"雪糕"};
export const headlines=["一齊嚟玩","校園尋寶","開心市集"];
export const places={
  gate:{name:"校門旁",target:12,need:"rail",hint:"校門旁人多，留條通道畀人出入啦。",effect:"排隊帶分開人流，校門口就暢通喇。"},
  trees:{name:"大樹下",target:2,need:"sign",hint:"樹蔭好涼爽，但離校門有啲遠，點畀同學搵到你？",effect:"路牌指住大樹，同學可以順住箭嘴行。"},
  court:{name:"操場邊",target:4,need:"shade",hint:"操場夠闊，但中午好曬，點幫排隊嘅同學遮太陽？",effect:"太陽傘擋住陽光，等候區有樹蔭以外嘅選擇。"}
};
export const extras={sign:"放路牌",shade:"加太陽傘",rail:"排隊帶"};
export const directions={up:[0,-1,"上","↑"],left:[-1,0,"左","←"],right:[1,0,"右","→"],down:[0,1,"下","↓"]};
export const grid={cols:5,rows:3,start:10,blocked:[1,6,8]};
export const prices=[4,5,6,7,8];
export const sales=[18,24,30];
export const events={
  art:["版畫工房","art"],ict:["機械人迷宮","bot"],bio:["生態觀察","tree"],
  bafs:["義賣小店","shop"],music:["樂隊體驗","music"],pe:["投籃挑戰","ball"]
};
export const times={"1":"10:00","2":"11:00","3":"12:00","4":"14:00"};

export function newGame(grade,earned=0){
  if(![1,2,3].includes(grade))throw Error("Unknown route");
  const local=grade===1?{motif:"",headline:null,center:true,place:"",extra:"",path:[grid.start],moves:[]}:
    grade===2?{price:null,sales:null,queue:"",helpers:1,branch:"",newPrice:null,newHelpers:1,newQueue:""}:
    {ids:[],blocks:{},first:null};
  return {grade,phase:"play",earned,log:[],favorite:null,...local};
}

export function stepTo(from,key,board=grid){
  const [dx,dy]=directions[key];
  const x=from%board.cols+dx, y=Math.floor(from/board.cols)+dy;
  const next=y*board.cols+x;
  if(x<0||x>=board.cols||y<0||y>=board.rows||board.blocked.includes(next))return null;
  return next;
}

// Shortest way from the current square, including after an arbitrary detour.
export function hintStep(from,goal,board=grid){
  const seen=new Set([from]), queue=[[from,null]];
  for(const [here,first] of queue){
    if(Array.isArray(goal)?goal.includes(here):here===goal)return first;
    for(const key of Object.keys(directions)){
      const next=stepTo(here,key,board);
      if(next!==null&&!seen.has(next)){
        queue.push([next,first??key]);
        seen.add(next);
      }
    }
  }
  return null;
}
export function program(game,key){
  if(key==="undo"){
    if(game.moves.length){game.moves.pop();game.path.pop();}
    return "";
  }
  if(key==="reset"){game.path=[grid.start];game.moves=[];return "";}
  const from=game.path.at(-1);
  if(from===places[game.place].target)return "路線排好喇，可以出發！";
  if(key==="hint")key=hintStep(from,places[game.place].target);
  if(!Object.hasOwn(directions,key))return "";
  const next=stepTo(from,key);
  if(next===null)return "呢邊行唔到，試另一個方向。無扣步數。";
  if(game.moves.length>=12)return "指令卡放滿喇。可退一步，或者清空再試。";
  game.moves.push(key);game.path.push(next);
  return "";
}

export function shop(price,sold,cost=120){
  return {needed:Math.ceil(cost/price),income:sold*price,balance:sold*price-cost};
}
// Model one round. A mixed queue takes longer to check. When split, staff
// at one station cannot process people waiting at the other one.
export function queues(mode,helpers,rush=false){
  const people=rush?16:12, staff=rush?4:3;
  if(mode==="single")return {people,staff,left:people-staff*3};
  const tickets=Math.max(0,8-helpers*4);
  const walkIn=Math.max(0,people-8-(staff-helpers)*4);
  return {people,staff,tickets,walkIn,left:tickets+walkIn};
}

export function pickEvent(g,id){
  if(!Object.hasOwn(events,id))return;
  if(g.ids.includes(id))g.ids.splice(g.ids.indexOf(id),1);
  else if(g.ids.length<3)g.ids.push(id);
}
export function swapEvent(g,oldId,id){
  if(!g.ids.includes(oldId)||g.ids.includes(id)||!Object.hasOwn(events,id))return;
  g.ids[g.ids.indexOf(oldId)]=id;
  g.blocks[id]=g.blocks[oldId]==="4"?"1":g.blocks[oldId];
  delete g.blocks[oldId];
}

// All activities run at 10, 11 and 12. For the backup challenge the first
// choice's original session fills up and an extra 14:00 session is added.
export function eventSlots(g,id){
  const regular=["1","2","3"];
  return id===g.first?.ids[0]?regular.filter(k=>k!==g.first.blocks[id]).concat("4"):regular;
}
export function timetable(g){
  const slots=Object.fromEntries(Object.keys(events).map(id=>[id,eventSlots(g,id)]));
  return feasibility({ids:g.ids,blocks:g.blocks,ext:""},{slots,min:2,max:3});
}
export const fullSession=g=>g.first&&g.first.ids[0];
export const itinerary=plan=>plan.ids.slice().sort((a,b)=>Number(plan.blocks[a])-Number(plan.blocks[b]))
  .map(id=>times[plan.blocks[id]]+" "+events[id][0]).join("、");

export function ready(g){
  if(g.phase!=="play"||g.log.length>2)return false;
  const n=g.log.length;
  if(g.grade===1){
    if(n===0)return Boolean(motifs[g.motif]&&headlines[g.headline]);
    if(n===1)return Boolean(g.place&&g.extra===places[g.place].need);
    return g.path.at(-1)===places[g.place].target;
  }
  if(g.grade===2){
    if(n===0)return prices.includes(g.price)&&sales.includes(g.sales);
    if(n===1)return ["single","split"].includes(g.queue);
    if(g.branch==="cost")return prices.includes(g.newPrice)&&shop(g.newPrice,24,150).balance>=0;
    return g.branch==="rush"&&g.newQueue==="split"&&!queues(g.newQueue,g.newHelpers,true).left;
  }
  if(!n)return g.ids.length>=2&&g.ids.length<=3;
  return timetable(g).status==="fit";
}

function record(g,n){
  if(g.grade===1){
    if(!n)return {text:`你用${motifs[g.motif]}配上「${headlines[g.headline]}」，${g.positions?"自己排好圖案同標題嘅位置":g.center?"大圖放中間，先吸引視線":"大標題放上面，先帶出訊息"}。`,ids:["art","design"]};
    if(n===1)return {text:`你揀咗${places[g.place].name}。${places[g.place].effect}`,ids:["geog",g.place==="court"?"phy":"design"]};
    return {text:`你用 ${g.moves.length} 步送到海報。將一條路拆成指令，就係寫程式嘅第一步。`,ids:["ict"]};
  }
  if(g.grade===2){
    if(!n){
      const {needed,balance}=shop(g.price,g.sales);
      return {text:`每張 $${g.price}，賣 ${needed} 張回本。試賣 ${g.sales} 張，${balance<0?"尚欠 $"+(-balance):balance?"盈餘 $"+balance:"啱啱回本"}。`,ids:["bafs","econ"]};
    }
    const q=queues(g.queue,g.helpers);
    if(n===1)return {text:`你揀${g.queue==="single"?"排一隊":"分兩隊"}，一輪有 ${q.people-q.left} 位入場，${q.left?"仲有 "+q.left+" 位等緊":"冇人要等下一輪"}。`,ids:["ict","tourism"]};
    return g.branch==="cost"?
      {text:`成本升到 $150，你將售價定為 $${g.newPrice}。賣 24 張可以收回成本，仲有 $${g.newPrice*24-150} 盈餘。`,ids:["bafs","econ"]}:
      {text:"你將 4 位幫手平均分配，16 位同學都可以喺同一輪入場。",ids:["ict","tourism"]};
  }
  if(!n)return {text:"你想試 "+g.ids.map(id=>events[id][0]).join("、")+"。睇吓時間夾唔夾！",ids:g.ids.slice()};
  if(n===1)return {text:"首選排好喇！"+itinerary(g)+"。每個時段去一個攤位。",ids:g.ids.slice()};
  return {text:"後備排好喇！"+itinerary(g)+"。真正選科前，要向學校核對欄次同學額。",ids:g.ids.slice()};
}

// Record exactly once, before the next board can open. Replays keep stamps,
// but never mark an unplayed board as completed in the new run.
export function stamp(g){
  if(!ready(g))return false;
  const n=g.log.length;
  g.log.push(record(g,n));
  if(g.grade===3&&n===0)g.blocks=Object.fromEntries(g.ids.map(id=>[id,"1"]));
  if(g.grade===3&&n===1)g.first={ids:g.ids.slice(),blocks:{...g.blocks}};
  g.earned=Math.max(g.earned,g.log.length);
  g.phase="stamp";
  return true;
}
export function advance(g){
  if(g.phase==="stamp")g.phase=g.log.length===3?"reflect":"play";
}
export function retry(g){
  if(g.phase!=="stamp")return;
  g.log.pop();
  g.phase="play";
  // When revising the first timetable, every original session is open again.
  if(g.grade===3&&g.log.length===1)g.first=null;
}
export function preferences(g){
  if(g.grade===1)return ["設計海報","揀地點","寫指令","我仲未知道"];
  if(g.grade===2)return ["小店長","入場管理員","兩樣都想試","我仲未知道"];
  return [...new Set([...g.first.ids,...g.ids])].map(id=>events[id][0]).concat("我仲未知道");
}
export function reflect(g,i){
  if(g.phase!=="reflect")return;
  const option=preferences(g)[i];
  if(!option)return;
  g.favorite=option;
  g.phase="done";
}
