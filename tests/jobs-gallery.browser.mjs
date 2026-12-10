import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base=process.env.TF_LIVE_URL||'https://think-freely-jobs.test/';
const live=!!process.env.TF_LIVE_URL;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox',...(live&&process.env.HTTPS_PROXY?['--proxy-server='+process.env.HTTPS_PROXY]:[])]});
const tmp=await mkdtemp(join(tmpdir(),'tf-jobs-test-'));
const labels={
 en:['Jobs','Doctor','doctor'],
 cs:['Povolání','Lékařka','doktor'],
 uk:['Професії','Лікарка','лікар'],
 fr:['Métiers','Médecin','docteure'],
 de:['Berufe','Ärztin','arzt'],
 es:['Profesiones','Médica','doctora'],
};
try{
 const ctx=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:320,height:780},acceptDownloads:true,ignoreHTTPSErrors:live});
 if(!live)await ctx.route('**/*',route=>{
  const u=new URL(route.request().url());if(u.origin!==new URL(base).origin)return route.abort();
  return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))});
 });
 const p=await ctx.newPage(),id=n=>p.locator('#'+n);
 p.setDefaultTimeout(9000);
 const errors=[];p.on('pageerror',err=>errors.push(err.message));
 const url=new URL(base);url.searchParams.set('lang','cs');if(live)url.searchParams.set('verify','jobs-2');
 await p.goto(url.href);await id('createToggle').tap();
 const filter=id('objectCategory'),search=id('objectSearch');
 const tile=k=>p.locator('.objectGallery [data-object="'+k+'"]');
 await filter.selectOption('Jobs');
 for(const [lang,[category,doctor,query]] of Object.entries(labels)){
  await id('interfaceLanguage').selectOption(lang);
  assert.equal(await filter.locator('option[value="Jobs"]').textContent(),category);
  assert.equal(await p.locator('.objectGallery [data-photo-preview]').count(),23);
  assert.equal(await tile('photo-job-doctor').getAttribute('aria-label'),doctor);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth),false,lang+' fits 320px');
  await search.fill(query);
  assert.ok(await tile('photo-job-doctor').isVisible(),query);
  await search.fill('');
 }
 await id('interfaceLanguage').selectOption('cs');
 for(const [query,key] of [
  ['automechanik','photo-job-auto-mechanic'],
  ['vedec','photo-job-scientist'],
  ['zdravotni sestra','photo-job-hospital-nurse'],
 ]){
  await search.fill(query);
  assert.equal(await p.locator('.objectGallery button').count(),1,query);
  assert.ok(await tile(key).isVisible(),query);
 }
 await search.fill('');
 await id('backgroundToggle').tap();
 const s=p.locator('.scenes button[data-scene="photo-town"]');await s.scrollIntoViewIfNeeded();await s.tap();
 await id('createToggle').tap();
 const added=[];
 for(const [key,file] of [
  ['photo-job-baker','jobs-community.webp'],
  ['photo-job-cycle-mechanic','jobs-town.webp'],
  ['photo-job-auto-mechanic','jobs-care-and-science.webp'],
  ['photo-services-bakery','services-objects.webp'],
 ]){
  await filter.selectOption(key.startsWith('photo-job')?'Jobs':'Shops & services');
  await tile(key).scrollIntoViewIfNeeded();await tile(key).tap();
  await id('addObject').scrollIntoViewIfNeeded();await id('addObject').tap();added.push(key);
  await p.evaluate(()=>window.ThinkFreelyRealistic.readyFor(state));
  const preview=tile(key).locator('canvas');await preview.scrollIntoViewIfNeeded();
  await p.waitForFunction(k=>{
   const c=document.querySelector('canvas[data-photo-preview="'+k+'"]');
   return c&&Array.from(c.getContext('2d').getImageData(0,0,c.width,c.height).data).some((v,i)=>i%4===3&&v>0);
  },key);
  assert.equal(await p.evaluate(k=>window.ThinkFreelyGalleryCatalogue[k][4],key),file);
  const old=await p.evaluate(()=>objectPoint(state.objects.at(-1))[0]);
  await id('canvas').press('ArrowRight');await id('canvas').press('+');
  assert.ok(await p.evaluate(()=>state.objects.at(-1).scale>1));
  assert.ok(await p.evaluate(()=>objectPoint(state.objects.at(-1))[0])>old);
 }
 assert.deepEqual(await p.evaluate(()=>state.objects.map(o=>o.kind)),added);
 await id('closeDrawer').tap();
 await id('shareToggle').tap();
 await p.locator('#sharePanel details').filter({has:id('saveProject')}).locator('summary').tap();
 const download=async button=>{
  const [d]=await Promise.all([p.waitForEvent('download'),id(button).tap()]);
  const path=join(tmp,d.suggestedFilename());await d.saveAs(path);return path;
 };
 const jsonPath=await download('saveProject'),json=JSON.parse(await readFile(jsonPath,'utf8'));
 assert.equal(json.state.scene,'photo-town');
 assert.deepEqual(json.state.objects.map(x=>x.kind),added);
 assert.equal((await readFile(await download('saveImage'))).subarray(1,4).toString(),'PNG');
 await p.reload();await id('projectFile').setInputFiles(jsonPath);
 await p.waitForFunction(()=>state.scene==='photo-town'&&state.objects?.length===4);
 assert.deepEqual(await p.evaluate(()=>state.objects.map(o=>o.kind)),added);
 assert.deepEqual(errors,[]);
 console.log('PASS 23 realistic occupation figures, all six locales, alias search, narrow touch layout, mixed town scene, movement, resizing, PNG and project restore');
}finally{await browser.close();await rm(tmp,{recursive:true,force:true});}
