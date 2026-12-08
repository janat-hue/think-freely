/* Translate the interface in place; switching languages never reloads the board. */
(()=>{
'use strict';
const menu=document.getElementById('interfaceLanguage');
if(!menu)return;
const translations=new Map();
for(const table of [window.ThinkFreelyInterfaceText,window.ThinkFreelyCoreInterfaceText,window.ThinkFreelyBoardInterfaceText,window.ThinkFreelyRoomInterfaceText,window.ThinkFreelyPDFInterfaceText,window.ThinkFreelyCompactBoardText,window.ThinkFreelySolidBackgroundText]){
 if(!table)continue;
 for(const line of table.trim().split('\n')){
  const [en,cs,uk,fr,de,es,sk,it]=line.split('|');translations.set(en,{cs,uk,fr,de,es,sk,it});
 }
}
const extraLocales={
 sk:window.ThinkFreelySlovakUiDraft,
 it:window.ThinkFreelyItalianInterfaceDraft
};
for(const [locale,raw] of Object.entries(extraLocales)){
 if(!raw)continue;
 const lines=typeof raw==='string'?raw.trim().split('\n').map(line=>line.split('|')):Object.entries(raw);
 for(const [key,value] of lines){
  if(!value)continue;
  const entry=translations.get(key)||{};
  entry[locale]=value;translations.set(key,entry);
 }
}
for(const row of (window.ThinkFreelyNewLocaleExtras||'').trim().split('\n')){
 const [key,sk,it]=row.split('|');if(!sk||!it)continue;
 const entry=translations.get(key)||{};Object.assign(entry,{sk,it});translations.set(key,entry);
}
const valid=lang=>[...menu.options].some(option=>option.value===lang);
const key='think-freely-interface-language';
let stored;
try{stored=localStorage.getItem(key)}catch{}
const fromURL=new URL(location.href).searchParams.get('lang');
let locale=valid(fromURL)?fromURL:valid(stored)?stored:'en';
const userContent='script,style,noscript,svg,[data-ui-preserve],#picturePrompts li';
const attributes=['title','aria-label','placeholder','aria-description','alt'];
const textState=new WeakMap(), attributeState=new WeakMap();
const bindings=new WeakMap(), bound=new Set();
function t(english,vars={}){
 const template=translations.get(english)?.[locale]||english;
 return String(template??'').replace(/\{([a-zA-Z0-9_]+)\}/g,(token,key)=>
  Object.hasOwn(vars,key)?String(vars[key]??''):token);
}
function render(el,attr,{english,vars}){
 const value=t(english,typeof vars==='function'?vars():vars);
 if(attr){if(el.getAttribute(attr)!==value)el.setAttribute(attr,value)}
 else if(el.textContent!==value)el.textContent=value;
}
function dynamic(el,english,vars={},attribute=null){
 let record=bindings.get(el);
 if(!record){record=new Map();bindings.set(el,record)}
 bound.add(el);
 const binding={english,vars};
 record.set(attribute,binding);render(el,attribute,binding);
}
window.ThinkFreelyI18n=Object.freeze({t,dynamic,locale:()=>locale});

function translate(value,previous){
 if(!value)return null;
 const source=previous?.rendered===value?previous.source:value;
 const key=source.trim(), replacement=translations.get(key)?.[locale];
 return {source,rendered:replacement?source.replace(key,()=>replacement):source};
}
function textNode(node){
 if(!node.parentElement||node.parentElement.closest(userContent)||bindings.get(node.parentElement)?.has(null))return;
 const prev=textState.get(node), current=node.data;
 const next=translate(current,prev);
 if(!next || (!prev && next.source===next.rendered))return;
 textState.set(node,next);
 if(next.rendered!==current)node.data=next.rendered;
}
function attributesOf(el){
 if(el.closest(userContent))return;
 let previous=attributeState.get(el);
 for(const attr of attributes){
  if(bindings.get(el)?.has(attr)||el.getAttribute('data-ui-preserve-attributes')?.split(/\s+/).includes(attr))continue;
  const current=el.getAttribute(attr);if(!current)continue;
  const before=previous?.[attr], next=translate(current,before);
  if(!next || (!before && next.source===next.rendered))continue;
  if(!previous){previous={};attributeState.set(el,previous)}
  previous[attr]=next;
  if(next.rendered!==current)el.setAttribute(attr,next.rendered);
 }
}
function scan(root){
 if(root.nodeType===Node.TEXT_NODE){textNode(root);return}
 if(root.nodeType!==Node.ELEMENT_NODE||root.closest(userContent))return;
 attributesOf(root);
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{
  acceptNode(n){return n.nodeType===Node.ELEMENT_NODE&&n.matches(userContent)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}
 });
 for(let n=walker.nextNode();n;n=walker.nextNode()){
  if(n.nodeType===Node.TEXT_NODE)textNode(n);else attributesOf(n);
 }
}
function apply(){
 const html=document.documentElement;
 html.lang=locale;menu.value=locale;
 scan(document.body);
 for(const el of bound){
  if(!el.isConnected){bound.delete(el);continue}
  for(const [attr,binding] of bindings.get(el))render(el,attr,binding);
 }
 document.dispatchEvent(new Event('thinkfreely:interface-language'));
}
apply();
let batches=0;
const observer=new MutationObserver(records=>{
 if(++batches%50===0)for(const el of bound)if(!el.isConnected)bound.delete(el);
 const changed=new Set();
 for(const r of records){
  if(r.type==='childList')r.addedNodes.forEach(n=>changed.add(n));
  else if(r.type==='characterData')changed.add(r.target);
  else if(r.target.isConnected)attributesOf(r.target);
 }
 for(const node of changed)if(node.isConnected)scan(node);
});
observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attributes});
function showLanguageHelp(){
 if(location.hash!=='#language-support')return;
 const help=document.getElementById('language-support');
 if(help){help.open=true;requestAnimationFrame(()=>help.querySelector('summary').scrollIntoView({block:'nearest'}));}
}
window.addEventListener('hashchange',showLanguageHelp);
showLanguageHelp();
menu.addEventListener('change',()=>{
 if(!valid(menu.value))return;
 locale=menu.value;
 try{localStorage.setItem(key,locale)}catch{}
 try{const u=new URL(location.href);u.searchParams.set('lang',locale);history.replaceState(history.state,'',u)}catch{}
 apply();
});
})();
