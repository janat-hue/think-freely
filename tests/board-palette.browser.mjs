import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-orange.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
const luminance=rgb=>rgb.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+[.2126,.7152,.0722][i]*v,0);
function ratio(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
try{
 const ctx=await browser.newContext({viewport:{width:393,height:852},hasTouch:true,isMobile:true});
 await ctx.route('**/*',route=>{
  const u=new URL(route.request().url());
  return u.origin===new URL(base).origin&&route.request().method()==='GET'?route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(base+'?lang=cs');
 const id=name=>p.locator('#'+name);
 await id('welcome-skip').tap();
 const palette=()=>p.evaluate(()=>{
  const get=(id,attr)=>getComputedStyle(document.getElementById(id))[attr];
  return {body:getComputedStyle(document.body).backgroundColor,mat:get('stage','backgroundColor'),canvas:get('canvas','backgroundColor'),ink:getComputedStyle(document.body).color,accent:get('tellToggle','backgroundColor'),button:get('tellToggle','color')};
 });
 const c=await palette();
 const rgb=s=>s.match(/\d+/g).map(Number);
 assert.deepEqual(c,{body:'rgb(255, 241, 229)',mat:'rgb(233, 236, 223)',canvas:'rgb(255, 255, 255)',ink:'rgb(50, 39, 31)',accent:'rgb(245, 209, 179)',button:'rgb(59, 38, 25)'});
 const wash=await p.evaluate(()=>[
  getComputedStyle(document.body).backgroundImage,
  getComputedStyle(document.getElementById('stage')).backgroundImage
 ]);
 for(const backdrop of wash){
  assert.match(backdrop,/linear-gradient/);
  assert.match(backdrop,/rgb\(220, 236, 224\)/);
  assert.match(backdrop,/rgb\(249, 227, 205\)/);
 }
 assert.equal(wash[0],wash[1]);
 for(const tint of [[220,236,224],[252,249,240],[249,227,205]])assert.ok(ratio(tint,rgb(c.ink))>=4.5);
 assert.ok(ratio(rgb(c.body),rgb(c.ink))>=4.5);
 assert.ok(ratio(rgb(c.accent),rgb(c.button))>=4.5);
 for(const name of ['backgroundToggle','createToggle','projectToggle']){
  const visual=await id(name).evaluate(e=>{
   const style=getComputedStyle(e);
   return {fill:style.backgroundColor,text:style.color,border:style.borderTopWidth,weight:Number(style.fontWeight)};
  });
  assert.equal(visual.fill,'rgb(220, 236, 224)');
  assert.equal(visual.text,'rgb(36, 72, 60)');
  assert.equal(visual.border,'2px');
  assert.ok(visual.weight>=700);
  assert.ok(ratio(rgb(visual.fill),rgb(visual.text))>=4.5);
 }
 await id('projectToggle').tap();
 assert.equal(await id('projectToggle').getAttribute('aria-expanded'),'true');
 assert.equal(await id('projectQuickPanel').isVisible(),true);
 await id('projectToggle').tap();
 await id('createToggle').tap();
 assert.equal(await id('createPanel').isVisible(),true);
 assert.equal(await id('createToggle').getAttribute('aria-expanded'),'true');
 await id('createToggle').tap();

 await p.screenshot({path:'/tmp/tf-soft-orange-board.png'});
 await id('settingsToggle').tap();
 await id('contrast').check();
 const high=await palette();
 assert.equal(high.body,'rgb(255, 255, 255)');
 assert.equal(high.mat,'rgb(170, 170, 170)');
 assert.equal(await p.evaluate(()=>getComputedStyle(document.body).backgroundImage),'none');
 assert.equal(await p.evaluate(()=>getComputedStyle(document.getElementById('stage')).backgroundImage),'none');
 assert.equal(high.canvas,'rgb(255, 255, 255)');
 assert.equal(high.accent,'rgb(238, 238, 238)');
 assert.equal(high.button,'rgb(0, 0, 0)');
 assert.equal(await id('projectToggle').evaluate(e=>getComputedStyle(e).color),'rgb(0, 0, 0)');
 assert.deepEqual(errors,[]);
 console.log('PASS orange-sage board chrome, unchanged white canvas and independent high contrast');
}finally{await browser.close();}
