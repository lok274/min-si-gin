// Each filter is [label, current test, optional test after resetting].
// Resetting the year still excludes archived courses, unlike a wildcard.
export function filterRecovery(candidates,filters) {
  let nearest;
  for (const item of candidates) {
    const gaps=filters.filter(([,test])=>!test(item));
    if (!gaps.length) return {hint:""};
    if (gaps.some(([, ,reset])=>reset&&!reset(item))) continue;
    if (!nearest||gaps.length<nearest.length) nearest=gaps;
    if (nearest.length===1) break;
  }
  if (!nearest) return {hint:"試試縮短關鍵字，或輸入完整課程編號。"};
  const count=candidates.filter(item=>filters.every(filter=>{
    const [,test,reset]=filter;
    return nearest.includes(filter) ? !reset||reset(item) : test(item);
  })).length;
  const label=nearest.map(([name])=>"「"+name+"」").join("和");
  return {hint:"可試放寬"+label+"，保留其餘條件。",label,count,
    indices:nearest.map(filter=>filters.indexOf(filter))};
}

export function filterHint(candidates,filters) {
  return filterRecovery(candidates,filters).hint;
}
