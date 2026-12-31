const assert=require('node:assert/strict');
const {plan,perform,presets,catalog}=require('../scripts/render.cjs');
const input={text:'分轨测试',bpm:128,seconds:6,key:'Em',arrangement:[
 {id:'fs-699089',at:0,beats:4},
 {id:'fs-699111',at:4,from:0,beats:8,db:-1,pan:.25},
 {id:'fs-699089',at:8,from:4,beats:4}
]};
const p=plan(input);
assert.deepEqual(plan(JSON.parse(JSON.stringify(p))),p);
const bad=patch=>assert.throws(()=>plan({...input,...patch}));
for(const id of ['lf-d265',...presets.filter(x=>x.master).map(x=>x.master.id)])
 bad({arrangement:[{id},input.arrangement[1]]});
for(const ev of [{at:-1},{at:20},{from:-1},{db:50},{pan:2},{beats:0},{track:'master'}])
 bad({arrangement:[input.arrangement[0],{...input.arrangement[1],...ev}]});
for(const patch of [{key:'G'},{key:'Am'},{bpm:65},{parts:{}},{preset:'menace'},{arrangement:[{id:'fs-699089'},{id:'fs-699111'}]}])bad(patch);
const {samples,used}=perform(p);
assert.deepEqual(used.map(x=>[x.id,x.semitones]),[['fs-699089',0],['fs-699111',2]]);
assert(used.every(x=>x.role!=='mix'&&x.kit&&x.license==='CC0-1.0'));
assert.equal(samples.length,2*44100*6);
assert(samples.every(x=>Number.isFinite(x)&&Math.abs(x)<.95));
const audio=(from,to)=>samples.slice(Math.round(from*88200),Math.round(to*88200));
assert(audio(0,1.8).some(x=>Math.abs(x)>.1));
assert(audio(2,3.6).some(x=>Math.abs(x)>.05));
assert(audio(5.63,6).every(x=>x===0));
assert.equal(catalog.filter(x=>x.kit).length,73);
console.log('Timeline, stem whitelist, entry/exit, cross-kit stretch and transposition OK');
const layers={main:p,accents:{...p,bpm:130}};
const b=plan({layers});
assert.deepEqual(plan(b),b);
assert.throws(()=>plan({layers,gains:['2',1]}));
assert.throws(()=>plan({layers,filter_complex:'anull'}));
assert.throws(()=>plan({layers:{...layers,main:{preset:'menace'}}}));
assert.throws(()=>plan({layers:{...layers,accents:{...p,key:'Dm'}}}));
const both=perform(b);
assert.equal(both.samples.length,samples.length);
assert.deepEqual([...new Set(both.used.map(x=>x.layer))],['main','accents']);
assert(both.samples.every(v=>Number.isFinite(v)&&Math.abs(v)<.91));
console.log('Layer validation and rendering OK');
