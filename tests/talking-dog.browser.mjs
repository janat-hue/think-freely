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
 assert.ok((await id('winterExampleImage').getAttribute('src')).endsWith('talking-dog-comic.webp'));
 const titles={cs:'Když pes promluví',en:'When the dog speaks',uk:'Коли пес заговорив',fr:'Quand le chien parle',de:'Wenn der Hund spricht',es:'Cuando el perro habla'};
 for(const [lang,title] of Object.entries(titles)){
  await id('interfaceLanguage').selectOption(lang);
  assert.equal(await id('starterPictureTitle').innerText(),title);
  const u=new URL(await id('openWinterBoard').getAttribute('href'));
  assert.equal(u.searchParams.get('lang'),lang);
  assert.equal(u.searchParams.get('example'),'talking-dog');
 }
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
 assert.match(await board.locator('#speechBubbleText').inputValue(),/Is he really/);
 await board.locator('#speechBubbleText').fill('Did I hear that right?');
 await board.locator('#saveSpeechBubble').tap();
 assert.equal(await board.evaluate(()=>state.boardItems[2].text),'Did I hear that right?');
 await cv.scrollIntoViewIfNeeded();
 b=await cv.boundingBox();
 await board.touchscreen.tap(b.x+b.width*252/960,b.y+b.height*147/720);
 await board.locator('#editSpeechBubble').tap();
 assert.match(await board.locator('#speechBubbleText').inputValue(),/How ’bout/);
 await board.locator('#speechBubbleText').fill('Can you see the snow?');
 await board.locator('#saveSpeechBubble').tap();
 assert.equal(await board.evaluate(()=>state.boardItems[1].text),'Can you see the snow?');
 assert.equal(await board.evaluate(()=>window.ThinkFreelyStarterReference('talking-dog')),false);
 assert.equal(await board.evaluate(()=>state.boardItems[1].text),'Can you see the snow?');
 await board.locator('#undo').tap();
 assert.match(await board.evaluate(()=>state.boardItems[1].text),/How ’bout/);
 assert.deepEqual(errors,[]);assert.deepEqual(outbound,[]);
 console.log('PASS starter preview, six locales, popup, editable speech and thought bubbles, export, undo and no overwrite');
}finally{await browser.close();}
