import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readFile} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-listening.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
function audioFixture(){
 const rate=8000,samples=4000,file=Buffer.alloc(44+samples*2);
 file.write('RIFF',0);file.writeUInt32LE(file.length-8,4);file.write('WAVEfmt ',8);
 file.writeUInt32LE(16,16);file.writeUInt16LE(1,20);file.writeUInt16LE(1,22);
 file.writeUInt32LE(rate,24);file.writeUInt32LE(rate*2,28);file.writeUInt16LE(2,32);file.writeUInt16LE(16,34);
 file.write('data',36);file.writeUInt32LE(samples*2,40);
 for(let i=0;i<samples;i++)file.writeInt16LE(Math.round(600*Math.sin(2*Math.PI*320*i/rate)),44+i*2);
 return file;
}
try{
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,permissions:['microphone']});
 const outbound=[];
 await context.route('**/*',route=>{
  const u=new URL(route.request().url()), resource=u.pathname.slice(1)||'index.html';
  if(u.origin===new URL(base).origin&&route.request().method()==='GET')return route.fulfill({path:root+resource});
  outbound.push(route.request().method());return route.abort();
 });
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(7500);
 await page.goto(base+'?lang=cs');
 const id=name=>page.locator('#'+name);
 await id('tellToggle').tap();
 assert.equal(await id('listeningNotePanel').isVisible(),false);
 await id('audioFile').setInputFiles({name:'Audio for the test.wav',mimeType:'audio/wav',buffer:audioFixture()});
 await id('voice').waitFor();
 await id('voice').evaluate(a=>a.play());
 await id('voice').evaluate(a=>a.pause());
 const disclosure=id('listeningNotePanel').locator('summary');
 assert.equal(await disclosure.textContent(),'Poznámka po poslechu');
 assert.equal(await id('listeningNote').isVisible(),false,'the note stays optional, closed by default');
 await disclosure.press('Enter');
 assert.equal(await id('listeningNotePanel').locator('li').count(),4);
 assert.equal(await id('saveListeningNote').isEnabled(),false);
 await id('story').fill('My story stays separate.');
 const note='Před poslední větou byla pauza. Rozuměla jsem, jak příběh skončil.';
 await id('listeningNote').fill(note);
 for(const [lang,title] of [['de','Notiz nach dem Anhören'],['fr','Note après l’écoute'],['uk','Нотатка після прослуховування'],['en','Note after listening'],['cs','Poznámka po poslechu']]){
  await id('interfaceLanguage').selectOption(lang);
  assert.equal(await disclosure.textContent(),title);
  assert.equal(await id('listeningNote').inputValue(),note);
 }
 const [file]=await Promise.all([page.waitForEvent('download'),id('saveListeningNote').tap()]);
 assert.equal(file.suggestedFilename(),'listening-note.txt');
 assert.equal(await readFile(await file.path(),'utf8'),note);
 await id('shareToggle').tap();
 const [storyFile]=await Promise.all([page.waitForEvent('download'),id('saveText').tap()]);
 assert.equal(await readFile(await storyFile.path(),'utf8'),'My story stays separate.');
 await id('tellToggle').tap();
 await id('removeAudio').tap();
 assert.equal(await id('listeningNotePanel').isVisible(),false);
 await id('record').tap();
 await page.waitForFunction(()=>recorder?.state==='recording');
 assert.equal(await id('listeningNotePanel').isVisible(),false);
 await id('stopRecord').tap();await id('listeningNotePanel').waitFor();
 assert.equal(await id('listeningNote').inputValue(),note,'removing or replacing a recording does not discard an unsaved note in this tab');
 assert.deepEqual(outbound,[]);
 assert.deepEqual(errors,[]);
 console.log('PASS imported WAV playback, microphone recording, localized optional note, separate export, unchanged story and no network sharing');
} finally { await browser.close(); }
