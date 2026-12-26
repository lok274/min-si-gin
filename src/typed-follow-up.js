// Look for one detail in the submitted text. Every quotation comes from the
// answer itself, and the practice stays in the browser.
const detailPatterns = [
  ["result", /(?:\d+(?:\.\d+)?\s*[%％]|(?:減少|增加|提高|改善|降低|有\s*\d+\s*人|縮短|减少|缩短)|\b(?:reduc(?:ed|tion)|increased|improved|dropped|saved|rose|cut by)\b)/iu],
  ["challenge", /(?:分歧|意見不合|意見唔同|出錯|出错|出問題|遇到|困難|困难|未能|唔成功|有矛盾|搞錯|搞错|\b(?:disagreed?|conflicts?|struggled?|failed|inconsistent|mistakes?|missed|got stuck)\b)/iu],
  ["choice", /(?:決定|决定|選擇|选择|揀咗|先揀|優先|优先|\b(?:decided|chose|choose|prioritis(?:ed|e)|prioritiz(?:ed|e)|opted for)\b)/iu],
  ["action", /(?:負責|负责|協調|协调|分工|安排|整理|記錄|记录|設計|设计|測試|测试|驗證|验证|核對|核对|分析|比較|比较|修正|修改|收集|訪問|访问|量度|檢查|检查|\b(?:responsible for|led|coordinat\w*|organis\w*|organiz\w*|design\w*|collect\w*|record\w*|measur\w*|test\w*|check\w*|verif\w*|analys\w*|analyz\w*|compar\w*|revis\w*|interviewed|built|wrote)\b)/iu],
  ["learning", /(?:想(?:學|学|掌握|了解)|希望(?:學|学|掌握|了解|培養|培养)|\b(?:want(?:ed)? to (?:learn|understand|develop)|hope to (?:learn|develop)|learn more about)\b)/iu],
];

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
    question:["喺嗰個情況，你親手做嘅第一步係咩？","在那個情況下，你親自做的第一步是甚麼？","What was the first step you personally took in that situation?"],
    guide:["講一個你自己做過嘅步驟，交代當時點解咁做。","說明你親自採取的一個步驟，以及當時這麼做的原因。","Describe one step you personally took and what led you to take it."],
  },
  assessAction: {
    question:["你當時點知道呢個做法有冇幫助？","你當時如何判斷這個做法有沒有幫助？","How did you tell whether that action helped?"],
    guide:["揀一個前後差異，講你實際觀察到啲咩。","指出一項前後差異，說明你實際觀察到甚麼。","Describe one change you observed before and after your action."],
  },
  verifyResult: {
    question:["你當時用咩資料核對呢個結果？","你當時用甚麼資料核對這個結果？","What evidence did you use to check that result?"],
    guide:["指出你用過嘅資料同核對方法。","指出你使用的資料及核對方法。","Name the evidence you used and explain how you checked it."],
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
};

const questionProbes = {
  motive: { learning:"applyLearning", default:"courseLink" },
  experience: { result:"verifyResult", action:"assessAction", choice:"assessAction", default:"personalAction" },
  scenario: { result:"verifyPlan", challenge:"addressChallenge", action:"testPlan", choice:"testPlan", default:"verifyPlan" },
};

function findDetail(answer) {
  const clauses = answer.split(/[\r\n。！？!?；;，]+|,(?=\s)|\.(?=\s|$)/u);
  let firstDetail;
  let learningDetail;
  for (const raw of clauses) {
    const text = raw.replace(/\s+/gu," ").trim();
    const han = text.match(/\p{Script=Han}/gu) ?? [];
    const words = text.toLowerCase().match(/[a-z]+(?:['’][a-z]+)?/gu) ?? [];
    const usefulWords = words.filter(word => !fillerWords.has(word.replace("’","'")));
    const distinctWords = new Set(usefulWords).size;
    if (han.join("").replace(vagueChinese,"").length < 2 && !distinctWords && !/\d/.test(text)) continue;
    let detail;
    for (const [kind,pattern] of detailPatterns) {
      const match = pattern.exec(text);
      if (match && (han.length >= 4 || distinctWords >= 2 || (kind === "result" && /\d/.test(text)))
        && (!detail || match.index < detail.index)) {
        detail = {kind,text,index:match.index};
      }
    }
    if (detail && detail.kind !== "learning") return detail;
    learningDetail ??= detail;
    if (han.length >= 6 || distinctWords >= 3) firstDetail ??= {kind:"default",text,index:0};
  }
  return learningDetail || firstDetail;
}

function excerpt({text,index}) {
  const characters = Array.from(text);
  const limit = 84;
  if (characters.length <= limit) return text;
  const marker = Array.from(text.slice(0,index)).length;
  const from = Math.min(Math.max(0,marker - 20),characters.length - limit);
  const to = from + limit;
  return (from ? "…" : "") + characters.slice(from,to).join("").trim() + (to < characters.length ? "…" : "");
}

export function typedFollowUp(key, answer, language) {
  const choices = questionProbes[key];
  if (!choices) return undefined;
  const detail = findDetail(answer);
  if (!detail) return undefined;
  const quote = excerpt(detail);
  const probe = choices[detail.kind] || choices.default;
  const {question,guide} = probes[probe];
  const chinese = language === "cmn-Hant" ? 1 : 0;
  const zh = `你提到「${quote}」。${question[chinese]}`;
  const en = `You mentioned “${quote}”. ${question[2]}`;
  return {
    zh,en,meaning:zh,choices:[],personalized:true,probe,
    answer:{next:guide[chinese],zh:guide[chinese],en:guide[2]}
  };
}
