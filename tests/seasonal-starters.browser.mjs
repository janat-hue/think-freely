import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-seasonal-starters.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const ctx=await browser.newContext({viewport:{width:768,height:960},hasTouch:true,isMobile:true});
 await ctx.route('**/*',r=>{
  const u=new URL(r.request().url());
  return u.origin===new URL(base).origin&&r.request().method()==='GET'?r.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):r.abort();
 });
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 for(const [key,title,alt] of [['summer','Léto u rybníka',/žába u rybníka/],['autumn','Podzim v lese',/dvě houby, dubový list a žaludy/]]){
  await p.goto(base+'?lang=cs&sample='+key+'#winter-example');
  const img=p.locator('#winterExampleImage');
  assert.equal(await p.locator('#starterPictureTitle').innerText(),title);
  assert.match(await img.getAttribute('alt'),alt);
  assert.match(await img.getAttribute('src'),new RegExp(key+'-board.webp\\?v=natural-scenes-1$'));
  const src=await img.evaluate(async img=>{await img.decode();return img.src});
  const original=await p.evaluate(()=>JSON.stringify(state));
  const [board]=await Promise.all([p.waitForEvent('popup'),p.locator('#openWinterBoard').tap()]);
  board.on('pageerror',e=>errors.push(e.message));
  await board.waitForFunction(()=>state.reference?.startsWith('data:image/webp;base64,'));
  assert.ok(await board.evaluate(async src=>{
   const fresh=new FileReader(),file=await (await fetch(src)).blob();
   const encoded=new Promise(resolve=>fresh.onload=()=>resolve(fresh.result));fresh.readAsDataURL(file);
   return (await encoded)===state.reference;
  },src));
  assert.equal(await p.evaluate(()=>JSON.stringify(state)),original,'the source board is unchanged');
  await board.close();
  if(key==='autumn'){
   const found={en:/two mushrooms/,uk:/два гриби/,fr:/deux champignons/,de:/zwei Pilze/,es:/dos setas/,sk:/dva hríby/,it:/due funghi/};
   for(const [lang,regex] of Object.entries(found)){
    await p.locator('#interfaceLanguage').selectOption(lang);
    assert.match(await img.getAttribute('alt'),regex);
   }
  }
 }
 assert.deepEqual(errors,[]);
 console.log('PASS matching previews and opened boards, touch-sized viewport, eight-language forest descriptions');
} finally { await browser.close(); }
