import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-soup.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:393,height:852},hasTouch:true,isMobile:true});
 await context.addInitScript(()=>{
  const play=HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play=function(){
   if(this.src.includes('/pronunciation/soup/'))window.lastSoupClip=this;
   return play.call(this);
  };
  Object.defineProperty(speechSynthesis,'getVoices',{value:()=>[
   {localService:false,lang:'cs-CZ'}, {localService:true,lang:'it-IT'}]});
 });
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  return u.origin===new URL(base).origin&&route.request().method()==='GET'?route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(base+'?lang=cs&example=soup');
 await p.waitForFunction(()=>state.objects.length===7);
 const q=p.locator('#art .soup-match');
 assert.equal(await q.getAttribute('open'),null);
 const before=await p.evaluate(()=>JSON.stringify(state.objects));
 await q.locator('summary').first().tap();
 assert.equal(await q.locator('.soup-answer:visible').count(),0);
 assert.equal(await q.locator('.soup-audio:visible').count(),0);
 await p.waitForFunction(()=>[...document.querySelectorAll('#art .soup-pick canvas')].every(c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data.some((v,i)=>i%4===3&&v>170)));
 const dill=q.getByRole('button',{name:'Kopr',exact:true});await dill.tap();
 const pictures=q.locator('.soup-pick');
 await pictures.first().press('Enter');
 assert.equal(await pictures.first().innerText(),'1\nKopr');
 await q.getByRole('button',{name:'Ověřit dvojice'}).tap();
 assert.equal(await q.locator('.soup-answer:visible').count(),0);
 await pictures.first().press('Enter');
 assert.match(await q.locator('.soup-answer:visible').innerText(),/Kopr/);
 assert.equal(await q.locator('.soup-result').innerText(),'Sedí');
 await q.getByRole('button',{name:'Zkusit znovu'}).click();
 assert.equal(await q.locator('.soup-answer:visible').count(),0);
 assert.equal(await p.evaluate(()=>JSON.stringify(state.objects)),before);
 await p.locator('#practiceLanguage').evaluate(e=>{
  e.value='it';e.dispatchEvent(new Event('change'));
 });
 assert.equal(await q.getByRole('button',{name:'Aneto',exact:true}).count(),1);
 await q.getByText('Nápověda s obrázky',{exact:true}).click();
 assert.equal(await q.locator('.soup-audio:visible').count(),4);
 await p.goto(base+'?lang=en&example=soup');
 await q.locator('summary').first().tap();
 await q.getByText('Picture clues',{exact:true}).tap();
 const english=['Leek','Parsley root','Dill','Lovage'];
 const clips=['leek','parsley-root','dill','lovage'];
 for(let i=0;i<english.length;i++){
  const suffix='/pronunciation/soup/en/'+clips[i]+'.mp3';
  const [response]=await Promise.all([
   p.waitForResponse(r=>r.url().endsWith(suffix)),
   q.getByRole('button',{name:'Listen to pronunciation: '+english[i],exact:true}).tap()
  ]);
  assert.equal(response.status(),200);
  await p.waitForFunction(path=>window.lastSoupClip?.src.endsWith(path)&&window.lastSoupClip.currentTime>.08,suffix);
 }
 const other=[['en','Match the ingredients'],['de','Ordne die Zutaten zu'],['fr','Associe les noms aux ingrédients'],['uk','Добери назви до продуктів'],['es','Une los nombres con los ingredientes'],['sk','Priraď názvy k surovinám'],['it','Abbina i nomi agli ingredienti']];
 for(const [lang,title] of other){
  await p.goto(base+'?lang='+lang+'&sample=soup#winter-example');
  const g=p.locator('#winter-example .soup-match');
  assert.equal(await g.locator('summary').first().innerText(),title);
  assert.equal(await g.isVisible(),true);
  assert.equal(await p.locator('#art .soup-match').count(),0);
  await p.locator('#starterPicture').selectOption('winter');
  assert.equal(await g.isVisible(),false);
 }
 assert.deepEqual(errors,[]);
 console.log('PASS optional matching, touch and keyboard, reveal after checking, no board changes, local-voice filtering, eight languages');
} finally {await browser.close();}
