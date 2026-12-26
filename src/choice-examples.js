// Fictional student responses. Each row follows the order of the directions
// on the question. The advice names the part the learner can try themselves.
const advice = {
  intro:["由你親手做過的一步講起，指出它反映你的哪項特點。","指出你留意到的細節，再解釋你如何回應。","交代你親自完成的部分，再連到你希望培養的能力。"],
  experience:["講清楚自己做的決定和原因。","交代你根據哪項記錄或意見作出改動。","用同一準則比較改動前後的結果。"],
  scenario:["指出要先核對的具體線索，解釋原因。","說明具體操作，再指出可觀察的結果。","分開已核實的資料和未確定的限制，再說如何取捨。"],
  closing:["問清首個實務活動的步驟或安排。","問一個開學前就能開始的準備方法。","問清何時收到意見，以及如何用來改善下一次練習。"]
};

export function directionAdvice(key,index) {
  return advice[key]?.[index];
}

export function practiceModels({area,example,step}) {
  const [topic,en] = area;
  const [action,doIt] = step;
  const first = action.replace(/^先/u,'');
  return {
    intro:[
      [example[0] + ' 我最喜歡的就是這種可以親自核實結果的學習方式。',example[1] + ' I enjoy learning by checking the results myself.'],
      ['以前我覺得有答案就夠。一次同學問我有甚麼根據，我卻答不上來。從那天起，我學習「'+topic+'」時都會保留原始資料。',
        'I used to stop as soon as I had an answer. When a classmate asked for evidence, I had none. Now I keep my original notes when practising '+en+'.'],
      ['上次小組習作我負責把每人的觀察整理成一頁表格，讓組員找到兩個記錄不一致的地方。我想把這份細心用在「'+topic+'」上。',
        'I put our group observations on one page so we could spot two conflicting entries. I want to bring that attention to detail to '+en+'.']
    ],
    experience:[
      example,
      ['練習「'+topic+'」時，同學指出他無法重做我的步驟。我按他的意見加上次序和例子，再請他獨立試一次，這次他能跟到最後。',
        'While practising '+en+', a classmate said he could not repeat my steps. I numbered them and added an example. On his next try he finished unaided.'],
      ['練習「'+topic+'」時，我把步驟寫成清單。用同一份習作核對，第一次漏了三項，第二次只漏了一項。',
        'While practising '+en+', I made a checklist. On the same exercise I missed three items before using it and only one afterwards.']
    ],
    scenario:[
      ['我會先找出原始記錄中最早出現差異的一項，請當事人核對，因為起點有錯就會影響後面的判斷。',
        "I'd mark the first discrepancy in the original notes and check it with the person involved. An error at the start could affect every later decision."],
      ['我會先'+first+'，記下結果，請同伴照同一步驟重做，看看我們能否得到一致的判斷。',
        "I'd "+doIt+" and record the result. A teammate could repeat that step to see if we reach the same conclusion."],
      ['我會比較立即試行和先核對的限制。試行較快，但如果起點有誤，重做會很費時，所以我會先'+first+'。',
        "I'd compare the time saved by an immediate trial against the risk of repeating it with incorrect information. To reduce that risk, I'd "+doIt+"."]
    ]
  };
}

const introductions = [
  [
    ['我做過一張校園路線圖，親自行一次才發現轉角看不到箭嘴。我喜歡從使用者的角度找出問題。',"I made a school map and walked the route myself. At a corner I lost sight of an arrow. I like discovering what a design feels like to use."],
    ['做活動傳單時，我發現同學看完仍把日期讀錯。我把月份寫全，再請人試讀。我對這些影響理解的小細節很有興趣。',"While making a leaflet I noticed readers mistook the date. I wrote out the month and asked them to read it again. Small details that change understanding interest me."],
    ['為了學習清楚表達，我畫了一張借用器材的流程圖。新組員照圖成功借到器材，令我想再學習怎樣驗證說明是否清晰。',"I drew an equipment loan chart to practise explaining a process. New members used it successfully. Now I want to learn how to test whether instructions are clear."]
  ],
  [
    ['我喜歡動手查證。試做計分表時，總分比手算高。我逐行重算，找到一筆重複記錄，再修正公式。',"I like checking things myself. My practice score sheet gave a higher total than my hand calculation. I traced it to a repeated entry and fixed the formula."],
    ['我原以為加大標題會方便找日期，試讀時卻有人略過小字。我把日期移近標題，再請同學測試。這令我更重視觀察。',"I expected a larger heading to help people find the date. Readers skipped the small print, so I moved the date beside the heading and tested again. Now I watch what readers actually do."],
    ['問卷有八成同學表示有興趣，最後出席卻不足一半。我主動查問撞期情況，想學習如何分辨意向和實際行為。',"Four in five respondents were interested, yet fewer than half came. I asked about timetable clashes. I want to learn how to distinguish intentions from behaviour."]
  ],
  [
    ['我靠實作自學試算表。看完範例後，我用三筆模擬開支試算，逐筆對照手算結果，直到明白公式如何運作。',"I taught myself spreadsheets by testing three fictional expenses against hand calculations until I understood the formula."],
    ['自學畫流程圖時，我留意到自己經常漏掉例外情況。我用遲到報到做練習，畫出另一條路徑，再請同學試走。',"While teaching myself flowcharts I noticed I kept missing exceptions. I drew a second path for late arrivals and asked a friend to try it."],
    ['我想掌握比較證據的方法，就自學做對照表。我用兩份校內通告練習，把相同和互相矛盾的資料分欄。',"I wanted to compare evidence more carefully, so I taught myself to make comparison tables. I practised by sorting two school notices into matching and conflicting details."]
  ]
];

const experiences = [
  [
    ['我記錄每組試用新表格的步驟，特別圈出第一次停下的位置。日後做練習時，我也能從那一步開始找問題。',"I logged each group's steps with a new form and marked the first pause. That record gives me a starting point when investigating a similar task."],
    ['我把重試的原因逐次記下，發現五次有四次因指示不清。這份記錄讓我決定先改說明，也能用來安排下一次試驗。',"My log showed four of five retries followed unclear instructions. I used that record to prioritise the wording and would keep it for the next trial."],
    ['我記下改動前後每十份表格漏填的數目，由四份減至一份。保留相同的分母，方便我之後比較做法。',"I logged missing fields before and after a change. Four forms in ten were incomplete at first, then one in ten. I'd keep that common denominator for future comparisons."]
  ],
  [
    ['同學說我示範得太快，我把操作拆成三步，每步讓他跟着做一次。我會保留逐步確認這個做法。',"After a classmate said I went too fast, I split my demonstration into three steps and let him try each. I'd keep those checks throughout the task."],
    ['我整理了同學的試讀意見，三人都在第二步停下，於是我在那裏加圖。我會保留這份意見記錄，讓修改有根據。',"Three readers noted the same confusing second step in their feedback. I added a diagram there. I'd keep that feedback log to guide future revisions."],
    ['按同學意見改好指引後，我用同一任務再試。需要提示的人由五人減至兩人，我會保留這種前後比較。',"I revised the instructions after feedback and repeated the same task. Five people needed hints before the change and two afterwards. I'd keep that comparison."]
  ],
  [
    ['匯報前只剩十分鐘，我決定先核對數字，放棄動畫。畫面簡單了一點，但組員可以解釋每個數字的來源。',"Ten minutes before our talk I chose to check figures and drop the animation. The slides were plain, but we could explain every figure."],
    ['時間只夠改一頁，我翻查試讀記錄。四人看不懂圖例，只有一人嫌字體小，我先改圖例，並記下字體問題稍後處理。',"With time for one revision I read our testing log. Four people misunderstood the key and one wanted larger print. I revised the key and noted the font issue for later."],
    ['時間不足，我先簡化登記步驟，延後修改配色。用同一組測試資料，完成時間由三分鐘縮短至兩分鐘。',"With little time I simplified registration and left the colours unchanged. Using the same test data, completion time fell from three minutes to two."]
  ]
];

export function appliedModels(context,topic,set) {
  const [step,action] = context.step;
  const [subject,en] = topic;
  const focus = [
    ['這樣能避免把未核實的說法寫進記錄。','That keeps an unverified claim out of the notes.'],
    ['十分鐘內，我會比較改動前後出現分歧的次數。',"Within ten minutes I'd compare the number of disagreements before and after the change."],
    ['交接時我會先講核實結果，未能確認的地方另列待查。',"At handover I'd give the verified result first and list unresolved points separately."]
  ][set];
  return {
    intro:introductions[set],
    experience:experiences[set],
    scenario:[
      ['我會先查原始記錄，對照日期和記錄者，再請當事人確認有出入的一項。'+focus[0],"I'd compare the date and author on the original record and ask about the disputed item. "+focus[1]],
      ['我會用一個例子試行，做法是'+step+'，再讓同伴獨立檢查一次。'+focus[0],"For a one-case trial, I'd "+action+" and ask a teammate to check independently. "+focus[1]],
      ['我會把有原始記錄支持的內容列在左欄，右欄記下待確認的說法和核對人。'+focus[0],"I'd make two columns for documented facts and open questions, naming someone to verify each question. "+focus[1]]
    ],
    closing:[
      ['請問「'+subject+'」的第一份實務習作會怎樣安排？學生會先看示範還是分組試做？',"How is the first practical task in "+en+" organised? Would we watch a demonstration or try it in groups first?"],
      ['請問開學前可以先做哪一項入門練習，幫助我準備「'+subject+'」的第一份習作？',"What introductory exercise could I try before term starts to prepare for the first assignment in "+en+"?"],
      ['請問完成「'+subject+'」的入門習作後，導師會如何給意見，讓學生知道下一步該改進甚麼？',"How do tutors give feedback on early work in "+en+" so students know what to improve next?"]
    ]
  };
}

export const closingReplies = [
  {zh:"你可以先查閱課程網頁的實務活動介紹，再向課程組查詢首份習作的安排。",en:"You could check the practical activities on the programme website and ask the programme team about the first task."},
  {zh:"你可以先看看入門教材，選一個例子試做，記下想問導師的問題。",en:"You could try an example from an introductory resource and note questions to ask your tutor."},
  {zh:"你可以向課程組查詢回饋方式，並問問能否按意見修改習作。",en:"You could ask the programme team about feedback formats and whether you may revise a task after receiving comments."}
];
