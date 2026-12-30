import test from "node:test";
import assert from "node:assert/strict";
import {catalogueRows} from "../src/course-library.js";
import {directoryFor,findOccupations,occupationDetails} from "../src/occupation.js";
import {occupationField} from "../src/occupation-fields.js";
import {timeQuestion} from "../src/occupation-hours.js";
import {fieldActivity} from "../src/route-guide.js";
import {payFor} from "../src/occupation-pay.js";
import {continuation} from "../src/learning-progress.js";
import {careerTabs,careerPlanKey,careerDevice,newCareerPlan,hasPlan,readCareerPlan,transferTask,values,limits} from "../src/career-plan.js";

const directory=directoryFor(catalogueRows);
const unrelated=/DSE|聯招|JUPAS|課程名錄|收生|院校更新|報讀|升學|面試練習|配對課程|JS\d{4}|成績|初中選科|生涯檔案|入學/;
const yes=()=>true,no=()=>false;

test("每個在列職業均可獨立查看日常工作、試做任務、工作條件及訪問問題",()=>{
  const fields=new Set();
  assert.equal(directory.roles.size,266);
  for(const [title,rows] of directory.roles){
    const {field,role,english}=occupationDetails(rows[0],title);
    assert.equal(occupationField(title),field);
    fields.add(field.name);
    const activity=fieldActivity(field.name);
    const details=[role.task,english,field.setting,field.traits,field.entry,field.progress,
      field.question,field.challenge,activity,timeQuestion(field.name)];
    assert.ok(details.every(item=>item?.trim()),title);
    assert.doesNotMatch(details.join(" "),unrelated,title);
    assert.ok(title.length<=limits.direction&&activity.length<=limits.action);
  }
  assert.equal(fields.size,42);
});

test("興趣詞各有對應工作，薪酬篩選不混淆社會工作職級",()=>{
  for(const [topic,job] of [["幫助別人","註冊社會工作者"],["畫畫","平面設計師"],["整遊戲","遊戲程式員"],
    ["做實驗","化學師"],["做運動","運動治療師"],["煮嘢食","廚師"],["做生意","採購員"]]){
    const titles=findOccupations(directory,topic);
    assert.ok(titles.includes(job),topic);
    assert.deepEqual(findOccupations(directory,topic,true),titles.filter(t=>payFor(t)));
  }
  assert.equal(payFor("註冊社會工作者").scope,"政府社會工作主任職系");
  assert.equal(payFor("註冊社會工作者","副學士"),payFor("社會工作助理"));
  for(const title of findOccupations(directory,"",true))assert.ok(payFor(title).sources.length);
});

test("未定方向也能規劃，替換方向或行動前要確認，換行動後重設完成標記",()=>{
  const plan=newCareerPlan();
  assert.equal(hasPlan(plan),false);
  plan.strengths="喜歡分工合作";
  assert.equal(hasPlan(plan),true);
  const trial=fieldActivity("護理");
  assert.ok(transferTask(plan,"註冊護士（普通科）",trial,assert.fail));
  plan.done=true;
  plan.reflection="交接時要講清楚";
  const before={...plan};
  assert.ok(!transferTask(plan,"廚師","試寫餐單",no));
  assert.deepEqual(plan,before);
  assert.ok(!transferTask(plan,plan.direction,"改試另一項活動",no));
  assert.deepEqual(plan,before);
  assert.ok(transferTask(plan,"廚師","",yes));
  assert.deepEqual(plan,{...before,direction:"廚師"});
  assert.ok(transferTask(plan,"廚師","試寫餐單",yes));
  assert.deepEqual(plan,{...before,direction:"廚師",action:"試寫餐單",done:false});
});

test("進度捷徑只顯示階段，隱藏搜尋、職稱、私人文字和其他年級資料",()=>{
  const plan={...newCareerPlan(),direction:"廚師",action:"學生私人的行動"};
  const entries=["role","portfolio"].map(tab=>({tab,career:true,visit:{grade:4,occupation:{query:"學生搜尋"}}}));
  const state={pair:["註冊社會工作者","廚師"],plan};
  for(const shared of [false,true]){
    const home=continuation(entries,state,2,careerTabs,null,shared,true);
    assert.match(home,/繼續比較兩個職業/);
    assert.match(home,/已寫下行動計劃/);
    assert.doesNotMatch(home,unrelated);
    assert.doesNotMatch(home,/社會工作者|廚師|學生/);
  }
});

test("計劃只接收有效日期、限長文字、最多三個不同條件和有效完成標記",()=>{
  const plan={...newCareerPlan(),day:"2028-02-29",values:values.slice(0,3),example:"<b>內容</b>\n另一行"};
  assert.deepEqual(readCareerPlan(JSON.stringify(plan)),plan);
  for(const change of [{values:values.slice(0,4)},{values:["自訂"]},{values:[values[0],values[0]]},
    {done:true},{done:0},{direction:[]},{day:"2027-02-29"},{day:null},{action:"\u0000"},{query:"不儲存"},
    ...Object.entries(limits).map(([key,len])=>({[key]:"字".repeat(len+1)}))]){
    assert.throws(()=>readCareerPlan(JSON.stringify({...plan,...change})),/未能讀取/);
  }
  for(const raw of [undefined,null,"","{","{}","null","true","[]","x".repeat(12001)]){
    assert.throws(()=>readCareerPlan(raw),/未能讀取/);
  }
});

test("私人裝置只在確認後儲存及刪除中四計劃，拒絕蓋過另一分頁剛作的更改",()=>{
  const memory=new Map([["other","keep"]]);
  const device=careerDevice(false,()=>({
    getItem:key=>memory.get(key)??null,
    setItem:(key,v)=>memory.set(key,v),
    removeItem:key=>memory.delete(key)
  }));
  const plan={...newCareerPlan(),values:[values[0]]};
  assert.throws(()=>device.load(),/未有/);
  assert.ok(!device.save(plan,no));
  assert.equal(memory.size,1);
  assert.ok(device.save(plan,yes));
  assert.deepEqual(device.load(),plan);
  assert.equal(memory.size,2);
  assert.ok(!device.remove(no));
  const changed={...plan,direction:"廚師"};
  assert.throws(()=>device.save(plan,()=>{
    memory.set(careerPlanKey,JSON.stringify(changed));
    return true;
  }),/另一分頁/);
  assert.deepEqual(device.load(),changed);
  assert.ok(device.remove(yes));
  assert.deepEqual([...memory],[["other","keep"]]);
});

test("共用裝置連讀取也不會嘗試，儲存受阻時提供替代方法",()=>{
  let accesses=0;
  const blocked=()=>{accesses++;throw Error("blocked");};
  const plan=newCareerPlan();
  const shared=careerDevice(true,blocked);
  for(const attempt of [shared.load,()=>shared.save(plan,yes),()=>shared.remove(yes)]){
    assert.throws(attempt,/共用模式/);
  }
  assert.equal(accesses,0);
  assert.throws(()=>careerDevice(false,blocked).load(),/另存 PDF/);
  assert.throws(()=>careerDevice(false,()=>({getItem:()=>null,setItem:blocked})).save(plan,yes),/檢查瀏覽器設定/);
});
