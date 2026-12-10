import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readFile,writeFile} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-sports.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:393,height:852},hasTouch:true,isMobile:true});
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  return u.origin===new URL(base).origin&&route.request().method()==='GET'?route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 const id=name=>p.locator('#'+name);
 await p.goto(base+'?lang=cs');
 const start=id('backgroundToggle');
 await start.tap();
 const gym=p.locator('.scenes button[data-scene="photo-school-gym"]');
 for(const [lang,category,scene] of [
  ['cs','Sport a pohyb','Školní tělocvična'],['en','Sports & movement','School gym'],['sk','Šport a pohyb','Školská telocvičňa'],
  ['it','Sport e movimento','Palestra della scuola'],['de','Sport und Bewegung','Schulturnhalle'],['fr','Sport et mouvement','Gymnase de l’école'],
  ['es','Deporte y movimiento','Gimnasio escolar'],['uk','Спорт і рух','Шкільний спортзал']
 ]){
  await id('interfaceLanguage').selectOption(lang);
  assert.equal(await id('objectCategory').locator('option[value="Sports & movement"]').textContent(),category);
  assert.equal((await gym.textContent()).trim(),scene);
 }
 await id('interfaceLanguage').selectOption('cs');
 await gym.tap();
 await id('createToggle').tap();
 assert.equal(await p.evaluate(()=>state.scene),'photo-school-gym');
 assert.equal(await id('objectCategory').inputValue(),'Sports & movement');
 assert.equal(await id('object').locator('option').count(),20);
 await id('objectSearch').fill('trénink');
 assert.equal(await id('object').locator('option').count(),2);
 await id('objectSearch').fill('');
 const drawn=await p.evaluate(async()=>{
  const lib=window.ThinkFreelyRealistic,keys=lib.catalogue['Sports & movement'].map(([kind])=>kind);
  await lib.readyFor({...state,objects:keys.map(kind=>({kind}))});
  const c=document.createElement('canvas');c.width=c.height=300;
  const g=c.getContext('2d',{willReadFrequently:true});
  return keys.filter(k=>{g.clearRect(0,0,300,300);lib.stamp(g,k,150,150,1);return g.getImageData(0,0,300,300).data.some((v,i)=>i%4===3&&v>170)});
 });
 assert.equal(drawn.length,20);
 for(const key of ['photo-sport-hurdle','photo-sport-hoop']){
  await id('object').selectOption(key);await id('addObject').tap();
 }
 await id('objectCategory').selectOption('People');
 await id('object').selectOption('photo-child-girl-walking');await id('addObject').tap();
 await id('closeDrawer').tap();
 const canvas=id('canvas'),run=id('oceanMotionGo'),jump=id('sportMotionJump'),player=id('oceanMotionPreview');
 await jump.waitFor();
 assert.equal(await run.innerText(),'Doběhni sem');
 assert.equal(await jump.innerText(),'Doskoč sem');
 const at=()=>p.evaluate(()=>objectPoint(state.objects[2]));
 const before=await at();
 function markAim() {return id('oceanTargetMarker').isVisible()}
 await jump.tap();assert.ok(await markAim());await canvas.press('Escape');
 assert.equal(await markAim(),false);assert.deepEqual(await at(),before);
 await run.tap();await canvas.press('ArrowRight');await canvas.press('Enter');
 await player.waitFor({state:'visible'});assert.deepEqual(await at(),before);
 await player.waitFor({state:'hidden'});
 await p.waitForFunction(x=>Math.abs(objectPoint(state.objects[2])[0]-x)<1,before[0]+36);
 await id('undo').tap();assert.deepEqual(await at(),before);
 async function selectPerson(){
  await canvas.scrollIntoViewIfNeeded();
  const b=await canvas.boundingBox(),[x,y]=await at();
  await p.touchscreen.tap(b.x+b.width*x/960,b.y+b.height*y/720);await jump.waitFor();
 }
 await selectPerson();await jump.tap();
 await canvas.press('ArrowLeft');await canvas.press('Enter');await player.waitFor({state:'visible'});
 assert.deepEqual(await at(),before);await player.waitFor({state:'hidden'});
 await p.waitForFunction(x=>Math.abs(objectPoint(state.objects[2])[0]-x)<1,before[0]-36);
 await id('undo').tap();assert.deepEqual(await at(),before);
 await p.emulateMedia({reducedMotion:'reduce'});await selectPerson();await jump.tap();await canvas.press('ArrowRight');await canvas.press('Enter');
 assert.equal(await player.isVisible(),false);assert.equal((await at())[0],before[0]+36);
 await id('shareToggle').tap();await id('saveProject').evaluate(b=>{b.closest('details').open=true});
 const [saved]=await Promise.all([p.waitForEvent('download'),id('saveProject').tap()]);
 const raw=await readFile(await saved.path());
 assert.equal(JSON.parse(raw).state.scene,'photo-school-gym');
 await p.reload();await id('projectFile').setInputFiles({name:'my-world.json',mimeType:'application/json',buffer:raw});
 await p.waitForFunction(()=>state.scene==='photo-school-gym'&&state.objects.length===3);
 if(process.env.SPORT_PREVIEW){
  const bytes=await p.evaluate(async()=>{
   state.objects=[
    {kind:'photo-sport-hoop',x:711,y:449,scale:1.04},
    {kind:'photo-sport-hurdle',x:408,y:530,scale:1.12},
    {kind:'photo-child-girl-walking',x:259,y:495,scale:1.02},
    {kind:'photo-sport-basketball',x:655,y:573,scale:1}
   ];
   update();await window.ThinkFreelyRealistic.readyFor(state);draw();
   return [...new Uint8Array(await (await picture()).arrayBuffer())];
  });await writeFile(process.env.SPORT_PREVIEW,Buffer.from(bytes));
 }
 assert.deepEqual(errors,[]);
 console.log('PASS gym and all 20 sports items, eight languages, run/jump targets, cancellation, reduced motion, undo and save/reopen');
}finally{await browser.close()}
