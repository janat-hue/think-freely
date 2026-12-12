import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base=process.env.THINK_FREELY_URL||'https://gallery-language-pair.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:393,height:852},hasTouch:true,isMobile:true});
 await context.addInitScript(()=>{
  const play=HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play=function(){window.lastClip=this;return play.call(this);};
 });
 if(!process.env.THINK_FREELY_URL)await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  return u.origin===new URL(base).origin&&route.request().method()==='GET'?route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(base+'?lang=cs&v=gallery-language-pair-1');
 const id=name=>p.locator('#'+name);
 if(await id('welcomeSkip').isVisible())await id('welcomeSkip').tap();
 await id('createToggle').tap();
 const practice=id('galleryListenLanguage'),support=id('gallerySupportLanguage'),translate=id('galleryTranslationToggle'),word=id('galleryTranslation');
 assert.deepEqual(await practice.locator('option').evaluateAll(nodes=>nodes.map(n=>n.value)),['auto','cs','en','de','fr','es','sk','it','uk']);
 assert.deepEqual(await support.locator('option').evaluateAll(nodes=>nodes.map(n=>n.value)),['none','cs','en','de','fr','es','sk','it','uk']);
 assert.equal(await p.getByRole('combobox',{name:'Co si chci procvičit?'}).count(),1);
 assert.equal(await p.getByRole('combobox',{name:'Jazyk nápovědy'}).count(),1);
 assert.equal(await translate.isVisible(),false);
 for(const width of [320,393,768,1280]){
  await p.setViewportSize({width,height:900});
  assert.ok(await p.evaluate(()=>{
   const pair=document.querySelector('.galleryListenTools'),gallery=document.querySelector('.objectGalleryDetails');
   return pair.nextElementSibling===gallery&&Array.from(pair.querySelectorAll('select')).every(select=>{
    const rect=select.getBoundingClientRect();
    return rect.width>0&&rect.height>=44&&rect.left>=0&&rect.right<=window.innerWidth;
   });
  }), 'visible selectors before the gallery at '+width+'px');
 }
 await p.setViewportSize({width:393,height:852});
 await p.evaluate(()=>document.body.classList.add('contrast'));
 assert.equal(await support.evaluate(el=>getComputedStyle(el.parentElement).backgroundColor),'rgb(255, 255, 255)');
 await p.evaluate(()=>document.body.classList.remove('contrast'));

 await practice.selectOption('en');
 await id('objectCategory').selectOption('Animals');
 await id('object').selectOption('dog');
 assert.equal(await p.locator('.objectGallery [data-object="dog"]').getAttribute('aria-label'),'Dog');
 await support.selectOption('uk');
 assert.equal(await word.isVisible(),false,'translation never appears without a tap');
 await translate.tap();
 assert.equal(await word.textContent(),'Собака');
 assert.equal(await word.locator('strong').getAttribute('lang'),'uk');
 assert.equal(await translate.getAttribute('aria-expanded'),'true');
 assert.equal(await id('galleryPronunciation').getAttribute('aria-label'),'Poslechnout anglicky: Dog');
 await id('galleryPronunciation').tap();
 await p.waitForFunction(()=>window.lastClip?.src.endsWith('/gallery/en/dog.mp3')&&window.lastClip?.currentTime>.08);
 await id('object').selectOption('cat');
 assert.equal(await word.isVisible(),false,'switching objects hides the previous translation');
 await translate.tap();
 assert.notEqual(await word.textContent(),'Собака');
 await id('object').selectOption('dog');
 for(const lang of ['cs','de','fr','es','sk','it','uk']){
  await practice.selectOption(lang);
  const label=await p.evaluate(lang=>window.ThinkFreelyObjectLocales.label('dog','',lang),lang);
  assert.equal(await p.locator('.objectGallery [data-object="dog"]').getAttribute('aria-label'),label);
  assert.ok((await id('galleryPronunciation').getAttribute('aria-label')).endsWith(': '+label));
  assert.equal(await p.evaluate(()=>document.documentElement.lang),'cs');
 }
 assert.equal(await translate.isVisible(),false,'no duplicate translation in the practice language');
 await practice.selectOption('it');await support.selectOption('en');await translate.focus();await p.keyboard.press('Enter');
 assert.equal(await word.textContent(),'Dog');
 assert.equal(await id('practiceLanguage').inputValue(),'auto','Words and sentences keep their own preference');
 await id('interfaceLanguage').selectOption('sk');
 assert.equal(await p.getByRole('combobox',{name:'Jazyk nápovedy'}).count(),1);
 assert.equal(await practice.inputValue(),'it');
 assert.equal(await support.inputValue(),'en');
 await id('addObject').tap();
 assert.equal(await p.evaluate(()=>state.objects.at(-1).kind),'dog');
 assert.deepEqual(errors,[]);
 console.log('PASS 8+8 languages, on-demand translation, audio, object insertion, independent interface and four viewport widths');
}finally{await browser.close();}
