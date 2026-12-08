import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-audio.test/';
const dir=process.env.AUDIO_FIXTURES;
assert.ok(dir,'Set AUDIO_FIXTURES to a folder containing input.webm, input.m4a and input.mp3');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
try {
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,permissions:['microphone']});
 const outbound=[],errors=[];
 let loadCount=0,blockEncoder=false;
 await context.route('**/*',route=>{
  const u=new URL(route.request().url()),resource=u.pathname.slice(1)||'index.html';
  if(u.origin!==new URL(base).origin||route.request().method()!=='GET'){
   outbound.push(route.request().method());return route.abort();
  }
  if(resource.endsWith('.mjs'))return route.fulfill({path:root+resource,contentType:'text/javascript'});
  if(resource.includes('lamejs-1.2.1.min.js')){
   loadCount++;
   if(blockEncoder)return route.abort();
  }
  return route.fulfill({path:root+resource});
 });
 const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
 const id=name=>page.locator('#'+name);
 await page.goto(base+'?lang=cs#audio-download-guide');
 assert.equal(await id('first-lesson').evaluate(el=>el.open),true);
 assert.match(await id('audio-download-guide').innerText(),/Sdílej a pokračuj → Uložit nahrávku/);
 await page.goto(base+'?lang=cs');
 const useAudio=async (ext,mime)=>{await id('tellToggle').tap();await id('audioFile').setInputFiles({name:'input.'+ext,mimeType:mime,buffer:await readFile(dir+'/input.'+ext)});};
 const save=async()=>{await id('shareToggle').tap();const [d]=await Promise.all([page.waitForEvent('download'),id('saveAudio').tap()]);return d;};
 assert.equal(loadCount,0);
 await useAudio('mp3','audio/mpeg');
 assert.ok(await id('mp3PlayerHelp').isVisible());
 for(const lang of ['en','cs','sk','it','de','fr','es','uk']){
  await id('interfaceLanguage').selectOption(lang);
  const note=await id('mp3PlayerHelp').innerText();
  assert.ok(note.includes((await id('shareToggle').innerText()).trim()),lang+' top button matches the note');
  assert.ok(note.includes((await id('saveAudio').textContent()).trim()),lang+' save button matches the note');
 }
 await id('interfaceLanguage').selectOption('cs');
 let result=await save();
 assert.equal(result.suggestedFilename(),'my-story.mp3');
 assert.deepEqual(await readFile(await result.path()),await readFile(dir+'/input.mp3'));
 assert.equal(loadCount,0,'existing MP3 needs no encoder');
 for(const [ext,mime,channels] of [['webm','audio/webm',1],['m4a','audio/mp4',2]]){
  await useAudio(ext,mime);
  const old=await id('voice').getAttribute('src');
  result=await save();assert.equal(result.suggestedFilename(),'my-story.mp3');
  assert.equal(await id('voice').getAttribute('src'),old,'source remains on the board');
  const output=dir+'/exported-'+ext+'.mp3';await result.saveAs(output);
  const probe=spawnSync('ffprobe',['-v','error','-show_entries','stream=codec_name,channels,duration','-of','json',output],{encoding:'utf8'});
  assert.equal(probe.status,0,probe.stderr);
  const [stream]=JSON.parse(probe.stdout).streams;
  assert.equal(stream.codec_name,'mp3');assert.equal(stream.channels,channels);
  assert.ok(+stream.duration>=1.15&&+stream.duration<=1.35);
  await id('audioExportStatus').getByText('Stahování MP3 začalo.').waitFor();
 }
 assert.equal(loadCount,1,'lazy encoder is reused');
 await id('tellToggle').tap();
 await id('record').tap();await page.waitForFunction(()=>recorder?.state==='recording');
 await page.waitForTimeout(450);await id('stopRecord').tap();
 await id('voice').waitFor();
 result=await save();assert.equal(result.suggestedFilename(),'my-story.mp3');
 const p2=await context.newPage();await p2.goto(base+'?lang=cs');
 await p2.locator('#tellToggle').tap();
 await p2.locator('#audioFile').setInputFiles({name:'input.webm',mimeType:'audio/webm',buffer:await readFile(dir+'/input.webm')});
 blockEncoder=true;
 await p2.locator('#shareToggle').tap();
 [result]=await Promise.all([p2.waitForEvent('download'),p2.locator('#saveAudio').tap()]);
 assert.equal(result.suggestedFilename(),'my-story.webm');
 assert.deepEqual(await readFile(await result.path()),await readFile(dir+'/input.webm'));
 for(const [lang,prefix] of [['en','MP3 export failed.'],['cs','Převod do MP3'],['fr','Impossible de créer'],['de','Der MP3-Export'],['es','No se pudo crear'],['uk','Не вдалося створити']]){
  await p2.locator('#interfaceLanguage').selectOption(lang);
  assert.ok((await p2.locator('#audioExportStatus').textContent()).startsWith(prefix));
 }
 assert.deepEqual(outbound,[]);assert.deepEqual(errors,[]);
 console.log('PASS existing MP3, real WebM and M4A, microphone workflow, original intact, localized fallback and no uploads');
} finally {await browser.close();}
