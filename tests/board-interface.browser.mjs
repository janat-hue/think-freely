import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-board-i18n.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:1280,height:950}});
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  if(u.origin===new URL(base).origin)return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))});
  // A deterministic PDF.js stand-in: local test only; do not make network or upload the test document.
  if(u.hostname==='cdn.jsdelivr.net'&&u.pathname.endsWith('/build/pdf.mjs'))return route.fulfill({
   contentType:'text/javascript',headers:{'Access-Control-Allow-Origin':'*'},body:`
   export const GlobalWorkerOptions={};
   export function getDocument(){
    return {destroy:async()=>{},promise:Promise.resolve({
     numPages:3,destroy:async()=>{},getPage:async()=>({
      getViewport:({scale})=>({width:200*scale,height:100*scale}),
      render:({canvasContext})=>{canvasContext.fillRect(0,0,200,100);return {promise:Promise.resolve()}},
      cleanup(){}
     })
    })};
   }`
  });
  return route.abort();
 });
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(7500);
 await page.goto(base+'?lang=de');
 const get=id=>page.locator('#'+id), english='Title';
 const switchTo=code=>get('interfaceLanguage').selectOption(code);
 const click=name=>page.getByRole('button',{name,exact:true}).click();
 await get('mediaToggle').click();
 await click('Webseite / eingebetteter Inhalt');
 await get('webLink').fill('bad link');
 await click('Webinhalt hinzufügen');
 assert.match(await get('mediaStatus').textContent(),/öffentlichen HTTPS-Link/);
 await switchTo('cs');
 assert.match(await get('mediaStatus').textContent(),/veřejný odkaz HTTPS/);
 await get('webLink').fill('https://example.test/lesson');
 await get('webTitle').fill(english);
 await click('Přidej webový obsah');
 const card=page.locator('.boardMediaCard');
 assert.equal(await card.getAttribute('aria-label'),english);
 await switchTo('fr');
 assert.equal(await card.getAttribute('aria-label'),english);
 assert.match(await get('boardMove').getAttribute('title'),/Fais glisser/);
 assert.equal(await card.getByRole('button',{name:'Charger sur le tableau'}).count(),1);
 await click('PDF ou fiche d’activité');
 await get('pdfFile').setInputFiles({name:english+'.pdf',mimeType:'application/pdf',buffer:Buffer.from('%PDF-1.6 fake fixture')});
 await page.waitForFunction(()=>document.querySelector('#mediaPDF [role=status]').textContent.includes('Nombre de pages : 3'));
 await switchTo('de');
 assert.match(await page.locator('#mediaPDF [role=status]').textContent(),/Title\.pdf · Seitenzahl: 3/);
 await page.locator('#mediaPDF details summary').click();
 await get('pdfPage').fill('2');
 await click('PDF-Seite zur Tafel hinzufügen');
 await page.waitForFunction(()=>document.querySelector('#mediaStatus').textContent.includes('Seite 2 hinzugefügt'));
 assert.match(await get('boardItemSelect').locator('option').last().textContent(),/Title\.pdf · Seite 2/);
 await switchTo('uk');
 assert.match(await get('mediaStatus').textContent(),/Сторінку 2 додано/);
 assert.match(await get('boardItemSelect').locator('option').last().textContent(),/Title\.pdf · сторінка 2/);
 assert.equal(await card.getAttribute('aria-label'),english);
 await switchTo('en');
 assert.match(await get('mediaStatus').textContent(),/Page 2 added/);
 await get('lassoTool').click();
 assert.match(await get('lassoDirections').textContent(),/Draw a loop/);
 await switchTo('cs');
 assert.doesNotMatch(await get('lassoDirections').textContent(),/Draw a loop/);
 assert.deepEqual(errors,[]);
 console.log('PASS board localization, safe malformed URL errors, legacy PDF single-page workflow, filename and media title preservation, and live lasso hints');
} finally { await browser.close(); }
