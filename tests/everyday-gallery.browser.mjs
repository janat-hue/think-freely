import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-everyday.test/';
const packs={
 'Birds':['birds','photo-birds-robin'],
 'Vehicles':['transit','photo-transit-tram'],
 'Devices & appliances':['appliances','photo-appliances-smartphone'],
 'Shops & services':['services','photo-services-post-office']
};
const labels={
 cs:['Ptáci','Dopravní prostředky','Technika a spotřebiče','Obchody a služby','Pošta'],
 en:['Birds','Vehicles','Devices & appliances','Shops & services','Post office'],
 uk:['Птахи','Транспортні засоби','Техніка й побутові прилади','Магазини й послуги','Пошта'],
 fr:['Oiseaux','Véhicules','Appareils et électroménager','Commerces et services','Bureau de poste'],
 de:['Vögel','Fahrzeuge','Technik und Haushaltsgeräte','Geschäfte und Dienstleistungen','Postfiliale'],
 es:['Aves','Vehículos','Tecnología y electrodomésticos','Comercios y servicios','Oficina de correos']
};
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
const tmp=await mkdtemp(join(tmpdir(),'tf-everyday-test-'));
try{
 const ctx=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:393,height:852},acceptDownloads:true});
 const requests=[],errors=[];
 await ctx.route('**/*',route=>{
  const u=new URL(route.request().url());if(u.origin!==new URL(base).origin)return route.abort();
  requests.push(u.pathname);
  return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))});
 });
 const page=await ctx.newPage(),id=name=>page.locator('#'+name);
 page.on('pageerror',err=>errors.push(err.message));page.setDefaultTimeout(8000);
 const category=id('objectCategory'),search=id('objectSearch');
 const tile=key=>page.locator('.objectGallery [data-object="'+key+'"]');
 await page.goto(base+'?lang=cs');
 assert.ok(!requests.some(path=>Object.values(packs).some(([p])=>path.endsWith('/'+p+'-objects.webp'))),'No new atlas loaded before opening gallery');
 await id('createToggle').tap();
 for(const [lang,p] of Object.entries(labels)){
  await id('interfaceLanguage').selectOption(lang);
  for(const [n,[key,[name,obj]]] of Object.entries(packs).entries()){
   await category.selectOption(key);
   assert.equal(await category.locator('option[value="'+key+'"]').textContent(),p[n]);
   assert.equal(await page.locator('.objectGallery [data-photo-preview]').evaluateAll((els,filename)=>
    els.filter(e=>window.ThinkFreelyGalleryCatalogue[e.dataset.photoPreview]?.[4]===filename).length,name+'-objects.webp'),20,key);
   if(key==='Shops & services')assert.equal(await tile(obj).getAttribute('aria-label'),p[4]);
  }
 }
 await id('interfaceLanguage').selectOption('cs');
 await category.selectOption('');
 for(const [query,obj] of [['wc','photo-bath-toilet'],['mobil','photo-appliances-smartphone'],['vysavac','photo-appliances-canister-vacuum'],['posta','photo-services-post-office'],['nemocnice','photo-services-hospital']]){
  await search.fill(query);
  assert.ok(await tile(obj).isVisible(),query);
 }
 await search.fill('');
 await id('backgroundToggle').tap();
 await page.locator('.scenes [data-scene="photo-town"]').click();
 await id('createToggle').tap();
 const saved=[];
 for(const [categoryName,[file,key]] of Object.entries(packs)){
  await category.selectOption(categoryName);
  await tile(key).tap();
  await id('addObject').tap();saved.push(key);
  await page.evaluate(()=>window.ThinkFreelyRealistic.readyFor(state));
  const preview=tile(key).locator('canvas');
  await preview.scrollIntoViewIfNeeded();
  await page.waitForFunction(k=>{
   const c=document.querySelector('canvas[data-photo-preview="'+k+'"]');
   return c&&Array.from(c.getContext('2d').getImageData(0,0,c.width,c.height).data).some((v,i)=>i%4===3&&v>0);
  },key);
  assert.ok(requests.some(p=>p.endsWith('/'+file+'-objects.webp')),file);
 }
 assert.deepEqual(await page.evaluate(()=>state.objects.map(x=>x.kind)),saved);
 const lastIndex=saved.length-1, x=await page.evaluate(i=>objectPoint(state.objects[i])[0],lastIndex);
 await id('canvas').press('ArrowRight');
 assert.ok(await page.evaluate(i=>objectPoint(state.objects[i])[0],lastIndex)>x,'move independently');
 await id('closeDrawer').tap();
 await id('shareToggle').tap();
 await page.locator('#sharePanel details').filter({has:id('saveProject')}).locator('summary').tap();
 const download=async button=>{
  const [d]=await Promise.all([page.waitForEvent('download'),id(button).tap()]);
  const path=join(tmp,d.suggestedFilename());await d.saveAs(path);return path;
 };
 const jsonPath=await download('saveProject');
 const data=JSON.parse(await readFile(jsonPath,'utf8'));
 assert.equal(data.state.scene,'photo-town');
 assert.deepEqual(data.state.objects.map(x=>x.kind),saved);
 assert.equal((await readFile(await download('saveImage'))).subarray(1,4).toString(),'PNG');
 await page.reload();
 await id('projectFile').setInputFiles(jsonPath);
 await page.waitForFunction(n=>state.objects.length===n,saved.length);
 assert.deepEqual(await page.evaluate(()=>state.objects.map(x=>x.kind)),saved);
 assert.deepEqual(errors,[]);
 console.log('PASS 4 new packs, all 6 languages, search aliases, live canvases and movable objects, PNG export and project restore');
}finally{await browser.close();await rm(tmp,{recursive:true,force:true});}
