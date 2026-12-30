import {answerClues} from "./answer-clues.js";
import {isUncertain} from "./report-feedback.js";

// Each card asks one further question. Its hint and illustrative response
// address that question, even when the first follow-up changes after a retry.
const cards={
  "study-plan":[
    "如果每星期只得一個鐘，你會點檢查自己學到幾多？","如果每星期只有一小時，你會怎樣檢查學習進度？",
    "If you had just one hour each week, how would you check your progress?",
    "提出一個能重複的練習及檢查方法。","Name a repeatable task and a way to check it.",
    "我會每星期試做一題同類題目，記下哪一步仍然需要提示。","Each week I'd try a similar problem and note which step still needs a hint."
  ],
  "course-case":[
    "如果搵唔到你想要嘅資料，你會點向組員交代結論？","假如找不到所需資料，你會怎樣向組員解釋結論？",
    "If the information was unavailable, how would you explain your conclusion to the group?",
    "講清楚現有資料能支持甚麼，還有甚麼不確定。","Separate what the information supports from what remains uncertain.",
    "目前只能說這次測試有差異，未能知道是否適用於其他情況。","We saw a difference in this test. We don't know if it holds in other settings."
  ],
  practical:[
    "請示範一句說話，確認對方識唔識自己做下一步。","請示範一句話，確認對方能否獨立完成下一步。",
    "What would you say to check that the learner can do the next step independently?",
    "用邀請嘗試的方式檢查理解。","Invite the learner to demonstrate a step.",
    "不如你試做下一步，遇到不肯定的地方就停下來一起看看？","Would you like to try the next step and pause wherever you feel unsure?"
  ],
  closing:[
    "如果想親自了解呢一點，你會去邊度核實？","如果想親自了解這一點，你會到哪裏核實？",
    "Where could you check this information for yourself?",
    "選一個可靠來源，說出想核對的細節。","Name a reliable source and the detail you would check.",
    "我會先查當屆課程手冊，再把未說明的安排寫下來問學系。","I'd check the current programme handbook and ask the department about any arrangements it does not explain."
  ],
  "final-remarks":[
    "假如聽日就要開始準備，你會做邊件事？","假如明天就要開始準備，你會做哪一件事？",
    "What single step could you take tomorrow to prepare?",
    "提出一個明天可以實行的小行動。","Suggest a small step you could take tomorrow.",
    "我會先試做一份入門練習，把不懂的地方記下來。","I'd try an introductory exercise and note where I get stuck."
  ],
  first:[
    "當你第一次試，會搵邊個幫你睇吓做法啱唔啱？","第一次嘗試時，你會請誰幫你檢查做法？",
    "On your first try, who could help you check your approach?",
    "可以假設一個情況，說明會向誰請教甚麼。","Name someone and one thing you would ask them to check.",
    "我會請帶隊老師看看我的步驟，指出哪一步需要先示範。","I'd ask the teacher in charge to look at my steps and point out one that needs a demonstration."
  ],
  support:[
    "你可以先問清楚一件事。你想我解釋題目嘅邊一部分？","你可以先問清楚一件事。你想請我解釋題目的哪一部分？",
    "You can ask for clarification. Which part of the question would you like me to explain?",
    "直接說出不明白的地方，試用一句話請對方澄清。","Identify one uncertainty and ask the interviewer to clarify it.",
    "請問您想我舉一個例子，還是先說明我的考慮？","Would you like an example, or should I start by explaining my reasoning?"
  ],
  teammate:[
    "揀一個組員做過嘅步驟。下次一齊做，你想向佢學咩？","選一個組員做過的步驟。下次合作時，你希望向他學習甚麼？",
    "Choose one step a teammate took. What would you like to learn from them next time?",
    "可以說出組員的做法，再提出自己想學的具體技巧。","Name a teammate's action and the skill you would like to learn.",
    "組員把分工畫成流程圖。我想學他怎樣找出容易漏掉的步驟。","A teammate mapped out our tasks. I'd like to learn how they spot steps we might miss."
  ],
  role:[
    "假如我問你嘅組員，佢會點形容你負責嗰一部分？","假如我問你的組員，他會怎樣形容你負責的部分？",
    "How might a teammate describe your own part in that work?",
    "分清小組工作和自己的角色。只曾觀察也可以照說。","Separate your role from the team's. It is fine to describe an observation.",
    "小組決定改時間表，我負責逐一聯絡同學，核對他們能否出席。","The group changed the schedule. I contacted each member to check whether they could attend."
  ],
  observe:[
    "邊一點係你親眼見到，邊一點仲要問當事人？","哪一點是你親眼見到的，哪一點還要向當事人求證？",
    "What did you see for yourself, and what would you need to ask the person?",
    "分開觀察和推測。","Distinguish what you saw from what you inferred.",
    "我看到同學停在第二步。至於是否看不懂指示，我要先問他。","I saw a classmate stop at step two. I'd need to ask whether the instructions were unclear."
  ],
  alternative:[
    "同一個結果仲可以點解釋？你會點分辨？","同一個結果還有甚麼解釋？你會怎樣分辨？",
    "What else could explain the outcome, and how could you tell?",
    "提出另一個可能原因和一個查證方法。","Suggest another explanation and a way to test it.",
    "第二次參加的人可能較熟悉流程。我會分開比較新參加者的紀錄。","The second group might have known the process already. I'd compare records for first-time participants separately."
  ],
  verify:[
    "如果我想核實呢一點，可以睇邊份紀錄或者問邊個？","如果我想核實這一點，可以查看甚麼紀錄或詢問誰？",
    "What record or person could help us check that point?",
    "說明可以核對的資料和做法。未有紀錄就交代限制。","Explain how to check a source, or acknowledge what was not recorded.",
    "當時沒有計時，只能從交收表核對有多少人按時完成。","We did not time it. We can only check the handover sheet to see how many finished on time."
  ],
  study:[
    "入學後，你會用咩實際任務試吓呢項能力？","入學後，你會用哪項實際任務練習這種能力？",
    "What practical task would you use to develop that skill on the programme?",
    "把想學的能力放進一個可做到的練習。","Connect the skill to a specific learning task.",
    "我會向不熟悉課題的同學解釋一個概念，請他用自己的話重述一次。","I'd explain a concept to someone new to it and ask them to put it in their own words."
  ],
  motive:[
    "你查過嘅課程內容入面，邊一點最影響你嘅選擇？","你查閱過的課程內容中，哪一點最影響你的選擇？",
    "Of the programme features you have checked, which one matters most to your decision?",
    "選一項查證過的課程內容，說明它如何回應自己的需要。","Link one verified feature of the programme to a learning need.",
    "我想練習把理論用來處理實際問題，特別想了解這個課程怎樣讓學生試做和接受回饋。","I want to apply theory to practical problems. I'd like to learn how students here try out their ideas and get feedback."
  ],
  experience:[
    "假如下次有機會參與，你會預先處理邊個困難？","假如下次有機會參與，你會預先處理哪個困難？",
    "If you had the chance to take part next time, what difficulty would you prepare for?",
    "指出一個限制，再講下次的具體改動。","Name a limitation and one concrete change.",
    "上次到最後才發現分工重疊。下次我會在中途核對一次進度。","Last time we spotted duplicate work too late. Next time I'd check progress halfway through."
  ],
  scenario:[
    "如果第一個做法行唔通，你會幾時轉用後備方案？","如果第一個做法不奏效，你會在甚麼時候改用後備方案？",
    "If the first approach fails, when would you switch to a backup plan?",
    "指出轉換做法的條件，再說明後備方案。","Give a trigger for switching and a fallback.",
    "若再試兩次仍出現同一錯誤，我會暫停，請負責人一起核對步驟。","If the same error appeared in two more trials, I'd pause and review the steps with the person in charge."
  ],
  priority:[
    "假如你只可以保留一個步驟，你會保留邊步，點解？","假如只能保留一個步驟，你會保留哪一步，為甚麼？",
    "If you could keep just one step, which would it be and why?",
    "把取捨連到風險、需要或目標。","Link the priority to a risk, need or goal.",
    "我會先核對最容易影響安全的步驟，其他測試可以之後再安排。","I'd keep the check that protects safety. The remaining tests can be scheduled later."
  ],
  evidence:[
    "如果再收集一項資料，咩發現會令你改變判斷？","如果再收集一項資料，甚麼發現會讓你改變判斷？",
    "What new finding would make you change your judgement?",
    "說出一項能改變結論的新證據。","Give a piece of evidence that could reverse your decision.",
    "如果另一組在相同條件下重試，原有差異消失，我會先查兩次測試的分組方法。","If the gap disappeared in a repeat under the same conditions, I'd check how the groups were formed."
  ],
  fair:[
    "點樣確保兩次比較夠公平？","你如何確保兩次比較的條件公平？",
    "How would you make the comparison fair?",
    "指出需要保持相同的條件及原因。","Name a condition to keep constant and explain why.",
    "我會用同一套指示和時限，以免其中一組多了準備時間。","I'd use the same instructions and time limit so one group would not have extra preparation time."
  ],
  collaboration:[
    "仲有一位組員未發言，請直接示範你會點邀請佢。","還有一位組員未發言，請直接示範你會怎樣邀請他。",
    "One group member has not spoken. Show us how you would bring them in.",
    "直接說一句邀請對方參與的話。","Say the words you would use to invite a contribution.",
    "我們剛才提出了兩個做法。你覺得哪一點容易被忽略？","We've suggested two options. What might we be overlooking?"
  ],
  consensus:[
    "依家淨返三十秒，請用一句說話幫小組定下一步。","現在只剩三十秒，請用一句話幫小組確定下一步。",
    "With thirty seconds left, give the group one sentence to agree a next step.",
    "用一句話總結分歧，提出可試行的決定。","Briefly acknowledge the difference and propose a trial.",
    "大家都重視時間，但對人手有保留，不如先用小組試行一次，再按需時決定？","We agree that time matters but differ on staffing. Could we pilot it with a small team and compare the time needed?"
  ],
  intro:[
    "你想將呢個特點用喺邊個學習情境？","你想把這個特點用在哪個學習情境？",
    "In what learning situation could you use that quality?",
    "由個人特點連到一項學習任務。","Connect a personal quality to a learning task.",
    "做小組專題時，我會用核對清單找出資料出入，再和同學覆查。","In a group project I'd use a checklist to spot discrepancies and review them with my team."
  ]
};

function choose(topic,first,reply){
  if(reply?.mode!=="type")return [topic];
  const c=answerClues(reply);
  const earlier=first?.followUp?.probe;
  if(isUncertain(reply))return ["support"];
  if(topic==="collaboration")return c.reply||c.plan?["consensus",c.reply||c.plan]:[topic];
  if(topic==="evidence")return c.check||c.outcome?["fair",c.check||c.outcome]:[topic];
  if(topic==="scenario")return c.limit?["priority",c.limit]:[topic,c.plan||c.action];
  if(!["motive","experience","intro","final-remarks"].includes(topic))return [topic];
  if(!c.action&&!c.observe&&(c.first||earlier==="firstTry"||topic==="experience"&&c.plan))return ["first",c.plan];
  if(c.observe&&!c.action)return ["observe",c.observe];
  if(c.team&&!c.action&&!c.plan)return [earlier==="teamRole"?"teammate":"role",c.team];
  if(c.outcome&&!c.plan)return [c.check||earlier==="verifyResult"?"alternative":"verify",c.outcome];
  if(topic==="motive")return c.learning||c.course?["study",c.learning||c.course]:[topic,c.action];
  if(topic==="experience"&&c.action&&earlier!=="verifyResult")return ["verify",c.action];
  return [topic,c.reflection||c.action];
}

// Never quote a different turn, a voice recording or the course's model answer.
export function secondProbe(topic,first,reply,language){
  const [kind,detail]=choose(topic,first,reply);
  const [yue,cmn,english,hint,tip,zhModel,enModel]=cards[kind]??cards.experience;
  const quote=detail&&detail.length<=42&&!/[<>@\n]|\d{7}/u.test(detail)&&reply.text.includes(detail)?detail:"";
  const zh=(quote?`你提到「${quote}」。`:"")+(language==="cmn-Hant"?cmn:yue);
  const en=(quote?`You mentioned “${quote}”. `:"")+english;
  return {zh,en,meaning:zh,choices:[],drillFollow:true,personalized:!!quote,quote,second:kind,
    clarification:[hint,tip],answer:{zh:zhModel,en:enModel,next:hint}};
}
