import { studyField } from './study-fields.js';

// These original practice situations do not describe official syllabuses.
const subjectCases = {
  property:[
    ["樓宇巡查與維修排序","building inspections and maintenance priorities"],
    ["大廈管理處收到兩宗投訴：走廊地面積水，同一層的升降機等候時間延長","A building office receives two complaints: water on a corridor floor and longer lift waits on the same floor"],
    ["記錄積水位置及範圍，按即時風險排定巡查次序","record the location and extent of the water and prioritise inspections by immediate risk"]],
  architecture:[
    ["空間動線與設計","circulation and spatial design"],
    ["一個社區中心的入口同時用作排隊及通往升降機；下雨時人流在簷篷下交叉","A community centre entrance serves both the queue and lift access; in the rain, the two routes cross under the canopy"],
    ["畫出兩條人流路線，標記交叉位置，再比較清楚分流後的路線","map both routes, mark where they cross, and compare them with a separated layout"]],
  nursing:[
    ["模擬護理交接","handover in nursing simulation"],
    ["兩位同學為模擬護理交接準備記錄，同一位服務使用者的覆診時間在兩份表上不一致","Two students preparing a simulated nursing handover find different follow-up times for the same client on two forms"],
    ["核對原始通知，分開標示已確認及尚待核實的資料","check the original notice and mark confirmed and unverified information separately"]],
  clinical:[
    ["臨床指示與觀察記錄","clinical instructions and observation notes"],
    ["模擬實習中，有參加者未聽清楚指示；同伴卻把未完成的步驟記成能力不足","In a simulated placement, a participant misses part of the instructions, but a peer records the incomplete task as a lack of ability"],
    ["重述指示並請參加者覆述，分開記錄觀察和推斷","repeat the instructions, ask the participant to restate them, and separate observation from interpretation"]],
  rehab:[
    ["比較活動表現與記錄限制","comparing activity performance and documenting limitations"],
    ["兩次模擬活動用同一條路線記錄完成時間，但第二次換了一種指示方法，起點亦改了","Two simulated activities time the same route, but the second uses new instructions and a different starting point"],
    ["先統一計時起點及終點，再比較指示方法","standardise the start and finish points before comparing the instructions"]],
  dental:[
    ["口腔健康資訊與理解確認","communicating oral health information and checking understanding"],
    ["小組設計口腔健康單張，讀者看得懂插圖，但對清潔步驟的文字次序有不同理解","A group designs an oral-health leaflet; readers understand the drawings but disagree about the order described in the instructions"],
    ["請讀者按單張整理步驟，再修改最常被理解錯的部分","ask readers to put the steps in order using the leaflet, then revise the most confusing part"]],
  publicHealth:[
    ["解讀社區健康資料","interpreting community health data"],
    ["兩區都增加了健康講座，但一份表用參加人次，另一份表用實際參加人數","Two districts expanded their health talks, but one table counts visits while the other counts unique attendees"],
    ["先核對計數單位，再按相同口徑比較覆蓋範圍","check the counting units and use the same measure before comparing reach"]],
  pharmacy:[
    ["標籤核對與記錄追溯","verification of labels and traceable records"],
    ["模擬藥房有兩個外觀相近的訓練樣本；其中一個標籤與領取紀錄不一致","A simulated pharmacy has two training samples that look alike; one label disagrees with the issue log"],
    ["暫停使用訓練樣本，逐項對照編號、標籤和領取紀錄","set the training sample aside and reconcile its identifier, label and issue log"]],
  animal:[
    ["動物照護觀察紀錄","observation records in animal care"],
    ["兩位同學在模擬照護個案中對同一隻寵物的活動狀況有相反描述，但記錄的時段不同","In an animal-care exercise, two students describe the same pet's activity differently, but their observations were made at different times"],
    ["先列出觀察時段和可見行為，再按相同時段收集紀錄","list the observation times and visible behaviours, then gather records at comparable times"]],
  accounting:[
    ["財務記錄核對","reconciling financial records"],
    ["班會活動的結算表顯示有盈餘，但一筆訂金被記了兩次，另有一張運費單未入帳","A class event appears to have made a surplus, but a deposit appears twice and a delivery invoice is missing"],
    ["按收據編號核對入帳記錄，再重新計算活動結餘","reconcile the entries against receipt numbers and recalculate the balance"]],
  fintech:[
    ["金融資料與測試假設","financial data and test assumptions"],
    ["學生做了記帳工具；有人說它令報銷更快，但測試只用了整齊的電子收據","Students build an expense tool and claim it speeds up reimbursement, but the test used only clean digital receipts"],
    ["用相同任務加入手寫及資料不全的樣本，再比較處理時間和出錯率","test the same task with handwritten and incomplete examples, then compare time and errors"]],
  finance:[
    ["風險情境與決策","risk scenarios and decisions"],
    ["兩個活動供應商總價相同；其中一家可延期付款，另一家容許在活動取消時退回部分訂金","Two event suppliers quote the same total price; one offers later payment, while the other returns part of the deposit if the event is cancelled"],
    ["分開比較正常舉行和取消兩種情境的現金支出","compare cash outlays separately for the event going ahead and for cancellation"]],
  retail:[
    ["網上購物流程與數據","online purchasing journeys and data"],
    ["網店的產品頁有更多人瀏覽，結帳數目卻下降；同一週加入了新的送貨選項","More people visit a shop's product page but fewer complete checkout, in the same week that a new delivery option appears"],
    ["查看瀏覽、加入購物車和付款各步的人數，找出差異最大的環節","compare counts for viewing, adding to cart and paying to find the biggest change"]],
  marketing:[
    ["受眾研究與訊息設計","audience research and message design"],
    ["一項社區活動的宣傳有兩個版本；其中一個瀏覽量較高，另一個帶來更多查詢，兩者發布時間不同","Two versions of a community event announcement have different results: one has more views, the other more enquiries, and they ran at different times"],
    ["先按相近發布時段比較，再用受眾要完成的行動選擇指標","compare equivalent posting times and pick a measure tied to what the audience should do"]],
  games:[
    ["互動原型與試玩","interactive prototypes and playtesting"],
    ["兩名試玩者都走不到下一關，一個沒有發現提示，另一個看到提示卻理解錯目標","Two playtesters cannot reach the next level: one misses the hint and the other sees it but misreads the objective"],
    ["分開記錄提示何時被看到和玩家採取的動作，再分別驗證展示位置及文字","record when the hint is noticed and what action follows, then test its placement and wording separately"]],
  robots:[
    ["感應記錄與原型測試","sensor observations and prototype testing"],
    ["一個教學用機械人同時在光亮和較暗的走廊偏離路線，兩段地面材質也不同","A teaching robot drifts in both a bright corridor and a dim one, and the floor surfaces differ too"],
    ["每次只改燈光或地面其中一項，用同一路線記錄偏離位置","change lighting or surface one at a time and log drift on the same route"]],
  vehicles:[
    ["電動車測試與能耗資料","electric vehicle testing and energy data"],
    ["兩次電動車模型試跑的電量跌幅不同，但負載和路線長度都變了","Two runs of a model electric vehicle use different amounts of energy, but both load and route length changed"],
    ["先固定路線和量度方法，再比較兩種負載","fix the route and measuring method before comparing the two loads"]],
  data:[
    ["抽樣偏差與模型評估","sampling bias and model evaluation"],
    ["模型對早上收集的紀錄判斷準確，但下午收集的例子經常判斷錯誤","A model performs well on records collected in the morning but often fails on afternoon examples"],
    ["按收集時段拆開評估，檢查各組樣本數量和錯誤類型","evaluate separately by collection time and check sample counts and error types for each group"]],
  computing:[
    ["軟件需求與可用性測試","software requirements and usability testing"],
    ["學校借用系統顯示送出成功，卻沒有說明申請是否已獲批准，測試同學因此以為已可取用物品","A school booking tool says a request was submitted but gives no approval status, so testers assume they can collect the equipment"],
    ["定清楚送出及批准兩種狀態，請同學用同一任務分辨兩者","define distinct submission and approval states and test whether pupils can tell them apart in the same task"]],
  logistics:[
    ["運輸時效與交接紀錄","transport lead times and handover records"],
    ["兩條送貨路線的平均時間相同，但其中一條常在最後交接點超時","Two delivery routes have the same average time, but one often runs late at the final handover"],
    ["把各站到達和交接時間分開記錄，比較逾時次數及原因","record arrival and handover times separately at each stop and compare how often and why delays occur"]],
  aviation:[
    ["客運流程與訊息協調","passenger operations and coordination of information"],
    ["機場服務模擬中，櫃檯和告示板對登機閘口的更新時間不同，旅客已開始排隊","In an airport service simulation, the counter and display show different update times for the gate, and passengers are already queuing"],
    ["先確認哪個渠道提供已核實的消息，再一致通知等候旅客","identify the verified information source, then communicate the same update to waiting passengers"]],
  environment:[
    ["環境採樣與比較","environmental sampling and comparison"],
    ["兩組同學比較街道溫度，一組只在中午量度，另一組多在樹蔭下量度","Two groups compare street temperatures; one measures only at noon and the other mostly in the shade"],
    ["為時段及遮蔭各設一致的量度安排，再解釋比較的限制","use comparable times and shade conditions and explain what the comparison can establish"]],
  lab:[
    ["實驗量度及樣本紀錄","experimental measurement and sample records"],
    ["兩組用相同方法量度，卻得到不同結果；一組沒有記下樣本的保存時間","Two groups use the same measurement procedure but get different results; one group did not log how long its samples were stored"],
    ["先對照樣本及保存紀錄，再以相同條件安排可重複的測試","check sample and storage logs, then arrange a repeatable test with the same conditions"]],
  safety:[
    ["場地風險與通報","site risk and incident reporting"],
    ["場地活動模擬中，出口路線被移動的物資阻礙，報告卻只有照片而沒有位置和時間","In an event simulation, relocated equipment blocks an exit route, but the report contains only a photograph without a location or time"],
    ["補記地點和時間，將即時處理及後續通報分開","record location and time, and distinguish immediate action from follow-up reporting"]],
  hospitality:[
    ["前線服務與分流","front-line service and queue management"],
    ["酒店服務模擬中，團體同散客同時抵達；一條隊混合了只需領房卡和仍需登記的住客","In a hotel simulation, a tour group and individual guests arrive together; one queue mixes guests collecting keys with those still checking in"],
    ["分清兩類住客未完成的步驟，再比較分流前後的等候時間","identify the remaining steps for each type of guest and compare waiting times before and after separating them"]],
  food:[
    ["食品標記與製作紀錄","food labelling and production records"],
    ["兩批小食外觀相同，其中一批換了配料，製作紀錄卻沿用舊版本","Two batches look alike but one uses a different ingredient, while the production log still shows the old version"],
    ["逐批核對配料與標記，保留可以追溯的版本紀錄","check ingredients and labels batch by batch and keep a traceable version history"]],
  education:[
    ["學習活動及形成性評估","learning activities and formative assessment"],
    ["同一活動有兩位學生做錯，一位誤解題目，另一位能覆述要求但漏了一個步驟","Two pupils make a mistake in the same activity: one misunderstands the task and the other can restate it but misses a step"],
    ["請兩人解釋自己的第一步，再分開處理指示和練習需要","ask each pupil to explain their first step and address instructions and practice needs separately"]],
  psychology:[
    ["行為觀察與推論","behavioural observation and interpretation"],
    ["導師收到兩份觀察紀錄，一份形容參加者不合作，另一份記下他只在活動後半段沒有說話","An instructor receives two notes: one calls a participant uncooperative; the other records that they stopped speaking in the second half"],
    ["先將可觀察的行為同解釋分開，再找出尚欠的背景資料","separate observable behaviour from interpretation and identify missing context"]],
  community:[
    ["服務可及性與需要評估","service access and needs assessment"],
    ["一個社區支援活動網上報名率低，但街站收到不少紙本查詢","A community support programme sees low online registration but many paper enquiries at a street booth"],
    ["分開了解數碼報名障礙及活動需要，再比較不同報名途徑","distinguish barriers to online registration from demand for the activity, then compare the available sign-up routes"]],
  media:[
    ["來源核實與編輯判斷","source verification and editorial judgement"],
    ["兩個社交媒體片段對同一校園活動的安排有相反描述，其中一段只剪出結尾幾秒","Two social media clips describe the same school event differently; one contains only the final few seconds"],
    ["找回完整來源和時間，再分開列明已核實和未核實的說法","find the full sources and timestamps and separate verified claims from unverified ones"]],
  language:[
    ["語境、措辭與受眾","context, wording and audience"],
    ["給新生的雙語通知中，兩種語言對提交期限的表述不同，讀者因此理解為兩個日期","Two versions of a bilingual notice give different wording for a deadline, so readers think there are two dates"],
    ["核對原意和受眾需要，再用可直接核實的日期及時間改寫","verify the original intention and audience needs, then state the exact date and time"]],
  law:[
    ["規則詮釋與事實核對","interpreting rules against the facts"],
    ["學生團體的場地守則對外借有一般限制，但另一份通知提到某些活動可以申請例外","A student venue has a general restriction on outside bookings, while a separate notice says some events may request an exception"],
    ["找出規則、例外條件和個案事實，再指出仍須向誰核實","identify the rule, exception criteria and facts, then say who should verify any uncertainty"]],
  humanities:[
    ["比較不同來源的公共資料","comparing sources of public information"],
    ["兩份文件對一項地區措施的結果有相反描述，分別由推行單位和一個居民組織撰寫","Two documents describe the outcome of a district policy differently; one comes from the implementing body and one from a residents' group"],
    ["比較用途、資料範圍和成文時間，再找可獨立核對的記錄","compare purpose, coverage and date, then look for a record that can be checked independently"]],
  performance:[
    ["排練紀錄與製作決策","rehearsal notes and production decisions"],
    ["同一段演出在兩次排練的評語不同，一次更改了場地，另一次也換了收音位置","Two rehearsals of the same performance get different feedback; the venue changed and the microphone position changed too"],
    ["先分開比較場地和收音位置，再用固定方法記錄重試","compare venue and microphone placement separately and record a repeat under consistent conditions"]],
  sports:[
    ["活動設計與表現紀錄","activity design and performance records"],
    ["兩組參加者的練習完成時間差異很大，但其中一組拿到較詳細的示範","Two activity groups record very different completion times, but one group received a more detailed demonstration"],
    ["統一示範和記錄方式，再比較完成率及參加者遇到的障礙","standardise the demonstration and recording, then compare completion and the barriers participants encounter"]],
  engineering:[
    ["工程設計限制與原型記錄","engineering constraints and prototype records"],
    ["兩組提交同一規格下做出的原型，一組較易裝嵌，另一組重複使用後較少鬆脫","Two prototypes meet the same brief: one is easier to assemble and the other loosens less after repeated use"],
    ["把裝嵌時間和重複使用的結果分開記錄，再按用途比較","record assembly time and the results of repeated use separately, then compare against the intended use"]],
  design:[
    ["設計簡報、原型與使用測試","design briefs, prototypes and user testing"],
    ["小組設計了兩個原型；同學喜歡第一款的外觀，但用第二款更容易完成指定任務","A group has two prototypes: classmates prefer the look of the first but complete the intended task more easily with the second"],
    ["分開記錄外觀評價和任務完成情況，再回到設計簡報決定取捨","record appearance preferences separately from task completion and use the brief to decide what to prioritise"]],
  business:[
    ["營運資源與服務表現","operational resources and service performance"],
    ["一個社團增加了活動名額，收入預算看似改善，但報到流程出現較多錯漏","A club opens more places and its forecast income improves, but more mistakes occur during registration"],
    ["把收入、所需人手和錯漏紀錄一併核對，再比較可行的安排","check income, staffing and error records together before comparing feasible arrangements"]],
  general:[
    ["跨學科資料比較","comparing evidence across disciplines"],
    ["研究校園空間時，一組同學用人流數字評估需要，另一組用訪談了解使用者感受，結論不同","While studying a campus space, a team counting visitors and a team interviewing them draw different conclusions"],
    ["對照觀察時段及訪談對象，再列出兩種資料各自能回答的問題","compare observation times and interview participants, then identify what each source can answer"]],
};

export function appliedCase(course, fallback, field = studyField(course)) {
  const entry = subjectCases[field.caseKey];
  if (!entry) return fallback;
  const [area,example,step] = entry;
  return {area,case:example,step};
}

export function appliedContexts(course,subject) {
  const field = studyField(course,subject);
  const situation = appliedCase(course,field.contexts[0],field);
  // Use both base situations and the applied one for three distinct projects.
  return [field.contexts[0], situation, field.contexts[1]].map(project => ({situation,project}));
}
