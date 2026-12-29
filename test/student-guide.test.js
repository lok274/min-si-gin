import test from "node:test";
import assert from "node:assert/strict";
import {studentGuideFor} from "../src/student-guide.js";

test("初中指引跟隨年級和目前選科頁，操作定位對應該頁的控制項",()=>{
  for(const grade of [1,2,3]){
    const intro=studentGuideFor("junior",grade,"intro");
    const pick=studentGuideFor("junior",grade,"pick");
    assert.equal(intro.steps[0][2],"[data-j-step=pick]");
    assert.deepEqual(intro.steps.slice(1),pick.steps);
    assert.match(pick.steps[1][2],[null,/summary/,/data-pair-id/,/data-j-step=compare/][grade]);
    assert.match(studentGuideFor("junior",grade,"compare").steps[1][2],/data-j-block/);
    assert.match(studentGuideFor("junior",grade,"school").steps[1][2],/data-grid-query/);
  }
});

test("各工具都提供定位、三步虛構示範和詞語解釋，示範只含固定文字",()=>{
  for(const args of [["junior",1,"pick"],["junior",2,"pick"],["junior",3,"compare"],["junior",3,"school"],
    ["role"],["match"],["catalogue"],["dse"],["practice"],["interview"]]){
    const guide=studentGuideFor(...args);
    assert.ok(guide.title);
    assert.equal(guide.demo.length,3);
    assert.ok(guide.terms.length>=2);
    for(const key of ["steps","demo","terms"]){
      for(const parts of guide[key]){
        assert.equal(parts.length,key==="terms"?2:3);
        assert.ok(parts.every(value=>typeof value==="string"&&value.trim().length>0));
      }
    }
  }
  assert.equal(studentGuideFor("constructor"),null);
  assert.equal(studentGuideFor("unknown"),null);
});

test("DSE 示範說明補填和限制，面試示範採用打字",()=>{
  const dse=studentGuideFor("dse");
  assert.equal(dse.steps[0][2],"#dse-zh");
  assert.match(dse.demo[1][2],/補填英文成績/);
  assert.match(dse.demo[2][2],/不能預測取錄/);
  assert.match(studentGuideFor("interview").demo[0][2],/打字/);
});
