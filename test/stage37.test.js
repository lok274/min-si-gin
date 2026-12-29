import test from "node:test";
import assert from "node:assert/strict";
import {catalogueRows} from "../src/course-library.js";
import {parseCatalogueQuery,matchesQuery} from "../src/catalogue-search.js";
import {directoryFor,findOccupations} from "../src/occupation.js";
import {freeBlocks,replacements} from "../src/junior-plan.js";
import {exampleSchool} from "../src/school-grid.js";
import {interestFor} from "../src/interest-words.js";

const directory=directoryFor(catalogueRows);
const courses=text=>{
  const query=parseCatalogueQuery(text);
  return directory.available.filter(row=>matchesQuery(row,query));
};

test("學生口語連接到現有職業及課程，沒有新增職業或學額",()=>{
  for(const [term,role] of [["我想整 GAME","遊戲程式員"],["我想幫人","註冊社會工作者"],
    ["我鍾意動物","獸醫"],["我鍾意打波","運動教練"],["畫畫","插畫師"],["拍片","影片剪接師"]]){
    assert.ok(findOccupations(directory,term).includes(role),term);
    assert.ok(courses(term).length,term);
  }
  assert.deepEqual(courses("我想讀護理"),courses("護理"));
  assert.equal(interestFor("唔鍾意動物"),undefined);
  assert.deepEqual(findOccupations(directory,"我想做護士"),findOccupations(directory,"護士"));
});
test("保留課程編號、學年和衝突處理",()=>{
  assert.equal(interestFor("JS3648"),undefined);
  assert.equal(courses("JS3648")[0].code,"JS3648");
  assert.ok(courses("整game 2027/28").length);
  assert.ok(courses("整game 2027/28").every(row=>row.year==="2027/28"));
  assert.equal(courses("整game 2026/27 2027/28").length,0);
});
test("只建議校本表有而且未佔用的欄次，保留延伸科目",()=>{
  const p={ids:["bio","chem"],ext:"M2",blocks:{bio:"2",chem:"2",M2:"1"}};
  const school=exampleSchool();
  school.slots.bio=["1","2","3"];
  assert.deepEqual(freeBlocks(p,"bio",null),[]);
  assert.deepEqual(freeBlocks(p,"bio",school),["3"]);
  assert.deepEqual(freeBlocks(p,"chem",school),[]);
  assert.deepEqual(replacements(p,"M2",school),[]);
  assert.ok(!replacements(p,"bio",school).includes("ict"));
  assert.ok(replacements(p,"bio",school).includes("art"));
  assert.ok(!replacements(p,"bio",null).includes("chem"));
  assert.deepEqual(p.blocks,{bio:"2",chem:"2",M2:"1"});
});
test("換科不會把科技與生活兩個分支當兩科",()=>{
  const p={ids:["bio","food"],ext:"",blocks:{}};
  assert.ok(!replacements(p,"bio",null).includes("living"));
  assert.ok(replacements(p,"food",null).includes("living"));
});
