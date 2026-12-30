import test from "node:test";
import assert from "node:assert/strict";
import {newGame,stamp,events,stepTo,hintStep,directions} from "../src/fair-game.js";
import {paper,placePart,posterParts,setLayout,shiftPart} from "../src/fair-poster.js";
import {mazes,newMission,repeatMission,hunt,walk,huntResult,priceTags,trade,till,shopResult} from "../src/fair-missions.js";
import {connections,work,workbenches,workshop,workResult} from "../src/fair-work.js";
import {interests,connectionsFor,exampleRows,sampleChoices,careerCard,exampleScreen} from "../src/fair-discovery.js";
import {missionScreen} from "../src/fair-mission-view.js";
import {pieces,poster} from "../src/fair-art.js";
import {catalogueRows} from "../src/course-library.js";
import {referenceFor} from "../src/junior-reference.js";
import {occupationIndex} from "../src/career-directory.js";
import {juniorOptions} from "../src/junior-subjects.js";
import {choiceHeader} from "../src/choice-view.js";
import {homeTools,audiences,missionLabel,fairLabel} from "../src/study-entry.js";
import {continuation} from "../src/learning-progress.js";

const fresh=(grade,card)=>newMission(grade,null,()=>(card+.1)/3);
const cards=[0,1,2];

test("each invitation is junior-only, independent of the original route and free of choice data",()=>{
  for(const [key,{grade}] of Object.entries(audiences)){
    const html=homeTools(key,[],()=>"")+(grade===3?choiceHeader(true):"");
    assert.equal(html.includes("data-fair-mission"),grade<=3);
    if(!(grade<=3))continue;
    const g=Object.assign(newGame(grade),{onlyMission:true,inMission:true,mission:fresh(grade,2)});
    assert.equal(fairLabel(g),"開始冒險");
    assert.equal(missionLabel(g),"繼續任務");
    g.mission.end={title:"private ending",text:"$20"};
    assert.equal(missionLabel(g),"重溫結局");
    const progress=continuation([{tab:"fair-"+grade,visit:{grade,fair:g}}],{},0,{},null,true);
    assert.match(progress,/隨機任務已完成/);
    assert.doesNotMatch(homeTools(key,[],()=>"",g)+progress,/private ending|\$20/);
  }
});

function contained(g){
  const {art,text}=posterParts(g);
  for(const p of [art,text]){
    assert.ok(p.x-p.w/2>=paper.left&&p.x+p.w/2<=paper.right);
    assert.ok(p.y-p.h/2>=paper.top&&p.y+p.h/2<=paper.bottom);
  }
  assert.ok(Math.abs(art.x-text.x)>=(art.w+text.w)/2+4||Math.abs(art.y-text.y)>=(art.h+text.h)/2+4);
}
test("both poster layouts constrain overlapping and out-of-bounds drags, keyboard, reset and stamp",()=>{
  for(const center of [true,false])for(const first of ["art","text"]){
    const g=Object.assign(newGame(1),{center});
    const original=posterParts(g);
    assert.ok(!placePart(g,first,100,140));
    if(first==="art")g.motif="ice";else g.headline=2;
    assert.ok(placePart(g,first,0,0));
    contained(g);
    g.motif="ice";g.headline=2;
    assert.equal(poster(g).match(/data-cf-drag/g).length,2);
    assert.ok(!placePart(g,"art",Infinity,0));
    assert.ok(!placePart(g,"text",0,NaN));
    for(let i=0;i<900;i++){
      const part=i%2?"art":"text";
      placePart(g,part,(i*157)%730-100,(i*197)%370-50);
      contained(g);
      g.editing=part;
      shiftPart(g,Object.keys(directions)[i%4]);
      contained(g);
    }
    setLayout(g,center);
    assert.deepEqual(posterParts(g),original);
    assert.equal(g.editing,undefined);
    assert.ok(placePart(g,"text",0,300));
    assert.ok(stamp(g));
    assert.match(g.log[0].text,/自己排好/);
  }
});

test("packs shuffle all missions without a repeated neighbour, and replay does not consume the next draw",()=>{
  for(const grade of [1,2,3])for(const sample of [0,.333333,.5,.92,.999999]){
    let prior=null;
    for(let n=0;n<10;n++){
      const seen=new Set();
      for(let i=0;i<3;i++){
        const before=structuredClone(prior);
        const m=newMission(grade,prior,()=>sample);
        assert.notEqual(m.card,prior?.card);
        assert.deepEqual(prior,before);
        seen.add(m.card);
        const repeated=repeatMission(m);
        assert.deepEqual(repeated,m);
        assert.notEqual(repeated.deck,m.deck);
        assert.match(missionScreen(m),new RegExp(`data-cf-mission="${grade}"`));
        prior=m;
      }
      assert.equal(seen.size,3);
    }
  }
  assert.throws(()=>newMission(6));
});

test("every open square reaches every object and return point in all three mazes",()=>{
  for(const board of mazes){
    const {cols,rows,start,goal,blocked,spots}=board;
    const points=[start,goal,...spots];
    assert.equal(new Set(points).size,5);
    for(const i of points)assert.ok(!blocked.includes(i)&&i>=0&&i<rows*cols);
    for(let from=0;from<cols*rows;from++){
      if(blocked.includes(from))continue;
      for(const to of points){
        let pos=from;
        const visited=new Set();
        while(pos!==to){
          assert.ok(!visited.has(pos));visited.add(pos);
          const key=hintStep(pos,to,board);
          assert.ok(key);
          const next=stepTo(pos,key,board);
          assert.ok(next!==null&&!blocked.includes(next));
          pos=next;
        }
      }
    }
  }
});

test("treasure, undo, blocked steps, resets, accessible hints and all three ending types",()=>{
  const endings=new Set();
  for(const card of cards){
    const m=fresh(1,card),{board,pos}=hunt(m);
    const invalid=Object.keys(directions).find(key=>stepTo(pos,key,board)===null);
    assert.ok(walk(m,invalid));
    assert.ok(walk(m,board.goal));
    assert.deepEqual(m.path,[pos]);
    assert.equal(huntResult(m),null);
    while(!hunt(m).found.length&&m.path.length<22)walk(m,"hint");
    assert.equal(hunt(m).found.length,1);
    const last=m.path.at(-1);
    walk(m,"undo");
    assert.equal(hunt(m).found.length,0);
    walk(m,last);
    assert.equal(hunt(m).found.length,1);
    walk(m,"reset");
    assert.deepEqual(m,fresh(1,card));
    while(!hunt(m).complete&&m.path.length<42)walk(m,"hint");
    assert.ok(huntResult(m));
    const route=m.path.slice();
    walk(m,"hint");
    assert.deepEqual(m.path,route);
    while(hunt(m).hidden.length&&m.path.length<104)walk(m,"find");
    assert.equal(hunt(m).found.length,3);
    while(!hunt(m).complete&&m.path.length<125)walk(m,"hint");
    assert.equal(huntResult(m).title,"失物大團圓");
    for(const first of board.spots){
      walk(m,"reset");
      for(const to of [first,board.goal,...board.spots,board.goal]){
        while(hunt(m).pos!==to)walk(m,hintStep(hunt(m).pos,to,board));
        if(to===board.goal)endings.add(huntResult(m).title);
      }
      assert.equal(hunt(m).found.length,3);
    }
    m.end=huntResult(m);
    const snapshot=structuredClone(m);
    walk(m,"reset");
    assert.deepEqual(m,snapshot);
  }
  assert.equal(endings.size,3);
});
function checkTill(m){
  const t=till(m);
  assert.ok(t.stock>=0&&t.stock<=8&&t.cash>=0&&t.left>=0&&t.sold<=t.demand);
  assert.equal(t.cash,24+m.income-3*m.bought);
  assert.equal(t.stock+t.sold,m.bought);
  assert.equal(t.net,m.income-t.cost);
  assert.equal(t.canSell,t.stock>0&&t.left>0&&m.price<=t.budget);
  if(!t.supply)assert.equal(t.space,0);
  return t;
}

test("the ledger respects cash, shelf size, refunds, customer budgets and actual prices already paid",()=>{
  for(const card of cards){
    const m=fresh(2,card);
    for(const [key,n] of [["buy",-1],["price",42],["open"],["sell"],["return"],["next"]])trade(m,key,n);
    assert.deepEqual(m,fresh(2,card));
    for(let i=0;i<9;i++)trade(m,"buy",1);
    assert.equal(checkTill(m).cash,0);
    trade(m,"return");
    assert.equal(checkTill(m).stock,7);
    trade(m,"buy",3);
    assert.equal(checkTill(m).stock,7);
    trade(m,"open");trade(m,"return");
    assert.equal(checkTill(m).stock,7);
    trade(m,"price",6);
    trade(m,"sell");
    assert.equal(checkTill(m).sold,0);
    trade(m,"price",5);trade(m,"sell");
    trade(m,"price",4);trade(m,"sell");trade(m,"sell");
    assert.equal(m.income,9);
    assert.equal(checkTill(m).sold,2);
    trade(m,"next");
    assert.equal(checkTill(m).supply,card!==1);
    trade(m,"buy",1);
    assert.equal(checkTill(m).stock,card===1?5:6);
    assert.equal(shopResult(m),null);
    trade(m,"next");trade(m,"next");
    assert.equal(m.turn,2);
    m.end=shopResult(m);
    const before=structuredClone(m);
    trade(m,"buy",1);trade(m,"sell");
    assert.deepEqual(m,before);
  }
});
test("all 648 combinations of event, opening stock and three prices balance, with five reachable shop endings",()=>{
  const endings=new Set(),full=new Set();
  for(const card of cards)for(let stock=1;stock<=8;stock++){
    for(const a of priceTags)for(const b of priceTags)for(const c of priceTags){
      const m=fresh(2,card);
      for(let i=0;i<stock;i++)trade(m,"buy",1);
      trade(m,"open");
      for(const [turn,price] of [a,b,c].entries()){
        if(turn)trade(m,"next");
        trade(m,"price",price);
        const customer=checkTill(m);
        if(card===2&&turn&&customer.stock<customer.want)trade(m,"buy",3);
        for(let i=0;i<=customer.want;i++)trade(m,"sell");
        checkTill(m);
        if(price>customer.budget)assert.equal(m.sold[turn],0);
      }
      const result=shopResult(m);
      const {net,sold,stock:remaining}=checkTill(m);
      assert.ok(result.text.includes("剩 "+remaining+" 張"));
      assert.equal(m.income,m.sold[0]*a+m.sold[1]*b+m.sold[2]*c);
      assert.equal(net,checkTill(m).cash-24);
      assert.ok(sold<=m.bought);
      endings.add(result.title);
      if(result.title==="人人有份")full.add(card);
    }
  }
  assert.equal(full.size,3);
  assert.equal(endings.size,5);
});

test("all 486 job sequences and events, different orderings, freely switching jobs and undoing a card",()=>{
  assert.deepEqual(Object.keys(workbenches),Object.keys(events));
  const symbols=pieces();
  for(const [role,{tools}] of Object.entries(workbenches)){
    assert.equal(tools.length,3);
    assert.equal(new Set(tools.map(t=>t[1])).size,3);
    for(const t of tools)assert.ok(symbols.includes(`id="cf-${t[3]}"`));
    for(const card of cards){
      const types=new Set();
      for(const a of cards)for(const b of cards)for(const c of cards){
        const m=fresh(3,card);
        assert.equal(workResult(m),null);
        work(m,"visit",role);
        work(m,"add",a);work(m,"add",b);
        assert.equal(workResult(m),null);
        work(m,"add",c);
        const branch=workResult(m);
        assert.deepEqual(branch.links,[role]);
        assert.ok(branch.text.includes(tools[card][1]));
        assert.ok(branch.text.includes([a,b,c].map(i=>tools[i][0]).join(" → ")));
        types.add(branch.title);
        work(m,"add",a);
        assert.deepEqual(workshop(m).steps,[a,b,c]);
        work(m,"rotate");
        assert.deepEqual(workshop(m).steps,[b,c,a]);
        work(m,"remove",1);
        work(m,"leave");
        work(m,"visit",role==="ict"?"music":"ict");
        assert.equal(workshop(m).steps.length,0);
        work(m,"add",1);
        work(m,"visit",role);
        assert.deepEqual(workshop(m).steps,[b,a]);
        work(m,"add",c);
        m.end=workResult(m);
        const before=structuredClone(m);
        work(m,"remove",0);
        assert.deepEqual(m,before);
      }
      assert.equal(types.size,4);
    }
  }
});

test("all job links resolve to existing job titles and learning activities, never a score or ranking",()=>{
  const names=new Set(occupationIndex(catalogueRows.filter(r=>!r.archived&&!r.intake)).map(r=>r.title));
  const defs=pieces();
  for(const [id,[job,icon,activity,example,tryIt]] of Object.entries(connections)){
    assert.ok(names.has(job),job);
    assert.ok(juniorOptions[id]?.learn);
    assert.ok(defs.includes(`id="cf-${icon}"`));
    const html=careerCard(id);
    for(const label of [job,activity,example,tryIt,juniorOptions[id].learn])assert.ok(html.includes(label));
    assert.doesNotMatch(html,/適合度|推薦指數|成績預測|排行榜/);
  }
  const g={grade:1,favorite:"寫指令",log:[{ids:["art"]},{ids:["geog"]},{ids:["ict"]}]};
  assert.deepEqual(interests(g),["ict"]);
  g.favorite="我仲未知道";
  assert.deepEqual(interests(g),[]);
  const shop={grade:2,branch:"rush",favorite:"兩樣都想試"};
  assert.deepEqual(interests(shop),["bafs","tourism"]);
  assert.deepEqual(connectionsFor(shop,2),["tourism","ict"]);
  for(const [key,[label]] of Object.entries(events)){
    const student={grade:3,favorite:label,log:[{ids:["art",key]}]};
    assert.deepEqual(interests(student),[key]);
    assert.deepEqual(connectionsFor(student,0),["art",key]);
  }
});

test("each subject experiment compares only recognised electives with the existing two real examples and source links",()=>{
  for(const [topic,entry] of Object.entries(connections)){
    const {fixed,options}=sampleChoices(topic);
    assert.ok(!options.includes(fixed));
    assert.ok(options.includes(topic));
    assert.deepEqual(exampleRows(topic,fixed),[]);
    assert.deepEqual(exampleRows(topic,topic,[]),[]);
    const statuses=new Set();
    for(const id of options){
      const rows=exampleRows(topic,id);
      assert.equal(rows.length,2);
      assert.equal(rows[0].row.code,entry[5]);
      const html=exampleScreen(topic,id);
      assert.match(html,/不能判斷入學資格/);
      assert.doesNotMatch(html,/data-j-|data-grid-|合資格報讀/);
      assert.equal(html.match(/rel="noopener noreferrer"/g).length,2);
      for(const {row,result} of rows){
        assert.equal(row.year,"2027/28");
        assert.deepEqual(result,referenceFor(row,[fixed,id]));
        assert.ok(result.url.endsWith("/"+row.code+"/")&&html.includes(result.url));
        statuses.add(result.status);
      }
    }
    assert.deepEqual(statuses,new Set(["missing","covered","open"]));
  }
});
