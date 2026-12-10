/* Optional navigation: all instructions remain readable without JavaScript. */
(()=>{
'use strict';
for(const deck of document.querySelectorAll('[data-step-guide]')){
 const cards=[...deck.querySelectorAll('[data-guide-step]')];
 const list=deck.querySelector('.step-guide-cards');
 const nav=deck.querySelector('[data-guide-nav]'), prev=nav?.querySelector('[data-guide-back]'),
  next=nav?.querySelector('[data-guide-next]'), status=nav?.querySelector('[data-guide-status]');
 if(!cards.length||!list||!prev||!next||!status)continue;
 const heading=card=>card.querySelector('h3')?.textContent?.trim()||'';
 const cz=deck.closest('[lang]')?.lang==='cs';
 const jumpLabel=deck.querySelector('[data-guide-jump]'),jump=jumpLabel?.querySelector('select');
 let index=0;
 function show(page,user=false){
  if(page<0||page>=cards.length||(!Number.isInteger(page)))return;
  index=page;
  cards.forEach((card,i)=>{card.hidden=i!==index;});
  prev.setAttribute('aria-disabled',String(index===0));
  next.setAttribute('aria-disabled',String(index===cards.length-1));
  status.textContent=(cz?'Krok ':'Step ')+(index+1)+(cz?' z ':' of ')+cards.length;
  status.setAttribute('aria-label',status.textContent+' · '+heading(cards[index]));
  if(jump)jump.value=String(index);
  if(user){
   const h=cards[index].querySelector('h3');
   if(h&&h.getBoundingClientRect().top<0)h.scrollIntoView({block:'nearest'});
  }
 }
 if(jump){
  jump.append(...cards.map((card,i)=>new Option((i+1)+'. '+heading(card),String(i))));
  jump.addEventListener('change',()=>show(Number(jump.value),true));
  jumpLabel.hidden=false;
 }
 prev.addEventListener('click',()=>show(index-1,true));
 next.addEventListener('click',()=>show(index+1,true));
 nav.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();show(index+(e.key==='ArrowLeft'?-1:1),true);
  }
 });
 list.classList.add('step-guide-paged');
 show(0);
 nav.hidden=false;
}
function openGuideLink(){
 const hash=location.hash.slice(1);
 if(!hash)return;
 const target=document.getElementById(hash);
 if(!target?.closest('.step-guide-list'))return;
 for(let el=target;el;el=el.parentElement){if(el.tagName==='DETAILS')el.open=true;}
 requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));
}
window.addEventListener('hashchange',openGuideLink);
openGuideLink();
})();
