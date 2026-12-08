import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const get=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
const sandbox={window:{}};
for(const name of ['interface','core-interface','board-interface','room-interface','pdf-interface','compact-board'])runInNewContext(get(name+'-translations.js'),sandbox);
const keys=new Set(Object.values(sandbox.window).flatMap(rows=>rows.trim().split('\n').map(row=>row.split('|')[0])));
for(const [locale,exportName] of [['sk','ThinkFreelySlovakUiDraft'],['it','ThinkFreelyItalianInterfaceDraft']]){
 test('Exact keys and placeholders in '+locale+' interface dictionary',()=>{
  runInNewContext(get('locales/'+locale+'-ui-draft.js'),sandbox);
  const draft=sandbox.window[exportName], map=typeof draft==='string'?Object.fromEntries(draft.trim().split('\n').map(row=>row.split('|'))):draft;
  runInNewContext(get('locales/sk-it-extras.js'),sandbox);
  for(const row of sandbox.window.ThinkFreelyNewLocaleExtras.trim().split('\n')){
   const [key,sk,it]=row.split('|');map[key]=locale==='sk'?sk:it;
  }
  for(const rows of Object.values(sandbox.window).filter(value=>typeof value==='string')){
   for(const row of rows.trim().split('\n')){
    const [key,,,,,,sk,it]=row.split('|');
    const value=locale==='sk'?sk:it;
    if(value)map[key]??=value;
   }
  }
  const missing=[...keys].filter(key=>!map[key]?.trim());
  assert.deepEqual(missing,[]);
  for(const key of keys)assert.deepEqual((map[key].match(/\{[a-zA-Z0-9_]+\}/g)||[]).sort(),(key.match(/\{[a-zA-Z0-9_]+\}/g)||[]).sort(),key);
  console.log(locale+': '+keys.size+' keys');
 });
}
