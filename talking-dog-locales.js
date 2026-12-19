/* One set of speech and thought bubbles for the preview and the editable board. */
(()=>{
'use strict';
const art='assets/examples/talking-dog-comic-art.webp';
const copy={
 en:['When the dog speaks','A dog on a sofa and a surprised girl by the window.','Hey, it’s too hot\nin here. How ’bout\nopening the window?','What? Is he really\ntalking to me?'],
 cs:['Když pes promluví','Pes na gauči a překvapená dívka u okna.','Uf, tady je vedro!\nOtevřeš okno?','Cože? On na mě\nvážně mluví?'],
 sk:['Keď pes prehovorí','Pes na gauči a prekvapené dievča pri okne.','Uf, tu je horúco!\nOtvoríš okno?','Čože? On sa mi\nnaozaj prihovára?'],
 de:['Wenn der Hund spricht','Ein Hund auf dem Sofa und ein überrascht schauendes Mädchen am Fenster.','Puh, ist das heiß hier!\nMachst du das Fenster\nauf?','Hä? Spricht der\nwirklich mit mir?'],
 uk:['Коли пес заговорив','Пес на дивані й здивована дівчинка біля вікна.','Ох, тут так спекотно!\nВідчиниш вікно?','Що? Він справді\nговорить до мене?'],
 fr:['Quand le chien parle','Un chien sur le canapé et une fille surprise près de la fenêtre.','Ouf, il fait chaud ici !\nTu ouvres la fenêtre ?','Quoi ? Il me parle\nvraiment ?'],
 es:['Cuando el perro habla','Un perro en el sofá y una niña sorprendida junto a la ventana.','Uf, ¡qué calor hace!\n¿Abres la ventana?','¿Qué? ¿De verdad\nme está hablando?'],
 it:['Quando il cane parla','Un cane sul divano e una bambina sorpresa accanto alla finestra.','Uff, che caldo qui!\nApri la finestra?','Come? Sta parlando\ndavvero con me?']
};
const locale=lang=>Object.hasOwn(copy,lang)?lang:'en';
const artItem=(data,lang)=>({type:'image',data,label:copy[locale(lang)][0],x:480,y:360,width:900,ratio:2/3,layer:'photo-base'});
function bubbles(lang){
 const [,,speech,thought]=copy[locale(lang)];
 return [{type:'text',bubble:'speech',text:speech,x:252,y:147,size:32,color:'#253c42'},
  {type:'text',bubble:'thought',text:thought,x:679,y:137,size:32,color:'#253c42'}];
}
const jobs=new WeakMap(),previews=new Map();
let artReady;
function makePreview(lang){
 if(!artReady)artReady=new Promise((resolve,reject)=>{
  const photo=new Image();photo.onload=()=>resolve(photo);photo.onerror=reject;photo.src=art;
 });
 if(!previews.has(lang))previews.set(lang,artReady.then(photo=>{
  const canvas=document.createElement('canvas');canvas.width=960;canvas.height=720;
  const target=canvas.getContext('2d');
  target.fillStyle='#fff';target.fillRect(0,0,960,720);
  target.drawImage(photo,30,60,900,600);
  for(const item of bubbles(lang))window.ThinkFreelyBoard.drawPreviewBubble(target,item);
  return canvas.toDataURL('image/webp',.9);
 }));
 return previews.get(lang);
}
function display(img){
 const job=jobs.get(img);
 if(!job)return;
 makePreview(job.lang).then(src=>{
  if(jobs.get(img)===job)img.src=src;
 }).catch(()=>{
  if(jobs.get(img)===job)img.src=art;
 });
}
const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting){
  observer.unobserve(entry.target);display(entry.target);
 }
},{rootMargin:'120px'}):null;
function clear(img){observer?.unobserve(img);jobs.delete(img);}
function preview(img,lang,lazy=false){
 lang=locale(lang);
 const [,description,speech,thought]=copy[lang];
 img.lang=lang;
 img.alt=description+' “'+speech.replaceAll('\n',' ')+'” “'+thought.replaceAll('\n',' ')+'”';
 if(jobs.get(img)?.lang===lang)return;
 clear(img);jobs.set(img,{lang});img.removeAttribute('src');
 if(lazy&&observer)observer.observe(img);else display(img);
}
window.ThinkFreelyTalkingDog=Object.freeze({art,artItem,bubbles,preview,clear});
})();
