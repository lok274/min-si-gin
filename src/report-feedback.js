// Summarise what the student actually submitted. A selection is a direction,
// and a recording can only be assessed by the student on playback.
const priority = ["scenario","scenario-follow","evidence","evidence-follow","collaboration","practical",
  "study-plan","experience","experience-follow","motive","motive-follow","course-case","intro","closing","final-remarks"];

export function isUncertain(entry) {
  if (entry.mode !== "type") return false;
  let text = (entry.text || "").normalize("NFKC").toLowerCase().trim().replace(/[.,!?。…]+$/u,"").trim();
  if (entry.key === "evidence") {
    // Naming a record or marking it with the button is not a reason.
    text = text.replace(/^(?:(?:我)?(?:揀|選擇|選|用)|(?:i )?(?:choose|pick|use))?\s*(?:資料|記錄|record)?\s*[ab](?![a-z])[,.:。\s]*/u,"");
  }
  return !/[\p{L}\p{N}]/u.test(text)
    || /^(?:我)?(?:唔知(?:道|點答)?|唔識(?:答)?|不知道|不清楚|不懂|不知道怎麼答|未諗到|諗唔到|冇諗法|算啦|跳過|ok(?:ay)?|idk|n\/a|no idea|(?:i )?(?:don['’]?t know|do not know|am not sure)|i['’]m not sure|not sure|pass|skip)(?:呀|啊|喎|啦)?$/u.test(text);
}

export function reportHighlights(entries,label) {
  const byKey = new Map(entries.map(entry => [entry.key,entry]));
  const ranked = priority.map(key => byKey.get(key)).filter(Boolean);
  const answered = ranked.filter(entry => !["skip","pending"].includes(entry.mode));
  const spoken = answered.filter(entry => entry.mode === "mic");
  const written = answered.filter(entry => entry.mode === "type" && !isUncertain(entry));
  const chosen = answered.filter(entry => entry.mode === "choice");
  const cited = written.find(entry => entry.citedMaterial?.detail);
  const observation = written.find(entry => entry.followUp?.personalized);
  const attempted = written[0] ?? spoken[0];
  const heading = answered.length ? "今局作答紀錄" : "今局未有作答";
  let good;
  if (cited) {
    const {id,detail} = cited.citedMaterial;
    good = `即場材料題嘅文字提到資料 ${id} 嘅「${detail}」。對照原文，睇吓呢點點樣支持你嘅判斷。`;
  } else if (observation) {
    good = observation.followUp.sourceKey
      ? `老師按你喺「${label(observation.followUp.sourceKey)}」嘅回答追問。重看問題，檢查有冇補充觀察、原因或下一步。`
      : `老師按你喺「${label(observation.key)}」提到嘅細節追問。重看問題，檢查有冇補充觀察、原因或下一步。`;
  } else if (attempted) {
    good = `你用${attempted.mode === "mic" ? "錄音" : "打字"}作答「${label(attempted.key)}」。今局有 ${answered.filter(entry => entry.mode === "type" || entry.mode === "mic").length} 題可供你重讀或回聽。`;
  } else if (chosen.length) {
    good = `你喺「${label(chosen[0].key)}」揀咗「${chosen[0].text}」作答題方向。`;
  } else {
    good = answered.length ? "今局已提交回答，未見具體做法或例子。可以先用一句話講出你嘅想法。" : "今局未有提交回答，暫時未有內容可以回顧。";
  }

  // Choose one specific next step, never infer ability from word count or audio.
  const unsure = answered.find(isUncertain);
  const skipped = ranked.find(entry => entry.mode === "skip" && entry.key !== "closing");
  const missingSource = written.find(entry => entry.key === "evidence" && !entry.citedMaterial?.detail);
  const target = unsure ?? skipped ?? missingSource ?? chosen[0] ?? spoken[0] ?? written[0] ?? ranked[0];
  const name = `「${label(target.key)}」`;
  const hint = target.improvement || target.next || "";
  let next = name + "可以再練一次。" + hint;
  if (target === unsure) next = name + "可以先請老師澄清，再試用一句自己嘅說話回答。" + hint;
  else if (target === skipped) next = name + "今局略過咗。下次先試答呢題。" + hint;
  else if (target === missingSource) next = target.citedMaterial
    ? "有標記資料，但未辨認到相關細節。試用其中一項數字或觀察，解釋點解你會咁揀。"
    : "即場材料題未辨認到引用。試標記資料 A 或 B，再用一項數字或觀察解釋你嘅決定。";
  else if (target.mode === "choice") next = name + "只揀咗方向。試用自己嘅例子，打字或錄音答一次。" + hint;
  else if (target.mode === "mic") next = "回聽" + name + "嘅錄音，自評有冇做到以下重點。" + hint;
  return {target,heading,good,next};
}

export function motivationSummary([example,link]) {
  if (example && link) return "按你嘅自評，你講咗具體親身例子，亦解釋咗同課程嘅關係。下一局試用另一個例子。";
  if (example) return "按你嘅自評，你講咗具體親身例子。再加一句解釋嗰個細節點解令你想學某項能力。";
  if (link) return "按你嘅自評，你解釋咗經歷同課程嘅關係。再講一個你做過或者親身留意到嘅細節。";
  return "重讀或回聽報讀動機，勾選自己做到嘅部分。自評只用嚟提供呢一題嘅練習建議。";
}
