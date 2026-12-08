import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-sk-it-animation.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:393,height:852},hasTouch:true,isMobile:true});
 const errors=[];
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  return u.origin===new URL(base).origin&&route.request().method()==='GET'?route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));
 for(const [lang,one,all,move,stop,choose] of [
  ['sk','Rozhýbať predmet','Rozhýbať všetko','Presuň sem','Zastaviť pohyb','Vyber cieľ'],
  ['it','Anima un oggetto','Anima tutto','Sposta fin qui','Ferma il movimento','Tocca il punto']
 ]){
  await p.goto(base+'?lang='+lang+'&example=market');
  const id=name=>p.locator('#'+name);
  await id('oceanMotionOne').waitFor();
  assert.equal(await id('oceanMotionOne').innerText(),one);
  assert.equal(await id('oceanMotion').innerText(),all);
  await id('oceanMotion').tap();
  await id('oceanMotionPreview').waitFor({state:'visible'});
  assert.equal(await id('oceanMotion').innerText(),stop);
  await id('oceanMotion').tap();
  await id('oceanMotionPreview').waitFor({state:'hidden'});
  const canvas=id('canvas');
  await canvas.scrollIntoViewIfNeeded();
  const b=await canvas.boundingBox();
  await p.touchscreen.tap(b.x+b.width*300/960,b.y+b.height*368/720);
  await id('oceanMotionGo').waitFor();
  assert.equal(await id('oceanMotionGo').innerText(),move);
  await id('oceanMotionGo').tap();
  assert.match(await id('oceanMotionHint').innerText(),new RegExp(choose));
  await canvas.press('ArrowRight');await canvas.press('Enter');
  await p.waitForFunction(()=>state.objects[0].x>315);
  assert.ok(Math.abs((await p.evaluate(()=>state.objects[0].x))-336)<5);
  await id('undo').tap();
  assert.equal(await p.evaluate(()=>state.objects[0].x),300);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 }
 assert.deepEqual(errors,[]);
 console.log('PASS Slovak and Italian animation labels, playback/stop, keyboard destination, undo, mobile layout');
} finally { await browser.close(); }
