import {escapeHTML as esc} from "./interview-view.js";
import {icon} from "./fair-art.js";
import {button} from "./fair-boards.js";
import {mirror,avatar} from "./fair-avatar.js";
import {spotName,shelves,items,shelfItems,itemFor,owned,dress,pinItem,shuffleLook,describeLook} from "./fair-trip.js";
import {activityStory} from "./fair-work.js";

export const heading=text=>`<h3 data-cf-title tabindex="-1">${text}</h3>`;
const patch=(item,got)=>`<span class="cf-patch cf-${item.shelf} ${got?"":"cf-mystery"}" aria-hidden="true">${got?icon(item.icon):"?"}</span>`;
export function profile(trip){
  const label="換造型，而家係"+describeLook(trip.look)+(trip.pin?"，佩戴"+itemFor(trip.pin).name:"");
  return button("wardrobe",avatar(trip.look,trip.pin)+"<span>換造型</span>","",null,`class="cf-look" aria-label="${label}"`);
}
export function lockerButtons(trip){
  return profile(trip)+button("album",icon("ticket")+"收藏冊","",null,'class="cf-pouch"');
}
export function gains(found){
  if(!found.length)return "";
  const rewards=found.map(itemFor);
  return `<div class="cf-gains">${button("album",patch(rewards[0],true)+
    `<span><b>新收藏</b>　${rewards.map(i=>i.name).join("、")}</span><span aria-hidden="true">→</span>`,rewards[0].id)}</div>`;
}
function album(trip,shelf,choosing){
  const list=shelfItems(shelf);
  const selected=itemFor(trip.pin);
  const hint={stickers:"每站玩「小發現」可攞一張貼紙。",cards:"每種任務結局一張卡，各自保留最新故事。",
    badges:"點問號睇提示，唔使集齊。"};
  const guidance=trip.collection.size===items.length?`全部 ${items.length} 件都搵齊喇！`:
    list.every(i=>owned(trip,i.id))?shelves[shelf]+"搵齊喇！":hint[shelf];
  return `<div class="cf-album">
    <div class="cf-identity">${avatar(trip.look,trip.pin)}<div>${heading("我的收藏冊")}
      ${selected?"<p>已佩戴 · "+selected.name+"</p>":trip.collection.size?"<p>揀一件扣喺外套。</p>":""}</div></div>
    <div class="cf-tabs" role="group" aria-label="收藏種類">${Object.entries(shelves).map(([id,label])=>{
      const group=shelfItems(id);
      return button("shelfType",label+`<small>${group.filter(i=>owned(trip,i.id)).length} / ${group.length}</small>`,id,id===shelf);
    }).join("")}</div>
    <p class="cf-note" data-cf-feedback>${guidance}</p>
    <div class="cf-case">${list.map((item,i)=>{
      const got=owned(trip,item.id),pinned=trip.pin===item.id;
      const name=got?item.name:item.shelf==="badges"?"神秘徽章 "+(i+1):spotName(item.spot,choosing)+(shelf==="cards"?" "+(list.slice(0,i).filter(v=>v.spot===item.spot).length+1):"");
      return button("inspect",patch(item,got)+`<b>${name}</b><small>${pinned?"✓ 已佩戴":got?"查看收藏":"睇提示"}</small>`,item.id,null,
        `class="cf-piece${got?" is-found":""}${pinned?" is-pinned":""}"`);
    }).join("")}</div>
    </div>`;
}
function inspect(trip,id,choosing){
  const info=itemFor(id);
  const got=owned(trip,id),pinned=trip.pin===id;
  const spot=id==="campus"?shelfItems("stickers").find(i=>!owned(trip,i.id))?.spot??info.spot:info.spot;
  const hint=info.shelf==="stickers"?"去"+spotName(spot,choosing)+"試一個小發現。":info.hint;
  const story=got?trip.collection.get(id):hint;
  return `<section class="cf-inspect">
    ${patch(info,got)}
    <p class="cf-kicker">${shelves[info.shelf]} · ${got?"已收藏":"提示"}</p>
    ${heading(got?info.name:"可以點樣搵到？")}
    <p class="cf-result">${esc(choosing?activityStory(story):story)}</p>
    ${got?`<div class="cf-wearing">${avatar(trip.look,id)}
      <div><p data-cf-feedback>${pinned?"已佩戴 · ":"效果預覽 · "}${info.name}</p>
      ${button("pin",pinned?"放回收藏冊":"扣喺外套",id,pinned,'class="cf-main"')}</div></div>`:""}
    <div class="cf-actions">${button("locate","去"+spotName(spot,choosing)+" →",spot,null,got?'':'class="cf-main"')}</div>
    </section>`;
}

// These are temporary views on top of a single game. They never call start,
// stamp, restart or draw a new mission. Closing the dialog discards a draft.
export function locker(trip,choosing=false){
  let source=null,draft=null,shelf="stickers",item="";
  const hide=()=>{
    const focus=source;
    source=null;draft=null;item="";
    return {focus};
  };
  function page(){
    if(!source)return "";
    const nav=`<div class="cf-toolbar cf-drawerbar">${button("returnToFair","← "+(draft?"取消":"返回"))}${
      draft?heading("換個造型"):item?button("showAlbum","全部收藏"):button("showMap","自由探索 →")}</div>`;
    return nav+(draft?mirror(draft,trip.pin):item?inspect(trip,item,choosing):album(trip,shelf,choosing));
  }
  function act(key,value){
    if(!source){
      if(key==="wardrobe")draft={...trip.look};
      else if(key==="album"){
        item=itemFor(value)?.id??"";
        if(item)shelf=itemFor(item).shelf;
      }else return null;
      source=[key,value];
      return {};
    }
    if(key==="returnToFair")return hide();
    if(draft){
      if(key==="applyLook"){
        trip.look=draft;
        return {...hide(),say:"已換造型。"+describeLook(trip.look)};
      }
      if(key==="shuffle")draft=shuffleLook(draft);
      if(key==="dress")draft=dress(draft,...value.split("-"));
    }else if(key==="inspect"&&itemFor(value)){
      item=value;return {};
    }else if(key==="showAlbum"){
      const focus=["inspect",item];
      item="";return {focus};
    }else if(key==="shelfType"&&Object.hasOwn(shelves,value)){
      shelf=value;
    }else if(key==="pin"&&item===value&&pinItem(trip,value)){
      return {focus:[key,value],say:(trip.pin?"已佩戴":"已放回收藏冊，")+itemFor(value).name};
    }else if(key==="showMap"||key==="locate"){
      hide();
      return {map:true,spot:value};
    }
    return {focus:[key,value]};
  }
  return {act,page,get open(){return Boolean(source);}};
}
