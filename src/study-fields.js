import { catalogueSubject } from './catalogue-subjects.js';

// Each field supplies two Hong Kong practice situations and concrete motivation examples.
// The contexts are original simulations. They do not describe official syllabuses or interview questions.
function field(label,group,first,second) {
  return {label,group,contexts:[first,second].map(([area,areaEn,caseZh,caseEn,stepZh,stepEn,exampleZh,exampleEn]) =>
    ({area:[area,areaEn],case:[caseZh,caseEn],step:[stepZh,stepEn],example:[exampleZh,exampleEn]}))};
}
const fields = {
  earlyYears:field("幼兒與特殊教育","教育與照顧",[
    "按學生需要調整活動","adapting learning activities","幼兒試砌同一幅圖幾次都未成功，開始唔想再玩","A child gives up after several attempts at the same puzzle","示範第一步再俾佢試","demonstrate the first step and let the child try","我同表弟玩拼圖，佢成日由中間砌。我指住有直邊嘅一塊，等佢試搵同類。","When my cousin kept starting a puzzle in the middle, I showed one straight-edged piece and let him find the others."
  ],[
    "設計容易參與嘅學習環境","designing inclusive learning environments","小組活動得幾個同學一直搶住答","A few pupils dominate a group activity","俾每人先用圖卡揀答案","give everyone a picture card to choose an answer first","我帶小組遊戲時，有位同學全程冇出聲。改用輪流揀圖卡之後，佢終於有機會示範。","One pupil stayed quiet throughout a game I led. Taking turns with picture cards gave them a way to participate."
  ]),
  nursing:field("護理與臨床照顧","醫療與健康",[
    "用清楚說話確認理解","checking understanding in clinical communication","長者話明白覆診安排，轉頭又問地點","An older visitor says they understand an appointment notice, then asks where to go","請對方用自己說話講下一步","ask them to explain the next step in their own words","我陪親人覆診，見佢點頭之後仍然揸住兩張通知唔知去邊，我逐張同佢核對日期同地點。","At a relative's appointment, they nodded but still held two notices and seemed unsure where to go, so we checked the date and location on each one."
  ],[
    "有條理同同伴交接資訊","organising a clear handover","模擬活動交更時兩人寫低嘅時間唔同","Two students give different handover times during a simulation","查原始紀錄並標明仲要確認嘅地方","check the original record and flag uncertainty","做義工交更嗰陣，我發現兩張名單各有一個過期時間，於是分開列已核實同有待確認嘅安排。","During a volunteer handover I found outdated times on two lists, so I separated confirmed arrangements from ones that still needed checking."
  ]),
  health:field("復康與健康科學","醫療與健康",[
    "觀察需要同記錄改變","observing needs and documenting change","模擬活動中，同一段文字有參加者睇唔清，有人話太難理解","In a practice activity, one reader cannot see the text clearly and another finds it hard to understand","先問卡住係邊一部分","ask where each reader got stuck","我幫屋企人睇社區活動單張，佢最難睇到嘅係灰色小字，並非佢唔理解內容。","I helped a relative read a community leaflet and noticed that the small grey print, rather than the wording, was their main difficulty."
  ],[
    "用可比較記錄追蹤表現","using comparable records to track progress","義工隊話新指示改善咗流程，但兩日用嘅計法唔同","Volunteers think new instructions improved the process, but they measured differently on the two days","先統一量度起點同終點","agree on common start and end points","我幫手記錄義工排隊情況時，一次由入門起計，一次由取籌起計。我先統一起點再比較。","When recording a volunteer queue, I realised one count began at the door and the other at ticket collection. I aligned the starting points before comparing."
  ]),
  food:field("食物、營養與餐飲","醫療與健康",[
    "記錄材料同製作條件","recording ingredients and preparation conditions","班會試製的兩批小食質感不同，但製作紀錄不完整","Two batches of snacks for a class event have different textures and incomplete records","先固定份量和時間做一次小型試驗","run a small trial with consistent amounts and timing","班會試整小食，一批比另一批乾，我發現第一批用量杯而第二批憑估計加水。","Two batches of class snacks had different textures. I noticed one group measured the water while the other estimated it."
  ],[
    "解讀標籤同照顧食物限制","interpreting labels and considering dietary needs","幾位同學想買同一款小食，但各有不同的飲食限制","Classmates want the same snack but have different dietary restrictions","查清配料和標示來源","verify the ingredients and label information","小組買零食時，我以為同款餅乾配方一樣，逐包睇先發現兩款口味嘅配料唔同。","I thought two flavours of the same biscuit had the same ingredients until I read both packages during a group purchase."
  ]),
  pharmacy:field("藥劑與化驗","醫療與健康",[
    "建立可靠樣本記錄","keeping reliable sample records","小組科學實驗有兩支試管標籤甩咗","Two sample tubes in a school experiment have lost their labels","暫停使用並核對可追溯紀錄","set them aside and check traceable records","我喺一次學校實驗黐咗紙標籤，沖水後甩咗一張。我記低咗未知樣本，另外重做嗰一組。","A paper label came off during a school experiment. I recorded which sample was uncertain and reran that part of the experiment."
  ],[
    "用原始數據核對異常","checking an unexpected result against original records","同樣方法做兩次量度，結果差好遠","Two readings taken with the same procedure differ substantially","對照原始紀錄同量度條件","compare the original records and measurement conditions","量度樣本時，我見一個讀數同其他差好遠。我翻查紀錄，先發現嗰次容器仍然有水。","One sample reading was far from the others. I checked the notes and discovered there was still water in the container."
  ]),
  psychology:field("心理與人類行為","人文與社會科學",[
    "分辨觀察同行為推斷","distinguishing observation from interpretation","同學喺活動入面突然唔出聲，組員估佢冇興趣","A student goes quiet during an activity and the group assumes they are uninterested","先用開放問題了解當時情況","ask an open question about what was happening","有位同學小組討論冇出聲，我問佢覺得最難參與嘅地方，佢話未睇清題目。","A classmate stayed quiet during group work. When I asked what made it hard to join in, they said they hadn't seen the prompt clearly."
  ],[
    "設計中立嘅觀察或提問","designing neutral observations and questions","同學想用一句問卷題目了解大家有冇壓力","A student survey uses one leading question to ask about stress","將情緒感受同行為記錄分開","separate feelings from reports of behaviour","我試問同學係咪覺得功課太多，人人都跟住答係。我改問一星期用咗幾耐做功課，再問佢哋有咩感受。","I first asked classmates if they had too much homework and got almost all yeses. I then asked about time spent and how they felt separately."
  ]),
  community:field("社會工作與社區服務","教育與照顧",[
    "了解服務使用者嘅實際需要","understanding what service users need","義工隊想加開網上報名，但有街坊冇智能電話","Volunteers want online sign-up, but some residents do not have smartphones","先保留一個面對面報名方法","keep an in-person registration option","我幫社區活動報名，有長者拎住紙單張問我點開 QR code。我走去同負責人核對有冇電話報名。","At a community event, an older resident brought a paper flyer and asked how to open its QR code. I checked with the organiser whether phone sign-up was available."
  ],[
    "尊重私隱並整理求助途徑","respecting privacy while finding support","義工想喺群組發放參加者聯絡資料方便跟進","A volunteer wants to post participants' contact details to a group chat for follow-up","查清有邊啲資料真係需要分享","check what information actually needs to be shared","我做義工整理名單時，見有同伴想直接交整張表，我提議先另外整理確認出席嘅人數。","While helping with a volunteer list, I suggested sharing the attendance count instead of sending the entire list."
  ]),
  accounting:field("會計與財務記錄","商業與金融",[
    "以單據核對預算同實數","reconciling budgets and receipts","班會義賣話有盈餘，但倉庫仲有未入帳嘅送貨單","A class fundraiser appears profitable, but a delivery charge has not been recorded","由原始單據核對每筆大額項目","trace major entries back to the original receipts","班會義賣結算時，我見現金同表格差咗三十蚊，最後由一張運費單搵返差額來源。","When reconciling a class sale, I found a thirty-dollar difference between cash and our records and traced it to a delivery receipt."
  ],[
    "清楚呈現支出分類","reporting expenses with clear categories","兩組將同一筆印刷費分入唔同類別","Two groups classify the same printing expense differently","先釐清分類目的同採用一致定義","clarify the purpose and use one consistent definition","我整預算時將印宣傳單同入場票都放入材料費。另一位同學想分開記，我整理目的再寫低分類例子。","I grouped leaflets and tickets as materials in a budget. A classmate wanted them split, so I clarified the reporting purpose and noted examples for each category."
  ]),
  finance:field("金融、保險與經濟","商業與金融",[
    "用數字解釋成本同風險","explaining costs and risks with numbers","兩個校會方案預算相同，但付款日期唔同","Two student event proposals cost the same, but payment falls on different dates","比較款項幾時流入流出","compare when money comes in and goes out","我負責訂物資時，發現一個方案比另一個遲一星期收費，啱好可以等埋同學交款。","When ordering supplies I noticed one option allowed payment a week later, after classmates would have paid their shares."
  ],[
    "分辨假設同已知資料","separating assumptions from evidence","籌款組話加價一定有更多收入，但未估有幾多人會買","A fundraising team assumes raising the price will increase revenue without estimating demand","列出高低兩個銷量情境","estimate a high-sales and a low-sales scenario","義賣嗰陣我想每份加五蚊，試過問十個人後先發現有人會改買另一款，於是我重新估銷量。","I wanted to raise a fundraiser's price by five dollars. After a quick check with ten people showed some would switch products, I revised my sales estimate."
  ]),
  marketing:field("市場學與傳訊","商業與金融",[
    "按受眾需要安排訊息","organising messages around an audience's needs","社團的宣傳帖有很多人看，實際報名的只有幾人","A club announcement gets many views but few sign-ups","請幾位目標讀者嘗試找出報名方法","ask intended readers to locate the sign-up instructions","我寫社團宣傳時將報名日期放喺最底，試睇嘅同學滑完圖都冇留意。我將日期同方法搬到開頭。","When I drafted a club announcement, classmates missed the sign-up date at the bottom, so I moved the deadline and instructions to the beginning."
  ],[
    "比較宣傳方案嘅成效","comparing the results of outreach approaches","同一活動用了兩張海報，張貼位置和時段都不同","Two event posters were placed in different locations and at different times","選擇一項共同指標做小規模比較","choose a common metric for a small comparison","我想知邊張班會海報易睇明，於是請同樣人數喺同一時間試搵日期，記低邊張較少人搞錯。","I tested two class posters by asking equally sized groups to find the date at the same time and counted mistakes."
  ]),
  business:field("企業管理與決策","商業與金融",[
    "比較分工同時間成本","comparing team workload and time costs","活動籌備到一半，一位組員同時負責三個等候緊嘅工作","Halfway through planning an event, one teammate has three tasks holding everyone else up","劃出依賴關係同可重新分配嘅工作","map dependencies and identify tasks that can be reassigned","我整班會活動流程表，發現同一位同學要同時做兩個報到環節，於是我搵到可以先備好嘅部分分俾另一人。","While planning a class event, I found two check-in tasks assigned to one person at the same time, so I reassigned the part someone else could prepare in advance."
  ],[
    "用事前目標檢視成果","checking outcomes against an agreed goal","活動完結後組員對成功與否有唔同理解","After an event, teammates disagree on what success meant","返去核對事前定好嘅目標同資料","compare evidence with the objectives agreed beforehand","有次班會覺得活動成功因為人多，但我同負責隊員發現原本目標係每隊都做到一輪。","At a class event, some called it a success because turnout was high. I checked our original goal and realised it was for every team to finish one round."
  ]),
  computing:field("電腦、軟件與互動科技","科技與工程",[
    "用最簡單步驟重現使用問題","reproducing a user-facing issue with minimal steps","學會報名系統在手機上重複顯示已提交的表格，有同學不確定報名是否成功","A club sign-up tool repeats submitted forms on mobile, leaving students unsure whether they registered","以測試表格記錄畫面和操作步驟","use a test form to record the screens and steps","同學話習作個網頁跳錯頁，我用自己嘅測試帳戶試由兩個連結入，發現其中一個會跳返首頁。","A classmate reported a wrong page in our project. With my test account I tried two links and saw that one sent me back to the home page."
  ],[
    "設計清楚嘅狀態同測試準則","designing clear states and test criteria","有同學按下網頁按鈕後看不到任何提示，於是多按了幾次","Students tap a button repeatedly because the page gives no feedback after their first tap","加入清晰的狀態提示，再用同一個操作核對","add clear feedback and verify it with the same action","我整嘅投票頁交咗冇聲氣，有同學重按。我加返已提交標示，再請佢用同一部機試一次。","A voting page I built gave no feedback after submission. A classmate tapped several times, so I added a confirmation and asked them to try again on the same device."
  ]),
  data:field("數據、數學與人工智能","科技與工程",[
    "查數據來源同取樣方法","checking sources and sampling methods","學校問卷顯示大部分人鍾意網上活動，答案主要來自一班","A school survey favours online events, but most responses come from one class","核對邊啲人答過同邊啲人未答","check who is and who is not represented","我睇班會問卷時發現一大半答案來自同一個群組，就另外搵咗幾位冇入群嘅同學試答。","Most responses to a class survey came from the same group chat, so I asked some students outside the chat to take part."
  ],[
    "檢查結果會唔會受定義影響","checking whether results depend on definitions","兩張圖都寫『出席率』，但一張用報名人數，一張用全級人數","Two charts say 'attendance rate', but one uses registrations and the other the whole year group","寫出分子分母先再比較","write out each numerator and denominator before comparing","我整活動圖表時將到場人數除咗全班，後來見上次圖係除報名人數。我改用同一定義。","I divided attendance by the whole class and later saw last time's chart used registrations. I recalculated with the same definition."
  ]),
  engineering:field("工程、建造與測量","科技與工程",[
    "按限制測試一個方案","testing a design against constraints","校園模型測試時出現傾斜，組員未能確定是地面不平還是支架鬆動","A campus model tilts in testing, and the team is unsure whether the base is uneven or a joint is loose","每次只改動一項條件並記錄結果","change one condition at a time and take notes","小組整模型時，我先喺同一平面重試，再收緊一處接位，發現係接位轉動多過底板問題。","When a group model tilted, I tested it on the same surface and tightened one joint. The movement came mostly from that joint."
  ],[
    "量度差異同辨認誤差來源","measuring differences and identifying sources of error","兩組同學量度同一條校園路線，得出的距離卻有差異","Two groups measure different distances for the same campus route","統一起點、量度工具和記錄方法","standardise the start point, tools and recording method","我幫手度活動通道，先發現一組量到門邊，另一組量到門框。我畫低同一起點再叫兩組量。","While measuring an event route, I noticed one group measured to the door and another to the frame. I marked a shared endpoint before retesting."
  ]),
  transport:field("航空、物流與運輸","科技與工程",[
    "安排清楚嘅流程同交接","planning clear processes and handovers","同一批活動物資需要先後送到兩個站點，第一輛車臨時遲到","Event supplies must pass through two locations and the first vehicle is delayed","按時間和交接次序重新安排車程","prioritise by deadline and dependency","我運送開放日物資時，有一箱要先過報到處。我喺清單標記必須先送嘅箱，再同隊友確認交收。","When delivering open day materials, one box had to go through check-in first. I marked it as a priority and confirmed its handover with a teammate."
  ],[
    "用去向記錄查物流差錯","using tracking records to resolve a logistics issue","收貨時發現貨物數量比清單少，上一個交收點的紀錄還未核對","The arrival count is low and no one has checked the previous handover point","從最後一個有紀錄的交收點開始查核","start at the last documented checkpoint","班會借用器材嗰次，最後差一部機。我由交收表找出一個未簽名嘅步驟，再同負責同學核對。","A device was missing after a class equipment loan. I found an unsigned step in our handover record and checked it with the student responsible."
  ]),
  environment:field("環境、地理與可持續發展","科技與工程",[
    "用現場記錄比較變化","using field observations to compare changes","學校有兩個回收站，用量差好多，但擺放位置唔同","Two school recycling points receive different amounts, but they are in different locations","查清人流同收集時段再比較","check traffic and collection times before comparing","我記低兩個回收箱嘅使用量，見一個近飯堂，一個近機房，就先分午飯同放學兩段去數。","I counted use of two recycling bins, one near the canteen and one near a lab, and separated lunchtime from after-school counts."
  ],[
    "用有限資料評估可行選擇","evaluating options with limited information","學會想少用即棄用品，又唔肯定共用杯點清潔同收回","A club wants fewer disposable cups but is unsure how reusable ones would be cleaned and returned","先試一場並記低回收率同清潔工作","pilot one event and record returns and cleaning effort","我幫同學搞活動時先用十隻可重用杯試，寫低借出、收返同清洗所需時間。","I piloted ten reusable cups at a school event and recorded how many went out, how many came back and how long cleaning took."
  ]),
  science:field("自然與實驗科學","科技與工程",[
    "設計只改一個條件嘅比較","designing a comparison that changes one condition","兩組實驗結果唔同，溫度同量度方法都唔一致","Two groups obtain different results under different temperatures and measurement methods","固定方法後先試改溫度","standardise the method before varying temperature","我小組第一次測試有兩樣條件同時改咗。我寫低本來嘅設定，下一次只改其中一樣。","In my first group experiment we changed two conditions together. I recorded the original setup and changed only one condition on the next trial."
  ],[
    "留低原始紀錄同限制","keeping raw records and explaining limitations","其中一個讀數好唔同，有人建議刪咗先交報告","One reading stands out and someone suggests deleting it before submitting a report","保留讀數並記低可能原因","retain the reading and note possible explanations","我遇過一個特別高嘅讀數，我冇刪落去，而係喺原表旁邊寫低當時點量，重做一次。","When I got an unusually high reading, I kept it in the original table, noted how I had measured it and ran another trial."
  ]),
  design:field("視覺、設計與作品集","設計與創意",[
    "用觀察改良一份作品","revising creative work based on observation","開放日的指示牌很漂亮，新同學卻仍然走錯大樓","An attractive open day sign still sends new students to the wrong building","觀察新同學從哪個位置開始迷路","observe where visitors get lost","我整過班會指示牌，發現箭嘴好大但樓層太細。我將樓層加到箭嘴旁邊，再請同學試跟。","I made a sign for a class event. The arrow was prominent but the floor number was too small, so I moved it next to the arrow and tested the revised sign."
  ],[
    "解釋原型修改嘅原因","explaining a prototype revision","一份新作品的畫面元素太多，試看的同學找不到重點","A draft is visually busy and viewers cannot identify its main message","用兩個簡化版本測試訊息次序","test information priority with two simpler versions","我改咗班會海報嘅三個字級，請同學講第一眼見到咩，先知道標題搶過活動日期。","I tried three text sizes for a class poster and asked what viewers saw first. The title had been distracting them from the date."
  ]),
  media:field("媒體、文化與新聞","設計與創意",[
    "核實消息同標明來源","verifying information and crediting sources","班級群組轉發了一張活動取消的通告圖片，但圖上沒有日期","A class chat forwards an event cancellation image with no date","找出主辦方的原始公告核對","check the organiser's original announcement","我見到班群有張取消活動嘅圖，去返原先活動頁先發現張圖係上一屆嘅日期。","I saw a cancellation image in our class chat and found it belonged to last year's event after checking the organiser's page."
  ],[
    "用剪接或版面呈現證據","using editing or layout to show evidence","一段活動短片只保留了部分訪問內容，有人擔心剪接改變了原意","An event video cuts an interview down and someone worries the meaning changed","核對前後意思再選取片段","check the surrounding context before choosing the clip","我剪社團訪問時將一句重聽，發現受訪者之後有補充條件。我保留咗嗰句補充先出片。","When editing a club interview, I noticed the interviewee had added a condition after the key quote. I kept that condition in the video."
  ]),
  performance:field("音樂、表演與製作","設計與創意",[
    "用排練記錄分析表現","using rehearsal notes to analyse performance","同一段音樂排練了兩次，兩次跟不上節拍的位置都不同","A passage falls out of time in different places in two rehearsals","錄下相同的幾個小節，對照節拍位置","record the same bars and look for a shared difficulty","我排練時發現隊友一緊張就跳過一拍。我開慢少少節拍，叫大家由同一小節開始。","A teammate skipped a beat when rushed. I slowed the metronome and asked everyone to restart from the same bar."
  ],[
    "按演出限制調整作品","adapting a performance to practical constraints","彩排時才發現台上的同學聽不到後排的提示聲","A rehearsal reveals that performers on stage cannot hear a cue from the back","改用看得見的提示，再確認提示時機","test a visual cue and check the timing","我參加班表演時喺台上聽唔到提示聲，我哋改用手勢，再順一次入場時機。","During a class performance I could not hear the cue on stage, so we switched to a hand signal and rehearsed the entrance again."
  ]),
  sports:field("體育、運動與康樂","教育與照顧",[
    "觀察練習表現並調整難度","observing practice and adjusting difficulty","同一套訓練有人太易完成，有人開始冇耐就跟唔到","Some pupils complete a drill easily while others are struggling almost immediately","設兩個難度並觀察參加情況","offer two levels and observe participation","我帶隊練傳波時見有同學追唔切，就先縮短距離，等大家連續傳到三次再加難度。","When some pupils struggled to keep up in a passing drill, I shortened the distance and increased it after everyone could complete three passes."
  ],[
    "用合適指標觀察進展","choosing a suitable measure of progress","校隊只睇跑步用時，未有記低每次路線同天氣","A team compares running times without recording route or weather","先喺相近條件量度並保留其他觀察","measure under comparable conditions and retain other observations","我發現兩次跑步最快時間用咗唔同路線，之後用同一條路同同一個起點量度。","I noticed two running times came from different routes, then repeated the measurement with a common route and start point."
  ]),
  hospitality:field("酒店、旅遊與活動服務","商業與金融",[
    "按訪客需要改善服務流程","improving service around visitors' needs","開放日有訪客找不到無障礙入口，兩位工作人員給出不同的指示","Open day visitors cannot find the accessible entrance and get conflicting directions","沿實際路線走一次，再統一指示","walk the route and standardise the guidance","我做開放日義工時發現隊友指嘅𨋢未開。我試行另一條路，再叫大家用同一張地圖指路。","As an open day volunteer, I found the lift on our recommended route was closed. I tested a replacement route and shared one map with the team."
  ],[
    "處理供應有限時嘅現場安排","handling queues with limited resources","活動開始前半小時，兩條隊伍中有一條突然長了一倍","Half an hour before an event, one of two queues suddenly doubles in length","觀察哪個環節出現阻塞，再調配人手並告知等候時間","identify the bottleneck, then adjust staffing and communicate waiting time","我喺入場枱幫手時，見到多人擠住一部掃描器。我先分開查名同掃碼，再記低兩組嘅等候變化。","At an event desk, several people were waiting for one scanner. I separated name checks from scanning and compared how both queues moved."
  ]),
  law:field("法律、規則與公共決策","人文與社會科學",[
    "分辨規則文字同已知事實","distinguishing written rules from established facts","同一條比賽規則有兩個解讀，有人想即刻取消一隊資格","A contest rule has two interpretations and someone wants to disqualify a team immediately","先讀完整規則同確認已知事實","read the full rule and establish the facts first","班會活動有人話參賽者遲到，我先睇原本通知，發現寫咗兩個唔同報到時間。","When someone said a team was late, I checked the original notices and found two different check-in times."
  ],[
    "比較兩個解讀對各方嘅影響","comparing how two interpretations affect different people","新活動規則要求所有人用同一個軟件，但有人冇相容裝置","An activity requires one app, but some students do not have a compatible device","問清規則目的再比較可行安排","clarify the purpose before comparing feasible options","準備一次比賽，我提醒隊友有參加者裝唔到指定程式，佢哋要確保相同交件時間，於是考慮網頁途徑。","While planning a contest I pointed out some entrants could not install the app, and suggested considering web submission with the same deadline."
  ]),
  language:field("語文、翻譯與文學","人文與社會科學",[
    "按受眾同脈絡揀用詞","choosing words for the audience and context","開放日雙語指示有個詞直譯成另一個意思","A literal translation on a bilingual open day sign gives the wrong impression","先問讀者點理解，再核對上下文","ask how a reader understands it, then check the context","我幫班會譯活動名時，見英文同學以為可以即場入場。我改咗一句，講清楚要預先報名。","When translating a class notice, I found English readers thought they could walk in, so I wrote clearly that advance registration was required."
  ],[
    "用文本細節支持理解","using a textual detail to support interpretation","兩位同學對文章結尾有相反理解","Two classmates read the ending of a text differently","各自揀一句支持解讀再比較","choose one supporting sentence for each reading and compare","同學話故事主角改變咗態度，我翻睇結尾一個動作描寫，覺得有另一個解讀，於是引用嗰句問佢。","A classmate felt a character had changed their mind. I noticed an action in the ending that suggested another interpretation and discussed that line with them."
  ]),
  teaching:field("教育、教學與課程","教育與照顧",[
    "以學習者表現調整教法","adjusting instruction based on learner responses","補習小組同學背到步驟，但換個例子就唔識做","A study group can repeat the steps but cannot apply them to a new example","用一個新例子請同學解釋點揀步驟","ask pupils to explain their choice of steps in a new example","我幫同學溫書時，佢背到公式但揀錯數值。我叫佢自己指出題目邊句講嗰個數。","A classmate could repeat a formula but picked the wrong value. I asked them to identify the sentence supplying the value."
  ],[
    "設計一個檢查理解嘅小任務","designing a brief check for understanding","課後大家都話明白，但未有人自己試過","Everyone says they understand after a lesson, but no one has tried independently","設一個短例子俾每人自己試","give everyone a short problem to try independently","我帶同學整簡報時，先示範一次，再叫佢哋自己改一張圖嘅大小，先發現兩位未識鎖比例。","After demonstrating slide editing, I asked classmates to resize an image independently and found two who did not know how to lock its proportions."
  ]),
  humanities:field("歷史、政策與人文研究","人文與社會科學",[
    "核對不同來源嘅背景","checking the context of different sources","兩份校園口述記錄講同一件事，但兩位受訪者記得嘅次序唔同","Two school oral histories disagree about the sequence of the same event","核對記錄時間、位置同角度","compare the dates, positions and perspectives behind the accounts","我整理社區訪問時，兩位街坊對一間店何時搬遷有唔同記憶。我對照當年一張舊照片嘅日期再寫。","Two residents remembered a shop moving on different dates. I checked a dated photograph before writing about it."
  ],[
    "比較選擇對不同群體嘅影響","comparing how a choice affects different groups","社區活動改到週末，有學生方便咗，有兼職居民反而參加唔到","Moving a community event to the weekend helps some students but prevents some working residents from attending","先聽兩類參加者再比較可行時段","hear from both groups before comparing time slots","我籌備活動時以為星期六人人得閒，問多幾位先知有人要返兼職。我重新比較平日同週末嘅參與機會。","I assumed Saturdays suited everyone, then learned some students worked weekends. I compared who could participate on weekdays and weekends."
  ]),
  interdisciplinary:field("跨學科探究","綜合及跨學科",[
    "比較資料再作決定","comparing information before making decisions","一項校園改善建議有兩種做法，但目前只問咗一班同學","A school improvement proposal has two options based on feedback from only one class","先找一組未被聽到嘅使用者","start by finding a group whose views have not been heard","我做班會調查嗰次淨係收咗熟人嘅意見，後來問多一組同學，先知道佢哋遇到完全唔同嘅問題。","My first class survey reached only people I knew. Asking another group revealed a different issue."
  ],[
    "用一個細規模測試驗證想法","checking an idea with a small test","小組要向新同學介紹學校，現有資訊太多而且冇安排次序","A team needs to orient new pupils, but has too much unordered information","請一位新同學試跟流程再記低卡位","ask a new pupil to try the process and note where they get stuck","我幫新同學行校園時，發現我以為易認嘅入口佢見唔到，我改用一個大圖標再試一次。","While showing a new pupil around, I realised an entrance I thought was obvious was hard to spot. I tried using a large visual landmark."
  ]),
  retail:field("電子商務與零售營運","商業與金融",[
    "核對網店存貨同訂單","checking online stock against orders",
    "校園義賣網店仍顯示有存貨，攤位卻已售完同一款產品","A school charity shop still shows stock online after the stall sells the last item",
    "核對最後幾張網上訂單、攤位銷售時間和存貨紀錄","compare the latest online orders, stall sales times and stock records",
    "義賣時我發現有同學已經網上留貨。我將已留貨同可售數量分開，收檔時再核對。","At a charity sale, I separated online reservations from stock available at the stall and checked both totals at closing time."
  ],[
    "改善網上購物同取貨流程","improving online ordering and collection",
    "兩班同學在同一個網店訂購校服，其中一班查詢取貨地點的人特別多","Two classes ordered uniforms from the same online shop, but one class sent far more questions about where to collect them",
    "對照兩班收到的訂單確認訊息，再請同學找出取貨資料","compare the order confirmations and ask students from both classes to locate collection details",
    "我幫班會整理網店確認訊息，將取貨地點同日期放埋一行，再請同學試搵。","I put the collection point and date together in the class shop confirmation and asked classmates to find them."
  ]),
  animal:field("動物照護與觀察","醫療與健康",[
    "記錄動物嘅日常活動","recording everyday animal activity",
    "兩位義工對同一隻狗嘅活動量有唔同描述，一位朝早觀察，另一位黃昏觀察","Two volunteers describe the same dog differently, one after a morning visit and one after an evening visit",
    "比較觀察時段同實際記低嘅動作","compare the observation periods and the actions recorded",
    "我做動物觀察習作時，用時段同動作做記錄，讓組員可以逐項比較。","I logged times and actions in an animal observation project so other students could compare entries."
  ],[
    "交接寵物照護紀錄","handing over pet care records",
    "寵物中心嘅交更表記低兩次散步，但兩項紀錄嘅時間同負責人完全一樣","A pet centre log lists two walks with identical timestamps and volunteers",
    "先核對原始紀錄，再向當值義工確認","check the original entries and confirm them with the volunteer on duty",
    "小組模擬交更時，我為每次活動加上獨立編號，方便核對重複紀錄。","In a simulated handover I gave each activity a unique number so the group could spot duplicates."
  ]),
};

// The same fine-grained subject drives the catalogue, base questions and applied
// cases. Only distinguish specialisms inside that subject (e.g. sea vs air).
const profiles = {
  "幼兒及特殊教育":[fields.earlyYears,"education"],
  "教育及教師培訓":[fields.teaching,"education"],
  "體育、運動及康樂":[fields.sports,"sports"],
  "社會工作及社區服務":[fields.community,"community"],

  "牙科及口腔健康":[fields.health,"dental"],
  "護理及助產":[fields.nursing,"nursing"],
  "復康、視光及放射":[fields.health,"rehab"],
  "藥劑及中醫藥":[fields.pharmacy,"pharmacy"],
  "醫療化驗及生物醫學":[fields.pharmacy,"lab"],
  "醫學及獸醫":[fields.health,"clinical"],
  "公共衞生及健康服務":[fields.health,"publicHealth"],

  "會計及審計":[fields.accounting,"accounting"],
  "金融科技":[fields.finance,"fintech"],
  "金融、經濟及保險":[fields.finance,"finance"],
  "人力資源及人才管理":[fields.business,"business"],
  "商業管理及創業":[fields.business,"business"],
  "市場、廣告及公共關係":[fields.marketing,"marketing"],
  "電子商務及零售":[fields.retail,"retail"],

  "遊戲及互動科技":[fields.computing,"games"],
  "網絡安全及雲端":[fields.computing,"computing"],
  "電腦科學及軟件工程":[fields.computing,"computing"],
  "資訊系統及資訊科技":[fields.computing,"computing"],
  "人工智能及數據科學":[fields.data,"data"],

  "工程學及綜合工程":[fields.engineering,"engineering"],
  "生物醫學工程":[fields.engineering,"engineering"],
  "土木及結構工程":[fields.engineering,"engineering"],
  "建造及屋宇裝備":[fields.engineering,"engineering"],
  "電機、電子及電腦工程":[fields.engineering,"engineering"],
  "機械、汽車及機電工程":[fields.engineering,"engineering"],
  "環境及能源工程":[fields.engineering,"environment"],
  "工業工程、製造及機械人":[fields.engineering,"engineering"],
  "材料、化工及生物工程":[fields.engineering,"lab"],
  "航空及海事工程":[fields.engineering,"engineering"],
  "職業安全及應急管理":[fields.engineering,"safety"],
  "測量、地產及物業管理":[fields.engineering,"property"],
  "建築、園境及城市規劃":[fields.engineering,"architecture"],

  "食品及營養科學":[fields.food,"food"],
  "數學及統計":[fields.data,"data"],
  "環境、地理及保育":[fields.environment,"environment"],
  "生命科學及生物科技":[fields.science,"lab"],
  "化學、物理及實驗科學":[fields.science,"lab"],
  "綜合理科及科研":[fields.science,"lab"],

  "物流及供應鏈":[fields.transport,"logistics"],
  "航空及海運營運":[fields.transport,"aviation"],
  "款待、旅遊及活動管理":[fields.hospitality,"hospitality"],
  "餐飲、廚藝及烘焙":[fields.food,"food"],

  "時裝及形象設計":[fields.design,"design"],
  "遊戲設計及動畫":[fields.design,"games"],
  "視覺、產品及室內設計":[fields.design,"design"],
  "新聞、傳理及數碼媒體":[fields.media,"media"],
  "音樂、戲劇及表演":[fields.performance,"performance"],

  "法律及司法":[fields.law,"law"],
  "心理及輔導":[fields.psychology,"psychology"],
  "翻譯、語言及文學":[fields.language,"language"],
  "政治、公共政策及國際研究":[fields.humanities,"humanities"],
  "歷史、哲學及文化研究":[fields.humanities,"humanities"],
  "社會學、人類學及社會研究":[fields.humanities,"humanities"],
  "人文及綜合文科":[fields.humanities,"humanities"],
  "跨學科及通識":[fields.interdisciplinary,"general"],
};

function profile(course,subject) {
  const title = course.title || course.englishTitle;
  switch (subject) {
    case "醫學及獸醫":
      if (/獸醫|寵物|veterinar|animal care|pet care/iu.test(title)) return [fields.animal,"animal"];
      break;
    case "復康、視光及放射":
      if (/放射|視光|聽力|言語|醫療影像|radiograph|optometry|audiology|speech|medical imaging/iu.test(title)) return [fields.health,"clinical"];
      break;
    case "航空及海運營運":
      if (/航運|海運|海事|shipping|maritime/iu.test(title)) return [fields.transport,"logistics"];
      break;
    case "工業工程、製造及機械人":
    case "機械、汽車及機電工程":
      if (/汽車|electric vehicle|automotive/iu.test(title)) return [fields.engineering,"vehicles"];
      if (/機[械器]人|自動化|robot|automation|mechatronic/iu.test(title)) return [fields.engineering,"robots"];
      break;
  }
  return profiles[subject] ?? profiles["跨學科及通識"];
}

export function studyField(course, subject = catalogueSubject(course).subject) {
  const [base, caseKey] = profile(course,subject);
  return {...base,caseKey};
}
