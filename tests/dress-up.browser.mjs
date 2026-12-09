import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readFile,writeFile} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-dress.test/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:393,height:852},hasTouch:true,isMobile:true});
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  return u.origin===new URL(base).origin&&route.request().method()==='GET'?route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}):route.abort();
 });
 const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 const id=name=>p.locator('#'+name);
 await p.goto(base+'?lang=cs#dress-up');
 await id('objectCategory').waitFor();
 assert.equal(await id('objectCategory').inputValue(),'Dress a character');
 assert.equal(await p.evaluate(()=>state.objects.length),0);
 for(const [lang,category] of [
  ['cs','Obleč postavu'],['en','Dress a character'],['sk','Obleč postavu'],['it','Vesti un personaggio'],
  ['de','Zieh eine Figur an'],['fr','Habille un personnage'],['es','Viste a un personaje'],['uk','Одягни персонажа']
 ]){
  await id('interfaceLanguage').selectOption(lang);
  assert.equal(await id('objectCategory').locator('option[value="Dress a character"]').textContent(),category);
 }
 await id('interfaceLanguage').selectOption('cs');
 const help=id('dressUpHelp');
 await help.locator('summary').tap();
 assert.match(await help.innerText(),/Některé nemoci nejsou na první pohled vidět.*Jak ti je\?/);
 assert.match(await help.innerText(),/Nikdo nemusí mluvit o sobě/);
 await help.locator('summary').tap();
 assert.equal(await id('object').locator('option').count(),30);
 const drawn=await p.evaluate(async()=>{
  const lib=window.ThinkFreelyRealistic,keys=lib.catalogue['Dress a character'].map(([kind])=>kind);
  await lib.readyFor({...state,objects:keys.map(kind=>({kind}))});
  const c=document.createElement('canvas');c.width=c.height=360;
  const g=c.getContext('2d',{willReadFrequently:true});
  return keys.filter(k=>{g.clearRect(0,0,360,360);lib.stamp(g,k,180,180,1);return g.getImageData(0,0,360,360).data.some((v,i)=>i%4===3&&v>170)});
 });
 assert.equal(drawn.length,30);
 const add=async key=>{await id('object').selectOption('dress-'+key);await id('addObject').tap()};
 await add('wheelchair');
 await add('raincoat');
 await add('glasses');
 await add('jeans');
 await add('walker');
 const project=()=>p.evaluate(()=>structuredClone(state.objects));
 let objects=await project();
 assert.deepEqual(objects.map(o=>o.kind),['dress-wheelchair','dress-raincoat','dress-glasses','dress-jeans-seated','dress-walker']);
 assert.ok(Math.abs(objects[1].x-480)<1&&Math.abs(objects[1].y-362.2)<1);
 assert.ok(Math.abs(objects[2].x-480)<1&&objects[2].y<300);
 assert.ok(objects[4].x>550);
 await id('closeDrawer').tap();
 await id('canvas').press('ArrowRight');
 assert.ok((await project())[4].x>objects[4].x);
 await id('undo').tap();
 assert.equal((await project())[4].x,objects[4].x);
 assert.deepEqual(await p.evaluate(()=>{const a=ThinkFreelyDressUp;const boy={kind:'dress-boy',x:200,y:220,scale:1.2,rotation:90,flippedX:true},girl={kind:'dress-girl',x:600,y:280};return [a.placement('dress-glasses',null,[boy,girl],'middle-center'),a.placement('dress-glasses',boy,[boy,girl],'middle-center'),a.placement('dress-jeans-seated',boy,[boy,girl],'middle-center')]}).then(a=>[a[0],Math.round(a[1].x),Math.round(a[1].y),a[1].rotation,a[1].flippedX,a[2].kind]),[null,298,220,90,true,'dress-jeans']);
 await id('shareToggle').tap();await id('saveProject').evaluate(b=>{b.closest('details').open=true});
 const [saved]=await Promise.all([p.waitForEvent('download'),id('saveProject').tap()]);
 const raw=await readFile(await saved.path());
 assert.deepEqual(JSON.parse(raw).state.objects.map(o=>o.kind),objects.map(o=>o.kind));
 await p.reload();await id('projectFile').setInputFiles({name:'my-world.json',mimeType:'application/json',buffer:raw});
 await p.waitForFunction(()=>state.objects.length===5);
 assert.deepEqual((await project()).map(o=>o.kind),objects.map(o=>o.kind));
 if(process.env.DRESS_PREVIEW){
  const bytes=await p.evaluate(async()=>{
   state.scene='paper';state.objects=[];
   const cases=[
    ['boy',160,197,['stripe-shirt','cap']],
    ['girl',470,197,['flower-shirt','bag']],
    ['adult',781,197,['denim','glasses']],
    ['wheelchair',160,515,['jeans','raincoat','beanie']],
    ['bald',470,515,['hoodie','glasses']],
    ['tired',781,515,['sweater','headphones']]
   ];
   for(const [kind,x,y,extra] of cases){
    const body={kind:'dress-'+kind,x,y,scale:.98};state.objects.push(body);
    for(const k of extra)state.objects.push(window.ThinkFreelyDressUp.placement('dress-'+k,body,state.objects,'middle-center'));
   }
   state.objects.push({kind:'dress-walker',x:278,y:566},{kind:'dress-cane',x:553,y:551},{kind:'dress-blanket',x:876,y:556});
   update();await window.ThinkFreelyRealistic.readyFor(state);draw();
   return [...new Uint8Array(await (await picture()).arrayBuffer())];
  });await writeFile(process.env.DRESS_PREVIEW,Buffer.from(bytes));
 }
 assert.deepEqual(errors,[]);
 console.log('PASS dress-up gallery, 30 illustrations, eight languages, accessible guidance, fitting/undo, seated alternative, pose transforms and project reopening');
}finally{await browser.close()}
