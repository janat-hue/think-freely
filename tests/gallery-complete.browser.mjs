import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {access} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-gallery-full.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:393,height:852},hasTouch:true,isMobile:true});
 const requested=[];
 await context.addInitScript(()=>{
  const play=HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play=function(){window.lastClip=this;return play.call(this);};
  Object.defineProperty(speechSynthesis,'getVoices',{value:()=>[]});
 });
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());requested.push(u.pathname);
  return u.origin===new URL(base).origin&&route.request().method()==='GET'?route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(base+'?lang=cs');
 const id=name=>p.locator('#'+name);
 await id('createToggle').tap();
 const counts=await p.evaluate(()=>{
  const cat=document.getElementById('objectCategory'),obj=document.getElementById('object'),press=document.getElementById('galleryPronunciation');
  const categories=Array.from(cat.options,o=>o.value);
  const uncovered=[];
  for(const name of categories) {
   cat.value=name;cat.dispatchEvent(new Event('change'));
   for(const kind of Array.from(obj.options,o=>o.value)) {
    obj.value=kind;obj.dispatchEvent(new Event('change'));
    const expected='Poslechnout anglicky: '+window.ThinkFreelyEnglishObjectLabel(kind);
    if(press.hidden||press.getAttribute('aria-label')!==expected)uncovered.push([name,kind]);
   }
  }
  cat.value='';cat.dispatchEvent(new Event('change'));
  return {categories,catalogue:new Set(Array.from(obj.options,o=>o.value)).size,uncovered};
 });
 assert.equal(counts.categories.length-1,46);
 assert.equal(counts.catalogue,1035);
 assert.deepEqual(counts.uncovered,[]);
 assert.ok(!requested.some(x=>x.endsWith('.mp3')),'no MP3 until the first tap');
 for(const category of counts.categories.filter(Boolean)){
  await id('objectCategory').selectOption(category);
  const last=await id('object').locator('option').last().getAttribute('value');
  await id('object').selectOption(last);
  await p.evaluate(()=>{window.lastClip=null;});
  await id('galleryPronunciation').tap();
  await p.waitForFunction(()=>window.lastClip?.currentTime>.08);
  const url=await p.evaluate(()=>window.lastClip.src);
  assert.equal(new URL(url).origin,new URL(base).origin);
  await access(root+new URL(url).pathname.slice(1));
 }
 assert.equal(await p.evaluate(()=>state.objects.length),0);
 assert.deepEqual(errors,[]);
 console.log('PASS 1,035 gallery controls, on-demand audio and actual playback in all 46 categories (mobile Chromium)');
}finally{await browser.close();}
