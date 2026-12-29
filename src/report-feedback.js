import {gradeAim,gradeStep} from "./grade-practice.js";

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
  // A lack of experience alone is valid. Strip this introduction only when
  // there is a second clause, then test the entire remaining answer.
  text = text.replace(/^(?:我)?(?:暫時|還|仲)?(?:從未|未曾|未|冇|沒(?:有)?|没(?:有)?)(?:試過|试过|做過|做过|(?:相關|相关|呢方面|這方面|親身)?(?:經驗|经验))[,。\s]*(?:所以|亦|也)?(?=我|唔|不|諗|想|都|仲|還|真)/u,"")
    .replace(/^i(?:['’]ve| have)? (?:no (?:relevant )?experience|(?:never|haven['’]t|have not) (?:tried|done)(?: (?:it|this))?(?: before)?)[,.\s]+(?:(?:so|and) )?(?=i\b|not sure|no idea)/u,"");
  // Whole answers only. A hesitant opening followed by a proposal is still an attempt.
  if (/^(?:我)?(?:真係|真的|真是|實在|实在|而家|暫時|暂时|依家|都|還是|還|真|完全|有啲|有點|有点|仲)*(?:唔知|唔知道|唔識|不知道|不懂|不會|不会|不清楚|諗唔到|想不到|沒有想法|冇諗法)(?:應該|应该|該|该|要)?(?:點樣|點|如何|怎樣|怎样|怎麼|怎么)?(?:回答|作答|答|做|講|說|说)?(?:呢條問題|這個問題|这个问题|這道題|这道题|呢題|這題|这题|呢個問題|呢一題)?(?:呀|啊|喎|啦)?$/u.test(text)
      || /^(?:i(?:['’]m| am)? )?(?:really |honestly |just |still )*(?:don['’]?t know|do not know|can['’]?t answer|cannot answer|not sure|have no idea)(?: how to (?:answer|respond to)| what to (?:say|do))?(?: this| that| the)?(?: question| one)?$/u.test(text)) return true;
  return !/[\p{L}\p{N}]/u.test(text)
    || /^(?:我)?(?:唔知(?:道|點答)?|唔識(?:答)?|不知道|不清楚|不懂|不知道怎麼答|未諗到|諗唔到|冇諗法|算啦|跳過|ok(?:ay)?|idk|n\/a|no idea|(?:i )?(?:don['’]?t know|do not know|am not sure)|i['’]m not sure|not sure|pass|skip)(?:呀|啊|喎|啦)?$/u.test(text);
}

function nextStep(entry,grade) {
  const probe=entry.followUp?.probe;
  const specific=probe && !["courseLink","shortMotive","shortExperience","shortScenario"].includes(probe);
  return (specific && entry.followUp.answer?.next) || gradeStep(grade,entry.key) ||
    entry.followUp?.answer?.next || entry.improvement || entry.next || "";
}

export function reportHighlights(entries,label,grade) {
  const byKey = new Map(entries.map(entry => [entry.key,entry]));
  const order=[...new Set([...(gradeAim(grade)?.priority??[]),...priority])];
  const ranked = order.map(key => byKey.get(key)).filter(Boolean);
  // Short drills can add a follow-up to any topic, including introductions.
  for (const entry of entries) if (!priority.includes(entry.key)) ranked.push(entry);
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
  const hint = nextStep(target,grade);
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

// Compare submitted answers, never infer a score or a transcript.
export function retryHint(before,after,changed,grade) {
  if (!before || !after || before.key!==after.key) return "";
  if (after.mode==="mic") return before.mode==="mic" && !changed
    ? "依次回聽兩段錄音，留意哪一次較早講出重點。"
    : "回聽今次錄音，檢查第一句有沒有直接回應題目。";
  if (after.mode==="skip") return "今次略過了這一題。下次可先用一句話回答。";
  if (after.mode==="choice") return "今次選了答題方向。試補充一個自己的例子。";
  if (after.mode!=="type") return "";
  const step=nextStep(after,grade);
  if (isUncertain(after)) return "仍未想到答法，可以先請老師澄清。"+step;
  if (changed) return "情境已改變，檢查今次的做法能否回應新條件。"+step;
  if (before.mode==="skip" || isUncertain(before)) return "今次已嘗試作答。"+step;
  if (before.mode==="mic") return "回聽第一次錄音，再對照今次文字。"+step;
  if (before.mode==="choice") return "對照第一次選的方向和今次寫下的答案。"+step;
  if (before.text===after.text) return "兩次文字相同。試換一個角度回答。"+step;
  return "對照兩次答案，找出一處改動。"+step;
}

export function motivationSummary([example,link],entry) {
  if (entry?.followUp?.probe === "exploreInterest") {
    if (example && link) return "按你嘅自評，你有一個想了解嘅問題，亦講咗探索方法。下次試講點樣知道自己有進展。";
    if (example) return "你已提出感興趣嘅問題。試講一個做得到嘅方法，幫你搵答案。";
    if (link) return "你已提出探索方法。再講清楚最想了解邊個課程問題。";
    return "諗一個想了解嘅問題，再講可以點樣探索。唔需要假設自己做過。";
  }
  const aim=gradeAim(entry?.grade);
  if(aim){
    if(example && link)return "按你的自評，兩個重點都已提及。再試用另一個例子。";
    return aim.next;
  }
  if (example && link) return "按你嘅自評，你講咗具體親身例子，亦解釋咗同課程嘅關係。下一局試用另一個例子。";
  if (example) return "按你嘅自評，你講咗具體親身例子。再加一句解釋嗰個細節點解令你想學某項能力。";
  if (link) return "按你嘅自評，你解釋咗經歷同課程嘅關係。再講一個你做過或者親身留意到嘅細節。";
  return "重讀或回聽報讀動機，勾選自己做到嘅部分。自評只用嚟提供呢一題嘅練習建議。";
}
