import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-pronunciation.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const offsite=[];
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  if(u.origin!==new URL(base).origin||route.request().method()!=='GET'){offsite.push(u.href);return route.abort();}
  return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))});
 });
 await context.addInitScript(()=>{
  window.spoken=[];window.cancelledSpeech=0;
  window.testVoices=[
   {lang:'it-IT',localService:false,name:'remote-Italian'},
   {lang:'it-IT',localService:true,name:'local-Italian'},
   {lang:'sk-SK',localService:false,name:'remote-Slovak'},
   {lang:'en-US',localService:true,name:'local-English'}
  ];
  Object.defineProperty(window,'speechSynthesis',{value:{
   getVoices:()=>testVoices,speak:sentence=>spoken.push(sentence),cancel:()=>cancelledSpeech++
  }});
  window.SpeechSynthesisUtterance=class{constructor(text){this.text=text;}};
 });
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'?lang=cs&practice=it');
 const id=name=>page.locator('#'+name);
 await id('tellToggle').tap();
 await page.locator('#supportDetails summary').tap();
 await id('supportLevel').selectOption('a1');
 const panel=id('support'),firstWord=panel.locator('.words button').first();
 await id('story').fill('Můj text');
 const original=await id('story').inputValue(),text=await firstWord.innerText();
 assert.equal(await page.evaluate(()=>spoken.length),0);
 await id('practicePronunciation').tap();
 assert.equal(await id('practicePronunciation').getAttribute('aria-pressed'),'true');
 assert.equal(await page.evaluate(()=>spoken.length),0);
 await firstWord.tap();
 assert.deepEqual(await page.evaluate(()=>spoken.map(x=>[x.text,x.lang,x.voice.name])),[[text,'it-IT','local-Italian']]);
 assert.equal(await id('story').inputValue(),original);
 const example=panel.locator('button.supportExample').first(),phrase=await example.innerText();
 await example.tap();
 assert.deepEqual(await page.evaluate(()=>spoken.map(x=>x.text)),[text,phrase]);
 assert.equal(await page.evaluate(()=>cancelledSpeech),1);
 await id('practiceLanguage').selectOption('sk');
 await firstWord.tap();
 assert.match(await id('practicePronunciationStatus').innerText(),/není pro tento jazyk dostupný hlas/);
 assert.equal(await page.evaluate(()=>spoken.length),2,'no remote-voice fallback');
 await page.evaluate(()=>document.getElementById('stopRecord').disabled=false);
 await id('practiceLanguage').selectOption('it');
 await firstWord.tap();
 assert.match(await id('practicePronunciationStatus').innerText(),/ukonči nahrávání/);
 assert.equal(await page.evaluate(()=>spoken.length),2,'no speech during recording');
 await id('practicePronunciation').tap();
 await firstWord.tap();
 assert.notEqual(await id('story').inputValue(),original,'regular insertion still works');
 assert.deepEqual(errors,[]);assert.deepEqual(offsite,[]);
 console.log('PASS pronunciation opt-in, word and example playback, voice matching, local-only fallback, recording guard, and unchanged insertion');
} finally { await browser.close(); }
