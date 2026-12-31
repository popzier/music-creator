const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--mute-audio']});
 try{
 const p=await b.newPage({viewport:{width:1230,height:850}});
 const issues=[];
 p.on('pageerror',e=>issues.push(String(e)));
 p.on('request',r=>{if(!r.url().startsWith('file:')||r.url().includes('/Applications/'))issues.push(r.url())});
 await p.goto(pathToFileURL(path.resolve(__dirname,'../assets/cc0-loops/index.html')).href);
 await p.waitForSelector('.row .play',{timeout:5000});
 if(process.env.stage)await p.screenshot({path:process.env.stage+'/view.png'});
 const count=()=>p.locator('#list .play').count();
 assert.equal(await count(),244);
 for(const cat of ['Lo-Fi','UK Garage','Afrobeats','Trap']){
  await p.locator('#genres button').filter({hasText:cat}).click();
  for(const sel of ['#cards .play','#list .play']){
   await p.locator(sel).first().click();
   await p.waitForFunction(()=>!audio.paused&&audio.currentTime>.01,null,{timeout:3500});
   await p.click('#stop');
  }
 }
 await p.click('#clear');
 await p.locator('.card .copy').first().click();
 assert.equal(await count(),4);
 await p.click('#clear');await p.selectOption('#bpm','85');await p.selectOption('#key','Gm');
 assert.equal(await count(),19);await p.uncheck('#keep');assert.equal(await count(),15);
 await p.selectOption('#role','bass');assert.equal(await count(),4);
 await p.click('#clear');await p.fill('#q','吉他');assert.ok(await count()>3);
 await p.setViewportSize({width:390,height:844});
 if(process.env.stage)await p.screenshot({path:process.env.stage+'/mobile.png'});
 assert.ok(await p.evaluate(()=>document.body.scrollWidth<=innerWidth));
 const n=await p.evaluate(async()=>{
  let count=0,j=0;
  async function check(){
   const a=new Audio();a.preload='metadata';
   while(j<data.length){
    const x=data[j++];
    await new Promise((ok,no)=>{a.onloadedmetadata=()=>{if(Math.abs(x.seconds-a.duration)<(x.kit?.08:.001))count++;ok()};a.onerror=()=>no(x.file);a.src=x.file});
   }
  }
  await Promise.all(Array.from({length:4},check));return count;
 });
 assert.equal(n,244);
 await p.goto(pathToFileURL(path.resolve(__dirname,'../assets/cc0-loops/index.html')).href+'#kits');
 await p.waitForFunction(()=>document.querySelectorAll('#cards .card').length===9);
 assert.equal(await count(),73);
 assert.ok(await p.evaluate(()=>document.body.scrollWidth<=innerWidth));
 if(process.env.stage)await p.screenshot({path:process.env.stage+'/kits-mob.png'});
 await p.setViewportSize({width:1230,height:850});
 if(process.env.stage)await p.screenshot({path:process.env.stage+'/kits.png'});
 for(let i=0;i<9;i++){
  const card=p.locator('#cards .card').nth(i);
  await card.locator('button.play').click();
  await p.waitForFunction(()=>!audio.paused&&audio.currentTime>.01,null,{timeout:3500});
  await p.click('#stop');
  await card.locator('button.copy').first().click();
  assert.equal(await count(),await p.evaluate(i=>presets.filter(x=>x.master)[i].stems.length,i));
 }
 await p.click('#clear');assert.equal(await count(),244);
 assert.deepEqual(issues,[]);
 console.log('244 local tracks, presets, filters, search, responsive layout and audio passed')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
