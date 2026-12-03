/* Translate the interface in place; switching languages never reloads the board. */
(()=>{
'use strict';
const menu=document.getElementById('interfaceLanguage');
if(!menu)return;
const translations=new Map(window.ThinkFreelyInterfaceText.trim().split('\n').map(line=>{
 const [en,cs,uk,fr,de]=line.split('|');return [en,{cs,uk,fr,de}];
}));
const valid=lang=>lang==='en'||lang==='cs'||lang==='uk'||lang==='fr'||lang==='de';
const key='think-freely-interface-language';
let stored;
try{stored=localStorage.getItem(key)}catch{}
const fromURL=new URL(location.href).searchParams.get('lang');
let locale=valid(fromURL)?fromURL:valid(stored)?stored:'en';
const userContent='script,style,noscript,svg,[data-ui-preserve],#support,#picturePrompts li,#boardItemSelect,#selectedSizeLabel,#versionChoice,.room-meta,.room-post > p,.room-reply > p';
const attributes=['title','aria-label','placeholder','aria-description'];
const textState=new WeakMap(), attributeState=new WeakMap();
function translate(value,previous){
 if(!value)return null;
 const source=previous?.rendered===value?previous.source:value;
 const key=source.trim(), replacement=translations.get(key)?.[locale];
 return {source,rendered:replacement?source.replace(key,()=>replacement):source};
}
function textNode(node){
 if(!node.parentElement||node.parentElement.closest(userContent))return;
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
  if(el.matches('.boardMediaCard')&&attr==='aria-label')continue;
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
 document.dispatchEvent(new Event('thinkfreely:interface-language'));
}
apply();
const observer=new MutationObserver(records=>{
 const changed=new Set();
 for(const r of records){
  if(r.type==='childList')r.addedNodes.forEach(n=>changed.add(n));
  else if(r.type==='characterData')changed.add(r.target);
  else if(r.target.isConnected)attributesOf(r.target);
 }
 for(const node of changed)if(node.isConnected)scan(node);
});
observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attributes});
menu.addEventListener('change',()=>{
 if(!valid(menu.value))return;
 locale=menu.value;
 try{localStorage.setItem(key,locale)}catch{}
 try{const u=new URL(location.href);u.searchParams.set('lang',locale);history.replaceState(history.state,'',u)}catch{}
 apply();
});
})();
