export const subjectAreas = [
  "資訊科技", "工程", "建築及物業", "理學及環境", "醫療及健康",
  "商業及金融", "航空、物流及旅遊", "設計、媒體及表演",
  "教育及社會服務", "人文、語言及社會科學", "跨學科及通識",
];

// Match the qualification and named specialism. A marketing note, teaching
// language or optional secondary major does not determine its main discipline.
function subjectTitle(value = "") {
  return value.normalize("NFKC")
    .split(/[([]\s*(?:雙學位\s*;\s*|double degree\s*;\s*)?(?:特點|課程特色|授課語言|教學語言|主修|專修(?:範疇)?|可選專修|features?|medium of instruction|teaching language|moi|majors?|streams?|concentration)\s*:/iu,1)[0]
    .replace(/文學士|文學副學士/gu," ")
    .split(/\s*(?:副主修|延伸主修|with (?:a )?(?:secondary|extended) major)\s*/iu,1)[0];
}

// Specific disciplines come before general ones, including where a course's
// title uses a qualification from another area (e.g. a BEng in AI).
const subjectRules = [
  // Match the full discipline before ambiguous words such as 護理, 市場 or 遊戲.
  ["醫療及健康","醫學及獸醫",/寵物護理|寵物護養|pet care/iu],
  ["理學及環境","化學、物理及實驗科學",/個人護理及美容產品|beauty and personal care products/iu],
  ["教育及社會服務","社會工作及社區服務",/銀髮市場社會服務|social services for (?:the )?silver market/iu],
  ["教育及社會服務","體育、運動及康樂",/體育及康樂管理|體育運動科學/iu],
  ["設計、媒體及表演","視覺、產品及室內設計",/設計學.*組合課程|scheme in design\b|廣告設計|advertising design/iu],
  ["教育及社會服務","幼兒及特殊教育",/幼兒|特殊教育|遊戲為本學習|early childhood|special (?:needs|education)|play.based learning/iu],
  ["教育及社會服務","教育及教師培訓",/教育學士|教育科技|教育行政|科學教育|地理教育|數學教育|教學|teacher education|educational technolog|\bb\.ed\b|bachelor of education|(?:mathematics|science|language|physical) education/iu],
  ["醫療及健康","牙科及口腔健康",/牙醫|牙科|口腔|dental|dentist|oral health/iu],
  ["醫療及健康","護理及助產",/護理|助產|nursing|midwif/iu],
  ["醫療及健康","復康、視光及放射",/復康|物理治療|職業治療|言語治療|言語及語言病理|醫療影像|聽力|視光|放射|rehab|physiotherapy|occupational therapy|speech[ -](?:therapy|language)|audiolog|optometr|radiograph|radiolog/iu],
  ["醫療及健康","藥劑及中醫藥",/藥劑|配藥|中醫|中藥|pharmac|dispens|chinese medicine|chinese medicin/iu],
  ["工程","生物醫學工程",/生物醫學工程|生物醫學及工程|biomedical engineering/iu],
  ["醫療及健康","醫療化驗及生物醫學",/生物醫學|醫務化驗|醫療化驗|健康及分子檢測|biomedic|medical laborator|health and molecular testing/iu],
  ["醫療及健康","醫學及獸醫",/醫學|獸醫|medicine|veterinar/iu],
  ["醫療及健康","公共衞生及健康服務",/公共[衞衛]生|環球[衞衛]生|社區健康|社會與健康|社康照顧|醫務|醫療|公共健康|健康科學|健康學|應用老年學|public health|health science|in health studies|medical centr|healthcare|health services|global health|community health|gerontology/iu],
  ["理學及環境","食品及營養科學",/食品安全|食品科學|食物科學|食品科技|食物安全|食品檢測|營養|食物科技|dietet|nutrition|food (?:science|safety|technology|testing)/iu],
  ["人文、語言及社會科學","法律及司法",/法律|法學士|司法|犯罪|執法|刑事|\blaws?\b|legal studies|criminolog|crime science|criminal justice/iu],
  ["商業及金融","金融科技",/金融科技|計算金融|fintech|financial technolog|computational financ/iu],
  ["商業及金融","會計及審計",/會計|審計|accounting|accountancy|audit/iu],
  ["商業及金融","市場、廣告及公共關係",/公共關係|公關|public relations/iu],
  ["設計、媒體及表演","時裝及形象設計",/時裝|紡織|服裝|形象設計|fashion|textile|costume|image design/iu],
  ["設計、媒體及表演","遊戲設計及動畫",/遊戲.{0,5}動畫|遊戲設計|動畫|game design|games? and animation|animation/iu],
  ["資訊科技","遊戲及互動科技",/遊戲(?:軟件|開發|應用)|電子競技|數碼娛樂|遊戲科技|games? (?:software|development|applications?|technolog)|e.sports|digital entertainment/iu],
  ["資訊科技","網絡安全及雲端",/網[絡路]安[全保]|電腦安全|資訊安全|資訊保安|網絡罪案|雲端|電訊及網絡|網絡及系統管理|網絡科技|cyber.?secur|cybercrime|computer security|information security|cloud (?:systems?|computing|and data)|telecommunications and networking|network and systems administration|network technologies/iu],
  ["航空、物流及旅遊","物流及供應鏈",/物流|供應鏈|logistics|supply chain/iu],
  ["工程","航空及海事工程",/飛機(?:維修|服務|工程)|航空工程|航空航天工程|航天科學|海事科技|aero(?:space|nautic).{0,18}(?:engineering|science)|aviation engineering|aircraft (?:maintenance|engineering|services engineering)|maritime studies|marine engineering/iu],
  ["工程","土木及結構工程",/土木|土力工程|結構工程|civil .{0,18}engineering|geotechnical engineering|structural engineering|civil engineering/iu],
  ["工程","建造及屋宇裝備",/建造工程|建造管理|建築工程|建築科學|屋宇[裝設]備|building (?:services|engineering|sciences|studies)|construction (?:engineering|management)|construction and environment/iu],
  ["工程","電機、電子及電腦工程",/電機工程|電[子力]工程|電子.{0,7}工程|微電子|電腦.{0,5}工程|計算機工程|資訊工程|信息工程|electrical|electronic.{0,15}engineering|computer (?:and data |and electronic )?engineering|information engineering|microelectronics|telecommunication engineering/iu],
  ["工程","機械、汽車及機電工程",/機械工程|機械與自動化|汽車工程|機電|電動汽車|mechanical (?:engineering|and automation|and aerospace)|mechatronic|automotive|electric vehicle/iu],
  ["工程","環境及能源工程",/環境工程|能源.{0,5}工程|綠色工程|能源及環境學|環球可持續發展科創|energy and environment$|environmental engineering|energy.{0,20}engineering|green engineering/iu],
  ["工程","工業工程、製造及機械人",/工業工程|系統工程與工程管理|智能製造|機械人|機器人|自動化工程|物聯網工程|industrial engineering|engineering management|smart manufacturing|manufacturing engineering|robotics|automation engineering|industrial internet of things/iu],
  ["工程","材料、化工及生物工程",/材料.{0,4}工程|生物工程|化學及生物工程|化學工程|materials science and engineering|chemical (?:and biological )?engineering|bioengineering/iu],
  ["建築及物業","測量、地產及物業管理",/測量學|工料測量|土地測量|地產|物業|surveying|real estate|property management|property studies/iu],
  ["建築及物業","建築、園境及城市規劃",/建築學|城市研究|城市規劃|建築科技|建築、室內|園境建築|園境學|landscape studies|architectur|urban (?:planning|studies)|town planning/iu],
  ["工程","職業安全及應急管理",/職業安全|緊急應變|occupational safety|emergency (?:management|operations)/iu],
  ["航空、物流及旅遊","款待、旅遊及活動管理",/旅遊業管理|tourism management/iu],
  ["航空、物流及旅遊","航空及海運營運",/航空|飛行|機場|航運|airline|airport|aviation|piloting|maritime (?:services|operations)|shipping/iu],
  ["航空、物流及旅遊","款待、旅遊及活動管理",/酒店|旅遊|款待|盛事|會展|活動管理|餐飲管理|度假區|主題樂園|hospitality|hotel|tourism|event(?:s)? management|theme park/iu],
  ["航空、物流及旅遊","餐飲、廚藝及烘焙",/廚藝|包餅|烘焙|餐飲|烹飪|美食|culinary|bakery|baking|catering|food and beverage|gastronomy/iu],
  ["商業及金融","人力資源及人才管理",/人力資源|人才管理|人才分析|human resources?|talent management|talent analytics/iu],
  ["商業及金融","市場、廣告及公共關係",/市場|品牌|廣告|marketing|advertis|corporate communication|branding/iu],
  ["商業及金融","電子商務及零售",/電子商[務貿]|零售|e[ -]?commerce|retail/iu],
  ["商業及金融","金融、經濟及保險",/金融|經濟|財務|投資|保險|精算|風險管理|banking|financ|econom|investment|insurance|actuar|risk management/iu],
  ["理學及環境","數學及統計",/統計|數學|statistic|mathemat/iu],
  ["資訊科技","人工智能及數據科學",/人工智能|數據|智能科技|商業分析|決策分析|大數據|機器學習|artificial intelligence|\bai\b|data (?:science|analytics|informatics|engineering)|analytics|machine learning|intelligent technolog/iu],
  ["資訊科技","電腦科學及軟件工程",/計算機科學|電腦科學|軟件|電子計算|計算與|電腦學|計算機應用|程式開發|computer (?:science|studies|applications)|computing|software|mobile applications development/iu],
  ["資訊科技","資訊系統及資訊科技",/資訊科技|資訊系統|信息系統|資訊管理|信息管理|資訊[及與]通訊|資訊科學|\binformation (?:technology|systems|management|and communication)|\bICT\b|\bIT\b/iu],
  ["設計、媒體及表演","新聞、傳理及數碼媒體",/新聞|傳理|傳播|數碼媒體|多媒體|媒體|電影|出版|剪接|視頻|journalism|communicat|digital media|multimedia|media|film|publish/iu],
  ["設計、媒體及表演","音樂、戲劇及表演",/音樂|戲劇|表演|演藝|螢幕演技|舞蹈|music|drama|performing|theatre|dance|screen acting/iu],
  ["設計、媒體及表演","視覺、產品及室內設計",/設計|插畫|視覺藝術|創意藝術|美術|藝術|design|illustrat|visual arts?|fine arts?|creative art/iu],
  ["教育及社會服務","社會工作及社區服務",/社會工作|社會服務|人本服務|福利|長者|social work|social services?|human services|elderly|community services|social welfare/iu],
  ["教育及社會服務","體育、運動及康樂",/體育|運動|康樂|體適能|sports?|physical educat|recreation|fitness|exercise/iu],
  ["人文、語言及社會科學","心理及輔導",/心理|輔導|諮商|psycholog|counsell?ing|behavioural science/iu],
  ["人文、語言及社會科學","翻譯、語言及文學",/翻譯|語言|語文|(?<!人)文學|英語|中文|漢語|日語|韓語|linguist|translation|languages?|literature|bilin(?:gual|gualism)|\benglish\b|chinese studies in language/iu],
  ["人文、語言及社會科學","政治、公共政策及國際研究",/政治|政策|公共行政|公共事務|全球研究|環球研究|國際關係|國際事務|外交|politic|policy|public affairs|public administration|global studies|international (?:relations|studies|affairs)|diplomacy/iu],
  ["人文、語言及社會科學","歷史、哲學及文化研究",/歷史|哲學|文化|宗教|神學|基督教|中國研究|日本研究|區域研究|中華研究|history|philosoph|\bcultur|religio|theolog|christian|china studies|japanese studies|area studies/iu],
  ["人文、語言及社會科學","社會學、人類學及社會研究",/社會學|人類學|社會研究|社會科學|sociolog|anthropolog|social (?:scien|studies|research|analysis)/iu],
  ["人文、語言及社會科學","人文及綜合文科",/人文社科|人文學|humanities|social and arts|associate of arts|bachelor of arts(?:$| elite programme| in global creative industries)/iu],
  ["理學及環境","環境、地理及保育",/環境|地理|地球|可持續|永續|保育|園藝|樹藝|生態|geograph|environment|earth science|sustainab|conservat|ecolog|horticultur|arboricultur/iu],
  ["理學及環境","生命科學及生物科技",/生命科學|生物科技|生物科學|生物學|biolog|bioscience|biotechnolog|life sci/iu],
  ["理學及環境","化學、物理及實驗科學",/化學|物理|檢測|化驗|實驗科學|\bchemistry|\bchemical (?:technology|science)|physics|testing.{0,20}certification|laborator/iu],
  ["工程","工程學及綜合工程",/工程|工學|engineering|\bbeng\b/iu],
  ["商業及金融","商業管理及創業",/商業|經營|企業|工商|創業|管理|business|commerce|entrepreneur|management/iu],
  ["教育及社會服務","教育及教師培訓",/教育|教學|education|teaching/iu],
  ["理學及環境","綜合理科及科研",/理科|綜合理學|研究精研|國際科研|理學|科研|科學|research enrichment|\bscience\b/iu],
];

const interdisciplinary = {area:"跨學科及通識",subject:"跨學科及通識"};
const broadSubjects = {
  "科技與工程":{area:"資訊科技",subject:"資訊系統及資訊科技"},
  "醫療與健康":{area:"醫療及健康",subject:"公共衞生及健康服務"},
  "商業與金融":{area:"商業及金融",subject:"商業管理及創業"},
  "設計與創意":{area:"設計、媒體及表演",subject:"視覺、產品及室內設計"},
  "人文與社會科學":{area:"人文、語言及社會科學",subject:"人文及綜合文科"},
  "教育與照顧":{area:"教育及社會服務",subject:"教育及教師培訓"},
  "教育":{area:"教育及社會服務",subject:"教育及教師培訓"},
};

export function catalogueSubject(course, broadSubject) {
  const titles = [subjectTitle(course.title),subjectTitle(course.englishTitle)];
  if (/跨學科自選主修|自訂主修|跨學科組合|individuali[sz]ed (?:interdisciplinary )?major|scheme in interdisciplinary studies/iu.test(titles.join(" "))) {
    return interdisciplinary;
  }
  const match = subjectRules.find(([, ,pattern]) => titles.some(title => pattern.test(title)));
  if (match) return {area:match[0],subject:match[1]};
  return broadSubjects[broadSubject] || interdisciplinary;
}
