import { additionalDiscussions } from "./group-scenarios.js";

// Optional, fictional collaboration exercises. They do not describe an
// institution's interview format. The two existing course scripts stay separate.
const discussions = {
  "資訊科技": {
    brief:["學會報名表明天開放，今天只夠時間改一個地方。","The club sign-up form opens tomorrow. There is time for one change today."],
    a:["我會先加日期格式例子，試填時有人不知道怎樣輸入。","I'd add a date example. Some testers didn't know which format to use."],
    b:["我會先保留填錯後的其他答案，否則同學可能放棄再填。","I'd keep the other entries after an error. Starting over may put people off."],
    example:["我同意考生 B，重填整份表格最費時。先請三位同學故意輸入錯誤日期，看看修改後能否保留其他答案，再記錄仍有多少人需要日期提示。",
      "I agree with B that retyping the whole form is costly. Let's test whether three students can correct a date without losing other entries, then note who still needs A's date hint."]
  },
  "工程": {
    brief:["紙橋承重後彎曲。小組只有材料再造一座，想找出改善的方法。","A paper bridge bends under load. The team has enough paper for one more bridge."],
    a:["我想把橋面摺成波浪形，看看能否減少彎曲。","I'd fold ridges into the deck to see whether it bends less."],
    b:["我想縮短兩個支點的距離，兩端可以承托多一點。","I'd move the supports closer together to support more of the bridge."],
    example:["考生 B 提醒了我，支點距離也會影響結果。我建議先保持距離不變，只試考生 A 的摺法，用相同砝碼比較兩座橋中央的下移幅度。",
      "B is right that spacing matters. Let's hold it fixed and test only A's folds. We can compare how far each midpoint drops under the same weight."]
  },
  "建築及物業": {
    brief:["校園開放日，訪客常在大堂轉錯方向。小組可以設置一塊臨時指示牌。","Visitors often take a wrong turn in the school lobby. There is one temporary sign for open day."],
    a:["我會放在入口，讓訪客一進來就看到樓層和房號。","I'd put it at the entrance so visitors see floors and rooms straight away."],
    b:["我會放在升降機和樓梯之間，訪客通常在那裏停下來。","I'd put it between the lifts and stairs, where visitors tend to stop."],
    example:["考生 B 觀察到訪客停下來的位置。我建議把牌放在那個路口，加入考生 A 提到的樓層和房號，再記錄有多少人需要問路。",
      "B identified where people hesitate. Let's put the sign there with the floor and room details A suggested, then count how many visitors still ask for directions."]
  },
  "理學及環境": {
    brief:["環保小組想比較操場和樹蔭下的溫度，只有一支溫度計和二十分鐘。","The eco club has one thermometer and twenty minutes to compare the playground with a shaded area."],
    a:["我想每個位置連續量度十分鐘，讀數會比較穩定。","I'd measure each site for ten minutes so the readings can settle."],
    b:["我想交替量度兩個位置，避免陽光變化影響其中一組。","I'd alternate sites so changes in sunlight affect both sets of readings."],
    example:["我同意考生 B 要顧及時間差。先試溫度計要多久才穩定，再輪流去兩處量度，保持高度一樣，記下讀數和時間。",
      "I agree with B about timing. Let's check how long a reading takes to settle, then alternate sites at the same height and record the time with each reading."]
  },
  "醫療及健康": {
    brief:["健康教育展的學生義工想確認訪客明白活動安排，離開前只有半分鐘。","Student volunteers have thirty seconds to check whether visitors understand the arrangements at a health education fair."],
    a:["我會派一張大字流程卡，讓訪客之後可以翻查。","I'd hand out a large-print card that visitors can refer to later."],
    b:["我會請訪客指出下一站，看看有沒有需要再說明的地方。","I'd ask visitors to point out their next stop so we can clear up any confusion."],
    example:["我同意考生 A 的流程卡方便翻查。派卡時可以請訪客在卡上指出下一站，統計有多少人需要再解說，看看半分鐘是否足夠。",
      "A's card gives visitors something to keep. Let's ask them to point to their next stop on it and note how many need more explanation within the thirty seconds."]
  },
  "商業及金融": {
    brief:["班會有 HK$300 準備義賣。書籤每包十張 HK$30，襟章每包十個 HK$60。","The class has HK$300 for a fundraiser. Ten bookmarks cost HK$30 and ten badges cost HK$60."],
    a:["我建議只買書籤，成本低，可以預留一部分預算。","I'd order only bookmarks. They cost less and leave room in the budget."],
    b:["我想先收集兩款的預訂數量，才決定買多少。","I'd collect pre-orders for both products before deciding how many to buy."],
    example:["我支持考生 B 先收預訂，也想保留考生 A 的預算緩衝。假如兩款各有二十個預訂，先各買兩包，共 HK$180，餘下 HK$120 暫留作後備。",
      "I support B's pre-orders and A's reserve. If twenty of each are ordered, two packs of each cost HK$180, leaving HK$120 in reserve."]
  },
  "航空、物流及旅遊": {
    brief:["學校參觀團有兩輛旅遊巴，出發前只有十分鐘安排學生上車。","A school trip has two coaches and ten minutes to board everyone."],
    a:["我會按班別分車，由班代表協助點名。","I'd assign coaches by class and have class representatives check attendance."],
    b:["我會先按車號排兩條隊，讓同學一到就知道去哪裏。","I'd mark two queues by coach number so arrivals know where to go."],
    example:["考生 B 的兩條隊可以減少混亂。我建議先按車輛座位分配班別，把班別寫在車號下，再請班代表核對上車人數。",
      "B's two queues could reduce confusion. Let's assign classes within each coach's capacity, list them under the coach number and have class representatives confirm the headcount."]
  },
  "設計、媒體及表演": {
    brief:["學生會要製作一段十五秒的校園演出預告，很多同學會靜音觀看。","The student union is making a fifteen-second show trailer. Many viewers will have sound off."],
    a:["我想用精彩的動作片段開場，吸引同學繼續看。","I'd open with a striking movement to catch people's attention."],
    b:["我想先顯示日期和地點，確保靜音觀看的人也收到資訊。","I'd show the date and venue first so silent viewers get the details."],
    example:["我想保留考生 A 的動作片段，同時把考生 B 的日期和地點放在畫面下方。先請同學靜音看一次，再問他們記得哪天、在哪裏演出。",
      "I'd keep A's opening shot and put B's date and venue underneath it. Let's play it once without sound and ask viewers when and where the show is."]
  },
  "教育及社會服務": {
    brief:["功課輔導小組有五分鐘介紹一個新遊戲，有些同學不習慣在大組發言。","A homework club has five minutes to introduce a game. Some pupils are reluctant to speak in a large group."],
    a:["我想先示範一回合，讓大家看清楚玩法。","I'd demonstrate one round so everyone can see the rules in action."],
    b:["我想先讓同學二人一組試玩，讓每個人都有機會參與。","I'd start in pairs so everyone gets a turn."],
    example:["我同意考生 B 要讓每人參與。可以用一分鐘做考生 A 的示範，再用三分鐘讓兩人輪流試玩，最後一分鐘看看哪一步仍要提示。",
      "I agree with B about participation. Let's use one minute for A's demonstration, three for pairs to take turns and the last minute to see which step still needs a hint."]
  },
  "人文、語言及社會科學": {
    brief:["校史展要介紹舊校舍。兩段校友訪談對搬校年份的說法不同，今天要交展板初稿。","Two alumni interviews disagree on when the school moved. The exhibition team needs a first draft today."],
    a:["我想先查校刊的日期，找出當年的文字記錄。","I'd check dated school magazines for a contemporary record."],
    b:["我想保留兩位校友的說法，讓觀眾看到不同的回憶。","I'd keep both accounts so visitors can see how memories differ."],
    example:["我同意考生 B 保留兩段回憶，但要註明是口述資料。我會按考生 A 的建議查校刊，未能核實年份前先不在標題寫出確實日期。",
      "I'd keep both memories as B suggests and label them as oral accounts. Let's check the magazine as A proposes and leave the date out of the heading until verified."]
  },
  "跨學科及通識": {
    brief:["開放日有一段十分鐘的空檔。小組要安排一項活動，讓新同學認識校園。","The team has ten minutes at open day to help new pupils get to know the school."],
    a:["我想帶大家走一次最常用的路線，讓他們認得地標。","I'd walk everyone along a common route and show the landmarks."],
    b:["我想讓大家看地圖找課室，看看能否自己認路。","I'd let pupils use a map to find a classroom and see if they can navigate independently."],
    example:["我同意考生 A 先介紹地標。可以用四分鐘走到圖書館，再用六分鐘讓同學按地圖找附近課室，記下最常問路的位置。",
      "I agree with A about landmarks. Let's walk to the library in four minutes, then give pupils six minutes to find a nearby room on B's map and note where they ask for help."]
  }
};

export function groupPractice(area,language,round=0) {
  const key = Object.hasOwn(discussions,area) ? area : "跨學科及通識";
  const script = round === 1 || round === 2 ? additionalDiscussions[key][round-1] : discussions[key];
  const cantonese = language === "zh-HK" || language === "yue";
  const zh = cantonese
    ? "你會點回應考生 A 或 B 嘅其中一個建議？講下原因，再提出一個全組可以試嘅做法。"
    : "你會如何回應考生 A 或 B 的一項建議？請說明理由，再提出一個全組可以試行的做法。";
  return {
    zh, meaning:zh, choices:[],
    en:"Respond to one suggestion from candidate A or B. Give a reason and propose a next step the group could try.",
    clarification:[
      "說出你回應哪一位考生的哪個觀點。解釋你同意或想調整的地方，再提出一個符合現有條件的做法。",
      "Identify one candidate's point, explain what you agree with or would change, and give a practical next step within the limits described."
    ],
    answer:{
      next:"先指出考生 A 或 B 的具體建議，解釋取捨，再交代如何試行和檢查結果。",
      zh:script.example[0],en:script.example[1]
    },
    activity:{
      kind:"group", optional:true,
      brief:[
        "自選模擬練習，並非院校公布的面試安排。"+script.brief[0],
        "Optional simulation. This exercise does not indicate an institution’s interview format. "+script.brief[1]
      ],
      turns:[[...script.a],[...script.b]]
    }
  };
}
