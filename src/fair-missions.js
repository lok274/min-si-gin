// Independent drop-in games. No clock, personal information, leaderboards or
// writes to the pupil's subject choices. Only draw a card on a deliberate start.
import {directions,stepTo,hintStep} from "./fair-game.js";

export const mazes=[
  {name:"樹蔭小徑",start:15,goal:4,blocked:[1,3,6,8,11,13],spots:[0,7,19],items:["水樽","相機","太陽帽"]},
  {name:"花園彎路",start:19,goal:0,blocked:[2,5,7,13,16],spots:[4,12,15],items:["畫簿","小熊","鉛筆盒"]},
  {name:"球場外圍",start:0,goal:14,blocked:[3,5,12,16,17],spots:[4,10,18],items:["籃球","手帶","隊旗"]}
].map(m=>({...m,cols:5,rows:4}));

export const deliveries=[
  {title:"落大雨喇！",news:"露天攤位少咗人，之後兩位各買一張。留意佢哋嘅預算。",orders:[[1,4],[1,5]]},
  {title:"供應商缺貨！",news:"今日冇得再入貨。睇吓手上有幾多張，唔夠可以分畀兩位同學。",orders:[[2,6],[2,5]],closed:true},
  {title:"人流急增！",news:"兩位班代表嚟幫同學買，仲想要 7 張。可以用賣書籤收到嘅錢補貨。",orders:[[4,5],[3,4]]}
];

export const startCash=24,unitCost=3,priceTags=[4,5,6];
function startRound(grade,card,deck){
  const common={grade,card,deck};
  if(grade===1)return {...common,path:[mazes[card].start]};
  if(grade===2)return {...common,bought:0,price:5,turn:-1,sold:[0,0,0],income:0};
  if(grade===3)return {...common,role:"",projects:{}};
  throw Error("Unknown mission");
}
// Draw without replacement. The first card of the next pack also differs
// from the last one of the previous pack, even with a constant random source.
export function newMission(grade,last=null,random=Math.random){
  const prev=last?.grade===grade?last:null;
  const deck=prev?.deck.length?[...prev.deck]:[0,1,2];
  const choices=deck.filter(i=>i!==prev?.card);
  const card=choices[Math.floor(random()*choices.length)];
  return startRound(grade,card,deck.filter(i=>i!==card));
}
export const repeatMission=m=>startRound(m.grade,m.card,m.deck.slice());

export const location=i=>`第 ${Math.floor(i/5)+1} 行第 ${i%5+1} 格`;
export function hunt(m){
  const board=mazes[m.card],pos=m.path.at(-1);
  const found=board.spots.flatMap((i,n)=>m.path.includes(i)?[board.items[n]]:[]);
  const hidden=board.spots.filter(i=>!m.path.includes(i));
  return {board,pos,found,hidden,home:pos===board.goal,complete:pos===board.goal&&found.length>0};
}
export function walk(m,key){
  if(m.grade!==1||m.end)return "";
  const {pos,board,found,hidden,home}=hunt(m);
  if(key==="undo"){
    if(m.path.length>1)m.path.pop();
    return "";
  }
  if(key==="reset"){m.path=[board.start];return "";}
  if(key==="hint"||key==="find"){
    const returning=key==="hint"&&found.length;
    if(returning?home:!hidden.length)return "";
    key=hintStep(pos,returning?board.goal:hidden,board);
  }
  if(typeof key==="number")key=Object.keys(directions).find(d=>stepTo(pos,d,board)===key);
  if(!Object.hasOwn(directions,key))return "每次行一格。揀隔籬有箭嘴嘅格，或者按方向。";
  const next=stepTo(pos,key,board);
  if(next===null)return "呢邊行唔到，原地等你。可以試吓「提示一步」。";
  m.path.push(next);
  if(hidden.includes(next))return `搵到${board.items[board.spots.indexOf(next)]}！可以送去失物站，或者去另一個問號。`;
  return "";
}

export function till(m){
  const event=deliveries[m.card],orders=[[2,5],...event.orders];
  const cost=m.bought*unitCost,net=m.income-cost,cash=startCash+net;
  const sold=m.sold.reduce((a,b)=>a+b,0);
  const stock=m.bought-sold;
  const [want,budget]=orders[m.turn]??[0,0];
  const left=want-(m.sold[m.turn]??0);
  const supply=!(m.turn>0&&event.closed);
  const space=supply?Math.min(8-stock,Math.floor(cash/unitCost)):0;
  const canSell=m.turn>=0&&left>0&&stock>0&&m.price<=budget;
  const demand=orders.reduce((a,[n])=>a+n,0);
  return {event,cost,net,cash,sold,stock,want,budget,left,supply,space,canSell,demand};
}
export function trade(m,key,n){
  if(m.grade!==2||m.end)return "";
  const t=till(m);
  if(key==="price"&&priceTags.includes(n))m.price=n;
  if(key==="buy"&&[1,3].includes(n)&&n<=t.space)m.bought+=n;
  if(key==="return"&&m.turn===-1&&t.stock)m.bought--;
  if(key==="open"&&m.turn===-1&&t.stock)m.turn=0;
  if(key==="sell"&&t.canSell){
    m.sold[m.turn]++;
    m.income+=m.price;
  }
  if(key==="next"&&m.turn>=0&&m.turn<2)m.turn++;
  return "";
}
export function cashText(n){
  return n===0?"啱啱回本":n>0?"盈餘 $"+n:"未回本，仲差 $"+(-n);
}

export function huntResult(m){
  const {board,found,complete}=hunt(m);
  if(!complete)return null;
  const title=["","物歸原主","雙份驚喜","失物大團圓"][found.length];
  return {title,icon:"bot",text:`你帶機械人行過${board.name}，將${found.join("、")}交到失物站。${found.length===3?"三件都有人認領！":"同學可以先攞返急用嘅物品。"}`,
    links:["ict","geog"]};
}

export function shopResult(m){
  if(m.turn!==2)return null;
  const {event,net,stock,demand,sold,cost}=till(m);
  const title=sold===demand?"人人有份":!sold?"下次再開檔":net<0?"留貨再出發":net===0?"收支平衡":"小店有盈餘";
  const lesson=sold===demand?"三位同學都買齊喇。":stock?"剩貨可以留到下次，今次先計晒入貨成本。":"書籤賣晒，仲有人想買。下次試吓預留多幾張。";
  return {title,icon:"shop",text:`${event.title}你賣出 ${sold} / ${demand} 張，剩 ${stock} 張。收到 $${m.income}，扣除 $${cost} 入貨費，${cashText(net)}。${lesson}`,
    links:["bafs","econ"]};
}
