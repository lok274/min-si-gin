import test from "node:test";
import assert from "node:assert/strict";
import {connections} from "../src/fair-work.js";
import {newTrip} from "../src/fair-trip.js";
import {activityCard,activityList,bridges,careerCard} from "../src/fair-discovery.js";
import {missionScreen} from "../src/fair-mission-view.js";
import {newMission} from "../src/fair-missions.js";

const academic=/選科|學科|科目|揀科|升學|聯招|課程|入學|院校|高中|大專|選修|DSE|JS\d{4}|<a |data-cf="(?:read|subject|sample|catalogue)"/;

test("中一、中二逐個興趣小挑戰只見活動，收藏只跟隨本次遊玩",()=>{
  const {interests:saved}=newTrip();
  const ids=Object.keys(connections);
  assert.equal(ids.length,11);
  const before=activityList(saved);
  assert.equal(before.match(/data-cf="connect"/g).length,ids.length);
  assert.doesNotMatch(before,academic);
  for(const [id,[job,,activity,,tryIt]] of Object.entries(connections)){
    const card=activityCard(id,saved);
    assert.ok(card.includes(activity)&&card.includes(tryIt));
    assert.ok(!card.includes(job));
    assert.match(card,/aria-pressed="false"/);
    assert.doesNotMatch(card,academic);
    saved.add(id);
    assert.match(activityCard(id,saved),/aria-pressed="true"/);
    assert.equal(activityList(saved).match(/data-cf="connect"/g).length,ids.length);
    assert.doesNotMatch(activityList(saved),academic);
    assert.match(careerCard(id),/相關科目/);
    assert.match(bridges([id]),new RegExp(job));
  }
  assert.equal(activityList(newTrip().interests),before);
});

test("從興趣模式跨到其他年級的任務，結局仍只連到活動",()=>{
  for(const grade of [1,2,3]){
    const m=newMission(grade);
    m.end={title:"完成",text:"試完一個活動。",icon:"bot",links:["ict","bio"]};
    const result=missionScreen(m,"",new Set());
    assert.match(result,/帶機械人搵路/);
    assert.match(result,/觀察昆蟲/);
    assert.doesNotMatch(result,academic);
    assert.match(missionScreen(m),/工作同選科/);
  }
});
