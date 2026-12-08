import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-usage-guide.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:375,height:812},hasTouch:true,isMobile:true});
 const errors=[];
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  return u.origin===new URL(base).origin&&route.request().method()==='GET'?route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));
 for(const [role,id] of [['family','family-ideas'],['teacher','teacher-ideas'],['pupil','pupil-ideas']]){
  await p.goto(base+'?lang=cs#'+id);
  const section=p.locator('#'+id);
  assert.equal(await section.evaluate(el=>el.open),true);
  const tip=section.locator('[data-usage-tip='+role+']');
  assert.equal(await tip.isVisible(),true);
  const copies=new Set();
  for(const lang of ['en','cs','sk','it','de','fr','es','uk']){
   await p.locator('#interfaceLanguage').selectOption(lang);
   const words=await tip.innerText();
   assert.ok(words.length>40,role+' '+lang);
   copies.add(words);
   if(role==='pupil'){
    const controlText=(await p.locator('#practicePronunciation').textContent()).trim();
    assert.ok(words.includes(controlText),lang+' instructions match the visible button');
   }
  }
  assert.equal(copies.size,8);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 }
 assert.deepEqual(errors,[]);
 console.log('PASS family, teacher and pupil guide anchors, eight languages, button names and mobile reflow');
} finally { await browser.close(); }
