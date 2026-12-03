import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-practice.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  return u.origin===new URL(base).origin ? route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(7500);
 await page.goto(base+'?lang=de');
 const id=name=>page.locator('#'+name);
 await id('tellToggle').tap();
 await page.locator('#supportDetails summary').tap();
 await id('supportLevel').selectOption('a1');
 const panel=id('support'),examples=panel.locator('.supportExample');
 for(const [lang,prompt,example,levelLabel] of [
  ['de','Ich sehe …','Neben dem Haus steht ein Baum.','Niveau zum Deutschüben'],
  ['fr','Je vois …','Il y a un arbre à côté de la maison.','Niveau pour pratiquer le français']
 ]){
  await id('interfaceLanguage').selectOption(lang);
  await id('supportLevel').selectOption('a1');
  await id('languageFocus').selectOption('All');
  assert.equal(await panel.locator('[lang='+lang+']').count(),4);
  assert.equal(await panel.locator('[lang=en]').count(),0);
  assert.equal(await panel.getByRole('button',{name:prompt,exact:true}).count(),1);
  assert.equal(await examples.first().textContent(),example);
  assert.equal(await page.locator('label[for=language]').textContent(),levelLabel);
  for(const level of ['a1','a2','b1','b2','c1']){
   await id('supportLevel').selectOption(level);
   for(const [focus,selector,count] of [['Describe','button',4],['Actions & feelings','button',4],['Sentence starters & questions','button',4],['Examples','.supportExample',4]]){
    await id('languageFocus').selectOption(focus);
    assert.ok(await panel.locator('[lang='+lang+'] '+selector).count()>=count,lang+' '+level+' '+focus);
    assert.equal(await panel.locator('.wordGroup').count(),1);
   }
  }
  await id('supportLevel').selectOption('a1');
  await id('languageFocus').selectOption('Sentence starters & questions');
  await id('story').fill('My own writing');
  await panel.getByRole('button',{name:prompt,exact:true}).tap();
  assert.match(await id('story').inputValue(),/My own writing /);
  assert.ok((await id('story').inputValue()).includes(prompt));
 }
 const writing=await id('story').inputValue();
 await id('interfaceLanguage').selectOption('uk');
 assert.equal(await id('story').inputValue(),writing);
 assert.equal(await id('supportLevel').inputValue(),'a1');
 assert.equal(await id('languageFocus').inputValue(),'Sentence starters & questions');
 assert.equal(await panel.locator('[lang=en]').count(),1);
 assert.ok(await panel.getByRole('button',{name:'I see',exact:true}).isVisible());
 assert.equal(await page.locator('#picturePrompts ul').getAttribute('lang'),'en');
 assert.equal(await id('interfaceLanguage').inputValue(),'uk');
 assert.deepEqual(errors,[]);
 console.log('PASS DE and FR across five levels and all four support groups; Ukrainian interface teaches English; authors’ work and current settings are preserved');
} finally { await browser.close(); }
