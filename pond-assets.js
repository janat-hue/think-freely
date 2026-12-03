/* Prepared local artwork for the pond scene. Objects remain separate catalogue entries. */
(()=>{
'use strict';
const base='assets/pond/';
const catalogue=[
 ['frog','Frog','','toad'],
 ['fisher','Fisher','','angler fisherman'],
 ['pond-tent','Camping tent','',''],
 ['fishing-rod','Fishing rod','',''],
 ['landing-net','Landing net','','']
];
const sprites={
 frog:{rect:[40,134,555,422],size:[112,85]},
 fisher:{rect:[822,0,234,610],size:[65,170]},
 'pond-tent':{rect:[0,727,625,454],size:[158,115]},
 'landing-net':{rect:[661,637,580,609],size:[110,116]},
 'fishing-rod':{size:[110,134]}
};
const imgs=new Map();
function request(file){
 if(imgs.has(file))return imgs.get(file);
 const img=new Image(), item={img,ready:false,promise:null};
 imgs.set(file,item);
 item.promise=new Promise(resolve=>{
  img.onload=()=>{
   item.ready=true;resolve();
   if(file==='sheet.webp'){
    for(const preview of document.querySelectorAll('canvas[data-pond-preview]'))paintPreview(preview);
   }
   if(state.scene==='pond'||state.objects.some(o=>has(o.kind)))draw();
  };
  img.onerror=()=>resolve();
  img.src=base+file;
 });
 return item;
}
const has=kind=>Object.hasOwn(sprites,kind);
function paintRod(c){
 c.lineCap='round';c.lineJoin='round';
 c.strokeStyle='#253732';c.lineWidth=5;c.beginPath();c.moveTo(-44,56);c.quadraticCurveTo(-8,7,43,-55);c.stroke();
 c.strokeStyle='#9cab9a';c.lineWidth=1.6;c.beginPath();c.moveTo(-41,54);c.quadraticCurveTo(-7,7,43,-55);c.stroke();
 c.strokeStyle='#755336';c.lineWidth=9;c.beginPath();c.moveTo(-46,59);c.lineTo(-27,33);c.stroke();
 c.strokeStyle='#b69268';c.lineWidth=4;c.beginPath();c.moveTo(-46,58);c.lineTo(-26,33);c.stroke();
 c.fillStyle='#283637';c.beginPath();c.arc(-27,27,9,0,Math.PI*2);c.fill();
 c.fillStyle='#b0beb9';c.beginPath();c.arc(-27,27,5,0,Math.PI*2);c.fill();
 c.strokeStyle='#595742';c.lineWidth=1.1;c.beginPath();c.moveTo(43,-55);c.quadraticCurveTo(57,-29,51,2);c.stroke();
 c.fillStyle='#ad482f';c.beginPath();c.arc(51,4,3.8,0,Math.PI*2);c.fill();
}
function stamp(c,kind,x,y,scale){
 const spec=sprites[kind];
 if(!spec)return;
 const [w,h]=spec.size;
 if(kind==='fishing-rod'){
  c.save();c.translate(x,y);c.scale(scale,scale);paintRod(c);c.restore();
 }else{
  const sheet=request('sheet.webp');
  if(sheet.ready)c.drawImage(sheet.img,...spec.rect,x-w*scale/2,y-h*scale/2,w*scale,h*scale);
 }
}
function paintPreview(el){
 const c=el.getContext('2d');
 c.clearRect(0,0,el.width,el.height);
 const id=el.dataset.pondPreview,[w,h]=sprites[id].size;
 stamp(c,id,el.width/2,el.height/2,Math.min(76/w,91/h));
}
function preview(id){
 const el=document.createElement('canvas');
 el.dataset.pondPreview=id;el.className='objectFigure';
 el.width=96;el.height=110;el.style.width='54px';el.style.height='62px';
 el.setAttribute('aria-hidden','true');paintPreview(el);
 return el;
}
function background(c,w,h){
 const bg=request('bg.webp');
 if(bg.ready)c.drawImage(bg.img,0,0,w,h);
 else{
  // Preserve a readable pond impression for this frame or if the image is unavailable.
  c.fillStyle='#d2e3e3';c.fillRect(0,0,w,h);
  c.fillStyle='#7fa4a0';c.fillRect(0,h*.32,w,h*.48);
  c.fillStyle='#91a665';c.beginPath();c.moveTo(0,h*.61);c.quadraticCurveTo(w*.50,h*.54,w,h*.83);
  c.lineTo(w,h);c.lineTo(0,h);c.closePath();c.fill();
 }
}
function bounds(kind,x,y,s){
 const [w,h]=sprites[kind].size.map(n=>n*s);
 return {x:x-w/2,y:y-h/2,w,h};
}
async function readyFor(snapshot){
 const waits=[];
 if(snapshot.scene==='pond')waits.push(request('bg.webp').promise);
 if(snapshot.objects.some(o=>has(o.kind)&&o.kind!=='fishing-rod'))waits.push(request('sheet.webp').promise);
 if(waits.length){await Promise.all(waits);draw();}
}
window.ThinkFreelyPond=Object.freeze({catalogue,has,stamp,preview,background,bounds,readyFor});
})();
