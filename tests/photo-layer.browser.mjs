import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-photo-layer.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  return u.origin===new URL(base).origin ? route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(7500);
 await page.goto(base+'?lang=cs');
 const id=name=>page.locator('#'+name);
 const canvas=id('canvas');
 const magenta=[248,6,217,255];
 const fixture=await page.evaluate(()=>{
  const c=document.createElement('canvas');c.width=400;c.height=300;
  const g=c.getContext('2d');g.fillStyle='rgb(248,6,217)';g.fillRect(0,0,400,300);
  return c.toDataURL('image/png').split(',')[1];
 });
 await id('boardPanel').locator('input[type=file]').setInputFiles({name:'Test photo.png',mimeType:'image/png',buffer:Buffer.from(fixture,'base64')});
 await page.waitForFunction(()=>state.boardItems[0]?.layer==='photo-base');
 await id('createToggle').tap();
 await id('object').selectOption('photo-bath-bucket');
 await id('addObject').tap();
 await id('closeDrawer').tap();
 const sample=()=>page.evaluate(async()=>{
  const file=await picture(),bmp=await createImageBitmap(file),c=document.createElement('canvas');
  c.width=bmp.width;c.height=bmp.height;const g=c.getContext('2d');g.drawImage(bmp,0,0);
  return [...g.getImageData(c.width/2,c.height/2,1,1).data];
 });
 assert.notDeepEqual(await sample(),magenta,'the centered gallery bucket must be visible over a same-position photograph');
 const tap=async(x,y)=>{await canvas.scrollIntoViewIfNeeded();const b=await canvas.boundingBox();await page.touchscreen.tap(b.x+b.width*x/960,b.y+b.height*y/720);};
 await tap(480,360);
 assert.equal(await id('rotateHandle').isVisible(),true,'tap on the visible bucket selects it, not the photo');
 assert.equal(await id('photoLayerButton').isVisible(),false);
 await tap(375,330);
 assert.equal(await id('photoLayerButton').innerText(),'Obrázek před objekty');
 await id('photoLayerButton').tap();
 assert.deepEqual(await sample(),magenta,'bringing the picture forward covers the bucket in the export');
 assert.equal(await id('photoLayerButton').innerText(),'Obrázek za objekty');
 await id('undo').tap();
 assert.notDeepEqual(await sample(),magenta,'one undo reverses the order only');
 assert.equal(await page.evaluate(()=>state.objects[0].kind),'photo-bath-bucket');
 assert.equal(await page.evaluate(()=>state.boardItems[0].label),'Test photo.png');
 await id('interfaceLanguage').selectOption('fr');
 assert.equal(await id('photoLayerButton').innerText(),'Image devant les objets');
 assert.deepEqual(errors,[]);
 console.log('PASS photo-file import and gallery bucket, rendered PNG order, touch selection, layer toggle, undo and localization');
} finally { await browser.close(); }
