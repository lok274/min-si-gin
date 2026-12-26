import { applyIntakeChanges } from "./intake-changes.js";
import { interviewReview } from "./interview-review.js";
import { admissionReview } from "./admission-review.js";
import { officialProgrammeRecords } from './programmes.js';
import { catalogueSubject } from './catalogue-subjects.js';
import { catalogueFunding } from './catalogue-funding.js';
import { studyField } from './study-fields.js';
import { appliedContexts } from './course-cases.js';
import { activityQuestions } from './interview-activities.js';
import { materialQuestions } from './interview-materials.js';
import { appliedModels, practiceModels, directionAdvice, closingReplies } from './choice-examples.js';
import { authoredDirections } from './authored-directions.js';
import { additionalQuestions, appliedQuestions, putonghuaQuestions } from './practice-plan.js';

// Cantonese and English are paired so switching language preserves the branch.
function promptPair(zh, en) {
  return {zh, en, meaning:zh};
}

function answerOption(zh, en, skill, next, follow) {
  return {zh, en, skill, next, follow};
}

function followOption(zh, en, sampleZh, sampleEn, skill, next) {
  return {...promptPair(zh,en), sample:answerOption(sampleZh,sampleEn,skill,next)};
}

function bankQuestion(zh, en, choices, followZh, followEn) {
  return {...promptPair(zh,en), choices, openFollow:followZh ? promptPair(followZh,followEn) : undefined};
}

const nursingQuestions = [
  {
    intro: bankQuestion(
      "可唔可以用大約一分鐘介紹自己，揀一個例子講下你係一個點樣嘅人？",
      "Could you introduce yourself in about a minute and use one example to show us what you are like?",
      [
        answerOption("我比較留心人哋有冇跟上。幫同學溫書時，我會請佢用自己說話講一次，再睇邊度要解釋。","I try to notice when people are falling behind. When revising with a classmate, I ask them to explain the idea back before I clarify it.","你用同學溫書的例子說明了自己的特點。","加一句說明你從這個做法學到甚麼。"),
        answerOption("我鍾意實驗科，尤其係要將觀察清楚記低嗰部分。我做小組實驗時通常負責記錄。","I enjoy science, especially recording observations clearly. I usually take notes during group experiments.","你用一項日常角色讓特點更具體。","舉一個你發現紀錄有出入時怎樣處理的例子。"),
        answerOption("我係應屆中六生，鍾意接觸唔同人，亦希望將來做同健康有關嘅工作。","I am a Form Six student who enjoys meeting people and hopes to work in health care.","你交代了現況和方向。","加一件令你留意到健康照顧工作的事。")
      ]
    ),
    experience: bankQuestion(
      "講一次你發現有人需要幫手，但你起初唔知佢真正需要啲咩。你當時點做？",
      "Tell us about a time you noticed someone needed support but were unsure what they needed. What did you do?",
      [
        answerOption("同學做實驗嗰陣一直冇出聲。我私底下問佢想唔想一齊睇返記錄，先知道佢睇漏咗一項觀察。","A classmate went quiet during a practical. I privately offered to go through the notes, and found out they had missed an observation.","你先問對方，再一起確認需要。","補充你的做法幫到對方甚麼。",
          followOption("如果同學話暫時唔使幫，你會點回應？","How would you respond if the classmate said they did not want help right then?",
            "我會尊重佢嘅決定，講清楚如果之後想一齊睇可以再搵我。","I'd respect their decision and let them know they could ask me to go through it later.","你兼顧了對方的選擇和之後的支援。","可以示範一句不會令對方受壓的說話。")),
        answerOption("帶新同學行校園時，我見佢一聽到地點就點頭，但去錯地方。我改為同佢行到正確樓梯。","A new student nodded when I gave directions but went the wrong way. I then walked them to the right staircase.","你用觀察改變了協助方法。","說明你如何知道新方法有效。",
          followOption("如果你自己都有堂，冇辦法行埋去，你會點指路？","If you had to get to class and could not walk with them, how would you give directions?",
            "我會用明顯地標分兩步講，再請佢指返第一個轉彎位。","I'd give two steps using clear landmarks and ask them to point out the first turn.","你提出了清楚而可核對的指示。","可再交代對方走錯路時可向誰查詢。")),
        answerOption("我一開始直接幫組員做咗佢手上嗰部分，後來先知道佢只係想有人解釋題目。","I did a teammate's part for them at first. Later I realised they only wanted someone to explain the task.","你發現原來的假設與對方需要有出入。","說明重來一次會先問甚麼。",
          followOption("重來一次，你第一句會點問佢？","If you could do it again, what would you ask first?",
            "我會問「你卡喺邊一步？你想我同你睇題目，定係一齊分一分工？」","I'd ask, ‘Where are you stuck? Would you like to look at the instructions together or discuss how to split the work?’","你把反思化成了具體做法。","也可說說你會如何保留組員自己完成工作的機會。"))
      ],
      "用一個例子講下，你點知道你嘅幫忙真係切合對方需要？",
      "Give one example of how you checked your help matched what the other person needed."
    ),
    scenario: bankQuestion(
      "你跟護士實習時，一位病人等咗好耐，問你仲要等幾耐。你暫時未知道，你會點答？",
      "You are shadowing a nurse. A patient who has been waiting a long time asks how much longer it will be. You do not know. What would you say?",
      [
        answerOption("我會先問佢最擔心咩，聽清楚之後再同負責護士確認。","I'd first ask what concerns them most and check with the nurse after listening.","你先了解病人的疑慮。","交代你會如何回來更新對方。",
          followOption("如果病人話開始頭暈，你會將咩資訊話畀負責護士知？","If the patient said they were starting to feel dizzy, what would you tell the supervising nurse?",
            "我會即刻通知負責護士，講清楚係邊位病人、佢話有頭暈，同埋幾時開始。","I'd notify the supervising nurse promptly, identify the patient and relay that they said they felt dizzy and when it started.","你清楚交代病人自述及發生時間。","可以直接用一句簡短交接示範。")),
        answerOption("我會同佢講我暫時冇準確時間，先幫佢向負責同事查詢。","I'd say I don't have an accurate time yet and check with the staff member in charge.","你交代了已知和未知的資訊。","可以先用一句話回應對方等候已久的感受。",
          followOption("如果負責護士都未能確認時間，你返去會點交代？","If the supervising nurse still cannot confirm a time, how would you update the patient?",
            "我會返去話未有確實時間，俾佢知道我已經問過，亦講清楚可以向邊位職員再查詢。","I'd return, say there is still no confirmed time, explain that I've checked and tell them whom they can ask for an update.","你有回到病人身邊交代跟進。","可再補充一句承接對方的焦慮。")),
        answerOption("我會先請佢坐低，幫佢搵負責嗰位護士。","I'd invite them to sit down and help them find the nurse in charge.","你知道可轉介給負責人。","在轉介前，問清楚對方現在最需要甚麼。",
          followOption("如果病人追問你可唔可以保證十分鐘之內有得睇，你會點答？","If the patient asks you to guarantee they will be seen within ten minutes, what would you say?",
            "我會話我明白佢等得耐，但我未知道確實時間，會請負責護士跟進。","I'd acknowledge the long wait, explain that I do not know the exact time and ask the supervising nurse to follow up.","你保持了誠實，也提供下一步。","可以補充怎樣讓病人知道你已經跟進。"))
      ],
      "假設你未能核實輪候時間。請直接示範你會點同病人講。",
      "Assume you still cannot verify the waiting time. Say exactly what you would tell the patient."
    )
  },
  {
    intro: bankQuestion(
      "如果揀一項同護理學習有關嘅個人特質，你會揀咩？有冇例子？",
      "Which personal quality of yours is relevant to studying nursing? Can you give us an example?",
      [
        answerOption("我做嘢會核對。做實驗時，對唔上數據我會翻查原本記錄，再問組員。","I check details. In practicals, when data doesn't match, I go back to the original notes and consult my teammates.","你把仔細說成了可觀察的做法。","加一句這個習慣對自己和隊友的作用。"),
        answerOption("我會耐心聽完。朋友緊張做簡報時，我先聽佢試講再問佢想改邊度。","I listen patiently. When a friend was nervous about presenting, I heard their rehearsal before asking what they wanted to improve.","你用具體經歷支持說法。","交代你如何知道朋友想收到哪種意見。"),
        answerOption("我到新環境會先觀察同發問。入新學會嗰陣，我先問清楚各人分工。","I observe and ask questions in new settings. When I joined a new club, I asked how responsibilities were divided.","你交代了適應環境的方法。","可以再連到實習時怎樣確認自己的職責。")
      ]
    ),
    experience: bankQuestion(
      "可唔可以講一次你收到指正，之後真係改變咗做法嘅經歷？",
      "Tell us about a time you received corrective feedback and changed what you did.",
      [
        answerOption("老師話我交接實驗步驟太快。下次我寫低三個重點，逐項同接手組員對。","My teacher said I rushed a practical handover. Next time I wrote down three key points and checked each with the group taking over.","你說明了回饋及具體改動。","交代接手者怎樣反應，展示改動有用。",
          followOption("你點知道三個重點足夠令下一組接手？","How did you know the three points were enough for the next group to take over?",
            "我請對方講返下一步，同埋指出仲有邊件事未做。","I asked them to tell me the next step and point out what was still unfinished.","你用了對方的回應核對交接是否清楚。","可以說出下一次會保留的那個核對步驟。")),
        answerOption("同學話我遇到分歧會太快提出決定。我之後先請每位組員講一個憂慮，再一齊決定。","A classmate said I decided too quickly in disagreements. I began asking each teammate to name one concern before we decided.","你根據回饋改變了討論方法。","補充新做法遇到的限制。",
          followOption("如果組員依然唔想開口，你試過用咩方法了解佢意見？","What did you try if a teammate still preferred not to speak?",
            "我俾大家先寫低意見，再問佢想我代讀、自己講，定係私下同我傾。","I let everyone write first, then asked whether they wanted me to read it, to speak, or to talk privately.","你提供了多種參與方法。","說明你如何在有限時間內收集意見。")),
        answerOption("我份實驗記錄被指出混埋所見同推測。我之後分兩欄寫，遇到唔肯定嘅地方標記住。","My practical notes mixed observations with guesses. I used separate columns and marked anything I was unsure about.","你說明了如何改善紀錄。","可舉一項曾經混淆的資料。",
          followOption("可唔可以舉一對例子，分別係你見到嘅事，同你當時嘅推測？","Could you give one observation and the separate inference you made from it?",
            "我見到兩次量度結果唔同；我估係儀器位置改咗，但要再核對。","I observed two different measurements. I suspected the instrument had moved, but that needed checking.","你清楚分開了觀察和推測。","加一句如何驗證你的推測。"))
      ],
      "你改咗邊一個具體步驟？有咩跡象令你覺得改動有效？",
      "What specific step did you change, and what indicated that the change helped?"
    ),
    scenario: bankQuestion(
      "你喺模擬病房練習。一位同學問你攞包含病人資料嘅筆記，話想帶返屋企溫習。你會點答？",
      "In a simulated ward, a classmate asks to take home your notes containing patient information. How would you respond?",
      [
        answerOption("我會先停一停，唔拎嗰份筆記出嚟，向導師問清楚有咩資料可以帶走。","I'd pause, keep the notes private and ask the tutor what material may be taken away.","你先保護資料，再核對安排。","可以主動提出一個安全的溫習方法。",
          followOption("等導師回覆嗰段時間，你可以點幫同學溫習？","How could you help your classmate revise while waiting for the tutor's reply?",
            "我可以同佢重溫課堂提供嘅練習指引，或者請老師提供一份獲准使用嘅例子。","We could use the class practice guide or ask the tutor for an approved example.","你提供了即時而合適的替代材料。","說明你要先確認哪些材料可分享。")),
        answerOption("我會解釋點解嗰份筆記唔方便分享，提議一齊用老師發嘅案例做練習。","I'd explain why I can't share those notes and suggest practising with the example supplied by the tutor.","你同時保護資料和回應同學的需要。","試用一句話示範你會怎樣說明。",
          followOption("如果同學話『只係影一張，唔會傳出去』，你會點答？","What would you say if your classmate said it was only one photo and they would not share it?",
            "我會話嗰份筆記有病人資料，唔適合影相；我哋可以用老師提供嘅案例一齊溫。","I'd explain that the notes contain patient information and shouldn't be photographed, and suggest revising with the tutor's example.","你清楚交代界線，也維持合作。","可加一句邀請同學一起重溫的說話。")),
        answerOption("我會先問佢想溫邊個步驟，只討論自己學到嘅流程。","I'd ask which step they want to revise and discuss the process I learned.","你有找出對方的學習需要。","交代你如何確保討論過程不透露個人資料。",
          followOption("如果同學再追問案例入面嗰個人嘅細節，你點樣將話題帶返去學習重點？","If they ask for details about the person in the notes, how would you steer back to the learning point?",
            "我會話可以講一般流程，例如點做交接，再用老師批核過嘅資料練習。","I'd offer to discuss the general process, such as handover, and use material approved by the tutor.","你把討論轉回學習內容。","可說出一項達到同一學習目的的練習。"))
      ],
      "示範一句你會點回應同學，同時俾佢一個可以繼續溫習嘅方法。",
      "Show what you would say and give your classmate one practical way to carry on revising."
    )
  }
];

const businessQuestions = [
  {
    intro: bankQuestion(
      "請簡單介紹自己，講一項可以反映你點樣同人合作嘅經歷。",
      "Please introduce yourself briefly and tell us about one experience that shows how you work with others.",
      [
        answerOption("我幫班會籌備活動時負責整共用清單，等負責買物資同宣傳嘅同學睇到各自進度。","For a class event, I created a shared checklist so the students buying supplies and doing publicity could track progress.","你說出了自己在團隊中的角色。","可以補充工具改善了哪一步。"),
        answerOption("我比較鍾意問清楚大家想要咩。班際比賽分工時，我先問每人想試嘅工作。","I like to understand what people want. When dividing work for an inter-class competition, I asked each person what they wanted to try.","你用一段經歷說明了自己的合作方式。","補充當兩人想做同一工作的處理方法。"),
        answerOption("我鍾意整理資料。做公民與社會發展科嘅小組習作時，我負責將同學搵返嚟嘅資料變成簡單圖表。","I like organising information. In a Citizenship and Social Development group project, I turned the information my classmates collected into simple charts.","你把興趣和小組貢獻連起來。","說明圖表如何幫小組作決定。")
      ]
    ),
    experience: bankQuestion(
      "講一次小組要作決定，但大家意見唔同。你做咗啲咩？",
      "Tell us about a group decision where people disagreed. What did you do?",
      [
        answerOption("班會揀活動地點時，我先請兩邊各講一個要求，再同大家比較交通時間同費用。","When my class disagreed over a venue, I asked each side for one requirement, then compared travel time and costs.","你讓不同意見變成可比較的準則。","補充最後的選擇和原因。",
          followOption("如果最平嘅地點對一部分同學交通唔方便，你哋點取捨？","If the cheapest venue was hard for some classmates to reach, how did you weigh the trade-off?",
            "我哋先定每人可負擔上限，再搵上限內交通最方便嘅地點。","We set a cost everyone could afford, then chose the most accessible venue within that limit.","你說清楚了取捨準則。","可說明你怎樣取得有實際限制的同學的意見。")),
        answerOption("做簡報嗰陣，有人想多啲數字，有人想多啲故事。我拎一張試稿畀另一組同學睇。","Some teammates wanted more statistics and others more stories. I showed a sample slide to another group.","你用小規模測試幫助團隊作決定。","說出你怎樣利用收回來的意見。",
          followOption("你問睇試稿嘅同學咩，先知道邊份講得清楚？","What did you ask the students who saw the draft to find out whether it was clear?",
            "我叫佢哋合埋簡報之後講返重點，而唔係淨係問鍾唔鍾意。","I asked them to put the slide away and tell me the main point, rather than just whether they liked it.","你用可觀察的理解程度作準則。","可以指出收到意見後改了哪一張投影片。")),
        answerOption("我提議先投票，後來發現有人未講過自己點解唔同意，就停低問清楚。","I suggested a quick vote, then noticed someone had not explained their disagreement and paused to hear them out.","你察覺先投票會漏掉重要資訊。","交代這項意見最後如何影響決定。",
          followOption("如果你得返兩分鐘，會點樣保留少數同學提出嘅重點？","If you had only two minutes left, how would you keep the concern raised by the minority in the decision?",
            "我會請佢講一個最大風險，記低並講返我哋嘅選擇會點處理嗰個風險。","I'd ask for their biggest concern, note it and explain how our decision addresses that risk.","你能在有限時間內處理不同意見。","可以示範一句催進度而有禮貌的說話。"))
      ],
      "你當時用咩準則幫小組作決定？最後嘅結果係點？",
      "What criteria did you use to help the group decide, and what was the outcome?"
    ),
    scenario: bankQuestion(
      "班會有三百蚊搞義賣。有人想賣書籤，有人想賣襟章。你會先了解咩，先決定試邊樣？",
      "Your class has HK$300 for a charity sale. Some classmates want to sell bookmarks and others prefer badges. What would you check before choosing what to try?",
      [
        answerOption("先問單件成本同最低訂量，再睇預算夠唔夠。","I'd check the unit costs and minimum orders, then see what fits the budget.","你先核對了預算限制。","再估計有多少同學願意購買。",
          followOption("如果襟章啱預算，但最少要訂一大批，你點減低賣唔晒嘅風險？","If badges fit the budget but require a large minimum order, how would you reduce the risk of unsold stock?",
            "我會先收有意購買嘅數字，問可唔可以少量試售，再決定係咪落單。","I'd count likely buyers, check whether we can test a smaller batch and decide whether to place the order.","你用了低成本的方法驗證需要。","可加一條清楚的落單準則。")),
        answerOption("我會喺小息問幾班同學比較想買邊樣，同埋可接受嘅價錢。","I'd ask students from a few classes at recess what they would buy and at what price.","你先了解了可能購買的人。","確保回應不只來自自己的朋友。",
          followOption("如果大家口頭話鍾意襟章，但未必會真係俾錢，你會點再核對？","If students say they like badges but may not buy them, how would you check demand again?",
            "我會列出實際價錢同交收時間，請仍然有興趣嘅同學登記意向。","I'd share the actual price and collection time and invite students who are still interested to register.","你用更接近實際的條件核對需求。","交代多少登記才值得再跟進。")),
        answerOption("先問小組最想籌款、少浪費，定多同學參與，再一齊出比較準則。","I'd ask whether fundraising, avoiding waste or participation is the priority, then agree on comparison criteria.","你先定義何謂成功。","加入一項能量度的準則。",
          followOption("如果一半同學想籌最多錢，另一半最怕浪費，你會點比較？","How would you compare options if half the team wants to raise the most money and the others most want to avoid waste?",
            "我會比較估計盈餘同賣唔晒嘅數量，再定一個大家接受到嘅剩貨上限。","I'd compare expected surplus and unsold units, then agree on a maximum acceptable amount of leftover stock.","你將兩個目標放進同一決策。","可補充用甚麼數據估算預期盈餘。"))
      ],
      "用一項可核對嘅資料解釋你會點決定義賣試邊款貨。",
      "Use one piece of evidence to explain how you would decide which product to test."
    )
  },
  {
    intro: bankQuestion(
      "如果我哋睇完你嘅自我介紹，只可以記得一件事，你想我哋記得咩？",
      "If we remember just one thing from your introduction, what would you like it to be?",
      [
        answerOption("我鍾意將零散意見整理成決定。班會投票之前，我通常會先寫低每個方案嘅取捨。","I like turning scattered views into a decision. Before our class voted, I often wrote down the trade-offs.","你讓面試官聽到一項清楚的特點。","加一個真正影響決定的取捨。"),
        answerOption("我做事重視承諾。負責借器材嗰陣，我會提早確認，留時間準備後備方案。","I take commitments seriously. When borrowing equipment, I checked early and left time for a backup.","你用行動支持自己的特質。","講一次後備安排何時真的派上用場。"),
        answerOption("我對產品點樣吸引唔同人好好奇。見到學校擺攤，我會留意同學邊時停低。","I'm curious about what attracts different people to products. At school stalls I watch when people stop.","你說出了一個可以延伸的興趣。","補充一次令你意外的觀察。")
      ]
    ),
    experience: bankQuestion(
      "講一次你按原先計劃做，但結果唔似預期。你點知道要改？",
      "Tell us about a time your plan did not work as expected. How did you decide what to change?",
      [
        answerOption("社團報名少，我問同學先知日期撞補課。我哋將另一場擺喺午膳。","Club sign-ups were low. Asking students revealed that the session clashed with extra lessons, so we moved another session to lunch.","你先找原因才調整安排。","說明改時間前後你有否觀察分別。",
          followOption("你點分辨改時間有效，定只係第二場宣傳做多咗？","How did you tell whether the new time helped or the second session simply received more publicity?",
            "我會記低兩場各自點宣傳，再問新參加者邊一樣令佢哋今次嚟到。","I'd document the publicity for both sessions and ask new attendees what made it possible for them to come.","你考慮了另一個影響因素。","可以補充比較結果仍有哪些限制。")),
        answerOption("我哋義賣準備太多包裝，成本高過預期。我整理實際用量，下次按預訂量買。","We overspent on packaging for a charity sale. I checked actual usage and bought to match advance orders next time.","你用實際用量調整了下一次採購。","補充你如何預留少量後備。",
          followOption("如果預訂數之外可能有即場生意，你會點定後備數量？","How would you set a buffer if there may be walk-in buyers beyond pre-orders?",
            "我會參考上次即場購買量，為後備定上限，再揀可以用剩留返下次嘅包裝。","I'd use previous walk-in sales to cap the buffer and choose packaging we could reuse next time.","你以過往資料平衡需求和浪費。","可說明資料不足時怎樣小量試做。")),
        answerOption("班會用網上表決，回應得幾個。我發現連結太遲先發，就改成班會開始時俾兩分鐘填。","Our class poll barely got responses. I realised I sent it late, so I gave everyone two minutes during class meeting.","你從執行時機找到可改善的一步。","再說明你怎樣照顧無法當場填的人。",
          followOption("如果有同學當時唔喺課室，你會點令佢都有得俾意見？","How would you let classmates who were absent share their views as well?",
            "我會俾清楚截止時間同另一個填答渠道，決定前先合併兩邊回應。","I'd offer another way to reply, set a clear deadline and combine responses before deciding.","你兼顧了可參與性和決策時限。","可補充怎樣避免重複計同一人。"))
      ],
      "你會用甚麼觀察比較原本做法和改動後的結果？",
      "What would you observe to compare the original approach with the result after the change?"
    ),
    scenario: bankQuestion(
      "學會想做一場免費試玩活動，得一星期準備。得閒嘅人唔多，你會先安排咩？",
      "Your school club has one week to organise a free taster session and only a few members are available. What would you plan first?",
      [
        answerOption("我會先定參加者同活動目標，縮細活動範圍。","I'd identify the participants and goal first, then narrow the scope.","你按目的控制工作量。","可以說明會保留哪一個關鍵環節。",
          followOption("如果活動只夠時間做一個環節，你會點揀保留邊個？","If there is time for only one activity, how would you choose which to keep?",
            "我會挑一個新人可以親手試、又可以用現有器材完成嘅環節。","I'd keep an activity that newcomers can try themselves with equipment we already have.","你把活動目的和資源限制放在一起考慮。","加一句如何得知新人有沒有收穫。")),
        answerOption("我先列出場地、器材、宣傳各項負責人同截止時間。","I'd assign owners and deadlines for the room, materials and publicity.","你將計劃拆成可跟進的工作。","再找出最早需要核實的一個依賴。",
          followOption("如果場地到活動前一日都未批，你會做邊項後備安排？","What contingency would you prepare if the venue might not be approved until the day before?",
            "我會先問可否借較細嘅室，預備一個少器材嘅流程，再講明幾時通知參加者。","I'd check for a smaller room, prepare a low-equipment version and set a time to notify participants.","你兼顧後備場地、活動形式和溝通。","可以交代最遲何時啟用後備方案。")),
        answerOption("我會先問有冇人想參加同得閒時間，避免搞完先知撞其他活動。","I'd check interest and availability first to avoid clashes.","你先核對時間和需求。","同時確定組員及場地能配合。",
          followOption("如果最多人想嚟嘅時間正正冇足夠組員，你會點取捨？","If the most popular time falls when you do not have enough helpers, what would you do?",
            "我會先計最低需要幾多人。真係唔夠就縮細名額，或者揀第二受歡迎而人手夠嘅時間。","I'd work out the minimum staffing. If it is unavailable, I'd reduce capacity or choose the next most popular slot we can staff.","你用執行條件衡量了兩個方案。","可說明何時會向參加者公布決定。"))
      ],
      "揀一個最先要核實嘅條件，講下佢點解會影響你嘅安排。",
      "Choose one condition to verify first and explain why it matters to your plan."
    )
  }
];

const computingQuestions = [
  {
    intro: bankQuestion(
      "簡單介紹一下自己，再講一件令你對資訊科技好奇嘅事。",
      "Could you introduce yourself and tell us about one thing that sparked your curiosity about information technology?",
      [
        answerOption("我幫學會整過網上報名表，發現同學用手機填同我用電腦睇嘅感覺好唔同。","I made a club sign-up form and noticed it felt quite different for classmates on their phones than it did on my computer.","你用使用者的經歷說明了興趣。","說一項你之後想了解的手機使用問題。"),
        answerOption("我鍾意解難。班會記出席時，我試過用試算表整理重複記錄。","I enjoy solving problems. For a class activity, I used a spreadsheet to organise duplicate attendance entries.","你把技術興趣連到日常任務。","補充你是如何分辨重複記錄的。"),
        answerOption("我未寫過程式，不過試過睇教學自己學識設定共享文件，方便同學一齊改。","I haven't programmed before, but I used tutorials to set up a shared document so classmates could edit together.","你說明了自學和應用新工具的經驗。","交代有一個步驟不懂時如何找答案。")
      ]
    ),
    experience: bankQuestion(
      "講一次你遇到一個工具唔識用，或者一個方法唔成功。你點樣自己搵原因？",
      "Tell us about a time you struggled with a tool or an approach did not work. How did you find out why?",
      [
        answerOption("我改咗幾項試算表公式之後個總數唔啱。我先用三行例子手計，再逐個公式試。","After changing some spreadsheet formulas, the total was wrong. I calculated three rows by hand and checked each formula.","你先把問題縮細，再逐步核對。","說出最後找到哪一類錯誤。",
          followOption("用三行資料試啱之後，你點知道其他情況都行得通？","After the three-row test worked, how did you check that the formula handled other cases?",
            "我會另外試空白、重複同最大嗰種情況，再抽幾行同手計比較。","I'd also test blanks, duplicates and the largest case, then compare a sample with a manual calculation.","你考慮一般情況以外的輸入。","可補充怎樣記低各次測試結果。")),
        answerOption("同學開唔到我整嘅連結。我先用另一個帳戶試，再發現分享權限只限自己。","Classmates could not open my link. I tried it from another account and found sharing was restricted to me.","你用受影響人士的情況重現問題。","說明設定改好後如何重試。",
          followOption("你想同學睇到文件，但唔想任何人改到，你會試咩？","If classmates need to read the document without editing it, what would you test?",
            "我會只畀應該睇到嘅同學檢視權限，再用測試帳戶確認睇到但改唔到。","I'd give the relevant classmates view access and check with a test account that it can read without editing.","你將所需權限和驗證方法連起來。","可加一句怎樣確認不在名單的人進不去。")),
        answerOption("我睇影片跟住整，但自己做到一半唔掂。我逐節重做，記低邊一步開始唔同，再問老師。","I followed a tutorial but got stuck. I redid it section by section, noted where mine differed and asked a teacher.","你把求助問題整理得足夠具體。","可再說你自己先試過哪一種解法。",
          followOption("向老師求助嗰陣，你會準備邊兩樣資料俾佢睇？","What two pieces of information would you bring when asking the teacher for help?",
            "我會帶埋出現問題嗰一步嘅畫面，同我已經試過嘅方法以及結果。","I'd bring the screen showing the problem and a record of what I'd tried and what happened.","你讓別人有足夠資料了解問題。","也可補充本來預期看到甚麼。"))
      ],
      "講一個你做過嘅檢查，説明點知道問題係喺邊一步出現。",
      "Describe one check you did that helped you pinpoint where the problem occurred."
    ),
    scenario: bankQuestion(
      "幾個同學用手機填學校活動報名表，填到一半就放棄。老師話部分資料一定要收。你會分別問同學同老師咩？",
      "Several students gave up halfway through a school event sign-up form on their phones. A teacher says some fields must stay. What would you ask the students and the teacher?",
      [
        answerOption("我會先問同學卡喺邊一格，再問老師哪些資料一定要收。","I'd ask students which field they got stuck on and ask the teacher which information is essential.","你了解了兩類使用者的需要。","補充怎樣測試改動是否有效。",
          followOption("如果老師話每一格都需要保留，你仲有咩方法令表格易填啲？","If the teacher says every field has to stay, how else could you make the form easier to complete?",
            "我會先改清楚欄位標籤同輸入範例，再請同學用手機試同一個任務。","I'd clarify field labels and examples, then ask students to repeat the same task on a phone.","你保留要求，同時改善了操作。","可以說明你會比較哪兩項觀察。")),
        answerOption("我會先請幾位同學用手機試填，記低佢哋停咗喺邊度，再整個細原型。","I'd first watch a few students fill it in on their phones, note where they stop and build a small prototype.","你先觀察問題，再試原型。","也要先同老師核實資料要求。",
          followOption("用咩方法比較舊表格同原型，先知道改動真係有幫助？","How would you compare the old form and the prototype to see whether the changes actually help?",
            "我會用同一項報名任務，比較完成時間、成功提交嘅人數同卡住嘅位置。","I'd use the same sign-up task and compare completion times, successful submissions and where students get stuck.","你使用一致的任務和具體比較準則。","補充可用虛擬資料做測試。")),
        answerOption("我會先問老師點核對報名資料，再睇可唔可以合併重複欄位。","I'd ask the teacher how registrations are checked, then see whether duplicate fields could be combined.","你留意管理流程也影響操作。","同學生核對哪一步最困難。",
          followOption("老師要保留嘅資料已確定，你會點揀第一個值得試改嘅地方？","Once the teacher confirms which data must stay, how would you choose the first change to test?",
            "我會揀最多同學卡住、但唔會改變必要資料嗰一步，由一個細改動開始。","I'd start with a small change at the step that blocks the most students without removing essential information.","你按影響和限制訂出改動優先次序。","說明甚麼結果會令你保留改動。"))
      ],
      "選一個最先要查清楚嘅報名障礙，講下你會用咩方法核對。",
      "Choose one registration obstacle to investigate first and explain how you would check it."
    )
  },
  {
    intro: bankQuestion(
      "講一件你親手做過或者改良過嘅嘢，最想我哋知道你點諗邊一步？",
      "Tell us about something you made or improved. Which decision in the process would you most like us to know about?",
      [
        answerOption("我幫學會將公告整成一頁，特登將活動時間同報名截止日分開行。","I made a one-page club notice and put the event time and registration deadline on separate lines.","你講清楚了一項設計決定。","補充你如何知道這樣較易閱讀。"),
        answerOption("我試過整理房間借用表，加入選擇欄，等同學唔使次次打長課室名。","I improved a room booking sheet by adding a dropdown so classmates did not need to type long room names.","你具體交代了改善的步驟。","可補充怎樣處理選單未有的課室。"),
        answerOption("我唔係最熟用嗰個工具，但我搵過幾個教學，再整咗一份步驟俾組員。","I wasn't the most experienced with the tool, but I compared some tutorials and made a short guide for my group.","你展現了自學和分享的過程。","說出你刪減了甚麼，令步驟更易跟。")
      ]
    ),
    experience: bankQuestion(
      "講一次你遇到時間唔夠嘅小組習作。你同組員點決定咩要先做？",
      "Tell us about a group project where you ran short of time. How did you decide what to do first?",
      [
        answerOption("我哋先列老師要求必須有嘅部分，將美化同額外例子押後。","We listed the required parts first and left decoration and extra examples for later.","你以交付要求判斷優先次序。","說明你怎樣知道必做部分已經可用。",
          followOption("如果最後得返十五分鐘，你會用咩方法檢查份習作可以交？","If you had only fifteen minutes left, how would you check that the work was ready to submit?",
            "我會用要求清單逐樣檢查，同埋請另一位組員開檔睇一次結果。","I'd check the required items one by one and ask another teammate to open the file and review the result.","你把驗收變成兩個可做的步驟。","可說明發現缺項時誰負責跟進。")),
        answerOption("我哋先做一個最簡單版本，等老師早啲睇到，再按回饋改。","We made a minimal version so the teacher could see it early, then revised it from feedback.","你透過早期驗證減少返工。","說出簡單版本要有哪一項核心功能。",
          followOption("如果老師指出最簡單版本漏咗一個重要使用情況，你會點改計劃？","If the teacher found that your basic version missed an important use case, how would you revise the plan?",
            "我會先問清楚嗰個情況係點，寫成一項測試，再押後非必要嘅美化。","I'd clarify the use case, turn it into a test and defer decoration that isn't essential.","你把新要求轉成了可驗證的工作。","可說明你會如何向組員交代新次序。")),
        answerOption("我問清楚各人做到幾多，再砍走用時間多、但對主要成果影響細嘅一項。","I asked what everyone could finish, then cut a time-consuming part that mattered little to the main outcome.","你有因應人手和時間作取捨。","講清楚用甚麼準則判斷那項工作影響較小。",
          followOption("你哋點確定刪走嗰項之後，其他組員嘅工作仲用得到？","How did you check that the work of the other teammates would still fit after removing that part?",
            "我會先確認邊啲部分用到嗰項成果，逐個同受影響組員對清楚再刪。","I'd identify what depended on that work and confirm the change with affected teammates before cutting it.","你考慮了改動的依賴關係。","補充如何記錄決定，讓全組看到。"))
      ],
      "講一項你哋保留嘅工作，同一項押後嘅工作。你哋用咩準則取捨？",
      "Name one thing you kept and one thing you deferred. What criteria guided that trade-off?"
    ),
    scenario: bankQuestion(
      "學校要將活動通知放上網。部分同學用手機，亦有同學靠放大字先睇到。你會點測試新頁面？",
      "The school is putting event notices online. Some students use phones and others enlarge the text to read it. How would you test a new page?",
      [
        answerOption("我會用唔同手機大小同放大字，睇日期、地點同報名掣有冇被遮住。","I'd try different phone sizes and text zooms and check whether the date, venue or sign-up button gets hidden.","你挑了對使用者有影響的閱讀任務。","再請使用者實際試一次。",
          followOption("如果放大字後日期見到，但報名掣要橫向碌先撳到，你會先改咩？","If zooming keeps the date visible but you must scroll sideways for the sign-up button, what would you change first?",
            "我會先改做可以自動換行嘅單欄版面，再用同一部手機放大字重試。","I'd first make the layout a single wrapping column, then retest it with zoom on the same phone.","你有針對問題改動並安排覆核。","可以補充也要試另一個螢幕尺寸。")),
        answerOption("我會請同學各自用平時嘅設定，試搵報名截止日，再問佢哋點搵到。","I'd ask students to use their usual settings, find the sign-up deadline and explain how they found it.","你有讓學生用真實的使用方式測試。","交代怎樣記錄無法完成的情況。",
          followOption("如果多數同學搵到日期，但有一位一直搵唔到，你會點跟進？","If most students find the date but one student cannot, how would you follow up?",
            "我會請佢示範平時點睇頁面，記低實際卡住嗰個位置，然後用相同設定重試。","I'd ask them to show their usual way of reading, note the specific barrier and retest with those settings.","你會按實際使用情況查找障礙。","可補充改完之後請原先遇到困難的人驗證。")),
        answerOption("我會先比對頁面有冇保留必要資料，然後用一份簡單清單試唔同裝置。","I'd first check it still has the essential information, then use a checklist across devices.","你有一致地核對內容及裝置。","在清單加入一個學生真正會做的任務。",
          followOption("如果只能揀一項任務作測試，你會揀邊項？點算通過？","If you could test only one task, which would it be and what would count as a pass?",
            "我會請同學用手機搵到日期再打開報名頁。能夠自己做完，途中唔使橫向碌，就算通過。","I'd ask students to find the date and open registration on a phone. Finishing independently without horizontal scrolling would count as a pass.","你定出了清楚的測試任務和通過準則。","可補充在甚麼文字縮放設定重試。"))
      ],
      "講一項學生要完成嘅任務，你會點判斷佢可以順利完成？",
      "Name one task students need to complete and explain how you would tell whether they can do it successfully."
    )
  }
];

const questionBank = [nursingQuestions, businessQuestions, computingQuestions];

// Each entry is a real course related to one fictional interview programme.
const admissionExamples = [
  {
    tab:"護理學",
    institution:"香港理工大學",
    title:"護理學（榮譽）理學士",
    code:"JS3648",
    route:"大學聯招（JUPAS）",
    requirements:[
      ["中國語文、英國語文","各第 3 級或以上"],
      ["數學必修部分","第 2 級或以上"],
      ["公民與社會發展科","達標"],
      ["選修科目","兩科甲類，每科第 3 級或以上"]
    ],
    notes:[
      "聯招課程頁亦列明，可以一科選修科及數學延伸部分（M1 或 M2）各達第 3 級，符合兩科選修要求。",
      "生物屬於收生計分權重較高的科目之一。"
    ],
    history:{
      year:"2026/27",
      score:"222.8",
      method:"錄取生平均分，理大按科目權重計算最高五科成績。"
    },
    sources:[
      ["理大課程及收生成績","https://www.polyu.edu.hk/study/ug/jupas/2027/js3648"],
      ["聯招科目及等級要求","https://www.jupas.edu.hk/tc/programme/polyu/JS3648/"]
    ]
  },
  {
    tab:"商業管理",
    institution:"理大香港專上學院（HKCC）",
    title:"工商業副學士（商業管理）",
    code:"8C108-BM",
    route:"院校網上入學申請系統（OAA）",
    requirements:[
      ["中國語文、英國語文","各第 2 級或以上"],
      ["其餘科目","三科，各第 2 級或以上"]
    ],
    notes:[
      "如以公民與社會發展科計入五科，該科須達標，其餘四科（包括中、英文）各須達第 2 級或以上。"
    ],
    history:{
      year:"2026/27",
      score:"15.18",
      method:"錄取生平均分，按包括中、英文在內的五科總分計算。"
    },
    sources:[
      ["HKCC 課程資料","https://www.hkcc-polyu.edu.hk/tc/programmes/associate-degree/programmeDetails.php?sid=24"],
      ["HKCC 入學要求","https://www.hkcc-polyu.edu.hk/tc/admission/key-information-for-application/entry-requirements/index.html"],
      ["HKCC 收生分數","https://www.hkcc-polyu.edu.hk/tc/admission/key-information-for-application/admission-score-for-2026-27-cohort/index.html"]
    ]
  },
  {
    tab:"資訊科技",
    institution:"職業訓練局（VTC）",
    title:"軟件工程高級文憑",
    code:"IT114105",
    route:"VTC 中六入學申請平台",
    requirements:[
      ["中國語文、英國語文","各第 2 級或以上"],
      ["其餘核心或選修科目","三科，各第 2 級或以上"]
    ],
    notes:[
      "如以公民與社會發展科計入五科，該科須達標，其餘四科（包括中、英文）各須達第 2 級或以上。",
      "應用學習、其他語言及數學延伸部分的認可方式，見課程頁的入學條件備註。"
    ],
    sources:[
      ["VTC 課程及入學條件","https://www.vtc.edu.hk/admission/tc/programme/it114105-higher-diploma-in-software-engineering/"]
    ]
  }
];

// Worked answers and improvement cues for experience and scenario questions.
function coaching(next, zh, en) {
  return {next, zh, en};
}

const reportCoaching = [
  [
    {
      experience:coaching(
        "交代你怎樣核對對方的需要，並講出做法帶來的結果。",
        "有次幫新同學搵課室，佢話明白，但行咗去另一座。我問佢邊一步唔清楚，先知佢唔識分兩條樓梯。於是我指住入口牌講一次，請佢指返第一個轉彎位。佢最後自己搵到課室。",
        "A new student said they understood my directions but went to the wrong block. I asked which step was unclear and learnt they could not tell the two staircases apart. I pointed out the entrance sign and asked them to show me the first turn. They found the room on their own."
      ),
      scenario:coaching(
        "示範你會用甚麼話回應病人，再交代由誰跟進。",
        "我會話：『我明白你等咗好耐。我暫時未知道確實時間，會向負責護士查詢，再返嚟同你交代。如果你而家唔舒服，可以先話我知，我會通知護士。』",
        "I'd say, ‘I understand you've been waiting a long time. I don't have a confirmed time, but I'll ask the nurse in charge and come back with an update. If you're feeling unwell now, please tell me so I can let the nurse know.’"
      )
    },
    {
      experience:coaching(
        "講清楚收到甚麼指正、改了哪一步，以及你如何知道改動有用。",
        "老師話我交接實驗步驟太快。我改為寫低做到邊一步、用咗咩材料同仲欠咩，再請下一組講返佢哋會做咩。佢哋可以直接接手，唔使再估我哋做到邊。",
        "My teacher said my practical handover was too fast. I wrote down what was complete, what we had used and what remained, then asked the next group to tell me their first step. They took over without having to work out where we'd stopped."
      ),
      scenario:coaching(
        "用一句話說清資料的界線，再給同學一個可以繼續溫習的方法。",
        "我會話：『呢份筆記有病人資料，要先同導師確認可以點用。不如我哋一齊用老師俾嘅練習案例，重溫你想學嗰個步驟。』",
        "I'd say, ‘These notes contain patient information, so we need to check with the tutor before using them outside class. We can use the example the tutor gave us to practise the step you want to revise.’"
      )
    }
  ],
  [
    {
      experience:coaching(
        "說明小組用甚麼準則作決定，再交代最後的取捨。",
        "班會揀活動地點時，我請大家先講交通同價錢有咩限制。我哋定咗每人負擔得起嘅上限，再揀範圍內最易到嘅場地。最後揀咗一個近巴士站、費用又啱預算嘅地方。",
        "When my class disagreed about a venue, I asked what limits people had on travel and cost. We set a price everyone could afford and chose the easiest venue to reach within it. We ended up near a bus stop and within budget."
      ),
      scenario:coaching(
        "用一項查得到的資料，說明你會按甚麼準則選試售方案。",
        "我會先問兩款貨嘅單件成本同最低訂量，再畀同學睇實際售價，登記想買款式。如果襟章要一次用晒三百蚊，但實際登記得幾個，我會先試可以少量訂貨嘅書籤。",
        "I'd check each item's unit cost and minimum order, then show students the actual sale prices and ask them to register interest. If badges use the full HK$300 and only a few students sign up, I'd test bookmarks if we can order a small batch."
      )
    },
    {
      experience:coaching(
        "說出甚麼觀察令你改變做法，再用同一項資料對照改動前後。",
        "學會第一場活動報名少，我問過未報名嘅同學，發現日期撞補課。我哋試改去午膳，沿用同一份宣傳，再比較兩場實際出席人數，同埋問新參加者係咪因為時間先嚟到。",
        "Few students signed up for our first club session. I asked students who hadn't registered and found that it clashed with extra lessons. We moved it to lunch, kept the publicity the same and compared attendance. We also asked new attendees if the time made the difference."
      ),
      scenario:coaching(
        "講出一項最早要核實的條件，和它會怎樣影響活動安排。",
        "我會先核實當日有幾多組員到到場，因為人手決定可以開幾多個試玩位。如果只得三人，就用一個場地、分兩節，小批同學輪流試。",
        "I'd check how many helpers can attend, because that determines how many participants we can safely handle at once. If only three people are available, I'd use one room and run two short sessions with smaller groups."
      )
    }
  ],
  [
    {
      experience:coaching(
        "用一個可重現的檢查，交代你怎樣縮小問題範圍。",
        "總數出錯嗰陣，我先用三行試算表資料手計，再逐個比較公式結果。我發現其中一條公式冇包括最後一行，改完再試空白同新增資料，確認唔會再漏。",
        "When the total was wrong, I calculated three rows by hand and checked each formula against the result. One formula excluded the last row. After fixing it, I tried blank and new rows to check that nothing was missed."
      ),
      scenario:coaching(
        "分開講會向同學和老師確認甚麼，再選一個方法驗證改動。",
        "我會請同學用手機試填一次，指出卡喺邊一格；再請老師講清楚每項資料有咩用途。假如問題係日期格式，我會保留必填項，加上輸入範例，再比較改動前後有幾多人完成。",
        "I'd ask students to try the form on their phones and show where they get stuck. I'd ask the teacher what each field is needed for. If the date format is the problem, I'd keep the field, add an example and compare how many students complete the form before and after the change."
      )
    },
    {
      experience:coaching(
        "舉一項保留和一項押後的工作，交代用甚麼準則取捨。",
        "我哋交小組簡報之前得返半個鐘。我先跟要求清單，保留調查結果同結論，押後動畫效果。因為聽眾要先明白我哋點得出結論，動畫遲啲改都唔影響內容。",
        "We had half an hour before our group presentation was due. We kept the survey results and conclusion on the requirements list and deferred animations. Understanding the evidence mattered for the audience; the animations could wait."
      ),
      scenario:coaching(
        "先揀學生要完成的任務，再講清楚甚麼結果算通過。",
        "我會請同學用平時嘅手機同文字大小搵報名截止日，再撳入報名頁。可以自己完成、重要資料冇被遮住，而且唔使橫向碌就算通過。有一步做唔到，就記低位置同裝置設定再改。",
        "I'd ask students to use their normal phone and text size to find the deadline and open the registration page. The test passes if they can finish unaided, the key information stays visible and no sideways scrolling is needed. I'd note where and under what settings anyone gets stuck."
      )
    }
  ]
];

// Published 2027/28 course information and original questions for personal practice.
const courseLibrary = [
  {
    duration:"五年全日制",
    subjects:["護理模擬訓練及虛擬醫院","在醫院及社區等照顧環境進行實務學習"],
    subjectsEn:["Nursing simulation and the Virtual Hospital","Field practice in hospital and community settings"],
    interview:"理大公布本地聯招面試採小組形式，使用廣東話及英語，評估對護理嘅興趣、認識同溝通能力。",
    motives:[
      {
        zh:"理大護理有模擬訓練同實務學習。講一件你親身經歷過嘅事，同一個具體細節，解釋嗰個經歷點解令你想喺護理課程學某項能力。",
        en:"PolyU's nursing programme includes simulation and field practice. Tell us about a real experience and one specific detail that explains why you want to develop a particular skill in this programme.",
        answer:coaching(
          "用經歷入面一個具體細節，解釋想喺護理課程學邊項能力。",
          "有次陪屋企人覆診，佢點頭話明白，但行出診室先話唔知下一步要做咩。我先明白，講完一段指示同確認對方明白係兩回事。我想喺理大嘅模擬護理訓練，練習用簡單說話解釋，再確認對方明白。",
          "At a relative's follow-up appointment, they nodded but told me afterwards they were unsure what to do next. That showed me why understanding needs to be checked. I want to use PolyU's nursing simulation to practise explaining steps clearly and checking that people understand."
        )
      },
      {
        zh:"理大護理安排學生喺唔同照顧環境實習。講一件親身經歷同一個細節，解釋點解你想喺實務學習發展某項能力。",
        en:"PolyU's nursing programme includes field practice in different care settings. Share a real experience with a specific detail that explains which skill you want to develop through field practice.",
        answer:coaching(
          "將你留意到嘅需要，同想喺實務學習練嘅能力連起來。",
          "有次陪長者做社區活動，我準備咗長篇指示，佢反而睇唔清。改用大字同逐步說明之後，佢自己跟到。我想喺護理實務學習練習按對方需要調整溝通方式。",
          "At a community activity, an older participant struggled with the long instructions I prepared. After I enlarged the text and explained one step at a time, they could follow it. I'd like to use nursing field practice to develop communication that adapts to each person's needs."
        )
      }
    ],
    extra:{
      zh:"喺模擬護理練習入面，同伴話明白你嘅解釋，但示範下一步時做錯咗。你會點樣幫佢重新理解？",
      en:"In a nursing simulation, your peer says they understood your explanation but demonstrates the next step incorrectly. How would you help them understand it?",
      answer:coaching(
        "試講出你會怎樣核對對方卡住的位置，再示範確認理解。",
        "我會先問佢點理解嗰一步，找出係邊個詞或次序令佢混淆。我會用簡短說話重新示範，再請佢用自己說話講一次。",
        "I'd ask how they understood the step to find out which word or part of the sequence caused confusion. I'd demonstrate it again in simple language and ask them to explain it back in their own words."
      )
    }
  },
  {
    duration:"兩年全日制",
    subjects:["財務會計和財務管理","市場學導論和組織行為"],
    subjectsEn:["Financial Accounting and Financial Management","Introduction to Marketing and Organisational Behaviour"],
    interview:"HKCC 公布課程及入學要求。面試安排可以向院校查詢，並參閱網上入學申請系統。",
    motives:[
      {
        zh:"HKCC 商業管理有財務會計同財務管理。講一件親身經歷同一個具體細節，解釋點解你想喺課程學其中一項能力。",
        en:"HKCC's Business Management programme includes financial accounting and financial management. Share a real experience with a specific detail that explains why you want to develop a skill from the programme.",
        answer:coaching(
          "用一項真實支出、收入或決策細節，連到你想學嘅商業能力。",
          "班會義賣嗰次，我記低每件貨嘅價錢，但漏計運費，最後剩低嘅籌款比預期少。我想喺財務管理學點樣按完整成本做預算同核對結果。",
          "For a class sale, I recorded the price of each item but forgot delivery, so we raised less than expected after costs. I want to study financial management to learn how to budget for all costs and check the result."
        )
      },
      {
        zh:"HKCC 商業管理有市場學導論同組織行為。講一件親身經歷同一個細節，解釋你想點樣運用其中一項學習內容。",
        en:"HKCC's Business Management programme includes Introduction to Marketing and Organisational Behaviour. Share one experience with a specific detail that explains how you would use one of those areas of learning.",
        answer:coaching(
          "講一個宣傳或合作上你親身留意到嘅細節，再指出想學嘅內容。",
          "我幫學會宣傳活動，海報放咗幾日都冇乜人報名。問同學先知佢哋見到海報，但搵唔到截止日。我想喺市場學導論學點分辨問題出喺訊息內容，定係接觸到嘅人唔啱。",
          "I helped publicise a club event. The poster had been up for days, but few students registered. They told me they had seen it but couldn't find the deadline. I want to learn in Introduction to Marketing how to tell whether the problem is the message or the audience it reaches."
        )
      }
    ],
    extra:{
      zh:"如果同一個學會活動嘅兩張宣傳海報反應唔同，你會睇咩資料先決定保留邊一款？",
      en:"Two posters for the same club event receive different responses. What information would you look at before deciding which one to keep?",
      answer:coaching(
        "選一項可以公平比較嘅資料，再講點解佢有用。",
        "我會睇兩張海報喺相近時段同地點分別有幾多人見過，再比較有興趣同實際報名嘅比例。咁先知道差異可能源自海報內容，定係擺放位置。",
        "I'd check roughly how many people saw each poster at comparable times and places, then compare interest and sign-up rates. That would help me distinguish a possible design effect from a difference in location."
      )
    }
  },
  {
    duration:"兩年全日制",
    subjects:["程式編寫、系統開發專題","軟件項目管理及質素保證、職場實習"],
    subjectsEn:["Programming and a system development project","Software project management and quality assurance, plus a workplace attachment"],
    interview:"課程頁列明課程內容及入學條件。個別申請嘅面試或測試安排可喺 VTC 中六入學申請平台查閱。",
    motives:[
      {
        zh:"VTC 軟件工程有程式編寫同系統開發專題。講一件你親身做過或者留意到嘅事，加一個具體細節，解釋點解你想學其中一項能力。",
        en:"VTC's Software Engineering programme includes programming and a system development project. Describe one thing you personally did or noticed, and explain how a specific detail made you want to learn a skill from the programme.",
        answer:coaching(
          "指出你遇到嘅具體技術或使用問題，再連返課程活動。",
          "我幫學會整報名表，見到同學喺手機上搵唔到錯誤提示，結果撳咗幾次都唔知交唔交到。我想喺系統開發專題學點樣做清楚嘅介面回應，再用手機測試。",
          "I made a club registration form. On a phone, a classmate couldn't see its error message and tapped submit several times without knowing whether it worked. I want to learn through the system development project how to design clearer feedback and test it on phones."
        )
      },
      {
        zh:"VTC 軟件工程有軟件項目管理及質素保證。用一個親身經歷同一項細節，解釋點解你對呢方面有興趣。",
        en:"VTC's Software Engineering programme teaches software project management and quality assurance. Use a personal experience and one specific detail to explain your interest in that area.",
        answer:coaching(
          "講一項你曾經遇到嘅錯漏，說明你想點樣用課程學到嘅方法改善。",
          "小組交試算表之前，我用自己部機試過冇問題，另一個同學開檔就睇唔到圖表。我想學質素保證，練習點樣先定幾個真實使用情況，再逐項測試。",
          "I tested our group spreadsheet on my own computer, but a teammate couldn't see the charts on theirs. I'd like to learn quality assurance so I can define realistic usage conditions and test each one before handing over a project."
        )
      }
    ],
    extra:{
      zh:"做系統開發專題時，隊友話報名頁面已經完成。你會安排一個咩測試，先確認交畀同學用得？",
      en:"During a system development project, a teammate says the booking page is ready. What test would you run before sharing it with students?",
      answer:coaching(
        "講一項有清楚合格條件嘅測試，並說明點樣重現問題。",
        "我會叫兩位同學用手機由開頁面做到提交，只用虛擬資料。佢哋要睇得到確認訊息，同一筆申請亦只能入名單一次。有問題就記低操作步驟同裝置再試。",
        "I'd ask two students to complete the process on their phones using dummy data. They should see a confirmation, and the list should contain only one record per submission. If it fails, I'd record the device and steps and reproduce the problem."
      )
    }
  }
];

// Brief approaches are the visible multiple-choice labels. Worked answers stay in reports.
const choiceApproaches = [
  [
    {
      intro:[["講一次幫同學溫書，示範點核對理解","Use a revision example to show how you check understanding"],["講小組實驗入面嘅記錄工作","Describe your role recording group experiments"],["由自己嘅興趣同升學方向入手","Start with your interests and study direction"]],
      experience:[["先私下問對方需要，再一齊核對","Ask privately what the person needs, then check together"],["用指路經歷，講點樣按觀察改做法","Use a directions example to show how you adapted"],["講一次幫錯方法之後嘅反思","Reflect on a time you offered the wrong help"]],
      scenario:[["先聽病人最擔心咩，再向護士確認","Listen to the patient's main concern, then check with the nurse"],["交代未有準確時間，再查詢","Say what is unknown and check for an update"],["先安頓病人，再找負責護士","Help the patient settle and find the nurse in charge"]]
    },
    {
      intro:[["從核對實驗紀錄講仔細","Use practical notes to show attention to detail"],["從聽朋友試講講耐心","Use a rehearsal to show patient listening"],["從新學會嘅分工講如何適應","Use club responsibilities to show how you adapt"]],
      experience:[["講交接太快後點改步驟","Describe a change after feedback on a rushed handover"],["講收到意見後點改討論方式","Describe how feedback changed your group discussions"],["講點分開觀察同推測","Explain how you separated observations from guesses"]],
      scenario:[["先保護筆記，再向導師核對","Keep the notes private and check with the tutor"],["解釋分享界線，再提出替代材料","Explain what can be shared and offer other materials"],["先了解對方想溫嘅步驟","First clarify which step the classmate wants to revise"]]
    }
  ],
  [
    {
      intro:[["從班會清單講自己嘅分工","Show your contribution through a shared checklist"],["從比賽分工講點樣聽意見","Describe how you heard preferences before assigning roles"],["從圖表講點樣整合資料","Explain how you organised research into charts"]],
      experience:[["將分歧化成可比較嘅要求","Turn disagreements into criteria you can compare"],["先用簡報試稿收集意見","Use feedback on a sample slide"],["留意投票漏咗邊個嘅意見","Check whose views a quick vote may have missed"]],
      scenario:[["先查清楚成本同最低訂量","Check unit costs and minimum orders first"],["先了解購買意向同可接受價錢","Check demand and acceptable prices first"],["先定籌款同減少浪費嘅目標","Agree on fundraising and waste goals first"]]
    },
    {
      intro:[["講點樣整理意見再作決定","Show how you turn views into a decision"],["用借器材嘅安排講責任感","Use equipment planning to show reliability"],["用觀察學校攤位講自己嘅好奇心","Use observations at a school stall to show curiosity"]],
      experience:[["用出席情況調整活動時間","Use participation to rethink timing"],["用實際用量決定買幾多包裝","Use actual packaging needs to plan purchases"],["改變收集意見嘅時間同方式","Change when and how you collected responses"]],
      scenario:[["先定活動目標，再縮細範圍","Set the goal and narrow the scope"],["先分配場地、器材及宣傳工作","Assign people and deadlines for key tasks"],["先查參加意向同得閒時間","Check interest and availability first"]]
    }
  ],
  [
    {
      intro:[["從手機表單講使用者體驗","Use a mobile form to talk about user experience"],["從出席表講點整理重複資料","Use an attendance sheet to show problem-solving"],["講點樣自學共享工具","Describe how you taught yourself to use a shared tool"]],
      experience:[["縮細試算表問題，逐個步驟核對","Reduce a spreadsheet problem and check it step by step"],["用另一個帳戶重現開連結嘅問題","Reproduce the link problem from another account"],["記錄卡住嘅位置，再問具體問題","Record where you got stuck before asking for help"]],
      scenario:[["分別確認學生嘅困難同老師嘅必填要求","Check where students get stuck and what the teacher requires"],["睇同學試用，再試小規模改動","Watch students use the form before testing a small change"],["先核對老師嘅流程，再找重複欄位","Check the teacher's process before looking for duplicate fields"]]
    },
    {
      intro:[["用活動公告講一項版面決定","Use an event notice to explain a design decision"],["講用選單簡化課室借用","Describe simplifying room booking with a dropdown"],["講自學工具後點分享畀組員","Explain how you learnt a tool and shared the steps"]],
      experience:[["先做必須交嘅部分","Prioritise the required parts first"],["先做簡單版本，再收集回饋","Get feedback on a minimal version first"],["按人手同影響決定取捨","Weigh workload and impact before cutting scope"]],
      scenario:[["測試唔同手機大小同放大文字","Test different phone sizes and text zoom"],["請同學用平時設定完成指定任務","Ask students to try a task with their usual settings"],["用一致清單核對重點同裝置","Use a consistent checklist across devices"]]
    }
  ]
];

const closingApproaches = [
  ["問第一年嘅實務活動點安排","Ask how practical work is arranged in the first year"],
  ["問未有相關基礎可以點準備","Ask how to prepare without prior experience"],
  ["禮貌多謝面試官，結束面試","Thank the panel and close the interview politely"]
];

// Each course has two full practice sets plus a course-specific standalone prompt.
function longPrompt(zh, en, next, exampleZh, exampleEn) {
  return {zh,en,answer:coaching(next,exampleZh,exampleEn)};
}
function openingPrompt(zh,en,answer,approaches) {
  return {zh,en,answer,approaches};
}
function branchPrompt(zh,en,answer,openFollow,branches) {
  return {zh,en,answer,openFollow,branches};
}
function practiceSet(intro,experience,scenario) {
  return {intro,experience,scenario};
}

const extendedQuestionBanks = [
  {
    code:"JS3569",
    motives:[
      longPrompt("揀一份自己做過嘅作品。作品入面邊個細節令你想喺理大學設計？",
        "Choose a piece of work you made. What specific moment in that project made you want to study design at PolyU?",
        "講作品中一個改動，同你想透過設計學習解決嘅問題。",
        "我幫班會設計指示牌，有人睇到箭嘴但搵唔到房號。我把房號移到箭嘴旁，請同學重行一次。我想學信息設計，了解點樣有系統咁排列同測試指示。",
        "I designed a sign for a class event. People saw the arrow but missed the room number, so I moved the number next to the arrow and tested the route again. I'd like to study information design to learn how to organise and test signs systematically."),
      longPrompt("理大設計有交互設計同服務創新設計。講一件親身觀察，解釋其中一項點樣同你想處理嘅問題有關。",
        "PolyU Design includes interaction design and service design. Describe something you observed and explain how it connects to a problem you would like to explore in one of those areas.",
        "指出使用者遇到嘅困難，再連到想學嘅一項設計能力。",
        "學會活動用平板報到，有新生撳錯掣，唔知有冇成功。我開始留意介面點樣俾人信心。我想透過交互設計學點樣設計清楚嘅回應，同實際試用核對。",
        "At a club event, a new student pressed the wrong tablet button and could not tell whether check-in had worked. I became interested in how interfaces give users confidence. I want to learn to design clear feedback and verify it through testing.")
    ],
    extra:longPrompt("要喺面試講一份作品集入面嘅作品，揀一個你改過嘅版本，交代改動前後同原因。",
      "Choose one revision from your portfolio. Explain what changed and why.",
      "交代你自己做咗咩，以及有乜證據支持改動。",
      "我將活動海報嘅日期由角落搬到標題下方。試睇嘅同學之前成日問幾時舉行，第二版佢哋可以即刻指到日期。",
      "I moved the event date from a corner to just below the headline. Students had previously asked when it was; with the revised version they could immediately point to the date."),
    sets:[
      practiceSet(
        openingPrompt("用一份作品介紹你自己，你會揀邊件？","What piece of work would you use to introduce yourself?",
          coaching("揀一件作品，再指出一個自己作嘅決定。","我會揀班會指示牌，因為我親手改咗箭嘴同房號嘅位置，等新同學比較容易跟。","I'd show a class event sign, because I changed where the arrow and room number appeared so new students could follow it."),
          [["講指示牌嘅設計決定","Describe a decision behind a sign"],["講模型嘅其中一次試作","Describe one version of a model"],["講海報點傳到一個訊息","Show how a poster conveyed one message"]]),
        branchPrompt("講一次有人睇唔明你嘅設計，你點處理？","Tell us about a time someone misunderstood your design. What did you do?",
          coaching("用實際觀察講清楚原本嘅問題同改動。","我請同學唔好問我，試自己搵活動時間。佢返轉頭幾次，我就將時間移到標題下面，再請另一個人試。","I asked a classmate to find the event time unaided. They kept backtracking, so I moved the time under the title and asked someone else to try."),
          ["交代一種你有用嚟驗證改動嘅方法。","Describe one way you checked whether the revision helped."],[
            ["請人實際試用","Watch someone try it","試用時你會留意邊個行動？","What action would you watch for?","我會睇佢有冇停低搵時間，而唔係只問鍾唔鍾意。","I'd watch whether they stop to search for the time, rather than just ask if they like it."],
            ["比較修改前後兩版","Compare before and after","你會點確保兩次試睇可以比較？","How would you make the two trials comparable?","兩組都用同一個任務搵日期，然後比較完成時間。","I'd give both groups the same task of finding the date and compare completion times."],
            ["請對方講返佢理解嘅意思","Ask the viewer to explain what they understood","如果對方理解同你嘅原意唔同，你會改邊一度？","What would you change if their interpretation differed from your intention?","我會先核對佢點理解標題，再改用更明確嘅字。","I'd check how they read the heading, then make its wording more specific."]
          ]),
        branchPrompt("開放日有幾個入口，訪客成日行錯樓。你會先點改善指示？","Open day visitors keep entering the wrong building. What would you do first to improve the signs?",
          coaching("先找出訪客在哪個路口做錯決定，再提出可測試嘅改動。","我會跟一次新訪客行路線，標低佢哋停低嗰個路口。先喺嗰度放有樓名同箭嘴嘅紙牌，試吓有冇少咗人行錯。","I'd follow new visitors and mark where they hesitate. At that junction I'd try a paper sign with the building name and arrow, then see if fewer people go the wrong way."),
          ["揀一個路口，講你會點測試新指示。","Choose a junction and explain how you would test a new sign."],[
            ["追蹤訪客由入口行到目的地","Observe visitors walking the route","如果得兩位訪客肯試，你會記低咩？","What would you record if only two visitors could try it?","我會記低轉錯嘅位置、時間同原因，當成初步線索。","I'd record wrong turns, timing and reasons as initial clues."],
            ["先整理樓名同箭嘴嘅資訊次序","Prioritise names and arrows","雙語字太多時，你先保留咩資訊？","What would you keep if the bilingual sign has too much text?","保留目的地雙語名稱同方向，詳細資訊放後面。","I'd keep the bilingual destination name and direction, with details later."],
            ["用紙做一版快速試行","Pilot a paper prototype","你點知道紙牌有效？","How would you know if the paper sign works?","睇新訪客冇人提示時係咪揀啱路，同埋需唔需要停低再問。","I'd check whether new visitors take the correct route unaided and whether they still need to stop and ask."]
          ])
      ),
      practiceSet(
        openingPrompt("作品集邊件最能睇到你點樣由草圖發展到成品？","Which portfolio piece best shows how you developed an idea from sketch to final work?",
          coaching("講一個版本轉變，和造成轉變嘅原因。","我會揀展覽入口模型，第一版通道太窄，我用紙板排多個比例再試位。","I'd choose my exhibition entrance model. The first passage was too narrow, so I tried several proportions in cardboard."),
          [["用比例變化講模型發展","Show model development through changes in scale"],["用不同版面講訊息取捨","Use layout variations to explain decisions"],["用實驗記錄講試料過程","Show material experiments"]]),
        branchPrompt("講一次你放棄一個自己最鍾意嘅設計方案。點解改？","Tell us about a time you let go of a design you liked. Why did you change it?",
          coaching("交代你改變決定前收到嘅資訊，而家保留邊一部分。","我本來鍾意反光包裝，但發現室內睇唔到產品名。我保留圖案，改用啞面底材。","I liked the reflective packaging, but the product name was hard to read indoors. I kept the graphic and changed to a matte surface."),
          ["講清楚哪一項資訊令你重新取捨。","What information made you reconsider the idea?"],[
            ["按使用者回饋取捨","Use feedback from intended users","兩個人俾相反意見時你點比較？","How would you compare conflicting feedback?","我會先睇兩位係咪用緊同一個任務，再測多一個例子。","I'd check whether they tried the same task, then test another example."],
            ["因材料或製作限制改方案","Adapt to material or production limits","你會點用小樣本試材料？","How would you test materials at small scale?","用同一個版面打印兩張，喺實際燈光比較字清唔清楚。","I'd print the same layout on both materials and compare readability under the actual lighting."],
            ["按指定訊息重新定優先次序","Reprioritise around the required message","點判斷改動仍然保留原本風格？","How would you check whether the new version retains its character?","我會比較原版同新版本保留咗邊個顏色、線條同語氣。","I'd compare which colours, lines and tone are retained."]
          ]),
        branchPrompt("你要設計一個方便長者用嘅活動登記介面。你會點知道佢哋搵到報名掣？","How would you find out whether older users can locate the sign-up button on an event interface?",
          coaching("用一項真人可以完成嘅任務，講清合格條件。","請兩位長者喺自己手機試由活動頁搵到報名，唔提示按鈕位置。成功就記完成時間，卡住就記停喺邊步。","I'd ask two older people to find sign-up on their own phones without pointing out the button, and record where they stop or how long it takes."),
          ["講一個可重複嘅測試同通過準則。","Describe a repeatable test and a pass criterion."],[
            ["請目標使用者用自己裝置試","Use participants' own devices","其中一個人用大字設定，你會點跟進？","How would you follow up if one person uses larger text?","我會留低相同文字大小再試新版本，睇按鈕有冇被推走。","I'd retest the revision at the same text size and see if the button is pushed out of view."],
            ["比較兩個報名掣位置","Compare two button positions","點做先唔會因為先後次序影響結果？","How would you reduce the effect of which version comes first?","一半先用甲版，另一半先用乙版，大家都做同一任務。","I'd show half version A first and half version B first, using the same task."],
            ["先檢查文字同色彩資訊","Check labels and visual contrast","顏色清楚但人仍然唔知掣做咩，你會改咩？","What if the button stands out but its purpose is unclear?","我會試改用動作名，例如『立即報名』，再睇新用戶點揀。","I'd test a direct action label like ‘Register now’ and see what new users choose."]
          ])
      )
    ]
  },
  {
    code:"JS6054",
    motives:[
      longPrompt("港大文學士第一年可以探索唔同人文科目。講一件親身經歷同一個細節，解釋你想先探索邊個範疇。",
        "HKU Arts offers a first year of exploration. Share a personal experience with a specific detail and explain which area you would explore first.",
        "用一個具體疑問，連到第一年想探索嘅人文範疇。",
        "我幫屋企人比較同一條街嘅舊相，發現相入面招牌由雙語改咗用另一種寫法。我想喺香港研究同歷史科目了解街道語言點反映地方變化。",
        "I compared old photographs of the same street with a relative and noticed a change in the languages on shop signs. I'd explore Hong Kong Studies and History to see how street language reflects changes in a place."),
      longPrompt("揀港大文學士其中一個主修範疇，用一段親身經歷講點解想探究佢。",
        "Choose a major offered in HKU Arts and explain what personal experience sparked your interest in exploring it.",
        "講出令你好奇嘅親身觀察，並將佢連到一個文學士範疇。",
        "我幫學會將活動介紹譯成英文，發現逐字翻譯笑話會失去語氣。我想從翻譯同語言學了解點樣按受眾同語境取捨。",
        "I translated a club introduction into English and found that literal translation lost the tone of a joke. I'd explore Translation and Linguistics to understand how to make choices for different audiences and contexts.")
    ],
    extra:longPrompt("你收到兩段對同一件校園歷史有不同講法嘅口述記錄。你會問邊兩個問題？",
      "Two oral histories give different accounts of the same school event. What two questions would you ask?",
      "分辨資料嘅背景同可交叉核對嘅證據。",
      "我會先確認兩位講述者喺事件入面嘅角色同記憶時間，再問有冇校刊、照片或者第三者記錄交叉核對。",
      "I'd ask what role each speaker had and when they recorded the account, then look for a school publication, photograph or third account to compare."),
    sets:[
      practiceSet(
        openingPrompt("一本書、一場展覽或者一段對話之中，邊一樣令你想了解多啲？","A book, exhibition or conversation made you want to learn more. Which one and why?",
          coaching("提一個確切細節同由此出現嘅疑問。","我喺社區展覽見到同一街市嘅兩張相，對相片點記錄城市改變開始好奇。","At a community exhibition I saw two photos of the same market and became curious about how photographs record urban change."),
          [["由一本書提出疑問","Start with a question raised by a book"],["由展覽細節切入","Begin with a detail in an exhibition"],["由跨文化對話講發現","Describe an observation from a cross-cultural conversation"]]),
        branchPrompt("講一次你發現同學對一份教材有唔同解讀。你有冇改變睇法？","Tell us about a text classmates interpreted differently. Did that change your view?",
          coaching("指出支持新理解嘅一句話或者情境證據。","閱讀一個故事時，我以為主角自私。聽同學提示結尾同前文呼應，我返去睇一次，先見到佢一直避免令屋企人擔心。","I thought the protagonist was selfish until a classmate linked the ending to an earlier scene. I reread it and saw how they were trying to avoid worrying their family."),
          ["講清楚你有冇搵到新證據，同你嘅想法有冇變。","Explain whether you found new evidence and whether your view changed."],[
            ["返去查文字或者畫面證據","Return to the text or image","如果兩句似乎支持相反睇法，你點處理？","What if two passages seem to support opposing readings?","比較邊句屬於敘事者，邊句係人物自己講，再按情節核對。","I'd distinguish the narrator's words from a character's and check them against the events."],
            ["問同學點得出另一種解讀","Ask a classmate how they reached another reading","你用咩問法可以聽清楚理由？","How would you elicit their reasoning?","我會問佢係邊個細節令佢有呢個理解，再對照原文。","I'd ask which detail led them to their reading and then compare it with the text."],
            ["查讀作品嘅背景","Consult the work's context","背景資料點樣影響你嘅解讀？","How might context affect your reading?","背景可以解釋角色常見嘅限制，但我要返去睇故事有冇相符線索。","Context can explain a character's constraints, but I'd look for supporting clues in the story."]
          ]),
        branchPrompt("你要介紹一個舊物件畀未聽過相關歷史嘅同學，你會由乜嘢講起？","How would you introduce an old object to classmates unfamiliar with its history?",
          coaching("將一個可觀察細節連到背景，並標明推測。","我會先指住車票印出嘅價錢同路線，說明嗰個年代用法，再講我仲想用時刻表核對班次。","I'd start with the fare and route printed on a ticket, explain how it was used and say that a timetable could verify its service frequency."),
          ["揀一個細節，解釋你會點樣連到背景。","Pick one detail and explain how you would connect it to the background."],[
            ["由物件本身一個細節開始","Start from a detail on the object","如果冇日期，點講物件嘅年代？","How would you discuss its age if it has no date?","描述可見特徵，再比較有年份嘅同類物件。","I'd describe visible features and compare them with dated objects of the same type."],
            ["由使用者嘅故事開始","Start with someone's experience of using it","故事只係一個人嘅記憶，點核對？","How would you corroborate one person's memory?","問清楚時間地點，再找相片或者另一名使用者嘅記錄。","I'd establish time and place, then look for photos or another user's record."],
            ["由今昔用途比較開始","Start by comparing past and present use","比較時點樣避免將今日習慣套落以前？","How would you avoid imposing today's habits on the past?","將今日類比當引子，再用當時資料交代舊時實際用法。","I'd use the modern comparison as a hook, then explain past use with contemporary evidence."]
          ])
      ),
      practiceSet(
        openingPrompt("如果要揀一個你一直想追問嘅人文議題，你會講咩？","Which humanities question would you most like to pursue and why?",
          coaching("提出一條可以透過具體材料追問嘅問題。","我想知道唔同語言嘅博物館說明點介紹同一件物件，我會揀同一展覽嘅中英文文字比較。","I'd compare Chinese and English museum labels for the same objects to see how they address their audiences."),
          [["問語言與身份嘅關係","Explore language and identity"],["問歷史點樣被記錄","Explore how history is documented"],["問不同媒介點呈現故事","Explore how different media tell stories"]]),
        branchPrompt("有冇一次你修改自己寫嘅文章，令其他人更明白你想講咩？","Tell us about revising something you wrote to make an idea clearer.",
          coaching("交代原本邊度難明，同你點知道修改有效。","我用咗好多術語介紹活動，老師話睇唔到主旨。我將活動目的搬到第一句，再請同學用一句講返。","I used jargon to introduce an activity. My teacher couldn't see the purpose, so I moved it to the first sentence and asked a classmate to summarise it."),
          ["揀一項修訂，交代修訂前後概念有冇更易明。","Choose one edit and explain whether it made the idea clearer."],[
            ["重排文章結構","Reorganise the structure","你會擺重點喺邊，點解？","Where would you put the main point and why?","放首段，讀者可以用後面兩個例子對照同一個重點。","I'd put it first so readers can connect the following examples to one point."],
            ["用讀者熟悉嘅字換術語","Replace jargon with familiar wording","點樣避免簡化後失去原意？","How would you check that simplifying the wording did not change the meaning?","保留定義入面嘅必要條件，並請人比較兩版講嘅結論。","I'd keep the necessary conditions and ask someone to compare the conclusions in both versions."],
            ["加一項能支持論點嘅材料","Add evidence that supports the point","有邊種證據可以推翻你嘅論點？","What evidence might challenge your claim?","我會找反例，睇下原來嘅說法係咪只喺特定場合成立。","I'd look for a counterexample and see if the claim only holds in certain situations."]
          ]),
        branchPrompt("要替同一活動寫中英文介紹，點解你未必逐句譯？","Why might you avoid translating a bilingual event notice sentence by sentence?",
          coaching("講出受眾需要，再舉一句可能調整嘅資訊。","初次來校嘅訪客唔熟校內簡稱，我會保留活動日期同地點，再將簡稱寫成完整名稱。","First-time visitors may not know campus abbreviations, so I'd keep the date and location and write out those names fully."),
          ["講一個受眾差異同你會作嘅調整。","Name one difference between audiences and how you would adapt the notice."],[
            ["按受眾嘅背景知識調整","Adapt to audience background knowledge","如果受眾冇聽過屋邨名，你會點寫？","How would you refer to an estate newcomers have never heard of?","保留屋邨名，再加鄰近車站或者地標。","I'd keep the estate name and add a nearby station or landmark."],
            ["按活動目的保留同一資訊","Keep the same essentials for the event","有邊一項資料唔應該因語言而變？","What detail should stay consistent across languages?","日期、報名截止時間同條件要核對一致。","I'd check that the date, registration deadline and conditions are consistent."],
            ["用試讀檢查語氣同清晰度","Use a read-through to test tone and clarity","你會問試讀者一條咩問題？","What would you ask a test reader?","請佢講返下一步點報名，睇下係咪理解咗行動。","I'd ask them to explain how to register and check whether they understood the action."]
          ])
      )
    ]
  }
];

extendedQuestionBanks.push(
  {
    code:"JS4238",
    motives:[
      longPrompt("點解想讀保險、金融與精算學？用一個親身例子講你點留意到風險或者不確定。",
        "Why study insurance, finance and actuarial analysis? Use a personal example to show how you noticed a risk or uncertainty.",
        "講清楚實際有邊個變數，再連到想學嘅風險分析能力。",
        "我幫學會預算戶外活動，原先只計晴天成本，冇估落雨會蝕按金。我想學點樣用唔同情境估損失同做取捨。",
        "I budgeted an outdoor club event but only counted sunny-day costs, overlooking the deposit we could lose in rain. I want to learn to estimate losses across scenarios before making a decision."),
      longPrompt("中大課程包括統計同風險分析。講一次你用數據改觀，解釋點解想學其中一項能力。",
        "CUHK's programme includes statistics and risk analysis. Tell us about a time data changed your view and explain what ability you want to develop.",
        "講出你本來信咩、睇到乜數據、點解想學。",
        "我以為兩次義賣人流多就賺得多，計埋每次剩貨之後先發現唔一定。呢個經歷令我想學點樣估需求唔確定時嘅成本同風險。",
        "I thought the sale with greater foot traffic earned more, until I included the cost of unsold stock. It made me want to learn how to estimate cost and risk under uncertain demand.")
    ],
    extra:longPrompt("天氣唔確定，活動要揀平場地但唔退款，或者貴場地但可改期。你會點比較？",
      "When the weather is uncertain, how would you compare a cheaper non-refundable venue with a costlier reschedulable one?",
      "先列清楚兩種情況嘅損失，再指出一項重要假設。",
      "我會分晴天同落雨列出成本，包括按金同取消後嘅替代安排，再睇落雨機率變化會唔會改變選擇。",
      "I'd compare sunny- and rainy-day costs, including lost deposits and alternatives after cancellation, and check whether changing the rain estimate changes the choice."),
    sets:[
      practiceSet(
        openingPrompt("用一個生活決定介紹你點諗數字同取捨。","Introduce yourself using a decision where you weighed numbers and trade-offs.",
          coaching("講一個具體決定同你比較過嘅因素。","我安排學會訂貨，先比較每件成本同賣剩嘅損失，再揀細批量。","I ordered supplies for a club by comparing unit cost and the cost of leftovers before choosing a smaller order."),
          [["從活動成本講取捨","Use an event budget to illustrate trade-offs"],["從投票數據講判斷","Use voting data to illustrate judgement"],["從存貨量講唔確定性","Use stock levels to illustrate uncertainty"]]),
        branchPrompt("講一次你為一個有風險嘅決定做準備。","Tell us how you prepared for a decision with uncertainty.",
          coaching("講一個風險、影響同事前準備。","我為戶外活動留小額後備預算，並先找可以改期嘅場地，避免因下雨損失全部按金。","I set aside a small contingency budget and found a venue that allowed rescheduling to avoid losing the entire deposit in rain."),
          ["你會準備咩，降低一次出事嘅影響？","What would you prepare to reduce the impact of a bad outcome?"],[
            ["列出較差情況","List the downside cases","邊個情況影響最大？","Which case would have the largest impact?","如果活動取消又冇得退款，影響會最大。","Cancellation without a refund would have the greatest impact."],
            ["找可逆嘅安排","Look for a reversible choice","改期選項值幾多錢？你點諗？","How would you value the option to reschedule?","我會比較多付嘅費用同可能避免嘅取消損失。","I'd compare the added fee with the cancellation loss it could avoid."],
            ["用過往數字估算","Use past figures to estimate","只有幾次過往紀錄時你會點做？","What if you only have a few past records?","用一個範圍比較，再承認估計不穩定。","I'd compare a range of estimates and acknowledge the uncertainty."]
          ]),
        branchPrompt("學會每人若付一小筆錢，就可以在器材損壞時用共同基金賠付。你會問邊一樣先？","A club proposes a shared fund to cover equipment damage. What would you ask first?",
          coaching("分開講發生機會、可能損失同基金支付條件。","我會問以往有幾常損壞、每次維修幾錢，同基金包唔包所有情況，再定供款。","I'd ask how often damage occurs, what repair costs and which cases are covered before setting contributions."),
          ["講一項需要嘅資料，解釋點解影響建議。","Name one piece of information and explain how it affects your recommendation."],[
            ["先查損壞頻率","Check frequency first","如果今年器材使用量多一倍，舊數據有咩局限？","What if equipment use doubles this year?","要按使用次數比較，因為總宗數受使用量影響。","I'd compare per-use rates, since case counts depend on use."],
            ["先算一次申索嘅成本","Check the cost of one claim","一次大額維修會點影響基金？","How might one expensive repair affect the fund?","先睇會唔會用晒預算，再定單次支付上限。","I'd see whether it could exhaust the fund and set a per-claim cap."],
            ["先定義保障範圍","Define what's covered","如何令所有成員明白範圍？","How would you make coverage clear to members?","用一個包同一個唔包嘅情況說明。","I'd show one covered case and one excluded case."]
          ])
      ),
      practiceSet(
        openingPrompt("講一項你遇到有數字但仍然唔肯定嘅情況。","Tell us about a time you had numbers but still faced uncertainty.",
          coaching("講數字提供咩資訊，再講仍然未知咩。","問卷話多人有興趣，但未有實際付款數字，所以我唔直接當成銷量。","A survey showed interest, but we had no payment data, so I didn't treat all responses as sales."),
          [["由問卷同實際購買分別入手","Contrast survey interest with purchases"],["談一次平均數忽略差異嘅情況","Describe what an average hid"],["從預算估算中講未知因素","Identify unknowns in a budget estimate"]]),
        branchPrompt("講一次數據令你修改原本預測。","Tell us about a time data led you to change a forecast.",
          coaching("講一個本來估計、一項新資料同改動。","估義賣以人流作準，後來見到買家只係小部分，就改用實際登記同歷史轉化比例估量。","I forecast fair sales from foot traffic, then switched to registrations and prior conversion rates after seeing only a fraction bought."),
          ["說出新資料點樣改變你嘅假設。","Explain how the new evidence changed your assumption."],[
            ["比較預測同結果","Compare forecast and outcome","下一次你會保留乜數據？","What data would you keep next time?","分開記人流、實際交易同剩貨。","I'd separately record visitors, transactions and unsold stock."],
            ["找單次異常","Examine an unusual observation","你會刪走異常數字嗎？","Would you remove the unusual figure?","先核對來源，並比較保留同排除佢兩種估算。","I'd check its source and compare estimates with and without it."],
            ["比較分組情況","Compare subgroups","點解不只看整體平均？","Why look beyond the overall average?","唔同時間段嘅需求差異可能被平均掩蓋。","The average can hide differences by time slot."]
          ]),
        branchPrompt("兩個方案平均收益相同，一個結果穩定，另一個可能蝕大錢。你會點比較？","Two plans have the same average return. One is stable, but the other could have a large loss. How would you compare them?",
          coaching("除咗平均，講一項較差情況同承受能力。","我會睇最差損失同出現嘅機會，再比較手上預算係咪頂得住。","I'd consider the size and likelihood of the worst loss and compare it with the available budget."),
          ["用一個你會比較嘅風險指標解釋。","Explain one risk measure you would compare."],[
            ["睇最差結果","Compare worst outcomes","極端情況好罕見時，你點決定點權衡？","How would you weigh a very rare extreme outcome?","同時睇發生機率同一旦出現可唔可以繼續運作。","I'd consider both probability and whether the group could continue if it occurred."],
            ["睇結果嘅波動","Compare variability","點解平均相同仍有差別？","Why can the plans differ with the same average?","波動大表示實際值可能離平均好遠。","With greater variability, the actual outcome can be far from the average."],
            ["按可承受損失設門檻","Set a maximum affordable loss","如果超過門檻，你會提議咩？","What would you do if one plan exceeds the limit?","縮細試行規模，或者揀較穩定方案。","I'd reduce the pilot size or choose the more stable plan."]
          ])
      )
    ]
  },
  {
    code:"JS8507",
    motives:[
      longPrompt("教大幼兒教育高級文憑有教育學習同實地經驗。講一件親身經歷，解釋你想喺課程學乜。",
        "EdUHK's early childhood diploma combines education studies with field experience. Use a personal experience to explain what you want to learn.",
        "講自己留意到嘅學習差異，連到課程嘅一項能力。",
        "我陪細妹砌積木時發現，口頭叫佢跟步驟冇幫助，畀佢先試一小部分就做到。我想學點樣觀察幼兒玩入面學緊咩，再設計合適活動。",
        "When building with my sister, giving verbal instructions didn't help, but letting her try a small part did. I'd like to learn how to observe young children's learning through play and plan appropriate activities."),
      longPrompt("講一次你帶年幼小朋友做活動。邊個細節令你想學幼兒發展或者活動設計？",
        "Describe a time you led an activity with young children. What detail made you want to learn more about child development or activity planning?",
        "說明小朋友嘅反應點樣改變你嘅教法。",
        "我幫親戚小朋友摺紙，同一套指示有個跟到，有個一直停喺第一步。我先示範一摺再畀佢自己試，先發覺要留意各人節奏。我想學點樣調整活動。",
        "I helped two children fold paper. One followed my instructions, while the other stopped at step one. Demonstrating just one fold helped me see how important pace is. I want to learn how to adapt activities.")
    ],
    extra:longPrompt("設計五分鐘活動，俾幼兒用日常物件分辨形狀。你會點做同觀察乜？",
      "Plan a five-minute activity using everyday objects to explore shapes. What would you do and observe?",
      "交代孩子可以做嘅行動，以及一個可觀察嘅學習表現。",
      "我會放幾個安全、大小唔同嘅紙形，請小朋友按形狀分組。觀察佢係按邊數，定只按顏色，再示範一組畀佢試。",
      "I'd give children safe paper shapes of different sizes and invite them to sort them. I'd see whether they use sides or just colour, then demonstrate one group for them to try."),
    sets:[
      practiceSet(
        openingPrompt("用一件自己做過嘅小事介紹你點同年幼小朋友相處。","Introduce yourself using one experience with a young child.",
          coaching("講一個行動，再交代小朋友有咩反應。","我陪小朋友砌積木，先睇佢點放，再畀佢揀兩塊試穩定性。","I watched how a child stacked blocks, then invited them to try two different blocks for stability."),
          [["講一次陪小朋友玩","Use an example of playing with a child"],["講一次解釋簡單步驟","Describe explaining a simple step"],["講一次觀察唔同學習節奏","Describe noticing different learning speeds"]]),
        branchPrompt("講一次你對小朋友嘅第一個判斷唔啱。你點發現？","Describe a time your first assumption about a child was wrong. How did you find out?",
          coaching("由觀察到返看判斷，講清楚兩步。","我以為小朋友唔想加入畫畫，觀察先知佢搵唔到需要嘅顏色。將筆放近佢之後，佢自己開始畫。","I thought a child did not want to draw, but noticed they could not reach the colours. When I moved the crayons closer, they started on their own."),
          ["說出一個觀察，同佢點令你改變理解。","Name one observation and how it changed your interpretation."],[
            ["多觀察一次先判斷","Observe again before concluding","你會記錄睇到嘅咩行動？","What visible action would you record?","記佢伸手拎筆但拎唔到，而唔係寫佢唔願意畫。","I'd note that they reached for a crayon but couldn't get it, rather than describe them as unwilling."],
            ["問小朋友想用咩","Ask the child what they want to use","如果佢未答到完整句，仲可以點問？","How could you ask if they don't yet answer in full sentences?","畀兩個實物指選，等佢可以用手指回應。","I'd offer two actual objects and let them point."],
            ["改變物件位置再觀察","Change access to materials and observe","如果移近之後佢仍然未參加，你會點？","What if moving the materials closer doesn't help?","再觀察其他阻礙，並畀佢時間同選擇。","I'd check for other barriers and offer time and a choice."]
          ]),
        branchPrompt("小組玩積木時，有一個小朋友一直冇得參加，你點樣做？","One child is not getting a chance to participate in block play. What would you do?",
          coaching("先找參與障礙，再提出一個可以加入嘅做法。","我會先睇佢係拎唔到積木，定想觀察一陣。可以放多一小盒積木，問佢想先砌邊部分，再邀請其他人一起接上去。","I'd see whether the child cannot reach the blocks or wants to watch first. I'd offer a small set and ask which part they want to build before inviting others to connect their pieces."),
          ["用一句邀請說話，講清楚點樣畀佢加入。","Say how you would invite the child to join."],[
            ["先了解參與障礙","Identify the barrier first","你見到佢拎唔到積木，第一步做咩？","What would you do if the child cannot reach the blocks?","我會放材料喺佢拎得到嘅地方，再觀察佢想點玩。","I'd put materials within reach and watch how they choose to play."],
            ["提供一個細小角色","Offer a small role","如果佢唔想負責嗰部分，點算？","What if the child doesn't want that role?","我會俾另一個選項，亦容許佢先睇。","I'd offer another choice and let them watch first if they prefer."],
            ["邀請小組輪流用材料","Invite turn-taking with materials","點樣俾孩子明白輪流？","How would you make turns clear?","用輪流卡同一個短回合示範先後次序。","I'd use a turn card and demonstrate one short round."]
          ])
      ),
      practiceSet(
        openingPrompt("你會用咩日常活動展示自己有耐性同觀察力？","What everyday activity would illustrate your patience and observation?",
          coaching("講清一項你觀察到嘅反應和調整。","我陪細妹拼圖，等佢先自己試，見佢只留意顏色，就提示睇角位。","I let my sister try a puzzle and, noticing she only looked at colour, prompted her to look at corners."),
          [["由拼圖講耐心","Use puzzles to describe patience"],["由閱讀講觀察反應","Use reading to explain how you notice reactions"],["由遊戲講變換節奏","Use a game to show pacing"]]),
        branchPrompt("有冇一次同一個玩法，有人一下就做到，有人要多啲時間？","Describe a time different children needed different amounts of time for the same activity.",
          coaching("講你點調整其中一步，仍保持同一學習目標。","做配對時有個小朋友未搵到方法，我先提供兩對圖卡，等佢成功後才加第三對。","During matching, one child struggled to find a strategy. I offered two pairs first and added a third after they succeeded."),
          ["說出一個可以保留目標嘅調整。","Name an adjustment that preserves the learning goal."],[
            ["拆細活動步驟","Break the activity into smaller steps","做得到第一步後你點加難度？","How would you increase difficulty after the first step?","加一對相似卡，但保留相同嘅配對任務。","I'd add a similar pair while keeping the matching task."],
            ["改用實物示範","Demonstrate with physical objects","你會點樣退返後，等佢自己試？","How would you step back to let them try?","我只示範一個，再畀佢自己搵下一個。","I'd demonstrate one and let them find the next."],
            ["俾多啲時間同選擇","Allow more time and choices","你會用咩訊號判斷要俾提示？","What would indicate that a prompt might help?","重複嘗試同一步幾次又停低，可先問佢想唔想聽提示。","If they repeat the same attempt and stop, I'd ask whether they'd like a hint."]
          ]),
        branchPrompt("講故事時，小朋友對其中一頁好有興趣，時間得返一分鐘。你會點取捨？","The children are absorbed in one page of a story and you have one minute left. How would you decide what to do?",
          coaching("講清楚時間限制、學習目標同下一步。","我會請一個小朋友講睇到咩，再用一句連返故事重點，留低圖卡下次繼續。","I'd ask one child what they notice, link it to the key point in one sentence and save the picture for next time."),
          ["講一個可以喺一分鐘內完成嘅安排。","Describe one action you can complete in the minute."],[
            ["跟住小朋友興趣問一問","Ask one question based on their interest","你會問咩開放式問題？","What open question would you ask?","『你見到邊樣令你覺得佢想幫朋友？』","‘What do you see that makes you think they're trying to help a friend?’"],
            ["簡短連返原本故事目標","Link briefly to the original story goal","點樣連返『分享』呢個重點？","How could you link it to the idea of sharing?","請孩子指出圖中邊個有玩具，問點樣可以一齊玩。","I'd ask who has the toy and how they could play together."],
            ["留低發現下次再探究","Save their observation for next time","點確保下次會真係跟進？","How would you make sure you follow up next time?","用書籤夾住嗰頁，再寫低小朋友問過嘅問題。","I'd bookmark the page and note the question the children asked."]
          ])
      )
    ]
  }
);

extendedQuestionBanks.push(
  {
    code:"8C111-PSY",
    motives:[
      longPrompt("HKCC 心理學包括社會心理學同研究方法。講一例你親身留意到嘅行為，解釋點解想讀。",
        "HKCC Psychology includes social psychology and research methods. Describe a behaviour you observed yourself and explain why it made you want to study this subject.",
        "分開實際睇到嘅行為同你嘅推測，再講想查證乜。",
        "班會討論時，有同學喺大組入面冇講嘢，寫低意見就有好多。我想學社會心理學同研究方法，理解討論方式會點影響參與。",
        "In a class discussion some students said little aloud but had several written ideas. I want to study social psychology and research methods to examine how discussion formats affect participation."),
      longPrompt("有冇親身經歷令你發現，人對同一件事可以有唔同反應？用個細節講你想學咩。",
        "When did you personally see people react differently to the same situation? Use a detail to explain what you want to learn.",
        "用一個差異說明你嘅疑問，連到心理學嘅研究方式。",
        "小組準備簡報，有人收到當面建議會即時改，有人想先書面睇。我想了解情境點樣影響反應，同埋點用公平方法比較。",
        "In a presentation group, some people revised immediately after spoken feedback while others preferred reading it. I want to study how context affects behaviour and how to compare it fairly.")
    ],
    extra:longPrompt("有人話做運動會提升同學專注。你會設計一個咩簡單觀察了解呢個講法？",
      "Someone says exercise improves students' focus. What simple observation could help you investigate the suggestion?",
      "先定義可觀察嘅專注指標，再講一項影響比較嘅因素。",
      "我會用同類型短任務，記錄兩個時段完成幾多項，同時確認任務難度同睡眠時間可能不同。",
      "I'd use similar short tasks and record how many items students complete in two periods, while noting possible differences in task difficulty and sleep."),
    sets:[
      practiceSet(
        openingPrompt("講一個你平日對人嘅行為感到好奇嘅例子。","Give one everyday example of behaviour you are curious about.",
          coaching("先講你觀察到嘅事，再講疑問。","我留意到同學細組有意見，去到全班就少講。我想知道場合點樣影響發言。","Some students offered ideas in small groups but spoke less in front of the class. I'd like to know how the setting affects that difference."),
          [["觀察小組內外嘅參與","Notice participation in different groups"],["觀察做功課時點分心","Notice distractions during study"],["觀察口頭同書面回饋","Compare reactions to spoken and written feedback"]]),
        branchPrompt("講一次你本來對組員有個推測，後來發現有另一種解釋。","Describe a time another explanation changed an assumption you made about a teammate.",
          coaching("分開觀察、原本推測和支持另一種解釋嘅細節。","我以為組員唔投入，後來見佢寫低多個修改建議，只係喺會議上未講。我改為先收紙本意見。","I thought a teammate was disengaged until I saw several written suggestions they hadn't voiced in meetings. I started collecting written ideas first."),
          ["講清楚你親眼見到乜，同你原先點推測。","What did you see, and what had you assumed?"],[
            ["比較唔同場合嘅行動","Compare behaviour across settings","如果細組同大組題目唔同，仲可以比較到咩？","What can you compare if the two groups used different topics?","只可以描述行為有差異，要再用同一題先了解場合影響。","I can describe a difference, then repeat with the same topic to explore the effect of setting."],
            ["向對方查明當時需要","Ask the person what they needed","你會用一句咩中立問話？","What neutral question would you ask?","『頭先有冇邊啲意見你想用文字補充？』","‘Was there anything from the discussion you'd like to add in writing?’"],
            ["找另一個理由解釋行為","Consider another explanation","點樣區分唔熟題目同怕開口？","How would you distinguish unfamiliarity with the topic from discomfort speaking?","問對方可唔可以先寫低熟悉嘅部分，再觀察不同發表方式。","I'd invite a written answer on a familiar part and see how responses vary between formats."]
          ]),
        branchPrompt("你想了解小息運動同上堂專注有冇關係。你會點收集有用資料？","How would you collect useful information about exercise at recess and attention in class?",
          coaching("先定義專注點觀察，再交代其他可能影響結果嘅因素。","同樣長度嘅課堂任務記完成嘅題數，再比較有冇運動。要記得任務難度同時間都可能唔同。","I'd record items completed on tasks of equal length and compare students who did and didn't exercise. Task difficulty and time of day may also differ."),
          ["揀一項資料，講點樣令唔同情況可比較。","Choose one measure and explain how you would compare the sessions."],[
            ["先訂一個可觀察指標","Define an observable measure","只記完成題數會漏咗咩？","What would a count alone miss?","做得快未必答得準，可以同時記正確率。","Speed may not reflect accuracy, so I'd record accuracy too."],
            ["比較相同任務和時間段","Compare similar tasks and times","點控制任務難度差別？","How would you reduce differences in task difficulty?","用同類題目同同樣時間，或者交換兩套題嘅次序。","I'd use similar items and equal time, or vary which task comes first."],
            ["問參與者當日嘅狀況","Ask participants about that day's conditions","點問先唔引導佢話運動有幫助？","How would you avoid suggesting that exercise helped?","問『小息做過咩？』同『做呢個任務時遇到咩困難？』。","I'd ask what they did at recess and what difficulties they had with the task."]
          ])
      ),
      practiceSet(
        openingPrompt("如果用一個問題介紹你自己嘅好奇心，你會問乜？","What question would you use to introduce your own curiosity?",
          coaching("講一個可以透過觀察核對嘅問題。","我想知道點解同學一齊溫書有時更投入，有時反而分心，我會比較任務同小組大小。","I'm curious why group revision sometimes seems engaging and sometimes distracting. I'd examine the task and group size."),
          [["問小組學習有咩影響","Ask about group learning"],["問環境點改變表現","Ask how the setting changes behaviour"],["問人如何回應不同回饋","Ask about responses to different feedback"]]),
        branchPrompt("講一次你原先認為一種溫習方法最好，之後用自己嘅表現重新評估。","Tell us how your own results led you to reconsider a preferred revision method.",
          coaching("講你點比較兩個方法，以及有咩限制。","我原先以為重讀就最熟，用兩組詞彙比較之後，發現隔日小測時自己講返意思嘅方法記得多啲。","I thought rereading was best. I used two word lists and remembered more the next day when I practised recalling the meanings."),
          ["講一個方法令兩次比較公平啲。","Describe one way to make the comparison fairer."],[
            ["固定溫習時間","Keep revision time constant","如果兩組字難度唔同，點做？","What if the two lists have different difficulty?","換兩套相近難度嘅詞彙，或者再試一次交換方法。","I'd use lists of similar difficulty or swap the methods in a repeat."],
            ["隔一段時間再測","Test again after a delay","點解即刻測同隔日測會有分別？","Why might an immediate test differ from a next-day test?","即刻記得可能未代表可以保持記憶。","Immediate recall may not reflect retention."],
            ["同時記錯誤類型","Record the error patterns","錯字同唔記得意思有咩分別？","How does a spelling error differ from forgetting the meaning?","代表唔同技能，應分開計同提出練習。","They show different skills and should be tracked separately."]
          ]),
        branchPrompt("有同學話全班都喜歡大組討論，證據係問過兩位最常發言嘅同學。你會點建議？","A classmate claims everyone likes large-group discussion after asking two frequent speakers. What would you advise?",
          coaching("交代樣本偏向哪一類人，以及點改善收集方式。","再邀請唔同發言習慣嘅同學，容許匿名書面回應，再分開記喜歡和原因。","Include students with different participation habits, offer anonymous written responses and record both their preferences and reasons."),
          ["講一個可以減少樣本偏差嘅做法。","Describe one way to reduce the sampling bias."],[
            ["找較少發言嘅同學","Include less frequent speakers","點邀請先唔令佢哋覺得被針對？","How would you invite them without singling them out?","向全班發同一個匿名邀請，俾大家用同一方式答。","I'd invite the whole class anonymously with the same response options."],
            ["提供匿名書面回應","Offer anonymous written answers","點樣設計問題先不偏向某個答案？","How would you phrase a neutral question?","同時問兩種形式各有咩好同困難。","I'd ask what works and what is difficult in each format."],
            ["分開人數同理由","Separate counts from reasons","如果人數少但理由重要，點記？","What if only a few people give an important reason?","保留人數同理由，唔只報一個百分比。","I'd record both the count and the reason, not just a percentage."]
          ])
      )
    ]
  },
  {
    code:"JS5240",
    motives:[
      longPrompt("科大計算機科學及工程涉及軟件開發同運算理論。用一個親身例子講點解想了解其中一樣。",
        "HKUST Computer Science and Engineering covers software development and computation. Use a personal example to explain what you want to explore.",
        "將一個遇過嘅運算或系統問題，連到你想學習嘅能力。",
        "我用表格分配班會工作，資料一多就有重複。我想學資料結構，理解點樣令系統容易查找同檢查重複。",
        "I allocated class tasks in a spreadsheet and duplicates appeared as the list grew. I want to learn data structures and understand how systems make lookup and de-duplication easier."),
      longPrompt("用一次你測試或改良工具嘅經歷，解釋點解你想修讀科大計算機科學及工程。",
        "Use a time you tested or improved a tool to explain why you are interested in HKUST Computer Science and Engineering.",
        "講具體錯誤同驗證方法，再連點解想學。",
        "我寫表格公式計活動人數，輸入空白時出錯。我用三個小測試揾到原因，令我對程式點處理邊界情況有興趣。",
        "My event attendance formula failed on blank entries. Three small tests helped me find the cause. I want to understand how programs handle edge cases.")
    ],
    extra:longPrompt("兩人可能同一秒搶到最後一個活動名額。你會點定義系統應該做乜？",
      "Two people might request the last event place at the same time. What should the system do?",
      "寫清楚只有一個成功狀態、另一個會收到乜回覆，同點驗證。",
      "我會要求只接受一筆確認，另一位見到滿額，同兩部裝置幾乎同時提交測試名單結果。",
      "I'd require a single confirmed booking and show the other person that the event is full, then check the result by submitting almost simultaneously on two devices."),
    sets:[
      practiceSet(
        openingPrompt("講一件你用電腦工具改善日常工作嘅事。","Tell us about using a computing tool to improve an everyday task.",
          coaching("講原本有咩麻煩，再講你做咗邊一項改動。","我整咗排序欄，等班會名單按截止時間顯示，唔使逐行找最急項目。","I added a sort field so our class list showed tasks in deadline order without scanning every row."),
          [["由整理名單講改動","Use list organisation to show an improvement"],["由測試表單講改動","Use form testing to show an improvement"],["由學習新工具講方法","Explain how you learned a new tool"]]),
        branchPrompt("講一次一個工具輸出同你預期唔同。你點樣查原因？","Tell us how you investigated a tool that produced an unexpected result.",
          coaching("先縮細例子，再說明比較預期同已出現嘅結果。","我用三行出席資料對照手計同公式結果，發現空白被計成已出席。","I compared a manual count with a three-row example and discovered the formula counted blanks as present."),
          ["用一個具體輸入，講你點驗證原因。","Use one input to explain how you checked the cause."],[
            ["先縮成最小例子","Reduce it to a small example","例子縮到一行之後，仲要試咩？","What else would you test after reducing the example to one row?","試空白、多行同重複資料，確認唔只正常輸入啱。","I'd test blanks, multiple rows and duplicates as well as ordinary input."],
            ["逐步比對輸入同中間結果","Compare input and intermediate results","你會在哪一步放一項檢查？","Where would you place a check?","喺讀入資料後先核對欄位類型，再查計算結果。","I'd check field types immediately after reading the data, then check the calculation."],
            ["保留之前能運作嘅版本比較","Compare with a working version","改完再點驗證冇影響舊功能？","How would you check that the change did not break older behaviour?","重跑之前通過嘅小例子，再加今次失敗嗰個。","I'd rerun previously passing examples and add the new failing case."]
          ]),
        branchPrompt("兩個學會各有出席表，合併時出現重複同同名。點樣避免兩個同學被當成同一人？","When merging two attendance sheets, how would you avoid confusing two people with the same name?",
          coaching("揀一個合適識別方法，並交代點處理無法確認嘅情況。","先用已經喺活動度使用嘅報名代號配對，再將只有同名又冇代號嘅行分開覆核。","I'd match by the booking code already used for the event and set aside same-name rows without a code for review."),
          ["講一個配對準則，同配對唔到時點處理。","State one matching rule and what you would do if it fails."],[
            ["用活動代號配對","Match using event codes","如果其中一行冇代號，會做乜？","What if one row has no code?","保留嗰行並標記待覆核，先不合併。","I'd keep the row and flag it without merging."],
            ["找出可疑重複，再人手覆核","Flag possible duplicates for review","點減少覆核工作量又唔亂合併？","How would you reduce review work without unsafe merges?","只自動合併唯一一致代號，其餘只提示。","I'd merge only confirmed unique matching codes automatically and flag the rest."],
            ["用小測試列出同名同重複","Test examples of same names and duplicates","你會揀邊兩個測試作驗收？","Which two cases would you test?","同名唔同代號要保留兩人；同代號兩個紀錄要只計一次。","Different codes with the same name should stay separate; the same code twice should count once."]
          ])
      ),
      practiceSet(
        openingPrompt("講一個因你提早測試而發現問題嘅情況。","Describe a problem you found by testing early.",
          coaching("交代測試點設計，同課堂工具以外嘅使用情況。","我發佈表單前用手機試，發現長題目會遮住下一步提示。","I tested a form on my phone before release and saw that a long question obscured the next-step hint."),
          [["由不同裝置嘅測試切入","Describe testing across devices"],["由常見及少見輸入切入","Describe testing ordinary and edge inputs"],["由請新手試用切入","Describe testing with a first-time user"]]),
        branchPrompt("小組只夠時間改一個功能。講一次你用測試結果決定先改邊樣。","Describe a time your group used test findings to decide which single feature to improve first.",
          coaching("用影響同測試證據解釋優先次序。","試填時三位同學提交失敗，顏色問題只有一位提到。我哋先改提交，再做相同測試。","Three testers couldn't submit, while only one commented on colour. We fixed submission first and repeated the same test."),
          ["指出一個測試結果，同點樣影響優先次序。","Name one test result and explain how it affected your priority."],[
            ["以成功完成核心任務為先","Prioritise completing the core task","如果核心功能成功率一半，你會點分組重試？","If half fail at the main task, how would you break down the retest?","按裝置同失敗步驟分開，再比較邊類最常出錯。","I'd split by device and failing step to find the most frequent pattern."],
            ["以影響人數同嚴重程度取捨","Consider affected users and severity","少數人完全無法使用，同大多人有小問題點比？","How would you compare a blocker for a few people with a minor issue for many?","先考慮完全無法完成嘅障礙，再排小問題。","I'd prioritise the blocker that prevents completion, then rank the smaller issues."],
            ["以改動後容易重試作準則","Consider whether the fix is testable","點樣避免只因容易改就忽略最重要問題？","How would you avoid prioritising only easy fixes?","先列影響同風險，易唔易改只係同等重要時先比較。","I'd rank impact and risk first, using effort only to break a tie."]
          ]),
        branchPrompt("學校活動報名頁只顯示『錯誤』，學生唔知點修正。你會改善邊個部分？","A school registration form only says ‘Error’ and students cannot recover. What would you improve?",
          coaching("提出更具體嘅訊息，並交代修正後要點測試。","我會指出邊個欄位要改、用咩格式，先保留其他已填內容。測試者應可以按訊息修正再提交。","I'd identify the field and accepted format while preserving other entries. A tester should be able to correct it and submit."),
          ["講一個可用嘅錯誤提示同修正後驗收方法。","Give a usable error message and say how you would test recovery."],[
            ["指出欄位同修正方式","Identify the field and the fix","日期格式錯時會點寫？","What would you say for an invalid date format?","『請用日／月／年輸入日期，例如 15/06/2027。』","‘Enter the date as day/month/year, for example 15/06/2027.’"],
            ["保留已輸入內容","Preserve information already entered","點確定修正一格唔使重填其餘項目？","How would you test that fixing one field preserves the others?","輸入三個測試值，弄錯一格，修正後核對其他兩格仍然存在。","I'd enter three dummy values, break one field and check that the other two survive correction."],
            ["測試鍵盤同行動裝置","Test keyboard and mobile recovery","鍵盤用戶要點知道錯誤喺邊？","How would a keyboard user find the error?","提交後把焦點帶到錯誤摘要，提供可以跳到欄位嘅連結。","I'd focus the error summary and offer links to the affected fields."]
          ])
      )
    ]
  }
);

const courseClassification = [
  {subject:"醫療與健康", level:"學士"},
  {subject:"商業與金融", level:"副學士"},
  {subject:"科技與工程", level:"高級文憑"}
];

const generalDegree = [
  ["中國語文、英國語文","各第 3 級或以上"],
  ["數學必修部分","第 2 級或以上"],
  ["公民與社會發展科","達標"],
  ["選修科目","兩科各第 3 級或以上"]
];
const fiveSubjects = [
  ["中國語文、英國語文","各第 2 級或以上"],
  ["其餘科目","三科各第 2 級或以上"]
];
const jupas = "大學聯招（JUPAS）";


const extendedCourses = [
  {
    subject:"設計與創意", level:"學士", focus:"作品集與設計決策", color:"#a07858",
    admission:{
      tab:"設計學", institution:"香港理工大學", title:"設計學（榮譽）文學士組合課程", code:"JS3569", route:jupas,
      requirements:generalDegree,
      notes:["可用一科選修科及數學延伸部分（M1 或 M2）各達第 3 級，符合兩科選修要求。", "作品集安排及面試甄選見理大 2027/28 聯招資訊表。"],
      sources:[
        ["理大課程、作品集及面試安排","https://www.polyu.edu.hk/study/ug/jupas/2027/js3569"],
        ["聯招科目等級要求","https://www.jupas.edu.hk/tc/programme/polyu/JS3569/"],
        ["理大 2027/28 聯招資訊表及作品集指引","https://www.sd.polyu.edu.hk/admission/JUPASInformationSheet_2027-28.pdf"]
      ]
    },
    duration:"四年全日制",
    subjects:["信息設計、交互設計及產品設計等方向","以作品呈現創意、實驗同發展過程"],
    subjectsEn:["Areas including information, interaction and product design","Creative work, experimentation and the development process"],
    interview:"2027/28 聯招指引要求準備作品集。獲選人可獲邀參加約 15 分鐘個人面試，形式可為面對面或網上。",
    publicExamples:[{
      context:"理大官方作品集指引 · 第 5 頁 · 200 字個人陳述題目（書面）",
      items:[
        {lang:"en",text:"What are your interest / passionate about / why study in SD?"},
        {lang:"zh-HK",text:"譯意｜你對甚麼有興趣、有熱誠？為甚麼想入讀設計學院？"}
      ],
      label:"官方聯招資訊表及作品集指引，第 5 頁",
      url:"https://www.sd.polyu.edu.hk/admission/JUPASInformationSheet_2027-28.pdf#page=5"
    }]
  },
  {
    subject:"人文與社會科學", level:"學士", focus:"文本解讀與人文觀察", color:"#a58153",
    admission:{
      tab:"文學", institution:"香港大學", title:"文學士", code:"JS6054", route:jupas,
      requirements:generalDegree,
      notes:["兩科選修的認可組合按聯招課程頁所列；其中至少一科須為應用學習及其他語言以外的科目。HKU 亦列出以 M1／M2 達第 3 級作其中一科的組合。"],
      sources:[
        ["聯招課程及入學要求","https://www.jupas.edu.hk/tc/programme/hku/JS6054/"],
        ["港大聯招面試資訊","https://admissions.hku.hk/apply/jupas/interview"]
      ]
    },
    duration:"四年全日制",
    subjects:["首年探索不同人文範疇，修讀最少三科文學院入門科目","可選歷史、香港研究、翻譯、語言學等主修"],
    subjectsEn:["Explore different humanities fields and take at least three introductory Arts courses in Year 1","Majors include History, Hong Kong Studies, Translation and Linguistics"],
    interview:"聯招課程頁列明院校會選擇性安排面試。日期及形式可參閱港大聯招面試資訊同個人通知。"
  },
  {
    subject:"商業與金融", level:"學士", focus:"風險比較與數據推理", color:"#9a8453",
    admission:{
      tab:"保險、金融與精算", institution:"香港中文大學", title:"保險、金融與精算學", code:"JS4238", route:jupas,
      requirements:[
        ["中國語文、英國語文","各第 3 級或以上"],
        ["數學必修部分","第 5 級或以上；第 3 或 4 級須另符合數學延伸要求"],
        ["公民與社會發展科","達標"],
        ["選修科目","兩科各第 3 級或以上，組合見課程頁"]
      ],
      notes:["數學必修如只達第 3 或 4 級，數學延伸部分 M1 或 M2 須達第 5 級。聯招課程頁另外列明 M1／M2 可用作其中一科選修。"],
      sources:[
        ["聯招課程及入學要求","https://www.jupas.edu.hk/tc/programme/cuhk/JS4238/"],
        ["中大本科入學","https://admission.cuhk.edu.hk/"]
      ]
    },
    duration:"四年全日制",
    subjects:["人壽及非人壽保險嘅風險分析","精算及統計技巧、保險營運及金融市場"],
    subjectsEn:["Risk in life and non-life insurance","Actuarial and statistical techniques, insurance operations and financial markets"],
    interview:"聯招課程頁列明選擇性面試。符合最低要求後，須按中大通知參與甄選。"
  },
  {
    subject:"教育", level:"高級文憑", focus:"幼兒觀察與活動設計", color:"#8e9659",
    admission:{
      tab:"幼兒教育", institution:"香港教育大學", title:"幼兒教育高級文憑", code:"JS8507", route:jupas,
      requirements:fiveSubjects,
      notes:["聯招課程頁列明應用學習科目的級別、限額及 M1／M2 的計法；個別等同資格按院校規則。"],
      sources:[
        ["教大課程、實地經驗及修讀安排","https://www.apply.eduhk.hk/ug/programmes/hdece"],
        ["聯招課程及入學要求","https://www.jupas.edu.hk/tc/programme/eduhk/JS8507/"],
        ["教大聯招面試安排","https://www.apply.eduhk.hk/ug/jupas_interview"]
      ]
    },
    duration:"兩年全日制",
    subjects:["幼兒教育專修及教育學習","實地經驗、觀察及反思"],
    subjectsEn:["Early childhood education and education studies","Field experience, observation and reflection"],
    interview:"教大公開列明小組面試包括自我介紹同小組活動兩部分，約一小時，使用英語及／或廣東話。",
    publicExamples:[{
      context:"教大官方面試安排 · JS8507 公開環節",
      items:[{lang:"en",text:"Part A - Self-introduction. Part B - Group activity."}],
      label:"教大聯招面試安排，JS8507",
      url:"https://www.apply.eduhk.hk/ug/jupas_interview#inv-builder-tab-1797990953--2"
    }]
  },
  {
    subject:"人文與社會科學", level:"副學士", focus:"行為觀察與研究方法", color:"#8f7ca7",
    admission:{
      tab:"心理學", institution:"理大香港專上學院（HKCC）", title:"應用社會科學副學士（心理學）", code:"8C111-PSY", route:"院校網上入學申請系統（OAA）",
      requirements:fiveSubjects,
      notes:["如把公民與社會發展科計入五科，該科須達標，其餘四科（包括中、英文）各須達第 2 級。", "應用社會科學副學士組合課程要求基本中文閱讀能力及廣東話溝通，或須接受中文測試。"],
      history:{year:"2026/27",score:"14.15",method:"錄取生平均分，按包括中、英文在內的五科總分計算。"},
      sources:[
        ["HKCC 課程資料","https://www.hkcc-polyu.edu.hk/tc/programmes/associate-degree/programmeDetails.php?sid=19"],
        ["HKCC 入學要求","https://www.hkcc-polyu.edu.hk/tc/admission/key-information-for-application/entry-requirements/index.html"],
        ["HKCC 收生分數","https://www.hkcc-polyu.edu.hk/tc/admission/key-information-for-application/admission-score-for-2026-27-cohort/index.html"]
      ]
    },
    duration:"兩年全日制",
    subjects:["社會心理學、性格心理學及生物心理學","心理學統計及研究方法"],
    subjectsEn:["Social, personality and biological psychology","Statistics and research methods in psychology"],
    interview:"課程資料同中文能力要求可喺 HKCC 核對。個別甄選安排按院校通知。"
  },
  {
    subject:"科技與工程", level:"學士", focus:"問題拆解同系統驗證", color:"#739399",
    admission:{
      tab:"計算機科學及工程", institution:"香港科技大學", title:"計算機科學及工程學系", code:"JS5240", route:jupas,
      requirements:[
        ["中國語文、英國語文、數學必修部分","各第 3 級或以上"],
        ["公民與社會發展科","達標"],
        ["指定選修","生物、化學、物理或資訊及通訊科技其中一科第 3 級或以上"],
        ["另一科","一科甲類選修或數學延伸 M1／M2，第 3 級或以上"]
      ],
      notes:["課程頁指出上述選修以甲類科目計。其他認可資格及收生計分方式見科大聯招資料。"],
      sources:[
        ["聯招課程及入學要求","https://www.jupas.edu.hk/tc/programme/hkust/JS5240/"],
        ["科大計算機科學及工程本科課程","https://cse.hkust.edu.hk/ug/"],
        ["科大聯招安排","https://join.hkust.edu.hk/admissions/jupas"]
      ]
    },
    duration:"四年全日制",
    subjects:["軟件開發、資料及運算理論等範疇","首年末可按課程安排選擇計算機科學或人工智能方向"],
    subjectsEn:["Software development, data and computation","Computer Science or Artificial Intelligence major selection towards the end of Year 1"],
    interview:"聯招課程頁列明選擇性面試。實際甄選時間及安排可參閱科大聯招資訊同申請通知。"
  }
];

const interviewSlots = [
  {block:"A",room:"305",checkIn:"09:45",start:"10:00"},
  {block:"B",room:"204",checkIn:"10:15",start:"10:30"},
  {block:"C",room:"302",checkIn:"14:15",start:"14:30"},
];

function mockProgramme(item,index) {
  return {
    title:item.admission.title, color:item.color, focus:item.focus,
    slot:interviewSlots[index % interviewSlots.length], schoolDocument:"latest school report",
    info:item.subjects.join("。") + "。"
  };
}

function compilePracticeSet(set,models,authored=false) {
  const bank = {};
  const approaches = {};
  const examples = {};
  for (const [key,topic] of Object.entries(set)) {
    const model = topic.answer;
    const suggestion = (i,direction) => authored
      ? '試用自己的例子示範「'+direction+'」，再講清楚原因。'
      : directionAdvice(key,i);
    if (topic.branches) {
      const [openZh,openEn] = topic.openFollow;
      bank[key] = bankQuestion(topic.zh,topic.en,topic.branches.map(([directionZh,directionEn,zh,en,replyZh,replyEn],i) =>
        answerOption(...models[key][i],directionZh,suggestion(i,directionZh),
          followOption(zh,en,replyZh,replyEn,directionZh,"試補充一項原因或可以核對嘅例子。"))
      ),openZh,openEn);
      approaches[key] = topic.branches.map(([zh,en]) => [zh,en]);
    } else {
      bank[key] = bankQuestion(topic.zh,topic.en,topic.approaches.map(([zh],i) =>
        answerOption(...models[key][i],zh,suggestion(i,zh))));
      approaches[key] = topic.approaches;
    }
    examples[key] = model;
  }
  return {bank,approaches,examples};
}

for (const entry of extendedCourses) {
  const exercises = extendedQuestionBanks.find(bank => bank.code === entry.admission.code);
  const sets = exercises.sets.map((set,i) => compilePracticeSet(set,authoredDirections[entry.admission.code][i],true));
  admissionExamples.push({...entry.admission});
  courseLibrary.push({...entry,motives:exercises.motives,extra:exercises.extra});
  courseClassification.push({subject:entry.subject,level:entry.level});
  questionBank.push(sets.map(set => set.bank));
  choiceApproaches.push(sets.map(set => set.approaches));
  reportCoaching.push(sets.map(set => set.examples));
}

const subjectColors = {
  "科技與工程":"#466f80",
  "商業與金融":"#9a6e36",
  "設計與創意":"#9c625b",
  "醫療與健康":"#537d6c",
  "教育與照顧":"#736186",
  "人文與社會科學":"#76614b",
  "綜合及跨學科":"#59697b"
};

const bulkAcademicCourses = [];
const curatedByCode = new Map(admissionExamples.map((course,index) => [course.code,index]));
for (const record of officialProgrammeRecords) {
  const oldIndex = curatedByCode.get(record.code);
  const fundingInfo = catalogueFunding(record);
  const officialLabel = record.registry === "ipass" ? "iPASS 官方課程記錄"
    : record.registry ? "教育局官方資助清單" : "官方課程及招生資料";
  const links = [
    [record.sourceLabel || officialLabel,record.source],
    ...(record.extraLinks || []),
    ...(fundingInfo.source && fundingInfo.source[1] !== record.source ? [fundingInfo.source] : []),
    ...(record.admissionSource ? [[record.registry === "ipass" ? "教育局 iPASS 完整名錄" : "院校入學及甄選資料",record.admissionSource]] : []),
    ...(record.otherRoutes || []).map(([code,url]) => [code ? `另一報讀途徑 · ${code}` : "另一官方報讀途徑",url]),
    ...(record.ipassSources || []).map(url => ["iPASS 2026/27 官方記錄",url]),
    ...(record.history ? [["HKCC 官方歷屆收生成績","https://www.hkcc-polyu.edu.hk/tc/admission/key-information-for-application/admission-score-for-2026-27-cohort/index.html"]] : [])
  ];
  if (oldIndex !== undefined) {
    admissionExamples[oldIndex].year = record.year;
    admissionExamples[oldIndex].interview = record.interview;
    admissionExamples[oldIndex].fundingInfo = fundingInfo;
    admissionExamples[oldIndex].englishTitle = record.englishTitle;
    if (record.modules?.length) courseLibrary[oldIndex].modules = record.modules;
    for (const link of links.slice(1)) {
      if (!admissionExamples[oldIndex].sources.some(([,url]) => url === link[1])) admissionExamples[oldIndex].sources.push(link);
    }
    continue;
  }

  const field = studyField(record);
  const review = admissionReview(record);
  if (review) links.unshift(...review.sources);
  const admission = {
    ...(review ? {review} : {}),
    ...record,fundingInfo,code:record.code || "",tab:field.label,requirements:review?.requirements ?? record.requirements ?? [],
    notes:[
      ...(record.campus ? [`開辦院校／上課地點 · ${record.campus}`] : []),
      ...(record.officialNote ? [record.officialNote] : []),
      "錄取條件、指定選修及計分方式詳見官方資料。"
    ],
    sources:links.filter(([,url],i,list) => list.findIndex(link=>link[1]===url) === i)
  };
  const info = {
    duration:record.duration || "",
    interview:review?.interview || record.interview || "甄選及面試細節請以官方課程資料同院校通知為準。",
    subjects:field.contexts.map(context => context.area[0]),
    subjectsEn:field.contexts.map(context => context.area[1]),
    modules:record.modules,
    focusLabel:"模擬練習重點",
    publicExamples:record.publicExamples
  };
  const entry = {admission,field,...info,color:subjectColors[field.group],focus:field.label};
  bulkAcademicCourses.push(entry);
  admissionExamples.push(admission);
  courseLibrary.push(info);
  courseClassification.push({subject:field.group,level:record.level});
}

function mockBulkProgramme(entry,index) {
  const item = mockProgramme(entry,index);
  item.info = `呢局會練習${entry.subjects.join("同")}。`;
  return item;
}

function practiceStrategies(context,topic) {
  const [area,areaEn] = context.area;
  const [step,stepEn] = context.step;
  const [situation,situationEn] = context.case;
  const capitalise = value => value.charAt(0).toUpperCase()+value.slice(1);
  return [
    [
      "先搵具體線索",
      "Check specific evidence first",
      `就住「${situation}」，你會記低邊一項資訊？點解？`,
      `${situationEn}. What specific evidence would you collect first, and why?`,
      `我會先${step.replace(/^先/u,"")}，記低我觀察到嘅一項具體結果。`,
      `I would ${stepEn} and record one specific result.`
    ],
    [
      capitalise(step),capitalise(stepEn),
      `你提議「${step}」。如果只有十分鐘，你點睇到做法有冇幫助？`,
      `You suggest this first step: ${stepEn}. With ten minutes, how would you check whether it helped?`,
      `我會先定一項可以喺十分鐘內觀察嘅指標，同最初情況做比較。`,
      "I would agree on one result we can observe within ten minutes and compare it with the starting point."
    ],
    [
      "比較兩個選擇嘅限制",
      "Compare what could limit two options",
      `用「${area}」處理呢個情況，如果有人揀另一個做法，你會點比較？`,
      `In ${topic} this involves ${areaEn}. How would you compare an alternative proposed by somebody else?`,
      "我會請對方講清楚第一步，用相同條件試兩個方案，再比較一項結果。",
      "I would ask for the first step in the alternative, try both with the same conditions and compare one result."
    ]
  ];
}

function makeExperience(context,other,course) {
  const [area,areaEn]=context.area;
  const [example,exampleEn]=context.example;
  const [otherExample,otherExampleEn]=other.example;
  return branchPrompt(
    `申請「${course.title}」時，分享一次你需要${area}嘅親身經歷。你揀咗咩做法？`,
    `For ${course.englishTitle}, describe a time you practised ${areaEn}. What approach did you take?`,
    coaching("交代自己做嘅一步、點解咁做，同你後來見到嘅結果。",example,exampleEn),
    ["如果再做一次，你會留低邊一項紀錄，俾自己或者同伴作比較？","If you did it again, what one thing would you record so you or a teammate could compare it?"],
    [
      ["交代自己做過嘅決定","Describe a decision you made",
        `你第一次發現要${area}嗰陣，見到邊個具體細節？`,`What specific detail first made you think about ${areaEn}?`,example,exampleEn],
      ["講收到意見後嘅改動","Describe a change you made after feedback",
        "對方俾咗咩意見？你自己改咗邊一步，再點確認有冇幫助？","What feedback did you get, and what did you personally change to see if it helped?",otherExample,otherExampleEn],
      ["用前後結果說明","Compare the outcomes before and after",
        "邊一項前後差異可以由其他人核對？","Which before-and-after difference could someone else verify?",
        "我會出示兩次用同一方法記錄嘅結果，再交代其中一項限制。","I would show the results of two comparable attempts and explain one limitation."]
    ]
  );
}

function makeScenario(context,course,field) {
  const [situation,situationEn]=context.case;
  const [step,stepEn]=context.step;
  return branchPrompt(
    `用「${course.title}」相關嘅角度諗。 ${situation}。你會先點做？`,
    `Consider how this relates to ${course.englishTitle}. ${situationEn}. What would you do first?`,
    coaching("講清優先做法，再講一項可以核對嘅結果。",
      `我會先${step.replace(/^先/u,"")}。做完之後，我會揀一項觀察，同原本情況比較。`,
      `I would first ${stepEn}. Afterwards I would choose one observation to compare with the starting point.`),
    [`如果「${step}」做唔到，你仲可以點樣收集一項有用資料？`,
      `If you cannot ${stepEn}, how else would you get one useful piece of information?`],
    practiceStrategies(context,field.label === "跨學科探究" ? "this situation" : context.area[1])
  );
}

function ensureCourseQuestions(index) {
  if (questionBank[index]) return;
  const course = admissionExamples[index];
  const info = courseLibrary[index];
  if (!course || !info) return;
  const field = bulkAcademicCourses[index - curatedByCode.size].field;
  const courses = field.contexts;
  info.motives = courses.map((context,set) => {
    const [area,areaEn]=context.area;
    const fallbackZh = set === 0
      ? `點解想報讀「${course.title}」？講一件親身經歷同一個具體細節，再解釋點解令你想學一項同「${area}」有關嘅能力。`
      : `申請「${course.title}」時，試用另一件親身經歷，講你自己做過或者留意到嘅一個細節。嗰個細節點樣連到「${area}」？`;
    const fallbackEn = set === 0
      ? `Why do you want to study ${course.englishTitle}? Share a real experience and one specific detail that connects it to a skill in ${areaEn}.`
      : `For ${course.englishTitle}, use a different real experience. What did you personally do or notice, and how does that detail connect to ${areaEn}?`;
    const module = info.modules?.[set];
    const zh = module
      ? `「${course.title}」有「${module[0]}」單元。講${set ? "另一件" : "一件"}親身經歷入面嘅具體細節，解釋佢點樣連到呢個單元，或者另一項你想學嘅內容。`
      : fallbackZh;
    const en = module
      ? `${course.englishTitle} includes ${module[1]}. Share a specific detail from ${set ? "another" : "a"} real experience and explain how it relates to this module or another area you want to explore.`
      : fallbackEn;
    return longPrompt(zh,en,"補一個親身經歷細節，再講想喺課程學嘅能力。",
      `${context.example[0]} 呢件事令我想喺「${course.title}」進一步學${area}。`,
      `${context.example[1]} This is why I would like to develop my skills in ${areaEn} through ${course.englishTitle}.`);
  });

  const compiled = courses.map((context,set) => {
    const [area,areaEn]=context.area;
    const [example,exampleEn]=context.example;
    const intro = openingPrompt(
      set === 0 ? `用一件自己做過嘅事介紹你自己，講到點樣同「${course.title}」有關。`
        : `申請「${course.title}」時，如果用一件事介紹自己，你會揀過去一年邊個學習轉捩點？`,
      set === 0 ? `Introduce yourself to the ${course.englishTitle} panel with one thing you have done.`
        : `Which learning milestone from the past year would you use to introduce yourself for ${course.englishTitle}?`,
      coaching("用一個真實細節介紹自己，再講清楚你對學科嘅興趣。",example,exampleEn),
      [
        [`由一次${area}嘅嘗試講起`,`Start with an attempt at ${areaEn}`],
        ["講一次改主意嘅學習經歷","Describe a time you changed your mind"],
        ["講一件小組習作入面自己做過嘅事","Share your own contribution to a group project"]
      ]
    );
    return compilePracticeSet(practiceSet(intro,makeExperience(context,courses[1-set],course),makeScenario(context,course,field)),practiceModels(context));
  });
  const [a,b]=courses;
  info.extra = longPrompt(
    `「${course.title}」課程專題。假設${b.case[0]}。如果畀你試一個新做法，你會點設計同記錄結果？`,
    `${course.englishTitle} course practice. ${b.case[1]}. How would you design one small trial and record its outcome?`,
    "講試行範圍、會觀察邊個變化，同幾時再檢視。",
    `我會先喺一個小組試${a.area[0]}嘅方法，然後${b.step[0]}。試行前後都記同一項資料，先決定應唔應該擴大試行。`,
    `I would pilot ${a.area[1]} with one group, then ${b.step[1]}. I would record the same evidence before and after deciding whether to expand the trial.`
  );
  questionBank[index] = compiled.map(set => set.bank);
  choiceApproaches[index] = compiled.map(set => set.approaches);
  reportCoaching[index] = compiled.map(set => set.examples);
}


const programs = [
  {
    title: admissionExamples[0].title, color: "#77946e",
    focus: "聆聽與照顧他人", slot:interviewSlots[0], schoolDocument:"Student Learning Profile",
    info: "課程涵蓋健康評估、溝通及護理專業。在模擬病房分組練習向病人解釋護理步驟，並在督導下參與實務學習。"
  },
  {
    title: admissionExamples[1].title, color: "#be9e54",
    focus: "團隊協作與取捨", slot:interviewSlots[1], schoolDocument:"latest school report",
    info: "課程涵蓋市場推廣、會計及管理基礎。學生會為校園活動擬定預算、分工和宣傳方案，再以小組提案展示成果。"
  },
  {
    title: admissionExamples[2].title, color: "#739399",
    focus: "實務解難與使用者需要", slot:interviewSlots[2], schoolDocument:"latest school report",
    info: "課程涵蓋網頁設計、程式設計及使用者測試。學生會組隊為校園活動製作報名網頁，收集意見後改良流程。"
  },
  ...extendedCourses.map(mockProgramme),
  ...bulkAcademicCourses.map(mockBulkProgramme)
];


const closingQuestion = bankQuestion(
  "多謝你。臨完之前，你有冇問題想問我哋？",
  "Thank you. Before we finish, is there anything you would like to ask us?",
  [
    answerOption("想請問第一年嘅小組實務活動通常點樣進行？","How do practical group activities usually work in the first year?","你提出了具體的課程問題。","也可問完成活動時會得到甚麼指導。"),
    answerOption("如果對某啲科目未有基礎，開學前可以點樣準備？","How can I prepare before term if I am new to some subjects?","你留意到課前準備的需要。","可指出你特別想為哪個範疇作準備。"),
    answerOption("暫時冇其他問題，多謝兩位面試官。","I don't have any other questions at the moment. Thank you both for your time.","你用清楚而得體的方式結束面試。","下次可預備一個自己仍然想了解的課程問題。")
  ]
);

applyIntakeChanges(admissionExamples);
const catalogueRows = admissionExamples.map((course,index) => {
  const schedule = interviewReview(course,courseLibrary[index].interview);
  course.schedule = schedule;
  course.interview = courseLibrary[index].interview = schedule.note;
  for (const source of schedule.sources) {
    if (!course.sources.some(([,url]) => url===source[1])) course.sources.push(source);
  }
  const {subject:broadSubject,level} = courseClassification[index];
  const {area,subject} = catalogueSubject(course,broadSubject);
  const extraCodes = (course.otherRoutes || []).map(([code]) => code);
  const searchText = catalogueSearch([
    course.title,course.englishTitle,course.code,course.institution,broadSubject,
    course.tab,area,subject,level,course.route,course.fundingInfo.label,course.fundingInfo.keywords,course.year,...(course.aliases || []),...extraCodes,
  ].join(" "));
  return {...course,level,area,subject,index,searchText,interviewLabel:schedule.label};
});

function catalogueSearch(value) {
  return value.normalize("NFKC").toLocaleLowerCase().replace(/\s+/g," ").trim();
}

function openQuestion(item) {
  return {...item,meaning:item.zh,choices:[]};
}

const appliedApproaches = {
  intro: [
    ["由一次實作講起","Start with a practical task"],
    ["交代自己留意到的一個細節","Describe one detail you noticed"],
    ["連到想學的能力","Connect the experience to a skill you want to learn"],
  ],
  experience: [
    ["說明自己採取的行動","Explain your own action"],
    ["用記錄說明選擇","Use evidence to explain a decision"],
    ["用前後結果作比較","Compare the outcomes before and after"],
  ],
  scenario: [
    ["核對一項原始記錄","Verify one original record"],
    ["安排一項小規模測試","Set up a small test"],
    ["交代已知資料和未核實的地方","Separate confirmed and unverified information"],
  ],
  closing: [
    ["問入門習作的具體安排","Ask how early practical work is arranged"],
    ["問開學前的準備","Ask how to prepare before term"],
    ["問老師會如何給意見","Ask how tutors give feedback"],
  ],
};

function interviewVariants(index, mode, round=0) {
  ensureCourseQuestions(index);
  const course = admissionExamples[index];
  const info = courseLibrary[index];
  const classification = catalogueRows[index];
  const mandarin = mode === "cmn";
  const existing = [0,1].map(set => {
    const motive = info.motives[set];
    const questions = mandarin ? putonghuaQuestions(course,info,set) : {
      ...questionBank[index][set],
      ...additionalQuestions(course,info,set),
      motive,
      "motive-follow": {...promptPair(
        "喺嗰次經歷入面，你自己做過或者留意到邊一步？點解嗰個細節令你想讀呢個課程？",
        "What did you personally do or notice in that experience, and why did that detail lead you to this programme?"
      ),answer:motive.answer},
      "course-case": info.extra,
      closing: closingQuestion,
    };
    for (const [key,item] of Object.entries(questions)) {
      if (!item.choices) questions[key] = openQuestion(item);
    }
    return {id:"base-" + set,questions,examples:reportCoaching[index][set],
      approaches:{...choiceApproaches[index][set],closing:closingApproaches}};
  });
  const applied = appliedContexts(course,classification.subject).map(({situation,project},set) => {
    const topics = info.modules?.length ? info.modules :
      index < curatedByCode.size ? info.subjects.map((subject,i) => [subject,info.subjectsEn[i]]) : [situation.area];
    const topic = topics[set % topics.length];
    const models = appliedModels(situation,topic,set);
    const prompts = appliedQuestions(situation,project,topic,set,models);
    const questions = Object.fromEntries(Object.entries(prompts).map(([key,item]) => [key,openQuestion(item)]));
    if (!mandarin) {
      for (const [key,directions] of Object.entries(appliedApproaches)) {
        const item = prompts[key];
        const follow = prompts[followOf(key)];
        const options = directions.map(([zh,en],i) => answerOption(
          ...models[key][i],zh,directionAdvice(key,i),
          follow && followOption(
            `你打算「${zh}」。${follow.zh}`,`You chose this approach: ${en.toLowerCase()}. ${follow.en}`,
            follow.answer.zh,follow.answer.en,zh,follow.answer.next
          )
        ));
        if (key === "closing") options.forEach((option,i) => { option.closingReply = closingReplies[i]; });
        questions[key] = {...bankQuestion(item.zh,item.en,options,follow?.zh,follow?.en),answer:item.answer,followAnswer:follow?.answer};
        if (follow) delete questions[followOf(key)];
      }
    }
    return {id:"applied-" + set,questions,examples:{},approaches:appliedApproaches};
  });
  return [...existing,...applied].map((variant,set) => ({
    ...variant,questions:{...variant.questions,...materialQuestions(classification,set,round),
      ...activityQuestions(classification,classification.area,set,round)}
  }));
}


function followOf(key) { return key + "-follow"; }


export { answerOption, admissionExamples, courseLibrary, interviewSlots, programs, catalogueRows, catalogueSearch, interviewVariants, followOf };
