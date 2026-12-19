import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-writing.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  return u.origin===new URL(base).origin ? route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'?lang=cs#pupil-ideas');
 const tip=page.locator('#pupilIdeaList li').last();
 const examples={
  cs:['Tvořivé psaní','do bubliny Mluví'],
  en:['Creative writing','speech bubble'],
  uk:['Творче письмо','бульбашці мовлення'],
  fr:['Écriture créative','bulle de dialogue'],
  de:['Kreatives Schreiben','in eine Sprechblase'],
  es:['Escritura creativa','en un bocadillo']
 };
 for(const [lang,[heading,quote]] of Object.entries(examples)){
  await page.locator('#interfaceLanguage').selectOption(lang);
  assert.ok(await tip.isVisible());
  assert.ok((await tip.innerText()).includes(heading));
  assert.ok((await tip.innerText()).includes(quote));
  const pic=tip.locator('img');
  await pic.scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>document.querySelector('.creativeWritingPicture')?.naturalWidth>0);
  await pic.evaluate(el=>el.decode());
  assert.equal(await pic.evaluate(el=>el.naturalWidth),960);
  assert.equal(await pic.evaluate(el=>el.naturalHeight),720);
  assert.ok((await pic.getAttribute('alt')).length>30);
  assert.equal(await tip.locator('audio,video,a').count(),0);
  assert.equal(await page.locator('#pupilIdeaList a').count(),2);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth),false,lang);
 }
 await page.goto(base+'?lang=cs#teacher-ideas');
 const teacher=page.locator('#teacherComicTitle');
 assert.equal(await teacher.innerText(),'Komiks: co bude dál?');
 assert.equal(await teacher.isVisible(),true);
 const teacherTitles={cs:'Komiks:',en:'Comic strip:',uk:'Комікс:',fr:'Bande dessinée',de:'Comic:',es:'Cómic:'};
 for(const [lang,title] of Object.entries(teacherTitles)){
  await page.locator('#interfaceLanguage').selectOption(lang);
  assert.ok((await teacher.innerText()).startsWith(title));
  assert.ok((await page.locator('#teacherComicTip').innerText()).length>110);
 }
 await page.locator('#openComicExample').tap();
 assert.equal(new URL(page.url()).hash,'#creative-writing-example');
 assert.ok(await page.locator('#creative-writing-example').isVisible());
 assert.deepEqual(errors,[]);
 console.log('PASS Creative writing tip in six languages, direct help link, unchanged source links and mobile width');
}finally{await browser.close();}
