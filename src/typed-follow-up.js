import { isUncertain } from "./report-feedback.js";
import { scanAnswer, excerpt } from "./answer-signals.js";
import {answerClues} from "./answer-clues.js";

const vagueChinese = /(?:我哋|我們|我们|我|其實|其实|覺得|觉得|認為|认为|可能|只係|只是|就係|就是|會|会|先|想|應該|应该|都|真係|真的|非常|好|很|太|比較|比较|有啲|有|呢個|这个|這個|呢件事|這件事|这件事|會做|去做|做|係|是|嘅|的|喇|啦|呀|啫|啊|吧|了|咗|不清楚|唔清楚|不知道|唔知道|唔知|唔識|點答|怎麼答|諗唔到|沒想法|冇諗法|唔記得|忘記|隨便|努力|盡力|學習|学习|感興趣|興趣|兴趣|有用|重要|想試|做好|做到|幾好|唔錯|差唔多|可以|沒甚麼|没什么|提升自己|好多嘢|很多東西|很多东西|想學|想学|負責|负责|分析|核對|核对|測試|测试|試下|睇下|睇吓)/gu;
const fillerWords = new Set("a an the i me my myself we our us they it this that these those is was are were be to of in on for and or but at by with so very really just then first would will could can should did do was not no don't didn't can't maybe think thing things stuff something know best fine good interested interest like want some anything well".split(" "));

const probes = {
  courseLink: {
    question:["呢個細節點樣影響你揀呢個課程？","這個細節如何影響你選擇這門課程？","How did that detail influence your decision to apply for this programme?"],
    guide:["講返當時你留意到嘅一點，再連到你想喺課程學嘅能力。","說明當時你留意到的細節，再連到你希望透過課程培養的能力。","Explain what you noticed and link it to a skill you want to develop on the programme."],
  },
  applyLearning: {
    question:["你最想用呢項能力處理邊個實際問題？","你最想用這項能力解決哪一個實際問題？","What practical problem would you most like to tackle with that skill?"],
    guide:["揀一個實際問題，講清楚呢項能力可以點幫到你。","選一個實際問題，說明這項能力可以如何幫助你。","Name one practical problem and explain how the skill would help you tackle it."],
  },
  personalAction: {
    question:["喺嗰個情況，你有冇親自做過啲咩？如果有，第一步係咩？","在那個情況下，你有親自參與嗎？如果有，第一步是甚麼？","Were you personally involved? If so, what was your first step?"],
    single:["如果有份參與，你做嘅第一步係咩？","如果你有參與，第一步做了甚麼？","If you were involved, what was your first step?"],
    guide:["講一個你自己做過嘅步驟，交代當時點解咁做。","說明你親自採取的一個步驟，以及當時這麼做的原因。","Describe one step you personally took and what led you to take it."],
  },
  assessAction: {
    question:["你當時點知道呢個做法有冇幫助？","你當時如何判斷這個做法有沒有幫助？","How did you tell whether that action helped?"],
    guide:["揀一個前後差異，講你實際觀察到啲咩。","指出一項前後差異，說明你實際觀察到甚麼。","Describe one change you observed before and after your action."],
  },
  verifyResult: {
    question:["你可以用咩資料核對呢個結果？","你可以用甚麼資料核對這個結果？","What evidence could you use to check that result?"],
    guide:["指出可以用嘅資料同核對方法。","指出可以使用的資料及核對方法。","Name one source and explain how you would check it."],
  },
  testPlan: {
    question:["你會用邊項準則判斷呢個做法有冇效？","你會用哪項準則判斷這個做法是否有效？","What criterion would you use to tell whether that approach works?"],
    guide:["講一項可以觀察嘅指標，再講點樣比較結果。","說明一項可觀察的指標，以及你會如何比較結果。","Choose one observable measure and explain how you would compare the results."],
  },
  verifyPlan: {
    question:["你會先核對邊項資料，確認呢個判斷？","你會先核對哪項資料來驗證這個判斷？","What evidence would you check first to verify that conclusion?"],
    guide:["指出一個原始資料來源，講清楚佢可以驗證邊一點。","指出一個原始資料來源，說明它能驗證哪一點。","Name an original source and explain what it could verify."],
  },
  addressChallenge: {
    question:["你會先做咩去處理呢個問題？","你會先採取哪一步來應對這個問題？","What would you do first to address that problem?"],
    guide:["講一個即時可行嘅步驟，同佢處理到嘅問題。","提出一項立即可行的步驟，說明它能處理甚麼問題。","State one immediate action and the part of the problem it would address."],
  },
  firstTry: {
    question:["未試過都可以。假設有機會試一次，你會由邊一小步開始？","還沒有相關經驗也可以。假如有機會嘗試，你會從哪一小步開始？","It's fine if this is new to you. If you had a chance to try, what small step would you start with?"],
    guide:["用假設講一個做得到嘅步驟，再解釋點解。","假設有機會嘗試，提出一個能做到的步驟並解釋原因。","Describe a realistic first step as a possibility and explain why."],
  },
  exploreInterest: {
    question:["未有親身經驗都可以。你想由邊個問題開始了解呢科？","沒有親身經驗也可以。你想從哪個問題開始了解這個學科？","You can start with a question. What would you like to find out about this subject?"],
    guide:["講一個好奇嘅問題，再講會點了解。","提出一個感興趣的問題和一個探索方法。","Give a question that interests you and a way to explore it."],
  },
  observation: {
    question:["你親眼見到或者聽到邊個細節？有冇其他可能嘅解釋？","你實際看到或聽到哪個細節？還有其他可能的解釋嗎？","What did you actually see or hear? Could there be another explanation?"],
    single:["你親眼見到或者聽到邊個細節？","你實際看到或聽到哪個細節？","What did you actually see or hear?"],
    guide:["分開講觀察到嘅事同你嘅推測。","分開說明觀察到的事實和你的推測。","Separate an observation from what you inferred."],
  },
  teamRole: {
    question:["呢件事入面，你自己參與咗邊一部分？如果主要係旁觀，可以講你留意到嘅一點。","你自己參與了哪一部分？如果主要是旁觀，可以說明一項觀察。","Which part, if any, did you contribute yourself? If you mainly observed, describe one detail you noticed."],
    guide:["分清小組做到嘅事同自己嘅角色，旁觀亦可以如實講。","分清小組成果和自己的角色，也可以如實說明你觀察到的事。","Distinguish your own role or observation from the group's work."],
  },
  fairComparison: {
    question:["前後兩次有咩條件要一樣，先可以公平比較？","前後兩次需要保持哪些條件一致，才可以公平比較？","Which condition needs to stay the same for a fair before-and-after comparison?"],
    guide:["講出一個要保持一致嘅條件，解釋改咗會點影響結果。","指出一個需要保持一致的條件，解釋變動會怎樣影響結果。","Name a condition to keep fixed and explain how a change could affect the outcome."],
  },
  evidenceLimit: {
    question:["呢份資料仲有咩答唔到？你會再搵邊項證據核實？","這份資料還有甚麼無法說明？你會再找哪項證據核實？","What can this evidence not tell you? What further check would help?"],
    single:["呢份資料仲有咩答唔到？","這份資料還有甚麼無法說明？","What can this evidence not tell you?"],
    guide:["指出資料嘅一個限制，再講點樣補證。","指出資料的一個限制和補充證據的方法。","Identify one limitation and one additional check."],
  },
  planLimit: {
    question:["有咩情況會令你嘅判斷唔準？你會點調整個方案？","哪些情況可能影響你的判斷？你會如何調整方案？","What could make your conclusion unreliable, and how would you adapt the plan?"],
    single:["有咩情況會令你嘅判斷唔準？","哪些情況可能影響你的判斷？","What could make your conclusion unreliable?"],
    guide:["揀一項風險，講一個針對佢嘅調整。","選一項風險，說明針對它的調整。","Identify one risk and a change that addresses it."],
  },
  tradeOff: {
    question:["考慮埋呢個限制，你會保留邊一步、改邊一步？點解？","考慮這項限制，你會保留哪一步，調整哪一步？為甚麼？","Given that constraint, what would you keep and what would you change? Why?"],
    single:["考慮埋呢個限制，你最想保留邊一步？","考慮這項限制，你最希望保留哪一步？","Given that constraint, which step would you keep?"],
    guide:["講清楚要保障嘅目標，同可以調整嘅做法。","說明需要保留的目標和可以調整的方法。","Explain which goal matters most and where you can compromise."],
  },
  transfer: {
    question:["如果換一個情況，你會點應用呢個體會？","換一個情境，你會如何應用這個體會？","How would you apply that insight in a different situation?"],
    guide:["用另一個情況示範你會點做。","用另一個情境示範你的做法。","Choose another situation and explain what you would do."],
  },
  shortMotive: {
    question:["試由一樣你好奇嘅嘢講起。呢科有咩係你想了解多啲？","試從你感興趣的事物說起。你想多了解這門學科的哪一方面？","Start with something you are curious about. What would you like to understand better in this subject?"],
    guide:["揀一個想學嘅課題，講一個原因。","選一個想學習的課題，說明一個原因。","Name a topic and one reason you are interested in it."],
  },
  shortExperience: {
    question:["試講一件身邊嘅小事，你做過或者留意到啲咩？未試過就講你想點試。","可以從一件日常小事開始。你做過或觀察到甚麼？還未試過也可以說說你想如何嘗試。","Think of an everyday example. What did you do or notice? If this is new, what would you try?"],
    single:["試講一件身邊嘅小事，你做過或者留意到啲咩？未試過就講你想點試。","可以從一件日常小事開始。你做過或觀察到甚麼？還未試過也可以說說你想如何嘗試。","Think of an everyday example. What did you do or notice?"],
    guide:["一句講情況，一句講自己嘅觀察或想試嘅做法。","用一句話交代情境，再說明一個觀察或想嘗試的做法。","Set the scene and give one observation or possible action."],
  },
  shortScenario: {
    question:["試將問題拆細。你想先了解邊一件事，點解？","先把問題分成小步。你想先了解哪一件事？為甚麼？","Let's break it down. What one thing would you find out first, and why?"],
    single:["試將問題拆細。你想先了解邊一件事，點解？","先把問題分成小步。你想先了解哪一件事？","Let's break it down. What one thing would you find out first, and why?"],
    guide:["講一項未知嘅資料，同佢會點影響決定。","指出一項未知的資料，說明它如何影響決定。","Identify one missing fact and explain how it affects your choice."],
  },
};

const prompts = { motive:"shortMotive",experience:"shortExperience",scenario:"shortScenario" };
// Mentioning a previous answer is not permission to reuse it. Only a
// positive reference may supply context. Treat disagreement as a fresh prompt.
const previous = /上(?:一)?[題题]|頭先(?:講|提|嗰)|剛才(?:說|提|講|的)|前面(?:講|提|說)|同上|(?:previous|last|earlier) (?:answer|example|question)|same as (?:before|above)/iu;
const declines = /唔同|不同|唔係|不是|不要|唔好|別用|無關|无关|冇關|沒(?:有)?關|没(?:有)?关|唔關|不(?:再|想|用|要|一樣|一样|相同|相關|相关)|另一|另外|\b(?:unrelated|unlike|different|another|instead|ignore|forget|not|no|nothing|don['’]?t|doesn['’]?t|isn['’]?t|separate)\b/iu;
const refersBack = /(?:上(?:一)?[題题]|頭先|剛才|前面).{0,8}(?:一樣|一样|相同|相似|提過|提到|講過|說過)|同上(?:[。.!！\s]|$)|(?:如|正如|就係|跟返|用返|沿用)(?:我)?(?:上(?:一)?[題题]|頭先|剛才|前面)|\bas (?:I |we )?(?:said|mentioned|explained|described)|\bsame as (?:before|above|(?:in )?(?:(?:my|the) )?(?:previous|last|earlier) (?:answer|example|question))/iu;

function hasDetail(text) {
  const han = text.match(/\p{Script=Han}/gu) ?? [];
  const words = text.toLowerCase().match(/[a-z]+(?:['’][a-z]+)?/gu) ?? [];
  const useful = words.filter(word => !fillerWords.has(word.replace("’","'")));
  return han.join("").replace(vagueChinese,"").length >= 2 || new Set(useful).size >= 2 || /\d/.test(text);
}

function nextProbe(key,text,senior) {
  const cue = scanAnswer(text);
  const action = cue.individual ?? cue.action ?? cue.choice;
  const change = cue.change ?? (cue.baseline && cue.later);
  const result = change ?? cue.result;
  const evidence = !cue.noProof && cue.source && cue.checked;
  const short = {probe:prompts[key]};
  if (isUncertain({key,mode:"type",text})) return cue.noExperience
    ? {probe:key==="motive" ? "exploreInterest" : "firstTry"} : short;
  // Use the same distinction as the S6 report. A verb in "I like designing"
  // or "I would design" does not imply a design was actually completed.
  if(senior&&key==="experience"){
    const clues=answerClues({key,mode:"type",text});
    if(!clues.action){
      if(clues.observe)return {probe:"observation",detail:{text:clues.observe,index:0}};
      if(!cue.noExperience&&!cue.future&&clues.intent&&action&&!cue.learning)
        return {probe:"testPlan",detail:{text:clues.intent,index:0}};
      if(clues.interest&&!cue.noExperience&&!clues.plan)return short;
    }
  }
  if (cue.noExperience && !cue.individual && !(action && (key === "scenario" || cue.future))) {
    if (cue.observer)
      return {probe:key === "motive" ? "courseLink" : "observation",detail:cue.observer};
    return {probe:key === "motive" ? "exploreInterest" : "firstTry",detail:cue.noExperience};
  }
  if (!hasDetail(text) && !(action && cue.future)) return short;
  if (cue.deniedRole && !action && !cue.observer) return short;
  if (key === "motive") {
    if (cue.learning) return {probe:"applyLearning",detail:cue.learning};
    return {probe:"courseLink",detail:cue.observer ?? cue.reflection ?? action ?? {text,index:0}};
  }
  if (key === "experience" && cue.reflection && !cue.observer) return {probe:"transfer",detail:cue.reflection};
  if (key === "experience" && cue.learning && !cue.individual && !cue.team && !cue.observer && !result)
    return {probe:"firstTry",detail:cue.learning};
  // Keep plans hypothetical. Do not ask a student for outcomes from a step
  // they only proposed, even if the sentence contains a target percentage.
  if (key === "scenario" || cue.future) {
    if (action && cue.constraint && (cue.metric || result || evidence)) return {probe:"tradeOff",detail:cue.constraint};
    if (action && (cue.metric || change || evidence)) return {probe:"planLimit",detail:cue.metric ?? change ?? cue.source};
    if (action) return {probe:"testPlan",detail:action};
    if (cue.challenge) return {probe:"addressChallenge",detail:cue.challenge};
    return {probe:"verifyPlan",detail:result ?? cue.observer ?? {text,index:0}};
  }
  if (!cue.individual && cue.observer) return {probe:"observation",detail:cue.observer};
  if (!cue.individual && cue.team) return {probe:"teamRole",detail:cue.team};
  if (result && evidence) return {probe:"evidenceLimit",detail:result};
  if (change) return {probe:"fairComparison",detail:change};
  if (result) return {probe:"verifyResult",detail:result};
  if (cue.noProof) return {probe:"testPlan",detail:cue.noProof};
  if (action) return {probe:"assessAction",detail:action};
  if (cue.challenge) return {probe:"personalAction",detail:cue.challenge};
  return short;
}

// Only borrow a detail on an explicit reference to an earlier answer. Never
// consult a later response retained while a student steps back to edit.
const earlier = {motive:["intro"],experience:["motive-follow","motive","intro"],
  scenario:["study-plan","experience-follow","experience","motive-follow","motive","intro"]};

export function typedFollowUp(key, answer, language, {previousAnswers,automatic=false,task,senior=false} = {}) {
  if (!Object.hasOwn(prompts,key) || !answer?.trim()) return undefined;
  const text = answer.trim();
  let {probe,detail} = nextProbe(key,text,senior);
  let sourceKey;
  const unrelated = previous.test(text) && declines.test(text);
  if (unrelated && (!detail || detail.text === text && ["verifyPlan","courseLink"].includes(probe))) {
    probe = prompts[key];
    detail = undefined;
  }
  if (!unrelated && refersBack.test(text) && previousAnswers && !scanAnswer(text).noExperience &&
      (!detail || detail.text === text && ["verifyPlan","courseLink"].includes(probe))) {
    for (const priorKey of earlier[key]) {
      const prior = previousAnswers.get(priorKey);
      if (!prior || prior.mode === "skip") continue;
      if (prior.mode !== "type" || !prior.text?.trim()) break;
      const context = nextProbe(key,prior.text.trim(),senior);
      if (context.detail && !["firstTry","exploreInterest"].includes(context.probe)) {
        ({probe,detail} = context);
        sourceKey = priorKey;
      }
      break;
    }
  }
  const {question:original,single} = probes[probe];
  const question = automatic && single ? single : original;
  const chinese = language === "cmn-Hant" ? 1 : 0;
  // Keep explicit references. Do not echo a disclaimer or recite a long
  // answer when the full original is already available for review.
  const omit = automatic && !sourceKey && (["firstTry","exploreInterest"].includes(probe) ||
    detail?.text.length>48 || earlier[key].some(k=>detail && previousAnswers?.get(k)?.followUp?.quote===detail.text));
  const quote = detail && !omit ? excerpt(detail) : undefined;
  const zhLead = sourceKey ? (chinese ? "你在前面的回答提到" : "你頭先提到") : "你提到";
  let zh = quote ? `${zhLead}「${quote}」。${question[chinese]}` : question[chinese];
  let en = quote ? `${sourceKey ? "Earlier you mentioned" : "You mentioned"} “${quote}”. ${question[2]}` : question[2];
  const starter=automatic && task && (probe==="firstTry" || probe==="shortScenario") ? task : undefined;
  const guide=probes[starter ? "firstTry" : probe].guide;
  if (starter) {
    const [action,enAction]=starter;
    zh=(probe==="firstTry" ? (chinese?"沒有經驗也沒關係。":"未試過都唔緊要。") : "") +
      (chinese ? `假設現在要你${action}，你會從哪一步開始？` : `假設而家要你${action}，你會由邊一步開始？`);
    en=(probe==="firstTry" ? "It's fine if this is new to you. " : "") +
      `If you had to ${enAction}, what would you do first?`;
  }
  return {
    zh,en,meaning:zh,choices:[],personalized:Boolean(detail),probe,sourceKey,starter,quote,
    clarification:[guide[chinese],guide[2]],
    answer:{next:guide[chinese],zh:guide[chinese],en:guide[2]}
  };
}
