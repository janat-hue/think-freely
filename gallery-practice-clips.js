/* Prepares one small, same-origin pack for the chosen gallery item.
   Playback stays in the synchronous click handler, including on iPad. */
(()=>{
'use strict';
const base=new URL('assets/pronunciation/gallery/',document.currentScript.src);
const packs=new Map();
const limit=5;
const originalSupported=(lang,id)=>Object.hasOwn(window.ThinkFreelyGalleryPackIndex||{},lang)&&
 Object.hasOwn(window.ThinkFreelyGalleryPackIndex[lang],id);
const pondCamp=(lang,id)=>Boolean(window.ThinkFreelyPondCamp?.has(lang,id));
const flowerKit=(lang,id)=>Boolean(window.ThinkFreelyFlowerKit?.has(lang,id));
const dressKit=(lang,id)=>Boolean(window.ThinkFreelyDressKit?.has(lang,id));
const supported=(lang,id)=>dressKit(lang,id)||flowerKit(lang,id)||pondCamp(lang,id)||originalSupported(lang,id);
const packet=(lang,id)=>dressKit(lang,id)?lang+(window.ThinkFreelyDressKit.youngClip?.(id)?'/dress-realistic-young.json':'/dress-realistic.json'):
 flowerKit(lang,id)?lang+'/flower-kit.json':pondCamp(lang,id)?lang+'/pond-camp-kit.json':
 originalSupported(lang,id)?lang+'/'+String(window.ThinkFreelyGalleryPackIndex[lang][id]).padStart(2,'0')+'.json':null;
function clip(lang,id,name){
 const path=packet(lang,id), pack=path&&packs.get(path)?.data;
 return pack&&Object.hasOwn(pack,name)&&typeof pack[name]==='string'?'data:audio/mpeg;base64,'+pack[name]:'';
}
function prepare(lang,id){
 const path=packet(lang,id);
 if(!path)return Promise.reject(new Error('Missing clip'));
 if(packs.has(path)){
  const entry=packs.get(path);
  packs.delete(path);packs.set(path,entry);return entry.promise;
 }
 const entry={promise:null,data:null};
 const response=fetch(new URL(path,base),{credentials:'same-origin'});
 entry.promise=response.then(r=>{
  if(!r.ok)throw new Error('Audio pack unavailable');
  return r.json();
 }).then(data=>{
  if(!data||typeof data!=='object'||Array.isArray(data))throw new Error('Invalid pack');
  entry.data=data;
  for(const [key,value] of packs){
   if(packs.size<=limit)break;
   if(value.data&&key!==path)packs.delete(key);
  }
  return data;
 }).catch(error=>{
  if(packs.get(path)===entry)packs.delete(path);
  throw error;
 });
 packs.set(path,entry);
 return entry.promise;
}
window.ThinkFreelyGalleryPracticeClips=Object.freeze({supported,clip,prepare});
})();
