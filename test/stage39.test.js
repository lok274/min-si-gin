import test from "node:test";
import assert from "node:assert/strict";
import {
  routes, newGame, program, grid, hintStep, stepTo, directions, places, motifs,
  extras, headlines, prices, sales, shop, queues, pickEvent, swapEvent, events,
  eventSlots, timetable, itinerary, ready, stamp, advance, retry, reflect, preferences
} from "../src/fair-game.js";
import {boardFor} from "../src/fair-boards.js";
import {pieces} from "../src/fair-art.js";
import {subjectNames} from "../src/junior-plan.js";
import {juniorOptions} from "../src/junior-subjects.js";
import {audiences,homeTools} from "../src/study-entry.js";
import {continuation} from "../src/learning-progress.js";

function complete(g){
  const n=g.log.length;
  assert.equal(stamp(g),true);
  assert.equal(stamp(g),false);
  assert.equal(g.log.length,n+1);
  assert.equal(g.phase,"stamp");
  assert.ok(g.log[n].text);
  assert.ok(g.log[n].ids.every(id=>juniorOptions[id]&&subjectNames[id]));
  advance(g);
  assert.equal(g.phase,n===2?"reflect":"play");
}
function finish(g){
  assert.equal(g.earned,3);
  const choices=preferences(g);
  assert.equal(choices.at(-1),"我仲未知道");
  reflect(g,-1);
  assert.equal(g.phase,"reflect");
  reflect(g,choices.length-1);
  assert.equal(g.favorite,"我仲未知道");
  assert.equal(g.phase,"done");
  assert.equal(stamp(g),false);
  assert.equal(g.earned,3);
}
test("the fair is on S1 and S2 home pages and inside S3 interest activities",()=>{
  const keys="junior match role dse path list progress updates portfolio".split(" ");
  const chip=k=>`<button data-planner="${k}"></button>`;
  for(const id of ["",...Object.keys(audiences)]){
    const page=homeTools(id,keys,chip),junior=audiences[id]?.grade<=3;
    assert.equal(page.includes("校園嘉年華"),audiences[id]?.grade<=2);
    const exploring=["start","explore"].includes(id);
    assert.equal(page.match(/data-fair-open/g)?.length??0,exploring?3:0);
    assert.equal(page.match(/data-planner=/g)?.length??0,exploring?0:junior?1:["senior","plan","apply"].includes(id)?2:9);
    assert.equal(page.match(/data-task-menu/g)?.length??0,junior||["senior","plan","apply"].includes(id)?0:1);
    if(exploring){
      assert.match(page,/data-fair-open="interests"/);
      assert.doesNotMatch(page,/選科|科目|升學|課程|入學|面試|聯招|DSE/);
      continue;
    }
    if(junior){
      assert.doesNotMatch(page,/開始冒險|升學|課程|入學|面試|聯招|DSE/);
      assert.match(page,/探索興趣/);
      assert.match(page,/揀高中選修科/);
    }
  }
});
test("three complete routes, nine unique stamp titles and pictures, 22 readable options",()=>{
  assert.throws(()=>newGame(4));
  for(const year of [1,2,3]){
    assert.equal(routes[year].length,3);
    assert.equal(stamp(newGame(year)),false);
  }
  const levels=Object.values(routes).flat();
  for(const field of [1,2])assert.equal(new Set(levels.map(r=>r[field])).size,9);
  const defs=pieces();
  for(const [,,key] of levels)assert.ok(defs.includes(`id="cf-${key}"`));
  assert.equal(Object.keys(juniorOptions).length,22);
  for(const [id,option] of Object.entries(juniorOptions)){
    assert.ok(subjectNames[id]&&option.learn&&option.tryIt);
    assert.match(option.url,/^https:\/\//);
  }
});
test("each poster accepts both orderings and either layout, preserving the chosen art",()=>{
  const results=new Set();
  for(const motif of Object.keys(motifs))for(const headline of headlines.keys())for(const center of [true,false]){
    const g=Object.assign(newGame(1),{headline,center});
    assert.equal(ready(g),false);
    g.motif=motif;
    results.add(boardFor(g).art);
    complete(g);
    assert.ok(g.log[0].text.includes(motifs[motif])&&g.log[0].text.includes(headlines[headline]));
    g.place="trees";
    assert.ok(boardFor(g).art.includes("cf-"+motif));
  }
  assert.equal(results.size,18);
});
function firstYear(place){
  const g=Object.assign(newGame(1),{motif:"ice",headline:0});
  complete(g);
  g.place=place;
  return g;
}
test("all site and equipment combinations give guidance, each target can be reached",()=>{
  for(const [place,{need,target}] of Object.entries(places)){
    const g=firstYear(place);
    for(const extra of Object.keys(extras)){
      g.extra=extra;
      assert.equal(ready(g),need===extra);
      if(need!==extra)assert.ok(boardFor(g).outcome.includes(extras[need]));
    }
    g.extra=need;
    complete(g);
    assert.equal(ready(g),false);
    for(let n=0;n<12&&!ready(g);n++)program(g,"hint");
    assert.equal(g.path.at(-1),target);
    const n=g.moves.length;
    program(g,"left");
    assert.equal(g.moves.length,n);
    complete(g);
    finish(g);
  }
});
test("hints lead to the stall from every reachable square, even after a detour",()=>{
  for(let start=0;start<grid.rows*grid.cols;start++){
    if(grid.blocked.includes(start))continue;
    for(const {target} of Object.values(places)){
      let here=start;
      const seen=new Set();
      while(here!==target){
        assert.ok(!seen.has(here));
        seen.add(here);
        const step=hintStep(here,target);
        assert.ok(Object.hasOwn(directions,step));
        here=stepTo(here,step);
        assert.ok(here!==null&&!grid.blocked.includes(here));
      }
      assert.equal(hintStep(here,target),null);
    }
  }
});
test("boundaries, tree, undo, reset and a full command list never consume extra steps",()=>{
  const g=firstYear("court");
  g.extra="shade";complete(g);
  for(const key of ["down","left","undo","reset"])program(g,key);
  assert.deepEqual(g.path,[grid.start]);
  program(g,"right");
  assert.match(program(g,"up"),/行唔到/);
  assert.equal(g.moves.length,1);
  program(g,"undo");
  assert.deepEqual(g.path,[grid.start]);
  for(let i=0;i<6;i++){program(g,"up");program(g,"down");}
  assert.match(program(g,"hint"),/放滿/);
  assert.equal(g.path.length,13);
  assert.equal(stamp(g),false);
  program(g,"reset");
  assert.deepEqual(g.moves,[]);
  assert.deepEqual(g.path,[grid.start]);
});
test("shop computes the first whole break-even quantity, revenue and balance for all settings",()=>{
  for(const price of prices)for(const sold of sales)for(const cost of [120,150]){
    const s=shop(price,sold,cost);
    assert.ok(s.needed*price>=cost&&(s.needed-1)*price<cost);
    assert.equal(s.income,sold*price);
    assert.equal(s.balance,sold*price-cost);
  }
  const g=Object.assign(newGame(2),{sales:18});
  assert.equal(stamp(g),false);
  assert.match(boardFor(g).art,/18 \/ 30/);
  g.price=6;
  assert.match(boardFor(g).outcome,/20 張回本.*108.*12/);
  complete(g);
  assert.match(g.log[0].text,/尚欠 \$12/);
});
test("mixed and split queues use the right number of staff and never lose pupils",()=>{
  assert.deepEqual([false,true].map(rush=>queues("single",1,rush).left),[3,4]);
  assert.deepEqual([1,2].map(h=>queues("split",h).left),[4,0]);
  assert.deepEqual([1,2,3].map(h=>queues("split",h,true).left),[4,0,4]);
  for(const rush of [true,false])for(let h=1;h<(rush?4:3);h++){
    const q=queues("split",h,rush);
    assert.equal(q.tickets+q.walkIn,q.left);
    assert.equal(q.people-q.left,Math.min(8,h*4)+Math.min(q.people-8,(q.staff-h)*4));
  }
});
function secondYear(){
  const g=Object.assign(newGame(2),{price:5,sales:24});
  complete(g);assert.equal(stamp(g),false);
  g.queue="single";
  complete(g);
  assert.match(boardFor(g).art,/fair-campus/);
  assert.equal(stamp(g),false);
  return g;
}
test("a cost increase requires enough revenue from just 24 sales, with clear stock limits",()=>{
  for(const price of prices){
    const g=Object.assign(secondYear(),{branch:"cost",newPrice:price});
    if(price===4)assert.match(boardFor(g).outcome,/得 30 張/);
    assert.equal(ready(g),price>=7);
    if(price>=7){
      complete(g);
      assert.ok(g.log[2].text.includes("$"+(price*24-150)));
      finish(g);
    }
  }
});
test("switching branches requires a fresh solution and rewards the branch actually used",()=>{
  const g=Object.assign(secondYear(),{branch:"cost",newPrice:8});
  assert.equal(ready(g),true);
  g.branch="rush";assert.equal(ready(g),false);
  g.newQueue="single";assert.equal(ready(g),false);
  g.newQueue="split";assert.equal(ready(g),false);
  g.newHelpers=2;complete(g);
  assert.match(g.log[2].text,/16 位/);
  reflect(g,2);
  assert.equal(g.favorite,"兩樣都想試");
});
function thirdYear(ids){
  const g=newGame(3);
  ids.forEach(id=>pickEvent(g,id));
  complete(g);
  assert.equal(stamp(g),false);
  return g;
}
test("activities can be toggled and replaced without duplicates or a fourth choice",()=>{
  const g=newGame(3);
  pickEvent(g,"missing");
  pickEvent(g,"art");
  assert.equal(ready(g),false);
  for(const id of ["ict","bio","music"])pickEvent(g,id);
  assert.deepEqual(g.ids,["art","ict","bio"]);
  pickEvent(g,"ict");pickEvent(g,"pe");complete(g);
  swapEvent(g,"art","pe");swapEvent(g,"art","unknown");
  swapEvent(g,"missing","ict");
  assert.deepEqual(g.ids,["art","bio","pe"]);
  swapEvent(g,"bio","bafs");
  assert.deepEqual(g.blocks,{art:"1",bafs:"1",pe:"1"});
  assert.deepEqual(g.log[0].ids,["art","bio","pe"]);
});
test("all two- and three-activity combinations can resolve clashes and a sold-out session",()=>{
  const ids=Object.keys(events);
  let tested=0;
  for(let mask=0;mask<1<<ids.length;mask++){
    const set=ids.filter((_,i)=>mask&(1<<i));
    if(![2,3].includes(set.length))continue;
    const [first,second,third]=set;
    for(const a of ["1","2","3"])for(const b of ["1","2","3"])for(const c of third?["1","2","3"]:[null]){
      const g=thirdYear(set);
      g.blocks[first]=a;g.blocks[second]=b;
      if(third)g.blocks[third]=c;
      const noClash=new Set(Object.values(g.blocks)).size===set.length;
      assert.equal(ready(g),noClash);
      if(!noClash)continue;
      complete(g);
      assert.equal(timetable(g).status,"blocked");
      assert.ok(!eventSlots(g,first).includes(a));
      assert.ok(eventSlots(g,first).includes("4"));
      assert.ok(!eventSlots(g,second).includes("4"));
      const saved=structuredClone(g.first);
      g.blocks[first]=b;
      assert.equal(ready(g),false);
      g.blocks[first]="4";
      assert.match(itinerary(g),/14:00/);
      complete(g);
      assert.deepEqual(g.first,saved);
      finish(g);
      tested++;
    }
  }
  assert.equal(tested,(15+20)*6);
});
test("an alternative activity can use the original time, while the full session stays closed",()=>{
  const g=thirdYear(["bio","music"]);
  g.blocks.bio="3";
  complete(g);
  swapEvent(g,"bio","pe");
  assert.equal(g.blocks.pe,"3");
  assert.equal(ready(g),true);
  swapEvent(g,"pe","bio");
  assert.equal(stamp(g),false);
  g.blocks.bio="4";
  swapEvent(g,"bio","ict");
  assert.notEqual(g.blocks.ict,"4");
  g.blocks.ict="3";
  complete(g);
  assert.deepEqual(g.first,{ids:["bio","music"],blocks:{bio:"3",music:"1"}});
  assert.deepEqual(preferences(g),["生態觀察","樂隊體驗","機械人迷宮","我仲未知道"]);
  assert.match(g.log[2].text,/機械人迷宮/);
  assert.doesNotMatch(g.log[2].text,/選科|欄次|學額/);
  finish(g);
});
test("revising a timetable replaces only that record and reopening a level never adds stamps",()=>{
  const g=thirdYear(["pe","music"]);
  g.blocks.music="2";assert.ok(stamp(g));
  assert.ok(g.first);
  retry(g);retry(g);
  assert.equal(g.first,null);
  assert.equal(g.log.length,1);
  assert.equal(g.earned,2);
  g.blocks.pe="3";complete(g);
  assert.equal(g.earned,2);
  assert.equal(g.first.blocks.pe,"3");
  g.blocks.pe="4";assert.ok(stamp(g));
  retry(g);
  assert.equal(g.first.blocks.pe,"3");
  swapEvent(g,"pe","art");
  complete(g);
  assert.equal(g.log.length,3);
  finish(g);
});
test("replaying a year keeps its seals without copies of the last run or changes to another year",()=>{
  const other=firstYear("court"),snapshot=structuredClone(other);
  const g=secondYear();
  g.branch="cost";g.newPrice=7;complete(g);finish(g);
  const replay=newGame(g.grade,g.earned);
  assert.deepEqual(replay,{...newGame(2),earned:3});
  replay.price=8;replay.sales=30;complete(replay);
  assert.equal(replay.earned,3);
  assert.deepEqual(other,snapshot);
});
test("home continuations are grade-specific and reveal no preference, money or timetable",()=>{
  const a=secondYear(),b=thirdYear(["art","bio"]);
  a.branch="cost";a.newPrice=7;complete(a);reflect(a,0);
  const html=continuation([a,b].map(fair=>({tab:"fair-"+fair.grade,visit:{grade:fair.grade,fair}})),{},0,{},null,true);
  for(const year of [2,3])assert.ok(html.includes(`data-resume="fair-${year}"`));
  assert.match(html,/今局完成 1 \/ 3 關/);
  assert.match(html,/三關已完成/);
  assert.doesNotMatch(html,/小店長|\$|版畫工房|生態觀察|10:00/);
});
