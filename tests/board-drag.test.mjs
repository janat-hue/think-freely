import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';
const source=readFileSync(new URL('../whiteboard-tools.js',import.meta.url),'utf8');
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
function harness(){
 const handlers={},nodes={},history=[];
 const c={window:{},W:960,H:720,mode:'boardMove',drag:null,active:null,selected:-1,state:{objects:[{kind:'moon',position:'middle-center'}],boardItems:[],strokes:[]},clone:structuredClone,finite:(v,fallback)=>Number.isFinite(Number(v))?Number(v):fallback,clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),syncEditor(){},syncSelection(){},update(){},draw(){},notify(){},point:e=>[e.x,e.y],$:id=>nodes[id]||(nodes[id]={value:''}),items:()=>c.state.boardItems,bounds:it=>({x:it.x-50,y:it.y-20,w:100,h:40}),status:{},boardPanel:{},boardToggle:{},textInput:{},canvas:{style:{},setPointerCapture(){},focus(){},addEventListener(name,fn){handlers[name]=fn}}};
 c.change=fn=>{history.push(structuredClone(c.state));fn()};
 vm.createContext(c);
 vm.runInContext(html.slice(html.indexOf('const xy='),html.indexOf('function stamp(')),c);
 vm.runInContext(source.match(/const isUnderlay=[^;]+;/)[0],c);
 vm.runInContext(source.match(/const angleOf=[^;]+;/)[0],c);
 vm.runInContext(source.slice(source.indexOf('function turnedPoint('),source.indexOf('function objectSelectionBounds(')),c);
 vm.runInContext(source.slice(source.indexOf('function objectBounds('),source.indexOf('const placementHelp=')),c);
 vm.runInContext(source.slice(source.indexOf('function resizeTarget('),source.indexOf('const resizeTools=')),c);
 vm.runInContext(source.slice(source.lastIndexOf("canvas.addEventListener('pointerdown'"),source.indexOf('move.title=')),c);
 const send=(type,x,y,extra={})=>{const e={pointerId:1,button:0,type,x,y,preventDefault(){this.prevented=true},stopImmediatePropagation(){this.stopped=true},stopPropagation(){},...extra};handlers[type](e);return e};
 return {c,send,history};
}
test('legacy object can be dragged with mouse or touch; one undo restores the exact original object',()=>{
 for(const pointerType of ['mouse','touch']){
  const {c,send,history}=harness();const before=structuredClone(c.state);
  assert.equal(send('pointerdown',480,360,{pointerType}).stopped,true);
  send('pointermove',628,211,{pointerType});send('pointerup',628,211,{pointerType});
  assert.equal(c.state.objects[0].x,628);assert.equal(c.state.objects[0].y,211);
  assert.equal(c.state.strokes.length,0);assert.equal(history.length,1);
  assert.deepEqual(history[0],before);
  const saved=JSON.parse(JSON.stringify(c.state));assert.equal(saved.objects[0].x,628);
 }
});
test('cancelled gestures and unexpected capture loss roll back without creating history',()=>{
 for(const event of ['pointercancel','lostpointercapture']){
  const {c,send,history}=harness();const before=structuredClone(c.state);
  send('pointerdown',480,360);send('pointermove',600,250);send(event,600,250);
  assert.deepEqual(c.state,before);assert.equal(history.length,0);
 }
});
test('topmost board image or text moves before a library object underneath',()=>{
 for(const type of ['image','text']){
  const {c,send,history}=harness();c.state.boardItems=[{type,x:480,y:360,text:'Note'}];
  send('pointerdown',480,360);send('pointermove',700,600);send('pointerup',700,600);
  assert.equal(c.state.boardItems[0].x,700);assert.equal(c.state.objects[0].x,undefined);assert.equal(history.length,1);
 }
});
test('arrow keys move the selected object with bounded coordinates and optional fine steps',()=>{
 const {c,send}=harness();send('pointerdown',480,360);send('pointerup',480,360);
 send('keydown',0,0,{key:'ArrowRight'});assert.equal(c.state.objects[0].x,490);
 send('keydown',0,0,{key:'ArrowUp',shiftKey:true});assert.equal(c.state.objects[0].y,359);
 send('pointerdown',490,359);send('pointermove',1200,-40);send('pointerup',1200,-40);
 assert.equal(c.state.objects[0].x,960);assert.equal(c.state.objects[0].y,0);
});
test('move mode suppresses strokes on empty space; drawing mode retains its original handlers',()=>{
 const {c,send,history}=harness();assert.equal(send('pointerdown',30,30).stopped,true);assert.equal(history.length,0);
 c.mode='pen';assert.equal(send('pointerdown',480,360).stopped,undefined);assert.equal(c.drag,null);
});

test('a later-added worksheet never intercepts an image, note or library object drawn above it',()=>{
 const {c,send}=harness();c.state.boardItems=[{type:'image',x:480,y:360},{type:'image',layer:'paper',x:480,y:360}];
 send('pointerdown',480,360);send('pointermove',550,420);send('pointerup',550,420);
 assert.equal(c.state.boardItems[0].x,550);assert.equal(c.state.boardItems[1].x,480);
 c.state.boardItems=[{type:'image',layer:'paper',x:480,y:360}];
 send('pointerdown',480,360);send('pointermove',600,450);send('pointerup',600,450);
 assert.equal(c.state.objects[0].x,600);assert.equal(c.state.boardItems[0].x,480);
});

test('resize handle changes scale while preserving position and commits one undo step',()=>{
 for(const pointerType of ['mouse','touch']){
  const {c,send,history}=harness();c.active={kind:'object',i:0};const original=structuredClone(c.state);
  c.beginResize({x:540,y:430,pointerId:1,button:0,pointerType,preventDefault(){},stopPropagation(){}});
  send('pointermove',600,500,{pointerType});send('pointerup',600,500,{pointerType});
  assert.equal(c.state.objects[0].scale,2);assert.equal(c.state.objects[0].x,undefined);assert.equal(history.length,1);assert.deepEqual(history[0],original);
 }
});
test('cancelled resizing restores every original property and creates no history',()=>{
 for(const type of ['pointercancel','lostpointercapture']){
  const {c,send,history}=harness();c.active={kind:'object',i:0};const original=structuredClone(c.state);
  c.beginResize({x:540,y:430,pointerId:1,button:0,preventDefault(){},stopPropagation(){}});send('pointermove',600,500);send(type,600,500);
  assert.deepEqual(c.state,original);assert.equal(history.length,0);
 }
});
test('keyboard resizing is bounded and keeps browser zoom shortcuts available',()=>{
 const {c,send}=harness();c.active={kind:'object',i:0};send('keydown',0,0,{key:'+'});assert.equal(c.state.objects[0].scale,1.1);
 send('keydown',0,0,{key:'0'});assert.equal(c.state.objects[0].scale,1);
 for(let i=0;i<100;i++)send('keydown',0,0,{key:'-'});assert.equal(c.state.objects[0].scale,.2);
 for(let i=0;i<100;i++)send('keydown',0,0,{key:'+'});assert.equal(c.state.objects[0].scale,5);
 const e=send('keydown',0,0,{key:'+',ctrlKey:true});assert.equal(e.prevented,undefined);
});
test('photos, notes and media cards use the same persistent scale without changing aspect ratio',()=>{
 for(const type of ['image','note','youtube','web','text']){
  const {c,send,history}=harness();c.state.boardItems=[{type,x:480,y:360,width:280,ratio:.75,text:'Hello'}];c.active={kind:'board',i:0};
  c.beginResize({x:620,y:465,pointerId:1,button:0,preventDefault(){},stopPropagation(){}});send('pointermove',690,517.5);send('pointerup',690,517.5);
  const it=c.state.boardItems[0];assert.equal(it.scale,1.5);assert.equal(it.ratio,.75);assert.equal(it.width,280);assert.equal(it.x,480);assert.equal(it.y,360);assert.equal(history.length,1);assert.equal(JSON.parse(JSON.stringify(c.state)).boardItems[0].scale,1.5);
 }
});

test('photo underlay does not intercept gallery objects but still moves on contact outside them',()=>{
 const {c,send}=harness();c.state.boardItems=[{type:'image',layer:'photo-base',x:480,y:360}];
 send('pointerdown',480,360,{pointerType:'touch'});send('pointermove',700,490);send('pointerup',700,490);
 assert.equal(c.state.boardItems[0].x,480);assert.equal(c.state.objects[0].x,700);
 send('pointerdown',480,360,{pointerType:'touch'});send('pointermove',430,330);send('pointerup',430,330);
 assert.equal(c.state.boardItems[0].x,430);assert.equal(c.state.objects[0].x,700);
});
