import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-triangle.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const outbound=[],errors=[];
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  if(u.origin!==new URL(base).origin||route.request().method()!=='GET'){outbound.push(u.origin);return route.abort();}
  return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))});
 });
 const gallery=await context.newPage();
 gallery.on('pageerror',e=>errors.push(e.message));
 await gallery.goto(base+'?lang=cs&sample=triangle#winter-example');
 const id=name=>gallery.locator('#'+name);
 assert.ok(await id('winterExampleImage').isVisible());
 await id('winterExampleImage').evaluate(el=>el.decode());
 assert.equal(await id('starterPicture').inputValue(),'triangle');
 assert.match(await id('winterExampleImage').getAttribute('src'),/triangle-board\.svg$/);
 assert.equal(await id('starterPictureTitle').innerText(),'Není to jen trojúhelník. Může to třeba být…');
 assert.match(await id('winter-example').innerText(),/Co je to podle tebe\?[\s\S]*Co ti pomohlo to poznat\?/);
 const titles=new Set();
 for(const lang of ['en','cs','uk','fr','de','es']){
  await id('interfaceLanguage').selectOption(lang);
  titles.add(await id('starterPictureTitle').innerText());
  const link=new URL(await id('openWinterBoard').getAttribute('href'));
  assert.equal(link.searchParams.get('lang'),lang);
  assert.equal(link.searchParams.get('example'),'triangle');
 }
 assert.equal(titles.size,6);
 await id('starterPicture').selectOption('winter');
 assert.ok(await gallery.locator('[data-winter=ask]').isVisible());
 await id('starterPicture').selectOption('triangle');
 await id('interfaceLanguage').selectOption('cs');
 const [board]=await Promise.all([gallery.waitForEvent('popup'),id('openWinterBoard').tap()]);
 board.on('pageerror',e=>errors.push(e.message));
 await board.waitForFunction(()=>state.strokes.length===1);
 assert.match(await board.locator('#winterBoardNote').innerText(),/Dokresli ho a napiš nebo nahraj, co z něj vzniklo/);
 assert.equal(await board.evaluate(()=>state.scene),'blank');
 assert.equal(await board.evaluate(()=>state.objects.length+(state.boardItems?.length||0)),0);
 assert.deepEqual(await board.evaluate(()=>state.strokes[0].points),[[480,260],[590,450],[370,450],[480,260]]);
 assert.equal(await board.evaluate(()=>mode),'pen');
 const canvas=board.locator('#canvas');
 await canvas.tap({position:{x:40,y:40}});
 assert.equal(await board.evaluate(()=>state.strokes.length),2);
 assert.equal(await board.evaluate(()=>window.ThinkFreelyStarterReference('triangle')),false);
 await board.locator('#undo').tap();
 assert.equal(await board.evaluate(()=>state.strokes.length),1);
 assert.equal(await board.evaluate(async()=>Boolean(await picture())),true);
 assert.deepEqual(errors,[]);assert.deepEqual(outbound,[]);
 console.log('PASS triangle preview, six locales, popup, touch drawing, undo, export and no overwrite');
}finally{await browser.close();}
