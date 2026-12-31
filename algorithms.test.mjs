import test from 'node:test';
import assert from 'node:assert/strict';
import {traceSort,details} from './algorithms.mjs';
for(const name of Object.keys(details)){
  test(name+' sorts and replays trace correctly',()=>{
    for(const input of [[],[1],[2,1],[5,1,5,2,0,-3],[1,2,3,4],[6,5,4,3,2,1],[2,2,2]]){
      const original=[...input],{steps,result}=traceSort(input,name),expected=[...input].sort((a,b)=>a-b),replay=[...input];
      assert.deepEqual(result,expected);
      assert.deepEqual(input,original);
      for(const step of steps)if(step.type==='write'){assert.equal(replay[step.index],step.previous);replay[step.index]=step.value;}
      assert.deepEqual(replay,expected);
    }
  });
}
test('rejects invalid input and algorithm',()=>{assert.throws(()=>traceSort([NaN],'bubble'));assert.throws(()=>traceSort([1],'bogus'));});
