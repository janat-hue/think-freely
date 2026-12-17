/* Render Think Freely's starter boards from its own backgrounds and gallery objects. */
import {writeFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=new URL('../',import.meta.url),origin='https://think-freely-render.test';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try {
 const p=await browser.newPage();
 await p.route('**/*',r=>{
  const u=new URL(r.request().url());
  if(u.origin!==origin)return r.abort();
  if(u.pathname==='/')return r.fulfill({contentType:'text/html',body:'<!doctype html><canvas width="960" height="720"></canvas>'});
  return r.fulfill({path:fileURLToPath(new URL(u.pathname.slice(1),root))});
 });
 await p.goto(origin);
 const images=await p.evaluate(async()=>{
  async function load(url){const i=new Image();i.src=url;await i.decode();return i;}
  const [pond,sprites,scenes,animals,nature]=await Promise.all([
   'pond/bg.webp','pond/sheet.webp','realistic/scene.webp','realistic/animals.webp','realistic/nature-ecosystems.webp'
  ].map(u=>load('/assets/'+u)));
  const c=document.querySelector('canvas'),g=c.getContext('2d',{willReadFrequently:true});
  g.imageSmoothingQuality='high';
  function shadow(x,y,w,h,opacity=.24){
   g.save();g.translate(x,y);g.scale(w,h);
   const sh=g.createRadialGradient(0,0,0,0,0,1);
   sh.addColorStop(0,'rgba(39,31,18,'+opacity+')');sh.addColorStop(1,'rgba(39,31,18,0)');
   g.fillStyle=sh;g.fillRect(-1,-1,2,2);g.restore();
  }
  function sticker(atlas,rect,cx,foot,w,h,rotate=0,ground=1){
   shadow(cx,foot-1,w*.62,h*.076,ground*.22);
   g.save();g.translate(cx,foot-h/2);g.rotate(rotate);g.drawImage(atlas,...rect,-w/2,-h/2,w,h);g.restore();
  }
  g.drawImage(pond,0,0,960,720);
  sticker(sprites,[0,727,625,454],203,581,179,130);
  sticker(sprites,[822,0,234,610],730,581,72,187);
  sticker(sprites,[661,637,580,609],795,594,66,70);
  sticker(sprites,[40,134,555,422],683,514,18,14,0,.7);
  const summer=c.toDataURL('image/webp',.88);
  // Crop the woodland tile from the scene atlas. Warm its foliage for autumn.
  g.drawImage(scenes,724,543,724,543,0,0,960,720);
  const colors=g.getImageData(0,0,960,720),px=colors.data;
  for(let i=0;i<px.length;i+=4){
   const r=px[i],green=px[i+1],b=px[i+2];
   const foliage=Math.min(1,Math.max(0,(green-b-5)/38))*Math.min(1,Math.max(0,(green-r+30)/39));
   const y=Math.floor(i/(960*4)), canopy=.58-.29*Math.min(1,Math.max(0,(y-260)/440));
   const warm=foliage*canopy;
   px[i]=r+(Math.min(255,green*1.14+40)-r)*warm;
   px[i+1]=green+(green*.79-green)*warm;
   px[i+2]=b+(b*.79-b)*warm;
  }
  g.putImageData(colors,0,0);
  sticker(animals,[37,665,240,253],630,557,71,75);
  sticker(nature,[682,451,176,198],257,599,28,32);
  sticker(nature,[682,451,176,198],286,603,18,21,.14);
  sticker(nature,[671,231,197,198],574,624,26,27,-.32,.5);
  sticker(nature,[923,231,133,198],607,627,11,15,.53);
  sticker(nature,[923,231,133,198],585,638,10,14,-.38);
  return [summer,c.toDataURL('image/webp',.88)];
 });
 for(const [i,season] of ['summer','autumn'].entries()){
  if(!images[i].startsWith('data:image/webp;base64,'))throw Error('WebP export unavailable');
  writeFileSync(new URL('assets/examples/'+season+'-board.webp',root),Buffer.from(images[i].split(',')[1],'base64'));
 }
} finally { await browser.close(); }
