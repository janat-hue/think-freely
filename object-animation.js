/* Optional motion for gallery objects. Only arrival updates the saved object position. */
(()=>{
'use strict';
const oceanExample=new URLSearchParams(location.search).get('example')==='ocean';
const waterScenes=new Set(['photo-open-ocean','photo-sea-coast','photo-freshwater-river','photo-reservoir','photo-mountain-stream','coast']);
const galleryGroup=new Map(Object.entries(window.ThinkFreelyRealistic?.catalogue||{}).flatMap(([group,items])=>items.map(([id])=>[id,group])));
function manner(kind){
 const group=galleryGroup.get(kind);
 if(group==='Cartoon characters'){
  if(/yellow-sponge|pink-starfish|grumpy-cuttlefish/.test(kind))return 'swim';
  if(/lantern-bat|library-ghost/.test(kind))return 'fly';
  if(/skate-boy|sprout-robot/.test(kind))return 'roll';
  return 'step';
 }
 if(group==='Birds'&&!/(penguin|ostrich|hen|chicken|turkey)/.test(kind)||kind==='bird')return 'fly';
 if(group==='Animals'||group==='People'||group==='Jobs'||group==='Historical people'||kind.startsWith('photo-clinic-person-')||/^(person|dog|cat|rabbit|frog|horse)$/.test(kind)){
  return /wheelchair|seated/.test(kind)?'roll':'step'
 }
 if(group==='Vehicles'||kind==='car'||kind==='bicycle'||kind==='boat'||kind==='train'||kind==='photo-compact-car')return 'roll';
 if(group==='Marine animals'||group==='Freshwater fish')return 'swim';
 return 'sway';
}
const styles={fly:[115,-65,8,7],step:[66,-7,4,0],roll:[128,0,0,0],swim:[117,-27,4,14],sway:[23,-30,10,8]};
const stage=$('stage'),note=$('winterBoardNote'),duration=6200,board=window.ThinkFreelyBoard;
const motion={
 'photo-sea-dolphin':[155,-124,-7,0],
 'photo-sea-lionfish':[-131,18,10,12],
 'photo-sea-ray':[-166,-35,-5,18],
 'photo-anatomy-skeleton':[35,-42,-29,0],
 'photo-cell-phage':[22,-73,17,20]
};
const labels={
 sk:['Rozhýbať predmet','Rozhýbať všetko','Zastaviť pohyb','Zrušiť výber','Ťukni na predmet na tabuli. Klávesnicou ho môžeš vybrať aj zo zoznamu.'],
 it:['Anima un oggetto','Anima tutto','Ferma il movimento','Annulla la selezione','Tocca un oggetto sulla lavagna. Con la tastiera puoi anche sceglierlo dall’elenco.'],

 cs:['Rozhýbat objekt','Rozhýbat vše','Zastavit pohyb','Zrušit výběr','Klepni na objekt na tabuli. Klávesnicí jej můžeš vybrat i v seznamu objektů.'],
 en:['Animate an object','Animate everything','Stop motion','Cancel selection','Tap an object on the board. With a keyboard, you can also choose it from the list of objects.'],
 uk:['Оживити об’єкт','Оживити все','Зупинити рух','Скасувати вибір','Торкнися об’єкта на дошці. За допомогою клавіатури його можна також обрати зі списку.'],
 fr:['Animer un objet','Tout animer','Arrêter le mouvement','Annuler la sélection','Touche un objet sur le tableau. Au clavier, tu peux aussi le choisir dans la liste des objets.'],
 de:['Ein Objekt animieren','Alles animieren','Bewegung stoppen','Auswahl abbrechen','Tippe auf ein Objekt auf der Tafel. Mit der Tastatur kannst du es auch in der Objektliste auswählen.'],
 es:['Animar un objeto','Animarlo todo','Detener el movimiento','Cancelar selección','Toca un objeto de la pizarra. Con el teclado también puedes elegirlo en la lista de objetos.']
};
const routeLabels={
 sk:['Doplávaj sem','Vyber cieľ ťuknutím na tabuľu. Na klávesnici použi šípky a Enter.','Predmet doplával na vybrané miesto.','Cieľ: {x} % zľava, {y} % zhora.'],
 it:['Nuota fin qui','Tocca il punto di arrivo sulla lavagna. Con la tastiera usa le frecce e Invio.','L’oggetto è arrivato a destinazione.','Arrivo: {x}% da sinistra, {y}% dall’alto.'],

 "cs": [
  "Doplav sem",
  "Vyber cíl klepnutím na tabuli. Klávesnicí použij šipky a Enter.",
  "Objekt doplul na zvolené místo.",
  "Cíl: {x} % zleva, {y} % shora."
 ],
 "en": [
  "Move to a spot",
  "Tap the destination on the board. With a keyboard, use the arrows and Enter.",
  "The object reached its destination.",
  "Destination: {x}% across, {y}% down."
 ],
 "uk": [
  "Рух до цілі",
  "Торкнися місця призначення на дошці. На клавіатурі використовуй стрілки та Enter.",
  "Об’єкт дістався до цілі.",
  "Ціль: {x}% зліва, {y}% згори."
 ],
 "fr": [
  "Aller à un endroit",
  "Touche la destination sur le tableau. Au clavier, utilise les flèches et Entrée.",
  "L’objet est arrivé à destination.",
  "Destination : {x} % depuis la gauche, {y} % depuis le haut."
 ],
 "de": [
  "Zum Ziel bewegen",
  "Tippe auf das Ziel auf der Tafel. Mit der Tastatur nutze die Pfeiltasten und Enter.",
  "Das Objekt hat sein Ziel erreicht.",
  "Ziel: {x} % von links, {y} % von oben."
 ],
 "es": [
  "Mover a un lugar",
  "Toca el destino en la pizarra. Con el teclado, usa las flechas y Enter.",
  "El objeto ha llegado a su destino.",
  "Destino: {x} % desde la izquierda, {y} % desde arriba."
 ]
};
const controls=document.createElement('div'),one=document.createElement('button'),all=document.createElement('button'),go=document.createElement('button'),jump=document.createElement('button'),hint=document.createElement('span');
controls.className='ocean-preview-controls';controls.hidden=true;
one.id='oceanMotionOne';all.id='oceanMotion';go.id='oceanMotionGo';jump.id='sportMotionJump';one.type=all.type=go.type=jump.type='button';jump.hidden=true;
hint.id='oceanMotionHint';hint.className='muted';hint.setAttribute('role','status');
for(const el of [one,all,go,jump,hint])el.setAttribute('data-ui-preserve','');
controls.append(one,all,go,jump,hint);(note||stage).before(controls);
const marker=document.createElement('span');marker.id='oceanTargetMarker';marker.hidden=true;marker.setAttribute('aria-hidden','true');stage.append(marker);
const targetStatus=document.createElement('span');targetStatus.className='screenreader';targetStatus.setAttribute('role','status');targetStatus.setAttribute('data-ui-preserve','');controls.append(targetStatus);
const overlay=document.createElement('canvas'),backing=document.createElement('canvas');
overlay.id='oceanMotionPreview';overlay.hidden=true;overlay.setAttribute('aria-hidden','true');stage.append(overlay);
const view=overlay.getContext('2d'),staticView=backing.getContext('2d');
const css=document.createElement('style');css.textContent='.ocean-preview-controls{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:4px 12px}.ocean-preview-controls .muted:not(:empty){flex-basis:100%}.stage[data-ocean-pick] #canvas{cursor:crosshair!important}#oceanTargetMarker{position:absolute;width:24px;height:24px;border:3px solid white;box-shadow:0 0 0 2px var(--accent);border-radius:50%;pointer-events:none;z-index:6;transform:translate(-50%,-50%)}.stage #oceanMotionPreview{position:absolute;z-index:2;display:block;max-width:none;aspect-ratio:auto;pointer-events:none;box-shadow:none;background:transparent}@media print{.ocean-preview-controls,.stage #oceanMotionPreview{display:none!important}}';document.head.append(css);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let playing=false,preparing=false,af=0,version=0,start=null,last=-Infinity,phase=null,picking=false,pointer=null;
let source=null,targets=new Set(),aiming=null,route=null,phaseTime=0;
const routeWords=()=>routeLabels[document.documentElement.lang]||routeLabels.en;
const bounded=(n,max)=>Math.max(0,Math.min(max,n));
function markTarget(){
 marker.hidden=!aiming;
 if(!aiming)return;
 const r=canvas.getBoundingClientRect(),s=stage.getBoundingClientRect();
 Object.assign(marker.style,{left:(r.left-s.left+stage.scrollLeft+aiming.x*r.width/W)+'px',top:(r.top-s.top+stage.scrollTop+aiming.y*r.height/H)+'px'});
 label(targetStatus,routeWords()[3].replace('{x}',Math.round(100*aiming.x/W)).replace('{y}',Math.round(100*aiming.y/H)));
}
new ResizeObserver(markTarget).observe(canvas);
const showByDefault=()=>oceanExample&&state.scene==='photo-open-ocean';
const canPlay=()=>state.objects.length>0&&(mode==='boardMove'||showByDefault())&&!$('textOnly').checked&&!document.body.classList.contains('story-open');
const genericGo={sk:'Presuň sem',it:'Sposta fin qui',cs:'Přesuň sem',en:'Move to a spot',uk:'Рух до цілі',fr:'Aller à un endroit',de:'Zum Ziel bewegen',es:'Mover a un lugar'};
const genericLand={sk:'Predmet je na vybranom mieste.',it:'L’oggetto è arrivato a destinazione.',cs:'Objekt je na zvoleném místě.',en:'The object reached its destination.',uk:'Об’єкт дістався до цілі.',fr:'L’objet est arrivé à destination.',de:'Das Objekt hat sein Ziel erreicht.',es:'El objeto ha llegado a su destino.'};
const sportLabels={
 en:['Run to a spot','Jump to a spot','The character reached the spot.'],
 cs:['Doběhni sem','Doskoč sem','Postava je na vybraném místě.'],
 sk:['Dobehni sem','Doskoč sem','Postava je na vybranom mieste.'],
 it:['Corri fin qui','Salta fin qui','Il personaggio è arrivato nel punto scelto.'],
 de:['Lauf hierhin','Spring hierhin','Die Figur ist am Ziel angekommen.'],
 fr:['Courir jusqu’ici','Sauter jusqu’ici','Le personnage a atteint le point choisi.'],
 es:['Corre hasta aquí','Salta hasta aquí','El personaje ha llegado al lugar elegido.'],
 uk:['Добіжи сюди','Дострибни сюди','Персонаж дістався до вибраного місця.']
};
const sportWords=()=>sportLabels[document.documentElement.lang]||sportLabels.en;
const isSportFigure=o=>!!o&&state.scene==='photo-school-gym'&&manner(o.kind)==='step';
const label=(el,text)=>{if(el.textContent!==text)el.textContent=text};
function refresh(){
 const words=labels[document.documentElement.lang]||labels.en;
 controls.hidden=!canPlay();
 const running=playing||preparing;
 label(one,running&&source===one?words[2]:picking?words[3]:words[0]);
 label(all,running&&source===all?words[2]:words[1]);
 one.disabled=(running&&source!==one)||!!aiming;all.disabled=(running&&source!==all)||!!aiming;
 const active=mode==='boardMove'?board?.activeGalleryObject():null;
 const idle=!running&&!picking&&!aiming&&!!active;
 const sport=isSportFigure(active);
 go.hidden=!(aiming?.button===go||running&&source===go||idle);
 jump.hidden=!(aiming?.button===jump||running&&source===jump||idle&&sport);
 label(go,aiming?.button===go?words[3]:running&&source===go?words[2]:sport?sportWords()[0]:waterScenes.has(state.scene)?routeWords()[0]:genericGo[document.documentElement.lang]||genericGo.en);
 label(jump,aiming?.button===jump?words[3]:running&&source===jump?words[2]:sportWords()[1]);
 label(hint,aiming?routeWords()[1]:picking?words[4]:'');
 stage.toggleAttribute('data-ocean-pick',picking||!!aiming);
 if(!aiming)marker.hidden=true;
}
function stop(){
 if(!playing&&!preparing&&!picking&&!aiming)return;
 ++version;playing=false;preparing=false;phase=null;picking=false;pointer=null;source=null;aiming=null;route=null;targets.clear();label(targetStatus,'');
 cancelAnimationFrame(af);overlay.hidden=true;refresh();
}
const stillStamp=stamp;
stamp=function(o){
 if(phase===null||!targets.has(o))return stillStamp(o);
 const kind=route?.manner||manner(o.kind);
 const [vx,vy,turn,wave]=Object.hasOwn(motion,o.kind)?motion[o.kind]:(styles[kind]||styles.step);
 const [x,y]=objectPoint(o);
 const dx=route?(route.x-x)*phase:vx*(o.flippedX===true?-1:1)*phase;
 const tick=Math.sin(phaseTime*6*Math.PI);
 let dy=route?(route.y-y)*phase:(vy+wave*Math.sin(phaseTime*4*Math.PI))*phase;
 let tilt=route?0:turn*phase;
 if(kind==='step'){
  const stride=phase*(route?1-phase:1);
  dy-=Math.abs(tick)*22*stride;tilt+=tick*14*stride
 }else if(kind==='run'&&route){
  const effort=Math.sin(Math.PI*phase),direction=Math.sign(route.x-x);
  dy-=Math.abs(Math.sin(phaseTime*12*Math.PI))*24*effort;
  tilt=direction*13*effort+Math.sin(phaseTime*12*Math.PI)*4*effort;
 }else if(kind==='jump'&&route){
  const arc=Math.sin(Math.PI*phase);
  dy-=Math.min(126,Math.max(52,Math.hypot(route.x-x,route.y-y)*.34))*arc;
  tilt=Math.sin(phase*2*Math.PI)*14*Math.sign(route.x-x);
 }else if(kind==='fly'&&route){
  dy-=Math.min(46,Math.hypot(route.x-x,route.y-y)*.2)*Math.sin(Math.PI*phase)
 }
 // Change only the paint coordinates in this frame, never the objects in the project.
 ctx.save();
 try{
  ctx.translate(Math.max(0,Math.min(W,x+dx)),Math.max(0,Math.min(H,y+dy)));
  if(tilt)ctx.rotate(tilt*Math.PI/180);
  ctx.translate(-x,-y);
  return stillStamp(o);
 }finally{ctx.restore()}
};
function frame(now){
 if(!playing||!canPlay()||document.hidden||backing.width!==canvas.width||backing.height!==canvas.height){stop();return}
 if(start===null)start=now;
 const progress=(now-start)/(route?(route.manner==='jump'?1100:1500):duration);
 if(progress>=1){
  const finalTarget=route;stop();if(finalTarget)land(finalTarget);return
 }
 if(now-last>=39){
  last=now;
  const r=canvas.getBoundingClientRect(),s=stage.getBoundingClientRect();
  if(!r.width||!r.height){stop();return}
  Object.assign(overlay.style,{left:(r.left-s.left+stage.scrollLeft)+'px',top:(r.top-s.top+stage.scrollTop)+'px',width:r.width+'px',height:r.height+'px'});
  phaseTime=progress;
  phase=route?(route.manner==='run'?progress:progress*progress*(3-2*progress)):Math.sin(Math.PI*progress)**2*(reduced.matches ? .4 : 1);
  try{
   draw();
   view.clearRect(0,0,overlay.width,overlay.height);
   view.drawImage(canvas,0,0);
  }finally{
   phase=null;
   // Restore the real canvas synchronously, so picture exports and edits use the still frame.
   ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(backing,0,0);ctx.restore();
  }
 }
 if(playing)af=requestAnimationFrame(frame);
}
function land(goal){
 if(!state.objects.includes(goal.object))return;
 const [x,y]=objectPoint(goal.object);
 if(x===goal.x&&y===goal.y)return;
 change(()=>{goal.object.x=goal.x;goal.object.y=goal.y},['run','jump'].includes(goal.manner)?sportWords()[2]:waterScenes.has(state.scene)?routeWords()[2]:genericLand[document.documentElement.lang]||genericLand.en);
}
function sendTo(x,y){
 if(!aiming)return;
 const {object,button,motionType}=aiming;aiming=null;marker.hidden=true;
 const dest={object,x:bounded(x,W),y:bounded(y,H),manner:motionType||manner(object.kind)};
 if(reduced.matches){land(dest);refresh();return}
 begin(button,[object],dest);
}
async function begin(button,objects,goal=null){
 if(!canPlay()||!objects.length)return;
 const v=++version;
 picking=false;pointer=null;source=button;route=goal;targets=new Set(objects);preparing=true;refresh();
 try{await window.ThinkFreelyRealistic?.readyFor(state)}catch{if(v===version)stop();return}
 if(v!==version||!canPlay()||document.hidden){if(v===version)stop();return}
 board?.clearSelection();
 draw();
 overlay.width=backing.width=canvas.width;overlay.height=backing.height=canvas.height;
 staticView.drawImage(canvas,0,0);
 overlay.hidden=false;preparing=false;playing=true;start=null;last=-Infinity;refresh();
 af=requestAnimationFrame(frame);
}
all.addEventListener('click',()=>{if(playing||preparing)stop();else begin(all,state.objects)});
one.addEventListener('click',()=>{
 if(playing||preparing||picking){stop();return}
 const selected=mode==='boardMove'?board?.activeGalleryObject():null;
 if(selected)begin(one,[selected]);else{picking=true;refresh()}
});
function aim(button){
 if(playing||preparing||aiming){stop();return}
 const object=mode==='boardMove'?board?.activeGalleryObject():null;
 if(!object||button===jump&&!isSportFigure(object))return;
 const [x,y]=objectPoint(object);
 aiming={object,x,y,button,motionType:isSportFigure(object)?(button===jump?'jump':'run'):null};refresh();
 canvas.focus({preventScroll:true});markTarget();
}
go.addEventListener('click',()=>aim(go));
jump.addEventListener('click',()=>aim(jump));
document.addEventListener('pointerdown',e=>{
 if(!controls.contains(e.target)&&(playing||preparing))stop();
 if((!picking&&!aiming)||e.target!==canvas||e.button!==0||e.isPrimary===false)return;
 e.preventDefault();e.stopImmediatePropagation();
 pointer={id:e.pointerId,x:e.clientX,y:e.clientY};
 canvas.setPointerCapture(e.pointerId);
},true);
document.addEventListener('pointerup',e=>{
 if((!picking&&!aiming)||pointer?.id!==e.pointerId){requestAnimationFrame(refresh);return}
 const from=pointer;pointer=null;e.preventDefault();e.stopImmediatePropagation();
 if(Math.hypot(e.clientX-from.x,e.clientY-from.y)>12)return;
 const location=point(e);if(aiming){sendTo(...location);return}
 const selected=board?.galleryObjectAt(location);if(selected)begin(one,[selected]);
},true);
canvas.addEventListener('pointercancel',()=>{pointer=null});
$('placedObject').addEventListener('change',()=>{
 if(!picking){refresh();return}
 const selected=board?.activeGalleryObject();if(selected)begin(one,[selected]);
});
document.addEventListener('click',e=>{
 if(!controls.contains(e.target)&&e.target!==canvas&&(playing||preparing||aiming))stop();
 requestAnimationFrame(refresh);
},true);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){stop();return}
 if(aiming&&e.target===canvas){
  const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(delta||e.key==='Enter'||e.key===' '){e.preventDefault();e.stopImmediatePropagation()}
  if(delta){
   const step=e.shiftKey?6:36;
   aiming.x=bounded(aiming.x+step*delta[0],W);aiming.y=bounded(aiming.y+step*delta[1],H);markTarget();return;
  }
  if(e.key==='Enter'||e.key===' '){sendTo(aiming.x,aiming.y);return}
 }
 if(!controls.contains(e.target)&&e.key!=='Tab'&&(playing||preparing))stop();
},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
document.addEventListener('thinkfreely:interface-language',refresh);
document.addEventListener('thinkfreely:boardrender',()=>{if(phase!==null)return;if(!canPlay())stop();refresh()});
$('textOnly').addEventListener('change',()=>{if(!canPlay())stop();refresh()});
refresh();
})();
