// 教育局《中學教育課程指引》補充說明，頁 14，甲類選修科目的學習領域。
// https://www.edb.gov.hk/attachment/tc/curriculum-development/renewal/Guides/Supp_notes_SECG_Chi_20210628.pdf#page=15
// 科技與生活分為兩個學習範疇，沿用 DSE 配對的兩個選項，同屬一科。
export const subjectGroups = [
  {label:"中國語文教育",ids:["clit"]},
  {label:"英國語文教育",ids:["elit"]},
  {label:"個人、社會及人文教育",ids:["chist","econ","ethics","geog","history","tourism"]},
  {label:"科學教育",ids:["bio","chem","phy"]},
  {label:"科技教育",ids:["bafs","design","health","ict","living","food"]},
  {label:"藝術教育",ids:["music","art"]},
  {label:"體育",ids:["pe"]}
];

// learn 參考各科《課程及評估指引》。興趣提示、試做活動與延伸範疇供學生探索。
const guides = "https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/";
const technology = guides+"technology-edu/curriculum-doc/";
const livingGuide = technology+"TL_CAGuide_c_2015.pdf";

export const juniorSubjects = {
  bio:{
    learn:"從細胞到生態系，了解生物怎樣生長、遺傳和適應環境。",
    interest:"你喜歡觀察動植物，想知道某種蝴蝶為何總在同一片花叢出現。",
    tryIt:"比較校園樹蔭下和空地上的植物，畫出葉形，寫下一個想查證的猜想。",
    areas:["理學及環境","醫療及健康"],
    url:guides+"science-edu/Bio_C_and_A_Guide_updated_c_20151126.pdf"
  },
  chem:{
    learn:"用原子和分子的排列解釋物質的性質，並研究化學反應怎樣發生。",
    interest:"你看見鐵生鏽、銀器變黑，會好奇物質發生了甚麼變化。",
    tryIt:"找出校內兩件鐵製品，比較表面有沒有鏽跡，記下油漆和遮雨情況。",
    areas:["理學及環境","工程","醫療及健康"],
    url:guides+"science-edu/Chem_C_and_A_Guide_updated_Chi_22082018.pdf"
  },
  phy:{
    learn:"用測量、圖表和算式研究力、運動、能量和波動。",
    interest:"你喜歡先估計物件會怎樣移動，再用數據驗證。",
    tryIt:"讓同一架玩具車從斜板上兩個不同高度滑下，比較它在地面滑行的距離。",
    areas:["工程","理學及環境","航空、物流及旅遊"],
    url:guides+"science-edu/Phy_C_and_A_Guide_updated_c_20151126.pdf"
  },
  ict:{
    learn:"學習整理數據、認識電腦網絡，並用程式解決問題。",
    interest:"你喜歡把難題拆成小步驟，找出哪一步令結果出錯。",
    tryIt:"用紙畫出圖書館借書流程，試試借書證過期時應該走哪條分支。",
    areas:["資訊科技","工程"],
    url:technology+"ICT_C&A%20Guide_c_final.pdf"
  },
  econ:{
    learn:"研究資源有限時人們怎樣取捨，以及供求怎樣影響價格。",
    interest:"你會留意商品價格的升跌，想知道買家和商戶各自會怎樣反應。",
    tryIt:"假設小食部的三文治加價兩元，列出同學可能改買的食物，推想銷量會怎樣變。",
    areas:["商業及金融","人文、語言及社會科學"],
    url:guides+"pshe/Econ_C&A_Guide_C_with_updates_in_2025.pdf"
  },
  bafs:{
    learn:"了解企業怎樣營運，學習記帳、閱讀財務報表和作經營決定。",
    interest:"你喜歡籌辦義賣，也想知道怎樣定價才能收回成本。",
    tryIt:"假設班會花了 120 元印製書籤，每張賣 5 元，算算最少要賣出多少張才回本。",
    areas:["商業及金融"],
    url:technology+"BAFS%20C&A%20Guide_c_oct%202020_clean.pdf"
  },
  geog:{
    learn:"運用地圖、數據和實地考察，研究人類活動與自然環境怎樣互相影響。",
    interest:"你喜歡看地圖，想知道同一區內為何有些地方特別炎熱。",
    tryIt:"畫出上學路線，標出樹蔭和大片石屎地，提出一個適合加設遮蔭的位置。",
    areas:["理學及環境","建築及物業","人文、語言及社會科學"],
    url:guides+"pshe/Geography%20C&A%20Guide%202022-chi.pdf"
  },
  chist:{
    learn:"閱讀史料，探討中國不同時期的政治、社會和文化變化。",
    interest:"你讀到古人的故事，會想知道當時的制度怎樣影響他們的生活。",
    tryIt:"查一查秦朝統一度量衡的資料，畫兩格漫畫比較統一前後商人怎樣量貨。",
    areas:["人文、語言及社會科學","教育及社會服務"],
    url:guides+"pshe/ssch_h_opt/SSCHist_CF_C.pdf"
  },
  history:{
    learn:"比較不同來源的史料，探討近現代中國與世界的重要轉變，以及兩者的關係。",
    interest:"你喜歡翻看舊照片和報章，找出不同年代的人怎樣看同一件事。",
    tryIt:"找兩張不同年代的香港街景照，列出兩項交通變化和一個單靠照片答不到的問題。",
    areas:["人文、語言及社會科學","教育及社會服務"],
    url:guides+"pshe/ssch_h_opt/SSHist_CF_C.pdf"
  },
  clit:{
    learn:"細讀古今詩歌、散文、小說和戲劇，分析用字和意象，並嘗試創作。",
    interest:"你會反覆讀一句打動你的文字，想弄清楚它如何表達感情。",
    tryIt:"用兩句話分別寫出期待和失落的雨天，圈出令氣氛不同的字詞。",
    areas:["人文、語言及社會科學","設計、媒體及表演","教育及社會服務"],
    url:guides+"chi-edu/Chi_Lit_C&A_Guide_2025.pdf"
  },
  elit:{
    learn:"閱讀英文詩歌、小說和劇本，欣賞電影，分析人物、語氣和敘事角度。",
    interest:"你喜歡從英文對白找線索，猜想角色沒有直接說出口的心情。",
    tryIt:"選一段英文故事，改用配角的口吻寫三句英文日記，看看哪些細節變得重要。",
    areas:["人文、語言及社會科學","設計、媒體及表演","教育及社會服務"],
    url:"https://www.edb.gov.hk/attachment/en/curriculum-development/kla/eng-edu/Curriculum%20Document/LiE_CAGuide_2023.pdf"
  },
  design:{
    learn:"從使用者的需要出發，畫草圖、選材料、製作和測試模型，再改良產品。",
    interest:"你用到不方便的文具，會想動手改一改它的結構。",
    tryIt:"用兩張紙分別摺出兩款筆架，放上同一支鉛筆，比較哪款較穩。",
    areas:["工程","設計、媒體及表演","建築及物業"],
    url:technology+"DAT_CAGuide_c_2015.pdf"
  },
  art:{
    learn:"欣賞和評論藝術作品，嘗試用色彩、構圖和不同媒介表達想法。",
    interest:"你看見海報時會留意視線先落在哪裏，想知道畫面如何吸引人。",
    tryIt:"為同一次校運會畫兩款小海報，只改變主角的位置，請同學說出第一眼看到甚麼。",
    areas:["設計、媒體及表演","建築及物業","教育及社會服務"],
    url:guides+"arts-edu/curriculum-docs/VA_CA_Guide_c-100418.pdf"
  },
  music:{
    learn:"透過聆聽、演奏和創作，探索節奏、旋律和音色怎樣塑造音樂風格。",
    interest:"你喜歡分辨不同聲音，會留意快慢和強弱怎樣改變氣氛。",
    tryIt:"自創一組四拍節奏，先拍手再輕敲桌面，比較兩種音色帶來的感覺。",
    areas:["設計、媒體及表演","教育及社會服務"],
    url:guides+"arts-edu/curriculum-docs/mus_c_and_a_c_2024.pdf"
  },
  ethics:{
    learn:"學習用理由分析道德難題，探討不同信念和價值觀怎樣影響選擇。",
    interest:"你遇到兩難的情況，會想聽聽各方怎樣理解公平和責任。",
    tryIt:"班會只有十張活動門票，分別寫出支持抽籤和優先照顧有需要同學的理由。",
    areas:["人文、語言及社會科學","教育及社會服務"],
    url:guides+"pshe/curriculum-documents/ERS/ERS_CA%20Guide_updated_c.pdf"
  },
  health:{
    learn:"探討家庭、社區和生活環境怎樣影響身心健康，認識醫療和社會支援服務。",
    interest:"你喜歡聽別人講述日常困難，想找出社區可以怎樣幫忙。",
    tryIt:"查看附近長者中心的活動簡介，為一位想認識新朋友的長者選一項活動並說明原因。",
    areas:["醫療及健康","教育及社會服務","人文、語言及社會科學"],
    url:technology+"HMSC_CA_Guide_c_2015.pdf"
  },
  pe:{
    learn:"練習和分析運動技巧，了解身體活動、體適能和運動心理的關係。",
    interest:"你看球賽時喜歡研究動作，也會想怎樣和隊友配合。",
    tryIt:"重看一段籃球比賽，畫出入球前的傳球路線，指出隊員如何跑出空位。",
    areas:["醫療及健康","教育及社會服務"],
    url:guides+"pe/curriculum-doc/PE%20C&A%20Guide_c.pdf"
  },
  living:{
    learn:"在服裝、成衣與紡織範疇，研究布料特性，學習設計和製作服飾。",
    interest:"你留意衣服的剪裁和質感，喜歡想像同一款衣服換了布料會有何不同。",
    tryIt:"查看校服和運動衫的成分標籤，比較兩種布料的手感和彈性。",
    areas:["設計、媒體及表演","商業及金融"],
    url:livingGuide
  },
  food:{
    learn:"在食品科學與科技範疇，認識食物營養和加工方法，探索如何設計食品。",
    interest:"你喜歡研究包裝上的配料，對食物的味道和質感感到好奇。",
    tryIt:"比較兩款早餐穀物每 100 克的糖和蛋白質含量，畫成一張小圖表。",
    areas:["理學及環境","醫療及健康"],
    url:livingGuide
  },
  tourism:{
    learn:"了解旅遊、酒店和餐飲服務的運作，探討旅遊對居民和環境的影響。",
    interest:"你喜歡替人安排行程，也關心遊客和居民有甚麼不同需要。",
    tryIt:"為初到香港的家庭設計半天行程，列出交通時間、用餐地點和下雨時的後備方案。",
    areas:["航空、物流及旅遊","商業及金融","人文、語言及社會科學"],
    url:guides+"pshe/6.THS_C&A_Chi_Guide_c(2015.11.24)PSHE%20section.pdf"
  }
};

const appl="https://www.edb.gov.hk/tc/curriculum-development/cross-kla-studies/applied-learning/index-1.html";
const languages="https://www.hkeaa.edu.hk/tc/HKDSE/assessment/subject_information/category_c_subjects/other_resources";
export const alternatives={
  apl:{learn:"在工作情境中學理論、做練習。可探索「創意學習」「媒體及傳意」「商業、管理及法律」「服務」「應用科學」「工程及生產」六大範疇。",
    interest:"你想邊做邊學，先體驗某個行業的工作。",tryIt:"找一門感興趣的課程，查清上課地點、時間、交通和甄選安排。",url:appl},
  lang:{learn:"現有法語、德語、日語、韓語、西班牙語和烏爾都語。考評局公布由 2028 年文憑試起另有印地語。",
    interest:"你喜歡學新語言，願意持續練習聽、講、讀、寫。",tryIt:"查閱指定語言考試，向學校核對報名方法、考試日期及提交成績限期。",url:languages}
};
export const juniorOptions={...juniorSubjects,...alternatives};
