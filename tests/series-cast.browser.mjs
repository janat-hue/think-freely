import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-series.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const requests=[];
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  if(u.origin!==new URL(base).origin)return route.abort();
  if(u.pathname.includes('series-cast-'))requests.push(u.pathname);
  return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))});
 });
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(7500);
 await page.goto(base+'?lang=cs');
 const id=name=>page.locator('#'+name);
 await id('createToggle').tap();
 await id('objectCategory').selectOption('Cartoon characters');
 assert.equal(await id('objectCategory').locator('option:checked').textContent(),'Kreslené postavy');
 const options=id('object').locator('option');
 assert.equal(await options.count(),29);
 assert.equal(await options.first().textContent(),'Žlutý houbák');
 await id('objectSearch').fill('houbák');
 assert.equal(await options.count(),1);
 await id('objectSearch').fill('');
 const locales=await page.evaluate(()=>{
  const cat=window.ThinkFreelyRealistic.catalogue['Cartoon characters'];
  return ['cs','uk','fr','de','es','sk','it'].map(lang=>cat.every(([id,en])=>window.ThinkFreelyObjectLocales.label(id,en,lang)!==en));
 });
 assert.deepEqual(locales,[true,true,true,true,true,true,true]);
 await id('object').selectOption('cast-yellow-sponge');
 await id('addObject').tap();
 await id('closeDrawer').tap();
 const sample=await page.evaluate(async()=>{
  await window.ThinkFreelyRealistic.readyFor(state);
  return [state.objects.at(-1).kind,Boolean(await picture())];
 });
 assert.deepEqual(sample,['cast-yellow-sponge',true]);
 assert.ok(requests.some(p=>p.endsWith('series-cast-spongie.svg')));
 assert.equal(await id('rotateHandle').isVisible(),true);
 assert.equal(await id('flipHandle').isVisible(),true);
 assert.equal(await id('oceanMotionOne').isVisible(),true);
 await id('undo').tap();
 assert.equal(await page.evaluate(()=>state.objects.length),0);
 const extra=[
  ['cast-grumpy-cuttlefish','sépiák','Mrzutý sépiák',1],
  ['cast-sax-girl-yellow-hair','saxofonistka','Saxofonistka se žlutými vlasy',2],
  ['cast-star-baby','dudlíkem','Miminko s dudlíkem a žlutými vlásky do hvězdy',1],
  ['cast-greedy-egg','chamtivé','Chamtivé vejce',1]
 ];
 for(const [key,search,label,count] of extra){
  await id('createToggle').tap();
  await id('objectCategory').selectOption('Cartoon characters');
  await id('objectSearch').fill(search);
  assert.equal(await options.count(),count);
  assert.equal(await options.filter({hasText:label}).textContent(),label);
  await id('object').selectOption(key);
  await id('addObject').tap();
  await id('closeDrawer').tap();
  const drawn=await page.evaluate(async key=>{
   await window.ThinkFreelyRealistic.readyFor(state);
   const cv=document.createElement('canvas');cv.width=320;cv.height=320;const ctx=cv.getContext('2d');
   window.ThinkFreelyRealistic.stamp(ctx,key,160,160,1);
   const png=await picture();
   return [state.objects.at(-1).kind,ctx.getImageData(0,0,320,320).data.some((v,i)=>i%4===3&&v>150),Boolean(png)];
  },key);
  assert.deepEqual(drawn,[key,true,true]);
  await id('undo').tap();
  assert.equal(await page.evaluate(()=>state.objects.length),0);
 }
 assert.equal(requests.filter(p=>p.endsWith('series-cast-6.webp')).length,1);

 await id('createToggle').tap();
 await id('objectCategory').selectOption('Cartoon characters');
 await id('objectSearch').fill('');
 for(const k of ['cast-yellow-sponge','cast-grumpy-cuttlefish']){
  await id('object').selectOption(k);
  await id('addObject').tap();
 }
 await id('closeDrawer').tap();
 await id('shareToggle').tap();
 await id('saveProject').evaluate(b=>{b.closest('details').open=true});
 const [saved]=await Promise.all([page.waitForEvent('download'),id('saveProject').tap()]);
 const raw=await readFile(await saved.path());
 const expected=['cast-yellow-sponge','cast-grumpy-cuttlefish'];
 assert.deepEqual(JSON.parse(raw).state.objects.map(o=>o.kind),expected);
 await page.reload();
 await id('projectFile').setInputFiles({name:'my-world.json',mimeType:'application/json',buffer:raw});
 await page.waitForFunction(()=>state.objects.length===2);
 assert.deepEqual(await page.evaluate(()=>state.objects.map(o=>o.kind)),expected);
 if(process.env.CUTTLEFISH_PREVIEW){
  const bytes=await page.evaluate(async()=>{
   state.scene='photo-open-ocean';
   Object.assign(state.objects[0],{x:313,y:390,scale:1.55});
   Object.assign(state.objects[1],{x:631,y:373,scale:1.75});
   update();await window.ThinkFreelyRealistic.readyFor(state);draw();
   return [...new Uint8Array(await (await picture()).arrayBuffer())];
  });
  await writeFile(process.env.CUTTLEFISH_PREVIEW,Buffer.from(bytes));
 }
 assert.deepEqual(errors,[]);
 console.log('PASS 29 separate gallery stickers, searchable Czech labels, seven localized translations plus English, local sprite, mobile insertion, existing animation/edit/undo controls');
} finally { await browser.close(); }
