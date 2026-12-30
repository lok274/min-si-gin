// Activity examples guide exploration, never admission decisions or psychological assessment.
export const strengths=["同理及溝通","分析數據","動手製作","表達創作","語言閱讀","安排流程"];
export const preferences=["與人合作","仔細查證","獨立鑽研","應變探索","有序規劃"];
export const fields={
  "醫療及健康":["照顧與健康",[0,1],[0,1],"了解一次照護交接需要記錄甚麼，再試用簡單說話向家人解釋。"],
  "商業及金融":["經營與理財",[1,5],[4,0],"為班會設計一份收支預算，想想成本上升後如何調整。"],
  "資訊科技":["程式與智能科技",[1,2],[2,1],"替同學記錄一個使用網站的難題，構思兩個改善方法。"],
  "設計、媒體及表演":["創作與表演",[3,2],[3,2],"將同一段故事改成海報和短片分鏡，問同學理解有何不同。"],
  "人文、語言及社會科學":["語言與社會",[4,3],[2,3],"比較兩篇報道如何描述同一議題，整理觀點和證據。"],
  "教育及社會服務":["教學與助人",[0,4],[0,3],"設計一次五分鐘教學，按聽眾反應調整解釋方法。"],
  "工程":["機械與建造",[2,1],[1,4],"用紙製作兩種橋樑模型，比較承重後解釋結構分別。"],
  "理學及環境":["自然與實驗",[1,4],[2,1],"記錄一周的校園溫度，分清觀察結果與可能成因。"],
  "跨學科及通識":["跨學科探索",[3,4],[3,0],"以兩門學科的角度分析一個校園難題，提出共同方案。"],
  "航空、物流及旅遊":["運輸與旅遊",[5,0],[3,4],"為班級參觀編排行程，另擬一個交通延誤方案。"],
  "建築及物業":["空間與城市",[2,5],[4,1],"繪畫校園平面圖，找出一條更方便輪椅使用者的路線。"]
};
export function studySuggestions(rows,{areas=[],skills=[],styles=[],year="",level=""}={},match=null){
  if(!areas.length&&!skills.length&&!styles.length&&!match)return [];
  const results=[];
  for(const row of rows){
    if(row.intake||row.archived||year&&year!==(row.year||"unknown")||level&&level!==row.level)continue;
    const field=fields[row.area];
    if(!field)continue;
    const roles=match?match(row.index):[];
    if(match&&!roles.length)continue;
    const reasons=[];
    let weight=0;
    if(roles.length){weight+=8;reasons.push("職業例子包括"+roles[0].title);}
    if(areas.includes(row.area)){weight+=5;reasons.push("興趣 · "+field[0]);}
    for(const i of field[1])if(skills.includes(i)){weight+=2;reasons.push("強項 · "+strengths[i]);}
    for(const i of field[2])if(styles.includes(i)){weight++;reasons.push("偏好 · "+preferences[i]);}
    if(weight)results.push({row,reasons,weight,role:roles[0]});
  }
  // Within each tie show multiple subject directions before repeating one.
  const seen=new Map();
  results.sort((a,b)=>b.weight-a.weight||(b.row.year||"").localeCompare(a.row.year||"")||a.row.index-b.row.index);
  for(const hit of results){
    const key=JSON.stringify([hit.weight,hit.row.year,hit.row.subject]);
    hit.repeat=seen.get(key)||0;
    seen.set(key,hit.repeat+1);
  }
  return results.sort((a,b)=>b.weight-a.weight||(b.row.year||"").localeCompare(a.row.year||"")||a.repeat-b.repeat);
}
