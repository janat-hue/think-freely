import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-sk-it-content.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:375,height:812},hasTouch:true,isMobile:true});
 const errors=[];
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  return u.origin===new URL(base).origin&&route.request().method()==='GET'?route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));
 for(const [lang,panel,prompt,license,privacy,guide] of [
  ['sk','Píš alebo hovor','Nie je to len trojuholník. Môže to byť…','Licencia na výučbové materiály','Údaje a súkromie','Keď pes prehovorí'],
  ['it','Scrivi o parla','Non è solo un triangolo. Potrebbe essere…','Licenza dei materiali didattici','Dati e privacy','Quando il cane parla']
 ]){
  await p.goto(base+'?lang='+lang+'&sample=triangle#winter-example');
  assert.match(await p.locator('#tellToggle').innerText(),new RegExp(panel));
  assert.equal(await p.locator('#starterPictureTitle').innerText(),prompt);
  assert.equal(await p.locator('#boardHelp .dogStartPreview strong').textContent(),guide);
  assert.equal(await p.locator('#materialsLicenseTitle').innerText(),license);
  await p.evaluate(()=>{window.localContent=window.ThinkFreelyStarterLocales;});
  const localized=await p.evaluate(l=>localContent[l],lang);
  assert.equal(localized.copy.length,16);
  for(const name of ['ocean','market','clinic','see-think-wonder','talking-dog','object-remix','winter','spring','summer','autumn','classroom','bedroom']){
   await p.locator('#starterPicture').selectOption(name);
   assert.ok(await p.locator('#starterPictureTitle').innerText(),lang+' '+name);
   assert.notEqual(await p.locator('#winterExampleImage').getAttribute('alt'),'');
  }
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  const [detail]=await Promise.all([p.waitForEvent('popup'),p.locator('#dataPrivacyLink').tap()]);
  await detail.waitForLoadState('domcontentloaded');
  assert.equal(await detail.locator('html').getAttribute('lang'),lang);
  assert.equal(await detail.locator('h1').innerText(),privacy);
  assert.equal(await detail.locator('article h2').count(),7);
  assert.equal(await detail.locator('a[aria-current=page]').getAttribute('lang'),lang);
  assert.equal(await detail.locator('a.back').getAttribute('href'),'./?lang='+lang);
  await detail.close();
 }
 assert.deepEqual(errors,[]);
 console.log('PASS both localized help sections, all 13 starters, single-language footer, privacy links and narrow layout');
} finally { await browser.close(); }
