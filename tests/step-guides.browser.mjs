import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {access} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-step-guides.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
async function open(suffix,opts={}){
 const context=await browser.newContext({viewport:{width:360,height:800},hasTouch:true,isMobile:true,...opts});
 const requests=[];
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());requests.push(u.pathname);
  return u.origin===new URL(base).origin&&route.request().method()==='GET'?route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(base+suffix);
 return {p,context,requests,errors};
}
try{
 const {p,context,requests,errors}=await open('?lang=cs#video-guide');
 const start=p.locator('#video-guide');
 assert.equal(await p.locator('#step-guides-cs').getAttribute('open'),'');
 assert.equal(await start.getAttribute('open'),'');
 const slides=start.locator('[data-guide-step]:visible'),back=start.getByRole('button',{name:'← Zpět'}),next=start.getByRole('button',{name:'Další →'});
 assert.equal(await slides.count(),1);
 assert.equal(await back.getAttribute('aria-disabled'),'true');
 assert.equal(await start.getByRole('status').textContent(),'Krok 1 z 7');
 await p.waitForTimeout(300);
 assert.equal(await start.getByRole('status').textContent(),'Krok 1 z 7','does not auto-advance');
 await next.tap();
 assert.equal(await slides.locator('h3').textContent(),'Není to jen trojúhelník…');
 await next.press('ArrowRight');
 assert.equal(await slides.locator('h3').textContent(),'Pomerančový závodník');
 const snail=slides.getByRole('img',{name:'Nakreslený šnek s pomerančem místo ulity.'});
 await snail.scrollIntoViewIfNeeded();
 await p.waitForFunction(()=>document.querySelector('#video-guide [data-guide-step]:not([hidden]) img')?.naturalWidth>0);
 assert.equal(await slides.getByRole('link',{name:'Otevřít šneka na tabuli'}).getAttribute('target'),'_blank');
 await back.tap();
 assert.equal(await start.getByRole('status').textContent(),'Krok 2 z 7');
 while(await next.getAttribute('aria-disabled')!=='true')await next.tap();
 assert.equal(await start.getByRole('status').textContent(),'Krok 7 z 7');
 assert.equal(await slides.count(),1);
 await slides.getByRole('link',{name:'Jak uložit projekt'}).tap();
 await p.waitForFunction(()=>document.getElementById('project-video-guide').open);
 assert.equal(await p.locator('#project-video-guide [data-guide-step]:visible h3').textContent(),'Ulož upravitelný projekt');
 await p.evaluate(()=>{location.hash='tools-video-guide';});
 const tools=p.locator('#tools-video-guide');
 await tools.locator('[data-guide-jump] select').selectOption('4');
 assert.equal(await tools.locator('[data-guide-step]:visible h3').textContent(),'Čti a poslouchej v galerii');
 assert.ok(await p.evaluate(()=>{
  const e=document.querySelector('#tools-video-guide [data-guide-nav]').getBoundingClientRect();
  const b=document.querySelector('#tools-video-guide [data-guide-next]').getBoundingClientRect();
  return e.right<=window.innerWidth&&b.height>=44;
 }),'controls stay readable within a narrow phone viewport');
 assert.equal(await p.locator('[data-step-guide]').count(),8);
 assert.equal(await p.locator('[data-guide-step]').count(),52);
 for (const href of await p.locator('.step-guide-old a').evaluateAll(as=>as.map(a=>a.getAttribute('href'))))await access(root+href);
 for (const src of await p.locator('.step-guide-image').evaluateAll(ns=>ns.map(n=>n.getAttribute('src'))))await access(root+src);
 assert.ok(!requests.some(r=>r.endsWith('.mp4')),'previous videos are not downloaded while reading');
 assert.deepEqual(errors,[]);
 await p.screenshot({path:'/tmp/tf-step-guides-mobile.png'});
 await context.close();

 const english=await open('?lang=en#mp3-guide-en',{viewport:{width:820,height:1180}});
 const mp3=english.p.locator('#mp3-guide-en');
 assert.equal(await english.p.locator('#video-guides-en').getAttribute('open'),'');
 assert.equal(await mp3.getAttribute('open'),'');
 await mp3.getByRole('button',{name:'Next →'}).tap();
 await mp3.getByRole('button',{name:'Next →'}).tap();
 assert.equal(await mp3.locator('[data-guide-step]:visible h3').textContent(),'Download the MP3');
 assert.match(await mp3.locator('[data-guide-step]:visible').textContent(),/Save audio/);
 assert.deepEqual(english.errors,[]);
 await english.context.close();

 const plain=await open('?lang=cs',{javaScriptEnabled:false});
 await plain.p.locator('#stepGuidesTitle').tap();
 const read=plain.p.locator('#step-guides-cs');
 await read.locator(':scope > summary').tap();
 await read.locator('#video-guide > summary').tap();
 assert.equal(await read.locator('#video-guide [data-guide-step]:visible').count(),7);
 assert.equal(await read.locator('#video-guide [data-guide-nav]').isVisible(),false);
 await plain.context.close();
 console.log('PASS 8 readable guides, 52 steps, mobile touch, keyboard, direct links, English and no-JavaScript fallback');
}finally{await browser.close();}
