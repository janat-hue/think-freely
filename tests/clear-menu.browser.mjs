import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-clear-menu.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const ctx=await browser.newContext({viewport:{width:393,height:852},hasTouch:true,isMobile:true});
 await ctx.route('**/*',r=>{
  const u=new URL(r.request().url());
  return u.origin===new URL(base).origin&&r.request().method()==='GET'?r.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):r.abort();
 });
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(base+'?lang=cs');
 const headings=p.locator('header ~ details > summary:visible');
 assert.deepEqual((await headings.allTextContents()).slice(0,4),[
  'Jak používat Think Freely','Krok za krokem','Hotové obrázky a nápady','Hotové obrázky a úkoly: voda a Země'
 ]);
 assert.ok(await p.locator('#step-guides-cs > summary').isHidden());
 assert.ok(await p.locator('#video-guides-en > summary').isHidden());
 await p.locator('#stepGuidesTitle').tap();
 for(const lang of ['step-guides-cs','video-guides-en'])assert.ok(await p.locator('#'+lang+' > summary').isVisible());
 await p.locator('#stepGuidesTitle').tap();
 await p.locator('#firstLessonToggle').tap();
 assert.ok(await p.locator('#starterPicture').isVisible(),'picture picker appears without a second tap');
 assert.equal(await p.locator('.dogStartPreview').count(),1);
 await p.locator('#boardHelp > summary').tap();
 assert.match(await p.locator('.boardExplore').textContent(),/vyzkoušej další nástroj/);
 assert.ok(await p.locator('#family-ideas > summary').isVisible());
 for(const hash of ['project-video-guide','project-guide-en','mp3-guide-cs','mp3-guide-en']){
  await p.goto(base+'?lang=cs#'+hash);
  assert.ok(await p.locator('#'+hash+' > summary').isVisible(),hash);
  assert.equal(await p.locator('#step-guides').evaluate(e=>e.open),true,hash);
 }
 await p.goto(base+'?lang=uk');
 assert.equal(await p.locator('#stepGuidesTitle').textContent(),'Крок за кроком');
 assert.equal(await p.locator('#firstLessonToggle').textContent(),'Готові зображення та ідеї');
 assert.deepEqual(errors,[]);
 console.log('PASS simpler main list, one comic preview, direct gallery access, old guide links, mobile language switch');
} finally { await browser.close(); }
