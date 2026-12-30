// Everything here belongs to one open tab. The three games still own their
// boards, stamps and latest results. Visiting a building never starts a board.
import {queues} from "./fair-game.js";

export const faces={short:"短髮",bob:"齊蔭",bun:"丸子頭",cat:"橘貓"};
export const tones={light:"淺杏",warm:"蜜糖",deep:"深棕"};
export const coats={lagoon:"湖水綠",sun:"向日葵",berry:"珊瑚紅",sea:"海洋藍"};
export const extras={plain:"無配飾",glasses:"眼鏡",phones:"耳機",cap:"鴨舌帽"};
export const looks={face:faces,tone:tones,coat:coats,extra:extras};
export const freshLook=()=>({face:"short",tone:"warm",coat:"lagoon",extra:"plain"});
export function describeLook(look){
  const {face,tone,coat,extra}=look;
  return [faces[face],face==="cat"?"":tones[tone]+"膚色",coats[coat]+"外套",extras[extra]].filter(Boolean).join("、");
}
export function dress(look,part,key){
  if(!Object.hasOwn(looks,part)||!Object.hasOwn(looks[part],key))return look;
  if(part==="tone"&&look.face==="cat")return look;
  return {...look,[part]:key};
}
export function shuffleLook(before,random=Math.random){
  const look={...before};
  for(const [key,choices] of Object.entries(looks)){
    const available=Object.keys(choices).filter(x=>x!==before[key]);
    if(key==="tone"&&look.face==="cat")continue;
    look[key]=available[Math.floor(random()*available.length)];
  }
  return look;
}

export const years=["","中一","中二","中三"];
// Map order is also the keyboard reading order. Each location has one
// two-way experiment and an optional door into a previously existing game.
export const spots={
  studio:{year:1,name:"海報工房",icon:"rocket",gift:"飛天火箭",
    prompt:"幫工房換旗，想路過嘅同學留意咩？",
    choices:[["火箭","火箭向上飛，好似邀請大家上樓睇展覽。"],["小花","花旗同花圃嘅顏色呼應，喺花園都認得工房。"]]},
  garden:{year:1,mission:true,name:"尋寶花園",icon:"pond",gift:"池邊蜻蜓",
    prompt:"花園有動靜！想望吓邊度？",
    choices:[["望水面","蜻蜓點一點水，泛起一圈圈波紋。"],["望樹頂","樹葉郁一郁，原來有隻雀仔匿咗喺度。"]]},
  fair:{year:2,name:"義賣廣場",icon:"ticket",gift:"彩色戲票",
    prompt:"太陽曬到正，幫手揀個位放太陽傘。",
    choices:[["遮貨架","書本唔怕曬到褪色，等緊嘅同學可以去樹蔭。"],["遮條隊","排隊嘅同學涼爽啲，貨架可以移入檔口。"]]},
  shop:{year:2,mission:true,name:"書籤小店",icon:"shop",gift:"迷你小店",
    prompt:"試吓擺三張書籤，點樣吸引人行近睇？",
    choices:[["並排擺","三張排開，同學一眼就比較到款式。"],["扇形擺","扇形慳位，旁邊仲放到收錢箱。"]]},
  hall:{year:3,name:"活動中心",icon:"ball",gift:"活力籃球",
    prompt:"仲有個空場，想點用？",
    choices:[["投籃場","掛起籃框！記住留位畀同學排隊同執波。"],["小舞台","掛好咪高峰，幫樂隊試吓後排聽唔聽得清楚。"]]},
  street:{year:3,mission:true,name:"職業街",icon:"idea",gift:"靈感燈泡",
    prompt:"街角有個新攤位，試吓換招牌。",
    choices:[["畫筆","畫筆同顏料一出，路過嘅人就知道有設計工作可以試。"],["機械人","有機械人做招牌，同學都想試吓寫指令。"]]}
};
export const stopIds=Object.keys(spots);
export const spotName=(id,choosing)=>choosing&&id==="street"?"體驗街":spots[id].name;
export const stopFor=(year,mission=false)=>stopIds.find(id=>spots[id].year===year&&Boolean(spots[id].mission)===mission);

// Names and requirements of locked badges never go into the displayed card.
// The hint is available on demand. No reward expires or depends on speed.
const badges={
  both:["換個角度","change","喺同一個地方試兩個玩法。","同一站嘅兩個小發現，你都試過喇。","studio"],
  campus:["校園通","map","每幢建築物都有一張貼紙。","六個地方都留低咗你嘅足跡。","garden"],
  layout:["我有我排","poster","掛起海報之前，試吓自己移動圖案或者標題。","你自己排好版面，再將海報掛出嚟。","studio"],
  lines:["兩邊兼顧","clock","試吓分兩隊，令持票同取票嘅同學一輪就入到場。","你安排好兩條隊，所有同學都入到場。","fair"],
  switch:["意外收穫","flower","活動滿額嗰陣，試吓換一個未揀過嘅攤位。","你用新活動代替滿額嘅一場，排好後備時間表。","hall"],
  replay:["另一種可能","ice","同一年級嘅隨機任務，試吓玩出兩款結局。","你試過唔同做法，睇到兩個唔同嘅結局。","garden"]
};
const finales=[
  ["garden","物歸原主","bot","帶一件失物返去。"],
  ["garden","雙份驚喜","ticket","今次帶兩件失物返去。"],
  ["garden","失物大團圓","map","搵齊三件失物再返站。"],
  ["shop","人人有份","shop","試吓滿足晒三位客人嘅訂單。"],
  ["shop","小店有盈餘","cash","試吓有盈餘，但未接晒全部訂單。"],
  ["shop","收支平衡","clock","試吓令收款同入貨費剛好一樣。"],
  ["shop","留貨再出發","change","試吓有賣出，但未收回所有入貨費。"],
  ["shop","下次再開檔","stop","如果今次冇賣出，下次可以點改？"],
  ["street","早有準備","idea","第一張工作卡啱啱好應付到消息，另外兩張試吓揀其他工作。"],
  ["street","靈活應變","art","收到消息後，揀一張對應嘅工作卡。"],
  ["street","拍檔支援","guitar","試吓交畀拍檔處理消息，你做其他工作。"],
  ["street","集中出擊","hoop","按消息重點，試吓重複安排同一張卡。"]
];

export const shelves={stickers:"地圖貼紙",cards:"結局卡",badges:"隱藏徽章"};
export const items=[
  ...stopIds.map(id=>({id,shelf:"stickers",spot:id,name:spots[id].gift,icon:spots[id].icon,hint:"去"+spots[id].name+"試一個小發現。"})),
  ...finales.map(([spot,name,icon,hint],i)=>({id:"end"+i,shelf:"cards",spot,name,icon,hint})),
  ...Object.entries(badges).map(([id,[name,icon,hint,text,spot]])=>({id,shelf:"badges",name,icon,hint,text,spot}))
];
export const itemFor=id=>items.find(item=>item.id===id);
export const shelfItems=shelf=>items.filter(item=>item.shelf===shelf);
export const owned=(trip,id)=>trip.collection.has(id);
export const newTrip=()=>({look:freshLook(),pin:"",at:"",collection:new Map(),discoveries:new Map(),interests:new Set()});

export function pinItem(trip,id){
  if(!owned(trip,id))return false;
  trip.pin=trip.pin===id?"":id;
  return true;
}
// Keep just the most recent wording of each unlocked card, never a log
// of moves, trades, timestamps, drafts or personal records.
function collect(trip,id,text=""){
  const fresh=!owned(trip,id);
  trip.collection.set(id,text||itemFor(id).text);
  return fresh?[id]:[];
}
export function discover(trip,id,choice){
  if(!Object.hasOwn(spots,id)||![0,1].includes(choice))return [];
  const before=trip.discoveries.get(id);
  trip.discoveries.set(id,choice);
  const earned=collect(trip,id,spots[id].choices[choice][1]);
  if(before!==undefined&&choice!==before)earned.push(...collect(trip,"both"));
  if(trip.discoveries.size===stopIds.length)earned.push(...collect(trip,"campus"));
  return earned;
}
export function afterStamp(trip,g){
  if(g.phase!=="stamp")return [];
  if(g.grade===1&&g.log.length===1&&g.positions)return collect(trip,"layout");
  if(g.grade===2&&g.log.length===2&&g.queue==="split"&&!queues(g.queue,g.helpers).left)return collect(trip,"lines");
  if(g.grade===3&&g.log.length===3&&g.ids.some(id=>!g.first.ids.includes(id)))return collect(trip,"switch");
  return [];
}
export function afterMission(trip,m){
  if(!m.end)return [];
  const spot=stopFor(m.grade,true);
  const item=items.find(i=>i.shelf==="cards"&&i.spot===spot&&i.name===m.end.title);
  if(!item)return [];
  const earned=collect(trip,item.id,m.end.text);
  if(shelfItems("cards").some(i=>i.spot===spot&&i.id!==item.id&&owned(trip,i.id)))
    earned.push(...collect(trip,"replay"));
  return earned;
}
