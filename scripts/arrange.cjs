'use strict';
// Timeline positions are quarter notes. Resolve and validate before decoding any audio.
const SR=44100;
const check=(ok,msg)=>{if(!ok)throw Error(msg)};
const pitch={C:0,'C#':1,Db:1,D:2,'D#':3,Eb:3,E:4,F:5,'F#':6,Gb:6,G:7,'G#':8,Ab:8,A:9,'A#':10,Bb:10,B:11};
function transpose(source,key){
 if(!source)return 0;
 const note=k=>pitch[k.replace(/m$/,'')];
 const delta=(note(key)-note(source)+18)%12-6;
 check(source.endsWith('m')===key.endsWith('m')&&Math.abs(delta)<=3,'调性不兼容 '+source+' → '+key);
 return delta;
}
function only(o,keys){
 check(o&&typeof o==='object'&&!Array.isArray(o),'配方需要 JSON 对象');
 for(const k of Object.keys(o))check(keys.includes(k),'未知编曲字段 '+k);
}
function plan(o,get){
 only(o,['engine','text','mode','seconds','key','bpm','arrangement']);
 const {text='',bpm,seconds=15,mode='video',arrangement}=o;
 check(['video','voice'].includes(mode)&&typeof text==='string','编曲模式支持 video 或 voice');
 check(Number.isFinite(bpm)&&bpm>=55&&bpm<=185&&Number.isFinite(seconds)&&seconds>=.5&&seconds<=180,'检查 BPM 和时长');
 check(Array.isArray(arrangement)&&arrangement.length>=2&&arrangement.length<=256,'请提交分轨事件数组');
 const total=seconds*bpm/60;
 const tracks=arrangement.map(e=>{
  only(e,['id','at','beats','from','db','pan','fadeIn','fadeOut']);
  const x=get(e.id);
  check(x.kit&&x.role!=='mix'&&x.file.startsWith('Electronic/'),'只能使用九套 Freesound 独立分轨');
  check(Math.abs(x.bpm/bpm-1)<=.125,'变速范围过大 '+x.id+' 原速 '+x.bpm);
  return x;
 });
 const key=o.key??tracks.find(x=>x.key)?.key;
 check(typeof key==='string'&&Object.hasOwn(pitch,key.replace(/m$/,'')),'请提供有效调性');
 const events=arrangement.map((e,i)=>{
  const x=tracks[i];
  transpose(x.key,key);
  const {id,at=0,from=at,beats=total-at,db=0,pan=0,fadeIn=.003,fadeOut=.018}=e;
  check([at,from,beats,db,pan,fadeIn,fadeOut].every(Number.isFinite),'编曲参数须为数值 '+id);
  check(at>=0&&at<total&&from>=0&&from<=4096&&beats>0&&beats<=4096,'事件超出片长 '+id);
  check(db>=-48&&db<=12&&Math.abs(pan)<=1&&fadeIn>=0&&fadeOut>=0,'音量、声像或淡入淡出超出范围 '+id);
  return {id,at,from,beats:Math.min(beats,total-at),db,pan,fadeIn,fadeOut};
 });
 check(new Set(events.map(e=>e.id)).size>=2,'编曲至少使用两条独立分轨');
 check(events.some(e=>e.at>0||e.beats<total-1e-6),'请根据画面安排声部的进出');
 return {engine:'cc0-loops',text,mode,seconds,bpm,key,arrangement:events};
}
const levels={drums:.087,bass:.072,chords:.047,melody:.059,fx:.037,vox:.034};
function perform(p,get,decode){
 const count=Math.round(SR*p.seconds),samples=new Float32Array(count*2),used=[];
 const frames=b=>Math.round(b*60*SR/p.bpm);
 const events=new Map();
 for(const e of p.arrangement){
  if(!events.has(e.id))events.set(e.id,[]);
  events.get(e.id).push(e);
 }
 for(const [id,clips] of events){
  const x=get(id),semitones=transpose(x.key,p.key);
  const {samples:pcm,rms}=decode(x,p.bpm,semitones);
  const period=pcm.length/2;
  const base=Math.min(5,levels[x.role]/rms)*(p.mode==='voice'&&['vox','melody'].includes(x.role)?.32:1);
  used.push({...x,renderBpm:p.bpm,tempoRatio:p.bpm/x.bpm,semitones});
  for(const e of clips){
   const start=frames(e.at),end=Math.min(count,frames(e.at+e.beats)),offset=frames(e.from);
   const attack=Math.max(48,e.fadeIn*SR),release=Math.max(90,e.fadeOut*SR);
   const gain=base*10**(e.db/20);
   const l=gain*Math.sqrt(1-Math.max(e.pan,0)),r=gain*Math.sqrt(1+Math.min(e.pan,0));
   for(let i=start;i<end;i++){
    const j=2*((i-start+offset)%period);
    const env=Math.min(1,(i-start)/attack,(end-1-i)/release);
    samples[2*i]+=pcm[j]*env*l;
    samples[2*i+1]+=pcm[j+1]*env*r;
   }
  }
 }
 let sum=0;
 for(let i=0;i<count;i++){
  const fade=Math.min(1,i/100,(count-i-1)/Math.min(count*.1,SR*.14));
  samples[i*2]*=fade;samples[i*2+1]*=fade;
  sum+=samples[2*i]**2+samples[2*i+1]**2;
 }
 const rms=Math.sqrt(sum/samples.length);
 check(Number.isFinite(rms)&&rms>.0001,'时间线没有有效音频');
 const scale=10**((p.mode==='voice'?-23:-16)/20)/rms;
 for(let i=0;i<samples.length;i++)samples[i]=.94*Math.tanh(samples[i]*scale/.94);
 return {samples,used};
}
// Synchronized sub-arrangements can use different tempos. Accept only numeric
// mix parameters and render each layer from the same stem allowlist.
function planLayers(o){
 only(o,['engine','text','seconds','mode','bpm','key','layers','gains','ceiling']);
 only(o.layers,['main','accents']);
 const {gains=[1,.5],ceiling=.9}=o;
 check(Array.isArray(gains)&&gains.length===2&&gains.every(g=>Number.isFinite(g)&&g>0&&g<=2),'分层增益应在 0 到 2 之间');
 check(Number.isFinite(ceiling)&&ceiling>=.1&&ceiling<=1,'限幅应为 0.1 至 1');
 for(const layer of [o.layers.main,o.layers.accents])check(Array.isArray(layer?.arrangement),'每层都需要独立分轨时间线');
}
function combine(p,renderOne,stereoWav){
 const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),cp=require('node:child_process');
 planLayers(p);
 const d=fs.mkdtempSync(path.join(os.tmpdir(),'music-creator-bus-'));
 const files=[],used=[],n=Math.round(p.seconds*SR);
 try{
  for(const name of ['main','accents']){
   const layer=renderOne(p.layers[name]);
   const file=path.join(d,name+'.wav');
   files.push(file);
   fs.writeFileSync(file,stereoWav(layer.samples),{flag:'wx'});
   used.push(...layer.used.map(x=>({...x,layer:name})));
  }
  const filter='[0:a]volume='+p.gains[0]+'[a];[1:a]volume='+p.gains[1]+'[b];[a][b]amix=inputs=2:normalize=0,alimiter=limit='+p.ceiling+':level=0:attack=4:release=72:latency=1,apad=whole_len='+n+',atrim=end_sample='+n;
  const pcm=cp.execFileSync('ffmpeg',['-v','error','-nostdin','-i',files[0],'-i',files[1],'-filter_complex',filter,'-f','s16le','pipe:1'],{maxBuffer:n*4+8192});
  check(pcm.length===4*n,'分层合成长度错误');
  const samples=Float32Array.from(new Int16Array(pcm.buffer,pcm.byteOffset,2*n),v=>v/32767);
  return {samples,used};
 }finally{
  for(const f of files)if(fs.existsSync(f))fs.unlinkSync(f);
  fs.rmdirSync(d);
 }
}
module.exports={plan,perform,planLayers,combine};
