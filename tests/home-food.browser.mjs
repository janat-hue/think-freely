import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-home-food.test/';
const home=['photo-kitchen','photo-garden','photo-winter-scene','photo-bedroom','photo-bathroom'];
const atlases={'Food & drink':'food.webp','Kitchen & cooking':'kitchen.webp','My room':'bedroom.webp','Bathroom':'bathroom.webp','Winter':'daily-winter.webp'};
const langs={cs:['Kuchyň (realistická)','Jídlo a pití','rohlík'],en:['Kitchen (realistic)','Food & drink','Czech bread roll'],uk:['Кухня (реалістична)','Їжа й напої','чеський рогалик'],fr:['Cuisine (réaliste)','Aliments et boissons','petit pain tchèque'],de:['Küche (realistisch)','Essen und Trinken','Hörnchen (tschechisches Brötchen)']};
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
const tmp=await mkdtemp(join(tmpdir(),'tf-food-test-'));
try{
 const ctx=await b.newContext({hasTouch:true,isMobile:true,viewport:{width:393,height:852},acceptDownloads:true});
 const requests=[],errors=[];
 await ctx.route('**/*',route=>{
  const u=new URL(route.request().url());if(u.origin!==new URL(base).origin)return route.abort();
  requests.push(u.pathname);
  return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))});
 });
 const p=await ctx.newPage();p.setDefaultTimeout(9000);p.on('pageerror',err=>errors.push(err.message));
 await p.goto(base+'?lang=cs');
 const id=name=>p.locator('#'+name);
 const tile=kind=>p.locator('.objectGallery [data-object="'+kind+'"]');
 assert.ok(!requests.some(x=>x.endsWith('/food.webp')),'food atlas not fetched before use');
 await id('createToggle').click();
 for(const [category,file] of Object.entries(atlases)){
  await id('objectCategory').selectOption(category);
  assert.equal(await p.locator('.objectGallery [data-photo-preview]').evaluateAll((els,filename)=>els.filter(e=>window.ThinkFreelyGalleryCatalogue[e.dataset.photoPreview]?.[4]===filename).length,file),file==='food.webp'?23:24,category);
 }
 await id('backgroundToggle').click();
 for(const s of home){
  const button=p.locator('.scenes button[data-scene="'+s+'"]');
  await button.click();
  await p.evaluate(()=>window.ThinkFreelyRealistic.readyFor(state));
  assert.equal(await p.evaluate(()=>state.scene),s);
  assert.ok(await p.evaluate(()=>{
   const c=document.getElementById('canvas').getContext('2d');let unique=new Set();
   for(let y=60;y<650;y+=95)for(let x=45;x<900;x+=85)unique.add(c.getImageData(x,y,1,1).data.join(','));
   return unique.size>35;
  }),s+' rendered as an image, not just fallback');
 }
 await p.locator('.scenes [data-scene="photo-kitchen"]').click();
 await id('createToggle').click();
 for(const [lang,[name,food,roll]] of Object.entries(langs)){
   await id('interfaceLanguage').selectOption(lang);
   await id('objectCategory').selectOption('Food & drink');
   assert.equal(await id('objectCategory').locator('option[value="Food & drink"]').textContent(),food);
   assert.equal(await tile('photo-food-czech-roll').getAttribute('aria-label'),roll);
   assert.equal((await p.locator('.scenes [data-scene="photo-kitchen"]').innerText()).trim(),name);
 }
 await id('interfaceLanguage').selectOption('cs');
 await id('objectSearch').fill('rohlik');
 assert.equal(await p.locator('.objectGallery button').count(),1);
 await tile('photo-food-czech-roll').click();
 await id('addObject').click();
 await id('objectSearch').fill('');
 await id('objectCategory').selectOption('Kitchen & cooking');
 await id('objectSearch').fill('mycka');
 await tile('photo-kitchen-dishwasher').click();
 await id('addObject').click();
 assert.deepEqual(await p.evaluate(()=>state.objects.map(item=>item.kind)),['photo-food-czech-roll','photo-kitchen-dishwasher']);
 const x=await p.evaluate(()=>objectPoint(state.objects[1])[0]);
 await id('canvas').press('ArrowRight');
 assert.ok(await p.evaluate(()=>objectPoint(state.objects[1])[0])>x,'real item can move independently');
 await id('closeDrawer').click();
 await id('shareToggle').click();
 const expectDownload=async control=>{
  const [d]=await Promise.all([p.waitForEvent('download'),id(control).click()]);
  const path=join(tmp,d.suggestedFilename());await d.saveAs(path);return path;
 };
 await p.locator('#sharePanel details').filter({has:id('saveProject')}).locator('summary').click();
 const jsonPath=await expectDownload('saveProject'),json=JSON.parse(await readFile(jsonPath,'utf8'));
 assert.equal(json.state.scene,'photo-kitchen');
 assert.deepEqual(json.state.objects.map(x=>x.kind),['photo-food-czech-roll','photo-kitchen-dishwasher']);
 const png=await readFile(await expectDownload('saveImage'));assert.ok(png.length>120000);assert.equal(png.subarray(1,4).toString(),'PNG');
 await p.reload();
 await id('projectFile').setInputFiles(jsonPath);
 await p.waitForFunction(()=>state.scene==='photo-kitchen'&&state.objects.length===2);
 assert.deepEqual(errors,[]);
 console.log('PASS five realistic scenes and independent objects, five languages, food search, project export/reopen and PNG, mobile viewport');
}finally{await b.close();await rm(tmp,{recursive:true,force:true});}
