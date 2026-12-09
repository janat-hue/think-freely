import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readFile,writeFile} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-space.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:393,height:852},hasTouch:true,isMobile:true});
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  return u.origin===new URL(base).origin&&route.request().method()==='GET'?route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 const id=name=>p.locator('#'+name);
 await p.goto(base+'?lang=cs&example=solar-system');
 await p.waitForFunction(()=>state.scene==='photo-deep-space'&&state.objects.length===9);
 const expected=['sun','mars','neptune','venus','saturn','earth','jupiter','mercury','uranus'].map(s=>'photo-space-'+s);
 assert.deepEqual(await p.evaluate(()=>state.objects.map(o=>o.kind)),expected);
 assert.equal(await id('objectCategory').inputValue(),'Space & astronomy');
 const drawn=await p.evaluate(async()=>{
  const lib=window.ThinkFreelyRealistic,keys=lib.catalogue['Space & astronomy'].map(([kind])=>kind);
  await lib.readyFor({...state,objects:keys.map(kind=>({kind}))});
  const c=document.createElement('canvas');c.width=c.height=300;
  const g=c.getContext('2d',{willReadFrequently:true});
  return keys.filter(k=>{g.clearRect(0,0,300,300);lib.stamp(g,k,150,150,1);return g.getImageData(0,0,300,300).data.some((v,i)=>i%4===3&&v>170)});
 });
 assert.equal(drawn.length,20);
 const canvas=id('canvas');
 await canvas.scrollIntoViewIfNeeded();
 let box=await canvas.boundingBox();
 await p.touchscreen.tap(box.x+box.width*296/960,box.y+box.height*193/720);
 await canvas.press('ArrowRight');
 assert.ok(await p.evaluate(()=>state.objects[1].x>296));
 await id('undo').tap();
 assert.equal(await p.evaluate(()=>state.objects[1].x),296);
 if(process.env.SPACE_PREVIEW){
  const bytes=await p.evaluate(async()=>{
   await window.ThinkFreelyRealistic.readyFor(state);draw();
   return [...new Uint8Array(await (await picture()).arrayBuffer())];
  });await writeFile(process.env.SPACE_PREVIEW,Buffer.from(bytes));
 }
 await id('createToggle').tap();
 for(const [lang,category,title] of [
  ['cs','Vesmír a astronomie','Poskládej Sluneční soustavu'],['en','Space & astronomy','Put the planets in order'],['sk','Vesmír a astronómia','Poskladaj Slnečnú sústavu'],
  ['it','Spazio e astronomia','Metti in ordine i pianeti'],['de','Weltall und Astronomie','Bring die Planeten in die richtige Reihenfolge'],['fr','Espace et astronomie','Remets les planètes dans l’ordre'],
  ['es','Espacio y astronomía','Ordena los planetas'],['uk','Космос і астрономія','Склади Сонячну систему']
 ]){
  await id('interfaceLanguage').selectOption(lang);
  assert.equal(await id('objectCategory').locator('option[value="Space & astronomy"]').textContent(),category);
  assert.equal(await id('starterPicture').locator('option[value="solar-system"]').textContent(),title);
 }
 await id('interfaceLanguage').selectOption('cs');
 await id('objectSearch').fill('Měsíc');
 assert.equal(await id('object').locator('option').count(),2);
 await id('object').selectOption('photo-space-moon');
 await id('addObject').tap();
 await id('closeDrawer').tap();
 await id('shareToggle').tap();await id('saveProject').evaluate(b=>{b.closest('details').open=true});
 const [saved]=await Promise.all([p.waitForEvent('download'),id('saveProject').tap()]);
 const raw=await readFile(await saved.path());
 assert.deepEqual(JSON.parse(raw).state.objects.map(o=>o.kind),[...expected,'photo-space-moon']);
 await p.goto(base+'?lang=cs#space-astronomy');
 await id('objectCategory').waitFor();
 assert.equal(await id('objectCategory').inputValue(),'Space & astronomy');
 assert.equal(await p.evaluate(()=>state.objects.length),0);
 await id('projectFile').setInputFiles({name:'my-world.json',mimeType:'application/json',buffer:raw});
 await p.waitForFunction(()=>state.scene==='photo-deep-space'&&state.objects.length===10);
 if(!process.env.SPACE_PREVIEW){
  await p.goto(base+'?lang=cs&sample=solar-system#winter-example');
  assert.equal(await id('starterPictureTitle').innerText(),'Poskládej Sluneční soustavu');
  assert.match(await p.locator('#winter-example [data-winter="tell"]').innerText(),/nejsou v měřítku/);
  await p.waitForFunction(()=>Array.from(document.images).some(img=>img.src.endsWith('/solar-system-board.webp')&&img.complete&&img.naturalWidth===960));
 }
 assert.deepEqual(errors,[]);
 console.log('PASS 20 space objects, eight languages, Sun and 8 movable planets, scale note, direct links, search, undo and save/reopen');
}finally{await browser.close()}
