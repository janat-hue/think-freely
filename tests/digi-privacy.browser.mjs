import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base=process.env.TF_LIVE_URL||'https://think-freely-digi.test/';
const live=!!process.env.TF_LIVE_URL;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox',...(live&&process.env.HTTPS_PROXY?['--proxy-server='+process.env.HTTPS_PROXY]:[])]});
const words={
 en:['Digital culture and hygiene','class chat','explicitly agreed'],
 cs:['Digi kultura a hygiena','třídní chat','výslovného souhlasu všech'],
 uk:['Цифрова культура й гігієна','чаті класу','прямо погодилися'],
 fr:['Culture et hygiène numériques','discussion de classe','accord explicite'],
 de:['Digitale Kultur und Hygiene','Klassenchat','ausdrücklich zugestimmt'],
 es:['Cultura e higiene digitales','chat de clase','consentimiento expreso'],
};
try{
 const ctx=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:320,height:780},ignoreHTTPSErrors:live});
 if(!live)await ctx.route('**/*',route=>{
  const u=new URL(route.request().url());if(u.origin!==new URL(base).origin)return route.abort();
  return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))});
 });
 const out=[];ctx.on('request',req=>{if(req.method()!=='GET')out.push(req.method())});
 const p=await ctx.newPage(),id=n=>p.locator('#'+n);
 p.setDefaultTimeout(9000);
 const errors=[];p.on('pageerror',err=>errors.push(err.message));
 const url=new URL(base);url.searchParams.set('lang','cs');if(live)url.searchParams.set('verify','digi-1');url.hash='first-lesson';
 await p.goto(url.href);await id('tellToggle').tap();
 for(const [lang,[heading,chat,consent]] of Object.entries(words)){
  await id('interfaceLanguage').selectOption(lang);
  assert.ok(await id('voiceConsent').isVisible());
  assert.equal(await id('voiceConsent').locator('strong').textContent(),heading);
  const warning=await id('voiceConsent').locator('span').last().textContent();
  assert.ok(warning.includes(chat),lang);
  assert.ok(warning.includes(consent),lang);
  assert.equal(await id('record').getAttribute('aria-describedby'),'voiceConsent');
  assert.equal(await id('lessonDigitalHeading').textContent(),heading);
  assert.equal(await id('lessonDigitalWarning').textContent(),warning);
  assert.equal(await id('shareVoiceConsent').textContent(),warning);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth),false,lang+' fits 320 px');
 }
 await id('shareToggle').tap();
 assert.equal(await id('shareVoiceConsent').isVisible(),false);
 await id('shareVoice').check();
 assert.equal(await id('shareVoiceConsent').isVisible(),true);
 await id('shareVoice').uncheck();
 assert.equal(await id('shareVoiceConsent').isVisible(),false);
 assert.deepEqual(out,[]);
 assert.deepEqual(errors,[]);
 console.log('PASS digital hygiene warning beside recording, in the lesson and before sharing selected audio, six languages at 320px');
}finally{await browser.close();}
