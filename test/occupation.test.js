import test from "node:test";
import assert from "node:assert/strict";
import { catalogueRows } from "../src/course-library.js";
import { profileFor, careerLesson } from "../src/career-directory.js";
import { occupationField } from "../src/occupation-fields.js";
import { payFor, payReview } from "../src/occupation-pay.js";
import { directoryFor, findOccupations, occupationDetails } from "../src/occupation.js";
const directory=directoryFor(catalogueRows);

test("all occupation titles have relevant guidance across levels, without reactivating closed programmes",()=>{
  assert.equal(directory.available.length,974);
  assert.equal(directory.roles.size,266);
  const all=new Set();
  for(const row of catalogueRows) {
    const p=profileFor(row.index);
    for(const [position,r] of p.roles.entries()){
      const guide=occupationField(r.title);
      all.add(r.title);
      for(const field of ["name","setting","traits","challenge","entry","progress","question"])
        assert.ok(guide?.[field]?.trim(),r.title+" / "+field);
      const detail=occupationDetails(row,r.title);
      const listed=directory.roles.get(r.title)?.includes(row);
      if(row.archived||row.intake){
        assert.ok(!listed);assert.equal(detail,null);continue;
      }
      assert.ok(listed);
      assert.equal(detail.position,position);
      assert.equal(detail.role,r);
      assert.ok(detail.profile.pathway && detail.profile.skill && detail.english);
    }
  }
  assert.equal(all.size,267);
  assert.equal(occupationDetails(catalogueRows[0],"不相關職稱"),null);
  assert.equal(occupationDetails(undefined,"程式員"),null);
});

test("exact and alias searches keep distinct occupations, programmes and practice targets",()=>{
  assert.deepEqual(findOccupations(directory,"社工"),["註冊社會工作者"]);
  assert.deepEqual(findOccupations(directory,"程式員"),["程式員"]);
  assert.equal(findOccupations(directory,"RN").length,2);
  assert.equal(findOccupations(directory,"護士").length,4);
  assert.ok(findOccupations(directory,"Programmer").includes("程式員"));
  assert.deepEqual(findOccupations(directory,"<script>"),[]);
  assert.deepEqual(findOccupations(directory,"咖啡師",true),[]);
  for(const [title,courses] of directory.roles){
    const row=courses[0], {position}=occupationDetails(row,title);
    const lesson=careerLesson(row.index,position);
    assert.equal(lesson.short.prompt.includes(title),true,title);
  }
});

test("pay bands are scoped to selected roles, with explicit dates, sources and ranking limits",()=>{
  assert.equal(payReview,"2026-12-26");
  const hasPay=findOccupations(directory,"",true);
  assert.equal(hasPay.length,42);
  for(const [title,courses] of directory.roles)for(const row of courses){
    const {pay}=occupationDetails(row,title);
    if(!hasPay.includes(title)) {assert.equal(pay,null);continue;}
    assert.match(pay.date,/2024|2026/);
    assert.ok(pay.scope && pay.note && pay.sources.length && pay.ranges.length);
    for(const [name,url] of pay.sources)assert.ok(name&&new URL(url).protocol==="https:");
    for(const {min,max,label} of pay.ranges)assert.ok(label&&Number.isInteger(min)&&min>0&&Number.isInteger(max)&&max>=min,title);
  }
  assert.equal(payFor("註冊護士（普通科）").ranges[0].min,36570);
  assert.equal(payFor("註冊護士（精神科）").ranges[0].min,40354);
  assert.equal(payFor("登記護士（普通科）").ranges.length,1);
  assert.equal(payFor("登記護士（精神科）").ranges[0].max,53733);
  assert.equal(payFor("程式員").ranges[0].min,37585);
  assert.equal(payFor("註冊社會工作者","高級文憑").ranges[0].min,25620);
  assert.equal(payFor("註冊社會工作者","學士").ranges[0].min,37585);
  assert.equal(payFor("咖啡師"),null);
  assert.equal(payFor("獸醫助理"),null);
  assert.equal(payFor("物理治療師").ranges[1].to,"33A");
});
