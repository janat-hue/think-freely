import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium,devices}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-slovak-lessons.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const ctx=await browser.newContext(devices['iPhone 13']);
 await ctx.route('**/*',r=>{
  const u=new URL(r.request().url());
  return u.origin===new URL(base).origin&&r.request().method()==='GET'?r.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):r.abort();
 });
 const p=await ctx.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 for(const [sample,title,asset] of [
  ['water-cycle','Kolobeh vody: kam zmizla mláka?','water-cycle-board.svg'],
  ['greenhouse-effect','Skleníkový efekt: od paradajok k Zemi','greenhouse-effect-board-sk.svg']
 ]){
  await p.goto(base+'?lang=sk&sample='+sample+'#winter-example');
  assert.equal(await p.locator('#starterPictureTitle').textContent(),title);
  const img=p.locator('#winterExampleImage');
  assert.ok((await img.getAttribute('src')).endsWith(asset));
  await img.evaluate(el=>el.decode());
  if(sample==='greenhouse-effect'){
   assert.match(await p.evaluate(async url=>await (await fetch(url)).text(),await img.getAttribute('src')),/Zatvorený skleník.*Zem a atmosféra/);
   await img.screenshot({path:'/tmp/tf-greenhouse-sk.png'});
  }
  await p.goto(base+'?lang=sk&example='+sample+'#science-starters');
  await p.waitForFunction(()=>state.reference?.startsWith('data:image/png'));
  assert.equal(await p.locator('#starterPictureTitle').textContent(),title);
  const task=p.locator('#science-starters');
  assert.match(await task.textContent(),sample==='water-cycle'?/Nájdi šípku.*Vyparovanie/s:/Predpovedz.*Ozónová vrstva/s);
  assert.equal(await task.getAttribute('lang'),'sk');
 }
 await p.goto(base+'?lang=sk&sample=household-budget#winter-example');
 const link=p.locator('#openFinanceLesson');
 const target=new URL(await link.getAttribute('href'),base);
 assert.equal(target.searchParams.get('lang'),'sk');
 await p.goto(target.href);
 assert.equal(await p.locator('h1 .tr:visible').textContent(),'Kam miznú peniaze?');
 assert.equal(await p.locator('.tr:not([lang=sk]):visible').count(),0);
 await p.locator('[data-cost="2500"]').tap();
 assert.match(await p.locator('#result').textContent(),/Zostáva 1\s500 Kč/);
 await p.locator('[data-cost="7000"]').tap();
 assert.match(await p.locator('#result').textContent(),/Chýba 5\s500 Kč/);
 assert.equal(await p.locator('#print .tr:visible').textContent(),'Vytlačiť / uložiť ako PDF');
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await p.goto(base+'rodinny-rozpocet.html?lang=cs');
 assert.equal(await p.locator('h1 .tr:visible').textContent(),'Kam mizí peníze?');
 assert.deepEqual(errors,[]);
 console.log('Slovak water-cycle and greenhouse previews, full activities, diagram, and household-budget choices; Czech retained.');
}finally{await browser.close();}
