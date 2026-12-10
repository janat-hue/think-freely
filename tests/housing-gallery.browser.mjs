import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readFile} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-housing.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:393,height:852},hasTouch:true,isMobile:true});
 const requests=[],errors=[];
 await context.addInitScript(()=>{
  const play=HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play=function(){window.lastClip=this;return play.call(this);};
  Object.defineProperty(speechSynthesis,'getVoices',{value:()=>[]});
 });
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());requests.push(u.pathname);
  return u.origin===new URL(base).origin&&route.request().method()==='GET'?route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));
 const id=name=>p.locator('#'+name);
 await p.goto(base+'?lang=cs#art');
 await id('createToggle').tap();
 await id('objectCategory').selectOption('Types of homes');
 assert.equal(await id('objectCategory').locator('option:checked').innerText(),'Typy domů a bydlení');
 const items=await id('object').locator('option').evaluateAll(nodes=>nodes.map(o=>o.value));
 assert.equal(items.length,21);
 assert(items.every(i=>i.startsWith('photo-housing-')));
 const last='photo-housing-skyscraper';
 const names={"en": "Skyscraper", "cs": "Mrakodrap", "uk": "Хмарочос", "fr": "Gratte-ciel", "de": "Wolkenkratzer", "es": "Rascacielos", "sk": "Mrakodrap", "it": "Grattacielo"};
 for(const [lang,name] of Object.entries(names)){
  await id('galleryListenLanguage').selectOption(lang);
  await id('object').selectOption(last);
  const tile=p.locator('.objectGallery [data-object="'+last+'"]');
  assert.equal(await tile.getAttribute('aria-label'),name);
  assert.equal(await tile.getAttribute('lang'),lang);
  assert.equal(await id('interfaceLanguage').inputValue(),'cs');
  await p.waitForFunction(()=>!document.getElementById('galleryPronunciation').hasAttribute('aria-disabled'));
  await p.evaluate(()=>{window.lastClip=null;});
  await id('galleryPronunciation').tap();
  await p.waitForFunction(()=>window.lastClip?.currentTime>.08);
  if(lang==='en'){
   assert((await p.evaluate(()=>window.lastClip.src)).endsWith('/en/housing-skyscraper.mp3'));
   for(const k of items)assert((await readFile(root+'assets/pronunciation/gallery/en/'+k.replace('photo-','')+'.mp3')).length>2000);
  }else{
   const pack=JSON.parse(await readFile(root+'assets/pronunciation/gallery/'+lang+'/91.json','utf8'));
   assert.equal(await p.evaluate(()=>window.lastClip.src),'data:audio/mpeg;base64,'+pack[name]);
   const older=JSON.parse(await readFile(root+'assets/pronunciation/gallery/'+lang+'/90.json','utf8'));
   const labels=await p.evaluate(({items,lang})=>items.map(k=>window.ThinkFreelyObjectLocales.label(k,'',lang)),{items,lang});
   assert(labels.every(label=>(pack[label]||older[label])?.length>2600));
  }
 }
 await id('galleryListenLanguage').selectOption('cs');
 await id('objectSearch').fill('skyscraper');
 const tower=p.locator('.objectGallery [data-object="photo-housing-skyscraper"]');
 assert.equal(await tower.count(),1);
 await tower.tap();
 await id('addObject').tap();
 assert.equal(await p.evaluate(()=>state.objects.at(-1)?.kind),'photo-housing-skyscraper');
 await p.evaluate(()=>window.ThinkFreelyRealistic.readyFor(state));
 assert(requests.includes('/assets/realistic/housing-skyscraper.webp'));
 const canvas=id('canvas');
 await canvas.scrollIntoViewIfNeeded();
 const b=await canvas.boundingBox(), loc=await p.evaluate(()=>{const [x,y]=objectPoint(state.objects.at(-1));return {x,y};});
 const x=b.x+loc.x*b.width/960,y=b.y+loc.y*b.height/720;
 await p.touchscreen.tap(x,y);
 await canvas.press('ArrowLeft');
 await p.waitForFunction(old=>Number.isFinite(state.objects.at(-1).x)&&state.objects.at(-1).x!==old,loc.x,{timeout:3500});
 assert.deepEqual(errors,[]);
 console.log('PASS 21 houses, accents in search, artwork, independent gallery language and real audio in 8 languages, placement and movement');
}finally{await browser.close();}
