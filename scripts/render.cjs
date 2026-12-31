#!/usr/bin/env node
// Offline CC0 loops and native-length construction kits. All selection happens before opening any audio.
'use strict';
const fs=require('node:fs'), path=require('node:path'), cp=require('node:child_process');
const {createHash}=require('node:crypto'), SR=44100;
const root=fs.realpathSync(path.join(__dirname,'../assets/cc0-loops'));
const read=name=>JSON.parse(fs.readFileSync(path.join(root,name+'.json'),'utf8'));
const catalog=read('catalog'), presets=read('presets');
const kits=presets.filter(x=>x.master);
const kitRoles=['drums','bass','chords','melody','vox','fx'];
const byId=new Map(catalog.map(x=>[x.id,x]));
const roles=['drums','bass','chords','melody'];
const check=(ok,msg)=>{if(!ok)throw Error(msg)};
function get(id,role){
 const x=byId.get(id);
 check(x&&x.license==='CC0-1.0'&&[4,8].includes(x.bars),'不在 CC0 Loop 清单内 '+id);
 check(!role||x.role===role,'声部不匹配 '+role+' / '+id);
 return x;
}
function file(x){
 const f=fs.realpathSync(path.join(root,x.file));
 check(f.startsWith(root+path.sep)&&createHash('sha256').update(fs.readFileSync(f)).digest('hex')===x.sha256,'素材校验失败 '+x.id);
 return f;
}
const genres=[
 ['UK Garage',/uk[ -]?garage|ukg|2[ -]?step|车库/i],
 ['Afrobeats',/afro(?:beats?)?|非洲|非洲律动/i],
 ['Trap',/trap|drill|陷阱/i],
 ['Lo-Fi',/lo[ -]?fi|低保真/i]
];
function infer(text){
 return genres.find(([,re])=>re.test(text))?.[0]??
 (/海边|夏日|海岸|阳光|热带|假日/.test(text)?'Afrobeats':/暗黑|硬核|重低音/.test(text)?'Trap':/电音|霓虹|街舞|变装/.test(text)?'UK Garage':null);
}
function parseKey(value){
 const match=String(value).trim().match(/^([A-G])([#♯b♭]?)\s*(m|min|minor|小调|大调|major|maj)?$/i);
 check(match,'无法识别调性 '+value);
 const tonic=match[1].toUpperCase()+match[2].replace('♭','b').replace('♯','#');
 const minor=/^(m|min|minor|小调)$/i.test(match[3]||'');
 const alias=minor?{Db:'C#',Gb:'F#','A#':'Bb'}:{Db:'C#','A#':'Bb'};
 return (alias[tonic]||tonic)+(minor?'m':'');
}
const fits=(x,bpm)=>Math.abs(x.bpm/bpm-1)<=.125;
const arrange=require('./arrange.cjs');
const grid=require('./pads.cjs');
// Legacy named kits now resolve to individual stems, even with unmodified parts.
function selectKit(o,text,manual,preset){
 const locks=Object.values(manual).flat().filter(id=>id!=null).map(id=>get(id));
 const source=locks.find(x=>x.kit)?.kit;
 const pattern=/^(electronic|电子套组|原作套组)$/i;
 const named=preset?.master?preset:kits.find(k=>!o.preset&&text.toLowerCase().includes(k.original.toLowerCase()));
 if(!named&&!source&&!pattern.test(o.style||'')&&(preset||o.style||!/原作套组|现成套组|现成配方|freesound|electronic/i.test(text)))return;
 check(!preset||preset.master,'不能将原作套组混入其他预设');
 check(!o.style||pattern.test(o.style),'套组风格不匹配');
 const match=text.match(/(?:^|[^a-zA-Z])([A-G][#♯b♭]?\s*(?:小调|大调|minor|major|m\b|m(?=[^a-zA-Z])))/i);
 const key=o.key??named?.key??match?.[1];
 const target=Number(o.bpm??text.match(/(\d{2,3})\s*bpm/i)?.[1]??named?.bpm??0);
 check((o.bpm==null&&target===0)||(target>=55&&target<=185),'BPM 超出范围');
 const options=kits.filter(k=>(!named||k===named)&&(!source||source===k.id)&&
  (!key||parseKey(key)===k.key)&&(!target||fits(k,target)));
 const scene=[
  ['on-the-run',/跑酷|追击|追逐|竞速/],['kthnxbye',/像素|休闲|卡通|闯关/],
  ['krampus',/机关|怪诞|陷阱/],['menace',/重击|战斗|故障/],
  ['oneness',/悬疑|潜行/],['incarnation',/转场|魔法/],
  ['in-the-clouds',/探索|云端|幻想/],['detached',/亮相|变装|登场/]
 ].find(([,re])=>re.test(text))?.[0];
 const kit=options.find(x=>x.id===scene)??(target?options.sort((a,b)=>Math.abs(a.bpm-target)-Math.abs(b.bpm-target))[0]:options[0]);
 check(kit,'没有匹配的原作套组，请检查预设、速度与调性');
 const parts={...kit.parts};
 for(const [role,value] of Object.entries(manual)){
  check(kitRoles.includes(role),'未知套组声部 '+role);
  const ids=value===null?[]:[].concat(value);
  check(new Set(ids).size===ids.length&&ids.every(id=>get(id,role).kit===kit.id),'请使用同一套组的分轨且不要重复');
  parts[role]=ids.length?ids:null;
 }
 check(Object.values(parts).some(Boolean),'请至少保留一个声部');
 return timing(o,text,kit,kit,target||kit.bpm,parts);
}
function plan(o={}){
 check(o&&typeof o==='object'&&!Array.isArray(o),'请传入 Loop 配方对象');
 check(o.engine===undefined||o.engine==='cc0-loops','仅支持 CC0 Loop 配方');
 if(Object.hasOwn(o,'pads'))return grid.plan(o,catalog);
 if(Object.hasOwn(o,'layers')){
  arrange.planLayers(o);
  const main=arrange.plan(o.layers.main,get),accents=arrange.plan(o.layers.accents,get);
  check(main.seconds===accents.seconds&&main.key===accents.key&&main.mode===accents.mode,'两层时长、模式与目标调性须相同');
  for(const k of ['mode','key','bpm','seconds'])check(o[k]===undefined||o[k]===main[k],'顶层参数应与主层匹配 '+k);
  const {mode,seconds,bpm,key}=main;
  return {engine:'cc0-loops',text:String(o.text??main.text),mode,seconds,bpm,key,layers:{main,accents},gains:o.gains??[1,.5],ceiling:o.ceiling??.9};
 }
 if(Object.hasOwn(o,'arrangement'))return arrange.plan(o,get);
 const fields=['engine','text','preset','style','key','bpm','mode','seconds','hit','parts'];
 for(const k of Object.keys(o))check(fields.includes(k),'不支持的 Loop 配方字段 '+k);
 const text=String(o.text||''), preset=presets.find(x=>x.id===o.preset||(!o.preset&&text.includes(x.title)));
 check(!o.preset||preset,'未知 Loop 预设 '+o.preset);
 const manual=o.parts??{};
 check(typeof manual==='object'&&!Array.isArray(manual),'parts 应为声部对象');
 const kitPlan=selectKit(o,text,manual,preset);
 if(kitPlan)return kitPlan;
 const locked=[];
 for(const [role,id] of Object.entries(manual)){
  check(roles.includes(role),'未知 Loop 声部 '+role);
  if(id!==null)locked.push(get(id,role));
 }
 const guessedKey=text.match(/(?:^|[^a-zA-Z])([A-G][#♯b♭]?\s*(?:小调|大调|minor|major|m\b|m(?=[^a-zA-Z])))/i)?.[1];
 const requestKey=o.key??preset?.key??locked.find(x=>x.key)?.key??guessedKey;
 const key=requestKey?parseKey(requestKey):null;
 if(o.bpm!=null)check(Number(o.bpm)>0,'BPM 应为正数');
 const target=Number(o.bpm??text.match(/(\d{2,3})\s*bpm/i)?.[1]??preset?.bpm??locked[0]?.bpm??0);
 check(Number.isFinite(target)&&(target===0||target>=55&&target<=185),'BPM 超出范围');
 const style=o.style?genres.find(([,re])=>re.test(o.style))?.[0]:preset?.style??locked[0]?.style??infer(text);
 check(!o.style||style,'未知 Loop 风格 '+o.style);
 const ok=x=>(!key||!x.key||x.key===key)&&(!style||x.style===style)&&(!target||fits(x,target));
 const viable=catalog.filter(x=>!x.kit&&ok(x));
 check(locked.every(ok),'指定 Loop 的风格、调性或速度不兼容');
 const candidates=presets.filter(x=>!x.master&&ok(x)&&Object.values(x.parts).every(id=>!id||ok(get(id))));
 const delta=x=>target?Math.abs(x.bpm-target):0;
 const nearest=candidates.sort((a,b)=>delta(a)-delta(b))[0];
 // Prefer a native tempo trio to stretching a preset when the exact tempo is requested.
 const native=target&&viable.filter(x=>x.bpm===target);
 const nativeSet=native&&native.some(x=>x.key&&new Set(native.filter(y=>y.style===x.style&&(!y.key||x.key===y.key)).map(y=>y.role)).size>=3);
 const best=o.preset===null?undefined:preset??(nativeSet&&nearest?.bpm!==target?undefined:nearest);
 let parts,chosen;
 if(best){
  check(ok(best),'预设与指定的风格、调性或 BPM 不兼容');
  chosen=best;
  parts={...best.parts,...manual};
 }else{
  // Match the most complete set of roles within one style and one source key.
  const options=[];
  for(const anchor of viable.filter(x=>x.key)){
   const tempo=target||anchor.bpm;
   const pool=viable.filter(x=>x.style===anchor.style&&(!x.key||x.key===anchor.key)&&fits(x,tempo)&&x.part!=='打击乐');
   const ids=Object.fromEntries(roles.map(role=>[role,pool.filter(x=>x.role===role).sort((a,b)=>Math.abs(a.bpm-tempo)-Math.abs(b.bpm-tempo))[0]?.id??null]));
   const clips=Object.values(ids).filter(Boolean).map(id=>get(id));
   options.push({anchor,ids,count:clips.length,exact:clips.filter(x=>x.bpm===tempo).length});
  }
  const match=options.sort((a,b)=>(nativeSet?b.exact-a.exact:0)||b.count-a.count||b.exact-a.exact||delta(a.anchor)-delta(b.anchor))[0];
  check(match,'库中没有相符组合，请查看 catalog.csv 或调整风格、BPM、调性');
  chosen=match.anchor;
  parts={...match.ids,...manual};
 }
 const bpm=target||chosen.bpm;
 const used=roles.filter(r=>parts[r]!==null).map(r=>get(parts[r],r));
 check(used.length,'请至少选择一个声部');
 check(used.every(x=>x.style===chosen.style&&(!x.key||x.key===chosen.key)&&fits(x,bpm)),'声部调性、风格不一致或变速范围过大');
 return timing(o,text,chosen,best,bpm,parts);
}
function timing(o,text,chosen,best,bpm,parts){
 const duration=text.match(/(\d+(?:\.\d+)?)\s*(?:秒|s\b)/i)?.[1];
 const mode=o.mode??(/口播|旁白|voice/i.test(text)?'voice':/变装|揭晓|reveal/i.test(text)?'reveal':!duration&&!o.seconds&&/循环|loop/i.test(text)?'loop':'video');
 check(['loop','voice','video','reveal'].includes(mode),'无效编排模式');
 const seconds=mode==='loop'?240*(best?.bars||4)/bpm:Number(o.seconds??duration??15);
 check(seconds>=.5&&seconds<=180,'时长范围为 0.5 到 180 秒');
 const hit=mode==='reveal'?Number(o.hit??Math.min(seconds*.35,240/bpm)):null;
 check(hit===null||hit>=0&&hit<seconds,'卡点需在片内');
 return {engine:'cc0-loops',text,style:chosen.style,key:chosen.key,bpm,mode,seconds,hit,preset:best?.id??null,parts};
}
function decode(x,bpm,semitones=0){
 const n=Math.round(SR*240*x.bars/bpm),stretch=bpm!==x.bpm||semitones!==0;
 const filters=[];
 if(x.kit)filters.push('apad','atrim=end_sample='+Math.round(SR*240*x.bars/x.bpm));
 if(stretch&&x.kit)filters.push('aloop=loop=2:size='+Math.round(SR*240*x.bars/x.bpm));
 if(stretch)filters.push(
  'rubberband=tempo='+(bpm/x.bpm)+':pitch='+2**(semitones/12)+':channels=together','atrim=start_sample='+n+':end_sample='+(2*n));
 const res=cp.spawnSync('ffmpeg',['-v','error','-nostdin',...(stretch&&!x.kit?['-stream_loop','2']:[]),'-i',file(x),
   ...(filters.length?['-af',filters.join(',')]:[]),
   '-ar',String(SR),'-ac','2','-f','f32le','pipe:1'],{maxBuffer:20*1024*1024});
 check(res.status===0,'需要 FFmpeg，变速需支持 rubberband。'+(res.error?.message||res.stderr));
 const raw=new Float32Array(res.stdout.buffer,res.stdout.byteOffset,res.stdout.length/4);
 check(Math.abs(raw.length/2-n)<SR*.011,'乐句长度校验失败 '+x.id);
 const samples=new Float32Array(2*n);
 samples.set(raw.subarray(0,2*n));
 let sum=0;
 for(let i=0;i<n;i++){
  const g=Math.min(1,i/40,(n-1-i)/110);
  for(let j=2*i;j<2*i+2;j++){samples[j]*=g;sum+=samples[j]**2}
 }
 const rms=Math.sqrt(sum/(2*n));
 check(rms>.0001&&Number.isFinite(rms),'无效或静音音轨 '+x.id);
 return {samples,rms};
}
function perform(p){
 if(p.pads)return arrange.perform(grid.timeline(plan(p)),get,decode);
 if(p.layers)return arrange.combine(plan(p),perform,stereoWav);
 if(p.arrangement)return arrange.perform(arrange.plan(p,get),get,decode);
 const n=Math.round(SR*p.seconds),buf=new Float32Array(2*n),used=[];
 const kit=kits.find(k=>k.id===p.preset);
 const tracks=Object.values(p.parts).flat().filter(Boolean).map(id=>get(id));
 const length=Math.round(240*(kit?.bars||4)*SR/p.bpm),offset=Math.round((p.hit||0)*SR);
 const levels={drums:.085,bass:.071,chords:.048,melody:.046};
 for(const x of tracks){
  const {role}=x,{samples,rms}=decode(x,p.bpm);
  used.push({...x,renderBpm:p.bpm,tempoRatio:p.bpm/x.bpm});
  let gain=kit?1:levels[role]/rms;
  if(!kit&&p.mode==='voice')gain*=({drums:.65,bass:.75,chords:1,melody:.22})[role];
  const intro=role==='chords'?.95:role==='melody'?.38:role==='drums'?.17:.06;
  for(let i=0;i<n;i++){
   const j=((i-offset)%length+length)%length;
   let level=gain;
   if(p.mode==='reveal'&&i<offset)level*=intro*Math.min(1,(offset-i)/(.09*SR));
   if(!kit&&p.mode==='video'&&role==='melody'&&used.length>1)level*=.24+.76*Math.min(1,Math.max(0,(i-Math.min(length/4,n/4))/(.06*SR)));
   if(p.mode!=='loop')level*=Math.min(1,i/140,(n-i-1)/Math.min(n*.15,SR*.35));
   buf[2*i]+=level*samples[2*j];buf[2*i+1]+=level*samples[2*j+1];
  }
 }
 let sum=0,peak=0;
 for(const s of buf){sum+=s*s;peak=Math.max(peak,Math.abs(s))}
 check(sum>0&&Number.isFinite(sum),'混音无有效信号');
 if(kit){
  // Use a shared linear gain for the kit stems.
  const level=10**((p.mode==='voice'?-23:-16)/20)/Math.sqrt(sum/buf.length);
  const gain=Math.min(.94/peak,level);
  for(let i=0;i<buf.length;i++)buf[i]*=gain;
  return {samples:buf,used};
 }
 const scale=Math.min(1.25/peak,10**((p.mode==='voice'?-23:-16)/20)/Math.sqrt(sum/buf.length));
 for(let i=0;i<buf.length;i++)buf[i]=.94*Math.tanh(buf[i]*scale/.94);
 return {samples:buf,used};
}
function stereoWav(samples){
 const b=Buffer.alloc(44+2*samples.length);
 b.write('RIFF',0); b.writeUInt32LE(b.length-8,4); b.write('WAVEfmt ',8);
 b.writeUInt32LE(16,16); b.writeUInt16LE(1,20); b.writeUInt16LE(2,22);
 b.writeUInt32LE(SR,24); b.writeUInt32LE(4*SR,28);
 b.writeUInt16LE(4,32); b.writeUInt16LE(16,34);
 b.write('data',36); b.writeUInt32LE(b.length-44,40);
 for(let i=0;i<samples.length;i++)b.writeInt16LE(Math.round(samples[i]*32767),44+2*i);
 return b;
}
function render(dir,o){
 const p=plan(o),out=name=>path.join(dir,name);
 for(const f of ['mix.wav','mix.mp3','recipe.json','sources.json'])check(!fs.existsSync(out(f)),'请换一个新输出目录 '+dir);
 const {samples,used}=perform(p);
 fs.mkdirSync(dir,{recursive:true});
 const save=(name,content)=>fs.writeFileSync(out(name),content,{flag:'wx'});
 const json=obj=>JSON.stringify(obj,null,2)+'\n';
 save('mix.wav',stereoWav(samples));save('recipe.json',json(p));
 save('sources.json',json({scope:'Input loops only',license:'CC0-1.0',terms:'https://creativecommons.org/publicdomain/zero/1.0/',samples:used}));
 const mp3=cp.spawnSync('ffmpeg',['-v','error','-nostdin','-n','-i',out('mix.wav'),'-codec:a','libmp3lame','-q:a','2',out('mix.mp3')]);
 if(mp3.status!==0)console.warn('MP3 导出失败，WAV 已保存');
 console.log(json({dir,...p,mp3:mp3.status===0}));
}
module.exports={catalog,presets,plan,perform,render,decode};

if(require.main===module){
 try{
  const [dir,source]=process.argv.slice(2);
  check(dir&&source?.trim()&&!source.startsWith('--'),'用法：node render.cjs 输出目录 "描述文字、JSON 或配方文件路径"');
  const input=source.trimStart().startsWith('{')?JSON.parse(source):
   source.endsWith('.json')?JSON.parse(fs.readFileSync(source,'utf8')):{text:source};
  render(dir,input);
 }catch(e){console.error(e.message);process.exitCode=1}
}
