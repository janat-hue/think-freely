import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readFile} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-gallery-languages.test/';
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
 const waitLabel=async(label)=>assert.equal(await id('galleryPronunciation').getAttribute('aria-label'),label);
 const practice=async lang=>id('practiceLanguage').evaluate((e,lang)=>{e.value=lang;e.dispatchEvent(new Event('change'));},lang);
 await id('createToggle').tap();
 const galleryLanguage=id('galleryListenLanguage');
 assert.equal(await p.getByRole('combobox',{name:'Co si chci procvičit?'}).count(),1);
 assert.deepEqual(await galleryLanguage.locator('option').evaluateAll(ns=>ns.map(n=>n.value)),
  ['auto','cs','en','de','fr','es','sk','it','uk']);
 assert.equal(await galleryLanguage.inputValue(),'auto');
 assert.ok(await p.evaluate(()=>{
  const a=document.getElementById('galleryListenLanguage').getBoundingClientRect();
  const b=document.getElementById('galleryPronunciation').getBoundingClientRect();
  return a.height>=44&&b.height>=44&&Math.max(a.right,b.right)<=window.innerWidth;
 }));
 assert.ok(!requests.some(r=>r.includes('/pronunciation/')),'English does not fetch clips on open');
 const rows=await p.evaluate(()=>{
  const cat=document.getElementById('objectCategory'),obj=document.getElementById('object');
  return {categories:Array.from(cat.options,o=>o.value).filter(Boolean),
   objects:Array.from(obj.options,o=>o.value),
   labels:Object.fromEntries(Array.from(obj.options,o=>[o.value,Object.fromEntries(['de','fr','es','sk','it','cs','uk'].map(lang=>[lang,window.ThinkFreelyObjectLocales.label(o.value,'',lang)]))])),
   index:window.ThinkFreelyGalleryPackIndex};
 });
 assert.equal(new Set(rows.objects).size,1056);
 assert.equal(rows.categories.length,47);
 const packs=new Map();
 for(const lang of ['de','fr','es','sk','it','cs','uk']){
  assert.equal(Object.keys(rows.index[lang]).length,rows.objects.length);
  for(const key of rows.objects){
   const number=rows.index[lang][key], label=rows.labels[key][lang];
   assert.ok(Number.isInteger(number)&&number>0&&label);
   const filename=lang+'/'+String(number).padStart(2,'0')+'.json';
   if(!packs.has(filename))packs.set(filename,JSON.parse(await readFile(root+'assets/pronunciation/gallery/'+filename,'utf8')));
   const clip=packs.get(filename)[label];
   assert.ok(clip?.length>500,'missing or empty clip for '+lang+' '+key+' '+label);
   assert.ok(Buffer.from(clip,'base64').length>350);
  }
  await galleryLanguage.selectOption(lang);
  assert.equal(await id('practiceLanguage').inputValue(),'auto','gallery choice does not change practice');
  for(const category of rows.categories){
   await id('objectCategory').selectOption(category);
   const key=await id('object').locator('option').last().getAttribute('value');
   await id('object').selectOption(key);
   const language={de:'německy',fr:'francouzsky',es:'španělsky',sk:'slovensky',it:'italsky',cs:'česky',uk:'ukrajinsky'}[lang];
   await waitLabel('Poslechnout '+language+': '+rows.labels[key][lang]);
   const tile=p.locator('.objectGallery [data-object="'+key+'"]');
   assert.equal(await tile.getAttribute('aria-label'),rows.labels[key][lang]);
   assert.equal(await tile.getAttribute('lang'),lang);
   await p.evaluate(()=>{window.lastClip=null;});
   await id('galleryPronunciation').tap();
   await p.waitForFunction(()=>window.lastClip?.currentTime>.08);
   const expected='data:audio/mpeg;base64,'+packs.get(lang+'/'+String(rows.index[lang][key]).padStart(2,'0')+'.json')[rows.labels[key][lang]];
   assert.equal(await p.evaluate(()=>window.lastClip.src),expected);
  }
 }
 assert.equal(await p.evaluate(()=>state.objects.length),0,'hearing the clip does not add objects');
 assert.equal(await galleryLanguage.inputValue(),'uk','category changes do not reset the override');
 await id('objectCategory').selectOption('Animals');
 await id('object').selectOption('dog');
 await waitLabel('Poslechnout ukrajinsky: Собака');
 assert.equal(await id('objectCategory').locator('option[value="Animals"]').textContent(),'Тварини');
 await id('objectSearch').fill('Собака');
 assert.equal(await p.locator('.objectGallery [data-object="dog"]').count(),1);
 await id('objectSearch').fill('');
 await practice('de');
 await waitLabel('Poslechnout ukrajinsky: Собака');
 await id('interfaceLanguage').selectOption('uk');
 assert.equal(await p.getByRole('combobox',{name:'Яку мову я хочу практикувати?'}).count(),1);
 await waitLabel('Послухати українською: Собака');
 assert.equal(await galleryLanguage.inputValue(),'uk','interface change does not reset audio language');
 await id('interfaceLanguage').selectOption('cs');
 await galleryLanguage.selectOption('auto');
 await waitLabel('Poslechnout německy: Hund');
 assert.equal(await p.locator('.objectGallery [data-object="dog"]').getAttribute('aria-label'),'Pes');
 assert.equal(await p.evaluate(()=>document.documentElement.lang),'cs');
 await id('objectCategory').selectOption('Animals');
 await id('object').selectOption('dog');
 await practice('en');
 await waitLabel('Poslechnout anglicky: Dog');
 await id('galleryPronunciation').tap();
 await p.waitForFunction(()=>window.lastClip?.src.endsWith('/gallery/en/dog.mp3')&&window.lastClip?.currentTime>.08);
 await practice('cs');
 await waitLabel('Poslechnout česky: Pes');
 assert.equal(await p.evaluate(()=>window.ThinkFreelyPracticeLanguage()),'en','Words & sentences retain the English bank');
 await practice('auto');
 await waitLabel('Poslechnout anglicky: Dog');
 await id('interfaceLanguage').selectOption('uk');
 await waitLabel('Послухати англійською: Dog');
 await practice('fr');
 await id('interfaceLanguage').selectOption('fr');
 await waitLabel('Écouter en français : Chien'.replace(' :',':'));
 await id('addObject').tap();
 assert.equal(await p.evaluate(()=>state.objects.at(-1).kind),'dog');
 assert.deepEqual(errors,[]);
 console.log('PASS full localized catalogue coverage and real mobile-width playback in every category, English unchanged');
}finally{await browser.close();}
