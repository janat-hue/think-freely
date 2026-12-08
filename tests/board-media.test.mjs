import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';
const source=readFileSync(new URL('../board-media.js',import.meta.url),'utf8');
const whiteboard=readFileSync(new URL('../whiteboard-tools.js',import.meta.url),'utf8');
const c={URL,location:{origin:'https://janat-hue.github.io'}};vm.createContext(c);
vm.runInContext(source.slice(source.indexOf('function publicURL'),source.indexOf('// Interface and imports.')),c);
test('video URLs accept supported YouTube forms and normalize without tracking or autoplay',()=>{
 for(const url of ['https://youtu.be/M7lc1UVf-VE?si=tracking','https://www.youtube.com/watch?v=M7lc1UVf-VE&t=20','https://m.youtube.com/shorts/M7lc1UVf-VE','https://www.youtube-nocookie.com/embed/M7lc1UVf-VE']){
  const v=c.youtubeURL(url);assert.equal(v.url,'https://www.youtube.com/watch?v=M7lc1UVf-VE');assert.equal(v.embed,'https://www.youtube-nocookie.com/embed/M7lc1UVf-VE?autoplay=0&playsinline=1');
 }
 for(const url of ['https://youtube.com.evil.example/watch?v=M7lc1UVf-VE','https://youtu.be/invalid','https://www.youtube.com/playlist?list=x','javascript:alert(1)'])assert.throws(()=>c.youtubeURL(url));
});
test('restored or pasted web links reject executable schemes, credentials, local addresses and app recursion',()=>{
 for(const url of ['javascript:alert(1)','data:text/html,test','file:///test','http://example.org','https://name:password@example.org','https://127.0.0.1','https://192.168.1.1','https://10.0.0.1','https://172.20.1.1','https://[::ffff:127.0.0.1]','https://printer.local','https://janat-hue.github.io/think-freely/'])assert.throws(()=>c.webURL(url),url);
 assert.equal(c.webURL('https://example.org/activity?q=hello'),'https://example.org/activity?q=hello');
});
test('worksheet pages are drawn below original objects and ink; notes remain above them',()=>{
 const calls=[],context={canvas:{width:960,height:720,style:{setProperty(){}}},state:{format:'classic',objects:[]},formats:{classic:[960,720]},W:960,H:720,ctx:{setTransform(){},drawImage(){calls.push('ink')}},ink:{},items:()=>[{layer:'paper',type:'image'},{layer:'photo-base',type:'image'},{type:'note'}],draw(){calls.push('base')},background(){calls.push('background')},drawBoardItem:it=>calls.push(it.type==='note'?'note':it.layer==='paper'?'page':'picture'),stamp(){},document:{dispatchEvent(){}},Event:class{}};
 context.state.objects.forEach=()=>calls.push('objects');vm.createContext(context);
 vm.runInContext(whiteboard.match(/const isUnderlay=[^;]+;/)[0],context);
 vm.runInContext(whiteboard.slice(whiteboard.indexOf('const baseDraw=draw;'),whiteboard.indexOf('const priorUpdate=update;')),context);context.draw();
 assert.deepEqual(calls,['base','background','page','picture','objects','ink','note']);
});
