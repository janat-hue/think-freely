import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readdir} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-gallery-audio.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:393,height:852},hasTouch:true,isMobile:true});
 const requests=[];
 await context.addInitScript(()=>{
  const play=HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play=function(){window.lastClip=this;return play.call(this);};
  Object.defineProperty(speechSynthesis,'getVoices',{value:()=>[]});
 });
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());requests.push(u.pathname);
  return u.origin===new URL(base).origin&&route.request().method()==='GET'?route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(base+'?lang=cs');
 const id=name=>p.locator('#'+name);
 const tile=kind=>p.locator('.objectGallery [data-object="'+kind+'"]');
 const press=id('galleryPronunciation');
 await id('createToggle').tap();
 for(const [category,kind,name,path] of [
  ['Fruit & vegetables','photo-food-whole-carrot','Carrot','gallery/en/carrot.mp3'],
  ['Fruit & vegetables','photo-produce-leek','Leek','soup/en/leek.mp3'],
  ['Food & drink','photo-food-czech-roll','Czech bread roll','gallery/en/czech-bread-roll.mp3'],
  ['Kitchen & cooking','photo-kitchen-colander','Colander','gallery/en/colander.mp3'],
  ['My room','photo-bedroom-drawers','Chest of drawers','gallery/en/chest-of-drawers.mp3'],
  ['Animals','photo-red-squirrel','Squirrel','gallery/en/squirrel.mp3'],
  ['Cartoon characters','cast-grumpy-cuttlefish','Grumpy Cuttlefish','gallery/en/grumpy-cuttlefish.mp3'],
  ['School & making','photo-notebook','Open notebook','gallery/en/open-notebook.mp3'],
  ['School & making','photo-backpack','School backpack','gallery/en/school-backpack.mp3'],
  ['Places & transport','photo-bus','City bus','gallery/en/city-bus.mp3'],
  ['Places & transport','photo-zebra-crossing','Zebra crossing','gallery/en/zebra-crossing.mp3'],
  ['Musical instruments','photo-music-piano','Upright piano','gallery/en/upright-piano.mp3'],
  ['Space & astronomy','photo-space-uranus','Uranus','gallery/en/uranus.mp3'],
  ['Nature & ecosystems','photo-bio-bumblebee','Bumblebee','gallery/en/bumblebee.mp3']
 ]){
  await id('objectCategory').selectOption(category);
  await tile(kind).tap();
  assert.equal(await press.getAttribute('aria-label'),'Poslechnout anglicky: '+name);
  assert.equal(await press.count(),1);
  assert.ok(!requests.some(r=>r.endsWith(path)),'audio is fetched only on demand');
  await press.press('Enter');
  await p.waitForFunction(path=>window.lastClip?.src.endsWith(path)&&window.lastClip.currentTime>.08,path);
  assert.equal(await p.evaluate(()=>state.objects.length),0,'listening does not modify the board');
 }
 await id('objectCategory').selectOption('Food & drink');
 assert.equal(await tile('carrot').count(),0);
 assert.equal(await tile('photo-food-whole-carrot').count(),0);
 await id('objectCategory').selectOption('Fruit & vegetables');
 await tile('photo-produce-potato').tap();
 assert.equal(await press.isVisible(),true);
 await id('practiceLanguage').evaluate(e=>{e.value='it';e.dispatchEvent(new Event('change'));});
 assert.match(await press.getAttribute('aria-label'),/^Poslechnout italsky:/);
 await id('practiceLanguage').evaluate(e=>{e.value='en';e.dispatchEvent(new Event('change'));});
 assert.equal(await press.isVisible(),true);
 await id('interfaceLanguage').selectOption('it');
 assert.equal(await press.getAttribute('aria-label'),'Ascolta in inglese: Potato');
 await tile('photo-produce-onion').tap();
 await id('addObject').tap();
 assert.equal(await p.evaluate(()=>state.objects[0].kind),'photo-produce-onion');
 await id('interfaceLanguage').selectOption('en');
 for(const [category,count] of [['Fruit & vegetables',28],['Musical instruments',20],['Space & astronomy',20],['School & making',30],['Places & transport',32],['Food & drink',49],['Cartoon characters',29],['Animals',32],['Kitchen & cooking',25],['My room',24]]){
  await id('objectCategory').selectOption(category);
  const options=await id('object').locator('option').evaluateAll(nodes=>nodes.map(option=>option.value));
  assert.equal(options.length,count);
  for(const kind of options){
   await id('object').selectOption(kind);
   assert.equal(await press.isVisible(),true,'no missing audio button: '+kind);
   const label=await p.evaluate(k=>window.ThinkFreelyEnglishObjectLabel(k),kind);
   assert.equal(await press.getAttribute('aria-label'),'Listen in English: '+label);
   await p.evaluate(()=>{window.lastClip=null;});
   await press.press('Enter');
   const slug=['School & making','Places & transport','Food & drink','Cartoon characters','Animals','Kitchen & cooking','My room'].includes(category)?label.toLowerCase().replace(/[^a-z0-9]+/g,'-'):null;
   await p.waitForFunction(slug=>window.lastClip?.currentTime>.08&&(!slug||window.lastClip.src.endsWith('/'+slug+'.mp3')),slug,{timeout:5000});
  }
 }
 assert.equal((await readdir(root+'assets/pronunciation/gallery/en')).filter(x=>x.endsWith('.mp3')).length,942);
 await id('objectCategory').selectOption('Places & transport');
 await tile('photo-tram').tap();
 await id('addObject').tap();
 assert.equal(await p.evaluate(()=>state.objects.at(-1).kind),'photo-tram');
 await id('objectCategory').selectOption('Cartoon characters');
 await tile('cast-greedy-egg').tap();
 await id('addObject').tap();
 assert.equal(await p.evaluate(()=>state.objects.at(-1).kind),'cast-greedy-egg');
 await id('objectCategory').selectOption('Animals');
 await tile('photo-red-squirrel').tap();
 await id('addObject').tap();
 assert.equal(await p.evaluate(()=>state.objects.at(-1).kind),'photo-red-squirrel');
 await id('objectCategory').selectOption('Kitchen & cooking');
 await tile('photo-kitchen-colander').tap();
 await id('addObject').tap();
 assert.equal(await p.evaluate(()=>state.objects.at(-1).kind),'photo-kitchen-colander');
 await id('objectCategory').selectOption('My room');
 await tile('photo-bedroom-teddy').tap();
 await id('addObject').tap();
 assert.equal(await p.evaluate(()=>state.objects.at(-1).kind),'photo-bedroom-teddy');
 assert.deepEqual(errors,[]);
 console.log('PASS gallery audio across categories, touch and keyboard, actual MP3 playback, no voice dependency or automatic downloads, unmodified board and language selection');
}finally{await browser.close();}
