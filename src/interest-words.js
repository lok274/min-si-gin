// Local examples for exploration, never a statement of admissions requirements.
// Only whole activities match. Do not look for a positive word inside a longer
// sentence (e.g. a negative, two alternatives, a qualification or a course code).
export const interests=[
  {words:["整game","做game","寫game","整遊戲","開發遊戲","設計遊戲","打機","電腦及遊戲"],label:"遊戲與程式設計",
    subjects:["ict","design"],roles:/遊戲|程式員|動畫師/,courses:/遊戲|互動媒體|軟件工程/},
  {words:["幫人","幫到人","幫助別人","幫助其他人","幫助人","照顧人","做義工","做義務工作"],label:"助人工作",
    subjects:["health","ethics"],roles:/社會工作者|社會服務助理|護士|輔導員|教師/,courses:/護理|社會工作|輔導|幼兒教育/},
  {words:["動物","小動物","照顧動物","照顧小動物","寵物","照顧寵物","照顧貓狗","貓狗","貓貓狗狗","同動物玩","養動物"],label:"動物照顧",
    subjects:["bio","geog"],roles:/獸醫|動物|寵物/,courses:/獸醫|動物|寵物/},
  {words:["打波","踢波","踢足球","打籃球","打羽毛球","打排球","做運動","跑步","游水","游泳","健身"],label:"體育與運動",
    subjects:["pe","bio"],roles:/運動|體育|康體/,courses:/體育|運動|康樂/},
  {words:["畫畫","畫公仔","畫漫畫","繪畫","畫畫及設計","畫插畫","整海報"],label:"繪畫與設計",
    subjects:["art","design"],roles:/設計師|插畫師|動畫師/,courses:/視覺藝術|設計|動畫/},
  {words:["拍片","拍短片","拍片剪片","拍片同剪片","剪片","剪短片","剪接影片","拍戲","影相","影相拍片","拍video","剪video","整影片"],label:"影像製作",
    subjects:["art","ict","apl"],roles:/影片|攝影|動畫師|視覺特效/,courses:/電影|影視|攝影|媒體製作|動畫/},
  {words:["閱讀及創作","睇書","寫作","寫故仔","寫故事","寫小說","作故仔","寫文章"],label:"閱讀與創作",
    subjects:["clit","elit"],roles:/編輯|記者|撰稿員/,courses:/文學(?!士)|創意寫作|新聞|出版/},
  {words:["煮嘢食","煮野食","煮餸","煮飯","煮食","煮嘢","入廚","整嘢食","整野食","學廚","烹飪","下廚","烹調"],label:"烹飪與廚藝",
    subjects:["food"],roles:/廚師|食品產品開發/,courses:/廚藝|烹飪|飲食管理/},
  {words:["整蛋糕","焗蛋糕","焗餅","整餅","整甜品","整麵包","焗麵包","烘焙","烘培","做甜品"],label:"烘焙與甜品",
    subjects:["food"],roles:/甜品師|麵包師/,courses:/包餅|烘焙|甜品|廚藝/},
  {words:["寫code","寫coding","coding","寫程式","寫program","寫程式碼","編程","寫app","整app","開發app","寫apps","整apps","整網站","整網頁","寫網頁","寫軟件","整手機程式","整電腦程式","寫電腦程式","搞電腦","玩電腦","電腦編程"],label:"程式與應用開發",
    subjects:["ict"],roles:/程式員|手機程式開發員|網頁設計師|軟件測試員/,courses:/軟件|電腦科學|計算機科學|應用程式|程式設計|資訊科技/},
  {words:["整機械人","砌機械人","砌機械","砌嘢","砌模型","整模型","整機器","整機械","整robot","砌robot","發明嘢","做手工"],label:"機械與製作",
    subjects:["design","phy","ict"],roles:/機械工程師|自動化工程師|電子工程師|產品設計師/,courses:/機械|機電|自動化|機械人|產品設計/},
  {words:["做實驗","做科學實驗","做研究","科學實驗","入實驗室","做化驗","做lab"],label:"科學與實驗",
    subjects:["bio","chem","phy"],roles:/化學師|化驗|實驗室|生物醫學研究/,courses:/化學|生物科學|生物醫學|物理學|檢測|化驗/},
  {words:["小朋友","細路仔","同小朋友玩","同細路玩","同細路仔玩","照顧小朋友","照顧小朋友仔","教小朋友","教細路仔","教幼稚園","照顧幼兒","湊小朋友"],label:"幼兒教育與照顧",
    subjects:["health","ethics"],roles:/幼稚園教師|幼兒工作員/,courses:/幼兒教育|幼兒保育|幼兒服務|幼兒工作/},
  {words:["照顧老人家","照顧老人","照顧長者","幫長者","陪老人家","陪長者","同長者傾偈"],label:"長者服務",
    subjects:["health","bio"],roles:/長者服務助理|社區健康服務/,courses:/長者|老年|老齡|安老|社區健康/},
  {words:["照顧病人","照顧病患","幫病人","護理病人","喺醫院照顧人"],label:"護理與病人照顧",
    subjects:["health","bio"],roles:/護士|病人服務助理/,courses:/^(?!.*(?:寵物|動物|獸醫)).*護理/},
  {words:["唱歌","唱歌仔","彈琴","彈鋼琴","玩音樂","玩樂器","夾band","彈結他","作曲","整音樂","唱歌彈琴","唱歌同彈琴"],label:"音樂與演奏",
    subjects:["music"],roles:/樂手|音樂|錄音助理/,courses:/音樂|演奏/},
  {words:["跳舞","演戲","表演","上台表演","做戲","舞台表演"],label:"舞台與表演",
    subjects:["music","art","apl"],roles:/舞蹈員|演員|舞台監督/,courses:/舞蹈|戲劇|表演|舞台/},
  {words:["整衫","設計衫","整靚衫","設計衣服","設計時裝","裁縫","襯衫","車衫"],label:"時裝與造型",
    subjects:["living","art"],roles:/時裝|形象設計師/,courses:/時裝|形象設計/},
  {words:["去旅行","旅行","周圍去","帶團","帶旅行團","安排行程","計劃旅行","出外旅遊"],label:"旅遊與款待",
    subjects:["tourism","geog"],roles:/導遊|領隊|旅遊顧問|酒店/,courses:/旅遊|款待|酒店/},
  {words:["揸飛機","駕駛飛機","整飛機","飛機","飛機維修","修理飛機","航空業"],label:"航空與飛行",
    subjects:["phy","tourism"],roles:/飛機師|飛機工程師|飛機維修|航空交通/,courses:/航空|飛機/},
  {words:["計數","數口好","核對數字","計錢","分析數據","做統計","研究數據","玩數字"],label:"數學與數據分析",
    subjects:["econ","bafs","ict"],roles:/統計|數據分析師|精算師|會計師|數學教師/,courses:/數學|統計|數據|精算|會計/},
  {words:["做生意","開舖","開鋪","開網店","創業","開公司","賣嘢","做買賣"],label:"商業與市場推廣",
    subjects:["bafs","econ"],roles:/業務發展|電子商務|市場研究|營銷|採購/,courses:/商業|工商管理|市場|創業|電子商務/},
  {words:["保護環境","環保","保育","種樹","種植物","大自然","行山","保護大自然","研究大自然"],label:"環境與保育",
    subjects:["geog","bio"],roles:/環境|保育|樹藝|可持續發展/,courses:/環境|保育|可持續發展|樹木/},
  {words:["整車","整汽車","修理汽車","修車","維修汽車","整電動車"],label:"汽車與維修",
    subjects:["phy","design"],roles:/汽車技術員|汽車服務顧問/,courses:/汽車|車輛/},
  {words:["聽人講心事","聽朋友講心事","開解人","開解朋友","幫人解決煩惱","同人傾偈","同人傾計","聆聽別人","幫朋友解決問題"],label:"輔導與社會服務",
    subjects:["health","ethics"],roles:/社會工作者|輔導員|臨床心理學家/,courses:/輔導|心理學|社會工作/}
];

// These links apply to questions about study and subject choices only. An
// occupation search still uses exact titles and the existing professional aliases.
export const professions=[
  {words:["護士","姑娘","註冊護士","登記護士"],label:"護理",subjects:["health","bio"],courses:/^(?!.*(?:寵物|動物|獸醫)).*護理/},
  {words:["老師","教師","教書"],label:"教育",subjects:["clit","elit","health"],courses:/教育|教學/},
  {words:["幼稚園老師","幼師","幼稚園教師","幼兒工作員"],label:"幼兒教育",subjects:["health","ethics"],courses:/幼兒教育|幼兒保育|幼兒服務/},
  {words:["社工","社會工作者","註冊社會工作者"],label:"社會工作",subjects:["health","ethics"],courses:/社會工作/},
  {words:["醫生","西醫"],label:"醫科",subjects:["bio","chem"],courses:/內外全科/},
  {words:["獸醫","獸醫師"],label:"獸醫",subjects:["bio","chem"],courses:/獸醫/},
  {words:["程式員","programmer","程序員"],label:"程式設計",subjects:["ict"],courses:/軟件|電腦科學|計算機科學|資訊科技/},
  {words:["飛機師","機師","pilot"],label:"航空",subjects:["phy","tourism"],courses:/航空|飛機/},
  {words:["廚師","廚師仔"],label:"廚藝",subjects:["food"],courses:/廚藝/},
  {words:["律師","大律師","事務律師"],label:"法律",subjects:["ethics","clit","elit"],courses:/法律|法學/},
  {words:["會計師"],label:"會計",subjects:["bafs","econ"],courses:/會計/},
  {words:["人工智能工程師","ai工程師"],label:"人工智能",subjects:["ict","phy"],courses:/人工智能|人工智慧/}
];

const key=value=>value.replace(/\s+/gu,"");
const words=items=>new Map(items.flatMap(item=>item.words.map(word=>[word,item])));
const activities=words(interests),jobs=words(professions);
export const negativeHint="暫時未能按否定句篩選。請直接輸入想了解的活動、職業或科目。";
export function isNegative(text){
  return /唔(?:係|太|多|算|夠|想|喜|愛|好|鍾|鐘|中意|做|要|讀|啱|適合|識|擅長)|冇(?:乜|咩)?(?:興趣|意欲)|沒(?:有)?興趣|不(?:太|想|喜歡|愛|要|適合|擅長|感興趣)|討厭|排除|除咗|除了|\b(?:not|dislike|don't|don’t)\b/iu.test(text.replace(/([\u3400-\u9fff])\s+(?=[\u3400-\u9fff])/gu,"$1"));
}
const ending=/(?:\s*[,、]?\s*)(?:(?:我)?(?:可以|可否|應該|想|適合|要|應|有得|仲可以|將來可以|第日可以)?(?:做(?:啲)?(?:咩|乜嘢|咩嘢|甚麼|什麼)(?:工(?:作)?|職業)?|(?:揀|讀|選|報讀|學)(?:啲)?(?:咩|乜嘢|咩嘢|甚麼|什麼|邊[啲個])(?:科(?:目)?|課程)?(?:好)?|點入行)|有(?:啲)?(?:咩|乜嘢|咩嘢|甚麼|什麼|邊啲)(?:工(?:作)?|職業|科(?:目)?|課程)(?:(?:啱|適合)我(?:做|讀)?|(?:可以)?(?:做|讀)|好讀)?|可以點入行|點樣入行|有咩出路|有咩選擇)$/u;
const prefix=/^(?:請問|想請問|其實|可唔可以介紹|麻煩介紹)?\s*[,、]?\s*(?:我(?:嘅興趣係)?\s*)?(?:將來|第日|大個咗?|之後|畢業後|以後)?\s*(?:(?:好鬼|真係好|非常|十分|最|幾|比較|好|超)?(?:鍾意|鐘意|中意|喜歡|擅長|有興趣學|有興趣|熱愛)|(?:好)?想(?:去|搵|揾|找|報讀|報|讀|學下|學吓|學|試吓|試下|試|了解下|了解|知道|知|成為|當)?|對(?=.+興趣)|希望(?:做|成為|讀)?)/u;
const roleAliases=new Map([["老師","教師"],["教書","教師"],["幼稚園老師","幼稚園教師"],["幼師","幼稚園教師"],["姑娘","護士"],["程序員","程式員"],["機師","飛機師"],["西醫","醫生"],["獸醫師","獸醫"],["廚師仔","廚師"]]);

export function readPhrase(value){
  const raw=value.normalize("NFKC").toLowerCase().trim().replace(/\s+/gu," ");
  if(isNegative(raw))return {text:raw,negative:true};
  if(!raw||raw.length>140)return {text:raw};
  const trimmed=raw.replace(/[!?。,.]+$/u,"").replace(/(?:呀|啊|呢|㗎|嗎|架|吖|㗎呢|好呢|好呀|好啲)$/u,"").trim();
  const base=trimmed.replace(ending,"").replace(prefix,"").trim()
    .replace(/(?:有興趣|好有興趣|感興趣|為職業)$/u,"").trim();
  if(!base)return {text:raw};
  const activity=activities.get(key(base));
  const text=activity?base:base.replace(/^做\s*(?=\S)/u,"");
  const spoken=raw!==text;
  return {text,spoken,activity,job:jobs.get(key(text)),role:roleAliases.get(key(text))??text};
}
export const interestFor=value=>readPhrase(value).activity;
