// Starting points, never ceilings or scores. Keep grade out of public lesson
// identifiers, institutional records and saved practice references.
const aims=[
  null,
  {name:"中一",focus:"說出一件喜歡做的小事",priority:["intro","experience","motive"],
    checks:["我講出一件想試的事。","我講出自己喜歡的部分。"],
    next:"揀一件生活小事，講清楚你最喜歡哪一步。",tip:"Choose an everyday activity and describe the part you enjoy most."},
  {name:"中二",focus:"找出興趣和強項",priority:["experience","motive","intro"],
    checks:["我指出一項想試的活動。","我說明想練習的技巧。"],
    next:"比較兩種做法，講清楚你喜歡哪一種和想練的技巧。",tip:"Compare two approaches and name a skill you would like to practise."},
  {name:"中三",focus:"解釋選科理由",priority:["motive","study-plan","experience"],
    checks:["我指出一科想了解的選修科。","我說明它和興趣的關係。"],
    next:"把興趣連到一科想讀的選修科，用一個活動說明原因。",tip:"Connect your interest to an elective using one activity as an example."},
  {name:"中四",focus:"用個人經歷說明自己的角色",priority:["experience","intro","study-plan"],
    checks:["我描述一次課堂或課外活動。","我說明自己做了甚麼或留意到甚麼。"],
    next:"用一次課堂或課外活動，說清楚自己的角色和一項收穫。",tip:"Describe your role in a school activity and one thing you learnt."},
  {name:"中五",focus:"把能力連到目標課程",priority:["motive","scenario","experience"],
    checks:["我用例子說明一項能力。","我把這項能力連到課程內容。"],
    next:"用一個實例說明你的能力，再連到一項想深入學習的課程內容。",tip:"Use one example to link a skill to something you want to study."},
  {name:"中六",focus:"用證據回應追問及不同意見",priority:["evidence","collaboration","scenario","motive"],
    checks:["我交代自己的行動及結果。","我解釋這段經歷如何支持報讀決定。"],
    next:"交代行動、結果和反思，說明這段經歷如何支持你的報讀決定。",tip:"Explain your action, its outcome and what it taught you about your choice."}
];
export const gradeAim=grade=>Number.isInteger(grade)?aims[grade]:undefined;

// Use a classroom task for junior students and the actual study topic for
// seniors. All questions, tips and examples are simulated practice content.
export function motivationAtGrade(grade,lang,task,topic) {
  const aim=gradeAim(grade);
  if(!aim)return;
  const [activity,action]=task??["完成一個課堂小任務","complete a class activity"];
  const [subject,field]=topic;
  const [yue,cmn,en,zhExample,enExample]=[
    null,
    [`如果有機會${activity}，你最想試邊一步？`,`假如有機會${activity}，你最想嘗試哪一步？`,`If you could ${action}, which part would you like to try?`,
      "我最想先試做一次，再把步驟畫出來。我喜歡用圖畫跟同學分享自己的發現。","I'd try it once and draw the steps. I enjoy sharing what I discover through pictures."],
    [`如果同學邀請你一齊${activity}，你最想練好邊種技巧？`,`如果同學邀請你一起${activity}，你最想練習哪種技巧？`,`If your classmates asked you to ${action}, which skill would you like to practise?`,
      "我想練習聆聽。比起自己決定做法，我更喜歡先問清楚同學的需要。","I'd practise listening. I prefer asking what my classmates need to deciding everything myself."],
    [`如果想學識${activity}，你會考慮揀邊科高中選修科？`,`如果想學會${activity}，你會考慮哪一科高中選修科？`,`If you wanted to learn to ${action}, which senior secondary elective would you explore?`,
      "我會先了解經濟科。上次安排班會活動時，我發現時間有限，想學懂比較不同選擇的代價。","I'd explore economics. Planning a class event with limited time made me curious about the cost of different choices."],
    [`有邊次課堂或者課外活動令你想了解「${subject}」？`,`哪一次課堂或課外活動令你想了解「${subject}」？`,`Which school activity made you curious about ${field}?`,
      "我在專題中整理同學的意見，發現同一個問題可以有不同解讀。我想了解這個領域怎樣處理分歧。","I organised feedback for a class project and noticed different readings of one question. I'd like to learn how this field deals with disagreement."],
    [`用一個例子講下，你有邊項能力可以幫你學「${subject}」？`,`請用一個例子說明，你的哪項能力有助學習「${subject}」？`,`What skill would help you study ${field}? Use one example.`,
      "我習慣核對細節。整理活動紀錄時，我發現兩份表格的日期有出入，先回查原件。我想把這種習慣用在課程的專題上。","I check details. When two dates in our activity records differed, I checked the originals. I would bring that habit to course projects."],
    [`邊次親身經歷令你決定報讀呢個課程？請用行動同結果講清楚同「${subject}」嘅關係。`,`哪次親身經歷讓你決定報讀這個課程？請用行動和結果說明它與「${subject}」的關係。`,`Which experience led you to apply? Link your action and its outcome to ${field}.`,
      "我曾把活動指引分成三步，請兩位新同學試用，兩人都能獨立完成。這讓我看到先試再改的價值，也想在課程中學習怎樣檢驗成效。","I split our instructions into three steps. Two new classmates then completed the task independently. That showed me the value of testing an idea and made me want to learn how to evaluate it on the programme."]
  ][grade];
  const zh=lang==="cmn-Hant"?cmn:yue;
  return {zh,en,meaning:zh,choices:[],clarification:[aim.next,aim.tip],
    answer:{zh:zhExample,en:enExample,next:aim.next}};
}

const cues={
  intro:[
    ["用一件日常小事介紹自己就可以。","One everyday example is enough."],
    ["選一件能看出你強項的小事。","Pick an activity that shows one strength."],
    ["可以從喜歡的科目說起。","You can start with a subject you enjoy."],
    ["舉一個你親自參與的例子。","Give an example of your own contribution."],
    ["把一項強項連到想學的內容。","Connect one strength to what you want to study."],
    ["用具體成果支持你的重點。","Support your main point with a concrete outcome."]],
  scenario:[
    ["先想像自己在場，從第一步說起。","Imagine being there. Start with one step."],
    ["可以先比較兩種做法。","You can start by comparing two approaches."],
    ["說明你會用哪一科學到的方法。","Name a method you learnt in a subject."],
    ["分清自己的行動和團隊的分工。","Make your own role clear."],
    ["說明如何檢查做法是否有效。","Explain how you would check whether your plan worked."],
    ["指出一項限制，以及可以驗證判斷的證據。","Identify a limitation and evidence that could test your judgement."]]
};
export function gradeCue(grade,key,lang) {
  const line=cues[key]?.[grade-1];
  return line?.[lang==="en"?1:0];
}
export function gradeStep(grade,key) {
  const aim=gradeAim(grade);
  if(!aim)return;
  if(key==="motive")return aim.next;
  if(key==="intro"||key==="scenario")return gradeCue(grade,key,"zh-HK");
  if(key==="experience")return [
    "講一件小事和你最喜歡的一步。","說明一次活動讓你發現哪項強項。","說明這件事如何影響你選科。",aim.next,
    "用親身行動說明你準備好學習哪項課程內容。","用具體成果說明自己的貢獻，再說下次會改善哪一步。"][grade-1];
  if(key==="evidence")return grade<=3?"先找出資料 A 或 B 的一個數字，說明自己看到甚麼。":"引用資料 A 或 B 的細節，再指出一項仍未能確定的地方。";
  if(key==="collaboration")return grade<=3?"用自己的話回應同學的一個想法。":"先回應不同意見，再提出小組可以驗證的方案。";
}

// Do not infer anything about a recording. A neutral question can follow it.
// Specific probes (evidence, limitations, plans, explicit references) win.
export function juniorFollow(grade,lang,follow) {
  if(!gradeAim(grade) || grade>3 || follow?.sourceKey ||
    (follow && !["courseLink","shortMotive"].includes(follow.probe)))return follow;
  const [yue,cmn,en,guide,tip,example,model]=[
    null,
    ["邊件小事令你想試？","哪件小事讓你想試一試？","What made you want to try it?",
      "說一件你見過或做過的小事。","Describe one thing you saw or did.",
      "我見到同學示範後，發現原來自己都可以試第一步。","I watched a classmate demonstrate it and realised I could try the first step."],
    ["你會點練習呢個技巧？","你會怎樣練習這項技巧？","How would you practise that skill?",
      "提出一次能在學校做到的練習。","Suggest one way to practise at school.",
      "我會在下次小組活動試一次，再請同學指出一個可以改善的地方。","I'd try it during our next group activity and ask a classmate for one suggestion."],
    ["你會點了解呢科適唔適合自己？","你會怎樣了解這一科是否適合自己？","How would you find out whether this subject suits you?",
      "說明一個可以在選科前試做的活動。","Name an activity you could try before choosing.",
      "我會問老師借一份高中習作，試做一題，看看自己是否喜歡這種學習方式。","I'd ask to try a question from a senior class and see whether I enjoy working that way."]
  ][grade];
  const zh=lang==="cmn-Hant"?cmn:yue;
  return {zh,meaning:zh,en,choices:[],drillFollow:true,clarification:[guide,tip],answer:{zh:example,en:model,next:guide}};
}
