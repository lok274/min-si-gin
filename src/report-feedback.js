// Summarise what the student actually submitted. A selection is a direction,
// and a recording can only be assessed by the student on playback.
const priority = ["scenario","scenario-follow","evidence","evidence-follow","collaboration","practical",
  "study-plan","experience","experience-follow","motive","motive-follow","course-case","intro","closing","final-remarks"];

function isUncertain(entry) {
  if (entry.mode !== "type") return false;
  const text = entry.text.toLowerCase().trim().replace(/[.,!？?。！…]+$/u,"").trim();
  return !/[\p{L}\p{N}]/u.test(text)
    || /^(?:我)?(?:唔知(?:道)?|唔識(?:答)?|不知道|不清楚|不懂|不知道怎麼答|未諗到|諗唔到|冇諗法|算啦|跳過|ok(?:ay)?|idk|n\/a|no idea|(?:i )?(?:don['’]?t know|do not know|am not sure)|not sure|pass|skip)$/u.test(text);
}

export function reportHighlights(entries,label) {
  const byKey = new Map(entries.map(entry => [entry.key,entry]));
  const ranked = priority.map(key => byKey.get(key)).filter(Boolean);
  const answered = ranked.filter(entry => !["skip","pending"].includes(entry.mode));
  const spoken = answered.filter(entry => entry.mode === "mic");
  const written = answered.filter(entry => entry.mode === "type" && !isUncertain(entry));
  const chosen = answered.filter(entry => entry.mode === "choice");
  const cited = answered.find(entry => entry.citedMaterial);
  const observation = written.find(entry => entry.followUp?.personalized);
  const attempted = written[0] ?? spoken[0];
  let good;
  if (cited) {
    const {id,detail} = cited.citedMaterial;
    good = `即場材料題有標明資料 ${id}${detail ? "「" + detail + "」" : ""}，回顧時可以對照原文核實判斷。`;
  } else if (observation) {
    good = `你喺「${label(observation.key)}」提到一個細節，老師跟住呢點追問。回顧呢個細節，試解釋當時點解咁做。`;
  } else if (attempted) {
    good = `你用${attempted.mode === "mic" ? "錄音" : "打字"}作答「${label(attempted.key)}」。今局有 ${answered.filter(entry => entry.mode === "type" || entry.mode === "mic").length} 題可供你重讀或回聽。`;
  } else if (chosen.length) {
    good = `你喺「${label(chosen[0].key)}」揀咗「${chosen[0].text}」作答題方向。`;
  } else {
    good = answered.length ? "你已經嘗試作答，可以由一個小例子開始補充內容。" : "你已走過面試流程，今局未有提交回答。";
  }

  // Choose one specific next step, never infer ability from word count or audio.
  const unsure = answered.find(isUncertain);
  const skipped = ranked.find(entry => entry.mode === "skip" && entry.key !== "closing");
  const missingSource = written.find(entry => entry.key === "evidence" && !entry.citedMaterial);
  const target = unsure ?? skipped ?? missingSource ?? chosen[0] ?? spoken[0] ?? written[0] ?? ranked[0];
  const name = `「${label(target.key)}」`;
  const hint = target.improvement || target.next;
  let next = name + "可以再練一次。" + hint;
  if (target === unsure) next = name + "可以先請老師澄清，再試用一句自己嘅說話回答。" + hint;
  else if (target === skipped) next = name + "今局略過咗。下次先試答呢題。" + hint;
  else if (target === missingSource) next = "即場材料題未辨認到引用。試標記資料 A 或 B，再用一項數字或觀察解釋你嘅決定。";
  else if (target.mode === "choice") next = name + "只揀咗方向。試用自己嘅例子，打字或錄音答一次。" + hint;
  else if (target.mode === "mic") next = "回聽" + name + "嘅錄音，自評有冇做到以下重點。" + hint;
  return {target,good,next};
}

export function motivationSummary([example,link]) {
  if (example && link) return "按你嘅自評，你講咗具體親身例子，亦解釋咗同課程嘅關係。下一局試用另一個例子。";
  if (example) return "按你嘅自評，你講咗具體親身例子。再加一句解釋嗰個細節點解令你想學某項能力。";
  if (link) return "按你嘅自評，你解釋咗經歷同課程嘅關係。再講一個你做過或者親身留意到嘅細節。";
  return "重讀或回聽報讀動機，勾選自己做到嘅部分。自評只用嚟提供呢一題嘅練習建議。";
}
