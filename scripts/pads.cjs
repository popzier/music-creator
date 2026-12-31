'use strict';
// A bar-synced eight-channel layout derived from the local pad metadata.
// Retain empty channels. A scene changes mutes, not the playhead of each loop.
const slots=['drums','percussion','bass','chords','lead','texture','vocal','fx'];
const trim={drums:-1,percussion:-10,bass:-2,chords:-3,lead:0,texture:-6,vocal:-6,fx:-9};
const check=(ok,message)=>{if(!ok)throw Error(message)};
function fields(o,allowed){
 check(o&&typeof o==='object'&&!Array.isArray(o),'需要 JSON 对象');
 for(const key of Object.keys(o))check(allowed.includes(key),'未知网格字段 '+key);
}
function slot(x){
 if(x.role==='drums')return /Percussion|Hi Hats|Spooky Hats/i.test(x.name)?'percussion':'drums';
 if(x.role==='chords'&&/\b(Pad|Drone)\b/i.test(x.name))return 'texture';
 return ({melody:'lead',vox:'vocal'})[x.role]||x.role;
}
function plan(o,catalog){
 fields(o,['engine','mode','text','bpm','key','seconds','kit','pads','scenes']);
 const {kit,mode='video',seconds=15,text='',pads,scenes}=o;
 const pool=catalog.filter(x=>x.kit&&x.file.startsWith('Electronic/')&&x.license==='CC0-1.0');
 const home=pool.filter(x=>x.kit===kit);
 check(home.length,'请指定九套素材之一的 kit ID');
 const {bpm=home[0].bpm,key=home.find(x=>x.key).key}=o;
 check(typeof text==='string'&&['video','voice'].includes(mode),'请检查文字和模式');
 check(Number.isFinite(seconds)&&seconds>=.5&&seconds<=180&&Number.isFinite(bpm)&&bpm>=55&&bpm<=185,'时长或 BPM 不合适');
 check(home.some(x=>x.key===key),'保留主套组调性');
 fields(pads,slots);
 const resolved={},ids=new Set();
 for(const k of slots){
  const v=pads[k];
  if(v==null||v===false)continue;
  const config=typeof v==='string'?{id:v}:v===true?{}:v;
  fields(config,['id','db']);
  const x=config.id===undefined?home.find(t=>slot(t)===k&&!t.alternate):pool.find(t=>t.id===config.id);
  check(x&&slot(x)===k,'找不到匹配的分轨 '+k+' '+(config.id||kit));
  check(x.kit===kit||!x.key,'只有无调鼓组或打击乐可从别包补入');
  check(Math.abs(x.bpm/bpm-1)<=.125,'变速范围过大 '+x.id);
  check(!ids.has(x.id),'不能重复占用同一分轨');
  ids.add(x.id);
  const db=config.db??trim[k];
  check(Number.isFinite(db)&&db>=-24&&db<=4,'请检查音量 '+k);
  resolved[k]={id:x.id,db};
 }
 check(ids.size>=2&&ids.size<=6,'每曲选 2 至 6 条分轨，其余列留空');
 const bars=seconds*bpm/240;
 check(Array.isArray(scenes)&&scenes.length>=1&&scenes.length<=Math.max(1,Math.ceil(bars/2)),'减少场景数量，通常两小节才变化一次');
 let last=new Set(),prev=0,fxHits=0;
 const used=new Set();
 const normalized=scenes.map(({...s},i)=>{
  fields(s,['bar','on']);
  const {bar,on}=s;
  check(Number.isInteger(bar)&&bar>=1&&bar-1<bars-1e-7&&(i?bar>prev:bar===1),'从第 1 小节开始，按小节递增');
  check(Array.isArray(on)&&on.length&&on.length<=4&&new Set(on).size===on.length,'同时只开 1 至 4 个不同声部');
  for(const k of on){
   check(slots.includes(k)&&resolved[k],'未填充通道 '+k);
   used.add(k);
  }
  check(!on.includes('lead')||!on.includes('vocal'),'主旋律和人声轮流出现');
  check(!on.includes('chords')||!on.includes('texture'),'和声与铺底二选一');
  check(on.some(k=>!['fx','percussion'].includes(k)),'保留主要声部');
  if(on.includes('fx'))check(++fxHits===1,'每曲最多一次效果点缀');
  const changes=on.filter(k=>!last.has(k)).length+[...last].filter(k=>!on.includes(k)).length;
  if(i)check(changes>=1&&changes<=2&&on.some(k=>last.has(k)&&k!=='fx'),'保留共同声部，每次只切换一至两列');
  last=new Set(on);prev=bar;
  return {bar,on:slots.filter(k=>last.has(k))};
 });
 check(used.size===ids.size,'请删除全程未启用的通道');
 check(bars<3||normalized.length>1,'为乐句安排至少一次声部变化');
 return {engine:'cc0-loops',text,mode,seconds,bpm,key,kit,pads:resolved,scenes:normalized};
}
function timeline(p){
 const {bpm,seconds,scenes}=p,total=seconds*bpm/60,arrangement=[];
 for(const k of slots){
  if(!p.pads[k])continue;
  for(let i=0;i<scenes.length;i++){
   if(!scenes[i].on.includes(k))continue;
   const at=4*(scenes[i].bar-1);
   while(scenes[i+1]?.on.includes(k))i++;
   const end=scenes[i+1]?4*(scenes[i+1].bar-1):total;
   // Keep every tonal part at the same phrase position, including after a mute.
   const beats=k==='fx'?Math.min(4,end-at):end-at;
   arrangement.push({...p.pads[k],at,from:k==='fx'?0:at,beats,pan:0,
    fadeIn:k==='texture'?.08:.002,fadeOut:k==='drums'?.012:Math.min(.16,beats*12/bpm)});
  }
 }
 return {engine:p.engine,mode:p.mode,text:p.text,bpm,seconds,key:p.key,arrangement};
}
module.exports={slots,slot,plan,timeline};
if(require.main===module){
 const pool=require('../assets/cc0-loops/catalog.json').filter(x=>x.kit);
 for(const k of new Set(pool.map(x=>x.kit))){
  const home=pool.filter(x=>x.kit===k);
  console.log(k,home[0].bpm,home.find(x=>x.key).key);
  for(const s of slots){
   const tracks=home.filter(x=>slot(x)===s);
   if(tracks.length)console.log(' ',s,tracks.map(x=>x.id+' '+x.name.slice(x.pack.length+1)+(x.alternate?' (备选)':'')).join(' / '));
  }
 }
}
