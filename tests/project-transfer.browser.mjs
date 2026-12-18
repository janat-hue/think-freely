import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readFile} from 'node:fs/promises';
const {chromium,devices}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-transfer.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
async function open(query,opts){
 const ctx=await browser.newContext(opts);
 await ctx.route('**/*',r=>{
  const u=new URL(r.request().url());
  return u.origin===new URL(base).origin&&r.request().method()==='GET'?r.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):r.abort();
 });
 const p=await ctx.newPage();
 await p.goto(base+query);
 return {ctx,p};
}
try{
 const {ctx:desktop,p}=await open('?lang=cs&example=talking-dog',{...devices['Desktop Chrome'],acceptDownloads:true});
 await p.waitForFunction(()=>state.boardItems?.length>=2);
 await p.locator('#projectToggle').click();
 const [download]=await Promise.all([p.waitForEvent('download'),p.locator('#saveProjectQuick').click()]);
 const bytes=await readFile(await download.path());
 const expected=JSON.parse(bytes);
 await desktop.close();
 const {p:m}=await open('?lang=cs',devices['Pixel 7']);
 assert.equal(await m.evaluate(()=>state.boardItems?.length||0),0);
 await m.locator('#snailGuideToggle').tap();
 await m.getByRole('button',{name:'Kde najdu stažené soubory?'}).tap();
 for(const os of ['Windows','Mac','Android','iPhone nebo iPad'])assert.match(await m.locator('#snailGuideReply').textContent(),new RegExp(os));
 await m.getByRole('button',{name:'Jiná otázka'}).tap();
 await m.getByRole('button',{name:'Jak pokračuju v projektu na stejném nebo jiném zařízení?'}).tap();
 await m.getByRole('button',{name:'Návod krok za krokem',exact:true}).tap();
 assert.ok(await m.locator('#project-video-guide').evaluate(e=>e.open));
 await m.locator('#snailGuideToggle').tap();
 await m.getByRole('button',{name:'Jak pokračuju v projektu na stejném nebo jiném zařízení?'}).tap();
 await m.getByRole('button',{name:'Ukázat Otevřít projekt'}).tap();
 const [chooser]=await Promise.all([m.waitForEvent('filechooser'),m.locator('#openProjectQuick').tap()]);
 await chooser.setFiles({name:'dog-project.json',mimeType:'application/json',buffer:bytes});
 await m.waitForFunction(()=>document.getElementById('projectQuickStatus').textContent.includes('Projekt je otevřený'));
 assert.deepEqual(await m.evaluate(()=>state.boardItems),expected.state.boardItems);
 assert.ok(await m.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 console.log('Project file restored in an independent Android-sized browser context; Guide and both destinations work.');
}finally{await browser.close();}
