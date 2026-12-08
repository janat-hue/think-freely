import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-sk-it-gallery.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const errors=[];
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  return u.origin===new URL(base).origin&&route.request().method()==='GET'?route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));
 await p.goto(base+'?lang=cs');
 const id=name=>p.locator('#'+name);
 await id('createToggle').tap();
 for(const [language,term,child,heading] of [['sk','dieťa','Dieťa','Galéria predmetov'],['it','bambino','Bambino o bambina','Galleria degli oggetti']]){
  await id('interfaceLanguage').selectOption(language);
  const gallery=p.locator('.objectGallery');
  assert.match(await p.locator('.objectGalleryDetails summary').textContent(),new RegExp(heading));
  const tile=gallery.locator('[data-object=child]');
  assert.equal(await tile.getAttribute('aria-label'),child);
  await id('objectSearch').fill(term);
  assert.equal(await tile.count(),1);
  await p.locator('.objectGalleryDetails').evaluate(el=>el.open=true);
  await tile.tap();
  assert.match(await p.locator('#objectStatus').innerText(),new RegExp(child));
  await id('addObject').tap();
  assert.match(await id('placedObject').locator('option').last().textContent(),new RegExp('^'+child));
  await id('objectSearch').fill('');
 }
 assert.deepEqual(await p.evaluate(()=>state.objects.map(x=>x.kind)),['child','child']);
 for(const [lang,prompt,action] of [
  ['sk','Králik pod stromom v lese','Zostaviť scénu'],
  ['it','Un coniglio sotto un albero nel bosco','Costruisci una scena']
 ]){
  await id('interfaceLanguage').selectOption(lang);
  await id('sceneWordsInput').fill(prompt);
  await p.getByRole('button',{name:action,exact:true}).tap();
  assert.equal(await id('sceneWordsInput').inputValue(),prompt);
  assert.deepEqual(await p.evaluate(()=>[state.scene,state.objects.slice(2).map(o=>o.kind)]),['forest',['rabbit','tree']]);
  await id('undo').tap();
 }

 assert.deepEqual(errors,[]);
 console.log('PASS Slovak and Italian gallery/filter/search/placement in phone layout, stable artwork IDs');
}finally{await browser.close();}
