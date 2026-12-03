import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-locales.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
try {
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,permissions:['microphone']});
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  return u.origin===new URL(base).origin ? route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(7500);
 await page.goto(base+'?lang=de');
 const get=id=>page.locator('#'+id);
 assert.equal(await get('interfaceLanguage').inputValue(),'de');
 assert.equal(await get('createToggle').innerText(),'Hintergründe und Objekte');
 assert.equal(await get('lassoTool').innerText(),'Lasso und Verschieben');
 assert.equal(await page.locator('.shared-room h2').innerText(),'Einem Raum per Einladung beitreten');
 const [host]=await Promise.all([context.waitForEvent('page'),get('otherRoomEntry').tap()]);
 await host.locator('#roomHostKey').waitFor();
 assert.match(host.url(),/rooms=host&lang=de/);
 await host.close();
 await get('createToggle').tap();
 await get('objectSearch').fill('Hase');
 assert.equal(await page.locator('[data-object="rabbit"]').count(),1);
 const gallerySummary=page.locator('details:has(> .objectGallery) > summary');
 if(!(await page.locator('[data-object="rabbit"]').isVisible())) await gallerySummary.tap();
 await page.locator('[data-object="rabbit"]').tap();
 assert.match(await page.locator('#objectStatus').textContent(),/Ausgewählt: Kaninchen/);
 await get('sceneWordsInput').fill('Ein Hase unter einem Baum im Wald');
 await page.getByRole('button',{name:'Szene bauen',exact:true}).tap();
 assert.equal(await page.evaluate(()=>state.scene),'forest');
 assert.deepEqual(await page.evaluate(()=>state.objects.map(o=>o.kind)),['rabbit','tree']);
 await get('tellToggle').tap();
 assert.equal(await get('storyHeading').innerText(),'Erzähl deine Geschichte');
 await get('storyPictureSize').tap();
 assert.equal(await get('storyPictureSize').innerText(),'Bild verkleinern');
 await get('storyPictureSize').tap();
 await get('story').fill('Ein Hase ruht unter einem Baum.');
 await page.locator('#picturePrompts summary').tap();
 const list=page.locator('#picturePrompts ul');
 assert.equal(await list.getAttribute('lang'),'de');
 assert.match(await list.innerText(),/Was siehst du/);
 for(const level of ['a1','a2','b1','b2','c1']){
  await get('picturePromptLevel').selectOption(level);
  for(const purpose of ['describe','story','respond']){
   await get('picturePromptPurpose').selectOption(purpose);
   assert.equal(await list.locator('li').count(),3);
  }
 }
 await get('record').tap();
 await page.waitForFunction(()=>document.querySelector('#recordStatus').textContent==='Aufnahme läuft …');
 await get('interfaceLanguage').selectOption('uk');
 await page.waitForFunction(()=>document.querySelector('#recordStatus').textContent==='Триває запис…');
 assert.equal(await get('story').inputValue(),'Ein Hase ruht unter einem Baum.');
 assert.equal(await list.getAttribute('lang'),'en','Picture prompts support English study in the Ukrainian interface');
 await get('stopRecord').tap();
 await get('voice').waitFor();
 await get('createToggle').tap();
 assert.match(await gallerySummary.textContent(),/Галерея об’єктів/);
 await get('objectSearch').fill('кролик');
 assert.equal(await page.locator('[data-object="rabbit"]').getAttribute('aria-label'),'Кролик');
 await get('sceneWordsInput').fill('Лисиця біля дерева в лісі');
 await page.getByRole('button',{name:'Створи сцену',exact:true}).tap();
 assert.deepEqual(await page.evaluate(()=>state.objects.map(o=>o.kind)),['rabbit','tree','fox','tree']);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 assert.deepEqual(errors,[]);
 console.log('PASS German and Ukrainian on mobile: controls, object labels/search, scene creation, German prompts, host language, and recording through a language change');
} finally { await browser.close(); }
