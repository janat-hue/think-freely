import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-garden-water.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const requests=[];
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  if(u.origin!==new URL(base).origin)return route.abort();
  if(u.pathname.endsWith('garden-water-features.webp'))requests.push(u.pathname);
  return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))});
 });
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(7500);
 await page.goto(base+'?lang=cs');
 const id=name=>page.locator('#'+name);
 const entries=[['photo-garden-pool','bazén','Zahradní bazén'],['photo-garden-pond','jezírko','Zahradní jezírko'],['photo-garden-fountain','fontána','Zahradní fontána']];
 for(const [key,search,name] of entries){
  await id('createToggle').tap();
  await id('objectCategory').selectOption('Garden & beach');
  await id('objectSearch').fill(search);
  const option=id('object').locator('option[value="'+key+'"]');
  assert.equal(await option.textContent(),name);
  await id('object').selectOption(key);
  await id('addObject').tap();
  await id('closeDrawer').tap();
  const drawn=await page.evaluate(async key=>{
   await window.ThinkFreelyRealistic.readyFor(state);
   const cv=document.createElement('canvas');cv.width=420;cv.height=420;const c=cv.getContext('2d');
   window.ThinkFreelyRealistic.stamp(c,key,210,210,1);
   const d=c.getImageData(0,0,420,420).data;
   return [state.objects.at(-1).kind,d[3],d.some((v,i)=>i%4===3&&v>150)];
  },key);
  assert.deepEqual(drawn,[key,0,true]);
  await id('undo').tap();
  assert.equal(await page.evaluate(()=>state.objects.length),0);
 }
 const loc=await page.evaluate(keys=>keys.every(key=>['cs','uk','fr','de','es'].every(lang=>window.ThinkFreelyObjectLocales.label(key,'',lang))),entries.map(r=>r[0]));
 assert.equal(loc,true);assert.equal(requests.length,1);assert.deepEqual(errors,[]);
 console.log('PASS three standalone searchable garden objects, localized labels, shared local atlas, insertion, transparent crop, and undo');
} finally { await browser.close(); }
