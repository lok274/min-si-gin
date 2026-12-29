// Call only for an empty result. Keep all suggested changes tied to one real option.
export function filterHint(candidates,filters) {
  let nearest=null;
  for(const item of candidates){
    const gaps=filters.filter(([,test])=>!test(item));
    if(!gaps.length)return "";
    if(!nearest||gaps.length<nearest.length)nearest=gaps;
    if(nearest.length===1)break;
  }
  if(!nearest)return "試試縮短關鍵字，或輸入完整課程編號。";
  return "可試放寬"+nearest.map(([label])=>"「"+label+"」").join("和")+"，保留其餘條件。";
}
