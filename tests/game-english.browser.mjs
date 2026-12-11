import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readFile} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-game.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:1366,height:900},acceptDownloads:true});
 const errors=[];
 await context.route('**/*',async route=>{
  const u=new URL(route.request().url());
  if(u.origin!==new URL(base).origin||route.request().method()!=='GET')return route.abort();
  const path=root+(u.pathname==='/'?'index.html':u.pathname.slice(1));
  try{await route.fulfill({path});}
  catch{await route.abort();}
 });
 const p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));
 const id=name=>p.locator('#'+name);
 await p.goto(base+'?lang=cs&sample=game-english#winter-example');
 assert.match(await id('starterPictureTitle').innerText(),/Mise v garáži/);
 assert.equal(await id('starterPicture').inputValue(),'game-english');
 await id('winterExampleImage').evaluate(el=>el.decode());
 assert.match(await p.getByText('Before you leave the garage', {exact:false}).first().innerText(),/If it’s closed/);
 const bank=p.getByText('Banka slov a spojení',{exact:true}).first();
 assert.equal(await p.getByText('vezmi klíče',{exact:true}).first().isVisible(),false);
 await bank.click();assert.equal(await p.getByText('vezmi klíče',{exact:true}).first().isVisible(),true);
 assert.equal(await p.getByText('Zkontroluj hlavní bránu.',{exact:true}).first().isVisible(),false);
 await p.getByText('Zkontroluj postup až po vlastním pokusu',{exact:true}).first().click();
 assert.equal(await p.getByText('Zkontroluj hlavní bránu.',{exact:true}).first().isVisible(),true);
 const lexicon=p.getByText('Herní slovníček: 36 slov a spojení',{exact:true}).first();
 await lexicon.click();
 assert.equal(await lexicon.locator('..').locator('dt').count(),36);
 assert.ok(await p.getByText('Hold the button until the gate opens.',{exact:true}).first().isVisible());
 const url=await id('openWinterBoard').getAttribute('href');
 await p.goto(url);
 await p.waitForFunction(()=>state.boardItems?.length===2);
 assert.deepEqual(await p.evaluate(()=>state.boardItems.map(item=>item.label)),['Keys','Car']);
 assert.equal(await p.evaluate(async()=>Boolean(await picture())),true);
 assert.equal(await p.evaluate(()=>window.ThinkFreelyStarterReference('game-english')),false);
 await id('projectToggle').click();
 const [download]=await Promise.all([p.waitForEvent('download'),id('saveProjectQuick').click()]);
 if(process.env.EXPORT_PROJECT)await download.saveAs(process.env.EXPORT_PROJECT);
 const saved=await readFile(await download.path());
 await p.goto(base+'?lang=cs');
 await id('projectToggle').click();
 const [chooser]=await Promise.all([p.waitForEvent('filechooser'),id('openProjectQuick').click()]);
 await chooser.setFiles({name:'garaz.json',mimeType:'application/json',buffer:saved});
 await p.waitForFunction(()=>mode==='boardMove'&&state.boardItems?.length===2);
 if(await id('projectQuickPanel').isVisible())await id('projectToggle').click();
 await id('canvas').scrollIntoViewIfNeeded();
 const b=await id('canvas').boundingBox();
 for(const [i,x,y] of [[0,141,275],[1,287,206]]){
  const px=b.x+x*b.width/960,py=b.y+y*b.height/720;
  await p.mouse.move(px,py);await p.mouse.down();await p.mouse.move(px+36,py+20,{steps:5});await p.mouse.up();
  assert.ok(await p.evaluate(([i,x])=>state.boardItems[i].x>x+15,[i,x]));
 }
 await p.setViewportSize({width:390,height:844});
 await p.goto(base+'?lang=en&sample=game-english#winter-example');
 assert.equal(await id('starterPictureTitle').innerText(),'Gaming English: Garage mission');
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 if(process.env.EXPORT_MAP)await id('winterExampleImage').screenshot({path:process.env.EXPORT_MAP});
 assert.deepEqual(errors,[]);
 console.log('PASS scene, interactive vocabulary, hidden answer, PNG rendering, save and reopen, draggable car and keys, mobile layout');
}finally{await browser.close();}
