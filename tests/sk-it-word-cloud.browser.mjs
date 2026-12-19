import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {languages,samples} from '../word-cloud-languages.mjs';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-cloud-locales.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:375,height:812},hasTouch:true,isMobile:true});
 const outbound=[],errors=[];
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  if(u.origin!==new URL(base).origin||route.request().method()!=='GET'){outbound.push(u.href);return route.abort();}
  return route.fulfill({path:root+u.pathname.slice(1)});
 });
 const page=await context.newPage();
 page.on('pageerror',e=>errors.push(e.message));
 for(const locale of Object.keys(languages)){
  const text=languages[locale];
  assert.deepEqual(Object.keys(text),Object.keys(languages.en));
  assert(Object.values(text).every(v=>typeof v==='string'&&v.trim()));
  assert.equal(samples[locale].length,samples.en.length);
  await page.goto(base+'word-cloud.html?lang='+locale);
  assert.equal(await page.locator('html').getAttribute('lang'),locale);
  assert.equal(await page.locator('#lang').inputValue(),locale);
  assert.equal(await page.locator('h1:visible').innerText(),text.title);
  assert.equal(await page.locator('label[for=q]').innerText(),text.question);
  assert.equal(await page.locator('#idea').count(),0);
  assert.equal(await page.locator('#q').inputValue(),'');
  await page.locator('#q').fill('Own question?');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 }
 await page.locator('#lang').selectOption('cs');
 assert.equal(await page.locator('h1:visible').innerText(),languages.cs.title);
 assert.equal(await page.locator('#q').inputValue(),'Own question?');
 assert.deepEqual(errors,[]);assert.deepEqual(outbound,[]);
 console.log('PASS eight Word Cloud languages, empty question, retained typed input and phone layout');
} finally { await browser.close(); }
