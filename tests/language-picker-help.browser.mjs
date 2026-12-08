import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-language-picker-help.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:375,height:812},hasTouch:true,isMobile:true});
 const errors=[];
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  return u.origin===new URL(base).origin&&route.request().method()==='GET'?route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));
 await p.goto(base+'?lang=cs#language-support');
 const id=name=>p.locator('#'+name),help=id('language-support'),rows=help.locator('ol li');
 assert.equal(await help.evaluate(el=>el.open),true);
 assert.equal(await rows.count(),2);
 const copies=new Set();
 for(const lang of ['en','cs','sk','it','de','fr','es','uk']){
  await id('interfaceLanguage').selectOption(lang);
  const local=(await rows.allTextContents()).join(' ');
  copies.add(local);
  const picker=(await p.locator('label[for=practiceLanguage]').textContent()).trim();
  assert.ok(local.includes(picker),lang+' uses the exact practice-picker label');
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 }
 assert.equal(copies.size,8);
 await id('interfaceLanguage').selectOption('cs');
 assert.match(await rows.nth(1).innerText(),/Slova a věty → Procvičovaný jazyk/);
 await help.locator('summary').tap();
 assert.equal(await help.evaluate(el=>el.open),false);
 await id('supportDetails').evaluate(el=>el.open=true);
 await id('tellToggle').tap();
 await id('practiceLanguage').selectOption('it');
 await id('supportLevel').selectOption('a1');
 assert.equal(await p.locator('html').getAttribute('lang'),'cs');
 assert.equal(await p.locator('#support .words[lang=it]').count(),3);
 assert.deepEqual(errors,[]);
 console.log('PASS direct help, ordered steps in all eight languages and independent choice on a phone-width viewport');
} finally { await browser.close(); }
