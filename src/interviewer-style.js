// Training instructions are separate from the institution's published arrangements.
export const interviewerStyles = {
  standard: ["標準面試","保留原有提問、提示和自選計時。"],
  friendly: ["親切型","老師會鼓勵你從日常例子開始，追問時給你整理思路的提示。"],
  rigorous: ["嚴謹型","老師會請你交代資料來源、核對辦法及證據的限制。"],
  probing: ["追問型","追問時會請你拆解一個具體步驟，講清楚做法和結果。"],
  challenge: ["質疑型","老師會在追問或小組題加入不同意見或新限制，讓你即場調整。"],
  timed: ["時間限制型","每題自動開始 45 秒倒數。時間到會停錄並保留片段供回聽，仍可編輯或重試，不會自動交卷。"],
  quiet: ["沉默型","老師直接提問，收起額外提示，提交後不點頭。仍可隨時要求澄清或看資料。"]
};

const prompts = {
  friendly:{
    intro:["慢慢講，可以從一件日常小事開始。","Take your time. You can start with an everyday experience."],
    experience:["課堂習作或一次幫助同學的經歷也可以。","A class project or a time you helped someone will do."],
    follow:["先講最有把握的一點，再補充一個細節。","Start with the point you know best, then add one detail."],
  },
  rigorous:{
    motive:["請指出一項具體課程內容作例子。","Refer to one specific element of the programme."],
    experience:["請分清楚你親自做過和觀察到的事。","Distinguish what you did from what you observed."],
    "course-case":["請說明哪一項資料仍需核對。","Name one detail that still needs verification."],
    follow:["請分開講已有證據和仍待確認的部分。","Separate the evidence you have from what still needs checking."],
  },
  probing:{
    "motive-follow":["請具體描述你下一步會做的事。","Be specific about your next step."],
    "experience-follow":["請把第一步拆成兩個具體動作。","Break your first step into two concrete actions."],
    "scenario-follow":["做完這一步，怎樣知道值得繼續？","After this step, how will you decide whether to continue?"],
    "evidence-follow":["再說明你會請誰核對結果，以及原因。","Also explain who could check the result and why."],
    collaboration:["請說清楚誰先做甚麼，以及如何交接。","Explain who goes first and how they hand over."],
  },
  challenge:{
    "motive-follow":["假如第一年未能選修最感興趣的單元，你會怎樣調整學習計劃？","What if your favourite module is unavailable in year one? How would you adapt?"],
    "experience-follow":["如果同伴提出另一種看法，你會怎樣聆聽和回應？","How would you respond if a teammate saw things differently?"],
    "scenario-follow":["現在可用時間減半。請調整做法，保留最重要的一步。","Your available time has just been halved. Adapt your plan and keep the most important step."],
    "evidence-follow":["另一組得到相反結果。請說明如何處理這項分歧。","Another group found the opposite. Explain how to handle the discrepancy."],
    collaboration:["假設組員未能達成共識，請加一個公平的決定方法。","Assume the team cannot agree. Include a fair way to decide."],
  },
  timed:{all:["請先講重點，再用一項細節補充。","Lead with your main point, then add one detail."]},
};

export function styleCue(style,key,lang) {
  const set=prompts[style];
  if(!set) return "";
  const line=set[key] ?? (key.endsWith("-follow") ? set.follow : undefined) ?? set.all;
  return line?.[lang==="en"?1:0] || "";
}

export function stylePicker(style="standard") {
  const current=Object.hasOwn(interviewerStyles,style) ? style : "standard";
  return `<section class="style-picker"><label for="interviewer-style">面試官風格 <span>練習設定</span></label>
    <select class="select" id="interviewer-style" aria-describedby="style-description">
    ${Object.entries(interviewerStyles).map(([id,[name]])=>`<option value="${id}"${id===current ? " selected" : ""}>${name}</option>`).join("")}
    </select><p class="hint" id="style-description" role="status">${interviewerStyles[current][1]}</p></section>`;
}
