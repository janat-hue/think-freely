import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readFile} from 'node:fs/promises';
const {chromium,devices}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-formats.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const ctx=await browser.newContext({...devices['Pixel 7'],acceptDownloads:true});
 await ctx.route('**/*',r=>{
  const u=new URL(r.request().url());
  return u.origin===new URL(base).origin&&r.request().method()==='GET'?r.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):r.abort();
 });
 const p=await ctx.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 const id=name=>p.locator('#'+name);
 await p.goto(base+'?lang=cs&example=talking-dog');
 await p.waitForFunction(()=>state.boardItems?.length>=2);
 await id('snailGuideToggle').tap();
 await p.getByRole('button',{name:'Jak stáhnu výsledek nebo uložím práci na později?'}).tap();
 await p.getByRole('button',{name:'Ukázat stažení výsledku'}).tap();
 assert.equal(await id('resultDownloadTitle').textContent(),'Stáhni si výsledek');
 assert.equal(await id('resultDownloadTitle').evaluate(e=>e===document.activeElement),true);
 assert.match(await id('portfolioSaveTip').textContent(),/PNG nebo JPEG.*TXT.*MP3/);
 await id('sharePanel').getByText('Pokračuj jindy',{exact:true}).tap();
 assert.match(await id('editProjectTip').textContent(),/\.json.*Otevřít projekt/);
 async function get(name,ext){
  const [file]=await Promise.all([p.waitForEvent('download'),id(name).tap()]);
  assert.ok(file.suggestedFilename().endsWith(ext),file.suggestedFilename());
  return readFile(await file.path());
 }
 const jpg=await get('saveJpeg','.jpg');
 assert.equal(jpg.subarray(0,3).toString('hex'),'ffd8ff');
 assert.equal(jpg.subarray(-2).toString('hex'),'ffd9');
 const png=await get('saveImage','.png');
 assert.equal(png.subarray(1,4).toString(),'PNG');
 await get('saveText','.txt');
 assert.equal(JSON.parse(await get('saveProject','.json')).format,'think-freely-2');
 await id('closeDrawer').tap();
 for(const lang of ['en','cs','sk','it','de','fr','es','uk']){
  await id('interfaceLanguage').selectOption(lang);
  await id('shareToggle').tap();
  assert.match(await id('portfolioSaveTip').textContent(),/PNG.*JPEG.*TXT.*MP3/);
  assert.match(await id('saveJpeg').textContent(),/JPEG/);
  if(lang!=='en')assert.notEqual(await id('saveJpeg').textContent(),'Save picture (JPEG)');
  await id('closeDrawer').tap();
 }
 assert.deepEqual(errors,[]);
 console.log('Verified PNG, actual JPEG, TXT and editable JSON downloads; touch navigation and 8 languages.');
} finally {await browser.close();}
