import test from "node:test";
import assert from "node:assert/strict";
import { typedFollowUp } from "../src/typed-follow-up.js";
import { followModel } from "../src/follow-up-examples.js";
import { questionClarification } from "../src/interview-activities.js";

const exp = text => typedFollowUp("experience",text,"zh-HK");

test("look beyond an early action for a result, source, comparison or reflection", () => {
  const action = "我負責替班會整理報名表。";
  assert.equal(exp(action).probe,"assessAction");
  const result = exp(action+"錯漏減少咗20%。");
  assert.equal(result.probe,"verifyResult");
  assert.match(result.zh,/「錯漏減少咗20%」/);
  assert.equal(exp(action+"我核對原始記錄，錯漏減少咗20%。").probe,"evidenceLimit");
  assert.equal(exp(action+"錯漏減少咗20%，但未有數據核對。").probe,"verifyResult");
  assert.equal(exp(action+"錯漏由五個減到兩個。").probe,"fairComparison");
  assert.equal(exp("之前需要20分鐘，我負責改流程，之後只要12分鐘。").probe,"fairComparison");
  assert.equal(exp("I revised our form. Errors fell from 8 to 3.").probe,"fairComparison");
  assert.equal(exp(action+"我學到分工前要先講清楚責任。").probe,"transfer");
  assert.equal(exp("I organised the event, then I realised that everyone needed a clear role.").probe,"transfer");
});

test("experience-free and observational answers are not treated as completed projects", () => {
  for (const answer of ["我未試過。","我沒有相關經驗。","我暫時冇面試經驗。","我未曾負責設計問卷。","我未有呢方面嘅經驗。","I have not personally designed a form before.","我未參加過類似活動。","我冇做過呢類工作。","I haven't done this before.","I have no relevant work experience."]) {
    const question = exp(answer);
    assert.equal(question.probe,"firstTry",answer);
    assert.doesNotMatch(question.en,/did you|you did/);
    assert.doesNotMatch(question.zh,/你當時/);
  }
  assert.equal(typedFollowUp("motive","我未有實習經驗。","cmn-Hant").probe,"exploreInterest");
  assert.equal(exp("我未參與過，只係見到同學改咗表格。").probe,"observation");
  assert.equal(exp("I watched my friends design a poster.").probe,"observation");
  assert.equal(exp("我哋一齊設計路線，完成率提高了20%。").probe,"teamRole");
  assert.equal(exp("我哋一齊設計路線，我負責記錄時間。").probe,"assessAction");
  assert.equal(exp("We designed a poster. I checked each figure.").probe,"assessAction");
  assert.equal(exp("I would test the form with a classmate.").probe,"testPlan");
  assert.equal(exp("I helped at a fair. Next time I would assign roles first.").probe,"transfer");
  assert.equal(exp("我負責準備宣傳單張，結果多了10人報名。").probe,"verifyResult");
  assert.equal(exp("我沒有負責記錄，只有旁觀。").probe,"observation");
  assert.equal(exp("我想學設計。").probe,"firstTry");
});

test("scenario probes move from action to criteria, limits and trade-offs", () => {
  const scenario = text => typedFollowUp("scenario",text,"en").probe;
  assert.equal(scenario("I would check the mobile form."),"testPlan");
  assert.equal(scenario("I would check the mobile form and compare completion rates."),"planLimit");
  assert.equal(scenario("I would test the form and compare the completion rate. We have a limited budget."),"tradeOff");
  assert.equal(scenario("我會先測試表格，再比較同學填表所需時間。"),"planLimit");
  assert.equal(scenario("我會先測試表格，再比較完成率，但人手有限。"),"tradeOff");
  assert.equal(typedFollowUp("motive","我負責記錄時間，想學點樣分析數據。","zh-HK").probe,"applyLearning");
});

test("short answers receive a scaffold without an invented detail or a claim of success", () => {
  for (const key of ["motive","experience","scenario"]) for (const text of ["我唔知","I don't know","ok","…"]) {
    const question = typedFollowUp(key,text,"zh-HK");
    assert.match(question.probe,/^short/);
    assert.equal(question.personalized,false);
    assert.doesNotMatch(question.zh,/你提到/);
  }
  for (const key of ["intro","evidence","collaboration","study-plan","scenario-follow"])
    assert.equal(typedFollowUp(key,"我負責設計表格。","zh-HK"),undefined);
  assert.equal(exp("   "),undefined);
});

test("an explicit reference may use an earlier typed detail, never a later answer, a recording or a canned choice", () => {
  const previousAnswers = new Map([
    ["motive",{mode:"type",text:"我設計過一張展板。"}],
    ["scenario",{mode:"type",text:"我會負責核對報到人數。"}]
  ]);
  const ask = answer => typedFollowUp("experience",answer,"zh-HK",{previousAnswers});
  const reference = ask("同上題一樣。");
  assert.equal(reference.sourceKey,"motive");
  assert.match(reference.zh,/我設計過一張展板/);
  assert.doesNotMatch(reference.zh,/報到人數/);
  assert.equal(ask("我負責寫劇本。").sourceKey,undefined);
  assert.equal(ask("跟上題一樣，我未試過。").probe,"firstTry");
  for(const mode of ["choice","mic"]) {
    previousAnswers.set("motive",{mode,text:"我負責畫圖。"});
    assert.equal(ask("同上題一樣。").sourceKey,undefined);
  }
});

test("all probe families have multilingual prompts, clarification and examples", () => {
  const rows = [
    ["motive","我留意到活動有重複登記。"],["motive","我想學統計。"],["motive","我沒有工作經驗。"],
    ["experience","我負責核對兩份文件。"],["experience","報名成功率提高了。"],["experience","我遇到組員意見不合的困難。"],
    ["experience","我沒有經驗。"],["experience","我旁觀同學完成活動。"],["experience","我哋一齊策劃校園活動。"],
    ["experience","時間由20分鐘縮短至10分鐘。"],["experience","根據出席表，人數增加20%。"],["experience","我學到合作的重要。"],
    ["scenario","我會先測試表格。"],["scenario","有兩位新同學。"],["scenario","表格出錯了。"],
    ["scenario","我會測試並比較完成率。"],["scenario","我會測試並比較完成率，但樣本太少。"],
    ...["motive","experience","scenario"].map(k => [k,"ok"])
  ];
  const seen = new Set();
  for (const [key,text] of rows) for(const language of ["zh-HK","cmn-Hant","en"]) {
    const details = typedFollowUp(key,text,language);
    const model = followModel({key:key+"-follow",details,language});
    seen.add(details.probe);
    assert.ok(questionClarification(key+"-follow",details,language).length > 6);
    assert.ok(model?.length > 12,details.probe);
    assert.ok(details.zh && details.en && details.answer.next);
    assert.notEqual(model,details.answer[language==="en"?"en":"zh"]);
  }
  assert.equal(seen.size,20,Array.from(seen).join(","));
});
