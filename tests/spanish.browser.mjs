import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-spanish.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:393,height:852},hasTouch:true,isMobile:true});
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  return u.origin===new URL(base).origin ? route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const p=await context.newPage(),errors=[];
 p.on('pageerror',err=>errors.push(err.message));p.setDefaultTimeout(7500);
 await p.goto(base+'?lang=es');
 const id=name=>p.locator('#'+name);
 assert.equal(await p.locator('html').getAttribute('lang'),'es');
 assert.equal(await id('interfaceLanguage').inputValue(),'es');
 assert.equal(await id('tellToggle').innerText(),'Escribe o habla');
 assert.equal(await id('dataPrivacyLink').locator('span').first().textContent(),'Datos y privacidad');
 assert.equal(await id('openWordCloud').innerText(),'Nube de palabras');
 await p.locator('#first-lesson > summary').tap();
 assert.equal(await p.locator('#boardHelp .dogStartPreview strong').textContent(),'Cuando el perro habla');
 assert.match(await p.locator('#boardHelp .dogStartPreview p').textContent(),/^Toca un bocadillo/);
 await p.locator('#first-lesson > summary').tap();
 await id('tellToggle').tap();
 await p.locator('#supportDetails summary').tap();
 const support=id('support');
 for(const level of ['a1','a2','b1','b2','c1']){
  await id('supportLevel').selectOption(level);
  for(const [focus,selector] of [['Describe','button'],['Actions & feelings','button'],['Sentence starters & questions','button'],['Examples','.supportExample']]){
   await id('languageFocus').selectOption(focus);
   assert.ok(await support.locator('[lang=es] '+selector).count()>=4,level+' '+focus);
   assert.equal(await support.locator('[lang=en]').count(),0);
  }
 }
 await id('supportLevel').selectOption('a1');
 await id('languageFocus').selectOption('Sentence starters & questions');
 await id('story').fill('Mi historia.');
 await support.getByRole('button',{name:'Veo …',exact:true}).tap();
 const story=await id('story').inputValue();
 assert.match(story,/Mi historia\. Veo …/);
 await p.locator('#picturePrompts > summary').tap();
 for(const level of ['a1','a2','b1','b2','c1']){
  await id('picturePromptLevel').selectOption(level);
  for(const purpose of ['describe','story','respond']){
   await id('picturePromptPurpose').selectOption(purpose);
   assert.equal(await p.locator('#picturePrompts ul[lang=es] li').count(),3);
  }
 }
 await id('picturePromptLevel').selectOption('a1');await id('picturePromptPurpose').selectOption('describe');
 assert.equal(await p.locator('#picturePrompts li').first().textContent(),'¿Qué ves? Nombra tres cosas.');
 await id('closeDrawer').tap();
 await id('createToggle').tap();
 await id('objectSearch').fill('lavavajillas');
 assert.ok(await p.getByRole('button',{name:'Lavavajillas',exact:true}).isVisible());
 await id('objectSearch').fill('');
 await id('sceneWordsInput').fill('Una rana al lado de una tienda de campaña en un estanque');
 await p.getByRole('button',{name:'Crea una escena',exact:false}).count().then(async n=>{
  const b=p.locator('#sceneWordsInput').locator('..').getByRole('button');await b.click();
 });
 assert.equal(await p.evaluate(()=>state.scene),'pond');
 assert.ok((await p.evaluate(()=>state.objects.map(x=>x.kind))).includes('frog'));
 assert.equal(await id('story').inputValue(),story);
 await id('interfaceLanguage').selectOption('de');assert.equal(await id('story').inputValue(),story);
 assert.ok(await support.locator('[lang=de]').count());
 await id('interfaceLanguage').selectOption('uk');assert.ok(await support.locator('[lang=en]').count());
 await id('interfaceLanguage').selectOption('es');
 assert.equal(await id('story').inputValue(),story);
 await id('sharedRoomToggle').click();
 assert.match(await id('sharedRoomPanel').innerText(),/código/i);
 await id('mediaToggle').click();
 assert.match(await id('mediaPanel').innerText(),/PDF/);
 const [privacy]=await Promise.all([p.waitForEvent('popup'),id('dataPrivacyLink').click()]);await privacy.waitForLoadState('domcontentloaded');
 assert.equal(await privacy.locator('h1').textContent(),'Datos y privacidad');assert.deepEqual((await privacy.locator('nav a').evaluateAll(nodes=>nodes.map(node=>node.hreflang))).sort(),['cs','de','en','es','fr','it','sk','uk']);
 assert.equal(await privacy.locator('html').getAttribute('lang'),'es');await privacy.close();
 const [wordCloud]=await Promise.all([p.waitForEvent('popup'),id('openWordCloud').click()]);await wordCloud.waitForLoadState('domcontentloaded');
 await wordCloud.locator('html[lang=es]').waitFor();assert.match(await wordCloud.title(),/Nube de palabras/);assert.equal(await wordCloud.locator('#lang').inputValue(),'es');
 assert.deepEqual(errors,[]);
 console.log('PASS Spanish interface, all practice levels and picture prompts, preserved drafts, gallery and word scenes, rooms, PDF, privacy and Word Cloud');
} finally { await browser.close(); }
