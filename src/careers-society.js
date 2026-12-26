// Occupational examples are independent of admissions data. A career can
// require further training even when a course has a closely related name.
const sectors = {
  1:"物流及貿易",4:"創新科技",5:"媒體及出版",6:"銀行及金融",8:"會計",
  10:"市場推廣及公關",11:"法律",12:"設計",13:"行政及人力資源",
  15:"公共行政",16:"教育及培訓",17:"社會及公共服務",18:"醫療護理",19:"娛樂及藝術",20:"服務及零售業"
};
const references = {
  audit:["會計及財務匯報局 · 執業證書及核數工作","https://www.afrc.org.hk/zh-hk/key-functions/registration/cpa-practising"],
  JS1062:["大學聯招 · 城大法律與會計雙學位","https://www.jupas.edu.hk/tc/programme/cityuhk/JS1062/"],
  JS1063:["大學聯招 · 城大法律與計算機科學雙學位","https://www.jupas.edu.hk/tc/programme/cityuhk/JS1063/"],
  JS1123:["大學聯招 · 城大犯罪科學與法律雙學位","https://www.jupas.edu.hk/tc/programme/cityuhk/JS1123/"],
  JS3223:["大學聯招 · 理大數據科學及人工智能組合課程","https://www.jupas.edu.hk/tc/programme/polyu/JS3223/"],
  JS4386:["大學聯招 · 中大學習設計與科技","https://www.jupas.edu.hk/tc/programme/cuhk/JS4386/"],
  cpa:["香港會計師公會 · 專業資格課程","https://www.hkicpa.org.hk/en/Become-a-Hong-Kong-CPA/Qualification-Programme"],
  justice:["懲教署 · 職位簡介","https://www.csd.gov.hk/tc_chi/recruit/postdetails/postdetails.html"],
  police:["香港警務處 · 警員招募","https://www.police.gov.hk/ppp_tc/15_recruit/pc.html"],
  clinical:["香港大學 · 臨床心理學專業訓練","https://psychology.hku.hk/master-of-social-sciences-in-the-field-of-clinical-psychology/"],
  forensic:["香港樹仁大學 · 法證及偵緝心理學","https://findyourtype.hksyu.edu/courses/ifip/"],
  society:["香港中文大學 · 社會學畢業生出路","https://www.soc.cuhk.edu.hk/undergraduate/career/career-path/"],
  language:["香港浸會大學 · 翻譯及傳譯畢業生分享","https://tiis.hkbu.edu.hk/en/study/undergraduate/our-graduates.html"]
};
function profile(field,roles,skill,refs) {
  const sources=refs.map(key=>references[key] ?? [
    "教育局 · "+sectors[key],"https://lifeplanning.edb.gov.hk/tc/career/career-information/"+key+".html"
  ]);
  return {field,roles,skill,sources};
}
const role=(title,aliases,task,gated=false)=>({title,aliases:aliases.split("|"),task,gated});
const project=role("項目統籌員","Project Coordinator|項目助理","把工作分成有期限的小項，逐項跟進進度並通知受影響的同事。");
const operations=role("營運助理","Operations Assistant|營運文員","整理每日訂單和輪值紀錄，找出需要增派人手的時段。");
const buyer=role("採購員","Purchasing Officer|Buyer|採購助理","比較供應商的報價、樣本和交貨期，跟進訂單。");
const data=role("數據分析師","Data Analyst|數據分析員|資料分析師","核對數據定義，製作圖表並解釋異常變化。");
const research=role("研究助理","Research Assistant|研究員","按研究問題整理文獻和數據，記錄資料來源和限制。");
const market=role("市場研究助理","Market Research Assistant|市調員","整理問卷和訪談，比較不同客群選擇產品的原因。");
const marketing=role("數碼營銷主任","Digital Marketing Executive|數碼市場推廣|市場推廣主任","規劃不同平台的宣傳內容，按瀏覽和報名數據調整推廣方式。");
const pr=role("公共關係主任","Public Relations Officer|PR Officer|公關","撰寫新聞稿，核實機構資料並安排傳媒訪問。");
const events=role("活動統籌員","Event Coordinator|活動策劃","安排場地、工作人員和活動流程，預備應變方案。");
const copy=role("廣告撰稿員","Copywriter|文案|廣告文案","按宣傳對象試寫不同標題，核對文案中的產品資料。");
const compliance=role("合規助理","Compliance Assistant|合規專員","逐項核對內部程序和文件，列出需要補交的資料。");
const risk=role("風險分析員","Risk Analyst|風險管理分析師","比較不同假設下的損失範圍，記錄估算的限制。");
const finance=role("財務分析員","Financial Analyst|金融分析師|金融分析員","對照收支預算和實際表現，找出差額較大的項目。");
const hr=role("人力資源助理","Human Resources Assistant|HR Assistant|人事助理","安排招聘和入職流程，核對職位要求與申請資料。");
const training=role("培訓統籌員","Training Coordinator|培訓助理","收集員工學習需要，安排工作坊並跟進學員意見。");
const community=role("社區幹事","Community Organizer|Community Worker|社區工作員","了解居民對服務的需要，協調地區團體舉辦活動。");
const policy=role("政策研究助理","Policy Research Assistant|政策分析員","整理諮詢文件及公開統計，比較方案對不同群體的影響。");
const editor=role("編輯","Editor|出版編輯|文字編輯","核對稿件中的日期、引文和出處，調整段落方便讀者理解。");
const translator=role("翻譯員","Translator|翻譯|筆譯員","按原文意思和讀者需要翻譯文件，對照專有名詞和數字。");
const comms=role("企業傳訊助理","Corporate Communications Assistant|企業傳訊","把機構消息整理成通告、簡報及網站內容。");
const translation=profile("翻譯、傳譯及跨文化傳意",[translator,
  role("傳譯員","Interpreter|口譯員","在會議或活動中聆聽發言，準確地以另一種語言轉達意思。"),comms],
  "把學校活動通告譯成另一種語言，請同學只看譯文說出集合時間、地點和報名方法。",[5,"language"]);
const crime=profile("犯罪研究、執法及更生服務",[
  role("犯罪研究助理","Criminology Research Assistant|犯罪分析員","整理匿名統計及研究文獻，分析不同地區的罪案趨勢。"),
  role("警員","Police Constable|Police Officer|警察","在前線巡邏、處理市民求助並記錄事故經過。",true),
  role("二級懲教助理","Assistant Officer II|懲教助理","在院所內當值，照顧在囚人士的日常需要並維持秩序。",true)],
  "找兩區公開罪案數據，分別比較宗數和每萬人比率，解釋為何兩種排名可以不同。",["police","justice","society"]);
const sustainability=profile("可持續發展與企業報告",[
  role("環境、社會及管治分析員","ESG Analyst|可持續發展分析師","核對企業披露的能耗和排放數據，標明統計口徑的轉變。"),policy,project],
  "選一份企業可持續發展報告，找出一項減排目標，核對它的基準年份和單位。",[6,15]);

const accountant=role("會計師","Certified Public Accountant|CPA|Accountant|註冊會計師","編製及分析財務報表，解釋會計處理如何影響業績。",true);
const fintech=role("金融科技開發員","FinTech Developer|金融科技程式員","為金融服務編寫及測試程式，處理操作失敗時的提示。");
const aiEngineer=role("人工智能工程師","AI Engineer|Machine Learning Engineer|機器學習工程師|AI 工程師","按應用需要比較模型結果，找出容易出錯的輸入並測試改良方法。");
function business({subject,title,code,level}) {
  if (code==="JS3223") return profile("數據科學、人工智能及金融科技（視乎主修）",[aiEngineer,
    role("數據科學家","Data Scientist|資料科學家","整理數據並建立預測模型，用未參與建模的例子檢查準確程度。"),fintech],
    "用模擬交易表比較兩種重複付款判斷規則，數出各自誤報和漏報的次數。",["JS3223",4,6]);
  if (/紀律服務/.test(title)) return crime;
  if (/可持續發展|綠色金融/.test(title)) return sustainability;
  if (/社會數據科學/.test(title)) return socialData;
  if (/語言及企業傳訊|跨語傳意/.test(title)) return translation;
  if (/企業管治與合規/.test(title)) return profile("企業管治與合規",[compliance,
    role("公司秘書助理","Company Secretarial Assistant|公司秘書文員","整理公司紀錄、會議議程及需要跟進的決議。"),project],
    "按一份模擬會議紀錄整理決議清單，列出負責人、完成期限及待確認的細節。",[13,11]);
  if (/咖啡|葡萄酒|食品健康/.test(title)) {
    const specialist=title.includes("咖啡")?role("咖啡師","Barista|咖啡調配員","按訂單調製飲品，記錄配方和出品差異。"):
      title.includes("葡萄酒")?role("飲品採購助理","Beverage Buying Assistant|飲品採購","核對供應商產品資料、庫存和到貨日期。"):
      role("食品產品開發助理","Food Product Development Assistant|食品研發助理","整理試製紀錄，比較不同包裝和份量的用家意見。");
    return profile("食品及飲品業務",[specialist,operations,marketing],
      "為學校活動擬訂飲品供應表，按預計人數、每箱數量及剩餘存貨估算訂貨量。",[20,10]);
  }
  if (/國際商業|環球商業|全球商業|營運管理|供應鏈/.test(title)) return profile("國際貿易與營運",[buyer,operations,
    role("船務文員","Shipping Clerk|船務助理","核對出貨單據、運送日期及貨物數量，通知客戶交貨安排。")],
    "比較兩份模擬報價，把運費和交貨日也列入表內，說明你會選哪一家。",[1,13]);
  if (/新聞/.test(title)) return journalism;
  if (/全球娛樂/.test(title)) return artsAdmin;
  if (/數碼商業/.test(title)||subject==="電子商務及零售") return profile("網店與零售營運",[
    role("電子商務助理","E-commerce Assistant|網店營運|電商","維護商品資料，核對網店訂單、存貨和退換紀錄。"),marketing,buyer],
    "為班會義賣設計一張商品頁，請同學找出價格、領取方法和退換安排。",[20,10]);
  switch (subject) {
    case "會計及審計": return profile("會計、審計與財務報告",[
      level==="學士"?
        role("核數師","Auditor|External Auditor|審計師","獨立審核財務報表及相關證據，在符合執業要求後就報表發表審計意見。",true):
        role("會計文員","Accounts Clerk|Accounting Assistant|會計助理","把收據和付款記錄入帳，對照銀行月結單找出差額。"),
      role("核數助理","Audit Assistant|審計助理","抽查單據與帳目是否相符，整理需要進一步核實的項目。"),
      accountant],
      "把模擬班費收支表與收據逐一配對，找出一筆重複入帳和一筆遺漏的交易。",[8,"cpa","audit"]);
    case "金融科技": return profile("金融科技與數碼服務",[
      fintech,data,
      role("業務分析員","Business Analyst|商業分析師","訪問用戶，把服務流程和系統要求整理成測試情境。")],
      "畫一個模擬付款流程，分別寫出成功、逾時和重複按鍵時應顯示的訊息。",[4,6]);
    case "金融、經濟及保險":
      if (/保險|精算/.test(title)) return profile("精算與保險營運",[
        role("精算師","Actuary|精算專業人員","用統計模型估算未來賠付和長期風險，向團隊解釋計算假設。",true),
        role("核保助理","Underwriting Assistant|核保員","整理投保文件，按核對清單標出缺漏和需覆核的資料。"),risk],
        "用兩組虛構的行李損失次數和平均金額，估算每百次旅程的總損失並說明局限。",[6]);
      if (/經濟/.test(title)) return profile("經濟研究與市場分析",[
        role("經濟研究助理","Economic Research Assistant|經濟研究員","整理物價、就業等時間序列，標註數據修訂及季節因素。"),data,policy],
        "從政府統計找出同一月份的按月及按年物價變動，分別解釋兩個比較基準。",[6,15]);
      if (/風險|計量|量化/.test(title)) return profile("量化金融及風險分析",[risk,data,finance],
        "用兩組平均數相同、波動幅度不同的模擬數據畫折線圖，說明平均數沒有反映甚麼。",[6,4]);
      return profile("銀行與財務分析",[finance,
        role("銀行營運助理","Banking Operations Assistant|銀行文員","核對交易紀錄與表格，把未能對帳的項目交予同事覆核。"),risk],
        "用模擬小店的收支表，找出收入增加但結餘減少的月份，說明兩個可能原因。",[6,8]);
    case "人力資源及人才管理": return profile("招聘與人才發展",[hr,training,
      role("招聘顧問","Recruitment Consultant|獵頭顧問","了解僱主需要，按工作內容配對求職者並協調面試。")],
      "為校園大使寫三項具體職責，為每項職責設計一道能讓同學舉例的面試題。",[13]);
    case "市場、廣告及公共關係":
      if (/公關|公共關係|企業傳訊/.test(title)) return profile("公共關係與活動策劃",[pr,events,comms],
        "為一場因雨改期的校際比賽寫通知，請同學核對新日期、場地和查詢方法。",[10,5]);
      if (/廣告/.test(title)) return profile("廣告創作與品牌傳播",[copy,graphic,marketing],
        "把同一項校園活動分別寫成海報標題和社交平台短文，解釋用字的分別。",[10,12]);
      return profile("市場推廣與消費者研究",[marketing,market,events],
        "為同一場開放日擬兩個宣傳標題，請五位同學選擇並記下理由。",[10]);
    default: return profile("企業管理及業務發展",[operations,project,
      role("業務發展助理","Business Development Assistant|業務拓展助理","比較潛在合作夥伴的服務，整理合作建議並跟進回覆。")],
      "為班會攤位編一張人手和物資表，說明人流突然增加時會先調動哪項資源。",[13,10]);
  }
}

const graphic=role("平面設計師","Graphic Designer|設計師|視覺設計師","編排圖像、字體和色彩，測試海報及手機版面的可讀性。");
const illustration=role("插畫師","Illustrator|插畫家","根據文字內容繪製草圖，與編輯確認構圖後完成插畫。");
const web=role("網頁設計師","Web Designer|UI Designer|介面設計師","設計網站導覽和版面，在不同屏幕上測試操作。");
const exhibit=role("展覽設計師","Exhibition Designer|展場設計師","按展品大小、燈光和人流安排展場平面圖。");
const gallery=role("畫廊助理","Gallery Assistant|展覽助理","整理展品清單、作品標籤和參觀資料，協助布展。");
const producer=role("製作助理","Production Assistant|製作組助理","整理拍攝或排練時間表，核對場地、器材和人員安排。");
const video=role("影片剪接師","Video Editor|剪接師|剪輯師","挑選鏡頭，把畫面、聲音及字幕剪接成連貫的短片。");
const camera=role("攝影師","Photographer|Videographer|攝像師","按拍攝目的調整燈光、構圖和鏡頭，記錄人物或活動。");
const artist=role("動畫師","Animator|動畫設計師","根據分鏡安排角色的動作、表情和節奏，檢查畫面是否流暢。");
const stage=role("舞台監督助理","Assistant Stage Manager|舞台助理","按提示表跟進演員出場、道具位置和轉場時間。");
const journalism=profile("新聞採訪與出版",[
  role("新聞記者","Journalist|Reporter|記者","採訪不同持份者，交叉核實資料後撰寫報道。"),editor,camera],
  "用校報角度為一項校園改動寫導言，列出要向校方和同學分別查證的問題。",[5]);
const artsAdmin=profile("文化藝術與展演管理",[gallery,events,
  role("藝術行政助理","Arts Administrator|藝術行政","聯絡演出者及場地，整理節目資料、票務安排和開支紀錄。")],
  "為班展挑選三件作品，畫出參觀路線並為每件作品寫一句導賞詞。",[19,10]);
const ux=role("用戶體驗設計師","UX Designer|User Experience Designer|使用者體驗設計師|UI/UX Designer|UI/UX 設計師","觀察用家操作原型，根據遇到的問題調整步驟和提示。");
function creative({subject,title,code}) {
  if (code==="JS4386") return profile("學習設計與教育科技",[
    role("教學設計助理","Instructional Design Assistant|數碼學習設計助理","把學習目標轉化成短練習，根據試做結果改寫指示。"),
    role("電子學習支援員","E-learning Support Officer|教育科技助理|EdTech","測試網上學習平台，協助師生解決開啟教材和提交習作時的困難。"),ux],
    "設計一個三步網上練習，請同學試做，再為最常出錯的一步加入提示。",["JS4386",16,4]);
  if (/演藝及文化管理|文化傳承|藝術管理|藝術及文化傳播|文化研究/.test(title)) return artsAdmin;
  if (/新聞/.test(title)) return journalism;
  if (/語文|語及|中文|英文|英語|雙語傳意|語言文學|日文/.test(title)&&!/音樂|戲劇|授課語言/.test(title))
    return translation;
  if (subject==="遊戲設計及動畫") {
    const game=title.includes("遊戲");
    return profile(game?"遊戲設計與動畫":"動畫及視覺特效",[game?
      role("遊戲設計師","Game Designer|遊戲策劃","規劃遊戲規則和關卡，觀察試玩者在哪一步遇到困難。"):
      role("視覺特效師","VFX Artist|特效師","把不同來源的影像合成，校正光影和動作的銜接。"),artist,
      role("三維模型師","3D Modeller|3D Artist|建模師","按設計圖製作角色或場景模型，從多個角度檢查比例。")],
      game?"畫一關紙上迷宮，請同學試玩，記下卡住的位置再修改提示。":"畫六格分鏡表現皮球落地反彈，改變畫面間距比較速度感。",[19,4]);
  }
  if (subject==="時裝及形象設計") return profile("時裝設計、形象及採購",[
    role("時裝設計師","Fashion Designer|服裝設計師","按穿着場合繪製款式圖，挑選布料並跟進樣衣修改。"),
    role("形象設計師","Stylist|造型師","配合人物、場景和拍攝主題安排服裝及配飾。"),
    role("時裝採購員","Fashion Buyer|服裝買手","按銷售數據挑選貨品，與供應商確認尺碼和交貨安排。")],
    "為戶外表演設計一套服裝，標示布料選擇及兩處方便活動的細節。",[12,20]);
  if (/場景設計|舞台及製作/.test(title)) return profile("舞台與展場製作",[stage,exhibit,
    role("燈光設計師","Lighting Designer|舞台燈光師","依照場景氣氛設計亮度及色調，配合排練調整提示。",true)],
    "為兩幕校園話劇畫平面圖，標出道具、燈光改變和轉場路線。",[19,12]);
  if (subject==="音樂、戲劇及表演"||/戲曲/.test(title)) {
    if (/音樂/.test(title)) return profile("音樂演奏與聲音製作",[
      role("音樂製作人","Music Producer|唱片監製","安排錄音及編曲工作，與演奏者討論音色和段落效果。"),
      role("樂手","Musician|演奏家","按樂譜準備聲部，合奏時配合其他樂手調整速度和音量。"),
      role("錄音助理","Recording Assistant|錄音室助理","安排收音器材，記錄各次錄音的音軌和版本。")],
      "用拍手錄兩段相同節奏，改變強弱分配，請同學描述聽感的差別。",[19]);
    return profile("表演與舞台實務",[/舞蹈/.test(title)?
      role("舞蹈員","Dancer|舞者","排練動作和隊形，按音樂節拍與其他舞者配合。"):
      role("演員","Actor|表演者","分析角色的目的，透過聲線、表情和走位呈現情節。"),stage,producer],
      "用兩種節奏演繹同一段無對白的相遇場景，請觀眾描述角色的心情。",[19]);
  }
  if (/產品|傢俱|創新設計/.test(title)) return profile("產品設計與原型製作",[
    role("產品設計師","Product Designer|工業設計師","了解用家習慣，繪製產品草圖並測試樣辦。"),
    role("產品開發助理","Product Development Assistant|產品開發員","對照樣辦和設計要求，整理物料、成本及改良意見。"),buyer],
    "用紙板製作一個筆座，請同學試取不同長度的筆，記下改良前後的差別。",[12,10]);
  if (/室內/.test(title)) return profile("室內與空間設計",[
    role("室內設計師","Interior Designer|空間設計師","量度空間，按使用習慣安排家具、照明及物料。"),
    role("繪圖員","CAD Drafter|繪圖助理","按尺寸製作平面圖，核對設計修改前後的圖則。"),exhibit],
    "畫一張課室比例平面圖，重新安排桌椅，檢查同學進出和取物是否方便。",[12]);
  if (/用戶體驗|互動設計|學習設計|虛擬實境|藝術科技|藝術及科技/.test(title)) return profile("互動設計與用戶體驗",[
    ux,web,graphic],
    "用三張紙模擬網上借書畫面，讓同學自行操作，記下需要提示的步驟。",[12,4]);
  if (/視覺藝術|藝術高級|^藝術$|^藝術文學士|藝術實踐/.test(title)&&!/電影/.test(title))
    return profile("視覺藝術及展覽",[illustration,gallery,exhibit],
      "把一件日常用品畫成兩幅不同構圖的作品，設計展覽標籤解釋你的選擇。",[19,12]);
  if (subject==="視覺、產品及室內設計"||/視覺傳|傳意設計|廣告設計/.test(title))
    return profile("視覺傳意與平面設計",[graphic,illustration,web],
      "把開放日時間表排成手機版和海報版，測試同學能否在十秒內找到首場活動。",[12,19]);
  if (/電影|電視|數碼影像|視像|攝影|媒體製作|運動表現/.test(title)) return profile("影視製作與攝影",[video,camera,producer],
    "用三個自攝的物件鏡頭剪出一段短片，改變次序後請同學比較兩個版本的意思。",[19,5]);
  if (/創意媒體|媒體創作|數碼媒體設計|新媒體|媒體科技/.test(title)) return profile("創意媒體及數碼製作",[video,web,artist],
    "把校園地圖的一個轉角改成互動導覽，畫出按下標記前後看到的畫面。",[19,12,4]);
  return profile("媒體傳播與內容編輯",[editor,comms,video],
    "把校園新聞改寫成一段短片旁白和一則文字消息，檢查兩者有沒有遺漏重要資料。",[5,19]);
}

const socialData=profile("社會數據及調查研究",[research,data,policy],
  "從人口普查找兩個地區的年齡分布，用百分比而非人數製作比較圖，說明樣本範圍。",["society",4]);
const psychology=role("心理學研究助理","Psychology Research Assistant|心理研究助理","按研究設計整理匿名問卷和實驗紀錄，檢查遺漏資料。");
const counselling=role("輔導員","Counsellor|Counselor|心理輔導員","與服務使用者釐清困難和目標，按需要安排跟進或轉介。",true);
const clinical=role("臨床心理學家","Clinical Psychologist|心理學家|臨床心理師","透過面談和專業評估了解心理困難，制定及檢討介入計劃。",true);
const legal=role("法律助理","Paralegal|Legal Assistant|法律事務助理","按律師指示整理案卷、核對文件並編排事件時序。");
const solicitor=role("事務律師","Solicitor|Lawyer|律師","了解當事人的需要，研究適用法律並草擬文件和提供法律意見。",true);
const barrister=role("大律師","Barrister|訟務律師","研究案例及證據，為當事人擬備法律論點和出庭陳詞。",true);
const heritage=role("文物研究助理","Heritage Research Assistant|文化遺產研究助理","整理歷史地圖、相片和檔案，核實展覽說明中的年代和地名。");
const international=role("國際交流項目助理","International Programme Assistant|交流活動助理","協調不同地區的合作機構，安排交流日程並整理活動資料。");
function humanities({subject,title,code}) {
  if (code==="JS1062") return profile("法律實務與專業會計",[accountant,solicitor,barrister],
    "閱讀模擬買賣合約及收支表，按付款條款核對入帳日期，列出需要追問的差異。",["JS1062",11,"cpa"]);
  if (code==="JS1063") return profile("法律實務與人工智能",[aiEngineer,solicitor,barrister],
    "比較一份公開判詞摘要和原文，找出摘要遺漏的限制條件，設計一項自動摘要測試。",["JS1063",11,4]);
  if (code==="JS1123") return profile("犯罪科學與法律實務",[crime.roles[0],solicitor,barrister],
    "把公開案例中的案情、統計資料和判決理由分欄整理，指出哪項推測仍缺乏證據。",["JS1123",11,"justice"]);
  if (/法證及偵/.test(title)) return profile("法證心理與更生研究",[psychology,crime.roles[0],clinical],
    "比較兩段虛構目擊者描述，把兩人都提及的細節和各自的推測分開記錄。",["forensic","justice","clinical"]);
  if (/工商管理|商業管理|商業心理/.test(title)&&subject==="心理及輔導") return profile("職場心理與組織發展",[psychology,hr,training],
    "為新加入學會的同學設計三條匿名適應問卷題，檢查有沒有暗示答案。",[13,"society"]);
  if (/日本|韓語|日語/.test(title)) return profile("東亞語言、文化及交流",[international,translator,comms],
    "為訪港交流生擬一頁雙語活動指引，找出一個需要解釋文化背景的用詞。",[5,"language"]);
  if (/數位未來|數碼科技/.test(title)) return profile("數碼人文與內容策劃",[heritage,data,web],
    "從三張舊相片整理年份、地點和來源，畫出能按年代查閱的網頁草圖。",[4,5,12]);
  if (/語言學|語言科學/.test(title)&&!/英語語言文學/.test(title)) return profile("語言研究及語言科技",[research,editor,
    role("語言數據標註員","Language Data Annotator|語料標註員","依照標註規則為語句分類，記下有多種解讀的例子。")],
    "從公開通告找十句含有同一個詞的例句，按意思分類，請同學用你的規則再分一次。",[4,5]);
  if (/創意產業|文化發展/.test(title)) return artsAdmin;
  if (/神學|基督教事工|^宗教研究/.test(title)) return profile("宗教文化及社區服務",[community,events,editor],
    "為社區文化展寫一則節慶介紹，對照兩個來源，檢查有沒有把個別做法說成普遍習俗。",[17,5]);
  if (/哲學|倫理/.test(title)) return profile("倫理研究與公共議題",[research,policy,editor],
    "以校園可否使用手機為題，分開列舉事實和價值判斷，再替相反立場寫一個理由。",["society",5]);
  if (/國際關係|外交|全球研究|國際事務|國際與公共|亞洲研究|中國研究/.test(title))
    return profile("地區研究及國際事務",[international,policy,research],
      "比較兩個城市的同類公共服務，核對受惠對象、資料年份和可比較之處。",[15,"society"]);
  switch(subject){
    case "法律及司法":
      // Criminal justice programmes alone do not constitute professional law degrees.
      if (/犯罪|刑事司法|執法/.test(title)&&!title.includes("法律學學士")) return crime;
      if (/法律學學士|法學士|法律博士/.test(title)) return profile("法律實務與訴訟",[legal,solicitor,barrister],
        "讀一份公開判詞摘要，分開寫下事件經過、雙方爭議和法庭採納的理由。",[11]);
      return profile("法律支援及合規行政",[legal,compliance,
        role("律政書記","Law Clerk|法律文員","整理法律文件，按限期安排送交、存檔和跟進。")],
        "把一份虛構租約的日期、各方責任和待補文件整理成核對表。",[11,13]);
    case "心理及輔導":
      if (/輔導學|^輔導及|心理及輔導/.test(title)) return profile("輔導與社區支援",[counselling,community,psychology],
        "讀一段虛構的校園適應故事，寫兩條開放式問題，請同學找出有沒有預設答案。",[17,"clinical"]);
      if (/兒童研究/.test(title)) return profile("兒童發展與學習支援",[psychology,
        role("教學助理","Teaching Assistant|助教","協助老師準備教材，記錄學生在課堂活動中的參與情況。"),
        role("教育心理學家","Educational Psychologist|教育心理師","評估學生的學習需要，與教師和家長一起規劃支援。",true)],
        "為同一項拼圖活動設計文字及圖像兩套指示，請同學試用並記錄容易混淆的步驟。",[16,17]);
      return profile("心理研究、臨床及輔導服務",[psychology,clinical,counselling],
        "以虛構的溫習時間與測驗成績畫散點圖，提出兩個可能同時影響兩者的因素。",[18,17,"clinical"]);
    case "政治、公共政策及國際研究": return profile("公共政策與行政",[policy,
      role("行政主任","Executive Officer|政府行政主任","處理部門資源、計劃執行及公共服務的行政安排。",true),community],
      "選一項地區設施建議，列出兩類使用者的需要，為每一類提出一項衡量成效的方法。",[15,17]);
    case "社會學、人類學及社會研究": return /數碼社會/.test(title)?socialData:
      profile("社區及社會研究",[research,community,market],
        "在兩個時段觀察公共空間的用途，只記匿名總數，指出一次觀察未能代表的情況。",["society",17]);
    case "翻譯、語言及文學": return /翻譯|傳譯/.test(title)?translation:
      profile("語文、寫作及出版",[editor,translator,
        role("撰稿員","Writer|Content Writer|文字創作人","搜集資料，按讀者年齡和出版形式撰寫專題文章。")],
        "把一段校園介紹分別改寫給小學生和家長閱讀，標出三處因讀者不同而修改的詞語。",[5,"language"]);
    case "歷史、哲學及文化研究": return profile("歷史文化與展覽研究",[heritage,gallery,editor],
      "從一張舊地圖尋找改名的街道，用另一份檔案核實年代，寫一則附來源的展品說明。",[19,5]);
    default:return profile("人文研究與文化傳播",[editor,research,events],
      "從兩篇介紹同一社區的文章找出不同觀點，寫成一段列明出處的導賞稿。",[5,10]);
  }
}
export function societyProfile(row) {
  switch(row.area){
    case "商業及金融":return business(row);
    case "設計、媒體及表演":return creative(row);
    case "人文、語言及社會科學":return humanities(row);
    case "跨學科及通識":return profile("跨學科研究與項目協作",[research,project,data],
      "選一個校園問題，分別用數據和使用者訪談提出解釋，再列出兩者不能回答的問題。",[4,13,"society"]);
  }
}
