// Additional optional exercises, in the same bilingual format as round zero.
function discussion(brief,a,b,example) {
  return {brief,a,b,example};
}

export const additionalDiscussions = {
  "資訊科技":[
    discussion(
      ["圖書館搜尋器經常顯示「沒有結果」，小組有一天試做一項改動。","The library search often returns no results. You have one day to try a change."],
      ["我會加近似字提示，串錯一個字都仲可以搵到本書。","I'd suggest similar spellings so a small typo won't hide a book."],
      ["我會加主題分類，唔記得書名都可以慢慢揀。","I'd add subject categories for people who can't remember the title."],
      ["考生 B 提到忘記書名，這時拼字提示幫助不大。試做三個分類，請同學只憑內容找一本書，記下找不到的原因。","B points out that readers may forget the title, so spelling hints alone may not help. Let's try three categories and note why pupils fail to find a book from its description."]),
    discussion(
      ["同學要在手機時間表找出臨時調動的課室。小組只可以改畫面頂部一行。","Pupils need to find room changes on a mobile timetable. Only the top line can change."],
      ["我想顯示最近一堂改去邊間房，唔使再撳。","I'd show the new room for the next affected class without another tap."],
      ["我會放一個『今日調動』掣，方便一次過睇晒全日。","I'd put in a 'Changes today' button so pupils can check the whole day."],
      ["我認同考生 A，趕上堂時最想知道下一個地點。整行顯示科目和新房號，點按可看全日，再請同學試找第二次調動。","I agree with A because the next room matters in a rush. Let's show the subject and new room, link the line to all changes, and see if pupils can also find a second change."])
  ],
  "工程":[
    discussion(
      ["模型車在直路上總是偏左。決賽前只夠時間做一次對照測試。","A model car drifts left on a straight track. There is time for one comparison before the final."],
      ["我想先校直前輪，睇吓係咪輪嘅角度有問題。","I'd straighten the front wheels to check whether their angle is the issue."],
      ["我想將偏左嘅電池盒移返中間，睇吓重量有冇影響。","I'd centre the battery box to test whether uneven weight matters."],
      ["考生 B 的做法容易還原。車輪角度保持不變，在同一起點分別試原位置和中央位置，比較終點偏離中線的距離。","B's change is easy to reverse. Keep the wheel angle and starting point fixed, try both battery positions and compare the distance from the centre line at the finish."]),
    discussion(
      ["模型屋要隔走風扇聲又要保持通風，只有一片吸音棉。","A model house needs quieter fan noise and good airflow. There is one sheet of acoustic foam."],
      ["我會貼喺對住風扇嘅牆身，減少反射聲。","I'd line the wall facing the fan to reduce reflected sound."],
      ["我想用塊棉做活動屏風，試唔同擺位。","I'd make a movable screen so we can try different positions."],
      ["我支持考生 B，活動屏風方便比較。固定風速，在兩個位置量聲量和出風口風速，再揀通風不受影響而較安靜的位置。","I support B because a screen makes comparison easy. Keep the fan setting fixed, measure noise and outlet airflow in two positions and pick the quieter one that preserves airflow."])
  ],
  "建築及物業":[
    discussion(
      ["圖書館一角要同時容納安靜閱讀和兩人討論，現有桌椅可以移動。","One library corner has to support quiet reading and paired discussion. The furniture can move."],
      ["我會將討論枱放近入口，減少有人行過閱讀區。","I'd put discussion tables by the entrance so fewer people cross the reading area."],
      ["我會用兩排矮書架分區，等大家一望就知坐邊。","I'd use two rows of low shelves to make the zones clear."],
      ["我同意考生 A 減少穿行。先把討論桌放在入口旁並留出通道，午息時記錄穿過閱讀區的人數，再決定是否加書架。","I agree with A about reducing traffic. Put the tables beside the entrance with a clear path. Count crossings at lunch before deciding whether to add shelves."]),
    discussion(
      ["屋苑會所兩間活動室經常出現預約後無人使用的情況，要試行一條新規則。","Two estate activity rooms often sit empty despite bookings. Try one new rule."],
      ["我建議前一晚提醒住戶確認，唔用就可以取消。","I'd send a reminder the night before so residents can cancel."],
      ["我想開場十分鐘後，將未用嘅房讓畀候補住戶。","I'd offer unused rooms to the waiting list ten minutes after the start."],
      ["我支持考生 A，提早取消讓候補者有時間安排。試行一星期，記錄提早取消而成功補上的時段，再跟之前一星期比較。","I support A because early cancellation gives others time to plan. For a week, count cancelled slots that get rebooked and compare with the previous week."])
  ],
  "理學及環境":[
    discussion(
      ["小組要估計一星期午膳剩食量，但只有兩天可以量度。","Estimate a week's lunch waste with only two days of measurements."],
      ["我會揀兩日唔同餐單，避免淨係睇同一款飯。","I'd choose two different menus so we don't measure only one meal type."],
      ["我會揀出席人數最接近平日嘅兩日，少啲受活動影響。","I'd pick two days with typical attendance to avoid special events."],
      ["考生 A 提到餐單影響食量。試選兩款常見餐單，兩天都記錄用餐人數，用每人平均剩食量估算，註明未涵蓋其他餐單。","A notes that menus can affect waste. Try two common menus, count diners on both days and use waste per diner for the estimate. Flag the menus we missed."]),
    discussion(
      ["同一批種子分兩盤種植，小組想測試光照時間會否影響幼苗生長。","Two trays share a batch of seeds. Test whether hours of light affect seedling growth."],
      ["我會每日量高度，睇吓兩盤增長速度一唔一樣。","I'd measure height daily to compare growth rates."],
      ["我會數每棵有幾多片葉，淨係長高未必代表生得好。","I'd count leaves. Extra height alone may not mean healthier growth."],
      ["考生 B 提醒我先界定生長指標。兩盤水量和土壤相同，只改光照時間，每星期比較平均葉數，另記高度作參照。","B reminds us to define growth. Keep water and soil the same and vary only light duration. Compare average leaf counts weekly and record height for context."])
  ],
  "醫療及健康":[
    discussion(
      ["健康展有三個體驗站，長者反映等候時間難以預計。小組只有一塊白板。","Older visitors at a health fair find waits unpredictable. There are three stations and one whiteboard."],
      ["我會列出每站而家有幾多人排隊，每五分鐘更新。","I'd list the queue length at each station and update it every five minutes."],
      ["我會寫每站大約要等幾多分鐘，方便大家揀。","I'd show the estimated wait in minutes to help people choose."],
      ["我同意考生 B，不同站每人需時不同。先記錄每站完成一輪的時間，配合人數估算等候時間，標明更新時間，再核對實際等候。","I agree with B because stations take different times per visitor. Time a round at each station, estimate waits using queue counts, timestamp the board and compare with actual waits."]),
    discussion(
      ["健康講座有聽眾反映很難跟上講者的速度。小組只剩十分鐘調整下一節安排。","Some visitors found a health talk too fast. You have ten minutes to adjust the next session."],
      ["我會請講者每講完一點就停一停，留時間畀大家問。","I'd ask the speaker to pause after each point for questions."],
      ["我會將三個重點一直放喺屏幕旁邊，方便大家跟住睇。","I'd keep three key points visible beside the screen for reference."],
      ["考生 A 的停頓能讓聽眾即時提出疑問。先在講稿標出三個停頓位，請主持每次收一條問題，完場再問大家節奏是否合適。","A's pauses would let visitors raise doubts straight away. Mark three pauses, have the host take a question at each one and ask for feedback on the pace afterwards."])
  ],
  "商業及金融":[
    discussion(
      ["班會賣午餐盒，已有二十份預訂，另外最多可入十份現貨。即日賣不去便會浪費。","A class has twenty lunch orders and can buy up to ten extra boxes. Unsold boxes go to waste."],
      ["我想只入兩份現貨，第一次做唔知多唔多人即場買。","I'd order just two extras. We have no sales history."],
      ["我想入足十份，放學前一定冇得補貨。","I'd get all ten as we can't restock during the day."],
      ["我認同考生 A 要控制浪費。先入兩份，售罄後記下還有多少人想買，再用這兩個數字決定下一次入貨量。","I agree with A about waste. Start with two extras and count requests after we sell out. Use both figures to plan the next order."]),
    discussion(
      ["相片攤位可租用兩款打印機。甲每日租金 60 元，每張 1 元。乙免租金，每張 3 元。","A photo booth can rent printer X for $60 a day plus $1 per print, or use Y at $3 per print with no rental fee."],
      ["上次印咗四十張，我覺得租甲慳啲。","We printed forty last time, so I'd rent X to save money."],
      ["今次活動短一半，我想揀乙，唔使預先畀租金。","This event is half as long. I'd pick Y to avoid an upfront fee."],
      ["考生 B 提醒我們需求可能下降。印三十張兩款都要九十元，先數預訂，超過三十張才租甲，否則用乙。","B notes that demand could fall. Both cost $90 for thirty prints. Check advance orders and rent X only if orders exceed thirty. Otherwise use Y."])
  ],
  "航空、物流及旅遊":[
    discussion(
      ["導賞團中途下雨，原定的露天景點暫停開放。離集合時間還有四十分鐘。","Rain closes an outdoor stop midway through a tour. There are forty minutes until regrouping."],
      ["我想帶大家去附近展館，繼續原本嘅歷史主題。","I'd take the group to a nearby gallery to continue the history theme."],
      ["我想留喺有蓋位置，用舊相講解，唔使再行。","I'd stay under cover and use old photos to avoid another walk."],
      ["我認同考生 B，時間有限，轉場可能遲到。先用舊相介紹兩個地點，請大家指出今昔變化，預留最後十分鐘點名集合。","I agree with B as moving could delay us. Use photos of two stops, invite visitors to spot changes over time and reserve the last ten minutes for regrouping and a headcount."]),
    discussion(
      ["學校要在午休前把十二箱物資送到三層樓，每次只可運四箱。","Deliver twelve boxes to three floors before lunch. Each trip takes up to four boxes."],
      ["我會按樓層分箱，一層送完先去下一層。","I'd group boxes by floor and finish one floor at a time."],
      ["我想先送第一節活動要用嘅物資，以免開場時未到。","I'd prioritise supplies for the first activity to avoid delaying its start."],
      ["考生 B 提到開場時間最緊迫。先找出急用箱，按開場時間排首批四箱，餘下按樓層安排，每次交收都核對箱號。","B identifies the tightest deadline. Label urgent boxes, choose the first four by start time, group the rest by floor and check box numbers at each handover."])
  ],
  "設計、媒體及表演":[
    discussion(
      ["學生攝影展每張相只容許放一句說明。主題是社區的轉變。","A student exhibition on neighbourhood change allows a single caption for each photograph."],
      ["我想寫拍攝年份同地點，等人知道相片背景。","I'd give the year and location to establish context."],
      ["我想問觀眾一條問題，引佢哋留意相入面嘅細節。","I'd ask a question that draws attention to a detail in the image."],
      ["考生 B 的問題可以引導比較。試寫『你認得這張二〇一〇年深水埗街景中，哪家店還在嗎？』請兩位同學指出他們留意到的改變。","B's question could prompt comparison. Try 'Which shop in this 2010 Sham Shui Po street scene is still here?' Ask two pupils what changes they noticed."]),
    discussion(
      ["舞台劇只剩十分鐘綵排，兩次轉場都有人遲了出場。","Ten minutes of rehearsal remain. Actors missed their entrances in two scene changes."],
      ["我提議淨係重練兩次轉場，唔好由頭演。","I'd rehearse just the two changes instead of starting from the beginning."],
      ["我想先揀一個大家都聽到嘅聲音做出場提示。","I'd choose a sound everyone can hear as an entrance cue."],
      ["我同意考生 A 集中練轉場。用兩分鐘定好考生 B 提議的提示聲，餘下每次轉場練四分鐘，請台監記錄還有誰錯過提示。","I agree with A about focusing on transitions. Spend two minutes choosing B's cue and four minutes on each change. Ask the stage manager to note any missed cues."])
  ],
  "教育及社會服務":[
    discussion(
      ["高年級同學陪初小學生閱讀十分鐘，部分孩子怕讀錯字而不願開口。","Older pupils have ten minutes to read with younger children who worry about misreading words."],
      ["我會先同小朋友一齊讀，等佢唔使自己一個讀。","I'd read alongside the child so they don't have to read alone."],
      ["我會畀小朋友揀最鍾意嘅一頁，先講圖畫再讀字。","I'd let the child choose a page and talk about the picture before reading."],
      ["我支持考生 B，自己選頁可以減少壓力。先聊圖畫兩分鐘，再邀請孩子跟拍檔一起讀一句，最後請孩子選下一句。","I support B because choosing a page can reduce pressure. Talk about the picture for two minutes, invite the child to read a line with a partner and let them pick the next line."]),
    discussion(
      ["社區中心有六位新義工，當日只有兩位資深義工可以帶領，開場前有十五分鐘。","A community centre has six new volunteers and two experienced helpers. The doors open in fifteen minutes."],
      ["我想分兩組，每組跟一位有經驗嘅義工行一次接待流程。","I'd split into two groups and walk through reception with an experienced helper in each."],
      ["我想兩人一組扮訪客同義工，等每個人都試過。","I'd pair people as visitors and volunteers so everyone can practise."],
      ["考生 A 的分組可以讓新人即時發問。每位資深義工帶三人示範五分鐘，再把六位新人配成三對互換角色，最後確認向誰求助。","A's groups make questions easier. Have each helper demonstrate to three people for five minutes, pair the six newcomers to swap roles and finish by checking who to ask for help."])
  ],
  "人文、語言及社會科學":[
    discussion(
      ["學生報要翻譯一段有粵語俗語的校友訪問。英文版篇幅只容許多加十個英文字。","A school paper must translate a Cantonese idiom in an alumni interview with space for just ten extra English words."],
      ["我會用意思相近嘅英文講法，等讀者明白受訪者嘅語氣。","I'd use a similar English expression to convey the speaker's tone."],
      ["我想留返原句，加一個短解釋，保留本地特色。","I'd keep the original phrase with a short gloss to preserve local flavour."],
      ["我同意考生 B，原句有助呈現說話風格。保留俗語，另用八個英文字解釋，請不懂粵語的同學覆述意思再定稿。","I agree with B because the phrase captures the speaker's voice. Keep it with an eight-word gloss and ask a pupil who doesn't speak Cantonese to paraphrase it before publication."]),
    discussion(
      ["校園午休調查收了五十份回覆，其中四十份來自同一班。明天要交初稿。","A lunchtime survey has fifty responses, forty from one class. The first draft is due tomorrow."],
      ["我想分開寫嗰班同其他班嘅結果，唔好混埋一齊。","I'd report that class separately from the others."],
      ["我想趁今日放學再搵其他級別嘅人填，聽多啲意見。","I'd invite pupils in other years to respond after school for a broader view."],
      ["考生 A 提醒我們樣本集中。初稿先分組列出回覆及人數，註明未能代表全校，今天另邀其他級別參與，交稿前再更新。","A highlights the imbalance. Show each group's views and size, flag that they may not represent the whole school and invite other years today before updating the draft."])
  ],
  "跨學科及通識":[
    discussion(
      ["運動會兩場比賽提早結束，下一批參賽者還未到齊。小組有八分鐘通知大家。","Two sports day races end early. The next competitors are not all present. You have eight minutes to reach them."],
      ["我想用廣播通知全場，提醒下一批人去集合。","I'd make an announcement asking the next competitors to assemble."],
      ["我想請各班代表按名單搵人，避免有人聽唔到。","I'd ask class reps to check the list in case anyone misses the announcement."],
      ["我認同考生 B，逐一確認較可靠。先廣播集合地點，各班代表在四分鐘後回報未到人數，餘下時間集中聯絡缺席者。","I agree with B because checking names is more reliable. Announce the meeting point, ask reps to report missing numbers after four minutes and use the rest of the time to reach those still away."]),
    discussion(
      ["學校失物櫃放滿了水樽和外套，只能增加一張告示，想讓同學容易尋回物件。","The school lost-property cupboard is full of bottles and jackets. You can add one notice to help owners find their things."],
      ["我想按拾獲日期列出物件，方便記得幾時唔見嘅同學。","I'd list items by date found so pupils can look up the day they lost something."],
      ["我想先分物件種類，再列顏色，唔係人人都記得日期。","I'd start with item type and colour because some pupils forget the date."],
      ["我認同考生 B，種類比日期容易記。試做分欄告示，每欄寫顏色和拾獲日期，再請三位同學計時找出指定物件。","I agree with B that type is easier to recall. Try a column per item type with colours and dates, then time three pupils as they look up a given item."])
  ]
};
