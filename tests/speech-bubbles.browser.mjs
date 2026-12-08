import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readFile,writeFile} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-bubbles.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const outbound=[];
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  if(u.origin!==new URL(base).origin||route.request().method()!=='GET'){outbound.push(u.origin);return route.abort();}
  return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))});
 });
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(7500);
 await page.goto(base+'?lang=cs');
 const id=name=>page.locator('#'+name);
 const item=()=>page.evaluate(()=>state.boardItems?.at(-1));
 await id('boardTypeText').tap();
 assert.equal(await id('addSpeechBubble').innerText(),'Přidat bublinu');
 await id('addSpeechBubble').tap();
 assert.ok(await id('speechBubbleDialog').isVisible());
 assert.equal(await id('speechBubbleText').evaluate(e=>e===document.activeElement),true);
 assert.equal(await id('saveSpeechBubble').innerText(),'Vložit bublinu');
 await id('speechBubbleText').fill('Kam zmizel kbelík?');
 await id('saveSpeechBubble').tap();
 assert.equal((await item()).bubble,'speech');
 assert.equal((await item()).text,'Kam zmizel kbelík?');
 assert.equal(await id('editSpeechBubble').innerText(),'Upravit bublinu');
 assert.equal(await id('speechBubbleDialog').isVisible(),false);
 const before=await item();
 await id('canvas').press('ArrowRight');
 assert.equal((await item()).x,before.x+10);
 await id('editSpeechBubble').tap();
 assert.equal(await id('saveSpeechBubble').innerText(),'Uložit bublinu');
 assert.equal(await id('speechBubbleText').inputValue(),before.text);
 await id('speechBubbleKind').selectOption('thought');
 await id('speechBubbleText').fill('Je v jezírku?');
 await id('saveSpeechBubble').tap();
 assert.equal((await item()).bubble,'thought');
 assert.equal((await item()).text,'Je v jezírku?');
 await id('undo').tap();
 assert.equal((await item()).bubble,'speech');
 assert.equal((await item()).text,before.text);
 await id('editSpeechBubble').tap();
 await id('speechBubbleText').fill('Do not keep');
 await page.keyboard.press('Escape');
 assert.equal((await item()).text,before.text);
 await id('interfaceLanguage').selectOption('fr');
 assert.equal(await id('editSpeechBubble').innerText(),'Modifier la bulle');
 await id('editSpeechBubble').tap();
 assert.equal(await id('speechBubbleKind').locator('option[value="thought"]').textContent(),'Pense');
 assert.equal(await id('speechBubbleText').inputValue(),before.text);
 await page.keyboard.press('Escape');
 await id('shareToggle').tap();
 await id('saveProject').evaluate(b=>{b.closest('details').open=true});
 const [saved]=await Promise.all([page.waitForEvent('download'),id('saveProject').tap()]);
 const savedPath=await saved.path();
 const raw=await readFile(savedPath),project=JSON.parse(raw);
 assert.equal(project.state.boardItems[0].bubble,'speech');
 assert.equal(project.state.boardItems[0].text,before.text);
 await id('projectFile').setInputFiles({name:'my-world.json',mimeType:'application/json',buffer:raw});
 await page.waitForFunction(()=>state.boardItems?.[0]?.bubble==='speech');
 const png=await page.evaluate(async()=>{ const x=await picture();return x.size; });
 assert.ok(png>6000);
 assert.deepEqual(errors,[]);
 assert.deepEqual(outbound,[]);
 if(process.env.BUBBLE_PREVIEW_PATH){
  const bytes=await page.evaluate(async()=>{
    state.scene='photo-garden';
    state.objects=[
      {kind:'photo-garden-pond',position:'middle-center',x:460,y:520,scale:1.04},
      {kind:'cast-yellow-sponge',position:'middle-center',x:220,y:449,scale:1.16},
      {kind:'cast-pink-starfish',position:'middle-center',x:748,y:457,scale:1.23}
    ];
    state.boardItems=[
      {type:'text',bubble:'speech',text:'Kam zmizel kbelík?',x:282,y:279,size:34,color:'#253c42'},
      {type:'text',bubble:'thought',text:'Co když je v jezírku?',x:740,y:284,size:32,color:'#253c42'}
    ];
    update();await window.ThinkFreelyRealistic.readyFor(state);draw();
    return [...new Uint8Array(await (await picture()).arrayBuffer())];
  });
  await writeFile(process.env.BUBBLE_PREVIEW_PATH,Buffer.from(bytes));
 }
 console.log('PASS mobile dialog, speech/thought, keyboard movement, editing, Escape, undo, localization, editable project, PNG and no uploads');
} finally { await browser.close(); }
