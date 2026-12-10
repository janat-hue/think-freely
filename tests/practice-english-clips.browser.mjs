import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-practice-english.test/';
const clipPath='/assets/pronunciation/practice/en/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:820,height:1180},isMobile:true,hasTouch:true});
 const requested=[],errors=[],offsite=[];
 let failNext=false;
 await context.addInitScript(()=>{
  Object.defineProperty(speechSynthesis,'getVoices',{value:()=>[]});
  Object.defineProperty(speechSynthesis,'speak',{value:()=>{throw new Error('system voice must not be used');}});
  Object.defineProperty(window,'SpeechSynthesisUtterance',{value:undefined});
  const nativePlay=HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play=function(){window.lastClip=this;return nativePlay.call(this);};
 });
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  if(u.origin!==new URL(base).origin||route.request().method()!=='GET'){offsite.push(u.href);return route.abort();}
  if(u.pathname.startsWith(clipPath)){requested.push(u.pathname);if(failNext){failNext=false;return route.abort();}}
  return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))});
 });
 const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'?lang=cs');
 const id=name=>page.locator('#'+name);
 await id('tellToggle').tap();
 await page.locator('#supportDetails summary').tap();
 await id('supportLevel').selectOption('b1');
 await id('story').fill('Můj původní příběh');
 const panel=id('support'),clipToggle=id('practicePronunciation');
 assert.equal(await id('practiceLanguage').inputValue(),'auto');
 assert.equal(await page.evaluate(()=>window.ThinkFreelyPracticeLanguage()),'en');
 assert.equal(await page.evaluate(()=>window.ThinkFreelyEnglishPracticeClip('Můj původní příběh')),null);
 await clipToggle.tap();
 assert.deepEqual(requested,[],'no MP3 before tapping a word');
 const paths=new Set();
 const play=async(label,byTouch=false)=>{
  const uri=await page.evaluate(t=>window.ThinkFreelyEnglishPracticeClip(t),label);
  assert.ok(uri,label);
  await page.evaluate(()=>{window.lastClip=null;});
  const button=panel.getByRole('button',{name:label,exact:true});
  if(byTouch)await button.tap();else await button.press('Enter');
  await page.waitForFunction(path=>window.lastClip?.src.endsWith(path)&&window.lastClip.currentTime>.04,uri,{timeout:5000});
  paths.add(uri);
 };
 await play('remote',true);
 await play('What makes you interpret it that way?',true);
 assert.equal(await id('story').inputValue(),'Můj původní příběh');
 await page.locator('#supportDetails summary').tap();
 await page.waitForFunction(()=>window.lastClip.paused);
 await page.locator('#supportDetails summary').tap();
 for(const level of ['a1','a2','b1','b2','c1']){
  await id('supportLevel').selectOption(level);
  const labels=await panel.getByRole('button').allTextContents();
  assert.equal(labels.length,38);
  for(const label of labels) if(!paths.has(await page.evaluate(t=>window.ThinkFreelyEnglishPracticeClip(t),label)))await play(label);
 }
 assert.equal(paths.size,190);
 assert.equal(new Set(requested).size,190);
 assert.equal((await readdir(root+'assets/pronunciation/practice/en')).length,190);
 assert.equal(await id('story').inputValue(),'Můj původní příběh');
 await id('supportLevel').selectOption('b1');
 await page.route('**/remote.mp3',route=>route.abort(),{times:1});
 await panel.getByRole('button',{name:'remote',exact:true}).tap();
 await id('practicePronunciationStatus').waitFor({state:'visible'});
 assert.match(await id('practicePronunciationStatus').innerText(),/nepodařilo přehrát/);
 await page.evaluate(()=>document.getElementById('stopRecord').disabled=false);
 const before=requested.length;
 await panel.getByRole('button',{name:'remote',exact:true}).tap();
 assert.match(await id('practicePronunciationStatus').innerText(),/ukonči nahrávání/);
 assert.equal(requested.length,before);
 await clipToggle.tap();
 await panel.getByRole('button',{name:'remote',exact:true}).tap();
 assert.match(await id('story').inputValue(),/remote/);
 assert.deepEqual(errors,[]);assert.deepEqual(offsite,[]);
 console.log('PASS all 190 English MP3s on A1–C1+, mobile touch, keyboard, paused on close, recording guard, local requests and unchanged insertion');
}finally{await browser.close();}
