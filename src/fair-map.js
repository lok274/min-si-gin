import {button} from "./fair-boards.js";
import {routes} from "./fair-game.js";
import {icon,seal} from "./fair-art.js";
import {spots,spotName,stopIds,stopFor,years} from "./fair-trip.js";
import {building,grounds} from "./fair-world.js";
import {avatar} from "./fair-avatar.js";
import {gains,heading,lockerButtons} from "./fair-locker.js";
import {fairLabel,missionLabel,missionTitle} from "./study-entry.js";

const route=["","發現自己","體驗不同工作","選擇自己的路"];
const blurbs=["","設計海報、揀地點，再指揮機械人送貨。","試賣書籤、安排入場，再幫拍檔解決難題。","揀活動、排時間表，再為滿額嘅活動諗個後備方案。"];
function progress(g,y){
  const cleared=g?.log.length??0;
  return `<div class="cf-journey">
    <ol>${routes[y].map(([title,,symbol],index)=>`<li ${cleared===index?'aria-current="step"':""}>
      ${index<cleared?seal(symbol):icon(symbol)}
      <b>${title}</b><small>${index<cleared?"已過關":index===cleared?"而家喺呢度":`第 ${index+1} 關`}</small></li>`).join("")}</ol>
  </div>`;
}
export function mapBar(trip){
  return `<div class="cf-toolbar cf-kit">${lockerButtons(trip)}${button("book","護照")}</div>`;
}
function place(trip,id,choosing){
  const name=spotName(id,choosing),current=trip.at===id,pick=trip.discoveries.get(id),visited=pick!==undefined;
  const marker=current?`<span class="cf-you">${avatar(trip.look,trip.pin)}</span>`:"";
  return button("travel",`<span class="cf-building-frame">${building(id,pick)}${marker}</span>
    <span class="cf-caption">${visited?'<i aria-hidden="true">✓</i>':""}${name}</span>`,id,current,
    `class="cf-place" aria-label="${name}，${years[spots[id].year]}${spots[id].mission?"隨機任務":"主線"}${visited?"，已有貼紙":""}"`);
}
// The side activity and game invitation are distinct. Looking around never
// advances the story or discards a partly finished shift at the shop.
export function mapScreen(trip,getGame,found,choosing=false){
  const id=trip.at,spot=spots[id],pick=trip.discoveries.get(id);
  const y=spot.year,g=getGame(y),mission=missionTitle(y,choosing),name=spot.mission?mission:route[y];
  const main=g?fairLabel(g):"去"+spots[stopFor(y)].name;
  const action=spot.mission?missionLabel(g):main;
  return `<section class="cf-campus">
    <div class="cf-map-title">${heading("自由探索")}<span>地圖貼紙　${trip.discoveries.size} / 6</span></div>
    <p>點建築物或按方向鍵換站，可跨年級。</p>
    <div class="cf-outing">
      <div class="cf-grounds" role="group" aria-label="校園六個地點">
        ${grounds(false)}${grounds(true)}${stopIds.map(id=>place(trip,id,choosing)).join("")}
      </div>
      <div class="cf-destination">
        <div class="cf-stop">${building(id,pick)}<h4>${spotName(id,choosing)}</h4></div>
        <div class="cf-door"><b>${years[y]} · ${spot.mission?"隨機任務":"主線 3 關"}</b>
          ${button(spot.mission?"mission":"play",`${action} · ${name} →`,"",null,'class="cf-main"')}</div>
        <div class="cf-find">
          <p><b>小發現</b>　${spot.prompt}</p>
          <div class="cf-options">${spot.choices.map(([label],i)=>button("observe",label,i,pick===i)).join("")}</div>
          <p class="cf-response" data-cf-feedback>${pick===undefined?"揀一個攞貼紙。":spot.choices[pick][1]}</p>
          ${gains(found)}
        </div>
      </div>
    </div>
    <div class="cf-map-tools">
      ${button("returnMap","↑ 返地圖","",null,'class="cf-link"')}
      ${button(spot.mission?"play":"mission",spot.mission?years[y]+"主線 · "+main+" →":years[y]+" · "+mission+" →")}
      ${g&&!g.onlyMission?button("restart","重新玩"+years[y]+"主線","",null,'class="cf-link"'):""}
    </div>
    <details class="cf-route"><summary>${years[y]} · 冒險地圖　${g?.log.length??0} / 3 關</summary>
      <p>${blurbs[y]}</p>${progress(g,y)}</details>
  </section>`;
}
export function neighbour(id,dir,tall){
  const i=stopIds.indexOf(id);
  if(i<0)return id;
  const x=tall?i%2:Math.floor(i/2),y=tall?Math.floor(i/2):i%2;
  const col=x+(dir==="left"?-1:dir==="right"?1:0);
  const row=y+(dir==="up"?-1:dir==="down"?1:0);
  if(col<0||col>=(tall?2:3)||row<0||row>=(tall?3:2))return id;
  return stopIds[tall?row*2+col:col*2+row];
}
export function moveMarker(body,old){
  const player=body.querySelector(".cf-you");
  if(!player?.animate||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const start=body.querySelector(`[data-cf=travel][data-value="${old}"]`)?.getBoundingClientRect();
  if(!start)return;
  const end=player.closest("button").getBoundingClientRect();
  const dx=start.left-end.left,dy=start.top-end.top;
  if(!dx&&!dy)return;
  const distance=Math.abs(dx)+Math.abs(dy);
  const t=Math.abs(dx)/distance;
  const points=[{transform:`translate(${dx}px,${dy}px)`}];
  if(dx&&dy)points.push({transform:`translate(0,${dy}px)`,offset:t});
  points.push({transform:"translate(0,0)"});
  player.animate(points,{duration:Math.min(550,200+distance*.65),easing:"ease-in-out"});
}
