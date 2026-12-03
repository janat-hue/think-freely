import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readFile} from 'node:fs/promises';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const jsQR=require(process.env.JSQR_PATH||'jsqr');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-qr.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const requests=[],external=[];
 await context.route('**/*',route=>{
  const u=new URL(route.request().url()),resource=u.pathname.slice(1)||'index.html';
  requests.push([route.request().method(),u.href]);
  if(u.origin===new URL(base).origin&&route.request().method()==='GET')return route.fulfill({path:root+resource, ...(resource.startsWith('vendor/')?{contentType:'text/javascript'}:{})});
  external.push(u.href);return route.abort();
 });
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(7500);
 await page.goto(base+'?lang=cs');
 const id=name=>page.locator('#'+name);
 assert.ok(!requests.some(([,url])=>url.includes('qrcode-generator')),'the encoder loads only when needed');
 await id('mediaToggle').tap();
 await page.getByRole('button',{name:'QR kód',exact:true}).tap();
 const input=id('qrLink');
 for(const bad of ['javascript:alert(1)','https://name:password@example.org','not a link']){
  await input.fill(bad);await id('qrGenerate').tap();
  assert.match(await id('mediaStatus').textContent(),/Zadej webový odkaz/);
  assert.equal(await id('qrResult').isVisible(),false);
 }
 await input.fill('https://example.org/'+('x'.repeat(1600)));await id('qrGenerate').tap();
 assert.match(await id('mediaStatus').textContent(),/příliš dlouhý/);
 const supplied='www.example.org/čeština?téma=žáci&mode=read#část';
 const normalised=new URL('https://'+supplied).href;
 await input.fill(supplied);await input.press('Enter');
 await id('qrImage').waitFor();
 await page.waitForFunction(()=>document.querySelector('#qrImage')?.naturalWidth>0);
 const decode=({pixels,width,height})=>jsQR(Uint8ClampedArray.from(pixels),width,height,{inversionAttempts:'dontInvert'})?.data;
 const preview=await id('qrImage').evaluate(img=>{
  const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
  const g=c.getContext('2d');g.drawImage(img,0,0);
  return {pixels:Array.from(g.getImageData(0,0,c.width,c.height).data),width:c.width,height:c.height};
 });
 assert.equal(decode(preview),normalised);
 assert.equal(await id('qrLinkText').textContent(),normalised);
 assert.equal(await id('qrImage').getAttribute('alt'),'QR kód pro www.example.org');
 await id('interfaceLanguage').selectOption('de');
 assert.equal(await id('qrImage').getAttribute('alt'),'QR-Code für www.example.org');
 assert.equal(await id('qrLink').inputValue(),supplied);
 const [download]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'QR-Code als PNG herunterladen'}).tap()]);
 const png=await readFile(await download.path());
 assert.deepEqual(png.subarray(0,8),Buffer.from([137,80,78,71,13,10,26,10]));
 await page.getByRole('button',{name:'QR-Code zur Tafel hinzufügen'}).tap();
 await page.waitForFunction(()=>state.boardItems?.some(x=>x.labelType==='qr-code'));
 assert.equal(await id('mediaPanel').isVisible(),false);
 assert.equal(await page.evaluate(()=>state.boardItems[0].description),normalised);
 await id('boardToggle').tap();
 await id('boardFormat').selectOption('wide');
 const onBoard=await page.evaluate(()=>{
  const item=state.boardItems[0],board=window.ThinkFreelyBoard.bounds(item),canvas=document.querySelector('#canvas');
  const x=Math.floor(board.x/960*canvas.width),y=Math.floor(board.y/720*canvas.height);
  const width=Math.round(board.w/960*canvas.width),height=Math.round(board.h/720*canvas.height);
  return {width,height,pixels:Array.from(canvas.getContext('2d').getImageData(x,y,width,height).data)};
 });
 assert.equal(onBoard.width,onBoard.height,'QR stays square after board format changes');
 assert.equal(decode(onBoard),normalised);
 await id('boardToggle').tap();
 await id('deleteBoardSelection').tap();
 assert.equal(await page.evaluate(()=>state.boardItems.length),0);
 await id('undo').tap();
 assert.equal(await page.evaluate(()=>state.boardItems[0].labelType),'qr-code');
 assert.deepEqual(external,[]);
 assert.ok(!requests.some(([,url])=>url.includes('example.org')||url.includes('mode=read')),'pasted URL is not fetched, uploaded, or put in a network request');
 assert.deepEqual(errors,[]);
 console.log('PASS actual QR decoding from preview and wide board, Unicode URL with query and fragment, local lazy loading, PNG download, dynamic locale and undo');
} finally { await browser.close(); }
