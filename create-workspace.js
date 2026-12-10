/* Keep the board visible while choosing backgrounds and objects; story mode stays separate. */
(()=>{
'use strict';
const byId=id=>document.getElementById(id);
const art=byId('art'),board=byId('canvas'),drawer=byId('drawer');
// Match the Create-only column breakpoint in create-workspace.css.
const columns=matchMedia('(min-width: 740px)');
const dock=document.createElement('div'),image=document.createElement('canvas'),jump=document.createElement('button');
dock.className='create-board-preview';dock.id='createBoardPreview';dock.setAttribute('data-ui-preserve','');
image.width=240;image.height=180;image.setAttribute('aria-hidden','true');
jump.type='button';jump.id='createBackToBoard';
dock.append(image,jump);drawer.querySelector('.tabs').after(dock);
const thumb=image.getContext('2d');
const words={en:'Go to the board',cs:'Přejít na tabuli',uk:'Перейти до дошки',fr:'Aller au tableau',de:'Zur Tafel',es:'Ir a la pizarra'};
let active=false,frame=0;
function localize(){jump.textContent=words[document.documentElement.lang]||words.en;}
function refresh(){
 if(!active||columns.matches||frame)return;
 frame=requestAnimationFrame(()=>{
  frame=0;if(!active||columns.matches)return;
  thumb.clearRect(0,0,image.width,image.height);
  thumb.drawImage(board,0,0,image.width,image.height);
 });
}
function measure(){
 if(!active)return;
 const root=document.documentElement;
 const chrome=Math.ceil(art.getBoundingClientRect().height-board.getBoundingClientRect().height);
 root.style.setProperty('--create-board-chrome',Math.max(0,chrome)+'px');
 root.style.setProperty('--create-preview-height',Math.ceil(dock.getBoundingClientRect().height)+'px');
}
function setActive(on){
 active=on;
 document.body.classList.toggle('create-open',on);
 document.documentElement.classList.toggle('create-browsing',on);
 if(on){measure();refresh();}
}
jump.addEventListener('click',()=>{
 board.focus({preventScroll:true});
 board.scrollIntoView({block:'center'});
});
columns.addEventListener('change',()=>{measure();refresh();});
const resize=new ResizeObserver(measure);resize.observe(art);resize.observe(dock);
document.addEventListener('thinkfreely:interface-language',localize);
const paint=draw;draw=function(...arguments_){const result=paint.apply(this,arguments_);refresh();return result;};
window.ThinkFreelyCreateWorkspace=Object.freeze({setActive});
localize();setActive(!drawer.hidden&&(!byId('createPanel').hidden||!byId('backgroundPanel').hidden));
})();
