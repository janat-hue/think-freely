import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-science.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:393,height:852},hasTouch:true,isMobile:true});
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  if(u.origin!==new URL(base).origin||route.request().method()!=='GET')return route.abort();
  return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))});
 });
 const errors=[];
 context.on('page',p=>p.on('pageerror',e=>errors.push(e.message)));
 const gallery=await context.newPage();
 await gallery.goto(base+'?lang=cs#science-starters');
 const panel=gallery.locator('#science-starters');
 assert.equal(await panel.locator(':scope > summary').innerText(),'Hotové obrázky a úkoly: voda a Země');
 const cards=panel.locator('.science-starter-card');
 assert.equal(await cards.count(),2);
 for(const img of await cards.locator('img').all()) await img.evaluate(el=>el.decode());
 assert.equal(await gallery.evaluate(()=>document.documentElement.scrollWidth),393);
 assert.equal(await cards.locator('details[open]').count(),0);
 await cards.nth(1).getByText('Jak Země „dýchá“ a co ji chrání?',{exact:true}).tap();
 assert.match(await cards.nth(1).locator('details[open]').innerText(),/Ozonová vrstva.*slunečník/s);
 for(const [language,label] of [['uk','Кругообіг'],['en','The water cycle'],['cs','Koloběh']]){
  await gallery.locator('#interfaceLanguage').selectOption(language);
  assert.ok((await cards.first().locator('h3').innerText()).startsWith(label));
  assert.equal(new URL(await cards.first().locator('a').getAttribute('href')).searchParams.get('lang'),language);
 }
 for(const [i,id,asset] of [[0,'water-cycle','water-cycle-board.svg'],[1,'greenhouse-effect','greenhouse-effect-board-cs.svg']]){
  const [board]=await Promise.all([gallery.waitForEvent('popup'),cards.nth(i).locator('a').tap()]);
  assert.equal(new URL(board.url()).searchParams.get('example'),id);
  await board.waitForFunction(()=>typeof state!=='undefined'&&state.reference?.startsWith('data:image/png'));
  assert.equal(await board.evaluate(()=>mode),'pen');
  assert.equal(await board.locator('#science-starter-body a').getAttribute('href'),'#art');
  assert.ok(await board.evaluate(asset=>performance.getEntriesByType('resource').some(r=>r.name.endsWith(asset)),asset));
  assert.equal(await board.evaluate(id=>window.ThinkFreelyStarterReference(id),id),false,'do not overwrite existing board');
  assert.ok(await board.evaluate(async()=>!!await picture()));
  await board.close();
 }
 assert.deepEqual(errors,[]);
 console.log('PASS science starters: mobile menu, CS/EN/UK, local illustrations, board load, export, no overwrite');
}finally{await browser.close();}
