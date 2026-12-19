import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium,devices}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-snail-search.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext(devices['iPhone 13']);
 const requests=[];
 await context.route('**/*',r=>{
  const u=new URL(r.request().url());requests.push(r.request().url());
  return u.origin===new URL(base).origin&&r.request().method()==='GET'?r.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):r.abort();
 });
 const p=await context.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 const id=name=>p.locator('#'+name);
 await p.goto(base+'?lang=cs&example=talking-dog');
 await p.waitForFunction(()=>state.boardItems?.length>=2);
 const before=await p.evaluate(()=>JSON.stringify(state));
 const storage=await p.evaluate(()=>[JSON.stringify(sessionStorage),JSON.stringify(localStorage)]);
 await id('snailGuideToggle').tap();
 assert.equal(await p.locator('.snail-guide__choices button').count(),10);
 const query=async value=>{await id('snailGuideQuery').fill(value);await id('snailGuideQuery').press('Enter')};
 await query('Jak otocim obrazek?');
 assert.match(await id('snailGuideReply').textContent(),/15°.*zrcadlí/);
 await p.getByRole('button',{name:'Ukázat krok s otáčením'}).tap();
 assert.equal(await id('tools-video-guide').locator('[data-guide-step]:visible h3').textContent(),'Uprav a rozhýbej objekt');
 await id('snailGuideToggle').tap();
 await query('Mam rozpracovany projekt a chci ho otevrit na jinem telefonu.');
 assert.match(await id('snailGuideReply').textContent(),/Přenes stažený projekt/);
 await p.getByRole('button',{name:'Jiná otázka'}).tap();
 await query('Jak stahnu mp3');
 assert.match(await id('snailGuideReply').textContent(),/Uložit nahrávku/);
 await p.getByRole('button',{name:'Jiná otázka'}).tap();
 await query('neexistujici-neodesilat-123');
 assert.match(await id('snailGuidePanel').getByRole('status').first().textContent(),/Zkus jiné slovo/);
 assert.equal(await p.locator('.snail-guide__choices button:visible').count(),10);
 assert.deepEqual(await p.evaluate(()=>[JSON.stringify(sessionStorage),JSON.stringify(localStorage)]),storage);
 assert.ok(!requests.some(r=>r.includes('neexistujici-neodesilat')));
 assert.ok(!p.url().includes('neexistujici-neodesilat'));
 await query('chci prazdnou tabuli');
 await p.getByRole('button',{name:'Ukázat tlačítko Nová plocha'}).tap();
 assert.ok(await id('newCanvas').isVisible());
 assert.equal(await p.evaluate(()=>JSON.stringify(state)),before);
 for(const [lang,prompt,answer] of [['en','How can I flip an object?',/mirrors the object/],['uk','Як віддзеркалити малюнок?',/віддзеркалює об’єкт/]]){
  await id('interfaceLanguage').selectOption(lang);
  await id('snailGuideToggle').tap();
  await query(prompt);
  assert.match(await id('snailGuideReply').textContent(),answer);
  await id('snailGuideToggle').tap();
 }
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 assert.deepEqual(errors,[]);
 console.log('Search in CS/EN/UK; accentless phrases and real tool destinations; no stored or sent query; mobile layout and no board edits.');
}finally{await browser.close();}
