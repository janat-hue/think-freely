import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium,webkit} = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || 'playwright');
const root = fileURLToPath(new URL('../', import.meta.url));
const base = 'https://think-freely-story.test/';
const isWebKit = process.env.STORY_WEBKIT === '1';
const browser = isWebKit ? await webkit.launch() : await chromium.launch({
 executablePath: process.env.CHROMIUM_PATH || undefined,
 args: ['--no-sandbox','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']
});
try {
 for (const [width,height] of [[1280,800],[1024,768],[768,1024],[390,844],[320,520]]) {
  const mobile = width<=820;
  const context = await browser.newContext({viewport:{width,height},isMobile:mobile,hasTouch:mobile,permissions:isWebKit?[]:['microphone']});
  await context.route('**/*',route=>{
   const u = new URL(route.request().url());
   return u.origin===new URL(base).origin ? route.fulfill({path:root+(u.pathname==='/'?'index.html':u.pathname.slice(1))}) : route.abort();
  });
  const page = await context.newPage(), errors=[];
  page.on('pageerror',error=>errors.push(error.message));page.setDefaultTimeout(7500);
  await page.goto(base+'?lang=cs');
  const get=id=>page.locator('#'+id), rect=id=>get(id).boundingBox(), screenshot=()=>get('canvas').evaluate(c=>c.toDataURL());
  // Draw a figure with a real pointer before opening Write / speak.
  await get('canvas').scrollIntoViewIfNeeded();
  const drawing=await rect('canvas');
  const x=drawing.x+35, y=drawing.y+30;
  await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+18,y+28,{steps:4});await page.mouse.up();
  const picture=await screenshot(), work=await page.evaluate(()=>JSON.stringify(state));
  assert.equal(await page.evaluate(()=>state.strokes.length),1);
  await get('tellToggle').click();
  assert.equal(await get('storyHeading').evaluate(node=>node===document.activeElement),true);
  assert.equal(await get('canvas').getAttribute('aria-label'),'Tvůj obrázek');
  assert.equal(await get('canvas').getAttribute('tabindex'),'-1');
  for(const id of ['pen','erase','undo','boardToggle','mediaToggle','lassoTool']) assert.equal(await get(id).isVisible(),false,id);
  await get('story').fill(('Příběh o postavě na obrázku.\n').repeat(40));
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
  const a=await rect('canvas'), p=await rect('drawer');
  if(mobile){
   assert.ok(a.width<=138);
   assert.equal(await get('storyPictureSize').innerText(),'Zvětšit obrázek');
   await get('storyPictureSize').tap();
   await page.waitForFunction(()=>document.querySelector('#canvas').getBoundingClientRect().width>138);
   assert.equal(await get('storyPictureSize').getAttribute('aria-expanded'),'true');
   assert.equal(await get('storyPictureSize').innerText(),'Zmenšit obrázek');
   await get('storyPictureSize').tap();
   assert.equal(await get('storyPictureSize').getAttribute('aria-expanded'),'false');
   // Exercise the fixed layout in the available space above a software keyboard.
   await page.setViewportSize({width,height:370});
   await page.waitForFunction(()=>parseInt(document.documentElement.style.getPropertyValue('--story-visible-height')) === 370);
   await get('story').focus();
   await get('story').press('End');
   await get('story').press('x');
   const r=await rect('canvas');
   assert.ok(r.y>=-1&&r.y+r.height<150,'picture remains above the text entry space');
   await page.setViewportSize({width,height});
  }else{
   assert.ok(a.x+a.width<p.x,'picture sits left of the writing panel');
   assert.equal(await get('storyPictureSize').isVisible(),false);
  }
  await get('supportDetails').locator('summary').click();
  await get('supportLevel').selectOption('a1');
  await get('support').waitFor();
  await get('support').scrollIntoViewIfNeeded();
  const anchor=await rect('canvas');
  assert.ok(anchor.y>=-1&&anchor.y+anchor.height<=height,'picture remains visible down the story panel');
  if(!isWebKit&&width===390){
   await get('record').tap();
   await page.waitForFunction(()=>recorder?.state==='recording');
   const r=await rect('canvas');assert.ok(r.y>=-1&&r.y+r.height<height);
   await get('stopRecord').tap();await get('voice').waitFor();
   assert.match(await get('voice').getAttribute('src'),/^blob:/);
   await get('voice').evaluate(a=>a.play());await get('voice').evaluate(a=>a.pause());
  }
  assert.equal(await screenshot(),picture,'the original canvas is unchanged');
  assert.equal(await page.evaluate(()=>JSON.stringify(state)),work);
  await get('closeDrawer').click();
  assert.equal(await get('canvas').getAttribute('tabindex'),'0');
  assert.equal(await get('pen').isVisible(),true);
  await get('settingsToggle').click();
  await get('textOnly').check();
  assert.equal(await get('art').isVisible(),false);
  assert.equal(await get('sceneDescription').isVisible(),true);
  await get('textOnly').uncheck();
  await get('contrast').check();
  await get('fontSize').selectOption('200');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await get('shareToggle').click();
  assert.equal(await get('saveImage').isVisible(),true);
  const [exported]=await Promise.all([page.waitForEvent('download'), get('saveImage').click()]);
  assert.equal(exported.suggestedFilename(),'my-world.png');
  assert.deepEqual(errors,[]);
  console.log(`PASS ${isWebKit?'WebKit':'Chromium'} ${width} × ${height}: writing layout, artwork, controls, accessibility and export`);
  await context.close();
 }
} finally { await browser.close(); }
