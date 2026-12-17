import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base=process.env.THINK_FREELY_URL||'https://christmas-food.test/';
const kind='photo-food-';
const pairs=[['cocka','lentils'],['hrasek','green-peas'],['zeli','cabbage'],['nakladane okurky','pickled-cucumbers'],['majoneza','mayonnaise'],['kapr','fried-carp'],['paprika','bell-pepper'],['salatova okurka','whole-cucumber'],['rajcata','red-tomato']];
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const ctx=await browser.newContext({viewport:{width:393,height:852},hasTouch:true,isMobile:true});
 if(!process.env.THINK_FREELY_URL)await ctx.route('**/*',route=>{
  const u=new URL(route.request().url());
  return u.origin===new URL(base).origin&&route.request().method()==='GET'?route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(base+'?lang=cs&v=christmas-food-1#art');
 const id=name=>p.locator('#'+name);
 if(await id('welcomeSkip').isVisible())await id('welcomeSkip').tap();
 await id('createToggle').tap();
 await id('objectCategory').selectOption('Food & drink');
 const added=[];
 for(const [term,name] of pairs){
  await id('objectSearch').fill(term);
  const object=p.locator('.objectGallery [data-object="'+kind+name+'"]');
  assert.equal(await object.isVisible(),true,term);
  await object.tap();await id('addObject').tap();added.push(kind+name);
 }
 assert.deepEqual(await p.evaluate(()=>state.objects.map(item=>item.kind)),added);
 const valid=await p.evaluate(async keys=>{
  const lib=window.ThinkFreelyRealistic;
  await lib.readyFor({...state,objects:keys.map(kind=>({kind}))});
  const c=document.createElement('canvas');c.width=c.height=160;
  const g=c.getContext('2d',{willReadFrequently:true});
  return keys.every(k=>{g.clearRect(0,0,160,160);lib.stamp(g,k,80,80,1);
   const a=g.getImageData(0,0,160,160).data;
   return a[3]===0&&a.some((v,i)=>i%4===3&&v>170);
  });
 },added);
 assert.equal(valid,true,'transparent pictures render individually');
 const langs=['en','cs','uk','de','fr','es','sk','it'];
 await id('objectSearch').fill('');
 const labels=await p.evaluate(({keys,langs})=>keys.map(k=>langs.map(code=>code==='en'?window.ThinkFreelyEnglishObjectLabel(k):window.ThinkFreelyObjectLocales.label(k,'',code))),{keys:added,langs});
 assert.ok(labels.every(list=>list.every(Boolean)));
 await id('galleryListenLanguage').selectOption('uk');
 assert.equal(await p.locator('.objectGallery [data-object="photo-food-lentils"]').getAttribute('aria-label'),'Сочевиця');
 assert.equal(await p.locator('html').getAttribute('lang'),'cs');
 assert.deepEqual(errors,[]);
 console.log('PASS: nine searchable, individually insertable objects; rendered atlas; eight language labels; touch layout');
} finally { await browser.close(); }
