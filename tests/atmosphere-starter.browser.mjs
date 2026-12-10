import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const base='https://think-freely-atmosphere.test/';
const boardWords=['Mesosphere','Troposphere','Exosphere','Thermosphere','Stratosphere'];
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const context=await browser.newContext({viewport:{width:393,height:852},hasTouch:true,isMobile:true});
 const requests=[],outbound=[],errors=[];
 await context.addInitScript(()=>{
  const play=HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play=function(){window.lastClip=this;return play.call(this);};
  Object.defineProperty(speechSynthesis,'getVoices',{value:()=>[]});
 });
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());requests.push(u.pathname);
  if(u.origin!==new URL(base).origin||route.request().method()!=='GET'){outbound.push(u.origin);return route.abort();}
  return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))});
 });
 const gallery=await context.newPage();gallery.on('pageerror',e=>{errors.push(e.message);console.error(e.stack)});
 await gallery.goto(base+'?lang=cs&sample=atmosphere#winter-example');
 const id=name=>gallery.locator('#'+name);
 assert.equal(await id('starterPicture').inputValue(),'atmosphere');
 assert.equal(await id('starterPictureTitle').innerText(),'Vrstvy atmosféry');
 assert.match(await id('winter-example').innerText(),/Co ti pomohlo vrstvu poznat\?/);
 await id('winterExampleImage').evaluate(el=>el.decode());
 assert.match(await id('winterExampleImage').getAttribute('src'),/atmosphere-board\.svg$/);
 assert.equal(requests.filter(p=>p.endsWith('.mp3')).length,0);
 const preview=id('winter-example').locator('.atmosphere-support');
 for(const lang of ['en','cs','uk','fr','de','es','sk','it']){
  await id('interfaceLanguage').selectOption(lang);
  assert.equal(new URL(await id('openWinterBoard').getAttribute('href')).searchParams.get('lang'),lang);
  assert.ok((await id('starterPictureTitle').innerText()).trim().length>0);
 }
 await id('interfaceLanguage').selectOption('cs');
 await preview.getByText('Anglická výslovnost',{exact:true}).tap();
 for(const word of boardWords){
  await preview.getByRole('button',{name:'🔊 '+word,exact:true}).tap();
  const file='/atmosphere/en/'+word.toLowerCase()+'.mp3';
  await gallery.waitForFunction(end=>window.lastClip?.src.endsWith(end)&&window.lastClip?.currentTime>.08,file);
 }
 assert.equal(await preview.locator('details').last().getAttribute('open'),null,'solution starts closed');
 await preview.getByText('Ověř pořadí od Země vzhůru',{exact:true}).tap();
 assert.deepEqual(await preview.locator('details').last().locator('li').allTextContents(),['Troposphere','Stratosphere','Mesosphere','Thermosphere','Exosphere']);
 await id('starterPicture').selectOption('winter');assert.equal(await preview.isVisible(),false);
 await id('starterPicture').selectOption('atmosphere');assert.equal(await preview.locator('details').last().getAttribute('open'),null);
 const [board]=await Promise.all([gallery.waitForEvent('popup'),id('openWinterBoard').tap()]);
 board.on('pageerror',e=>errors.push(e.message));
 await board.waitForLoadState('load');
 await board.waitForFunction(()=>typeof state!=='undefined'&&state.boardItems?.length===5 && state.reference?.startsWith('data:image/png'));
 assert.deepEqual(await board.evaluate(()=>state.boardItems.map(o=>o.text)),boardWords);
 assert.equal(await board.evaluate(()=>mode),'boardMove');
 assert.ok(await board.locator('#art').getByText('Anglická výslovnost',{exact:true}).isVisible());
 const canvas=board.locator('#canvas');
 await canvas.scrollIntoViewIfNeeded();
 const b=await canvas.boundingBox();
 const at=(x,y)=>[b.x+x*b.width/960,b.y+y*b.height/720];
 await board.screenshot({path:'/tmp/tf-atmosphere-start.png'});
 await board.mouse.move(...at(777,196));await board.mouse.down();
 await board.mouse.move(...at(460,353),{steps:8});await board.mouse.up();
 await board.waitForFunction(()=>Math.abs(state.boardItems[0].x-460)<15 && Math.abs(state.boardItems[0].y-353)<15);
 assert.equal(await board.evaluate(()=>window.ThinkFreelyStarterReference('atmosphere')),false,'an existing board is not overwritten');
 await board.locator('#undo').tap();
 assert.equal(await board.evaluate(()=>state.boardItems[0].x),777);
 assert.ok(await board.evaluate(async()=>!!await picture()));
 assert.deepEqual(errors,[]);assert.deepEqual(outbound,[]);
 console.log('PASS atmosphere: localized starter, five real MP3 clips, optional self-check, movable labels, undo/export, no external requests');
}finally{await browser.close();}
