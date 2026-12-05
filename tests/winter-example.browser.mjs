import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readFile} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-winter.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const ctx=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:320,height:800},acceptDownloads:true});
 await ctx.route('**/*',route=>{
  const u=new URL(route.request().url());
  if(u.origin!==new URL(base).origin)return route.abort();
  return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))});
 });
 const p=await ctx.newPage(),error=[];p.on('pageerror',e=>error.push(e.message));
 await p.goto(base+'?lang=cs#winter-example');
 const card=p.locator('#winter-example'), image=card.locator('img');
 await image.waitFor({state:'visible'});
 await p.waitForFunction(()=>document.querySelector('#winterExampleImage').naturalWidth===960);
 assert.match(await image.getAttribute('alt'),/sněhulák/);
 const names={cs:'Na sněhu',en:'Winter playground',uk:'На снігу',fr:'Dans la neige',de:'Im Schnee',es:'En la nieve'};
 for(const [lang,title] of Object.entries(names)){
  await p.locator('#interfaceLanguage').selectOption(lang);
  assert.ok((await card.locator('summary').innerText()).startsWith(title));
  assert.equal(new URL(await p.locator('#openWinterBoard').getAttribute('href')).searchParams.get('lang'),lang);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth),false,lang);
 }
 await p.locator('#interfaceLanguage').selectOption('cs');
 await ctx.grantPermissions(['clipboard-read','clipboard-write']);
 await p.locator('#copyWinterLink').tap();
 await p.waitForFunction(()=>!document.querySelector('#winterCopyStatus').hidden);
 assert.equal(await p.evaluate(()=>navigator.clipboard.readText()),base+'?lang=cs#winter-example');
 const [working]=await Promise.all([ctx.waitForEvent('page'),p.locator('#openWinterBoard').tap()]);
 working.on('pageerror',e=>error.push(e.message));
 await working.waitForFunction(()=>document.getElementById('winterBoardNote')?.textContent.startsWith('Ukázka: Na sněhu'),null,{timeout:6000});
 const pixels=await working.evaluate(async()=>{
  const canvas=document.getElementById('canvas'), a=canvas.getContext('2d').getImageData(480,343,1,1).data;
  const img=new Image();img.src='assets/examples/winter-board.webp';await img.decode();
  const c=document.createElement('canvas');c.width=960;c.height=720;c.getContext('2d').drawImage(img,0,0);
  return [[...a],[...c.getContext('2d').getImageData(480,343,1,1).data]];
 });
 assert.deepEqual(pixels[0],pixels[1]);
 assert.equal(await p.locator('#undo').isDisabled(),true);
 await working.locator('#boardTypeText').tap();
 await working.locator('#boardText').fill('sáně / sled / Schlitten');
 await working.getByRole('button',{name:'Přidat text na tabuli',exact:true}).tap();
 await working.locator('#pen').tap();
 await working.locator('#canvas').tap({position:{x:12,y:12}});
 assert.equal(await working.evaluate(()=>state.strokes.length),1);

 await working.locator('#tellToggle').tap();
 await working.locator('#story').fill('Pes hledá stopu pod saněmi.');
 await working.locator('#shareToggle').tap();
 const [txt]=await Promise.all([working.waitForEvent('download'),working.locator('#saveText').tap()]);
 assert.match(await readFile(await txt.path(),'utf8'),/Pes hledá stopu/);
 const [png]=await Promise.all([working.waitForEvent('download'),working.locator('#saveImage').tap()]);
 assert.match(png.suggestedFilename(),/\.png$/);
 assert.deepEqual(error,[]);
 console.log('PASS winter image at 320px, six languages, safe copy link, fresh canvas, picture/text exports');
}finally{await browser.close();}
