import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-sk-it.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const offsite=[];
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  if(u.origin!==new URL(base).origin||route.request().method()!=='GET'){offsite.push(u.href);return route.abort();}
  return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))});
 });
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(7500);
 await page.goto(base+'?lang=cs');
 const id=name=>page.locator('#'+name);
 await id('tellToggle').tap();
 await page.locator('#supportDetails summary').tap();
 await id('supportLevel').selectOption('a1');
 const panel=id('support'),examplePanel=id('picturePrompts');
 for(const locale of ['sk','it']){
  await id('practiceLanguage').selectOption(locale);
  assert.equal(await id('promptPracticeLanguage').inputValue(),locale);
  assert.equal(await id('interfaceLanguage').inputValue(),'cs');
  assert.equal(await page.locator('html').getAttribute('lang'),'cs');
  const source=await page.evaluate(l=>window.ThinkFreelyExtraPracticeBanks[l],locale);
  const prompts=await page.evaluate(l=>window.ThinkFreelyExtraPicturePrompts[l],locale);
  for(const level of ['a1','a2','b1','b2','c1']){
   await id('supportLevel').selectOption(level);
   assert.equal(await panel.locator('[lang='+locale+'].words').count(),3);
   assert.equal(await panel.locator('.supportExample').count(),source[level].examples.length);
   assert.equal(await panel.locator('.supportExample').first().textContent(),source[level].examples[0]);
   assert.equal(await panel.locator('.words button').first().textContent(),source[level].describe.split('|')[0]);
   await examplePanel.evaluate(el=>el.open=true);
   await id('picturePromptLevel').selectOption(level);
   for(const purpose of ['describe','story','respond']){
    await id('picturePromptPurpose').selectOption(purpose);
    assert.deepEqual(await examplePanel.locator('li').allTextContents(),prompts[level][purpose]);
    assert.equal(await examplePanel.locator('ul').getAttribute('lang'),locale);
   }
  }
  await id('supportLevel').selectOption('a1');
  await id('story').fill('Můj text');
  const word=source.a1.describe.split('|')[0];
  await panel.getByRole('button',{name:word,exact:true}).tap();
  assert.equal(await id('story').inputValue(),'Můj text '+word+' ');
 }
 await id('promptPracticeLanguage').selectOption('auto');
 assert.equal(await id('practiceLanguage').inputValue(),'auto');
 assert.equal(await examplePanel.locator('ul').getAttribute('lang'),'cs');
 assert.equal(await panel.locator('.words').first().getAttribute('lang'),'en');
 assert.match(await id('story').inputValue(),/^Můj text/);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 await page.goto(base+'?lang=cs&practice=it');
 assert.equal(await id('practiceLanguage').inputValue(),'it');
 assert.equal(await id('promptPracticeLanguage').inputValue(),'it');
 assert.equal(await id('interfaceLanguage').inputValue(),'cs');
 assert.deepEqual(errors,[]);assert.deepEqual(offsite,[]);
 console.log('PASS Slovak and Italian practice across all five levels, picture prompts, touch, insertion, and Czech interface');
} finally { await browser.close(); }
