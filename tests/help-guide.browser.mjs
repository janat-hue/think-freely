import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base=process.env.TF_LIVE_URL||'https://think-freely-help.test/';
const live=!!process.env.TF_LIVE_URL;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox',...(live&&process.env.HTTPS_PROXY?['--proxy-server='+process.env.HTTPS_PROXY]:[])]});
const words={
 en:['How to use Think Freely','historical scenes','outside a bakery','source from the period','circuit','When the dog speaks'],
 cs:['Jak používat Think Freely','dobové scény','před pekárnou','dobovým pramenem','elektrického obvodu','Když pes promluví'],
 uk:['Як користуватися Think Freely','Історичні сцени','біля пекарні','джерелом тієї доби','електричного кола','Коли пес заговорив'],
 fr:['Comment utiliser Think Freely','scènes historiques','devant une boulangerie','source d’époque','circuit électrique','Quand le chien parle'],
 de:['So funktioniert Think Freely','historische Szenen','vor einer Bäckerei','Quelle aus der Zeit','Stromkreis','Wenn der Hund spricht'],
 es:['Cómo usar Think Freely','escenas históricas','delante de una panadería','fuente de la época','circuito eléctrico','Cuando el perro habla'],
};
const subjects={
 en:['Physics','Maths and geometry','Chemistry','Biology','Geography','History','Health and wellbeing','Creative writing: What if your dog spoke?'],
 cs:['Fyzika','Matematika a geometrie','Chemie','Přírodopis','Zeměpis','Dějepis','Výchova ke zdraví','Tvořivé psaní: Co kdyby tvůj pes promluvil?'],
 uk:['Фізика','Математика й геометрія','Хімія','Біологія','Географія','Історія','Здоров’я і добробут','Творче письмо: а що, як твій пес заговорить?'],
 fr:['Physique','Mathématiques et géométrie','Chimie','Biologie','Géographie','Histoire','Santé et bien-être','Écriture créative : et si ton chien parlait ?'],
 de:['Physik','Mathematik und Geometrie','Chemie','Biologie','Geografie','Geschichte','Gesundheit und Wohlbefinden','Kreatives Schreiben: Was wäre, wenn dein Hund sprechen könnte?'],
 es:['Física','Matemáticas y geometría','Química','Biología','Geografía','Historia','Salud y bienestar','Escritura creativa: ¿y si tu perro hablara?'],
};
const motionLabels={
 en:['Animate an object','Move to a spot'],
 cs:['Rozhýbat objekt','Přesuň sem'],
 uk:['Оживити об’єкт','Рух до цілі'],
 fr:['Animer un objet','Aller à un endroit'],
 de:['Ein Objekt animieren','Zum Ziel bewegen'],
 es:['Animar un objeto','Mover a un lugar'],
};
const noteWords={
 en:['illustrated notes','voice comment','picture dictionary'],
 cs:['obrázkové poznámky','hlasový komentář','obrázkový slovníček'],
 uk:['нотатки з малюнками','голосовий коментар','ілюстрований словничок'],
 fr:['notes en images','commentaire oral','dictionnaire illustré'],
 de:['Notizen mit Bildern','gesprochenen Kommentar','Bildwörterbuch'],
 es:['apuntes con dibujos','comentario de voz','diccionario ilustrado'],
};
try{
 const ctx=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:320,height:780},ignoreHTTPSErrors:live});
 if(!live)await ctx.route('**/*',route=>{
  const u=new URL(route.request().url());if(u.origin!==new URL(base).origin)return route.abort();
  return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))});
 });
 const p=await ctx.newPage(),id=n=>p.locator('#'+n);
 p.setDefaultTimeout(9000);
 const errors=[];p.on('pageerror',err=>errors.push(err.message));
 const url=new URL(base);url.searchParams.set('lang','cs');if(live)url.searchParams.set('verify','guide-2');url.hash='first-lesson';
 await p.goto(url.href);
 await id('story').evaluate(e=>e.value='My own story.');
 const original=await p.evaluate(()=>JSON.stringify(state));
 const guide=p.locator('.boardHelp'),lesson=id('first-lesson');
 const text=k=>lesson.locator('[data-lesson="'+k+'"]');
 assert.equal(await lesson.evaluate(el=>el.open),true);
 assert.equal(await guide.evaluate(el=>el.open),false);
 for(const k of ['parentsTitle','teachersTitle','nextTitle']){
  await text(k).scrollIntoViewIfNeeded();
  await text(k).press('Enter');
 }
 const summary=guide.locator(':scope > summary'), quick=guide.locator('.dogStartPreview');
 assert.equal(await quick.isVisible(),false);
 assert.equal(await lesson.locator('.dogStartPreview').count(),0);
 for(const width of [320,393,768,1280]){
  await p.setViewportSize({width,height:800});
  assert.equal(await p.evaluate(()=>{
   const help=document.querySelector('#boardHelp'), stage=document.querySelector('#stage');
   const first=document.querySelector('header').nextElementSibling;
   return first===help && document.querySelectorAll('.boardHelp').length===1
     && help.getBoundingClientRect().bottom<=stage.getBoundingClientRect().top
     && Boolean(help.compareDocumentPosition(stage)&Node.DOCUMENT_POSITION_FOLLOWING);
  }),true,'help is first after the header at '+width+'px');
 }
 await p.setViewportSize({width:320,height:780});
 await summary.press('Enter');
 assert.equal(await quick.isVisible(),true);
 await quick.locator('img').scrollIntoViewIfNeeded();
 await p.waitForFunction(()=>document.querySelector('.dogStartPreview img')?.naturalWidth>0);
 await quick.locator('img').evaluate(img=>img.decode());
 assert.equal(await guide.locator('#boardHelpMore').evaluate(e=>e.open),false);
 await guide.locator('#boardHelpMore > summary').tap();

 for(const [lang,[heading,tools,parents,teachers,pupils,dogTitle]] of Object.entries(words)){
  await id('interfaceLanguage').selectOption(lang);
  assert.equal(await summary.textContent(),heading);
  assert.equal(await quick.locator('strong').textContent(),dogTitle);
  const items=guide.locator('li');assert.equal(await items.count(),4);
  for(const name of motionLabels[lang]) assert.ok((await items.nth(1).innerText()).includes(name),lang+': '+name);
  assert.ok((await items.first().innerText()).includes(tools),lang+' uses guide words');
  for(const [k,q] of [['parents',parents],['teachers',teachers],['next',pupils]]){
   assert.ok(await text(k).isVisible(),lang+': '+k);
   assert.ok((await text(k).textContent()).toLowerCase().includes(q.toLowerCase()),lang+': '+k);
  }
  const destination=new URL(await quick.locator('a').getAttribute('href'),base);
  assert.equal(destination.searchParams.get('lang'),lang);
  assert.equal(destination.searchParams.get('example'),'talking-dog');
  assert.equal(await quick.locator('a').getAttribute('target'),'_blank');
  const [note,voice,dictionary]=noteWords[lang];
  assert.ok((await guide.innerText()).includes(note),lang+' illustrated notes');
  assert.ok((await guide.innerText()).includes(voice),lang+' voice comment');
  assert.ok((await text('next').textContent()).includes(dictionary),lang+' own dictionary');
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth),false,lang+' fits 320px');
  assert.equal(await id('story').inputValue(),'My own story.');
  assert.deepEqual((await id('pupilIdeaList').locator('li strong').allTextContents()).map(x=>x.trim().slice(0,-1)),subjects[lang]);
  assert.match(await id('pupilIdeaList').locator('li').nth(1).textContent(),/3 × 3.+2 × 4/);
  const references=id('pupilIdeaList').getByRole('link');
  assert.equal(await references.count(),2);
  assert.match(await references.nth(0).getAttribute('href'),/openstax.org\/books\/physics\//);
  assert.match(await references.nth(1).getAttribute('href'),/openstax.org\/books\/prealgebra-2e\//);
  assert.equal(await references.nth(0).getAttribute('target'),'_blank');


 }
 await id('interfaceLanguage').selectOption('cs');
 const [board]=await Promise.all([p.waitForEvent('popup'),quick.locator('a').tap()]);
 await board.waitForFunction(()=>state.boardItems?.length===3);
 assert.deepEqual(await board.evaluate(()=>state.boardItems.slice(1).map(it=>it.bubble)),['speech','thought']);
 await board.close();
 await summary.press('Enter');
 assert.equal(await quick.isVisible(),false);
 assert.equal(await p.evaluate(()=>JSON.stringify(state)),original);
 const direct=new URL(url.href);direct.hash='pupil-ideas';
 await p.goto(direct.href);
 assert.equal(await id('pupil-ideas').evaluate(e=>e.open),true);
 assert.equal(await id('first-lesson').evaluate(e=>e.open),true);
 assert.deepEqual(errors,[]);
 console.log('PASS short board guide and pupil, teacher, parent/carer notes in six languages, mobile fit and no artwork changes');
}finally{await browser.close();}
