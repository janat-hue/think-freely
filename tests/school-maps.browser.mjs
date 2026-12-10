import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base=process.env.TF_LIVE_URL||'https://think-freely-maps.test/';
const live=!!process.env.TF_LIVE_URL;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox',...(live&&process.env.HTTPS_PROXY?['--proxy-server='+process.env.HTTPS_PROXY]:[])]});
const tmp=await mkdtemp(join(tmpdir(),'tf-maps-test-'));
try{
 const ctx=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:320,height:780},acceptDownloads:true,ignoreHTTPSErrors:live});
 if(!live) await ctx.route('**/*',route=>{
  const u=new URL(route.request().url());if(u.origin!==new URL(base).origin)return route.abort();
  return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))});
 });
 const p=await ctx.newPage(),id=n=>p.locator('#'+n);
 const errors=[], external=[];
 p.on('pageerror',err=>errors.push(err.message));
 p.on('request',req=>{if(new URL(req.url()).origin!==new URL(base).origin)external.push(req.url())});
 const url=new URL(base);url.searchParams.set('lang','cs');url.searchParams.set('maps','1');
 p.setDefaultTimeout(9000);
 await p.goto(url.href);await p.locator('#school-maps[open]').waitFor();
 const labels={
  en:['School maps','Europe · today','World · continents'],
  cs:['Slepé a historické mapy','Evropa · dnes','Svět · kontinenty'],
  uk:['Контурні й історичні карти','Європа · сьогодні','Світ · континенти'],
  fr:['Cartes muettes et historiques','Europe · aujourd’hui','Monde · continents'],
  de:['Stumme und historische Karten','Europa · heute','Welt · Kontinente'],
  es:['Mapas mudos e históricos','Europa · actualidad','Mundo · continentes']
 };
 const choice=k=>p.locator('[data-scene="map-'+k+'"]');
 assert.equal(await id('schoolMapChoices').locator('button').count(),6);
 for(const [lang,[heading,now,world]] of Object.entries(labels)){
  await id('interfaceLanguage').selectOption(lang);
  assert.equal(await p.locator('#school-maps > summary').textContent(),heading);
  assert.equal(await choice('europe-now').textContent(),now);
  assert.equal(await choice('world-outline').textContent(),world);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth),false,lang+' fits 320px');
 }
 await id('interfaceLanguage').selectOption('cs');
 const renders=new Set();
 for(const key of ['czechia','world-outline','world-now','world-1914','europe-now','europe-1914']){
  await choice(key).tap();
  await p.evaluate(()=>window.ThinkFreelyRealistic.readyFor(state));
  assert.equal(await p.evaluate(()=>state.scene),'map-'+key);
  assert.equal(await choice(key).getAttribute('aria-pressed'),'true');
  renders.add(await id('canvas').evaluate(c=>c.toDataURL()));
 }
 assert.equal(renders.size,6);
 assert.match(await id('description').textContent(),/Rakousko-Uhersko/);
 await id('closeDrawer').tap();
 await id('canvas').tap({position:{x:130,y:87}});
 const ink=await p.evaluate(()=>JSON.stringify(state.strokes));
 assert.notEqual(ink,'[]');
 await id('backgroundToggle').tap();
 await choice('europe-now').press('Enter');
 assert.equal(await p.evaluate(()=>JSON.stringify(state.strokes)),ink);
 assert.equal(await p.evaluate(()=>state.scene),'map-europe-now');
 await id('undo').click();
 assert.equal(await p.evaluate(()=>state.scene),'map-europe-1914');
 assert.equal(await p.evaluate(()=>JSON.stringify(state.strokes)),ink);
 await id('closeDrawer').tap();
 await id('shareToggle').tap();
 await p.locator('#sharePanel details').filter({has:id('saveProject')}).locator('summary').tap();
 const download=async button=>{
  const [d]=await Promise.all([p.waitForEvent('download'),id(button).tap()]);
  const path=join(tmp,d.suggestedFilename());await d.saveAs(path);return path;
 };
 const jsonPath=await download('saveProject'),json=JSON.parse(await readFile(jsonPath,'utf8'));
 assert.equal(json.state.scene,'map-europe-1914');
 assert.equal((await readFile(await download('saveImage'))).subarray(1,4).toString(),'PNG');
 await p.reload();await id('projectFile').setInputFiles(jsonPath);
 await p.waitForFunction(()=>state.scene==='map-europe-1914'&&state.strokes.length>0);
 assert.deepEqual(errors,[]);
 assert.deepEqual(external,[]);
 console.log('PASS six map backgrounds, six locales, phone layout, touch, keyboard, ink stays, undo, PNG, project restore, no external map requests');
} finally{await browser.close();await rm(tmp,{recursive:true,force:true});}
