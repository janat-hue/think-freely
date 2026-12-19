import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-dog.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const outbound=[];
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  if(u.origin!==new URL(base).origin||route.request().method()!=='GET'){outbound.push(u.origin);return route.abort();}
  return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))});
 });
 const p=await context.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 const id=name=>p.locator('#'+name);
 await p.goto(base+'?lang=cs&sample=talking-dog#winter-example');
 assert.ok(await id('winterExampleImage').isVisible());
 await id('winterExampleImage').evaluate(el=>el.decode());
 assert.equal(await id('starterPicture').inputValue(),'talking-dog');
 const titles={
 cs:['Když pes promluví','Otevřeš okno?'],sk:['Keď pes prehovorí','Otvoríš okno?'],en:['When the dog speaks','opening the window?'],
 uk:['Коли пес заговорив','Відчиниш вікно?'],fr:['Quand le chien parle','Tu ouvres la fenêtre ?'],de:['Wenn der Hund spricht','Machst du das Fenster auf?'],
 es:['Cuando el perro habla','¿Abres la ventana?'],it:['Quando il cane parla','Apri la finestra?']};
 const previewImages=new Set();
 for(const [lang,[title,speech]] of Object.entries(titles)){
  await id('interfaceLanguage').selectOption(lang);
  assert.equal(await id('starterPictureTitle').innerText(),title);
  const u=new URL(await id('openWinterBoard').getAttribute('href'));
  assert.equal(u.searchParams.get('lang'),lang);
  assert.equal(u.searchParams.get('example'),'talking-dog');
  assert.ok((await id('winterExampleImage').getAttribute('alt')).includes(speech));
  const preview=await id('winterExampleImage').evaluate(async el=>{await el.decode();return el.src;});
  assert.ok(preview.startsWith('data:image/'));previewImages.add(preview);
  if(lang==='de')await id('winterExampleImage').screenshot({path:'/tmp/tf-dog-de.png'});
  const localized=await context.newPage();localized.on('pageerror',e=>errors.push(e.message));
  await localized.goto(u.href);
  await localized.waitForFunction(()=>state.boardItems?.length===3);
  assert.ok((await localized.evaluate(()=>state.boardItems[1].text.replaceAll('\n',' '))).includes(speech));
  await localized.close();
 }
 assert.equal(previewImages.size,8,'each language renders a distinct image');
 await id('interfaceLanguage').selectOption('cs');
 const [board]=await Promise.all([p.waitForEvent('popup'),id('openWinterBoard').tap()]);
 board.on('pageerror',e=>errors.push(e.message));
 await board.waitForFunction(()=>state.boardItems?.length===3);
 assert.deepEqual(await board.evaluate(()=>state.boardItems.map(it=>[it.type,it.bubble])),[['image',undefined],['text','speech'],['text','thought']]);
 assert.equal(await board.evaluate(async()=>Boolean(await picture())),true);
 assert.deepEqual(await board.evaluate(()=>[...document.querySelector('#canvas').getContext('2d').getImageData(45,340,1,1).data]),[250,234,203,255]);
 const cv=board.locator('#canvas');
 await cv.scrollIntoViewIfNeeded();
 let b=await cv.boundingBox();
 await board.touchscreen.tap(b.x+b.width*679/960,b.y+b.height*137/720);
 await board.locator('#editSpeechBubble').tap();
 assert.match(await board.locator('#speechBubbleText').inputValue(),/vážně mluví/);
 await board.locator('#speechBubbleText').fill('Did I hear that right?');
 await board.locator('#saveSpeechBubble').tap();
 assert.equal(await board.evaluate(()=>state.boardItems[2].text),'Did I hear that right?');
 await cv.scrollIntoViewIfNeeded();
 b=await cv.boundingBox();
 await board.touchscreen.tap(b.x+b.width*252/960,b.y+b.height*147/720);
 await board.locator('#editSpeechBubble').tap();
 assert.match(await board.locator('#speechBubbleText').inputValue(),/Otevřeš okno/);
 await board.locator('#speechBubbleText').fill('Can you see the snow?');
 await board.locator('#saveSpeechBubble').tap();
 assert.equal(await board.evaluate(()=>state.boardItems[1].text),'Can you see the snow?');
 assert.equal(await board.evaluate(()=>window.ThinkFreelyStarterReference('talking-dog')),false);
 assert.equal(await board.evaluate(()=>state.boardItems[1].text),'Can you see the snow?');
 await board.locator('#undo').tap();
 assert.match(await board.evaluate(()=>state.boardItems[1].text),/Otevřeš okno/);
 assert.deepEqual(errors,[]);assert.deepEqual(outbound,[]);
 console.log('PASS eight translated preview images and editable boards, popup, editable speech and thought bubbles, export, undo and no overwrite');
}finally{await browser.close();}
