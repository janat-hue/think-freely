import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readFile} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-l10n.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
const cases={
 en:['Woods','A pale green sky','Top left','No placed objects.', 'Objects:','What can you see?', 'Choose at least one item to share.','Saved versions: 1','Version 1','Visual description:'],
 cs:['Les','Světle zelená obloha','Vlevo nahoře','Na tabuli nejsou žádné objekty.','Objekty:','Co vidíš?','Vyber alespoň jednu položku ke sdílení.','Uložené verze: 1','Verze 1','Popis obrázku:'],
 uk:['Ліс','Блідо-зелене небо','Угорі ліворуч','На дошці немає об’єктів.','Об’єкти:','What can you see?','Вибери принаймні один матеріал, щоб поділитися ним.','Збережено версій: 1','Версія 1','Опис зображення:'],
 fr:['Forêt','Un ciel vert pâle','En haut à gauche','Aucun objet sur le tableau.','Objets :','Qu’est-ce que tu vois','Choisis au moins un élément à partager.','Versions enregistrées : 1','Version 1','Description de l’image :'],
 de:['Wald','Ein hellgrüner Himmel','Oben links','Keine Objekte auf der Tafel.','Objekte:','Was siehst du?','Wähle mindestens einen Inhalt zum Teilen.','Gespeicherte Versionen: 1','Version 1','Bildbeschreibung:']
};
try {
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  return u.origin===new URL(base).origin ? route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(7500);
 await page.goto(base);
 const get=id=>page.locator('#'+id);
 await get('backgroundToggle').tap();
 await page.locator('[data-scene=forest]').tap();
 await get('createToggle').tap();
 assert.match(await get('description').textContent(),/No placed objects/);
 await get('object').selectOption('tree');
 await page.locator('.boardPlacementHelp summary').tap();
 await get('position').selectOption('top-left');await get('addObject').tap();
 await page.locator('#sceneDescription > summary').tap();
 await get('visualNote').fill('Your picture');
 await get('tellToggle').tap();
 await get('story').fill('Object added.');
 await page.locator('#picturePrompts summary').tap();
 await page.locator('#supportDetails summary').tap();
 await get('supportLevel').selectOption('a1');
 const examples=await page.locator('#support [lang=en]').allTextContents();
 const picture=await get('canvas').evaluate(el=>el.toDataURL());
 await get('shareToggle').tap();
 await get('sharePic').uncheck();
 await get('share').tap();
 const snapshot=page.locator('#sharePanel details').filter({has:get('capture')});
 await snapshot.locator('summary').tap();
 await get('capture').tap();
 for(const [lang,[,desc,position,,objects,prompt,share,versions,version,heading]] of Object.entries(cases)){
  await get('interfaceLanguage').selectOption(lang);
  assert.ok((await get('description').textContent()).includes(desc),lang+' background description');
  assert.ok((await get('description').textContent()).includes(objects),lang+' object summary');
  assert.ok((await get('placedObject').locator('option').first().textContent()).includes(position),lang+' object positions');
  assert.equal(await get('shareStatus').textContent(),share);
  assert.equal(await get('versions').textContent(),versions);
  assert.equal(await get('versionChoice').locator('option').first().textContent(),version);
  const prompts=page.locator('#picturePrompts ul');
  assert.equal(await prompts.getAttribute('lang'),lang==='uk'?'en':lang);
  assert.ok((await prompts.textContent()).includes(prompt),lang+' picture prompts');
  if(lang==='de'||lang==='fr'){
   assert.equal(await page.locator('#support [lang=en]').count(),0);
   assert.equal(await page.locator('#support [lang='+lang+']').count(),4);
  }else assert.deepEqual(await page.locator('#support [lang=en]').allTextContents(),examples);
  assert.equal(await get('story').inputValue(),'Object added.');
  assert.equal(await get('visualNote').inputValue(),'Your picture');
  assert.equal(await get('canvas').evaluate(el=>el.toDataURL()),picture);
  const [file]=await Promise.all([page.waitForEvent('download'),get('saveText').tap()]);
  assert.equal(await readFile(await file.path(),'utf8'),'Object added.\n\n'+heading+'\nYour picture');
 }
 assert.deepEqual(errors,[]);
 console.log('PASS five locales: live canvas descriptions and positions, current warnings, version count/options, localized exports, prompts, and unchanged user text/canvas');
} finally { await browser.close(); }
