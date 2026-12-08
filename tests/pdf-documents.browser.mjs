import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-pdf.test/';
const reader=process.env.TF_PDFJS_FIXTURE_PATH;
function makePDF(pages,tag='Class'){
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'];
 const kids=[];
 for(const [i,[w,h,r,g,b]] of pages.entries()){
  const page=objects.length+1, stream=page+1;kids.push(page+' 0 R');
  const content=`${r} ${g} ${b} rg 0 0 ${w} ${h} re f 0 0 0 rg BT /F1 23 Tf 30 ${h-55} Td (${tag} page ${i+1}) Tj ET\n`;
  objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${w} ${h}] /Resources << /Font << /F1 3 0 R >> >> /Contents ${stream} 0 R >>`,
   `<< /Length ${content.length} >>\nstream\n${content}endstream`);
 }
 objects[1]=`<< /Type /Pages /Count ${kids.length} /Kids [${kids.join(' ')}] >>`;
 let out='%PDF-1.6\n',offsets=[0];
 for(const [i,object] of objects.entries()){offsets.push(out.length);out+=`${i+1} 0 obj\n${object}\nendobj\n`}
 const xref=out.length;
 out+=`xref\n0 ${offsets.length}\n0000000000 65535 f \n`+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
 return Buffer.from(out);
}
const standard=makePDF([[595,842,.92,.75,.73],[800,500,.7,.82,.95],[595,842,.72,.92,.73]]);
const outline=makePDF([[500,700,.9,.9,.75]],'Worksheet');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const requests=[];
 await context.route('**/*',async route=>{
  const u=new URL(route.request().url()),resource=u.pathname.slice(1)||'index.html';
  if(u.origin===new URL(base).origin)return route.fulfill({path:root+resource});
  requests.push({url:u.href,method:route.request().method()});
  if(u.hostname==='cdn.jsdelivr.net'&&u.pathname.includes('/pdfjs-dist@6.5.438/')){
   const file=u.pathname.split('/pdfjs-dist@6.5.438/')[1];
   if(reader){
    try{
     return await route.fulfill({body:await readFile(resolve(reader,file)),contentType:file.endsWith('.mjs')?'text/javascript':'application/octet-stream',headers:{'Access-Control-Allow-Origin':'*'}});
    }catch{return route.abort()}
   }
   if(file==='legacy/build/pdf.mjs')return route.fulfill({contentType:'text/javascript',headers:{'Access-Control-Allow-Origin':'*'},body:`
    export const GlobalWorkerOptions={};
    export function getDocument({data}){
     const isSingle=new TextDecoder().decode(data).includes('Worksheet page');
     const color=['#f8cbca','#b3d3f0','#bcf3bc'];let closed=false;
     return {destroy:async()=>{closed=true},promise:Promise.resolve({
      numPages:isSingle?1:3,
      async getPage(n){if(closed)throw Error('Reader was closed');
       return {getViewport:({scale})=>({width:(n===2?500:250)*scale,height:(n===2?300:380)*scale}),
        render({canvasContext,viewport}){canvasContext.fillStyle=color[n-1];canvasContext.fillRect(0,0,viewport.width,viewport.height);return {promise:Promise.resolve(),cancel(){}}},
        async getTextContent(){return {items:[{str:'Class page '+n,hasEOL:true}]}},cleanup(){}};
      }
     })};
    }`});
  }
  return route.abort();
 });
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(7500);
 await page.goto(base+'?lang=en');
 const id=name=>page.locator('#'+name);
 const waitPage=(n,total=3)=>page.waitForFunction(([n,total])=>document.querySelector('#pdfPageStatus')?.textContent===`Page ${n} of ${total}`,[n,total]);
 const screenshot=()=>id('canvas').evaluate(el=>el.toDataURL());
 const draw=async()=>{
  await id('canvas').scrollIntoViewIfNeeded();
  const r=await id('canvas').boundingBox();
  await page.mouse.move(r.x+r.width*.43,r.y+r.height*.46);await page.mouse.down();
  await page.mouse.move(r.x+r.width*.55,r.y+r.height*.52,{steps:5});await page.mouse.up();
 };
 async function picker(buffer,name){
  if(!(await id('pdfFile').isVisible())){
   if(!(await id('mediaPanel').isVisible()))await id('mediaToggle').tap();
   await page.getByRole('button',{name:'PDF / worksheet',exact:true}).tap();
  }
  await id('pdfFile').setInputFiles({name,mimeType:'application/pdf',buffer});
 }
 await draw();
 const baseImage=await screenshot();
 await picker(standard,'Class.pdf');
 await id('pdfEntire').tap();await waitPage(1);
 assert.equal(await id('pdfJumpPage').isVisible(),false,'the jump field does not occupy space on the board');
 assert.equal(await id('pdfPrevious').getAttribute('aria-disabled'),'true');
 assert.equal(await id('pdfPageCounter').innerText(),'1 / 3');
 assert.equal(await id('pdfNext').getAttribute('aria-label'),'Next PDF page');
 assert.equal(await id('pdfNavigation').evaluate(nav=>{
  // The animation and starter-picture hints can be siblings, but consume no space in PDF view.
  let next=nav.nextElementSibling;
  while(next&&next.id!=='stage'&&(next.hidden||getComputedStyle(next).display==='none'))next=next.nextElementSibling;
  return next?.id;
 }),'stage');
 const navBounds=await id('pdfNext').boundingBox();assert.ok(navBounds.width>=44&&navBounds.height>=44);
 await id('pdfPageCounter').press('ArrowRight');await waitPage(2);
 await id('pdfPageCounter').press('ArrowLeft');await waitPage(1);
 assert.equal(await page.evaluate(()=>state.strokes.length),0,'original board stays separate');
 const originalPage=await screenshot();assert.notEqual(originalPage,baseImage);
 await draw();assert.equal(await page.evaluate(()=>state.strokes.length),1);
 await id('boardTypeText').tap();
 await id('boardToggle').tap();
 await id('boardText').fill('Keep me on page one');
 await page.getByRole('button',{name:'Add text to board',exact:true}).tap();
 const annotated=await screenshot();
 await id('pdfNext').tap();await waitPage(2);assert.notEqual(await screenshot(),annotated);
 assert.equal(await page.evaluate(()=>state.boardItems?.length||0),0);
 await draw();
 const second=await screenshot();
 assert.notEqual(second,annotated);
 await id('pdfPrevious').tap();await waitPage(1);
 assert.equal(await screenshot(),annotated);
 await id('undo').tap();
 assert.equal(await page.evaluate(()=>state.boardItems?.length||0),0);
 await id('redo').tap();assert.equal(await screenshot(),annotated);
 // Scaling is a view change; it never alters/export-resamples page annotations.
 const fitWidth=(await id('canvas').boundingBox()).width;
 await id('pdfBigger').tap();
 assert.ok((await id('canvas').boundingBox()).width>fitWidth);
 assert.equal(await id('pdfPan').getAttribute('aria-pressed'),'true');
 await id('pdfPan').tap();
 assert.equal(await id('pdfPan').getAttribute('aria-pressed'),'false');
 assert.equal(await screenshot(),annotated);
 await id('pdfFit').tap();assert.ok(Math.abs((await id('canvas').boundingBox()).width-fitWidth)<2);
 // Direct page entry and screen-readable PDF text.
 await id('pdfPageCounter').tap();
 assert.equal(await id('pdfJumpPage').evaluate(el=>el===document.activeElement),true);
 await id('pdfJumpPage').fill('3');await id('pdfJumpPage').press('Enter');await waitPage(3);
 await page.locator('#sceneDescription summary').first().tap();
 await page.locator('#pdfReading summary').tap();
 await page.waitForFunction(()=>document.querySelector('.pdfReadable')?.textContent.includes('Class page 3'));
 await id('settingsToggle').tap();await id('textOnly').check();await id('pdfPrevious').tap();await waitPage(2);
 assert.equal(await id('canvas').isVisible(),false);
 await id('textOnly').uncheck();
 await id('closeDrawer').tap();
 assert.equal(await screenshot(),second);
 // Preparing a different file does not destroy the currently open document.
 await picker(outline,'Worksheet.pdf');await id('pdfEntire').waitFor();
 await id('mediaToggle').tap();
 await id('pdfPrevious').tap();await waitPage(1);assert.equal(await screenshot(),annotated);
 // Save and reopen a project, containing the PDF only once and a separate ordinary board.
 await id('shareToggle').tap();
 await page.locator('#sharePanel details').filter({has:id('saveProject')}).locator('summary').tap();
 const [download]=await Promise.all([page.waitForEvent('download'),id('saveProject').tap()]);
 const projectBytes=await readFile(await download.path()),project=JSON.parse(projectBytes);
 assert.equal(project.pdfWorkspace.documents.length,1);
 assert.equal(project.pdfWorkspace.documents[0].data,standard.toString('base64'));
 assert.equal(project.pdfWorkspace.documents[0].pages.length,3);
 assert.equal(project.state.strokes.length,1);
 await id('projectFile').setInputFiles({name:'board.json',mimeType:'application/json',buffer:projectBytes});
 await page.waitForFunction(()=>document.querySelector('#shareStatus').textContent.startsWith('Project opened.'));
 await waitPage(1);assert.equal(await screenshot(),annotated);
 await id('pdfNext').tap();await waitPage(2);assert.equal(await screenshot(),second);
 await id('pdfBack').tap();assert.equal(await screenshot(),baseImage);
 await id('pdfReopen').tap();await waitPage(2);assert.equal(await screenshot(),second);
 await id('interfaceLanguage').selectOption('cs');
 assert.equal(await id('pdfPageStatus').textContent(),'Strana 2 z 3');
 assert.equal(await id('pdfDocumentTitle').textContent(),'Class.pdf');
 await id('interfaceLanguage').selectOption('fr');
 assert.equal(await id('pdfPageStatus').textContent(),'Page 2 sur 3');
 await id('interfaceLanguage').selectOption('de');
 assert.equal(await id('pdfPageStatus').textContent(),'Seite 2 von 3');
 await id('interfaceLanguage').selectOption('sk');
 assert.equal(await id('pdfPageStatus').textContent(),'Strana 2 z 3');
 assert.equal(await id('pdfNext').getAttribute('aria-label'),'Nasledujúca stránka PDF');
 await id('pdfNext').tap();await page.waitForFunction(()=>document.querySelector('#pdfPageStatus').textContent==='Strana 3 z 3');
 await id('interfaceLanguage').selectOption('it');
 assert.equal(await id('pdfPageStatus').textContent(),'Pagina 3 di 3');
 await id('pdfPrevious').tap();await page.waitForFunction(()=>document.querySelector('#pdfPageStatus').textContent==='Pagina 2 di 3');
 assert.equal(await id('pdfDocumentTitle').textContent(),'Class.pdf');
 assert.equal(await screenshot(),second);

 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'no global horizontal overflow');
 assert.ok(requests.every(x=>x.method==='GET'),'PDF content is never posted to a service');
 assert.deepEqual(errors,[]);
 console.log(`PASS ${reader?'real PDF.js':'mock PDF.js'}: import, navigation, independent undo/annotations, zoom, accessible text, project round-trip, original board, and locale switching`);
} finally { await browser.close(); }
