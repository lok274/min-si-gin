import { studyField } from './study-fields.js';

// The catalogue's cited course information identifies group interviews for
// these programmes. The activities and the other candidates' lines are scripted.
const groupActivities = {
  JS3648:[
    {
      brief:["義工小組要協助首次到校園健康活動的參加者報到，事前只能做一項改善。","A volunteer group can make one change to check-in for first-time visitors to a campus health event."],
      guide:["回應考生 A 嘅流程圖或者 B 嘅簡介，解釋邊個做法最能照顧第一次到場嘅人，再講點查證。","Respond to A's chart or B's briefing. Explain which would help first-time visitors most and how to check."],
      turns:[
        ["我會先放一張大字流程圖，等大家排隊時已經可以睇清楚下一步。","I'd put up a large-print flow chart so people can see the next step while they queue."],
        ["我會先安排一位義工喺入口簡介，因為有啲參加者未必留意到告示。","I'd station a volunteer at the entrance to explain the steps because some visitors may miss a sign."]
      ]
    },
    {
      brief:["模擬照顧活動完結後，小組只有兩分鐘把安排交代給接手的同學。","After a practice activity, the group has just two minutes to hand over the arrangements to the next students."],
      guide:["先回應考生 A 嘅筆記或 B 嘅複述，再分配兩分鐘，留時間畀接手同學問清楚。","Respond to A's notes or B's repeat-back, then allocate the two minutes so the next team can clarify any doubts."],
      turns:[
        ["我想先寫低三個重點，接手同學之後可以翻查。","I'd write down three key points first so the next team can refer to them later."],
        ["我想請接手同學用自己說話講一次，當場搵到有邊一步未清楚。","I'd ask the new team to repeat the arrangements back so we can spot any misunderstandings now."]
      ]
    },
    {
      brief:["健康展的問答攤位旁有不少人排隊。有參加者想私下提問，小組要找一個不公開問題內容的辦法。","A visitor at a health fair wants to ask a question in private. With a queue nearby, agree how to keep the question confidential."],
      guide:["接住考生 A 或 B 嘅建議，講清楚邊個可以接觸問題，同埋點樣畀參加者自己揀。","Build on A or B. Say who would have access to the question and how the visitor could choose a suitable option."],
      turns:[
        ["我會提供空白紙同信封，等參加者自己交畀負責老師。","I'd offer paper and an envelope so the visitor can hand the question directly to the teacher in charge."],
        ["我會先問老師可唔可以喺隔籬間房傾，有啲人用口講會舒服啲。","I'd ask if the teacher could talk in the next room. Some people are more comfortable speaking."]
      ]
    }
  ],
  JS8507:[
    {
      brief:["四個小朋友共用一盒圖卡。活動得五分鐘，小組要定一種方法，令每個小朋友都可以參與。","Four children share one set of picture cards. Agree on one way to let everyone take part in a five-minute activity."],
      guide:["回應考生 A 嘅輪流方法或者 B 嘅配對方法，再講點樣喺五分鐘內確認四個小朋友都有機會參與。","Respond to A's turns or B's pairs. Explain how to check that all four children have a chance within five minutes."],
      turns:[
        ["我會逐個輪流揀一張，每個小朋友都有相同時間。","I'd give everyone an equal turn to pick one card."],
        ["我會先兩個人一組，等比較慢熱嘅小朋友可以同拍檔傾一傾先。","I'd start in pairs so a quieter child can talk through a choice with a partner first."]
      ]
    },
    {
      brief:["小組要向第一次玩分類遊戲的小朋友介紹規則，但只得一分鐘解說。","The group has one minute to explain a sorting game to children playing for the first time."],
      guide:["用考生 A 嘅示範或者 B 嘅試玩做起點，講明一分鐘內點樣知道小朋友明唔明規則。","Start with A's demonstration or B's practice turn. Explain how to check understanding within one minute."],
      turns:[
        ["我會完整示範一次，等大家睇清楚一回合點樣做。","I'd show one whole turn so everybody can see the sequence."],
        ["我會俾每個小朋友先放一張圖卡，再睇吓邊一步要補充。","I'd let each child place a card first and see which part needs more explanation."]
      ]
    },
    {
      brief:["故事活動餘下三分鐘。有小朋友提出兩個不同的結局，小組想讓大家聽懂兩個想法再結束活動。","Three minutes remain in a story session. Children suggest two different endings. Help the group understand both ideas before the session ends."],
      guide:["接住考生 A 或 B 嘅做法，分配三分鐘，諗一句問題幫小朋友比較兩個結局。","Build on A or B, divide up the three minutes and suggest one question to help children compare the endings."],
      turns:[
        ["我會請提出結局嘅小朋友各自演一次最後一個動作。","I'd ask the children who suggested each ending to act out the last action."],
        ["我會喺白板左右兩邊各畫一幅簡圖，等大家可以一齊睇。","I'd draw one picture on each side of the board so everyone can see both endings together."]
      ]
    }
  ]
};

const caseDemos = {
  retail:["向新店員示範如何按訂單編號核對網店取貨地點和貨品數量。","Show a new shop assistant how to check the collection point and quantity for an online order using its order number."],
  food:["向烘焙小組的新成員示範如何記錄兩盤麵糰的份量，讓同伴可以比較。","Show a new bakery team member how to log portion sizes from two trays of dough for a fair comparison."],
  animal:["向新義工示範如何記錄一隻狗在遊戲區的動作和時間，把觀察和推測分開。","Show a new volunteer how to log a dog's actions and their times in the play area, separating observations from assumptions."]
};

const demoTopics = {
  "資訊科技":["用新手聽得明的說法，示範如何測試一個報名表能否正常提交。","Show a beginner how to test whether a sign-up form submits correctly."],
  "工程":["用桌面模型做例子，示範如何只改一個條件，令兩次測試可以比較。","Use a tabletop model to show how to change one condition so the two tests can be compared."],
  "建築及物業":["向第一次到訪的人示範如何用兩個明顯地標找到接待處。","Use two clear landmarks to guide a first-time visitor to reception."],
  "理學及環境":["用校園觀察例子，示範如何分開記錄看到的現象和自己的推測。","Use a campus observation to demonstrate how to record what you saw separately from what you inferred."],
  "醫療及健康":["示範如何向第一次到校園健康活動的人解釋報到流程，並確認對方聽明白。","Show how you would explain check-in at a campus health event to a first-time visitor and check they understood."],
  "商業及金融":["假設班會有 HK$100 預算，要買標籤和禮品。示範如何向新組員解釋先留起必要開支的做法。","A class has HK$100 for labels and gifts. Show a new team member how to set aside essential spending first."],
  "航空、物流及旅遊":["向接手的同學示範如何交代一班接駁車的出發時間、上車位置同下一步。","Demonstrate how you would hand over a shuttle’s departure time, pickup point and next step to a teammate."],
  "教育及社會服務":["當老師未玩過圖卡分類遊戲，用約一分鐘示範如何按顏色分組，再請對方試做一步。","Treat the interviewer as a beginner. In about a minute, show how to sort picture cards by colour and invite them to try one step."],
  "人文、語言及社會科學":["用一則校園告示做例子，示範如何分辨可核實的事實和作者意見。","Use a campus notice to demonstrate how to distinguish a verifiable fact from the writer’s opinion."],
  "跨學科及通識":["用小組活動做例子，示範如何把一項長指示拆成兩個新手跟得到的步驟。","Use a group activity to show how to split a long instruction into two steps a beginner can follow."]
};

function exercisePrompt(zh,en,clarification,guide,activity) {
  return {...localizedPrompt(zh,en,clarification,guide),activity};
}

function localizedPrompt(zh,en,clarification,guide) {
  return {zh,en,meaning:zh,choices:[],clarification,
    answer:{next:guide[0],zh:guide[0],en:guide[1]}};
}

export function activityLabel(key,course,area) {
  if (key === "practical") return area === "設計、媒體及表演" ? "作品講解" : "短示範";
  if (key === "collaboration" && groupActivities[course.code]) return "小組面試";
}

export function activityQuestions(course,area,set,round=0) {
  const portfolio = area === "設計、媒體及表演";
  // The question set and the discussion rotate independently.
  const group = groupActivities[course.code]?.[round === 1 || round === 2 ? round : 0];
  const alternate = set % 2 === 1;
  const topic = caseDemos[studyField(course,course.subject).caseKey] ?? demoTopics[area] ?? demoTopics["跨學科及通識"];
  const practical = portfolio
    ? exercisePrompt(
      alternate ? "選一件你做過的作品。講清楚它是給誰用、其中一個設計取捨，以及你會如何驗證它是否合用。"
        : "選一件你做過的作品。講清楚原本想解決甚麼問題、你改過哪個細節，以及那次修改帶來甚麼分別。",
      alternate ? "Choose one piece of your work. Explain who it was for, one design trade-off, and how you would check whether it works for that audience."
        : "Choose one piece of your work. Explain the original problem, one detail you revised, and what difference that revision made.",
      alternate ? ["我要聽三點：作品給誰用、你取捨了甚麼，以及如何驗證它合用。","Cover the audience, one trade-off you made, and how you would check that the work suits them."]
        : ["我要了解一次具體修改。先交代原本的問題，再比較修改前後，說明你自己的決定。","Focus on one revision. Set up the original problem, then compare before and after and explain your own decision."],
      ["用一件作品交代對象、設計決定和可以觀察到的結果。","Use one piece to explain its audience, one design decision and an observable result."],
      {kind:"portfolio"})
    : exercisePrompt(
      topic[0] + (alternate ? " 最後說出你會問對方哪一條問題來確認理解。" : " 請直接示範你會對這位新手說的話。"),
      topic[1] + (alternate ? " End with one question you would ask to check their understanding." : " Say the words you would actually use with the beginner."),
      alternate ? ["請直接示範，再用一條具體問題確認對方知道怎樣做下一步。","Demonstrate it first, then ask one specific question that checks whether the person knows the next step."]
        : ["把老師當成第一次學的人，用簡單說話示範一兩個步驟，讓對方可以跟著做。","Treat the interviewer as a beginner and demonstrate one or two steps they can follow using plain language."],
      ["直接示範簡單步驟，再驗證對方能否獨立做下一步。","Demonstrate a clear step and check whether the listener could do the next step unaided."],
      {kind:"demo"});
  return {
    practical,
    ...(group ? {collaboration:exercisePrompt(
      "聽完兩位考生的意見，先回應其中一人，再提出一個小組可以試行的共識方案。",
      "Respond to one of the two candidates, then propose an approach the group could agree to try.",
      ["先指出你接著哪位考生的哪個觀點，再講一個兼顧小組需要的可行做法。","Refer to one candidate’s specific point, then propose a practical next step the group could agree on."],
      group.guide,
      {kind:"group",brief:group.brief,turns:group.turns})} : {}),
    "final-remarks":localizedPrompt(
      "面試快結束了。你有沒有一點想補充，或者一個想澄清的地方？",
      "Before we finish, is there one point you would like to add or clarify?",
      ["簡短補充一項之前未講清楚的內容。如果已經講完，可以禮貌道謝。","Add one point you have not made clear yet. If you are finished, a brief thank-you is fine."],
      ["補充一點與面試相關的內容，或者用一句話道謝。","Add one relevant point or close with a brief thank-you."])
  };
}

const clarificationByQuestion = {
  intro:["揀一項跟課程有關的個人特質，用一個具體例子介紹你自己。","Choose one quality relevant to the programme and introduce yourself through a concrete example."],
  motive:["用一次親身經歷，講清楚它怎樣影響你報讀這個課程，並指出一項你想學的能力。","Use a personal experience to explain why you applied and identify one skill you hope to develop."],
  "motive-follow":["接著剛才的例子，交代一個你實際做過或留意到的細節，再連回你的報讀原因。","Stay with your previous example. Give one specific action or observation and link it to why you applied."],
  experience:["先交代當時發生甚麼，再講你親手做的一步，以及之後看到的結果。","Set the scene, describe one step you personally took, and explain what you observed afterwards."],
  "experience-follow":["接著剛才的經歷，直接回應追問，再用一項觀察、行動或前後差異支持你的說法。","Use the same experience. Answer the follow-up directly and support it with one action, observation or change."],
  "study-plan":["揀一項學習目標，交代你會怎樣練習、怎樣檢查進度，或怎樣用意見改下一步。","Choose one learning goal. Explain how you would practise, check progress or use feedback to plan the next step."],
  scenario:["按題目給的處境，講你會採取的行動，以及你為甚麼先這樣做。","Work with the situation described. State what you would do and why you would do it first."],
  "scenario-follow":["沿用剛才的處境，回應追問新增的條件。說清楚你會怎樣調整做法。","Stay in the same scenario and respond to the extra condition. Say how you would adjust your approach."],
  "course-case":["按題目所講的課程情境，提出一個具體選擇或做法，說明它怎樣處理題目的要求。","Use the course scenario to propose one concrete choice or action and explain how it meets the task."],
  evidence:["引用資料 A 或 B 的一個具體數字或觀察，解釋它怎樣支持你的判斷。","Cite a specific figure or observation from record A or B and explain how it supports your judgement."],
  "evidence-follow":["沿用材料中的一項資料，說明你會再核對甚麼，或者甚麼新證據會影響你的判斷。","Work from a detail in the handout. Explain what you would verify or what evidence could change your view."],
  collaboration:["說明你會怎樣了解組員的意見，再提出一項分工、排序或核對的方法。","Explain how you would hear from others, then propose one way to divide, prioritise or check the work."],
  closing:["如果想向老師提問，揀一項你仍然想了解的課程安排。已經問完，可以禮貌道謝。","If you have a question, ask about one part of the programme you still want to understand. A brief thank-you is also fine."]
};

export function questionClarification(key,details,language) {
  const english = language === "en";
  if (details.clarification) return details.clarification[english ? 1 : 0];
  if (details.personalized && details.answer) return details.answer[english ? "en" : "zh"];
  if (key === "scenario" || key === "scenario-follow" || key === "experience-follow") {
    const prompt = [details.zh,details.en].filter(Boolean).join(" ");
    if (/would you say|how would you respond|what would you tell|say exactly|直接示範|示範一句|點(?:同|答|回應)|怎樣回應|如何回應/u.test(prompt)) {
      return english ? "Say what you would actually tell the person in this situation. A short example is enough."
        : "直接示範你在這個情況會怎樣跟對方說。一兩句具體說話就可以。";
    }
    if (/how (?:did|would) you (?:know|tell|check|verify)|點知道|表現指標|如何驗證|怎樣判斷|怎樣確認/u.test(prompt)) {
      return english ? "Describe one thing you would look for or check, and what it would tell you."
        : "說出一項你會觀察或核對的資料，再解釋它能告訴你甚麼。";
    }
  }
  return clarificationByQuestion[key][english ? 1 : 0];
}

export function departureMessage(language) {
  if (language === "en") return "Thank you. That concludes the interview. Please check the application portal and your email for updates. You may now leave.";
  if (language === "cmn-Hant") return "謝謝你，面試到此結束。後續消息請留意申請系統及電郵，你現在可以離場。";
  return "多謝你，面試到呢度結束。之後有消息請留意申請系統同電郵，你而家可以離場。";
}
