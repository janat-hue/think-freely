import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-gallery.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 for(const width of [393,810,1366]){
  const context=await browser.newContext({viewport:{width,height:900},hasTouch:width<821,isMobile:width<740});
  await context.route('**/*',route=>{
   const u=new URL(route.request().url());
   return u.origin===new URL(base).origin&&route.request().method()==='GET'?route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
  });
  const errors=[],p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));
  const id=name=>p.locator('#'+name);
  await p.goto(base+'?lang=cs#art');
  const bg=id('backgroundToggle'),obj=id('createToggle');
  assert.equal(await bg.innerText(),'Pozadí');assert.equal(await obj.innerText(),'Objekty');
  assert.equal(await id('drawer').isVisible(),false);
  await obj.click();
  assert(await id('objectSearch').isVisible());
  assert.equal(await bg.getAttribute('aria-expanded'),'false');
  assert.equal(await id('backgroundPanel').isVisible(),false);
  const search=await id('objectSearch').boundingBox();
  assert(search.y>=0&&search.y+search.height<=900);
  await id('objectCategory').selectOption('Types of homes');
  await id('objectSearch').fill('hausbot');
  await p.locator('[data-object=photo-housing-houseboat]').click();
  await id('addObject').click();
  assert.equal(await p.evaluate(()=>state.objects.at(-1)?.kind),'photo-housing-houseboat');
  await bg.click();
  assert(await id('solidBackground').isVisible());assert.equal(await id('objectSearch').isVisible(),false);
  await p.locator('[data-scene=grid]').click();
  assert.equal(await p.evaluate(()=>state.scene),'grid');
  assert.equal(await p.evaluate(()=>state.objects.length),1);
  await obj.click();
  assert.equal(await id('objectSearch').inputValue(),'hausbot');
  await id('objectSearch').press('Escape');
  assert.equal(await id('drawer').isVisible(),false);
  assert(await obj.evaluate(e=>document.activeElement===e));
  assert.equal(await obj.getAttribute('aria-expanded'),'false');
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  for(const [lang,b,o] of [['cs','Pozadí','Objekty'],['en','Backgrounds','Objects'],['de','Hintergründe','Objekte'],['fr','Décors','Objets'],['es','Fondos','Objetos'],['uk','Тло','Об’єкти'],['sk','Pozadia','Predmety'],['it','Sfondi','Oggetti']]){
   await id('interfaceLanguage').selectOption(lang);
   assert.equal(await bg.innerText(),b);
   assert.equal(await obj.innerText(),o);
   assert.equal(await id('backgroundHeading').textContent(),b);
   assert.equal(await id('objectsHeading').textContent(),o);
   for(const role of ['pupil','teacher','family']){
    const copy=await p.locator('[data-usage-tip='+role+']').textContent();
    assert(copy.includes(o)&&copy.includes(b.slice(0,-1)),lang+' '+role);
   }
  }
  await p.goto(base+'?lang=cs&maps=1');
  assert(await p.locator('#school-maps[open]').isVisible());
  assert.equal(await id('backgroundPanel').isVisible(),true);
  assert.equal(await id('createPanel').isVisible(),false);
  assert.deepEqual(errors,[]);
  await context.close();
 }
 console.log('PASS independent backgrounds/objects, eight UI languages and role guides, three layouts, housing placement, state preserved, map deep link, keyboard focus');
}finally{await browser.close();}
