import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-cooking.test/';
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
const stock='photo-food-stock-cube';
const fish='photo-food-fish-fingers';
const salmon='photo-food-grilled-salmon';
const noodles='photo-food-soup-noodles',dumplings='photo-food-liver-dumplings';
try{
 const ctx=await b.newContext({hasTouch:true,isMobile:true,viewport:{width:393,height:852}});
 await ctx.route('**/*',route=>{
  const u=new URL(route.request().url());
  return u.origin===new URL(base).origin&&route.request().method()==='GET'?route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const p=await ctx.newPage(),errors=[];p.on('pageerror',err=>errors.push(err.message));
 await p.goto(base+'?lang=cs');
 const id=name=>p.locator('#'+name);
 const tile=kind=>p.locator('.objectGallery [data-object="'+kind+'"]');
 await id('createToggle').click();
 await id('objectCategory').selectOption('Food & drink');
 const found=await p.evaluate(async stock=>{
  const lib=window.ThinkFreelyRealistic,cat=window.ThinkFreelyGalleryCatalogue;
  const keys=Object.keys(cat).filter(k=>['food-meat-fish.webp','food-soup-extras.webp'].includes(cat[k][4])||k===stock);
  await lib.readyFor({...state,objects:keys.map(kind=>({kind}))});
  const c=document.createElement('canvas');c.width=c.height=160;
  const g=c.getContext('2d',{willReadFrequently:true});
  return keys.filter(k=>{g.clearRect(0,0,160,160);lib.stamp(g,k,80,80,1);const a=g.getImageData(0,0,160,160).data;return a[3]===0&&a.some((v,i)=>i%4===3&&v>170)});
 },stock);
 assert.equal(found.length,15);
 for(const [lang,name] of Object.entries({cs:'Kostka bujónu',en:'Stock cube',uk:'Бульйонний кубик',de:'Brühwürfel',fr:'Cube de bouillon',es:'Pastilla de caldo',sk:'Kocka bujónu',it:'Dado da brodo'})){
  await id('interfaceLanguage').selectOption(lang);
  assert.equal(await tile(stock).getAttribute('aria-label'),name);
 }
 await id('interfaceLanguage').selectOption('cs');
 for(const [term,kind] of [['rybi prsty',fish],['grilovany losos',salmon],['bujon',stock],['polevkove nudle',noodles],['jatrove knedlicky',dumplings]]){
  await id('objectSearch').fill(term);
  assert.equal(await tile(kind).isVisible(),true);
  await tile(kind).tap();
  await id('addObject').tap();
 }
 assert.deepEqual(await p.evaluate(()=>state.objects.map(item=>item.kind)),[fish,salmon,stock,noodles,dumplings]);
 const x=await p.evaluate(()=>objectPoint(state.objects[4])[0]);
 await id('canvas').press('ArrowRight');
 assert.ok(await p.evaluate(()=>objectPoint(state.objects[4])[0])>x);
 assert.deepEqual(errors,[]);
 console.log('PASS 15 transparent objects, eight languages, accent-insensitive search, insertion and movement');
}finally{await b.close();}
