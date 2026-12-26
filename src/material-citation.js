// Only convert number words inside an explicit ratio. Keep free prose and
// negations intact. The simulated handouts all use counts below 100.
const digits = "零一二三四五六七八九";
function readCount(text) {
  const value = text.replace(/[兩两]/gu,"二");
  if (/^[一二三四五六七八九]?十[一二三四五六七八九]?$/u.test(value)) {
    const [tens,ones] = value.split("十");
    return (tens ? digits.indexOf(tens) : 1)*10 + (ones ? digits.indexOf(ones) : 0);
  }
  return value.length === 1 ? digits.indexOf(value) : value;
}
const small = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
const tens = "zero ten twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
const englishCounts = new Map(Array.from({length:100},(_,n) => [
  small[n] ?? tens[Math.floor(n/10)] + (n%10 ? " " + small[n%10] : ""), n
]));
const countWords = [...englishCounts.keys()].sort((a,b)=>b.length-a.length).join("|").replaceAll(" ","[ -]");
const ratioWords = new RegExp("\\b("+countWords+") (?:out of|of) ("+countWords+")\\b","gu");

function normalizeCitation(value) {
  return value.normalize("NFKC").toLowerCase()
    .replace(ratioWords,(_,n,d)=>englishCounts.get(n.replace("-"," "))+"/"+englishCounts.get(d.replace("-"," ")))
    .replace(/[零一二兩两三四五六七八九十]+(?:\s*(?:個重點|個座位|名同學|名學生|人|位|張|件|塊|份|次|個|名)?\s*(?:當中|其中|之中|中|入面)\s*(?:只有|僅有|只得|有)?|分之)\s*[零一二兩两三四五六七八九十]+/gu,
      phrase=>phrase.replace(/[零一二兩两三四五六七八九十]+/gu,readCount))
    .replace(/(\d+)\s*(個重點|個座位|名同學|名學生|人|位|張|件|塊|份|次|個|名)?\s*(?:當中|其中|之中|中|裏面|裡面|入面)\s*[,，]?\s*(?:只|僅|只有|只有約|總共|就)?\s*(?:有|得|係)?\s*(\d+)\s*(個重點|個座位|名同學|名學生|人|位|張|件|塊|份|次|個|名)?/gu,
      (match,total,first,count,last) => {
        if (first && last && unitKind(first) !== unitKind(last)) return match;
        return count + "/" + total + (last || first || "");
      })
    .replace(/(\d+)\s*分之\s*(\d+)/gu,"$2/$1")
    .replace(/(\d)\s+(?:out of|of)\s+(?=\d)/gu,"$1/")
    .replace(/\s*\/\s*/gu,"/").replace(/\s+/gu," ");
}

// Prefer a deliberate selection. For text alone, handle common alternatives
// without guessing when two sources are equally plausible.
function stance(answer,index,end) {
  const before = answer.slice(0,index).split(/[，,。；;！？!?\n]/u).at(-1).trim();
  const after = answer.slice(end).trim();
  if (/\b(?:don['’]t|do not) think$/iu.test(before) && /^is (?:reliable|accurate|right)\b/u.test(after)) return -1;
  if (/(?:不|唔|冇|未有|沒有)(?:會|想|打算|再)?(?:採用|用|揀|選擇?|使用|考慮|支持|引用|信|是|係|建議)$|(?:放棄|排除|否定|拒絕)$|\b(?:rather than|instead of|rule out|reject|ignore|avoid|exclude|not|never|(?:not|(?:do|would|will|did|should|can|wo|could)n['’]t) (?:use|choose|pick|trust|cite|prefer|recommend))$/iu.test(before)
    || /^(?:並非|唔係|不是|不宜|不適用|唔適用|並不可靠|不可靠|is (?:not|unreliable)|isn['’]t)/iu.test(after)) return -1;
  if (/(?:選擇?|優先|揀|改用|引用|採用|支持|建議|使用|根據|以|用)$|\b(?:go with|support|prefer|choose|use|cite|recommend|select|pick|prioriti[sz]e|based on)$/iu.test(before)) return 2;
  return 1;
}

// Infer the quantity from the handout, keeping compatible Chinese and
// English units in the same category. A count of people is not a duration.
const units = {
  people:/^(?:個人|人|位|名|同學|學生|訪客|用戶|顧客|(?:(?:reading club )?members?|students?|participants?|people|visitors?|users?|customers?|pupils?)\b)/u,
  seconds:/^(?:秒|(?:s|sec|seconds?)\b)/u,
  minutes:/^(?:分鐘|分钟|(?:min|mins|minutes?)\b)/u,
  hours:/^(?:小時|小时|鐘頭|hours?\b)/u,
  year:/^(?:年|years?\b)/u,
  votes:/^(?:票|(?:interested )?votes?\b)/u,
  currency:/^(?:元|蚊|港元|港幣|hk\$|\$|(?:hkd|dollars?)\b)/u,
  views:/^(?:次播放|(?:plays?(?! sessions)|views?)\b)/u,
  shares:/^(?:次分享|shares?\b)/u,
  times:/^(?:次|宗|段|(?:play sessions?|touches|sightings?|trials?|attempts?|cases?|times?)\b)/u,
  metres:/^(?:米|公尺|(?:m|metres?|meters?)\b)/u,
  cm:/^(?:厘米|公分|(?:cm|centimetres?|centimeters?)\b)/u,
  kg:/^(?:公斤|千克|(?:kg|kilograms?)\b)/u,
  gram:/^(?:克|(?:g|grams?)\b)/u,
  points:/^(?:個?重點|points?\b)/u,
  seats:/^(?:個?座位|seats?\b)/u,
  sheets:/^(?:張|(?:sheets?|photos?|tickets?|orders?|(?:cash )?receipts?)\b)/u,
  pieces:/^(?:件|(?:items?|parcels?)\b)/u,
  sets:/^(?:份|(?:sets?|orders?)\b)/u,
  blocks:/^(?:塊|cookies?\b)/u,
  percent:/^%/u,
  other:/^(?:個|日|天|樓|班|組|歲|公里|毫|(?:days?|groups?|teams?|classes?|years? old)\b)/u
};

function unitKind(tail) {
  return Object.keys(units).find(key=>units[key].test(tail));
}

function unitAt(text,index,end) {
  if (/(?:hk\$|\$|hkd|港幣)\s*$/u.test(text.slice(0,index))) return "currency";
  const after=text.slice(end).trimStart();
  if (/^seats? (?:were |was )occupied/u.test(after) || /forecast by\s*$/u.test(text.slice(0,index))) return "people";
  const unit=unitKind(after);
  if (!unit && /^(?:19|20)\d{2}$/u.test(text.slice(index,end))) return "year";
  return unit;
}

function quantity(record,alias) {
  if (!/^\d+(?:\/\d+)?$/u.test(alias)) return undefined;
  const source = normalizeCitation(record.zh);
  const index = source.indexOf(alias);
  return index < 0 ? undefined : unitAt(source,index,index+alias.length);
}

// Backwards-compatible simple lookup. The session also receives an ambiguity
// flag so it can ask the learner to identify the intended source or opt out.
export function citeMaterial(material,text,selected) {
  return resolveMaterialCitation(material,text,selected).citation;
}

export function resolveMaterialCitation(material,text,selected) {
  if (selected === "none") return {};
  const answer = normalizeCitation(text);
  const mentions = [];
  let ambiguous = /(?:^|[^a-z0-9])(?:a\s*(?:和|與|及|同|或|、|\/|and|or)\s*b|b\s*(?:和|與|及|同|或|、|\/|and|or)\s*a)(?![a-z0-9])/u.test(answer);
  const explicit = /(?:資料|記錄|紀錄|方案|選項|圖示|(?:^|\b)(?:record|source|row|option|entry|model|route|sign)\b)\s*[:：]?\s*([ab甲乙])(?![a-z0-9])/gu;
  for (const match of answer.matchAll(explicit)) {
    const id = match[1] === "a" || match[1] === "甲" ? "A" : "B";
    const end=match.index+match[0].length;
    mentions.push({id,index:match.index,end});
    const other=/^\s*(?:和|與|及|同|或|、|\/|and|or)\s*([ab甲乙])(?![a-z0-9])/u.exec(answer.slice(end));
    if (other) mentions.push({id:/[a甲]/u.test(other[1])?"A":"B",index:end,end:end+other[0].length});
  }
  for (const record of material.records) {
    for (const alias of record.aliases) {
      const token=normalizeCitation(alias);
      // Only exact, unrounded equivalents are eligible. Equal rates from
      // both records remain ambiguous even if they have different counts.
      if (/^\d+\/\d+$/u.test(token)) {
        const [n,d] = token.split("/").map(Number);
        for (const match of answer.matchAll(/(?<![\d.])(\d+(?:\.\d+)?)\s*%/gu)) {
          if (Number(match[1])*d !== n*100) continue;
          const before = answer.slice(0,match.index).split(/[,，。；;.!?]/u).at(-1);
          if (/預算|折扣|削減|增加|減少|目標|預計|希望|budget|discount|target|increase|decrease|cut by/u.test(before)) continue;
          mentions.push({id:record.id,index:match.index,end:match.index+match[0].length,detail:alias});
        }
      }
      const escaped = token.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
      const pattern = new RegExp(`(?<![a-z0-9/])${escaped}(?![a-z0-9/])`,"gu");
      for (const match of answer.matchAll(pattern)) {
        const index=match.index, end=index+match[0].length;
        const expected=quantity(record,token);
        if (expected) {
          const actual=unitAt(answer,index,end);
          if ((actual && actual !== expected) || /\d\.$/u.test(answer.slice(0,index)) || /^\.\d/u.test(answer.slice(end))) continue;
          // A bare number embedded in unrelated prose is weak evidence. A
          // standalone answer or a complete ratio can identify a record.
          if (!actual && !token.includes("/") && answer.replace(/[.。!！?？]+$/u,"") !== token) {
            ambiguous=true;
            continue;
          }
        }
        mentions.push({id:record.id,index,end,detail:alias});
      }
    }
  }
  mentions.sort((a,b) => a.index - b.index || b.end - a.end);
  const references = [];
  for (const mention of mentions) {
    // e.g. 未包括送貨 is one observation even though 包括送貨 is also a keyword.
    const previous = references.at(-1);
    if (mention.index < (previous?.end ?? 0) &&
        !(mention.index === previous.index && mention.end === previous.end && mention.id !== previous.id)) continue;
    references.push({...mention,weight:stance(answer,mention.index,mention.end)});
  }
  const rejected = new Set(references.filter(r => r.weight < 0).map(r => r.id));
  const eligible = references.filter(r => r.weight > 0 && (!rejected.has(r.id) || r.weight === 2));
  const manual = material.records.some(record => record.id === selected);
  const preferred = eligible.filter(r => r.weight === 2);
  const ids = new Set((preferred.length ? preferred : eligible).map(r => r.id));
  if (!manual && ids.size !== 1) return {needsCitationChoice:ids.size>1 || ambiguous};
  const id = manual ? selected : ids.values().next().value;
  const detail = eligible.find(r => r.id === id && r.detail)?.detail;
  return {citation:detail ? {id,detail} : {id}};
}
