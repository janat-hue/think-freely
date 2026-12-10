import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-welcome.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
async function open(suffix,opts={}){
 const context=await browser.newContext({viewport:{width:360,height:800},hasTouch:true,isMobile:true,...opts});
 const requests=[];
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());requests.push(u.href);
  return u.origin===new URL(base).origin&&route.request().method()==='GET'?route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(base+suffix);
 return {p,context,requests,errors};
}
try{
 const {p,context,requests,errors}=await open('?lang=cs');
 const id=name=>p.locator('#'+name);
 assert.equal(await id('welcome-question').textContent(),'Jak se dnes máš?');
 assert.match(await id('welcome-intro').textContent(),/Pomerančový závodník.*nápadů/);
 assert.match(await p.locator('.welcome-osr-note').textContent(),/Your OSR is up and running.*jeden nápad za zatáčku/);
 assert.equal(await p.locator('header #settingsToggle').isVisible(),true);
 assert.equal(await p.locator('header #interfaceLanguage').isVisible(),true);
 assert.equal(await p.locator('header .toptools > button').count(),1);
 assert.equal(await p.locator('header #shareToggle').count(),0);
 assert.match(await id('welcome-avatar').getAttribute('alt'),/Pomerančový závodník/);
 assert.equal(await p.locator('.welcome-osr').textContent(),'OSR');
 assert.equal(await p.locator('.welcome-osr').getAttribute('title'),'Orange Snailracer');
 assert.equal(await id('tf-welcome-board-tools').locator('#shareToggle').isVisible(),true);
 await p.locator('[data-welcome-mood="2"]').tap();
 assert.equal(await id('welcome-answer').textContent(),'Nemusíš nic vysvětlovat.');
 assert.equal(await id('welcome-answer').evaluate(e=>e===document.activeElement),true);
 assert.equal(await p.locator('#welcome-response .welcome-idea:visible').count(),3);
 const first=new URL(await id('welcome-play').getAttribute('href')).searchParams.get('example');
 assert.ok(['talking-dog','object-remix','market'].includes(first));
 for(const [lang,hi] of Object.entries({cs:'Ahoj!',en:'Hi!',uk:'Привіт!',de:'Hallo!',fr:'Salut !',es:'¡Hola!',sk:'Ahoj!',it:'Ciao!'})){
  await id('interfaceLanguage').selectOption(lang);
  assert.equal(await id('welcome-heading').textContent(),hi);
  if(lang==='en')assert.match(await id('welcome-intro').textContent(),/Orange Snailracer/);
  if(lang==='en')assert.match(await id('welcome-osr-motto').textContent(),/one idea per bend/);
  assert.equal(await id('welcome-response').isVisible(),true);
  assert.equal(new URL(await id('welcome-calm').getAttribute('href')).searchParams.get('lang'),lang);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true);
 }
 await id('interfaceLanguage').selectOption('cs');
 assert.deepEqual(await p.evaluate(()=>Object.keys(sessionStorage)),['think-freely-welcome-example']);
 assert.ok(!requests.some(r=>r.includes('mood=')));
 await p.screenshot({path:'/tmp/tf-welcome-ideas-mobile.png'});
 await id('welcome-back').press('Enter');
 assert.equal(await id('welcome-checkin').isVisible(),true);
 await p.screenshot({path:'/tmp/tf-welcome-moods-mobile.png'});
 await p.reload();
 assert.equal(await id('welcome-checkin').isVisible(),true);
 await p.getByRole('button',{name:'Dobře',exact:true}).tap();
 const second=new URL(await id('welcome-play').getAttribute('href')).searchParams.get('example');
 assert.notEqual(first,second,'a new opening in the same tab rotates the suggestion');
 await id('welcome-listen').tap();
 assert.equal(await id('tf-welcome').isVisible(),false);
 assert.equal(await id('createPanel').isVisible(),true);
 assert.equal(await id('galleryListenLanguage').isVisible(),true);
 await p.goto(base+'?lang=cs');
 await id('welcome-skip').tap();
 assert.equal(await id('tf-welcome').isVisible(),false);
 assert.equal(await p.locator('header #shareToggle').isVisible(),true);
 assert.equal(await id('art').isVisible(),true);
 await p.goto(base+'?lang=cs');
 await p.getByRole('button',{name:'Dobře',exact:true}).tap();
 await Promise.all([p.waitForURL(u=>u.searchParams.has('example')),id('welcome-play').tap()]);
 assert.equal(await id('tf-welcome').isVisible(),false,'the suggestion opens directly on the editable board');
 assert.ok(new URL(p.url()).searchParams.has('example'));
 await p.goto(base+'?lang=cs#step-guides-cs');
 assert.equal(await id('tf-welcome').isVisible(),false);
 assert.equal(await id('step-guides-cs').getAttribute('open'),'');
 assert.deepEqual(errors,[]);
 await context.close();

 const plain=await open('?lang=en',{javaScriptEnabled:false});
 assert.equal(await plain.p.locator('#tf-welcome').isVisible(),false);
 assert.equal(await plain.p.locator('#art').isVisible(),true);
 await plain.context.close();
 console.log('PASS welcome response, rotating suggestions, eight languages, voluntary skip, gallery, direct examples and accessible fallback');
}finally{await browser.close();}
