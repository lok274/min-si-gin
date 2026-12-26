// These are conversation cues, not marks. A clause may express several things
// (for example, a named source AND a measured result). Keep the source text
// alongside each match so a quoted detail always belongs to the student.
const cues = {
  noExperience: /(?:未曾|未有|未|從未|从未|沒(?:有)?|没(?:有)?|冇|不曾|無)(?:任何|呢方面|這方面|實際|親手|親身|親自|直接|真正|相關|相关|類似|类似|實習|工作|實踐|面試|義工|領導|的|嘅|呢種|這種|咁嘅|這樣的){0,5}(?:經驗|经验|經歷|经历|試過|试过|參與|參加|接觸|實習過|做過|做过|負責|负责|帶領|带领|主導)|只(?:係|是|有)旁觀|\b(?:(?:no|without|lack(?:ing)?|(?:don['’]t|do not|never) have)(?: any| prior| previous| real-world| practical| direct| hands-on| relevant| real| personal| work| similar| much| actual)* experience|(?:never|haven['’]t|have not|not yet|didn['’]t|did not)(?: personally| actually| directly| yet| ever)* (?:done|do|tried|try|work(?:ed)?|had|participat(?:e|ed)|taken part|been involved|used|organi[sz](?:e|ed)|plan(?:ned)?|design(?:ed)?|handl(?:e|ed)|experienced|led|joined|been able to))\b/iu,
  observer: /(?:(?:只係|只是|只有|只)(?:見到|看到|留意到|睇到|旁觀|看過|睇過|見過)|我(?:只係|只是|只|曾經|曾|就|有|親眼)?(?:觀察|旁觀|發現|見到|看見|看到|留意到|聽到|睇到|注意到|觀摩)|旁觀者|觀察到|\bI(?: only| just| personally)? (?:observed|noticed|saw|heard|watched|witnessed)|\b(?:an observer|just watching)\b)/iu,
  team: /(?:我哋|我們|我们|大家一齊|大家一起|全組|成組|整組|小組(?:一齊|一起|共同|負責|做|完成|決定|設計|安排|舉辦|舉行|收集|改善|合作)|團隊|合作完成|組員一齊|\b(?:we|our (?:group|team|class)|my (?:team|group)|as a team|together we)\b)/iu,
  individual: /(?:我(?!哋|們|们|嘅|的|想學|希望學|想了解|希望了解|(?:只係|只是)?(?:見到|觀察|旁觀|發現|睇到|看到|留意|注意|聽到|看見))[^，,。.!?！？]{0,12}(?:主動|提出|提議|幫過|幫忙|幫助|幫手|幫[同老長]|參加過|參與過|負責|负责|邀請|協助|設計|整理|核對|製作|修改|試過|試咗|嘗試|協調|檢查|收集|分析|帶領|跟進|量度|寫|問|教|請|溝通|記錄|安排|測試|決定|選擇|比較)|由我|我(?:本人|自己|親手|親自|個人)(?!冇|未|沒|不)|\b(?:my (?:role|task|job|responsibility|contribution)|I (?!only (?:watched|observed)|(?:saw|watched|observed|noticed|heard|think|believe)\b)(?:personally |then |also |first |was |am )?(?:responsible|led|designed|organised|organized|ran|checked|handled|collected|built|compared|created|suggested|tested|helped|interviewed|wrote|counted|revised|measured|recorded|analysed|analyzed|decided|chose))\b)/iu,
  action: /(?:負責|负责|協調|协调|分工|安排|準備|舉行|舉辦|協助|分發|參加過|參與過|畫圖|繪圖|整理|記錄|记录|設計|设计|測試|测试|驗證|验证|核對|核对|分析|比較|比较|修正|修改|收集|訪問|访问|量度|檢查|检查|嘗試|試行|實行|執行|製作|帶領|幫助|協助|邀請|提出|提議|詢問|完成|舉辦|\b(?:responsible for|led|coordinat\w*|organis\w*|organiz\w*|design\w*|collect\w*|record(?:ed|ing)?|measur\w*|test(?:ed|ing)?|check\w*|verif\w*|analys\w*|analyz\w*|compar\w*|revis\w*|interviewed|built|wrote|ask(?:ed)?|help(?:ed)?|created|modified|changed|run|ran|start|pilot|try|tried|proposed|suggested|counted)\b)/iu,
  choice: /(?:決定|决定|選擇|选择|揀咗|先揀|優先|优先|\b(?:decided|chose|choose|prioritis(?:ed|e)|prioritiz(?:ed|e)|opted for)\b)/iu,
  challenge: /(?:分歧|意見不合|意見唔同|出錯|出错|出問題|遇到|困難|困难|未能|唔成功|有矛盾|搞錯|搞错|\b(?:disagreed?|conflicts?|struggled?|failed|inconsistent|mistakes?|missed|got stuck)\b)/iu,
  learning: /(?:想(?:學|学|掌握|了解|培養|探索|研究)|希望(?:學|学|掌握|了解|培養|培养)|\b(?:want(?:ed)? to (?:learn|understand|develop|explore)|hope to (?:learn|develop)|learn more about|interested in learning)\b)/iu,
  future: /(?:我(?:將會|會先|会先|打算|計劃|會嘗試|會試|會用|會做|會安排)|如果(?:有機會|畀我|讓我)|假如|\b(?:I(?:['’]d|['’]ll| would| will| plan to| intend to)|if I (?:could|had|were))\b)/iu,
  result: /(?:\d+(?:\.\d+)?\s*[%％]|(?:減少|增加|提高|改善|降低|縮短|上升|多咗|少咗|多了|少了|快咗|慢咗|下降|下跌|提升了|變成|成功率|完成率|錯誤率|成功提交|减少|缩短)|\b(?:reduc(?:ed|tion)|increased|improved|decreased|dropped|saved|rose|grew|fell|cut by|went (?:up|down)|success rate|completion rate|error rate)\b)/iu,
  change: /(?:從|由|从)\s*[零〇兩一二三四五六七八九十百千\d][^，,。.!?！？]{0,18}(?:到|至|變成|變為|變做)\s*[零〇兩一二三四五六七八九十百千\d]|\bfrom\s+(?:\d+(?:\.\d+)?|one|two|three|four|five|six|seven|eight|nine|ten)\b[^,;!?]{0,22}\bto\s+(?:\d|one|two|three|four|five|six|seven|eight|nine|ten)/iu,
  baseline: /(?:本來|原本|原先|改(?:善|動|版|良)?前|之前|起初|事前|最初|\b(?:before|initially|previously|originally)\b).{0,14}[零〇兩一二三四五六七八九十百千\d]/iu,
  later: /(?:依家|現在|而家|之後|後來|最後|改(?:善|動|版|良)?後|\b(?:after(?:wards)?|later|now|finally)\b).{0,14}[零〇兩一二三四五六七八九十百千\d]/iu,
  source: /(?:原始(?:資料|紀錄|記錄|表格|單據)|報名(?:表|紀錄|記錄)|出席(?:表|紀錄|記錄)|點名(?:表|冊)|問卷(?:結果|數據|回覆)|系統(?:紀錄|記錄|日誌)|數據來源|計時(?:器|表|紀錄|記錄)|訪談紀錄|觀察表|統計表|測試(?:記錄|紀錄|報告)|\b(?:logs?|attendance sheets?|timesheets?|sign[- ]?up (?:forms?|records?)|survey (?:results?|data|responses?)|original (?:records?|data|notes)|time[- ]?stamps?|test (?:records?|reports?)|raw data)\b)/iu,
  checked: /(?:根據|按(?:照)?(?:原始|報名|出席|測試|紀錄|記錄|問卷)|翻查|查閱|核對|對照|重新點算|逐項點算|比較|驗證|複核|顯示|證實|\b(?:based on|according to|using|used|checked|verified|compared|confirmed|showed|reviewed|cross-checked)\b)/iu,
  noProof: /(?:未|冇|沒有|無法|唔能夠|不能)(?:有|能|再|做)?(?:核對|驗證|資料|證據|數據|紀錄|記錄|確認)|\b(?:no (?:data|evidence|records?)|(?:not|never|didn['’]t|couldn['’]t) (?:check|verify|confirm|measure))\b/iu,
  reflection: /(?:反思|回想|回顧|從中學到|从中学到|令我學識|令我學到|我學識|^(?:亦|先|因此|從中)?(?:學到|學會|明白到|意識到)|做完先知道|我(?:先|終於|因此|從中|亦)?(?:學到|學會|明白到|了解到|意識到|領悟到)|令我明白|讓我明白|下次我|如果再做|\b(?:(?:I|and) (?:learn(?:ed|t)|reali[sz]ed|came to understand)|taught me|looking back|in hindsight|next time|if I did it again)\b)/iu,
  metric: /(?:準則|標準|指標|所需時間|需時|錯(?:漏|誤)(?:次數|數量|率)|成功(?:人數|次數|率)|完成人數|完成率|通過率|前後(?:比較|變化|差異)|比較前後|測量時間|記錄時間|計時|\b(?:criterion|metric|completion time|time taken|number of|how many|how long|(?:error|completion|success|pass) rates?|before and after|measure whether)\b)/iu,
  constraint: /(?:限制|局限|風險|資源|預算|成本|人手|時間不足|時間有限|唔夠時間|樣本(?:太|偏|較|只|很|細|少|小)|偏差|未必|只(?:得|有|能|可以)|\b(?:constraints?|limitations?|risks?|budget|limited|costs?|small sample|bias(?:ed)?|shortage|not enough|may not|might not|only)\b)/iu
};

// Use clause boundaries for negation. Never turn "I did not design it" into
// evidence of personal action, or let a denied role erase a different real one.
const deniedRole = /(?:唔係|並非|不是|並不|不|唔|沒(?:有)?|没(?:有)?|冇|未(?:曾)?)(?:由我|我|親自|直接|親手|自己|實際|曾經|曾|再|去|做)?(?:負責|负责|主導|參與|參加|帶隊|帶領|設計|设计|整理|記錄|檢查|核對|收集|協助|安排|製作|修改|策劃|幫忙|試過|測試)|\b(?:wasn['’]t|was not|am not|not|never|didn['’]t|did not|haven['’]t|have not)(?: actually| personally| directly| been| the one who)* (?:responsible|in charge|lead|led|design(?:ed)?|organis\w*|organiz\w*|check\w*|plan\w*|handle\w*|collect\w*|test\w*|writ\w*|wrote|take part|part of|involved|help\w*)\b/iu;
const doubleNegative = /(?:唔係|並非|并非|不是|不代表|唔代表)(?:話|說|说)?(?:我)?(?:完全|一啲|一點|一点)?(?:都)?$|\b(?:not true that|isn['’]t true that|not the case that|wrong to say|not that|not)(?: i(?: have| had)?)?\s*$/iu;
const observing = /(?:淨係|净系|只是|只係|只在|只喺|只)(?:[^，,。.!?！？]{0,10})(?:看|睇|聽|听|觀摩|旁觀)|\bI (?:just|only) (?:listened|looked on|stood by)\b/iu;

export function scanAnswer(answer) {
  const found = {};
  const clauses = answer.split(/[\r\n。！？!?；;，]+|,(?=\s)|\.(?=\s|$)|(?:但是|但係|但|不過|不过|而是|而係|\bbut\b)(?=\s*(?:我|I\b|we\b))/iu);
  for (const raw of clauses) {
    const text = raw.trim();
    if (!text) continue;
    const negative = cues.noExperience.exec(text);
    const denied = deniedRole.exec(text);
    const observer = observing.exec(text);
    const negated = negative && !doubleNegative.test(text.slice(0,negative.index));
    if (observer) found.observer={text,index:observer.index};
    if (denied && !negative) found.deniedRole={text,index:denied.index};
    if (negated) found.noExperience={text,index:negative.index};
    for (const [kind,pattern] of Object.entries(cues)) {
      if (kind === "noExperience") continue;
      if (kind === "individual" && (observer || cues.observer.test(text))) continue;
      if ((denied || negated) && ["individual","action","future","choice","team"].includes(kind)) continue;
      const match = pattern.exec(text);
      if (match) found[kind] = {text,index:match.index};
    }
  }
  return found;
}

export function excerpt({text,index}) {
  const characters = Array.from(text);
  const limit = 84;
  if (characters.length <= limit) return text;
  const marker = Array.from(text.slice(0,index)).length;
  const from = Math.min(Math.max(0,marker - 20),characters.length - limit);
  const to = from + limit;
  return (from ? "…" : "") + characters.slice(from,to).join("").trim() + (to < characters.length ? "…" : "");
}
