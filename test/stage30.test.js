import test from "node:test";
import assert from "node:assert/strict";
import {audiences,homeTools} from "../src/study-entry.js";
import {catalogueRows} from "../src/course-library.js";
import {directoryFor,findOccupations} from "../src/occupation.js";

test("S3 to S6 each start with two choices, teachers and unselected visitors keep the nine tools",()=>{
  const keys="junior match role dse path list progress updates portfolio".split(" ");
  const chip=key=>`<button data-planner="${key}"></button>`;
  for(const audience of ["",...Object.keys(audiences)]){
    const html=homeTools(audience,keys,chip);
    const tools=Array.from(html.matchAll(/data-planner="([^"]+)"/g),m=>m[1]);
    const exploring=["start","explore"].includes(audience);
    assert.deepEqual(tools.toSorted(),exploring?[]:audience==="choose"?["junior"]:audience==="senior"?["portfolio","role"]:audience==="plan"?["dse","match"]:audience==="apply"?["catalogue","list"]:keys.toSorted(),audience);
    const actions=Array.from(html.matchAll(/data-entry-action="([^"]+)"/g),m=>m[1]);
    if(audience==="teacher")assert.deepEqual(actions,["school","teacher"]);
    else if(audience==="choose")assert.deepEqual(actions,["activity","junior"]);
    else if(audience==="senior")assert.deepEqual(actions,["role","portfolio"]);
    else if(audience==="plan")assert.deepEqual(actions,["dse","match"]);
    else if(exploring||audience==="")assert.deepEqual(actions,[]);
    else assert.deepEqual(actions,["list","catalogue"]);
  }
});

test("typing a career goal preserves exact results and the pay filter",()=>{
  const directory=directoryFor(catalogueRows);
  for(const paid of [false,true]){
    const direct=findOccupations(directory,"護士",paid);
    assert.ok(direct.length);
    for(const text of ["我想做護士","想當護士","我將來想成為 護士"])
      assert.deepEqual(findOccupations(directory,text,paid),direct);
    assert.deepEqual(findOccupations(directory,"我想做",paid),[]);
  }
});
