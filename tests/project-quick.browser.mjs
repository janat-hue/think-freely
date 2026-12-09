import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readFile} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-project.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:1366,height:768},acceptDownloads:true});
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  return u.origin===new URL(base).origin&&route.request().method()==='GET'?route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 const id=name=>p.locator('#'+name);
 await p.goto(base+'?lang=cs&example=talking-dog');
 await p.waitForFunction(()=>state.objects.length||state.boardItems?.length);
 assert.equal(await id('projectQuickPanel').isVisible(),false);
 const toggle=await id('projectToggle').boundingBox();
 assert(toggle.y+toggle.height<250);
 await id('projectToggle').focus();
 await p.keyboard.press('Enter');
 assert.equal(await id('projectToggle').getAttribute('aria-expanded'),'true');
 for(const [lang,title] of [['en','Save / open project'],['cs','Uložit / otevřít projekt'],['sk','Uložiť / otvoriť projekt'],['it','Salva / apri un progetto'],['de','Projekt speichern / öffnen'],['fr','Enregistrer / ouvrir un projet'],['es','Guardar / abrir un proyecto'],['uk','Зберегти / відкрити проєкт']]){
  await id('interfaceLanguage').selectOption(lang);
  assert.equal(await id('projectToggle').textContent(),title);
  assert.match(await id('projectFolderTip').textContent(),/\.json/);
  if(lang!=='en')assert.notEqual(await id('openProjectQuick').textContent(),'Open project');
 }
 await id('interfaceLanguage').selectOption('cs');
 const [download]=await Promise.all([p.waitForEvent('download'),id('saveProjectQuick').click()]);
 assert.equal(download.suggestedFilename(),'my-world.json');
 const bytes=await readFile(await download.path()),project=JSON.parse(bytes);
 assert.equal(project.format,'think-freely-2');
 assert(project.state.boardItems.length>=2);
 await p.goto(base+'?lang=cs');
 await id('projectToggle').click();
 const choose=async f=>{
  const [dialog]=await Promise.all([p.waitForEvent('filechooser'),id('openProjectQuick').click()]);
  await dialog.setFiles(f);
 };
 await choose({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{}')});
 await p.waitForFunction(()=>document.getElementById('projectQuickStatus').textContent.includes('kompatibilní'));
 await choose({name:'dog.json',mimeType:'application/json',buffer:bytes});
 await p.waitForFunction(()=>mode==='boardMove'&&state.boardItems?.length>=2);
 await p.waitForFunction(()=>document.getElementById('projectQuickStatus').textContent.includes('Projekt je otevřený'));
 // Select an editable bubble by clicking its center, then drag it with the mouse.
 const pos=await p.evaluate(()=>{
  const item=state.boardItems.find(it=>it.bubble==='thought');
  return {x:item.x,y:item.y};
 });
 await id('openProjectQuick').focus();
 await p.keyboard.press('Escape');
 assert.equal(await id('projectQuickPanel').isVisible(),false);
 assert.equal(await id('projectToggle').evaluate(el=>el===document.activeElement),true);
 await id('canvas').scrollIntoViewIfNeeded();
 const box=await id('canvas').boundingBox();
 const x=box.x+pos.x*box.width/960,y=box.y+pos.y*box.height/720;
 await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+55,y+20,{steps:5});await p.mouse.up();
 assert.notDeepEqual(await p.evaluate(()=>state.boardItems.map(({x,y})=>({x,y}))),project.state.boardItems.map(({x,y})=>({x,y})));
 // The same workflow restores individual people from a scene, not a flat image.
 await p.goto(base+'?lang=cs&example=market');
 await p.waitForFunction(()=>state.objects.length>=5);
 await id('projectToggle').click();
 const [marketSave]=await Promise.all([p.waitForEvent('download'),id('saveProjectQuick').click()]);
 const marketBytes=await readFile(await marketSave.path()),market=JSON.parse(marketBytes);
 await p.goto(base+'?lang=cs');
 await id('projectToggle').click();
 await choose({name:'market.json',mimeType:'application/json',buffer:marketBytes});
 await p.waitForFunction(()=>mode==='boardMove'&&state.objects.length>=5);
 await id('projectToggle').click();
 await id('canvas').scrollIntoViewIfNeeded();
 const marketBox=await id('canvas').boundingBox();
 const person=market.state.objects.at(-1);
 const mx=marketBox.x+person.x*marketBox.width/960,my=marketBox.y+person.y*marketBox.height/720;
 await p.mouse.move(mx,my);await p.mouse.down();await p.mouse.move(mx-70,my-25,{steps:5});await p.mouse.up();
 const people=await p.evaluate(()=>state.objects);
 assert.notEqual(people.at(-1).x,person.x);
 assert.deepEqual(people.slice(0,-1),market.state.objects.slice(0,-1));
 assert.deepEqual(errors,[]);
 await p.setViewportSize({width:393,height:852});
 await p.locator('#projectToggle').click();
 assert(await id('openProjectQuick').isVisible());
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 console.log('Project shortcuts: all 8 languages, desktop and narrow layout, download, invalid and valid open, immediate mouse drag, keyboard and focus passed.');
} finally {await browser.close()}
