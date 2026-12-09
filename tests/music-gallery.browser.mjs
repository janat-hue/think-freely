import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readFile} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-music.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const requests=[];
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  if(u.origin!==new URL(base).origin)return route.abort();
  if(/\/music-.*\.webp$/.test(u.pathname))requests.push(u.pathname);
  return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))});
 });
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'?lang=cs');
 const id=name=>page.locator('#'+name);
 assert.deepEqual(requests,[]);
 await id('createToggle').tap();
 for(const [lang,category] of Object.entries({cs:'Hudební nástroje',en:'Musical instruments',sk:'Hudobné nástroje',it:'Strumenti musicali',de:'Musikinstrumente',fr:'Instruments de musique',es:'Instrumentos musicales',uk:'Музичні інструменти'})){
  await id('interfaceLanguage').selectOption(lang);
  assert.equal(await id('objectCategory').locator('option[value="Musical instruments"]').textContent(),category);
 }
 await id('interfaceLanguage').selectOption('cs');
 await id('objectCategory').selectOption('Musical instruments');
 assert.equal(await id('object').locator('option').count(),20);
 await id('objectSearch').fill('flétna');
 assert.equal(await id('object').locator('option').count(),2);
 await id('objectSearch').fill('');
 const expected=['photo-music-violin','photo-music-recorder','photo-music-accordion','photo-music-drum-kit'];
 for(const key of expected){
  await id('object').selectOption(key);await id('addObject').tap();
 }
 await id('closeDrawer').tap();
 const all=await page.evaluate(async()=>{
  const lib=window.ThinkFreelyRealistic;
  const ids=lib.catalogue['Musical instruments'].map(([key])=>key);
  await lib.readyFor({...state,objects:ids.map(kind=>({kind}))});
  const c=document.createElement('canvas');c.width=250;c.height=250;
  const ctx=c.getContext('2d',{willReadFrequently:true});
  return ids.filter(key=>{
   ctx.clearRect(0,0,250,250);lib.stamp(ctx,key,125,125,1);
   return ctx.getImageData(0,0,250,250).data.some((v,i)=>i%4===3&&v>150);
  });
 });
 assert.equal(all.length,20);
 assert.equal(new Set(requests).size,4);
 assert.equal(await id('flipHandle').isVisible(),true);
 assert.equal(await id('rotateHandle').isVisible(),true);
 await id('shareToggle').tap();
 await id('saveProject').evaluate(b=>{b.closest('details').open=true});
 const [saved]=await Promise.all([page.waitForEvent('download'),id('saveProject').tap()]);
 const raw=await readFile(await saved.path());
 assert.deepEqual(JSON.parse(raw).state.objects.map(o=>o.kind),expected);
 await page.reload();
 await id('projectFile').setInputFiles({name:'my-world.json',mimeType:'application/json',buffer:raw});
 await page.waitForFunction(()=>state.objects.length===4);
 assert.deepEqual(await page.evaluate(()=>state.objects.map(o=>o.kind)),expected);
 assert.deepEqual(errors,[]);
 console.log('PASS 20 local sprites, categories in eight languages, search, mobile insertion, editing, and project reopening');
}finally{await browser.close()}
