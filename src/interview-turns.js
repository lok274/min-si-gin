// A follow-up always belongs to its immediate parent. The same keys are used
// in the live interview, a retry, the report and the language picker.
export const baseTopic=key=>key.replace(/(?:-follow)+$/,"");
export const isSecondProbe=key=>key.endsWith("-follow-follow");
export const turnLabel=key=>isSecondProbe(key)?"再追問":key.endsWith("-follow")?"追問":"主答";

export function interviewTurns(keys,answers,chained){
  const order=[];
  for(const key of keys){
    const topic=baseTopic(key);
    const skipped=answers.get(topic)?.mode==="skip";
    if(key==="motive-follow"&&skipped)continue;
    order.push(key);
    // A second probe needs both preceding turns. It must never be asked
    // about a skipped answer. Keep the usual first probe for other topics.
    if(chained&&key!==topic&&!skipped&&answers.get(key)?.mode!=="skip")order.push(key+"-follow");
  }
  return order;
}

export function dependentTurns(key){
  if(isSecondProbe(key))return [];
  const follow=key+"-follow";
  return key.endsWith("-follow")?[follow]:[follow,follow+"-follow"];
}

export function chainSetting(short,checked=false){
  return `<label class="chain-option">
    <input type="checkbox" data-chain ${checked?"checked":""}>
    <span><strong>連環追問</strong><small>${short?"主答後最多追問兩次。":"動機、經歷、情境及材料題各多一次追問，最多 19 題。"}用打字或錄音作答。</small></span>
  </label>`;
}
