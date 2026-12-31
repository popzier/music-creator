'use strict';
const assert=require('node:assert/strict');
const L=require('../scripts/render.cjs'),G=require('../scripts/pads.cjs');
const p={kit:'kthnxbye',bpm:112,pads:{drums:true,bass:true,lead:true,chords:true},scenes:[{bar:1,on:['chords','drums']},{bar:3,on:['chords','bass','drums','lead']},{bar:5,on:['drums','lead']}]};
const result=L.plan(p),a=G.timeline(result).arrangement;
assert.deepEqual(L.plan(result),result);
assert.deepEqual(a.map(x=>[x.at,x.beats,x.from]),[[0,28,0],[8,8,8],[0,16,0],[8,20,8]]);
assert.deepEqual(G.slots.length,8);
const bad=patch=>assert.throws(()=>L.plan({...p,...patch}));
for(const patch of [{layers:{}},{preset:'city-dreams'},{bpm:142},{kit:'bad'},{key:'Fm'},{scenes:[]},{scenes:[{bar:1,on:['drums']}]},{scenes:[{bar:1,on:['drums','bass']},{bar:3,on:['lead','chords']}]},{scenes:[{bar:1,on:['drums','bass']},{bar:3.5,on:['drums','lead','chords']}]}])bad(patch);
for(const patch of [{lead:'fs-699041'},{lead:'fs-699082'},{lead:'lf-m253'},{lead:'fs-699079'},{lead:{db:9}},{percussion:true},{mix:true}])bad({pads:{...p.pads,...patch}});
const cross=L.plan({...p,pads:{...p.pads,drums:'fs-699070'}});
assert.equal(cross.pads.drums.id,'fs-699070');
for(const kit of L.presets.filter(x=>x.master)){
 const g=L.plan({kit:kit.id,pads:{drums:true,lead:true},scenes:[{bar:1,on:['drums']},{bar:3,on:['drums','lead']}]});
 assert.deepEqual(L.plan(g),g);
}
const fx=G.timeline(L.plan({kit:'krampus',bpm:128,pads:{drums:true,fx:true},scenes:[{bar:1,on:['drums']},{bar:3,on:['drums','fx']}]}));
assert.equal(fx.arrangement[1].beats,4);
console.log('All nine kit grids, timing, auto fill, role/tempo isolation and FX pass');
