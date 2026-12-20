import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const url='https://think-freely-gta-locales.test/';
const cases={
 sk:['Zahraj si doručovaciu misiu','Obchod','Správne','Misia splnená','GTA / GTA VI · slovíčka','Herná angličtina','Ďalšie hry · slovíčka'],
 de:['Spiel die Liefermission','Laden','Richtig','Mission geschafft','GTA / GTA VI · Wortkarten','Englisch fürs Gaming','Weitere Spiele · Wortkarten'],
 uk:['Зіграй у місію з доставки','Магазин','Правильно','Місію виконано','GTA / GTA VI · словничок','Англійська для ігор','Інші ігри · словничок']
};
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const ctx=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:320,height:820},reducedMotion:'reduce'});
 const errors=[];
 await ctx.route('**/*',route=>{
  const u=new URL(route.request().url());if(u.origin!==new URL(url).origin)return route.abort();
  return route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}).catch(()=>route.abort());
 });
 const p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7500);
 for(const [language,[heading,shop,yes,done,category,hub,more]] of Object.entries(cases)){
  await p.goto(url+'?lang='+language+'&sample=gta-english#winter-example');
  const mission=p.locator('.gta-play'),status=mission.getByRole('status'),prompt=mission.locator('.gta-play-prompt');
  await mission.getByRole('heading',{name:heading,exact:true}).waitFor();
  assert.equal(await mission.getAttribute('lang'),language);
  assert.equal(await p.locator('#winterExampleImage').getAttribute('lang'),language);
  assert.equal(await prompt.getAttribute('lang'),'en');
  assert.equal(await prompt.innerText(),'Pick up the parcel at the shop.');
  assert.equal(await mission.locator(':scope > details').getAttribute('open'),null);
  await mission.locator(':scope > details > summary').tap();
  const translated=await p.evaluate(lang=>ThinkFreelyGameTranslations[lang],language);
  assert.equal(await mission.locator(':scope > details > p').innerText(),translated.live.hints[0]);
  await mission.getByRole('button',{name:'B · '+shop,exact:true}).tap();
  assert.match(await status.innerText(),new RegExp(yes));
  assert.equal(await prompt.innerText(),'If the north bridge is closed, cross the south bridge instead.');
  await mission.getByRole('button',{name:'A · '+translated.live.locations.north}).tap();
  assert.match(await status.innerText(),new RegExp(translated.live.notes.closed.replace('?','')));
  const selector=p.locator('#interfaceLanguage');
  await selector.selectOption('en');
  assert.equal(await mission.getAttribute('data-step'),'1','changing language keeps your progress');
  assert.match(await status.innerText(),/Not yet/);
  await selector.selectOption(language);
  await mission.getByRole('button',{name:'B · '+translated.live.locations.south}).tap();
  await mission.getByRole('button',{name:'A · '+translated.live.locations.marina}).tap();
  assert.match(await status.innerText(),new RegExp(done));
  assert.equal(await p.locator('#gaming-english>summary').innerText(),hub);
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'narrow mobile width');
  assert.deepEqual(await p.evaluate(()=>{
   const loc=ThinkFreelyGameTranslations[document.documentElement.lang];
   return [loc.gta.definitions.map(g=>g.length),loc.more.definitions.map(g=>g.length)];
  }),[[8,6,16,4],[5,5,5,5]]);
  const glossary=p.locator('#winter-example .atmosphere-support').filter({has:p.getByText(translated.gta.glossary,{exact:true})});
  await glossary.getByText(translated.gta.glossary,{exact:true}).tap();
  assert.equal(await glossary.locator('dt').count(),34);
  assert.equal(await glossary.locator('dt').first().innerText(),'Wasted');
  assert.equal(await glossary.locator('dd').first().innerText(),translated.gta.definitions[0][0]);
  assert.match(await p.locator('#openWinterBoard').getAttribute('href'),new RegExp('lang='+language));
  await p.locator('#createToggle').tap();
  const options=p.locator('#objectCategory option');
  assert.equal(await options.filter({hasText:category}).count(),1);
  assert.equal(await options.filter({hasText:more}).count(),1);
  await p.locator('#closeDrawer').tap();
  await p.locator('#starterPicture').selectOption('soup');
  assert.equal(await p.locator('#winter-example .soup-match').isVisible(),true);
  assert.equal(await mission.isVisible(),false);
  await p.goto(url+'?lang='+language+'#gaming-english');
  const moreSection=p.locator('#gaming-english .atmosphere-support').filter({has:p.getByRole('heading',{name:translated.more.title,exact:true})});
  await moreSection.locator('summary').filter({hasText:'🚌 Fortnite'}).tap();
  assert.equal(await moreSection.locator('dt').first().innerText(),'Battle Bus');
  assert.equal(await moreSection.locator('dd').first().innerText(),translated.more.definitions[0][0]);

 }
 assert.deepEqual(errors,[]);
 console.log('PASS Slovak, German, Ukrainian help and feedback; original English tasks; glossary, gallery and progress across language changes at 320px');
}finally{await browser.close();}
