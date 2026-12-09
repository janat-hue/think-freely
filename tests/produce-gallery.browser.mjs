import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readFile,writeFile} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-produce.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:393,height:852},hasTouch:true,isMobile:true});
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  return u.origin===new URL(base).origin&&route.request().method()==='GET'?route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 const id=name=>p.locator('#'+name);
 await p.goto(base+'?lang=cs&example=soup');
 await p.waitForFunction(()=>state.scene==='photo-kitchen'&&state.objects.length===7);
 const expected=['photo-produce-open-pot','photo-food-whole-carrot','photo-produce-potato','photo-produce-root-parsley','photo-produce-leek','photo-produce-dill','photo-produce-lovage'];
 assert.deepEqual(await p.evaluate(()=>state.objects.map(o=>o.kind)),expected);
 assert.equal(await id('objectCategory').inputValue(),'Fruit & vegetables');
 const drawn=await p.evaluate(async()=>{
  const lib=window.ThinkFreelyRealistic,keys=lib.catalogue['Fruit & vegetables'].map(([kind])=>kind);
  await lib.readyFor({...state,objects:keys.map(kind=>({kind}))});
  const c=document.createElement('canvas');c.width=c.height=300;
  const g=c.getContext('2d',{willReadFrequently:true});
  return keys.filter(k=>{g.clearRect(0,0,300,300);lib.stamp(g,k,150,150,1);return g.getImageData(0,0,300,300).data.some((v,i)=>i%4===3&&v>170)});
 });
 assert.equal(drawn.length,27);
 assert.ok(drawn.includes('photo-food-whole-carrot'));
 assert.ok(drawn.includes('photo-produce-chives'));
 const seasonings=await p.evaluate(async()=>{
  const lib=window.ThinkFreelyRealistic;
  const keys=['photo-food-table-salt','photo-food-black-pepper'];
  await lib.readyFor({...state,objects:keys.map(kind=>({kind}))});
  return keys.every(k=>lib.catalogue['Food & drink'].some(([id])=>id===k));
 });
 assert.ok(seasonings);

 const canvas=id('canvas');
 await canvas.scrollIntoViewIfNeeded();
 let box=await canvas.boundingBox();
 await p.touchscreen.tap(box.x+box.width*279/960,box.y+box.height*576/720);
 await canvas.press('ArrowRight');
 assert.ok(await p.evaluate(()=>state.objects[3].x>279));
 await id('undo').tap();
 assert.equal(await p.evaluate(()=>state.objects[3].x),279);
 if(process.env.SOUP_PREVIEW){
  const bytes=await p.evaluate(async()=>{
   await window.ThinkFreelyRealistic.readyFor(state);draw();
   return [...new Uint8Array(await (await picture()).arrayBuffer())];
  });await writeFile(process.env.SOUP_PREVIEW,Buffer.from(bytes));
 }
 await id('createToggle').tap();
 for(const [lang,category,title] of [
  ['cs','Ovoce a zelenina','Co dáš do polévky?'],['en','Fruit & vegetables','What goes in your soup?'],['sk','Ovocie a zelenina','Čo dáš do polievky?'],
  ['it','Frutta e verdura','Che cosa metti nella zuppa?'],['de','Obst und Gemüse','Was kommt in deine Suppe?'],['fr','Fruits et légumes','Qu’est-ce que tu mets dans ta soupe ?'],
  ['es','Frutas y verduras','¿Qué le echas a tu sopa?'],['uk','Фрукти й овочі','Що ти покладеш у суп?']
 ]){
  await id('interfaceLanguage').selectOption(lang);
  assert.equal(await id('objectCategory').locator('option[value="Fruit & vegetables"]').textContent(),category);
  assert.equal(await id('starterPicture').locator('option[value="soup"]').textContent(),title);
 }
 await id('interfaceLanguage').selectOption('cs');
 await id('objectSearch').fill('petržel');
 assert.equal(await id('object').locator('option').count(),2);
 await id('objectSearch').fill('pitahaya');
 assert.equal(await id('object').locator('option').count(),1);
 await id('object').selectOption('photo-produce-pitahaya');
 await id('addObject').tap();
 await id('closeDrawer').tap();
 await id('shareToggle').tap();await id('saveProject').evaluate(b=>{b.closest('details').open=true});
 const [saved]=await Promise.all([p.waitForEvent('download'),id('saveProject').tap()]);
 const raw=await readFile(await saved.path());
 assert.deepEqual(JSON.parse(raw).state.objects.map(o=>o.kind),[...expected,'photo-produce-pitahaya']);
 await p.goto(base+'?lang=cs#fruit-vegetables');
 await id('objectCategory').waitFor();
 assert.equal(await id('objectCategory').inputValue(),'Fruit & vegetables');
 assert.equal(await p.evaluate(()=>state.objects.length),0);
 await id('projectFile').setInputFiles({name:'my-world.json',mimeType:'application/json',buffer:raw});
 await p.waitForFunction(()=>state.scene==='photo-kitchen'&&state.objects.length===8);
 if(!process.env.SOUP_PREVIEW){
  await p.goto(base+'?lang=cs&sample=soup#winter-example');
  assert.equal(await id('starterPictureTitle').innerText(),'Co dáš do polévky?');
  await p.waitForFunction(()=>Array.from(document.images).some(img=>img.src.endsWith('/soup-board.webp')&&img.complete&&img.naturalWidth===960));
 }
 assert.deepEqual(errors,[]);
 console.log('PASS 27 fruits and vegetables, eight languages, soup starter and movable ingredients, direct links, search, undo and save/reopen');
}finally{await browser.close()}
