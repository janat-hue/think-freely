import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readFile} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base=process.env.TF_LIVE_URL||'https://think-freely-cells.test/';
const live=!!process.env.TF_LIVE_URL;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox',...(live&&process.env.HTTPS_PROXY?['--proxy-server='+process.env.HTTPS_PROXY]:[])]});
const words={
 en:['Cells, viruses & genetics','DNA','RNA','A virus is not a cell'],
 cs:['Buňky, viry a genetika','DNA','RNA','Virus není buňka'],
 uk:['Клітини, віруси й генетика','ДНК','РНК','Вірус не є клітиною'],
 fr:['Cellules, virus et génétique','ADN','ARN','Un virus n’est pas une cellule'],
 de:['Zellen, Viren und Genetik','DNA','RNA','Ein Virus ist keine Zelle'],
 es:['Células, virus y genética','ADN','ARN','Un virus no es una célula'],
};
try{
 const ctx=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:320,height:780},acceptDownloads:true,ignoreHTTPSErrors:live});
 if(!live)await ctx.route('**/*',route=>{
  const u=new URL(route.request().url());if(u.origin!==new URL(base).origin)return route.abort();
  return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))});
 });
 const p=await ctx.newPage(),error=[];p.on('pageerror',e=>error.push(e.message));const u=new URL(base);u.searchParams.set('lang','cs');await p.goto(u.href);
 const el=id=>p.locator('#'+id); await el('createToggle').tap();
 assert.equal(await el('cellComparison').isHidden(),true);
 await el('objectCategory').selectOption('Cells, viruses & genetics');
 assert.equal(await p.locator('.objectGallery button').count(),12);
 await el('cellComparison').locator('summary').tap();
 for(const [lang,[category,dna,rna,guide]] of Object.entries(words)){
  await el('interfaceLanguage').selectOption(lang);
  assert.equal(await el('objectCategory').locator('option[value="Cells, viruses & genetics"]').textContent(),category);
  assert.match(await p.locator('[data-object="photo-cell-dna"]').innerText(),new RegExp(dna));
  assert.match(await p.locator('[data-object="photo-cell-rna"]').innerText(),new RegExp(rna));
  assert.ok((await el('cellComparison').innerText()).includes(guide));
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth),false,lang);
 }
 await el('addCellComparison').tap();
 assert.deepEqual(await p.evaluate(()=>state.objects.map(o=>o.kind)),['photo-cell-human','photo-cell-bacterium','photo-cell-virus']);
 await p.evaluate(()=>window.ThinkFreelyRealistic.readyFor(state));await p.evaluate(()=>draw());
 assert.ok(await p.evaluate(()=>Array.from(state.objects).every(({x,y})=>{const [r,g,b]=ctx.getImageData(x,y,1,1).data;return r+g+b<725;})));
 await el('undo').tap();
 assert.equal(await p.evaluate(()=>state.objects.length),0);
 await el('createToggle').tap();await el('objectCategory').selectOption('Cells, viruses & genetics');
 await p.locator('[data-object="photo-cell-phage"]').tap();await el('addObject').tap();
 assert.equal(await p.evaluate(()=>state.objects[0].kind),'photo-cell-phage');
 await el('shareToggle').tap();
 const [png]=await Promise.all([p.waitForEvent('download'),el('saveImage').tap()]);
 assert.equal((await readFile(await png.path())).subarray(1,4).toString(),'PNG');
 u.hash='cell-basics';const direct=await ctx.newPage();await direct.goto(u.href);
 assert.equal(await direct.locator('#objectCategory').inputValue(),'Cells, viruses & genetics');
 assert.equal(await direct.locator('#cellComparison').evaluate(e=>e.open),true);
 assert.equal(await direct.evaluate(()=>state.objects.length),0);
 u.hash='human-anatomy';await direct.goto(u.href);
 assert.equal(await direct.locator('#objectCategory').inputValue(),'Human body');
 assert.equal(await direct.locator('.objectGallery button').count(),20);
 const organs={en:['Human body','Heart'],cs:['Lidské tělo','Srdce'],uk:['Тіло людини','Серце'],fr:['Corps humain','Cœur'],de:['Menschlicher Körper','Herz'],es:['Cuerpo humano','Corazón']};
 for(const [lang,[category,heart]] of Object.entries(organs)){
  await direct.locator('#interfaceLanguage').selectOption(lang);
  assert.equal(await direct.locator('#objectCategory option[value="Human body"]').textContent(),category);
  assert.equal(await direct.locator('[data-object="photo-anatomy-heart"]').textContent(),heart);
 }

 await direct.locator('#biologySources summary').tap();
 for(const a of await direct.locator('#biologySources a').all())assert.match(await a.getAttribute('href'),/^https:\/\/openstax.org\/books\/anatomy-and-physiology-2e\//);
 assert.equal(await direct.locator('#biologySources a').count(),3);
 for(const id of ['body','skeleton','skull','heart','lungs']){
  await direct.locator('[data-object="photo-anatomy-'+id+'"]').tap();
  await direct.locator('#addObject').tap();
 }
 assert.deepEqual(await direct.evaluate(()=>state.objects.map(o=>o.kind)),['photo-anatomy-body','photo-anatomy-skeleton','photo-anatomy-skull','photo-anatomy-heart','photo-anatomy-lungs']);
 assert.deepEqual(error,[]);
 console.log('PASS 12 movable diagrams, comparison, six locales, not to scale notice, mobile fit, undo, PNG');
}finally{await browser.close();}
