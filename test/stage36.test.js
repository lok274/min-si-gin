import {test} from "node:test";
import assert from "node:assert/strict";
import {shorterSearch} from "../src/student-help.js";
test("先保留較完整的搜尋詞，只顯示有結果的建議",()=>{
  assert.equal(shorterSearch("VTC 軟件工程 xyz",q=>q==="VTC 軟件工程"),"VTC 軟件工程");
  assert.equal(shorterSearch("想做護士",q=>q==="護士"),"護士");
  assert.equal(shorterSearch("冇結果",()=>false),"");
});
test("不截短課程編號或建議空白及單字搜尋",()=>{
  for(const q of [" ","JS36489","A B","護士","a".repeat(101)])assert.equal(shorterSearch(q,()=>true),"");
});
