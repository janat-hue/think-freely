import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-compact.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  return u.origin===new URL(base).origin ? route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(7500);
 await page.goto(base+'?lang=cs#art');
 const id=name=>page.locator('#'+name);
 const canvas=id('canvas');
 assert.equal(await id('colourToggle').innerText(),'Barva');
 assert.equal(await id('boardToggle').innerText(),'Další nástroje');
 assert.equal(await id('sharedRoomToggle').getAttribute('aria-label'),'Připojit se do místnosti');
 assert.equal(await id('otherRoomEntry').locator('svg').count(),1);
 for(const key of ['pen','erase','boardTypeText','lassoTool','undo','colourToggle','mediaToggle','boardToggle'])assert.equal(await id(key).isVisible(),true,key);
 for(const key of ['lineTool','rectTool','circleTool','arrowTool','boardMove','redo','newCanvas','customColor','swatches'])assert.equal(await id(key).isVisible(),false,key);
 const top=await canvas.boundingBox();
 assert.ok(top.y+84<844,'at least 100 CSS pixels of canvas on the first screen');
 await id('colourToggle').press('Enter');
 assert.equal(await id('colourToggle').getAttribute('aria-expanded'),'true');
 assert.equal(await id('swatches').isVisible(),true);
 assert.equal(await page.locator('#swatches .swatch').first().evaluate(el=>el===document.activeElement),true);
 assert.equal(await page.locator('.compactQuickColours .swatch:visible').count(),3);
 await page.locator('#swatches button[data-colour="#e8b34e"]').tap();
 assert.equal(await id('colourToggle').getAttribute('aria-expanded'),'false');
 assert.match(await id('colourToggle').getAttribute('aria-description'),/Zlatá/);
 await id('colourToggle').press('Enter');
 await page.keyboard.press('Escape');
 assert.equal(await id('colourToggle').getAttribute('aria-expanded'),'false');
 assert.equal(await id('colourToggle').evaluate(el=>el===document.activeElement),true);
 await id('interfaceLanguage').selectOption('de');
 assert.equal(await id('boardToggle').innerText(),'Weitere Werkzeuge');
 assert.match(await id('colourToggle').getAttribute('aria-description'),/Gold/);
 await id('interfaceLanguage').selectOption('en');
 await id('boardToggle').tap();
 for(const key of ['lineTool','rectTool','circleTool','arrowTool','boardMove','redo','newCanvas'])assert.equal(await id(key).isVisible(),true,key);
 await id('lineTool').tap();
 assert.equal(await id('boardPanel').isVisible(),false);
 await id('pen').tap();
 async function center(x,y){await canvas.scrollIntoViewIfNeeded();const b=await canvas.boundingBox();return {x:b.x+b.width*x,y:b.y+b.height*y}}
 async function mark(x1,y1,x2,y2){
  const a=await center(x1,y1),b=await center(x2,y2);
  await page.mouse.move(a.x,a.y);await page.mouse.down();await page.mouse.move(b.x,b.y,{steps:8});await page.mouse.up();
 }
 async function tap(x,y){const p=await center(x,y);await page.touchscreen.tap(p.x,p.y)}
 await mark(.16,.3,.28,.3);
 assert.equal(await page.evaluate(()=>state.strokes.length),1);
 await id('boardTypeText').tap();
 await id('boardToggle').tap();
 await id('boardText').fill('Do not translate this note');
 await page.getByRole('button',{name:'Add text to board',exact:true}).tap();
 assert.equal(await page.evaluate(()=>state.boardItems.length),1);
 await id('boardToggle').tap(); // collapse the text tools panel
 await id('erase').tap();
 await mark(.45,.5,.56,.5);
 assert.equal(await page.evaluate(()=>state.strokes.at(-1).mode),'erase');
 assert.equal(await page.evaluate(()=>state.boardItems.length),1,'swiping the eraser does not delete the text item');
 await tap(.5,.5);
 assert.equal(await page.evaluate(()=>state.boardItems.length),0,'erasing a foreground item needs one tap');
 await id('undo').tap();
 assert.equal(await page.evaluate(()=>state.boardItems[0].text),'Do not translate this note');
 await id('createToggle').tap();
 await id('object').selectOption('tree');
 await id('addObject').tap();
 await id('closeDrawer').tap();
 await id('erase').tap();
 await tap(.5,.5); // text sits above the tree
 await tap(.5,.5); // the tree underneath is also removable
 assert.equal(await page.evaluate(()=>state.objects.length),0);
 await id('undo').tap();
 assert.equal(await page.evaluate(()=>state.objects[0].kind),'tree');
 // Both selection and keyboard deletion keep Undo available.
 await id('boardToggle').tap();
 await id('boardMove').tap();
 await tap(.5,.5);
 await id('deleteBoardSelection').tap();
 assert.equal(await page.evaluate(()=>state.objects.length),0);
 await id('undo').tap();
 await tap(.5,.5);
 await canvas.press('Delete');
 assert.equal(await page.evaluate(()=>state.objects.length),0);
 // A worksheet paper is protected from an eraser tap, but removable by selecting it.
 const image='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR4nGNgAAAAAgABSK+kcQAAAABJRU5ErkJggg==';
 await page.evaluate(data=>window.ThinkFreelyBoard.add({type:'image',label:'Worksheet.pdf',layer:'paper',x:480,y:360,width:700,ratio:.70,data}),image);
 await id('erase').tap();await tap(.5,.5);
 assert.equal(await page.evaluate(()=>state.boardItems.some(it=>it.layer==='paper')),true);
 await id('boardToggle').tap();await id('boardMove').tap();await tap(.5,.5);
 await id('deleteBoardSelection').tap();
 assert.equal(await page.evaluate(()=>state.boardItems.some(it=>it.layer==='paper')),false);
 await id('undo').tap();
 assert.equal(await page.evaluate(()=>state.boardItems.some(it=>it.layer==='paper')),true);
 await page.evaluate(data=>window.ThinkFreelyBoard.add({type:'image',label:'Photo',x:185,y:160,width:180,ratio:1,data}),image);
 await id('erase').tap();await tap(185/960,160/720);
 assert.equal(await page.evaluate(()=>state.boardItems.some(it=>it.label==='Photo')),false);
 await id('undo').tap();
 assert.equal(await page.evaluate(()=>state.boardItems.some(it=>it.label==='Photo')),true);
 await id('settingsToggle').tap();await id('fontSize').selectOption('200');
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'no horizontal overflow while enlarging the interface');
 assert.deepEqual(errors,[]);
 console.log('PASS compact tools and colour disclosure, keyboard return, erase ink vs tap item, undo, protected worksheet deletion and room entries unchanged');
} finally { await browser.close(); }
