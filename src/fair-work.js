// Short activities are examples of work, never an aptitude assessment.
// Job titles match the site's occupation directory. Each student's chosen
// activity is the starting point for exploration, regardless of the ending.
export const connections={
  art:["平面設計師","art","排海報版面","用圖形同留白引導視線，令路過嘅人一眼睇到活動重點。","試吓將一張海報縮到手掌咁細，睇吓仲讀唔讀到標題。","JS3569"],
  design:["展覽設計師","idea","用紙盒砌攤位","畫草圖、整模型，再試吓參觀者從唔同角度睇唔睇得清。","用紙盒砌一個攤位，留一條通道畀人試行。","JS3569"],
  geog:["地理資訊系統分析員","map","畫校園路線","將位置同人流畫喺地圖上，睇吓邊度需要路牌。","畫兩條由校門去禮堂嘅路，標出轉彎位同樓梯。","JS8702"],
  phy:["環境工程師","tree","比較兩處溫度","量度陽光同溫度變化，比較唔同遮陽設計。","比較操場同有蓋走廊嘅溫度。要公平，應該幾時量？","JS8011"],
  ict:["程式員","bot","帶機械人搵路","將路線拆成指令，測試遇到障礙時，程式會點處理。","請同學扮機械人，跟你嘅三個指令行。加個障礙物再試吓。","JS1205"],
  bafs:["會計文員","shop","記低收入同支出","整理單據，核對收款、成本同存貨，搵出數字唔啱嘅地方。","畫個小帳簿，將一日嘅收入同支出分兩欄記低。","JS1002"],
  econ:["市場研究助理","ticket","試兩個價錢","比較唔同定價下，顧客願意買幾多，再整理成圖表。","同一款書籤試兩個價錢，諗吓仲有咩會影響銷量。","JS1007"],
  tourism:["活動統籌員","clock","畫入場指示圖","按訪客需要安排人手同動線，預備落雨或滿額時嘅後備方案。","畫一張入場指示圖，請同學搵出即場取票嘅位置。","JS9291"],
  bio:["保育項目助理","tree","觀察昆蟲","記錄生物喺唔同環境嘅分佈，用相同方法再觀察一次。","揀兩個地方，每處觀察五分鐘，記低見到嘅昆蟲種類。","JS8011"],
  music:["音樂製作人","music","分辨鼓聲同人聲","聽清楚各種樂器點配合，調整音量同進入嘅時間。","聽一段自己熟悉嘅音樂，先留意鼓聲，再留意人聲。","JS8685"],
  pe:["運動教練","ball","設計籃球練習","觀察動作同隊友點配合，再按需要調整練習次序。","為第一次打籃球嘅同學安排兩個簡單練習，講出先後原因。","JS8726"]
};

// A completed game can be opened from a different year, including from
// the album. Keep the story, but use its activity title on the S3 worksheet.
export function activityStory(text){
  for(const [job,,activity] of Object.values(connections)){
    if(text.startsWith(job+" · "))return activity+text.slice(job.length);
  }
  return text;
}

// Each job has three tools. The second line of each tool describes one
// possible incident and the third describes its visible consequence.
export const workbenches={
  art:{task:"幫嘉年華整三格指示牌",tools:[
    ["畫圖示","有小朋友未識睇字。","小朋友跟住圖案搵到攤位。","flower"],
    ["放大標題","排隊嘅人離塊牌好遠。","後排都睇到活動名。","poster"],
    ["加箭嘴","入口搬到轉角位。","同學跟住箭嘴轉彎。","arrow"]
  ]},
  ict:{task:"為送貨機械人安排三次測試",tools:[
    ["試轉彎","走廊加咗個急彎。","你驗證咗機械人喺彎位點轉。","change"],
    ["試停車","有同學會橫過通道。","你試過有障礙時點停低。","stop"],
    ["試回程","送完一轉又有新訂單。","你試咗點樣返起點接貨。","map"]
  ]},
  bio:{task:"幫生態小隊安排三次觀察",tools:[
    ["看花圃","蝴蝶飛到花圃。","相簿多咗蝴蝶訪花嘅紀錄。","flower"],
    ["看樹冠","樹上傳嚟雀仔叫聲。","小隊記低咗雀仔停留嘅位置。","tree"],
    ["看水池","同學見到池邊有蜻蜓。","你記低蜻蜓喺水面附近嘅活動。","pond"]
  ]},
  bafs:{task:"幫義賣隊安排三次查帳",tools:[
    ["點存貨","架上少咗一盒書籤。","你核對咗實際存貨同帳簿。","shop"],
    ["查收據","有張收據可能重複入帳。","你逐張核對收據編號。","ticket"],
    ["對現金","拍檔話找續時可能攞錯錢。","你對過錢箱同銷售紀錄。","cash"]
  ]},
  music:{task:"幫校園樂隊排三段試音次序",tools:[
    ["試人聲","後排聽唔清楚主音。","你特別留意人聲有冇被蓋過。","mic"],
    ["試鼓聲","鼓手換咗位置。","你聽過新位置嘅鼓聲。","drum"],
    ["試結他","結他手帶咗新音箱。","你核對咗新音箱嘅音量。","guitar"]
  ]},
  pe:{task:"幫籃球隊編排三節練習",tools:[
    ["練運球","有新隊員想練控球。","隊員有機會試慢速運球。","ball"],
    ["練傳球","兩隊第一次一齊合作。","隊員練習咗點樣接應新拍檔。","change"],
    ["練投籃","大家想熟習新球架。","隊員有機會試新球架嘅距離。","hoop"]
  ]}
};

export function workshop(m){
  if(m.grade!==3||!Object.hasOwn(workbenches,m.role))return null;
  const {task,tools}=workbenches[m.role];
  const steps=m.projects[m.role],focus=tools[m.card];
  const count=steps.filter(i=>i===m.card).length;
  return {task,tools,steps,focus,count};
}
export function work(m,key,value){
  if(m.grade!==3||m.end)return;
  if(key==="visit"&&Object.hasOwn(workbenches,value)){
    m.role=value;
    m.projects[value]??=[];
  }else if(key==="leave")m.role="";
  else{
    const w=workshop(m);
    if(!w)return;
    if(key==="add"&&[0,1,2].includes(value)&&w.steps.length<3)w.steps.push(value);
    if(key==="remove"&&Number.isInteger(value)&&value>=0&&value<w.steps.length)w.steps.splice(value,1);
    if(key==="rotate"&&w.steps.length>1)w.steps.push(w.steps.shift());
  }
}
export function workResult(m){
  const w=workshop(m);
  if(w?.steps.length!==3)return null;
  const {tools,steps,focus,count}=w;
  const [,icon]=connections[m.role];
  const title=count>=2?"集中出擊":!count?"拍檔支援":steps[0]===m.card?"早有準備":"靈活應變";
  const effect=count?focus[2]:`拍檔幫你「${focus[0]}」，你照原定計劃完成工作。`;
  const text=`${connections[m.role][0]} · ${steps.map(i=>tools[i][0]).join(" → ")}。${focus[1]}${effect}`;
  return {title,text,icon,links:[m.role]};
}
