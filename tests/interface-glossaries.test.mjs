import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const files=['interface-translations.js','core-interface-translations.js','board-interface-translations.js','room-interface-translations.js','pdf-interface-translations.js','compact-board-translations.js'];
const fields=value=>[...value.matchAll(/\{(\w+)\}/g)].map(match=>match[1]).sort();
test('the interface catalogues contain unique keys and five complete locales with the same placeholders',()=>{
 const keys=new Set();
 for(const file of files){
  const rows=readFileSync(new URL('../'+file,import.meta.url),'utf8').split('`')[1].trim().split('\n');
  for(const row of rows){
   const parts=row.split('|');
   assert.equal(parts.length,5,row);
   assert.ok(parts.every(s=>s.trim()),row);
   const [key,...translations]=parts;
   assert.ok(!keys.has(key),'Duplicate interface key: '+key);
   keys.add(key);
   for(const translated of translations) assert.deepEqual(fields(translated),fields(key),key);
  }
 }
 for(const key of ['Your picture','Board items: {items}.','Saved versions: {count}','Preparing page {page}…','Room code: {code}'])assert.ok(keys.has(key),key);
});
