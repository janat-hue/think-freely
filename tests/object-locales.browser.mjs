import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-objects.test/';
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox']});
const errors=[];
try{
 const page=await b.newPage({viewport:{width:1290,height:950}});
 page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(7500);
 await page.route('**/*',route=>{
  const u=new URL(route.request().url());
  if(u.origin!==new URL(base).origin)return route.abort();
  return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))});
 });
 await page.goto(base+'?lang=fr');
 await page.locator('#createToggle').click();
 const gallery=page.locator('.objectGallery');
 const tile=id=>gallery.locator('[data-object="'+id+'"]');
 assert.ok(await gallery.locator('button').count()>=529);
 assert.equal(await tile('child').getAttribute('aria-label'),'Enfant');
 assert.equal(await page.locator('#objectCategory option').first().textContent(),'Toutes les catégories');
 assert.equal(await page.locator('#object optgroup').first().getAttribute('label'),'Personnages');
 await page.locator('#objectSearch').fill('perce neige'.replace(' ','-'));
 assert.equal(await tile('spring-snowdrop').count(),1);
 await page.locator('#objectSearch').fill('canape');
 assert.equal(await tile('sofa').count(),1);
 await page.locator('#objectSearch').fill('rabbit');
 assert.equal(await tile('rabbit').count(),1,'English search remains available');
 await page.locator('#objectSearch').fill('');
 await tile('child').click();
 await page.locator('#addObject').click();
 assert.match(await page.locator('#placedObject option').first().textContent(),/^Enfant/);
 const initial=await page.evaluate(()=>JSON.stringify(state));
 const box=page.locator('#sceneWordsInput');
 for(const [lang,prompt,title,category,child,result] of [
  ['fr','Un lapin sous un arbre dans la forêt','Créer une scène','Animaux','Enfant','Ajout : Forêt, Lapin, Arbre'],
  ['cs','Králík pod stromem v lese','Sestav scénu','Zvířata','Dítě','Přidáno: Les, Králík, Strom'],
  ['uk','Кролик під деревом у лісі','Створи сцену','Тварини','Дитина','Додано: Ліс, Кролик, Дерево'],
  ['de','Ein Hase unter einem Baum im Wald','Szene bauen','Tiere','Kind','Hinzugefügt: Wald, Kaninchen, Baum'],
  ['en','A rabbit under a tree in the forest','Build a scene','Animals','Child','Added: Forest, Rabbit, Tree']
 ]){
  await page.locator('#interfaceLanguage').selectOption(lang);
  assert.equal(await tile('child').getAttribute('aria-label'),child);
  assert.equal(await page.locator('#objectCategory option[value="Animals"]').textContent(),category);
  assert.match(await page.locator('#placedObject option').first().textContent(),new RegExp('^'+child));
  assert.equal(await page.evaluate(()=>JSON.stringify(state)),initial,'language switch does not alter artwork');
  await box.fill(prompt);
  await page.getByRole('button',{name:title,exact:true}).click();
  assert.equal(await box.inputValue(),prompt);
  assert.ok((await page.locator('#wordCreateTitle').locator('..').getByRole('status').innerText()).startsWith(result));
  assert.deepEqual(await page.evaluate(()=>[state.scene,state.objects.slice(1).map(o=>o.kind)]),['forest',['rabbit','tree']]);
  await page.locator('#undo').click();
 }
 assert.deepEqual(errors,[]);
 console.log('PASS catalogue objects; localized gallery/filter/placed labels; FR, CS, UK, DE and EN prompts build the right scene and can be undone');
}finally{await b.close()}
