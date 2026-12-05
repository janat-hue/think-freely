import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium,webkit}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base=process.env.TF_LIVE_URL||'https://think-freely-create.test/';
const live=!!process.env.TF_LIVE_URL;
const browser=process.env.TF_WEBKIT==='1'?await webkit.launch():await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox',...(live&&process.env.HTTPS_PROXY?['--proxy-server='+process.env.HTTPS_PROXY]:[])]});
async function pageFor(viewport,mobile){
 const c=await browser.newContext({viewport,isMobile:mobile,hasTouch:mobile,ignoreHTTPSErrors:live});
 if(!live)await c.route('**/*',route=>{
  const u=new URL(route.request().url());if(u.protocol==='blob:')return route.continue();if(u.origin!==new URL(base).origin)return route.abort();
  return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))});
 });
 const p=await c.newPage();p.setDefaultTimeout(7500);
 await p.goto(base+'?lang=cs#cell-basics');return [p,c];
}
const snapshot=p=>p.evaluate(()=>{
 const r=document.getElementById('canvas').getBoundingClientRect();
 return {top:r.top,bottom:r.bottom,scroll:scrollY,height:innerHeight};
});
try{
 for(const [width,height] of [[1440,660],[900,560]]){
  const [p,c]=await pageFor({width,height},false);
  assert.equal(await p.locator('#createBoardPreview').isHidden(),true);
  assert.equal(await p.locator('#art').evaluate(e=>getComputedStyle(e).position),'sticky');
  await p.locator('#addObject').scrollIntoViewIfNeeded();
  const r=await snapshot(p);assert.ok(r.scroll>320&&r.top>=0&&r.bottom<=r.height+2,JSON.stringify(r));
  await p.locator('#addObject').click();
  assert.ok(await p.evaluate(()=>state.objects.length>0));
  const after=await snapshot(p);assert.ok(after.top>=0&&after.bottom<=after.height+2,JSON.stringify(after));
  await p.locator('#tellToggle').click();
  assert.equal(await p.locator('body').evaluate(e=>e.classList.contains('create-open')),false);
  assert.equal(await p.locator('body').evaluate(e=>e.classList.contains('story-open')),true);
  await c.close();
 }
 // Use ordinary CSS-pixel iPad portrait widths, with touch input.
 for(const [width,height] of [[740,1024],[744,1133],[768,1024],[810,1080],[820,1180],[1024,768]]){
  const [p,c]=await pageFor({width,height},true);
  const dock=p.locator('#createBoardPreview'),add=p.locator('#addObject');
  assert.equal(await dock.isHidden(),true);
  assert.equal(await p.locator('#art').evaluate(e=>getComputedStyle(e).position),'sticky');
  await p.evaluate(()=>scrollTo(0,0));
  const box=await p.evaluate(()=>{
   const a=document.querySelector('#art').getBoundingClientRect();
   const d=document.querySelector('#drawer').getBoundingClientRect();
   return {artRight:a.right,drawerLeft:d.left,artTop:a.top,drawerTop:d.top};
  });
  assert.ok(box.artRight<=box.drawerLeft&&Math.abs(box.artTop-box.drawerTop)<8,JSON.stringify(box));
  await add.scrollIntoViewIfNeeded();
  const r=await snapshot(p);assert.ok(r.scroll>320&&r.top>=0&&r.bottom<=r.height+2,JSON.stringify(r));
  const before=await p.locator('#canvas').evaluate(e=>e.toDataURL());
  await add.tap();
  await p.waitForFunction(old=>document.querySelector('#canvas').toDataURL()!==old,before);
  assert.equal(await p.evaluate(()=>state.objects.length),1);
  const overflow=await p.evaluate(()=>{
   const root=document.documentElement;
   if(root.scrollWidth<=root.clientWidth)return null;
   return [root.scrollWidth,root.clientWidth,...[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>root.clientWidth+1).slice(0,20).map(e=>[e.id,e.className,e.getBoundingClientRect().right])];
  });
  assert.equal(overflow,null,JSON.stringify(overflow));
  if(width===768){
   // Resizing/split view keeps the same project and returns to a working mobile preview.
   await p.setViewportSize({width:540,height:900});
   await dock.waitFor({state:'visible'});
   await p.waitForFunction(()=>document.querySelector('#createBoardPreview canvas').getContext('2d').getImageData(120,90,1,1).data[3]>0);
   assert.equal(await p.evaluate(()=>state.objects.length),1);
  }
  await p.locator('#tellToggle').tap();
  assert.equal(await p.locator('body').evaluate(e=>e.classList.contains('create-open')),false);
  await c.close();
 }
 for(const [width,height] of [[320,660],[739,850]]){
  const [p,c]=await pageFor({width,height},true);
  const dock=p.locator('#createBoardPreview'),add=p.locator('#addObject');
  assert.equal(await dock.isVisible(),true);
  await add.scrollIntoViewIfNeeded();
  const getBounds=()=>dock.evaluate(e=>{const r=e.getBoundingClientRect();return [r.top,r.bottom,innerHeight];});
  let [top,bottom,v]=await getBounds();assert.ok(top>=0&&bottom<v,[top,bottom,v].join(','));
  const beforehand=await dock.locator('canvas').evaluate(e=>e.toDataURL());
  await add.tap();
  await p.waitForFunction(old=>document.querySelector('#createBoardPreview canvas').toDataURL()!==old,beforehand);
  [top,bottom,v]=await getBounds();assert.ok(top>=0&&bottom<v,[top,bottom,v].join(','));
  assert.ok(await p.evaluate(()=>state.objects.length===1));
  // The unmodified 320px WebKit layout already has 10px of overflow after
  // selecting this long object name. The tablet fix keeps that layout unchanged.
  const extra=await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
  assert.ok(extra<=(process.env.TF_WEBKIT==='1'&&width===320?10:0),String(extra));
  await p.locator('#createBackToBoard').tap();
  assert.equal(await p.evaluate(()=>document.activeElement.id),'canvas');
  await p.waitForFunction(()=>document.getElementById('canvas').getBoundingClientRect().top>=-1);
  await p.locator('#tellToggle').tap();assert.equal(await dock.isHidden(),true);
  await c.close();
 }
 console.log('PASS desktop and iPad-width sticky canvas, touch placement, narrow split view and phone preview, board return, story mode isolated');
}finally{await browser.close();}
