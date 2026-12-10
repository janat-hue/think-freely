import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readFile} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-solid-background.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:375,height:812},hasTouch:true,isMobile:true,acceptDownloads:true});
 const errors=[],offsite=[];
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  if(u.origin!==new URL(base).origin||route.request().method()!=='GET'){offsite.push(u.href);return route.abort();}
  return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))});
 });
 const p=await context.newPage();p.setDefaultTimeout(7500);p.on('pageerror',e=>errors.push(e.message));
 const id=name=>p.locator('#'+name);
 const pixel=()=>p.evaluate(()=>Array.from(ctx.getImageData(20,20,1,1).data));
 await p.goto(base+'?lang=cs');
 const cv=id('canvas');
 assert.deepEqual(await pixel(),[255,255,255,255]);
 await cv.tap({position:{x:140,y:124}});
 assert.equal(await p.evaluate(()=>state.strokes.length),1);
 await id('backgroundToggle').tap();
 assert.equal(await id('solidBackground').evaluate(el=>el.open),false);
 await id('solidBackground').locator('summary').tap();
 const bg=id('solidBackground');
 await bg.getByRole('button',{name:'Krémové pozadí',exact:true}).tap();
 assert.deepEqual(await pixel(),[255,243,212,255]);
 assert.match(await id('description').textContent(),/krytí 100 %/);
 const alpha=id('solidBackgroundOpacity');
 await alpha.fill('50');await alpha.dispatchEvent('change');
 assert.equal((await pixel())[3],128);
 assert.equal(await alpha.getAttribute('aria-valuetext'),'50%');
 assert.equal(await p.locator('html').getAttribute('data-partial-background'),'');
 await bg.getByRole('button',{name:'Průhledné pozadí',exact:true}).tap();
 assert.equal(await id('sceneLabel').innerText(),'Průhledné pozadí');
 assert.deepEqual(await pixel(),[0,0,0,0]);
 assert.match(await id('description').textContent(),/^Průhledné pozadí/);
 assert.equal(await p.evaluate(()=>state.strokes.length),1);
 assert.equal(await p.evaluate(()=>{
  const [x,y]=state.strokes[0].points[0];
  return ctx.getImageData(Math.round(x),Math.round(y),1,1).data[3];
 }),255,'ink remains fully opaque over transparency');
 const actualPNGAlpha=await p.evaluate(async()=>{
  const blob=await picture(),img=await createImageBitmap(blob),canvas=document.createElement('canvas');
  canvas.width=img.width;canvas.height=img.height;
  const c=canvas.getContext('2d');c.drawImage(img,0,0);img.close();
  return [blob.type,c.getImageData(20,20,1,1).data[3]];
 });
 assert.deepEqual(actualPNGAlpha,['image/png',0]);
 for(const [lang,heading,transparent] of [
  ['sk','Farba a priehľadnosť pozadia','Priehľadné pozadie'],['it','Colore e trasparenza dello sfondo','Sfondo trasparente'],
  ['en','Background colour and transparency','Transparent background'],['de','Hintergrundfarbe und Transparenz','Transparenter Hintergrund'],
  ['fr','Couleur et transparence du fond','Fond transparent'],['uk','Колір і прозорість тла','Прозоре тло'],
  ['es','Color y transparencia del fondo','Fondo transparente'],['cs','Barva a průhlednost pozadí','Průhledné pozadí']
 ]){
  await id('interfaceLanguage').selectOption(lang);
  assert.equal(await bg.locator('summary').innerText(),heading);
  assert.equal(await bg.getByRole('button',{name:transparent,exact:true}).getAttribute('aria-pressed'),'true');
  assert.equal(await id('sceneLabel').innerText(),transparent);
 }
 await id('undo').tap();
 assert.equal((await pixel())[3],128);
 await id('boardToggle').tap();
 await id('redo').tap();
 await id('boardToggle').tap();
 assert.equal((await pixel())[3],0);
 await id('shareToggle').tap();
 await p.locator('#sharePanel details').filter({has:id('saveProject')}).locator('summary').tap();
 const [download]=await Promise.all([p.waitForEvent('download'),id('saveProject').tap()]);
 const bytes=await readFile(await download.path()),project=JSON.parse(bytes);
 assert.equal(project.state.backgroundOpacity,0);
 assert.equal(project.state.strokes.length,1);
 await id('boardToggle').tap();
 await id('newCanvas').tap();
 assert.deepEqual(await pixel(),[255,255,255,255]);
 await id('projectFile').setInputFiles({name:'transparent-board.json',mimeType:'application/json',buffer:bytes});
 await p.waitForFunction(()=>state.scene==='solid-colour'&&state.backgroundOpacity===0);
 assert.deepEqual(await pixel(),[0,0,0,0]);
 await id('backgroundToggle').tap();
 await p.locator('[data-scene=grid]').tap();
 assert.equal((await pixel())[3],255);
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 assert.deepEqual(errors,[]);assert.deepEqual(offsite,[]);
 console.log('PASS plain colours, opacity, real transparent PNG with opaque ink, undo, project reopen, eight locales and existing scenes');
} finally { await browser.close(); }
