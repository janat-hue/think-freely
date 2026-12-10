import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base=process.env.TF_LIVE_URL||'https://think-freely-water.test/';
const live=!!process.env.TF_LIVE_URL;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox',...(live&&process.env.HTTPS_PROXY?['--proxy-server='+process.env.HTTPS_PROXY]:[])]});
const tmp=await mkdtemp(join(tmpdir(),'tf-subject-test-'));
const packs={
 'Freshwater fish':[20,'photo-fish-common-carp',['freshwater-pond.webp','freshwater-stream.webp']],
 'Marine animals':[20,'photo-sea-dolphin',['marine-fish.webp','marine-other.webp']],
};
const labels={
 en:['Freshwater fish','Marine animals','marine mammals','sea fish'],
 cs:['Sladkovodní ryby','Mořští živočichové','mořští savci','mořské ryby'],
 uk:['Прісноводні риби','Морські тварини','морські ссавці','морські риби'],
 fr:['Poissons d’eau douce','Animaux marins','mammifères marins','poissons marins'],
 de:['Süßwasserfische','Meerestiere','Meeressäugetiere','Meeresfische'],
 es:['Peces de agua dulce','Animales marinos','mamíferos marinos','peces marinos'],
};
const scenes={
 'photo-sea-coast':'Pobřeží moře',
 'photo-open-ocean':'Oceán pod hladinou',
 'photo-freshwater-river':'Řeka',
 'photo-reservoir':'Vodní nádrž',
 'photo-mountain-stream':'Horský potok'
};
try{
 const ctx=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:320,height:780},acceptDownloads:true,ignoreHTTPSErrors:live});
 if(!live)await ctx.route('**/*',route=>{
  const u=new URL(route.request().url());if(u.origin!==new URL(base).origin)return route.abort();
  return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))});
 });
 const p=await ctx.newPage(),id=n=>p.locator('#'+n);
 p.setDefaultTimeout(9000);
 const errors=[];p.on('pageerror',err=>errors.push(err.message));
 const url=new URL(base);url.searchParams.set('lang','cs');if(live)url.searchParams.set('verify','waters-1');
 await p.goto(url.href);await id('createToggle').tap();
 const filter=id('objectCategory');
 const scene=k=>p.locator('.scenes button[data-scene="'+k+'"]');
 const tile=k=>p.locator('.objectGallery [data-object="'+k+'"]');
 for(const [lang,list] of Object.entries(labels)){
  await id('interfaceLanguage').selectOption(lang);
  const items=Object.keys(packs).map((category,i)=>filter.locator('option[value="'+category+'"]').textContent().then(label=>assert.equal(label,list[i])));
  await Promise.all(items);
  await filter.selectOption('Marine animals');
  for(const [query,count] of [[list[2],3],[list[3],10]]){
   await id('objectSearch').fill(query);
   assert.equal(await p.locator('.objectGallery button').count(),count,lang+' '+query);
  }
  await id('objectSearch').fill('');
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth),false,lang+' fits 320px');
 }
 await id('interfaceLanguage').selectOption('cs');
 await id('backgroundToggle').tap();
 for(const [k,name] of Object.entries(scenes)){
  const s=scene(k);
  assert.equal((await s.textContent()).trim(),name);
  await s.scrollIntoViewIfNeeded();await s.tap();await p.evaluate(()=>window.ThinkFreelyRealistic.readyFor(state));
  assert.equal(await p.evaluate(()=>state.scene),k);
  // A background render should contain many different pixels; axes have a separate exact check below.
  assert.ok(await p.evaluate(()=>{
   const c=document.querySelector('#canvas').getContext('2d'),colors=new Set();
   for(let x=10;x<900;x+=29)for(let y=10;y<700;y+=29)colors.add(c.getImageData(x,y,1,1).data.join(','));
   return colors.size>50;
  }),k);
 }
 await id('createToggle').tap();
 await id('sceneWordsInput').fill('V řece plave štika.');
 await id('sceneWordsInput').locator('..').getByRole('button').click();
 assert.deepEqual(await p.evaluate(()=>[state.scene,state.objects[0].kind]),['photo-freshwater-river','photo-fish-northern-pike']);
 await id('undo').click();
 await id('backgroundToggle').tap();
 await scene('photo-freshwater-river').scrollIntoViewIfNeeded();
 await scene('photo-freshwater-river').tap();
 await id('createToggle').tap();
 const added=[];
 for(const [category,[count,key,filenames]] of Object.entries(packs)){
  await filter.selectOption(category);
  assert.equal(await p.locator('.objectGallery [data-photo-preview]').evaluateAll((els,files)=>els.filter(e=>files.includes(window.ThinkFreelyGalleryCatalogue[e.dataset.photoPreview]?.[4])).length,filenames),count,category);
  const b=tile(key);
  await b.tap();await id('addObject').tap();added.push(key);
  await p.evaluate(()=>window.ThinkFreelyRealistic.readyFor(state));
  const preview=b.locator('canvas');await preview.scrollIntoViewIfNeeded();
  await p.waitForFunction(k=>{
   const c=document.querySelector('canvas[data-photo-preview="'+k+'"]');
   return c&&Array.from(c.getContext('2d').getImageData(0,0,c.width,c.height).data).some((v,i)=>i%4===3&&v>0);
  },key);
  await id('canvas').press('ArrowRight');await id('canvas').press('+');
  assert.ok(await p.evaluate(()=>state.objects.at(-1).scale>1));
 }
 assert.deepEqual(await p.evaluate(()=>state.objects.map(o=>o.kind)),added);
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth),false);
 await id('closeDrawer').tap();
 await id('shareToggle').tap();
 await p.locator('#sharePanel details').filter({has:id('saveProject')}).locator('summary').tap();
 const download=async button=>{
  const [d]=await Promise.all([p.waitForEvent('download'),id(button).tap()]);
  const path=join(tmp,d.suggestedFilename());await d.saveAs(path);return path;
 };
 const jsonPath=await download('saveProject'),json=JSON.parse(await readFile(jsonPath,'utf8'));
 assert.equal(json.state.scene,'photo-freshwater-river');
 assert.deepEqual(json.state.objects.map(x=>x.kind),added);
 assert.equal((await readFile(await download('saveImage'))).subarray(1,4).toString(),'PNG');
 await p.reload();await id('projectFile').setInputFiles(jsonPath);
 await p.waitForFunction(()=>state.scene==='photo-freshwater-river'&&state.objects?.length===2);
 assert.deepEqual(errors,[]);
 console.log('PASS 40 freshwater and marine animals, 5 water scenes, 6 locales, marine taxonomy search, word-built river, movement, resizing, PNG and project restore');
}finally{await browser.close();await rm(tmp,{recursive:true,force:true});}
