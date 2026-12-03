/* Run against a local copy: node tests/lasso.browser.mjs. Requires Playwright and Chromium. */
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const launch={headless:true,args:['--no-sandbox']};
if(process.env.CHROMIUM_PATH)launch.executablePath=process.env.CHROMIUM_PATH;
const base=process.env.THINK_FREELY_URL||'http://127.0.0.1:8765/';
const browser=await chromium.launch(launch);
const errors=[];
const point=async(page,x,y)=>{
 const b=await page.locator('#canvas').boundingBox();
 return {x:b.x+x*b.width/960,y:b.y+y*b.height/720};
};
const more=page=>page.locator('.lassoOptions > summary');
const groups=page=>page.evaluate(()=>state.boardItems?.filter(o=>o.type==='ink-group')||[]);
const ink=page=>page.evaluate(()=>state.strokes);
const checkPixel=(page,x,y)=>page.evaluate(([x,y])=>[...ic.getImageData(x,y,1,1).data],[x,y]);
async function mousePath(page,list){
 const [first,...rest]=await Promise.all(list.map(p=>point(page,...p)));
 await page.mouse.move(first.x,first.y);await page.mouse.down();
 for(const p of rest)await page.mouse.move(p.x,p.y,{steps:5});
 await page.mouse.up();
}
async function setUp(context){
 const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',route=>route.request().url().startsWith(base)||route.request().url().startsWith('data:')?route.continue():route.abort());
 await page.goto(base);
 await page.getByRole('button',{name:'Lasso & Move',exact:true}).waitFor();
 return page;
}
const outline=[[135,160],[365,160],[365,270],[135,270],[135,170]];
try{
 const desktop=await browser.newContext({viewport:{width:1280,height:1000},acceptDownloads:true});
 const page=await setUp(desktop);
 await mousePath(page,[[155,210],[345,210]]);
 await mousePath(page,[[175,240],[310,240]]);
 await mousePath(page,[[365,260],[420,260]]); // crosses the selection boundary
 await page.locator('#erase').click();
 await mousePath(page,[[250,185],[250,228]]);
 await page.locator('#pen').click();
 const original=await page.evaluate(()=>ic.getImageData(0,0,W,H).data.toString());
 const previous=await ink(page);
 await page.locator('#lassoTool').click();
 await mousePath(page,outline);
 let found=await groups(page);assert.equal(found.length,1);
 const id=found[0].inkId;
 assert.equal((await ink(page)).filter(s=>s.lassoId===id).length,2);
 assert.equal(await page.evaluate(()=>ic.getImageData(0,0,W,H).data.toString()),original,'selection changes no visible ink');
 assert.equal((await checkPixel(page,250,210))[3],0,'eraser initially cut through the line');
 await page.keyboard.press('ArrowDown');
 let g=(await groups(page))[0];assert.equal(g.y,found[0].y+10);
 assert.equal((await checkPixel(page,250,220))[3],0,'eraser hole moved with the group');
 assert.equal((await checkPixel(page,225,220))[3],255,'the adjacent ink moved and remains visible');
 await mousePath(page,[[225,220],[265,250]]);
 g=(await groups(page))[0];assert.equal(Math.round(g.x-found[0].x),40);assert.equal(Math.round(g.y-found[0].y),40);
 await more(page).click();
 await page.getByRole('button',{name:'Make drawing piece larger'}).click();
 assert.equal((await groups(page))[0].scale,1.2);
 await page.getByRole('button',{name:'Make drawing piece smaller'}).click();
 assert.equal((await groups(page))[0].scale,1);
 await page.getByRole('button',{name:'Rotate',exact:true}).click();
 await page.getByRole('button',{name:'Rotate drawing piece right 15 degrees'}).click();
 assert.equal((await groups(page))[0].rotation,15);
 await page.locator('#lassoColor').evaluate(n=>{n.value='#dc2626';n.dispatchEvent(new Event('change',{bubbles:true}))});
 assert.equal((await groups(page))[0].inkColor,'#dc2626');
 await page.getByRole('button',{name:'Original colours'}).click();
 assert.equal((await groups(page))[0].inkColor,undefined);
 await page.getByRole('button',{name:'Copy',exact:true}).click();
 assert.equal((await groups(page)).length,2);
 await page.locator('#undo').click();assert.equal((await groups(page)).length,1);
 await page.locator('#boardToggle').click();
 await page.locator('#redo').click();
 await page.locator('#boardToggle').click();assert.equal((await groups(page)).length,2);
 // Save and reopen through the existing project file controls.
 await page.locator('#shareToggle').click();
 await page.getByText('Continue another day',{exact:true}).click();
 const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#saveProject').click()]);
 const saved=await download.path();assert.ok(saved);
 await page.locator('#projectFile').setInputFiles(saved);
 await page.waitForFunction(()=>state.boardItems.filter(o=>o.type==='ink-group').length===2);
 assert.equal((await groups(page))[0].rotation,15);
 await page.locator('#shareToggle').click();
 // Legacy projects without new fields still reopen and reproduce their ink.
 await page.locator('#projectFile').setInputFiles({name:'legacy.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({format:'think-freely-2',state:{scene:'blank',objects:[],strokes:previous},versions:[]}))});
 await page.waitForFunction(()=>!state.boardItems?.length);
 assert.equal(await page.evaluate(()=>ic.getImageData(0,0,W,H).data.toString()),original);
 console.log('PASS desktop: lasso, original ink, crossing stroke, eraser, move, resize, rotate, colour, copy, undo/redo, save/reopen, legacy import');
 await desktop.close();

 const mobile=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:2});
 const touch=await setUp(mobile);const cdp=await mobile.newCDPSession(touch);
 touch.setDefaultTimeout(5000);
 await touch.evaluate(()=>{window.touchTrace=[];for(const type of ['pointerdown','pointerup','click','touchcancel'])document.addEventListener(type,e=>window.touchTrace.push([type,e.target.id,e.clientX,e.clientY,mode]),true)});
 const layout=()=>touch.evaluate(()=>{const r=$('canvas').getBoundingClientRect();return [scrollY,r.left,r.top,r.width,r.height]});
 const touchPath=async(list,{reveal=true,steady=false}={})=>{
  if(reveal)await touch.locator('#canvas').scrollIntoViewIfNeeded();
  const before=await layout();
  const points=await Promise.all(list.map(p=>point(touch,...p)));
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[points[0]]});
  for(const p of points.slice(1))await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[p]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  if(steady)assert.deepEqual(await layout(),before,'touch and selection must not shift the canvas or page');
 };
 await touchPath([[150,200],[180,210],[210,200]]);
 await touch.locator('#lassoTool').tap();
 assert.equal(await more(touch).isVisible(),true,JSON.stringify(await touch.evaluate(()=>({mode,trace:window.touchTrace,scrollY,strokes:state.strokes}))));
 await more(touch).tap();
 await touch.locator('#lassoTwoTap').tap();
 await touchPath([[110,155]]);await touchPath([[250,250]]);
 assert.equal((await groups(touch)).length,1,JSON.stringify(await touch.evaluate(()=>({mode,strokes:state.strokes,guide:$('lassoGuide').getAttribute('hidden'),directions:$('lassoDirections').textContent,status:$('status').textContent}))));
 await touch.getByRole('button',{name:'Place drawing piece without dragging'}).tap();
 await touchPath([[450,300]]);
 assert.ok(Math.abs((await groups(touch))[0].x-450)<4);
 await touch.locator('#undo').tap();
 assert.ok(Math.abs((await groups(touch))[0].x-180)<5);
 await touch.locator('#lassoTool').tap();
 await touch.locator('#canvas').scrollIntoViewIfNeeded();
 const cancelled=await point(touch,120,165);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[cancelled]});
 await cdp.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
 assert.equal((await groups(touch)).length,1);
 assert.equal((await ink(touch)).length,1);
 await touch.locator('#pen').tap();
 await touchPath([[425,320],[455,340],[480,320]]);
 await touch.locator('#lassoTool').tap();
 await touchPath([[392,292],[510,292],[510,378],[392,378],[392,302]],{steady:true});
 assert.equal((await groups(touch)).length,2);
 assert.equal(await touch.locator('#lassoDirections').innerText(),'Drag to move');
 const frame=touch.locator('.selectionFrame');assert.equal(await frame.isVisible(),true);
 assert.equal(await touch.locator('#resizeHandle').isVisible(),false);
 const frameBox=await frame.boundingBox();
 assert.ok(frameBox.width>=44&&frameBox.height>=44);
 const originalMobile=(await groups(touch))[1];
 await touchPath([[originalMobile.x,originalMobile.y],[originalMobile.x+45,originalMobile.y-30],[originalMobile.x+125,originalMobile.y-94]],{reveal:false,steady:true});
 const moved=(await groups(touch))[1];
 assert.ok(Math.abs(moved.x-originalMobile.x-125)<5&&Math.abs(moved.y-originalMobile.y+94)<5);
 assert.equal(await more(touch).innerText(),'Edit drawing piece');
 await touch.locator('#createToggle').tap();
 await touch.locator('#object').selectOption('person');
 await touch.locator('#addObject').tap();
 await touch.locator('#lassoTool').tap();
 // A pre-made person can be grabbed directly instead of being circled.
 await touchPath([[480,360],[560,350],[650,325]],{steady:true});
 assert.ok(Math.abs(await touch.evaluate(()=>state.objects.at(-1).x)-650)<5);
 // A swipe on the page outside the board still scrolls normally.
 await touch.evaluate(()=>window.scrollTo(0,0));
 const margin=await touch.evaluate(()=>({x:innerWidth-5,y:Math.round(innerHeight*.44),scrollable:document.documentElement.scrollHeight>innerHeight}));
 assert.equal(margin.scrollable,true);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:margin.x,y:margin.y}]});
 for(let y=margin.y-25;y>margin.y-210;y-=25)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:margin.x,y}]});
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 await touch.waitForFunction(()=>scrollY>0);

 assert.equal(await touch.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 console.log('PASS narrow touch viewport: stable freehand selection and direct drawing/stamp drag, visible selection, normal outside scroll, two-tap, place and undo');
 await mobile.close();

 const penContext=await browser.newContext({viewport:{width:1024,height:900}});
 const pen=await setUp(penContext);const penCDP=await penContext.newCDPSession(pen);
 const penPath=async(list)=>{
  const [a,...tail]=await Promise.all(list.map(p=>point(pen,...p)));
  const base={pointerType:'pen',button:'left'};
  await penCDP.send('Input.dispatchMouseEvent',{...base,type:'mousePressed',...a,buttons:1,clickCount:1});
  for(const p of tail)await penCDP.send('Input.dispatchMouseEvent',{...base,type:'mouseMoved',...p,buttons:1});
  await penCDP.send('Input.dispatchMouseEvent',{...base,type:'mouseReleased',...(tail.at(-1)||a),buttons:0,clickCount:1});
 };
 await penPath([[480,360],[515,395],[545,375]]);
 await pen.locator('#lassoTool').click();
 await more(pen).click();
 await pen.locator('#lassoTwoTap').click();
 await pen.keyboard.press('ArrowLeft');await pen.keyboard.press('ArrowUp');await pen.keyboard.press('Enter');
 for(let i=0;i<5;i++)await pen.keyboard.press('ArrowRight');
 for(let i=0;i<4;i++)await pen.keyboard.press('ArrowDown');
 await pen.keyboard.press('Enter');
 assert.equal((await groups(pen)).length,1);
 const y=(await groups(pen))[0].y;
 await pen.keyboard.press('ArrowUp');assert.equal((await groups(pen))[0].y,y-10);
 assert.equal(await pen.locator('#lassoActions').isVisible(),true);
 console.log('PASS emulated pen input and keyboard-only rectangle and movement');
 await penContext.close();
 assert.deepEqual(errors,[]);
}finally{await browser.close()}
