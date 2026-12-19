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
 await p.goto(base+'rodinny-rozpocet.html?lang=uk');
 const currency=p.locator('#budgetCurrency'),result=p.locator('#result'),repair=p.locator('[data-cost="2500"]');
 assert.equal(await currency.inputValue(),'CZK');
 assert.match(await result.textContent(),/4\s000 Kč/);
 await currency.selectOption('EUR');
 assert.equal(await p.locator('html').getAttribute('lang'),'uk');
 assert.match(await p.locator('#lunch').textContent(),/4 €/);
 assert.match(await result.textContent(),/160 €/);
 assert.match(await repair.innerText(),/100 €/);
 await repair.tap();
 assert.match(await result.textContent(),/60 €/);
 await currency.selectOption('UAH');
 assert.match(await result.textContent(),/3\s000 ₴/);
 await p.locator('[data-cost="1500"]').tap();
 assert.match(await result.textContent(),/0 ₴/);
 assert.equal(new URL(p.url()).searchParams.get('currency'),'UAH');
 assert.match(await p.locator('nav a[hreflang="sk"]').getAttribute('href'),/currency=UAH/);
 for(const [lang,pair] of [['cs','CZK'],['sk','EUR'],['en','UAH'],['de','EUR'],['uk','UAH']]){
  await p.goto(base+'rodinny-rozpocet.html?lang='+lang+'&currency='+pair);
  assert.equal(await p.locator('html').getAttribute('lang'),lang);
  assert.equal(await currency.inputValue(),pair);
  const sum=await p.locator('.cards .card b').evaluateAll(nodes=>nodes.reduce((total,x)=>total+Number(x.textContent.replace(/[^0-9]/g,'')),0));
  const totals=await p.locator('.totals b').evaluateAll(nodes=>nodes.map(x=>Number(x.textContent.replace(/[^0-9]/g,''))));
  assert.equal(totals[1],sum);
  assert.equal(totals[0]-totals[1],totals[2]);
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 }
 const back=new URL(await p.locator('#back').getAttribute('href'),base);
 await p.goto(back.href);
 assert.equal(await p.locator('#starterPicture').inputValue(),'household-budget');
 assert.match(await p.locator('#winterExampleImage').getAttribute('src'),/household-budget-board-uah/);
 assert.match(await p.locator('#winterExampleImage').getAttribute('alt'),/220 ₴/);
 assert.match(await p.locator('#openFinanceLesson').getAttribute('href'),/currency=UAH/);
 const board=new URL(await p.locator('#openWinterBoard').getAttribute('href'),base);
 await p.goto(board.href);
 await p.waitForFunction(()=>state.reference?.startsWith('data:image/png'));
 assert.ok(await p.evaluate(()=>performance.getEntriesByType('resource').some(r=>r.name.endsWith('household-budget-board-uah.svg'))));
 assert.deepEqual(errors,[]);
 console.log('All three model currencies, separate language, consistent totals, and correct currency-specific board and preview.');
}finally{await browser.close();}
