import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base=process.env.TF_LIVE_URL||'https://think-freely-subjects.test/';
const live=!!process.env.TF_LIVE_URL;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox',...(live&&process.env.HTTPS_PROXY?['--proxy-server='+process.env.HTTPS_PROXY]:[])]});
const tmp=await mkdtemp(join(tmpdir(),'tf-subject-test-'));
const packs={
 'Math & geometry':[24,'photo-geo-equilateral','geometry-objects.webp'],
 'Physics equipment':[20,'photo-physics-bar-magnet','physics-objects.webp'],
 'Historical objects':[20,'photo-history-wagon-wheel','history-objects.webp'],
 'Nature & ecosystems':[20,'photo-bio-water-lily','nature-ecosystems.webp'],
 'Health & wellbeing':[20,'photo-wellbeing-water-bottle','wellbeing-objects.webp'],
};
const labels={
 en:['Math & geometry','Physics equipment','Historical objects','Nature & ecosystems','Health & wellbeing'],
 cs:['Matematika a geometrie','Fyzikální pomůcky','Dobové předměty','Příroda a ekosystémy','Zdraví a pohoda'],
 uk:['Математика й геометрія','Обладнання для фізики','Історичні предмети','Природа й екосистеми','Здоров’я й добробут'],
 fr:['Mathématiques et géométrie','Matériel de physique','Objets d’époque','Nature et écosystèmes','Santé et bien-être'],
 de:['Mathematik und Geometrie','Physikgeräte','Historische Gegenstände','Natur und Ökosysteme','Gesundheit und Wohlbefinden'],
 es:['Matemáticas y geometría','Material de física','Objetos de época','Naturaleza y ecosistemas','Salud y bienestar'],
};
const scenes={
 'photo-geometry-coordinates':'Souřadnicová síť',
 'photo-physics-classroom':'Učebna fyziky',
 'photo-medieval-market':'Středověké tržiště (rekonstrukce)',
 'photo-street-1900':'Ulice kolem roku 1900 (rekonstrukce)',
 'photo-classroom-1925':'Školní třída kolem roku 1925 (rekonstrukce)'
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
 const url=new URL(base);url.searchParams.set('lang','cs');if(live)url.searchParams.set('verify','subjects-1');
 await p.goto(url.href);await id('backgroundToggle').tap();
 const filter=id('objectCategory');
 const scene=k=>p.locator('.scenes button[data-scene="'+k+'"]');
 const tile=k=>p.locator('.objectGallery [data-object="'+k+'"]');
 for(const [lang,list] of Object.entries(labels)){
  await id('interfaceLanguage').selectOption(lang);
  const items=Object.keys(packs).map((category,i)=>filter.locator('option[value="'+category+'"]').textContent().then(label=>assert.equal(label,list[i])));
  await Promise.all(items);
  assert.match((await scene('photo-medieval-market').textContent()).trim(),/\((?:reconstruction|reconstitution|rekonstrukce|реконструкція|Rekonstruktion|reconstrucción)\)$/iu);
 }
 await id('interfaceLanguage').selectOption('cs');
 for(const [k,name] of Object.entries(scenes)){
  const s=scene(k);
  assert.equal((await s.textContent()).trim(),name);
  await s.scrollIntoViewIfNeeded();await s.tap();await p.evaluate(()=>window.ThinkFreelyRealistic.readyFor(state));
  assert.equal(await p.evaluate(()=>state.scene),k);
  // A background render should contain many different pixels; axes have a separate exact check below.
  if(k!=='photo-geometry-coordinates')assert.ok(await p.evaluate(()=>{
   const c=document.querySelector('#canvas').getContext('2d'),colors=new Set();
   for(let x=10;x<900;x+=29)for(let y=10;y<700;y+=29)colors.add(c.getImageData(x,y,1,1).data.join(','));
   return colors.size>50;
  }),k);
 }
 await scene('photo-geometry-coordinates').scrollIntoViewIfNeeded();await scene('photo-geometry-coordinates').tap();await p.evaluate(()=>window.ThinkFreelyRealistic.readyFor(state));
 assert.deepEqual(await p.evaluate(()=>[...document.querySelector('#canvas').getContext('2d').getImageData(480,360,1,1).data]),[22,57,80,255]);
 await id('createToggle').tap();
 const added=[];
 for(const [category,[count,key,filename]] of Object.entries(packs)){
  await filter.selectOption(category);
  assert.equal(await p.locator('.objectGallery [data-photo-preview]').evaluateAll((els,file)=>els.filter(e=>window.ThinkFreelyGalleryCatalogue[e.dataset.photoPreview]?.[4]===file).length,filename),count,category);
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
 assert.equal(json.state.scene,'photo-geometry-coordinates');
 assert.deepEqual(json.state.objects.map(x=>x.kind),added);
 assert.equal((await readFile(await download('saveImage'))).subarray(1,4).toString(),'PNG');
 await p.reload();await id('projectFile').setInputFiles(jsonPath);
 await p.waitForFunction(()=>state.scene==='photo-geometry-coordinates'&&state.objects?.length===5);
 assert.deepEqual(errors,[]);
 console.log('PASS five subject collections (104 objects), five scenes, all six locales, narrow touch layout, movement, resizing, PNG and project restore');
}finally{await browser.close();await rm(tmp,{recursive:true,force:true});}
