const assert=require('node:assert/strict'),L=require('../scripts/render.cjs');
const {catalog,presets,plan}=L;
assert.equal(catalog.length,244);
assert.equal(new Set(catalog.map(x=>x.sha256)).size,244);
assert.equal(new Set(catalog.map(x=>x.id)).size,244);
assert.equal(presets.length,23);
for(const x of catalog){
 assert.equal(x.license,'CC0-1.0');
 assert.equal(x.role==='drums',x.key===null);
 if(x.kit){
  assert([4,8].includes(x.bars));
  assert(x.source.startsWith('https://freesound.org/people/deadrobotmusic/sounds/'));
  assert.equal(x.aiGenerated,null);
  const p=plan({parts:{[x.role]:x.id}});
  assert.equal(p.preset,x.kit);
  assert.deepEqual(p.parts[x.role],[x.id]);
  assert.deepEqual(plan(p),p);
  if(process.argv.includes('--all'))L.decode(x,x.bpm);
  continue;
 }
 assert.equal(x.bars,4);
 assert(x.aiGenerated&&x.source.startsWith('https://sample.cloud/sounds/'));
 const p=plan({parts:{[x.role]:x.id}});
 assert.equal(p.parts[x.role],x.id);
 assert.deepEqual(plan(p),p);
 if(process.argv.includes('--all'))L.decode(x,x.bpm);
}
for(const a of presets){
 const p=plan({preset:a.id,mode:'loop'});
 assert.deepEqual(plan(p),p);
 assert.deepEqual(p.parts,a.parts);
 if(process.argv.includes('--all')){
  const {samples:s,used}=L.perform(p);
  if(a.master){
   assert.deepEqual(used.map(x=>x.id),Object.values(a.parts).flat().filter(Boolean));
   assert(used.every(x=>x.role!=='mix'&&x.kit===a.id));
   const edit=plan({...p,parts:{...p.parts,drums:null}});
   const remixed=L.perform(edit);
   assert(remixed.used.length&&remixed.used.every(x=>x.kit===a.id&&x.role!=='drums'&&!x.alternate));
   assert.equal(s.length,remixed.samples.length);
  }
  assert.equal(s.length,2*Math.round(44100*240*(a.bars||4)/a.bpm));
  for(const i of [0,1,s.length-1,s.length-2])assert(Math.abs(s[i])<1e-6);
  assert(s.every(v=>Number.isFinite(v)&&Math.abs(v)<.95)&&s.some(v=>Math.abs(v)>.1));
 }
}
assert.equal(plan({text:'UK Garage 132 BPM C小调 Loop'}).preset,'skips');
assert.equal(plan({text:'Afrobeats 106 BPM Bm Loop，12秒'}).seconds,12);
assert.equal(plan({text:'Trap 140 BPM Dm Loop'}).preset,'glow');
assert.equal(plan({text:'Lo-Fi Loop 85 BPM G小调'}).preset,'window');
assert.equal(plan({preset:'window',parts:{melody:null}}).parts.melody,null);
for(const o of [{style:'House'},{preset:'invalid'},{preset:'window',key:'Am'},{parts:{melody:'uk-d131'}},{parts:{bass:'bad'}},{parts:{bass:'lf-b261',melody:'uk-m169'}},{style:'Trap',bpm:80},{preset:'skips',mode:'reveal',hit:15}]){
 assert.throws(()=>plan(o),undefined,JSON.stringify(o));
}
console.log('Loop catalog, selection, recipe replay, constraints and audio OK');
assert.equal(plan({text:'夏日海边，12 秒'}).style,'Afrobeats');
assert.equal(plan({text:'雨天咖啡馆，口播'}).mode,'voice');
assert.throws(()=>plan({engine:'unknown'}));
assert.throws(()=>plan({scene:1}));

assert.equal(catalog.filter(x=>!x.kit).length,171);
assert.equal(presets.filter(x=>x.master).length,9);
assert.equal(new Set(presets.map(x=>x.id)).size,presets.length);
for(const a of presets.filter(x=>x.master)){
 assert.equal(plan({text:a.original+' Loop'}).preset,a.id);
 assert.equal(plan({text:a.title+' 12秒'}).preset,a.id);
 assert.deepEqual(a.stems,catalog.filter(x=>x.kit===a.id).map(x=>x.id));
 assert.equal(a.master.license,'CC0-1.0');
 assert(Math.abs(a.bars*240/a.bpm-a.master.seconds)<.001);
}
for(const o of [{preset:'city-dreams',parts:{drums:'fs-699049'}},{preset:'city-dreams',parts:{bass:'lf-b261'}},{preset:'window',parts:{bass:'fs-699036'}},{preset:'menace',parts:{bass:['fs-699095','fs-699095']}},{preset:'menace',key:'Dm'}])assert.throws(()=>plan(o));
assert.equal(plan({style:'Electronic',bpm:104,key:'D#'}).preset,'kthnxbye');
assert.equal(plan({text:'跑酷追逐，使用现成配方'}).preset,'on-the-run');
if(process.argv.includes('--all')){
 const custom=plan({preset:'city-dreams',parts:{vox:null},bpm:104});
 const out=L.perform(custom);
 assert(!out.used.some(x=>x.role==='vox'||x.role==='mix'));
 assert.equal(out.samples.length,2*44100*15);
}
