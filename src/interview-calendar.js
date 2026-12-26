// Each reminder is an all-day public notice. Exact personal times are never inferred.
export function hongKongDay(now = new Date()) {
  return new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Hong_Kong"}).format(now);
}
export function timeline(rows, day=hongKongDay()) {
  return rows.filter(row=>!row.intake && !row.archived)
    .flatMap(row=>row.schedule.dates.map((event,position)=>({row,event,position})))
    .filter(({event})=>(event.end ?? event.date)>=day)
    .sort((a,b)=>a.event.date.localeCompare(b.event.date)||a.row.index-b.row.index);
}

const compact = day => day.replaceAll("-","");
const quote = text => text.replaceAll("\\","\\\\").replace(/\r\n?|\n/g,"\\n").replace(/[,;]/g,"\\$&");
const utf8 = new TextEncoder();
function fold(line) {
  let width=0, result="";
  for (const point of line) {
    const bytes=utf8.encode(point).length;
    if (width+bytes>75) { result+="\r\n "; width=1; }
    result+=point;
    width+=bytes;
  }
  return result;
}

export function reminder(row, position, now = new Date()) {
  const event = row?.schedule.dates[position];
  if (!event || row.archived || row.intake || (event.end ?? event.date)<hongKongDay(now)) return;
  const end = new Date((event.end ?? event.date)+"T00:00:00Z");
  end.setUTCDate(end.getUTCDate()+1);
  const summary = "暫定 · "+ (row.code || row.title) + " · " + event.label;
  const description = [row.institution,row.title,row.schedule.note,
    "這是公開日程提醒，不代表已獲邀。請核對最新院校通知。",...row.schedule.sources.map(([,url])=>url)].join("\n");
  return [
    "BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Min Si Gin//Admissions//ZH-HK","BEGIN:VEVENT",
    "UID:"+[row.index,compact(event.date),position].join("-")+"@min-si-gin",
    "DTSTAMP:"+now.toISOString().replace(/[-:]|\.\d+/g,""),
    "DTSTART;VALUE=DATE:"+compact(event.date),
    "DTEND;VALUE=DATE:"+compact(end.toISOString().slice(0,10)),
    "SUMMARY:"+quote(summary),"DESCRIPTION:"+quote(description),"STATUS:TENTATIVE","TRANSP:TRANSPARENT",
    "BEGIN:VALARM","ACTION:DISPLAY","TRIGGER:-P1D","DESCRIPTION:"+quote(summary),"END:VALARM",
    "END:VEVENT","END:VCALENDAR",""
  ].map(fold).join("\r\n");
}

export function downloadReminder(row, position) {
  const data=reminder(row,position);
  if (!data) return;
  const link=document.createElement("a");
  link.href=URL.createObjectURL(new Blob([data],{type:"text/calendar;charset=utf-8"}));
  link.download="min-si-gin-"+row.index+"-"+row.schedule.dates[position].date+".ics";
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),30000);
}
