import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-license.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
const route=r=>{
 const u=new URL(r.request().url());
 return u.origin===new URL(base).origin?r.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):r.abort();
};
try{
 const context=await browser.newContext({viewport:{width:320,height:710},hasTouch:true,isMobile:true});
 await context.route('**/*',route);
 const p=await context.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto(base+'?lang=cs#materials-license');
 const section=p.locator('#materials-license');
 const titles={cs:'Licence výukových materiálů',en:'Educational materials licence',fr:'Licence des ressources pédagogiques',de:'Lizenz für Lernmaterialien',es:'Licencia de los materiales didácticos',uk:'Ліцензія на навчальні матеріали'};
 assert.equal(await section.locator('h2').innerText(),titles.cs);
 for(const [lang,title] of Object.entries(titles)){
  await p.locator('#interfaceLanguage').selectOption(lang);
  assert.equal(await section.getAttribute('lang'),lang);
  assert.equal(await section.locator('h2').innerText(),title);
  assert.equal(await section.locator('h2').count(),1);
  assert.equal(await section.locator('p').count(),1);
  const text=await section.textContent();
  assert.equal(text.match(/Jana Tabaskova/g)?.length,1);
  assert.doesNotMatch(text,/Tabášková/);
  const link=section.getByRole('link',{name:'CC BY-NC 4.0'});
  assert.equal(await link.getAttribute('href'),'https://creativecommons.org/licenses/by-nc/4.0/'+(lang==='en'?'':'deed.'+lang));
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth),false,lang);
 }
 assert.deepEqual(errors,[]);
 const noJs=await browser.newContext({javaScriptEnabled:false});
 await noJs.route('**/*',route);
 const fallback=await noJs.newPage();
 await fallback.goto(base+'#materials-license');
 assert.equal(await fallback.locator('#materials-license h2').innerText(),titles.en);
 assert.equal(await fallback.locator('#materials-license p').count(),1);
 console.log('PASS single accessible license in six languages, correct spelling and links, no-JS fallback, no mobile overflow');
}finally{await browser.close();}
