import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';
const source=readFileSync(new URL('../seasonal-objects.js',import.meta.url),'utf8');
const context={window:{}};vm.createContext(context);vm.runInContext(source,context);const lib=context.window.ThinkFreelySeasonal;
test('all requested seasonal categories have labelled, unique, searchable objects',()=>{
 const ids=new Set();for(const name of ['Winter','Spring','Summer','Autumn','Christmas','Easter','New Year',"New Year's Eve"]){
  assert.ok(lib.groups[name].length>=10,name);for(const [id,label,glyph,words]of lib.groups[name]){assert.ok(!ids.has(id),id);ids.add(id);assert.ok(label&&glyph&&words,id)}
 }
 assert.equal(lib.people.length,32);for(const id of ['person','child','adult','older-person','wheelchair-user','friends','family','traveller'])assert.ok(lib.figures[id],id);
});
test('every full-body character and original seasonal drawing renders with finite geometry',()=>{
 let calls=[];const methods=new Set(['save','restore','translate','scale','beginPath','moveTo','lineTo','stroke','fill','ellipse','arc','fillRect','closePath','rotate','bezierCurveTo']);
 const c=new Proxy({}, {get(target,key){if(methods.has(key))return (...args)=>{for(const n of args)if(typeof n==='number')assert.ok(Number.isFinite(n),key);calls.push(key)};return target[key]},set(target,key,value){target[key]=value;return true}});
 for(const [id,spec]of Object.entries(lib.figures)){calls=[];lib.drawPerson(c,spec,480,360);assert.ok(calls.filter(x=>x==='lineTo').length>=8,id);assert.ok(calls.includes('fillRect'),id)}
 for(const [, ,glyph]of Object.values(lib.groups).flat())if(glyph.startsWith('@')){calls=[];lib.drawSeasonal(c,glyph.slice(1),480,360);assert.ok(calls.includes('fill')||calls.includes('fillRect')||calls.includes('stroke'),glyph)}
});
test('broad search tags do not add every character or a whole holiday in Create with words',()=>{
 const creative=readFileSync(new URL('../creative-tools.js',import.meta.url),'utf8');const c={seasonal:lib,seasonalKinds:new Set(Object.values(lib.groups).flat().map(x=>x[0]))};vm.createContext(c);
 vm.runInContext(creative.slice(creative.indexOf('function sceneObjectTerms('),creative.indexOf('function buildFromWords(')),c);
 for(const row of lib.people){const terms=c.sceneObjectTerms(...row.slice(0,2),row[3]);if(row[0]!=='person')assert.ok(!terms.includes('person'),row[0])}
 const row=lib.groups.Christmas[2];assert.ok(!c.sceneObjectTerms(row[0],row[1],row[3]).includes('Christmas'));
 assert.ok(c.sceneObjectTerms('person','Person','').includes('figure'));
});
