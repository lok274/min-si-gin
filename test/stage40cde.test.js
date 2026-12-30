import test from "node:test";
import assert from "node:assert/strict";
import {choiceHeader} from "../src/choice-view.js";
import {audiences,homeTools} from "../src/study-entry.js";
import {looks,newTrip,freshLook,describeLook,dress,shuffleLook,spots,stopIds,stopFor,items,shelfItems,
  discover,afterStamp,afterMission,pinItem} from "../src/fair-trip.js";
import {building} from "../src/fair-world.js";
import {avatar,mirror} from "../src/fair-avatar.js";
import {neighbour,mapScreen} from "../src/fair-map.js";
import {locker,gains} from "../src/fair-locker.js";
import {pieces} from "../src/fair-art.js";
import {newGame,stamp,advance,retry,pickEvent,swapEvent} from "../src/fair-game.js";
import {placePart} from "../src/fair-poster.js";
import {newMission,hunt,huntResult,shopResult,trade} from "../src/fair-missions.js";
import {work,workResult} from "../src/fair-work.js";

test("the new door is junior-only and the existing three invitations remain available",()=>{
  for(const [key,{grade}] of Object.entries(audiences)){
    const html=homeTools(key,[],()=>"")+(grade===3?choiceHeader(true):"");
    for(const token of ['data-fair-open="play"','data-fair-open="book"',"data-fair-mission","data-fair-explore"])
      assert.equal(html.split(token).length,grade<=3?2:1);
  }
});

test("160 distinct portraits, with no redundant skin choices for the cat",()=>{
  const drawings=new Set(),descriptions=new Set();
  for(const face of Object.keys(looks.face))
    for(const tone of face==="cat"?["warm"]:Object.keys(looks.tone))
      for(const coat of Object.keys(looks.coat))
        for(const extra of Object.keys(looks.extra)){
          const look={face,tone,coat,extra};
          drawings.add(avatar(look));
          descriptions.add(describeLook(look));
          const page=mirror(look,"");
          assert.equal(page.includes('data-part="tone"'),face!=="cat");
          assert.equal(page.match(/aria-pressed="true"/g).length,face==="cat"?3:4);
          assert.doesNotMatch(page,/NaN|undefined|<img/);
          for(const n of [0,.44,.99999]){
            const next=shuffleLook(look,()=>n);
            assert.notEqual(next.face,look.face);
            for(const [part,value] of Object.entries(next))assert.ok(looks[part][value]);
          }
        }
  assert.equal(drawings.size,160);
  assert.equal(descriptions.size,160);
  const start=freshLook(),cat=dress(start,"face","cat");
  assert.equal(dress(cat,"tone","light"),cat);
  assert.equal(dress(start,"toString","x"),start);
  assert.equal(dress(start,"extra","constructor"),start);
});

test("outfit edits are drafts, closing discards them and only apply changes the shared character",()=>{
  const trip=newTrip(),other=newTrip();
  const bag=locker(trip);
  bag.act("wardrobe","");
  bag.act("dress","face-bun");
  assert.match(bag.page(),/丸子頭、蜜糖/);
  assert.deepEqual(trip,other);
  assert.deepEqual(bag.act("returnToFair","").focus,["wardrobe",""]);
  assert.equal(bag.open,false);
  assert.deepEqual(trip,other);
  bag.act("wardrobe","");
  bag.act("dress","extra-glasses");
  assert.match(bag.act("applyLook","").say,/眼鏡/);
  assert.equal(trip.look.extra,"glasses");
  assert.equal(other.look.extra,"plain");
  bag.act("wardrobe","");
  bag.act("shuffle","");
  assert.deepEqual(trip.look,{...freshLook(),extra:"glasses"});
  assert.equal(locker(trip).open,false);
});

test("each of six destinations has a distinct scene before and after either experiment",()=>{
  const symbols=pieces(),artwork=new Set();
  assert.equal(stopIds.length,6);
  for(const id of stopIds){
    const {year,mission,choices}=spots[id];
    assert.equal(stopFor(year,mission),id);
    assert.equal(choices.length,2);
    for(const pick of [undefined,0,1]){
      const svg=building(id,pick);
      artwork.add(svg);
      for(const [,name] of svg.matchAll(/href="#cf-([^"]+)"/g))assert.ok(symbols.includes('id="cf-'+name+'"'),name);
    }
  }
  assert.equal(artwork.size,18);
  for(const {icon} of items)assert.ok(symbols.includes('id="cf-'+icon+'"'),icon);
});

test("arrow keys follow the visual grid, including corners in both layouts",()=>{
  const wide=[["studio","fair","hall"],["garden","shop","street"]];
  const tall=[["studio","garden"],["fair","shop"],["hall","street"]];
  for(const grid of [wide,tall])grid.forEach((row,y)=>row.forEach((id,x)=>{
    for(const [dir,dx,dy] of [["left",-1,0],["right",1,0],["up",0,-1],["down",0,1]])
      assert.equal(neighbour(id,dir,grid===tall),grid[y+dy]?.[x+dx]??id);
  }));
});

test("looking around never creates a game or consumes any main route or mission progress",()=>{
  const trip=newTrip(),g=newGame(2);
  g.mission=newMission(2);
  trade(g.mission,"buy",3);
  const saved=structuredClone(g);
  for(const id of stopIds){
    trip.at=id;
    const html=mapScreen(trip,year=>year===2?g:undefined,[]);
    assert.equal(html.match(/data-cf="travel"/g).length,6);
    assert.equal(html.match(/data-cf="observe"/g).length,2);
    assert.equal(html.match(/class="cf-you"/g).length,1);
    assert.ok(html.includes(spots[id].prompt));
    if(id==="shop")assert.match(html,/繼續任務/);
    assert.deepEqual(g,saved);
  }
  assert.equal(trip.collection.size,0);
});

function* orders(ids){
  if(!ids.length)yield [];
  for(const id of ids)for(const order of orders(ids.filter(i=>i!==id)))yield [id,...order];
}
test("all 720 walking orders collect six stickers once, without requiring a game or a perfect run",()=>{
  let count=0;
  for(const order of orders(stopIds)){
    count++;
    const trip=newTrip();
    for(const [i,id] of order.entries()){
      assert.deepEqual(discover(trip,id,i%2),i===5?[id,"campus"]:[id]);
      assert.deepEqual(discover(trip,id,i%2),[]);
    }
    assert.deepEqual(discover(trip,order[0],1),["both"]);
    assert.deepEqual(discover(trip,order[0],0),[]);
    assert.equal(trip.collection.size,8);
    assert.equal(trip.collection.get(order[0]),spots[order[0]].choices[0][1]);
  }
  assert.equal(count,720);
  const trip=newTrip();
  assert.deepEqual(discover(trip,"constructor",0),[]);
  assert.deepEqual(discover(trip,"shop",2),[]);
  assert.equal(trip.discoveries.size,0);
});
test("three badges require the intended actions as well as the original stamp",()=>{
  const trip=newTrip();
  const a=Object.assign(newGame(1),{motif:"rocket",headline:0});
  stamp(a);
  assert.deepEqual(afterStamp(trip,a),[]);
  retry(a);
  assert.ok(placePart(a,"art",186,110));
  assert.deepEqual(afterStamp(trip,a),[]);
  assert.ok(stamp(a));
  assert.deepEqual(afterStamp(trip,a),["layout"]);
  assert.deepEqual(afterStamp(trip,a),[]);
  assert.equal(a.earned,1);

  const b=Object.assign(newGame(2),{price:6,sales:24});
  stamp(b);advance(b);
  b.queue="split";
  stamp(b);
  assert.deepEqual(afterStamp(trip,b),[]);
  retry(b);b.helpers=2;
  assert.ok(stamp(b));
  assert.deepEqual(afterStamp(trip,b),["lines"]);
  assert.equal(b.earned,2);

  const c=newGame(3);
  pickEvent(c,"art");pickEvent(c,"ict");
  stamp(c);advance(c);c.blocks.ict="2";
  stamp(c);advance(c);c.blocks.art="4";
  assert.ok(stamp(c));
  assert.deepEqual(afterStamp(trip,c),[]);
  retry(c);swapEvent(c,"art","music");
  assert.ok(stamp(c));
  assert.deepEqual(afterStamp(trip,c),["switch"]);
  assert.equal(c.earned,3);
  assert.deepEqual([...trip.collection.keys()],["layout","lines","switch"]);
});

const round=(year,card=0)=>newMission(year,null,()=>(card+.01)/3);
function garden(count,card){
  const m=round(1,card);
  const {board}=hunt(m);
  m.path.push(...board.spots.slice(0,count),board.goal);
  m.end=huntResult(m);
  return m;
}
function shop(count,sales){
  const m=round(2);
  for(let n=0;n<count;n++)trade(m,"buy",1);
  trade(m,"price",4);trade(m,"open");
  sales.forEach((order,i)=>{
    if(i)trade(m,"next");
    for(let n=0;n<order;n++)trade(m,"sell");
  });
  m.end=shopResult(m);
  return m;
}
function street(options){
  const m=round(3);
  work(m,"visit","music");
  for(const i of options)work(m,"add",i);
  m.end=workResult(m);
  return m;
}

test("12 distinct ending cards use actual game outcomes and only the latest story of each kind",()=>{
  const trip=newTrip();
  const games=[
    garden(1,0),garden(2,0),garden(3,0),
    shop(6,[2,1,1]),shop(1,[1,0,0]),shop(4,[2,1,0]),shop(3,[1,0,0]),shop(1,[0,0,0]),
    street([0,1,2]),street([1,0,2]),street([1,2,1]),street([0,0,1])
  ];
  assert.equal(games.length,shelfItems("cards").length);
  for(const [i,m] of games.entries()){
    const id="end"+i;
    const snapshot=structuredClone(m);
    assert.deepEqual(afterMission(trip,m),i===1?[id,"replay"]:[id]);
    assert.deepEqual(afterMission(trip,m),[]);
    assert.equal(trip.collection.get(id),m.end.text);
    assert.deepEqual(m,snapshot);
  }
  const next=garden(1,1);
  assert.notEqual(next.end.text,trip.collection.get("end0"));
  assert.deepEqual(afterMission(trip,next),[]);
  assert.equal(trip.collection.get("end0"),next.end.text);
  assert.equal(trip.collection.size,13);
});

test("repeating one outcome or finishing one task in two different years gives no replay badge",()=>{
  const trip=newTrip();
  assert.deepEqual(afterMission(trip,round(1)),[]);
  assert.deepEqual(afterMission(trip,garden(1,0)),["end0"]);
  assert.deepEqual(afterMission(trip,garden(1,2)),[]);
  assert.deepEqual(afterMission(trip,street([0,0,0])),["end11"]);
  assert.deepEqual(afterMission(trip,{...garden(2,1),grade:3}),[]);
  assert.ok(!trip.collection.has("replay"));
});

test("locked badges hide their names, offer optional clues and never allow pinning",()=>{
  const trip=newTrip(),bag=locker(trip);
  bag.act("album","");bag.act("shelfType","badges");
  assert.equal(items.length,24);
  assert.equal(new Set(items.map(item=>item.id)).size,24);
  for(const {id,name,hint} of shelfItems("badges")){
    assert.ok(!bag.page().includes(name));
    assert.ok(!bag.page().includes(hint));
    bag.act("inspect",id);
    assert.ok(bag.page().includes(hint));
    assert.ok(!bag.page().includes(name));
    assert.ok(!bag.page().includes('data-cf="pin"'));
    assert.equal(pinItem(trip,id),false);
    assert.deepEqual(bag.act("showAlbum","").focus,["inspect",id]);
  }
  discover(trip,"studio",0);
  bag.act("inspect","campus");
  assert.deepEqual(bag.act("locate","garden"),{map:true,spot:"garden"});
  assert.equal(bag.open,false);
});

test("one pin at a time, no loss on removal, and no story markup interpreted as HTML",()=>{
  const trip=newTrip(),bag=locker(trip);
  const m=garden(1,1);
  m.end.text="<b>test</b>";
  assert.deepEqual(afterMission(trip,m),["end0"]);
  discover(trip,"studio",1);
  assert.equal(gains([]),"");
  assert.match(gains(["end0","studio"]),/物歸原主、飛天火箭/);
  bag.act("album","end0");
  assert.match(bag.page(),/&lt;b&gt;test/);
  bag.act("pin","end0");
  assert.equal(trip.pin,"end0");
  assert.match(avatar(trip.look,trip.pin),/#cf-bot/);
  assert.deepEqual(bag.act("returnToFair","").focus,["album","end0"]);
  pinItem(trip,"studio");
  assert.equal(trip.pin,"studio");
  pinItem(trip,"studio");
  assert.equal(trip.pin,"");
  assert.equal(trip.collection.size,2);
  assert.deepEqual(newTrip().collection,new Map());
});

test("a full shelf offers a next action instead of pointing to missing question marks",()=>{
  const trip=newTrip(),bag=locker(trip);
  bag.act("album","");
  bag.act("shelfType","badges");
  assert.match(bag.page(),/點問號/);
  for(const badge of shelfItems("badges"))trip.collection.set(badge.id,badge.text);
  assert.doesNotMatch(bag.page(),/點問號|神秘徽章/);
  assert.match(bag.page(),/隱藏徽章搵齊/);
  for(const item of items)trip.collection.set(item.id,item.name);
  for(const shelf of ["stickers","cards","badges"]){
    bag.act("shelfType",shelf);
    assert.match(bag.page(),/全部 24 件都搵齊喇/);
    assert.doesNotMatch(bag.page(),/睇提示/);
  }
});
