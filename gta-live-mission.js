/* A local, no-score reading game on the original fictional map. */
(()=>{
'use strict';
const text={
 cs:{
  heading:'Zahraj si doručovací misi',intro:'Přečti si pokyn. Klepni na značku v mapě nebo vyber možnost pod ní.',
  help:'Česky: co znamená pokyn?',choices:'Vyber na mapě',again:'Hrát znovu',driver:'Kurýr',
  hints:['Vyzvedni balík v obchodě.','Pokud je severní most zavřený, jeď místo něj přes jižní.','Doruč balík do přístavu.'],
  verdict:{ok:'Správně',retry:'Ještě ne. Zkus druhou možnost.',done:'Mise splněna'},
  locations:{shop:'Obchod',garage:'Garáž',north:'Severní most',south:'Jižní most',marina:'Přístav'},
  notes:{
   pick:'Balík je v autě. Kudy pojedeš dál?',
   empty:'V garáži jsou jen klíče. Kde na mapě vidíš zásilku?',
   closed:'Auto se zastavilo. Na severním mostě je závora. Kudy se dá přejet řeka?',
   cross:'Jižní most je průjezdný. Zbývá doručit balík.',
   back:'Tady jsi balík vyzvedl/a. Kam ho máš doručit?',
   done:'Balík je v přístavu. Které anglické slovo ti napovědělo, kdy změnit trasu?'
  },finish:'Zásilka doručena!'
 },
 en:{
  heading:'Play the delivery mission',intro:'Read the instruction. Tap a marker on the map or choose an option below it.',
  help:'A clue in simpler English',choices:'Choose a place on the map',again:'Play again',driver:'Courier',
  hints:['Collect the parcel at the shop.','Look at the sign on the north bridge. Which bridge is open?','Leave the parcel at the marina, where the boats are.'],
  verdict:{ok:'That’s right',retry:'Not yet. Try the other option.',done:'Mission complete'},
  locations:{shop:'Shop',garage:'Garage',north:'North bridge',south:'South bridge',marina:'Marina'},
  notes:{
   pick:'The parcel is in the car. Which way will you go?',
   empty:'There are keys in the garage, but no parcel. Where can you see the parcel on the map?',
   closed:'The car stopped at a barrier. Is there another way across the river?',
   cross:'The south bridge is open. Now deliver the parcel.',
   back:'This is where you picked up the parcel. Where does it need to go?',
   done:'The parcel is at the marina. Which English word told you when to change your route?'
  },finish:'Parcel delivered!'
 }
};
const land={
 garage:[148,354],shop:[394,591],north:[800,267],south:[550,429],marina:[842,622]
};
const steps=[
 {command:'Pick up the parcel at the shop.',answers:['garage','shop']},
 {command:'If the north bridge is closed, cross the south bridge instead.',answers:['north','south']},
 {command:'Drop off the parcel at the marina.',answers:['marina','shop']}
];
const start=[188,274],shopStop=[329,486],blocked=[397,278],marinaStop=[747,487],finishStop=[792,580];
const src='assets/examples/';
const make=(tag,label)=>{const el=document.createElement(tag);if(label)el.textContent=label;return el;};
function mount(img){
 const section=make('section');section.className='gta-play';section.hidden=true;section.setAttribute('data-ui-preserve','');section.setAttribute('aria-labelledby','gta-play-heading');
 img.before(section);
 const title=make('h3');title.id='gta-play-heading';
 const lead=make('p');lead.className='gta-play-lead';
 const prompt=make('p');prompt.className='gta-play-prompt';prompt.lang='en';
 const map=make('div');map.className='gta-play-map';
 const surface=make('div');surface.className='gta-play-overlay';surface.setAttribute('aria-hidden','true');
 const markers=[make('span','A'),make('span','B')];
 const car=make('span'),courier=make('span'),parcel=make('span'),badge=make('span');
 badge.className='gta-map-result';badge.hidden=true;
 markers.forEach((v,i)=>{v.className='gta-map-marker';v.onclick=()=>choose(i);});
 car.className='gta-map-car';courier.className='gta-map-courier';parcel.className='gta-map-parcel';
 surface.append(car,parcel,courier,...markers,badge);map.append(img,surface);
 const message=make('p');message.className='gta-play-message';message.setAttribute('role','status');message.setAttribute('aria-live','polite');message.setAttribute('aria-atomic','true');
 const choices=make('div');choices.className='gta-play-choices';choices.setAttribute('role','group');
 const answers=[make('button'),make('button')];answers.forEach((b,i)=>{b.type='button';b.onclick=()=>choose(i);});choices.append(...answers);
 const helper=make('details'),helperTitle=make('summary'),help=make('p');helper.append(helperTitle,help);
 const reset=make('button');reset.type='button';reset.className='gta-play-reset';reset.onclick=()=>{
  step=0;feedback='';helper.open=false;setPosition(start);render();answers[0].focus({preventScroll:true});
 };
 section.append(title,lead,prompt,map,message,choices,helper,reset);
 let step=0,feedback='',frame=0,point=start,copy=text.en,active=false;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const pin=(el,[x,y])=>{el.style.left=(x/9.6)+'%';el.style.top=(y/7.2)+'%';};
 function paint(pos){
  point=pos;
  pin(car,pos);
  pin(courier,[pos[0]-67,pos[1]-29]);
 }
 function setPosition(pos){cancelAnimationFrame(frame);paint(pos);}
 function drive(route){
  cancelAnimationFrame(frame);
  const coords=[point,...route],end=coords.at(-1);
  if(reduced.matches){paint(end);return;}
  const segments=coords.slice(1).map((b,i)=>{
   const a=coords[i];return {a,b,len:Math.hypot(b[0]-a[0],b[1]-a[1])};
  }).filter(s=>s.len);
  if(!segments.length)return;
  const total=segments.reduce((n,s)=>n+s.len,0),duration=Math.min(840,Math.max(300,total*1.1));
  const tick=(t0,t)=>{
   let length=total*Math.min(1,(t-t0)/duration);
   for(const {a,b,len} of segments){
    if(length<=len){const f=length/len;paint([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]);break;}
    length-=len;
   }
   if(t-t0<duration)frame=requestAnimationFrame(next=>tick(t0,next));else paint(end);
  };
  frame=requestAnimationFrame(t=>tick(t,t));
 }
 function render(){
  const s=steps[step],done=!s;
  title.textContent=copy.heading;lead.textContent=copy.intro;lead.hidden=done;
  prompt.textContent=s?.command||copy.finish;prompt.lang=done?section.lang:'en';
  choices.hidden=helper.hidden=done;
  choices.setAttribute('aria-label',copy.choices);
  helperTitle.textContent=copy.help;help.textContent=copy.hints[step]||'';
  reset.textContent=copy.again;reset.hidden=step===0&&!feedback;
  courier.title=copy.driver;
  if(step===0){pin(parcel,[336,524]);parcel.hidden=false;}
  else if(done){pin(parcel,[839,616]);parcel.hidden=false;}else parcel.hidden=true;
  for(let i=0;i<2;i++){
   const where=s?.answers[i];markers[i].hidden=!where;
   if(!where)continue;
   pin(markers[i],land[where]);
   answers[i].textContent=(i?'B':'A')+' · '+copy.locations[where];
  }
  const result=!feedback?'':feedback==='done'?'done':['pick','cross'].includes(feedback)?'ok':'retry';
  message.dataset.result=badge.dataset.result=result;
  badge.hidden=!result;
  if(result){
   const symbol=result==='retry'?'↻':'✓';
   badge.textContent=symbol;
   const icon=make('span',symbol);icon.setAttribute('aria-hidden','true');
   const copyBlock=make('span');copyBlock.append(make('strong',copy.verdict[result]),make('span',copy.notes[feedback]));
   message.replaceChildren(icon,copyBlock);
  }else message.replaceChildren();
  section.dataset.step=String(step);
 }
 function choose(i){
  if(!active||!steps[step])return;
  const wasFocused=choices.contains(document.activeElement);
  const chosen=steps[step].answers[i];
  let route=[];
  switch(step){
   case 0:
    if(chosen==='shop'){feedback='pick';step=1;route=[[270,353],[270,426],shopStop];}
    else{feedback='empty';route=[start];}
    break;
   case 1:
    if(chosen==='south'){
     const detour=feedback==='closed'?[[370,230],[370,344],[269,344],[269,426],shopStop]:[];
     feedback='cross';step=2;route=[...detour,marinaStop];
    }else{feedback='closed';route=[[270,427],[270,345],[371,345],[371,232],blocked];}
    break;
   case 2:
    if(chosen==='marina'){feedback='done';step=3;route=[finishStop];}
    else{feedback='back';}
  }
  helper.open=false;render();
  if(route.length)drive(route);
  if(!steps[step]&&wasFocused)reset.focus({preventScroll:true});
 }
 function display(visible){
  if(!visible){if(active){setPosition(start);step=0;feedback='';helper.open=false;} active=false;section.hidden=true;section.before(img);return;}
  if(!active){map.prepend(img);section.hidden=false;active=true;setPosition(start);}
  const locale=document.documentElement.lang;
  const extra=window.ThinkFreelyGameTranslations?.[locale]?.live;
  section.lang=extra||Object.hasOwn(text,locale)?locale:'en';copy=extra||text[section.lang];render();
 }
 return display;
}
window.ThinkFreelyGtaPlay=Object.freeze({mount});
})();
