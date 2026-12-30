import {subjects} from "./dse.js";
import {referenceFor} from "./junior-reference.js";
import {occupationField} from "./occupation-fields.js";
import {occupationDetails} from "./occupation.js";

// Classroom ideas, grouped by work rather than by the degree's faculty.
// Keep these separate from the current programme's published requirements.
const projects={
  "公共安全":["geog ethics","在校園平面圖找一處容易擠塞的位置，畫出兩條疏導路線，說明各自的限制。"],
  "人事與行政":["bafs ict","為班會活動編排值日表，加入請假情境，試算怎樣替補才公平。"],
  "智能系統與數據":["ict econ","用虛構的校園小賣部銷量做預測，找出下雨天可能令預測失準的原因。"],
  "數碼創作與影像":["art ict","把同一則校園消息改成六格分鏡，讓同學指出哪一格最容易誤會。"],
  "建造與監督":["phy design","用相同數量的紙條砌兩座橋，記錄承重結果與接合位置的差異。"],
  "測量與規劃":["geog phy","用步距估算操場闊度，兩人比較結果，推論誤差來自哪裏。"],
  "法律與合規":["ethics history","就一條班規撰寫正反立場，各找一個例子，再提出較清楚的修訂。"],
  "中小學教學":["clit health","用三分鐘教同學一個概念，請他用自己的說法重述，再修改講解方式。"],
  "電機與機械":["phy design","拆解一件日常工具的動作步驟，用圖說明哪個位置改變了力的方向。"],
  "生產與材料":["chem design","比較兩種包裝材料的耐水性與用量，為圖書義賣挑選材料。"],
  "診所及醫務支援":["health ict","用虛構資料設計候診叫號畫面，說明哪些個人資料毋須展示。"],
  "藥物服務":["chem bio","模擬圖書館管理相似書名的書，設計雙重核對標籤並找出錯配。"],
  "市場與商務":["econ bafs","為班會義賣設計兩種定價，估算各要賣多少件才收回成本。"],
  "檢測與品質":["chem phy","三次量度同一件文具，記下誤差，改寫步驟讓同學重複測試。"],
  "研究與政策":["econ geog","設計三題匿名校園交通問卷，說明只訪問一班學生可能有哪些偏差。"],
  "軟件與互動產品":["ict design","用紙繪製借書程式，請同學試用，記下他第一次停下來的地方並改版。"],
  "醫療檢查":["bio phy","觀察兩張解像度不同的校園照片，記錄哪類細節容易看漏。"],
  "診療":["bio chem","閱讀一篇公開健康教育短文，分開列出觀察、推論和仍需求證的問題。"],
  "環境與能源":["geog phy","繪製課室不同時段的採光圖，試提兩項節能建議並列出驗證方法。"],
  "創意與設計":["art design","把一張活動海報改成黑白版本，詢問同學能否快速找到日期和地點。"],
  "幼兒教育":["health clit","設計一個五分鐘故事活動，加入圖卡，試想幼兒不回答時可怎樣引導。"],
  "科研與醫療產品":["bio chem","觀察不同光照下的盆栽，用表格分開記下控制因素和未能控制的因素。"],
  "物業服務":["bafs design","為學校活動場地設計巡查表，將問題按影響人數和急切程度排序。"],
  "資訊基建與保障":["ict design","用圖解釋學校借書系統需要哪些設備，構思停電時如何繼續借還書。"],
  "治療與復康":["bio pe","沿校園一條無障礙通道觀察轉彎、門闊和標示，繪圖提出一項改善。"],
  "採購與物流":["bafs geog","為圖書義賣設計送貨路線，把運費、時間和臨時缺貨列入考慮。"],
  "餐飲與烘焙":["food bafs","為班會茶點列出食材、成本和過敏原，試寫一張易讀的餐牌。"],
  "健康教育與營養":["food health","比較兩款食品標籤，換算成相同份量後，用一幅簡圖交代差異。"],
  "社會服務":["health ethics","查看公開社區服務地圖，從長者及青少年角度各提出一個服務缺口。"],
  "展覽與活動":["tourism art","為學校開放日規劃三個展位和參觀路線，加入雨天應變安排。"],
  "舞台與音樂":["music art","為同一段無聲校園片段設計兩套節奏，請同學比較感受。"],
  "金融與保險":["econ bafs","替虛構班會設計活動預算，估算參加人數減少一成時的影響。"],
  "航空維修":["phy design","設計紙飛機檢查清單，請另一組同學照清單找出摺法差異。"],
  "航空運作":["geog ict","模擬班機延誤，利用虛構時間表安排轉乘，向旅客解釋改動。"],
  "旅遊與款待":["tourism geog","替訪港學生設計半天社區行程，兼顧交通、預算和行動需要。"],
  "會計與審核":["bafs ict","用虛構收據核對班會帳簿，找出重複入帳並示範如何保留修正紀錄。"],
  "動物照顧":["bio chem","觀察公開動物直播，記錄行為頻率，把直接觀察與個人推測分開。"],
  "體育與康樂":["pe health","設計一個有不同難度選項的班際遊戲，說明如何讓每位同學參與。"],
  "學習支援":["health ict","把課堂指示改寫成逐步圖卡，邀請同學試用，記錄哪一步仍不清楚。"],
  "心理及輔導":["health ethics","兩人練習聆聽，一人分享虛構情境，另一人先重述重點再問開放問題。"],
  "護理":["health bio","用虛構的校園支援情境，寫下觀察、已做的事和下一步，再練習口頭交接。"],
  "語言與傳媒":["clit elit","比較同一則新聞的中英文標題，找出兩個用詞差異並寫一個較中性的版本。"]
};

export const fieldActivity=field=>projects[field]?.[1];

export function careerRoute(directory,row,title){
  const detail=occupationDetails(row,title);
  if(!detail||!directory.roles.get(title)?.includes(row))return null;
  const [codes,activity]=projects[detail.field.name];
  const peers=[...directory.roles.keys()].filter(other=>other!==title&&
    occupationField(other)===detail.field);
  // Prefer close occupations. If this is the only occupation in a field,
  // offer the current programme's other roles and distinguish their origin.
  const related=(peers.length?peers:detail.profile.roles.map(r=>r.title).filter(t=>t!==title&&directory.roles.has(t))).slice(0,4);
  return {activity,related,fromField:Boolean(peers.length),choices:codes.split(" ").map(id=>subjects[id]),
    reference:referenceFor(row)};
}
