/* Think Freely: select original ink, not pixels. No remote dependencies. */
(()=>{
'use strict';
const KIND='ink-group';
const groupOf=it=>it?.type===KIND;
const rect=(a,b)=>[[a[0],a[1]],[b[0],a[1]],[b[0],b[1]],[a[0],b[1]]];
const flatPath=s=>{
 const p=s.points,a=p[0],b=p[p.length-1];
 if(s.mode==='rect')return [...rect(a,b),a];
 if(s.mode==='ellipse')return Array.from({length:65},(_,i)=>{
  const t=i*Math.PI/32;return [(a[0]+b[0])/2+Math.cos(t)*Math.max(1,Math.abs(a[0]-b[0])/2),(a[1]+b[1])/2+Math.sin(t)*Math.max(1,Math.abs(a[1]-b[1])/2)];
 });
 if(s.mode==='arrow'){
  const len=Math.hypot(b[0]-a[0],b[1]-a[1]);if(len<2)return [a];
  const angle=Math.atan2(b[1]-a[1],b[0]-a[0]),head=Math.min(len*.48,Math.max(14,s.size*3.5));
  return [a,b,[b[0]-head*Math.cos(angle-.48),b[1]-head*Math.sin(angle-.48)],b,[b[0]-head*Math.cos(angle+.48),b[1]-head*Math.sin(angle+.48)]];
 }
 return s.mode==='line'?[a,b]:p;
};
const distanceTo=(p,a,b)=>{
 const dx=b[0]-a[0],dy=b[1]-a[1],den=dx*dx+dy*dy;
 const t=den?Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/den)):0;
 return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy);
};
function inside(p,poly){
 let hit=false;
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  const a=poly[i],b=poly[j];
  if(distanceTo(p,a,b)<.01)return true;
  if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])hit=!hit;
 }
 return hit;
}
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const crosses=(a,b,c,d)=>cross(a,b,c)*cross(a,b,d)<0&&cross(c,d,a)*cross(c,d,b)<0;
const pointBounds=(points,r=0)=>{
 let l=Infinity,t=l,rr=-Infinity,b=rr;
 for(const [x,y] of points){l=Math.min(l,x);rr=Math.max(rr,x);t=Math.min(t,y);b=Math.max(b,y)}
 return {l:l-r,t:t-r,r:rr+r,b:b+r};
};
const overlap=(a,b)=>a.l<=b.r&&a.r>=b.l&&a.t<=b.b&&a.b>=b.t;
const valid=s=>Boolean(s?.points?.length&&Number.isFinite(s.size));
const cache=new WeakMap();
function geometry(s){
 if(!cache.has(s)){
  const path=flatPath(s);cache.set(s,{path,box:pointBounds(path,s.size/2)});
 }
 return cache.get(s);
}
function contained(s,poly,box){
 const {path,box:b}=geometry(s);
 if(b.l<box.l||b.r>box.r||b.t<box.t||b.b>box.b)return false;
 const padding=Math.max(0,s.size/2-.2);
 for(let i=0;i<path.length;i++){
  const p=path[i],q=path[i-1];
  if(!inside(p,poly))return false;
  for(let j=0,k=poly.length-1;j<poly.length;k=j++){
   const a=poly[j],b=poly[k];
   if(distanceTo(p,a,b)<padding)return false;
   if(q&&(crosses(p,q,a,b)||distanceTo(a,p,q)<padding||distanceTo(b,p,q)<padding))return false;
  }
 }
 return true;
}
function baseBounds(item){
 const w=Math.max(1,item.inkW),h=Math.max(1,item.inkH),a=(item.rotation||0)*Math.PI/180;
 const bw=Math.abs(w*Math.cos(a))+Math.abs(h*Math.sin(a)),bh=Math.abs(w*Math.sin(a))+Math.abs(h*Math.cos(a));
 return {x:item.x-bw/2,y:item.y-bh/2,w:bw,h:bh};
}
if(typeof module!=='undefined'&&module.exports){module.exports={rect,flatPath,pointBounds,inside,contained,baseBounds};return}

const board=window.ThinkFreelyBoard;
if(!board)return;
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
const chooseId=()=>globalThis.crypto?.randomUUID?.()||`ink-${Date.now()}-${Math.random().toString(36).slice(2)}`;
const items=board.items;
const groupMap=()=>new Map(items().filter(groupOf).map(it=>[it.inkId,it]));
const scratch=document.createElement('canvas');scratch.width=W;scratch.height=H;
const maskContext=scratch.getContext('2d');
const transform=(context,g)=>{
 if(!g)return;
 context.translate(g.x,g.y);
 context.rotate((g.rotation||0)*Math.PI/180);
 context.scale(g.scale||1,g.scale||1);
 context.translate(-g.originX,-g.originY);
};
const paintStroke=(target,s,g,masks=[])=>{
 const c=masks.length?maskContext:target;
 if(masks.length)c.clearRect(0,0,W,H);
 c.save();transform(c,g);stroke(g?.inkColor?{...s,color:g.inkColor}:s,c);
 for(const mask of masks)stroke(mask,c);
 c.restore();
 if(masks.length)target.drawImage(scratch,0,0);
};
// Keep the original stroke order, including differences between strokes made before
// and after the same erasure. Only masks already affecting a selected stroke move.
function paintInk(){
 const strokes=state.strokes,groups=groupMap();
 if(!groups.size){
  for(const s of strokes)if(valid(s)&&!s.lassoId)stroke(s);
  if(current)stroke(current);
  return;
 }
 const erasers=[];
 strokes.forEach((s,i)=>{if(valid(s)&&s.mode==='erase')erasers.push({s,i,box:geometry(s).box})});
 if(current?.mode==='erase')erasers.push({s:current,i:strokes.length,box:pointBounds(current.points,current.size/2)});
 const latest=erasers.at(-1)?.i??-1;
 const unchanged=[...groups.values()].every(g=>g.x===g.originX&&g.y===g.originY&&(!g.scale||g.scale===1)&&!g.rotation&&!g.inkColor&& !g.isInkCopy&&latest<g.captureEnd);
 if(unchanged){
  for(const s of strokes)if(valid(s)&&(!s.lassoId||groups.has(s.lassoId)))stroke(s);
  if(current)stroke(current);
  return;
 }
 strokes.forEach((s,i)=>{
  if(!valid(s)||s.mode==='erase')return;
  const g=s.lassoId?groups.get(s.lassoId):null;
  if(s.lassoId&&!g)return;
  const masks=g?(Array.isArray(s.lassoMasks)?s.lassoMasks:[]).map(n=>strokes[n]).filter(e=>valid(e)&&e.mode==='erase'):
   erasers.filter(e=>e.i>i&&overlap(e.box,geometry(s).box)).map(e=>e.s);
  paintStroke(ic,s,g,masks);
 });
 if(current&&current.mode!=='erase')stroke(current);
}
function createSelection(poly,focus){
 if(poly.length<3)return false;
 const box=pointBounds(poly);
 if(box.r-box.l<3||box.b-box.t<3)return false;
 const picked=[],erasers=[],strokes=state.strokes;
 strokes.forEach((s,i)=>{
  if(!valid(s))return;
  if(s.mode==='erase')erasers.push({s,i,box:geometry(s).box});
  else if(!s.lassoId&&contained(s,poly,box))picked.push(i);
 });
 if(!picked.length)return false;
 const {l,r,t,b:bottom}=picked.reduce((b,i)=>{const a=geometry(strokes[i]).box;return {l:Math.min(b.l,a.l),r:Math.max(b.r,a.r),t:Math.min(b.t,a.t),b:Math.max(b.b,a.b)}},{l:Infinity,r:-Infinity,t:Infinity,b:-Infinity});
 const x=(l+r)/2,y=(t+bottom)/2,inkId=chooseId();
 const label='Drawing piece '+(state.lassoSerial||1);
 const item={type:KIND,inkId,label,x,y,originX:x,originY:y,inkW:r-l,inkH:bottom-t,captureEnd:strokes.length};
 change(()=>{
  state.lassoSerial=(state.lassoSerial||1)+1;
  for(const i of picked){
   const s=strokes[i],bb=geometry(s).box;
   s.lassoId=inkId;
   const masks=erasers.filter(e=>e.i>i&&overlap(bb,e.box)).map(e=>e.i);
   if(masks.length)s.lassoMasks=masks;
  }
  (state.boardItems??=[]).push(item);
 }, 'Drawing piece selected. Drag it to move.');
 board.select(items().length-1,focus);
 return true;
}
function duplicate(item){
 const inkId=chooseId(),x=item.x+24>W?item.x-24:item.x+24,y=item.y+24>H?item.y-24:item.y+24;
 change(()=>{
  const copy={...item,inkId,label:'Drawing piece '+(state.lassoSerial||1),x,y,isInkCopy:true};
  state.lassoSerial=(state.lassoSerial||1)+1;
  for(const s of state.strokes.filter(s=>s.lassoId===item.inkId))state.strokes.push({...s,lassoId:inkId});
  state.boardItems.push(copy);
 },'Drawing piece duplicated.');
 board.select(items().length-1);
}
function remove(item){
 const at=items().indexOf(item);if(at<0)return;
 board.clearSelection();
 // Keep the indices, so saved erasure references stay valid.
 change(()=>{
  items().splice(at,1);
  state.strokes.forEach((s,i)=>{if(s.lassoId===item.inkId)state.strokes[i]={mode:'removed-ink'}});
 },'Drawing piece removed.');
}
window.ThinkFreelyLasso=Object.freeze({baseBounds,paintInk,duplicate,remove});

const el=(tag,attrs={},label='')=>{
 const n=document.createElement(tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));n.textContent=label;return n;
};
const button=(label,fn)=>{const n=el('button',{type:'button'},label);n.onclick=fn;return n};
const stage=$('stage'),svgNS='http://www.w3.org/2000/svg';
const overlay=document.createElementNS(svgNS,'svg');overlay.id='lassoGuide';
overlay.setAttribute('viewBox',`0 0 ${W} ${H}`);overlay.setAttribute('preserveAspectRatio','none');
overlay.setAttribute('aria-hidden','true');
const guides=['lassoHalo','lassoEdge'].map(c=>{
 const p=document.createElementNS(svgNS,'path');p.setAttribute('class',c);p.setAttribute('vector-effect','non-scaling-stroke');overlay.append(p);return p;
});
stage.append(overlay);
const css=el('style',{},`
 .lassoBar{padding:6px 12px;display:flex;flex-wrap:wrap;gap:6px;align-items:center}
 .lassoBar[hidden],#lassoGuide[hidden],.lassoBar [hidden]{display:none!important}
 .lassoBar button,.lassoBar input{min-height:44px}
 .lassoBar input[type=color]{width:44px;height:44px;padding:4px;vertical-align:middle}
 .lassoBar label{display:inline-flex;align-items:center;gap:4px}
 .lassoBar .muted{margin:0;flex-basis:100%}
 #lassoGuide{position:absolute;pointer-events:none;z-index:3;overflow:hidden}
 #lassoGuide path{stroke-linecap:round;stroke-linejoin:round}
 .lassoHalo{fill:none;stroke:#fff;stroke-width:4}
 .lassoEdge{fill:#4c659222;stroke:#243350;stroke-width:2;stroke-dasharray:6 4}
 #canvas[data-lasso-cursor=yes]{cursor:crosshair}
 #stage[data-lasso-selecting=yes],#stage[data-lasso-selecting=yes] #canvas,
 #stage[data-lasso-moving=yes] #canvas{touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
 #stage[data-lasso-selecting=yes] .mediaLayer,#stage[data-lasso-selecting=yes] .mediaLayer *{pointer-events:none!important}
 .lassoHint{position:absolute;z-index:6;left:8px;top:8px;max-width:calc(100% - 16px);pointer-events:none;background:var(--paper);color:var(--ink);border:1px solid var(--accent);border-radius:8px;padding:2px 8px;font-size:.875rem;font-weight:650;box-shadow:0 1px 5px #0002}
 .lassoOptions{padding:0 12px 4px}.lassoOptions summary{font-size:.875rem}
 @media print{.lassoHint,.lassoOptions{display:none!important}}
 .resizeTools[data-ink-selected=yes]{display:none!important}
`);document.head.append(css);
const selectBar=el('div',{class:'lassoBar',id:'lassoSelection',hidden:'','aria-label':'Drawing selection'});
const directions=el('p',{class:'lassoHint',id:'lassoDirections',role:'status',hidden:''});
stage.append(directions);
const lassoButton=button('Lasso & Move',()=>setMode(mode==='lasso'||mode==='lassoTap'?'pen':'lasso'));
lassoButton.id='lassoTool';lassoButton.setAttribute('aria-controls',selectBar.id);
lassoButton.setAttribute('aria-describedby',directions.id);
$('boardMove').after(lassoButton);
const twoTap=button('Two-tap selection',()=>{
 setMode(mode==='lassoTap'?'lasso':'lassoTap');
 canvas.focus({preventScroll:true});
});
twoTap.id='lassoTwoTap';twoTap.setAttribute('aria-pressed','false');
const cancel=button('Cancel',()=>setMode(mode==='lassoPlace'?'boardMove':'pen'));
selectBar.append(twoTap,cancel);
const actions=el('div',{class:'lassoBar',id:'lassoActions',hidden:'','aria-label':'Drawing piece controls'});
const color=el('input',{type:'color',id:'lassoColor',value:'#253c42','aria-label':'Drawing piece colour'});
let keyPoint=[W/2,H/2];
const isSelect=()=>mode==='lasso'||mode==='lassoTap';
const isEditing=()=>mode==='boardMove'&&groupOf(board.activeItem());
const edit=(fn,msg)=>{const it=board.activeItem();if(groupOf(it))change(()=>fn(it),msg)};
const smaller=button('−',()=>edit(it=>{it.scale=clamp((it.scale||1)/1.2,.2,5)},'Drawing piece made smaller.'));
const larger=button('+',()=>edit(it=>{it.scale=clamp((it.scale||1)*1.2,.2,5)},'Drawing piece made larger.'));
smaller.setAttribute('aria-label','Make drawing piece smaller');larger.setAttribute('aria-label','Make drawing piece larger');
const rotateOptions=el('div',{class:'lassoBar',id:'lassoRotateOptions',hidden:''});
const rotate=(angle)=>edit(it=>{it.rotation=((it.rotation||0)+angle+360)%360},'Drawing piece rotated.');
const rotateButton=button('Rotate',()=>{rotateOptions.hidden=!rotateOptions.hidden;rotateButton.setAttribute('aria-expanded',String(!rotateOptions.hidden))});
rotateButton.setAttribute('aria-controls',rotateOptions.id);rotateButton.setAttribute('aria-expanded','false');
const left=button('↶ Left',()=>rotate(-15)),right=button('↷ Right',()=>rotate(15));
left.setAttribute('aria-label','Rotate drawing piece left 15 degrees');right.setAttribute('aria-label','Rotate drawing piece right 15 degrees');
rotateOptions.append(left,right,button('Reset angle',()=>edit(it=>{delete it.rotation},'Original angle restored.')));
color.addEventListener('change',()=>edit(it=>{it.inkColor=color.value},'Drawing piece recoloured.'));
const resetColor=button('Original colours',()=>edit(it=>{delete it.inkColor},'Original colours restored.'));
const colorLabel=el('label',{for:color.id},'Colour');colorLabel.append(color);
const copy=button('Copy',()=>{const it=board.activeItem();if(groupOf(it))duplicate(it)});
const place=button('Place',()=>{setMode('lassoPlace');canvas.focus({preventScroll:true})});
place.setAttribute('aria-label','Place drawing piece without dragging');
actions.append(smaller,larger,rotateButton,colorLabel,copy,place,resetColor,rotateOptions);
const extras=el('details',{class:'lassoOptions',hidden:''});
const extraLabel=el('summary',{},'Selection options');
extras.append(extraLabel,selectBar,actions);
stage.after(extras);

let gesture=null,first=null,showKeys=false,missed=false,previousHint='',previousExtraLabel='';
function languageText(el,key){if(window.ThinkFreelyI18n)window.ThinkFreelyI18n.dynamic(el,key);else el.textContent=key}
function positionGuide(){
 const a=canvas.getBoundingClientRect(),b=stage.getBoundingClientRect();
 Object.assign(overlay.style,{left:(a.left-b.left+stage.scrollLeft)+'px',top:(a.top-b.top+stage.scrollTop)+'px',width:a.width+'px',height:a.height+'px'});
}
function drawGuide(){
 const isTap=mode==='lassoTap';
 const p=gesture?.points;
 const lines=(mode==='lasso'&&p?.length)?p:(isTap&&first)?rect(first,showKeys?keyPoint:(gesture?.end||first)):null;
 let d=lines?.length?'M'+lines.map(v=>v.join(',')).join(' L')+(lines.length>=3?' Z':''):'';
 if(showKeys&&(mode==='lassoTap'||mode==='lassoPlace')){
  const [x,y]=keyPoint;d+=` M${x-12},${y} H${x+12} M${x},${y-12} V${y+12}`;
 }
 if(isTap&&first&&!showKeys&&!gesture){const [x,y]=first;d+=` M${x-8},${y} H${x+8} M${x},${y-8} V${y+8}`}
 overlay.toggleAttribute('hidden',!d);guides.forEach(n=>n.setAttribute('d',d));if(d)positionGuide();
}
function cancelGuide(){
 const id=gesture?.id;gesture=null;first=null;showKeys=false;missed=false;
 if(id!==undefined&&canvas.hasPointerCapture(id))canvas.releasePointerCapture(id);
 drawGuide();
}
function syncUI(){
 const selecting=isSelect(),placing=mode==='lassoPlace',editing=isEditing(),textOnly=$('textOnly').checked;
 lassoButton.hidden=textOnly;
 extras.hidden=textOnly||(!selecting&&!placing&&!editing);
 if(extras.hidden)extras.open=false;
 if(placing)extras.open=false;
 const extra=editing?'Edit drawing piece':'Selection options';
 if(extra!==previousExtraLabel){previousExtraLabel=extra;languageText(extraLabel,extra)}
 directions.hidden=textOnly||(!selecting&&!placing&&!editing);
 stage.dataset.lassoSelecting=selecting||placing?'yes':'no';
 stage.dataset.lassoMoving=editing?'yes':'no';
 selectBar.hidden=textOnly||(!selecting&&!placing);actions.hidden=textOnly||!editing;
 twoTap.hidden=placing;
 lassoButton.setAttribute('aria-pressed',String(selecting));
 twoTap.setAttribute('aria-pressed',String(mode==='lassoTap'));
 canvas.dataset.lassoCursor=selecting||placing?'yes':'no';
 const resizeTools=$('itemScale')?.closest('.resizeTools');
 if(resizeTools)resizeTools.dataset.inkSelected=editing?'yes':'no';
 const hint=editing?'Drag to move':mode==='lassoTap'?(first?'Tap the opposite corner':'Tap one corner'):placing?'Tap to place':missed?'Circle around the whole drawing':'Draw a loop around your drawing';
 if(hint!==previousHint){previousHint=hint;languageText(directions,hint)}
 if(editing){
  const it=board.activeItem();if(document.activeElement!==color)color.value=it.inkColor||state.strokes.find(s=>s.lassoId===it.inkId)?.color||'#253c42';
  resetColor.hidden=!it.inkColor;
 }else if(!rotateOptions.hidden){rotateOptions.hidden=true;rotateButton.setAttribute('aria-expanded','false')}
}
const priorMode=setMode;
setMode=function(m){
 if(mode!==m)cancelGuide();
 priorMode(m);
 syncUI();drawGuide();
};
$('textOnly').addEventListener('change',()=>{if($('textOnly').checked&&(isSelect()||mode==='lassoPlace'))setMode('pen');syncUI()});
document.addEventListener('thinkfreely:boardrender',()=>{syncUI();if(!overlay.hasAttribute('hidden'))positionGuide()});
new ResizeObserver(()=>{if(!overlay.hasAttribute('hidden'))positionGuide()}).observe(canvas);
function selectPolygon(poly,focus=true){
 first=null;showKeys=false;drawGuide();
 if(!createSelection(poly,focus)){missed=true;syncUI();notify('No complete drawing lines selected. Try circling a little farther out.')}
}
function tap(p,focus){
 if(mode==='lassoPlace'){
  edit(it=>{it.x=p[0];it.y=p[1]},'Drawing piece placed.');
  setMode('boardMove');return;
 }
 if(!first){first=p;syncUI();drawGuide();notify('First corner set. Choose the opposite corner.');return}
 selectPolygon(rect(first,p),focus);
}
const applies=()=>isSelect()||mode==='lassoPlace';
// Safari can deliver native touch events alongside pointer events. Consume
// movement starting on the canvas only; controls and page margins still scroll.
for(const type of ['touchstart','touchmove'])canvas.addEventListener(type,e=>{
 if((applies()||isEditing()||mode==='boardMove')&&e.cancelable)e.preventDefault();
},{passive:false});
canvas.addEventListener('pointerdown',e=>{
 if(!applies())return;
 e.stopImmediatePropagation();
 if(gesture||e.button>0||e.isPrimary===false)return;
 e.preventDefault();
 if(mode==='lasso'&&board.dragPlaced(e))return;
 showKeys=false;missed=false;syncUI();
 if(e.pointerType!=='touch')canvas.focus({preventScroll:true});
 const p=point(e);gesture={id:e.pointerId,points:[p],end:p,client:[e.clientX,e.clientY]};
 canvas.setPointerCapture(e.pointerId);drawGuide();
},true);
canvas.addEventListener('pointermove',e=>{
 if(!applies())return;
 e.stopImmediatePropagation();
 if(gesture?.id!==e.pointerId)return;
 e.preventDefault();const p=point(e);gesture.end=p;
 const last=gesture.points.at(-1);
 if(mode==='lasso'&&Math.hypot(p[0]-last[0],p[1]-last[1])>=2)gesture.points.push(p);
 drawGuide();
},true);
for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,e=>{
 if(!applies())return;
 e.stopImmediatePropagation();
 if(gesture?.id!==e.pointerId)return;
 const g=gesture;gesture=null;
 if(e.type!=='pointerup'){drawGuide();return}
 const p=point(e);
 if(mode==='lasso'){
  const last=g.points.at(-1);if(Math.hypot(last[0]-p[0],last[1]-p[1])>=2)g.points.push(p);
  selectPolygon(g.points,e.pointerType!=='touch');
 }else if(Math.hypot(e.clientX-g.client[0],e.clientY-g.client[1])<=12)tap(p,e.pointerType!=='touch');
 drawGuide();
},true);
canvas.addEventListener('keydown',e=>{
 if(!applies()||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='Escape'){e.preventDefault();setMode(mode==='lassoPlace'?'boardMove':'pen');return}
 if(mode==='lasso'&&e.key==='Enter'){e.preventDefault();setMode('lassoTap');showKeys=true;drawGuide();return}
 if(mode==='lasso')return;
 const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
 if(delta){e.preventDefault();const step=e.shiftKey?2:24;keyPoint=[clamp(keyPoint[0]+delta[0]*step,0,W),clamp(keyPoint[1]+delta[1]*step,0,H)];showKeys=true;drawGuide();return}
 if(e.key==='Enter'||e.key===' '){e.preventDefault();tap(keyPoint.slice());drawGuide()}
},true);
syncUI();drawGuide();
})();
