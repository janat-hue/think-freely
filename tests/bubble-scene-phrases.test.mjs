import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const src = p => readFileSync(new URL('../'+p,import.meta.url),'utf8');

class Element {
 constructor(tag){this.tagName=tag;this.children=[];this.attrs={};this.events={};this.textContent='';this.open=false;this._value='';}
 setAttribute(k,v){this.attrs[k]=String(v)}
 append(...nodes){for(const node of nodes){if(node.parent)node.parent.children=node.parent.children.filter(c=>c!==node);node.parent=this;this.children.push(node)}}
 after(node){const at=this.parent.children.indexOf(this);this.parent.children.splice(at+1,0,node);node.parent=this.parent}
 get options(){return this.children.flatMap(n=>n.tagName==='option'?[n]:n.options)}
 set value(v){this._value=String(v)}
 get value(){return this._value}
 replaceChildren(...nodes){this.children=[];this.append(...nodes)}
 addEventListener(name,fn){(this.events[name]??=[]).push(fn)}
 dispatchEvent(e){for(const fn of this.events[e.type]||[])fn(e)}
 focus(){}
 setRangeText(value,start,end){this.value=this.value.slice(0,start)+value+this.value.slice(end);this.selectionStart=this.selectionEnd=start+value.length}
}
class OptionElement extends Element {
 constructor(text,value){super('option');this.textContent=text;this.value=value}
}
const walk=(e,id)=>e.attrs.id===id?e:e.children.map(c=>walk(c,id)).find(Boolean);
const allLocales=['cs','en','de','fr','es','sk','it','uk'];
const expectedScene={ 'photo-doctor-office':'doctor','photo-classroom':'school','photo-medieval-market':'market',pond:'pond','photo-town':'city','photo-kitchen':'home','photo-garden':'garden',beach:'beach','photo-winter-scene':'winter','photo-school-gym':'sport','photo-chemistry-lab':'science',mountain:'camping'};
const create=tag=>new Element(tag),root=create('body'),head=create('head'),form=create('form'),dialog=create('dialog'),input=create('textarea');
form.setAttribute('id','speechBubbleForm');dialog.setAttribute('id','speechBubbleDialog');input.setAttribute('id','speechBubbleText');input.maxLength=220;input.selectionStart=input.selectionEnd=0;
form.append(input);dialog.append(form);root.append(dialog);
const gallery=create('select'),helpLang=create('select');gallery.setAttribute('id','galleryListenLanguage');helpLang.setAttribute('id','gallerySupportLanguage');gallery.value='es';helpLang.value='cs';root.append(gallery,helpLang);
let mutation;
const state={scene:'blank'};
const docLang={lang:'cs'},docEvents={};
const doc={getElementById:id=>walk(root,id),createElement:create,head,documentElement:docLang,addEventListener:(name,fn)=>docEvents[name]=fn};
const ctx={window:{},document:doc,state,Option:OptionElement,MutationObserver:class{constructor(fn){mutation=fn}observe(){}},Event:class{constructor(type){this.type=type}}};
vm.createContext(ctx);vm.runInContext(src('bubble-scene-phrases.js'),ctx);vm.runInContext(src('bubble-language-help.js'),ctx);
const data=ctx.window.ThinkFreelyScenePhrases;
const target=doc.getElementById('bubblePracticeLanguage'),help=doc.getElementById('bubbleHelpLanguage'),topic=doc.getElementById('bubblePhraseTopic'),list=doc.getElementById('bubblePhraseList');
const change=(picker,v)=>{picker.value=v;picker.dispatchEvent({type:'change'})};
const open=()=>{dialog.open=true;mutation()};
const close=()=>{dialog.open=false;mutation()};
assert.equal(topic.options.length,16);
assert.equal(Object.keys(data.topics).length,12);
for(const [id,t] of Object.entries(data.topics)){
 for(const lang of allLocales){
  assert.ok(t.labels[lang],id+' '+lang+' label');
  assert.equal(t.phrases[lang].length,12);
  for(const sentence of t.phrases[lang])assert.ok(sentence.trim()&&sentence.length<=220,id+' '+lang);
 }
}
assert.equal(topic.value,'0');assert.equal(list.children.length,5);
for(const [scene,expected] of Object.entries(expectedScene)){
 close();state.scene=scene;open();assert.equal(topic.value,expected,scene);assert.equal(list.children.length,12);
 assert.equal(target.value,'es');assert.equal(help.value,'cs');
}
state.scene='photo-doctor-office';close();open();
assert.equal(list.children[0].children[0].textContent,'Buenos días, ¿qué le pasa?');
assert.equal(list.children[0].children[1].textContent,'Dobrý den, co vás trápí?');
list.children[1].dispatchEvent({type:'click'});
assert.equal(input.value,'No me encuentro bien.');
change(topic,'market');close();open();assert.equal(topic.value,'market','manual selection stays for the same background');
state.scene='pond';close();open();assert.equal(topic.value,'pond','changing scene suggests a new topic');
state.reference='some user-supplied image';close();open();assert.equal(topic.value,'0','custom pictures are not inspected');
delete state.reference;state.scene='blank';close();open();
for(const lang of allLocales){
 docLang.lang=lang;docEvents['thinkfreely:interface-language']();
 assert.equal(topic.options[4].textContent,data.topics.doctor.labels[lang]);
 change(target,lang);change(topic,'school');
 assert.equal(list.children[0].children[0].textContent,data.topics.school.phrases[lang][0]);
}
change(target,'en');change(help,'none');change(topic,'market');assert.equal(list.children[0].children.length,1);
change(help,'en');assert.equal(list.children[0].children.length,1);
change(help,'cs');assert.equal(list.children[0].children.length,2);
input.value='Old text';input.selectionStart=0;input.selectionEnd=input.value.length;list.children[1].dispatchEvent({type:'click'});
assert.equal(input.value,'How much is it?');
input.value='a'.repeat(220);input.selectionStart=input.selectionEnd=220;list.children[1].dispatchEvent({type:'click'});assert.equal(input.value.length,220);
console.log('PASS: 144 local phrases in eight languages, 12 default scene suggestions, all topic labels, manual override, translation, draft insertion and length limit.');
