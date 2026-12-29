// Only whole, familiar phrases are interpreted as interests. Keep ordinary
// names, course codes and combinations of structured search terms literal.
const interests=[
  {words:["整game","做game","寫game","整遊戲","開發遊戲","打機","電腦及遊戲"],label:"遊戲與程式設計",
    subjects:["ict","design"],roles:/遊戲|程式員|動畫師/,courses:/遊戲|互動媒體|軟件工程/},
  {words:["幫人","幫助別人","幫助人","照顧人"],label:"助人工作",
    subjects:["health","ethics"],roles:/社會工作者|社會服務助理|護士|輔導員|教師/,courses:/護理|社會工作|輔導|幼兒教育/},
  {words:["動物","小動物","照顧動物","寵物"],label:"動物照顧",
    subjects:["bio","geog"],roles:/獸醫|動物|寵物/,courses:/獸醫|動物|寵物/},
  {words:["打波","踢波","做運動"],label:"體育與運動",
    subjects:["pe","bio"],roles:/運動|體育|康體/,courses:/體育|運動|康樂/},
  {words:["畫畫","繪畫","畫畫及設計"],label:"繪畫與設計",
    subjects:["art","design"],roles:/設計師|插畫師|動畫師/,courses:/視覺藝術|設計|動畫/},
  {words:["拍片","剪片","拍戲"],label:"影像製作",
    subjects:["art","ict","apl"],roles:/影片|攝影|動畫師|視覺特效/,courses:/電影|影視|媒體製作|動畫/},
  {words:["閱讀及創作"],label:"閱讀與創作",subjects:["clit","elit"],roles:/編輯|記者/,courses:/文學|創意寫作/}
];
export function interestFor(value){
  const text=value.normalize("NFKC").toLowerCase().replace(/\s+/g,"")
    .replace(/^(?:我)?(?:將來)?(?:好鍾意|好鐘意|鍾意|鐘意|喜歡|想學|想試|想)/u,"");
  return interests.find(item=>item.words.includes(text));
}
