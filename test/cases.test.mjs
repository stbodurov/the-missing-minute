import test from 'node:test';
import assert from 'node:assert/strict';
import { cases,daily,publicCase,dateKey,decodeVerdict } from '../src/server/core/cases.ts';
test('an absent Redis verdict keeps the case open, while a saved zero is valid',()=>{
 for(const raw of [undefined,null,'',' ','-1','4','NaN','1.5'])assert.equal(decodeVerdict(raw,4),null);
 assert.equal(decodeVerdict('0',4),0);
 assert.equal(decodeVerdict('3',4),3);
});
test('seven different files rotate once a day in UTC',()=>{
 const d=new Date('2026-12-07T00:00:00Z'),ids=[];
 for(let n=0;n<8;n++){
  ids.push(daily(dateKey(d)).id);
  d.setUTCDate(d.getUTCDate()+1);
 }
 assert.deepEqual(ids,[1,2,3,4,5,6,7,1]);
 assert.equal(daily('2026-12-06').id,7);
 assert.equal(daily(dateKey(new Date('2026-12-07T23:59:59Z'))).id,1);
});
test('every case has one supported verdict and three evidence cards',()=>{
 for(const f of cases){
  assert.equal(new Set(f.options).size,4);
  assert.equal([...Array(4).keys()].filter(i=>!f.exclusions.includes(i))[0],f.answer);
  assert.equal(f.exclusions.length,3);
  assert.equal(f.sources.length,3);
  assert.ok(f.closing.startsWith(f.options[f.answer]));
 }
});
test('public payload has the evidence but no answer or solution',()=>{
 for(const f of cases){
  const p=publicCase(f);
  assert.equal(p.sources.length,3);assert.ok(!Object.hasOwn(p,'answer'));assert.ok(!Object.hasOwn(p,'closing'));
 }
});
test('opening case requires both clock correction and alert delay',()=>{
 const f=daily('2026-12-07');
 assert.equal(f.options[f.answer],'20:12');
 assert.match(f.closing,/two minutes fast/);
 assert.match(f.closing,/waited one minute/);
});
