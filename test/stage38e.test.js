import test from "node:test";
import assert from "node:assert/strict";
import {interests,professions,readPhrase} from "../src/interest-words.js";
import {catalogueRows} from "../src/course-library.js";
import {subjectNames} from "../src/junior-plan.js";
import {directoryFor,findOccupations} from "../src/occupation.js";
import {parseCatalogueQuery,matchesQuery,groupQueryNote,queryIssue} from "../src/catalogue-search.js";
import {shorterSearch} from "../src/student-help.js";
import {suggest} from "../src/subject-guide.js";
import {inYear} from "../src/programmes.js";

const directory=directoryFor(catalogueRows);
const courses=term=>{
  const q=parseCatalogueQuery(term);
  return catalogueRows.filter(row=>inYear(row,q.year)&&matchesQuery(row,q));
};
const roles=term=>findOccupations(directory,term);
test("每個口語例子都有實際提供的科目、職業及現行課程",()=>{
  const seen=new Set();
  for(const direction of [...interests,...professions]){
    for(const id of direction.subjects)assert.ok(subjectNames[id],id);
    for(const word of direction.words){
      assert.ok(!seen.has(word),word);
      seen.add(word);
      const query=direction.roles?"我好鍾意"+word+"，有咩工啱我做？":"我想做"+word+"，應該讀咩科好？";
      const parsed=readPhrase(query);
      assert.equal(parsed.activity??parsed.job,direction,query);
      assert.ok(roles(query).length,query);
      assert.ok(courses(query).length,query);
    }
  }
});
test("學生可用粵語問句、英文字及全形符號搜尋，課程探索亦按同一職業配對",()=>{
  for(const [text,role,title] of [
    ["我好鍾意煮嘢食，有咩工啱我做？","廚師",/廚藝/],
    ["我鍾意同小朋友玩，可以做咩工作？","幼兒工作員",/幼兒教育/],
    ["我對整餅好有興趣","甜品師",/包餅/],
    ["我想寫 ＣＯＤＥ！","手機程式開發員",/軟件/],
    ["將來想設計衫，有咩科讀？","時裝設計師",/時裝/],
    ["我想做護士要讀咩科？","註冊護士（普通科）",/護理/],
    ["我想喺醫院照顧人","病人服務助理",/護理/],
    ["我想幫長者","長者服務助理",/長者|老年|老齡|安老/],
    ["我想做飛機師，應該讀咩科？","飛機師",/航空/],
    ["想學整機械人","自動化工程師",/機械/],
    ["想試吓拍片同剪片","影片剪接師",/電影|影視/]
  ]){
    assert.ok(roles(text).includes(role),text);
    assert.ok(suggest(directory.available,{job:text}).some(x=>x.reasons.some(r=>r.includes(role))),text);
    assert.ok(courses(text).some(row=>title.test(row.title)),text);
  }
  assert.deepEqual(roles("我想做護士"),roles("護士"));
  assert.deepEqual(roles("我想成為程式員"),["程式員"]);
  assert.deepEqual(roles("做獸醫應該揀咩科"),["獸醫"]);
  assert.ok(courses("我想當護士").every(row=>!/寵物|獸醫/.test(row.title)));
});
test("口語保留院校、VTC 成員提示、學年、課程編號和面試種類",()=>{
  for(const text of ["我想喺理大讀護理","理大有冇護理讀？","想搵理大嘅護理課程","請問我想讀 PolyU 護理"])
    assert.deepEqual(courses(text),courses("理大 護理"),text);
  const vtc="我想搵 IVE 嘅寫 code 課程 2027/28";
  assert.ok(courses(vtc).length);
  assert.ok(courses(vtc).every(row=>row.year==="2027/28"&&row.institution==="職業訓練局（VTC）"));
  assert.match(groupQueryNote(parseCatalogueQuery(vtc)),/程式.*VTC.*未逐項分拆/);
  for(const text of ["我想報 ＪＳ－３６４８","我想讀 JS 3648", "我想搵 JS3648 嘅課程"])
    assert.deepEqual(courses(text),courses("JS3648"),text);
  assert.deepEqual(courses("我想讀唔使面試嘅課程"),courses("免面試"));
  assert.deepEqual(courses("我想搵小組面試"),courses("小組面試"));
  assert.equal(courses("想整 app 2026/27 2027/28").length,0);
  assert.match(queryIssue(parseCatalogueQuery("想整 app 2015/16")),/未收錄/);
});
test("否定句不會轉成相反的搜尋；不猜兩種活動、課程編號或未識別的限制",()=>{
  for(const text of ["我唔想做護士","我唔太鍾意動物","我唔係好鍾意畫畫","我對打機冇興趣","我不想學寫程式","除咗社工","not a nurse"]){
    assert.deepEqual(roles(text),[],text);
    assert.deepEqual(courses(text),[],text);
    assert.equal(shorterSearch(text,()=>true),"");
    assert.match(groupQueryNote(parseCatalogueQuery(text)),/否定句/);
  }
  for(const text of ["JS3648","我想整game又想煮飯","想學寫code及拍片","我想做護士 IT114105","鍾意動物但怕血"])
    assert.equal(readPhrase(text).activity,undefined,text);
});
