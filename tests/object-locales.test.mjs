import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const load=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');

test('every catalogue object and category has a Czech, Ukrainian, French, German, Spanish, Slovak and Italian name',()=>{
 const app=load('creative-tools.js');
 const context=vm.createContext({window:{},document:{documentElement:{lang:'en'}}});
 vm.runInContext(load('seasonal-objects.js'),context);
 vm.runInContext(load('object-locales.js'),context);
 vm.runInContext(load('pond-assets.js'),context);
 context.pond=context.window.ThinkFreelyPond;
 vm.runInContext(load('realistic-catalogue.js'),context);
 vm.runInContext(load('realistic-library.js'),context);
 context.photo=context.window.ThinkFreelyRealistic;
 const groups=vm.runInContext(app.slice(app.indexOf('const groups='),app.indexOf('const seasonalKinds='))+'\n groups',context);

 const labels=context.window.ThinkFreelyObjectLocales;
 for(const category of ['School & making','Home & furniture','Places & transport','Animals','People','Garden & beach','At the doctor’s'])assert.equal(groups[category].filter(([id])=>id.startsWith('photo-')).length,category==='Garden & beach'?23:20);
 const keys=Object.entries(groups).flatMap(([g,items])=>['@'+g,...items.map(x=>x[0])]);
 const rows=load('object-locales.js').split('`')[1].trim().split('\n').map(l=>l.split('|'));
 assert.equal(new Set(rows.map(r=>r[0])).size,rows.length);
 assert.equal(rows.length,keys.length);
 for(const key of keys){
  for(const lang of ['cs','uk','fr','de','es','sk','it'])assert.ok(labels.label(key,'',lang),key+': '+lang);
  assert.equal(labels.label(key,'Original','en'),'Original');
 }
});
