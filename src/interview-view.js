import { hongKongDay, timeline } from "./interview-calendar.js";
import { checkedOn, scheduleCaption } from "./interview-review.js";

export function escapeHTML(value) {
  const replacements = {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};
  return String(value).replace(/[&<>"']/g, character => replacements[character]);
}
const esc = escapeHTML;
const sourceLinks = schedule => schedule.sources.map(([title,url]) =>
  `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(title)} ↗</a>`).join("");

function eventLine(row,position,day) {
  const event=row.schedule.dates[position];
  const expired=(event.end ?? event.date)<day;
  return `<div class="review-date"><div><time datetime="${esc(event.date)}">${esc(event.date)}</time>${
    event.end ? " 至 "+esc(event.end) : ""}<br>${esc(event.label)}</div>${expired
      ? '<span class="hint">已過</span>'
      : `<button class="back small" data-reminder="${row.index}" data-event="${position}">加入日曆</button>`}</div>`;
}
const calendarHint = "日期按香港時間列出。下載 .ics 後匯入日曆，內附前一天提醒。公開日程可能更改，請以個人通知為準。";

export function calendarView(rows) {
  const day=hongKongDay();
  const events=timeline(rows,day);
  const schools = [...new Set(events.map(({row})=>row.institution))];
  return `<p class="hint">只列有確實日期的申請限期和暫定場次。只公布月份的安排可在課程詳情查看。核對日期 ${checkedOn}。</p>
    <p class="hint">${calendarHint}</p>
    ${events.length ? `<label class="library-language">按院校查看
      <select class="select" data-calendar-school><option value="">所有院校</option>
      ${schools.map(s=>`<option value="${esc(s)}">${esc(s)}</option>`).join("")}</select></label>
      <p role="status" class="hint" data-calendar-count>共 ${events.length} 項日程</p>` : ""}
    ${events.length ? events.map(({row,position})=>
      `<article class="review-block" data-school="${esc(row.institution)}"><p class="hint">${esc(row.institution)}</p>
       <button class="path-text" data-library="${row.index}">${esc([row.code,row.title].filter(Boolean).join(" · "))} →</button>
       ${eventLine(row,position,day)}</article>`).join("") : '<p class="note">目前沒有已公布確實日期的未來場次。</p>'}`;
}

function practiceTip(row) {
  const {kind,tags}=row.schedule;
  if (["none","changed","assessment"].includes(kind)) return "";
  const [topic,caption] = tags.includes("group") ? ["collaboration","練習小組回應"]
    : tags.includes("portfolio") ? ["experience","練習講解創作經歷"]
    : tags.includes("audition") ? ["intro","練習試演前自我介紹"]
    : tags.includes("written") || tags.includes("test") ? ["evidence","練習材料分析"]
    : [];
  if (!topic) return "";
  return `<button type="button" class="outline small" data-practise-this="${row.index}" data-topic="${topic}" data-set="base-0" data-round="0">${caption} →</button> <span class="hint">模擬練習</span>`;
}

// The content review and the automatic source scan have different meanings.
// A successful GET cannot renew an academic year or confirm a personal invitation.
export function reviewWarning(row, day=hongKongDay()) {
  const {schedule:s}=row;
  if (row.archived || row.intake || !s.checkedOn) return "";
  if (row.year && Number(row.year.slice(0,4))<Number(day.slice(0,4))-(day.slice(5,7)<"09"?1:0))
    return "此學年的收生期已過，申請下一屆前請核對新通告。";
  if (s.dates.length && s.dates.every(d=>(d.end??d.date)<day))
    return "所列日期已過。若仍未收到通知，請向院校查詢後續安排。";
  const elapsed=Date.parse(day)-Date.parse(s.checkedOn);
  return elapsed>=14*86400000 ? "距離上次核對已滿兩星期，報名前請先重看院校通告。" : "";
}

function preparation(row,day) {
  const {schedule:s}=row;
  if (row.archived || row.intake) return "";
  const warning=reviewWarning(row,day);
  const prompts=s.kind==="none" ? "請確認其他評核、入學資格及申請期限，另留意選修科及語文要求。" :
    s.kind==="assessment" ? "核對測試時段、服裝、裝備及須帶文件。如有健康或無障礙需要，請提前聯絡院校。" :
    "按課程編號、申請途徑及年級核對日期、形式、面試語言、甄選要求、要帶的文件及提交限期。未列明的細節請先向學系確認。";
  return (warning ? '<p class="hint"><strong>'+esc(warning)+'</strong></p>' : "")+
    '<details data-review-details><summary>甄選、準備及核對紀錄</summary>'+
    s.info.map(([label,text])=>'<p class="hint"><strong>'+esc(label)+'</strong>　'+esc(text)+'</p>').join("")+
    '<p class="hint"><strong>自行核對</strong>　'+esc(prompts)+'</p>'+
    (s.revision ? '<p class="hint"><strong>'+esc(s.checkedOn)+' 更新</strong>　'+esc(s.revision)+'</p>' : "")+
    '</details>';
}

export function interviewPanel(row, rows) {
  const {schedule, intake}=row;
  const target=intake?.successor && rows.find(r=>!r.archived && !r.intake && r.institution===row.institution && r.title===intake.successor);
  const day=hongKongDay();
  return `<section class="review-block" data-interview="${schedule.kind}" aria-label="面試資料">
    <h4>面試資料 · ${esc(scheduleCaption(schedule))}</h4>
    <p>${esc(schedule.note)}</p>
    ${preparation(row,day)}
    ${target ? `<button class="path-text" data-library="${target.index}">查看現行課程 · ${esc(target.title)} →</button>` : ""}
    ${row.formerTitles ? `<p class="hint">舊名錄曾列作「${row.formerTitles.map(esc).join("」、「")}」。</p>` : ""}
    ${schedule.dates.map((_,i)=>eventLine(row,i,day)).join("")}
    ${schedule.dates.length ? `<p class="hint">${calendarHint}</p>` : ""}
    <p class="hint">${schedule.checkedOn ? "核對日期 "+schedule.checkedOn : "歷年紀錄，只供參考"} · ${sourceLinks(schedule)}</p>
    ${practiceTip(row)}
  </section>`;
}
