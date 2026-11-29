import {test} from 'node:test';
import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
import {Store} from './memory-storage.mjs';
// Tests only replace the Cloudflare base class; the real Worker router and class run below.
registerHooks({resolve(specifier, context, next) {
  if (specifier==='cloudflare:workers') return {url:'data:text/javascript,export class DurableObject { constructor(ctx,env){this.ctx=ctx;this.env=env} }',shortCircuit:true};
  return next(specifier,context);
}});
const {handleRequest,CollaborativeRoom}=await import('../rooms/collaboration-worker.mjs');
const origin='https://janat-hue.github.io';
function fixture() {
  const objects=new Map();
  return {ROOM_CREATOR_KEY:'a-test-host-key-with-more-than-24-characters',ALLOWED_ORIGINS:origin,COLLAB_ROOMS:{jurisdiction(value){assert.equal(value,'eu');return this},getByName(code){if(!objects.has(code))objects.set(code,new CollaborativeRoom({storage:new Store()},{}));return {fetch:(url,init)=>objects.get(code).fetch(new Request(url,init))}}}};
}
const request=(path,{method='GET',body,token,from=origin}={})=>new Request('https://rooms.example'+path,{method,headers:{...(from?{Origin:from}:{}),...(token?{Authorization:'Bearer '+token}:{}),...(method==='POST'?{'Content-Type':'application/json'}:{})},...(method==='POST'?{body:JSON.stringify(body||{})}:{})});
async function create(env,options={}) {const response=await handleRequest(request('/api/rooms',{method:'POST',token:env.ROOM_CREATOR_KEY,body:{topic:'A test question',mode:'silent',moderated:false,...options}}),env);assert.equal(response.status,201);return response.json()}
test('health reports missing configuration and has no permissive CORS',async()=>{const response=await handleRequest(request('/health'),{});assert.equal((await response.json()).configured,false);assert.equal(response.headers.get('Access-Control-Allow-Origin'),null)});
test('only explicit origins can call the API; preflights allow the needed headers',async()=>{
  const env=fixture();for(const from of ['https://evil.example','null',null]){const response=await handleRequest(request('/api/rooms',{method:'POST',from,token:env.ROOM_CREATOR_KEY}),env);assert.equal(response.status,403);assert.equal(response.headers.get('Access-Control-Allow-Origin'),null)}
  const preflight=await handleRequest(request('/api/rooms',{method:'OPTIONS'}),env);assert.equal(preflight.status,204);assert.equal(preflight.headers.get('Access-Control-Allow-Origin'),origin);assert.match(preflight.headers.get('Access-Control-Allow-Headers'),/Authorization/);
});
test('creation requires the private key; clients cannot supply their own host hash',async()=>{
  const env=fixture();assert.equal((await handleRequest(request('/api/rooms',{method:'POST',token:'wrong'}),env)).status,403);
  const room=await create(env,{hostHash:'0'.repeat(64)});assert.equal(room.code.length,12);assert.equal(room.token.length,64);
  const response=await handleRequest(request('/api/rooms/'+room.code+'/view',{token:room.token}),env);assert.equal((await response.json()).role,'host');assert.equal(response.headers.get('Cache-Control'),'no-store');
});
test('two rooms with different codes remain isolated across join, post and view',async()=>{
  const env=fixture(),a=await create(env),b=await create(env);
  const joined=await handleRequest(request('/api/rooms/'+a.code+'/join',{method:'POST'}),env),guest=await joined.json();assert.equal(guest.role,'guest');
  const posted=await handleRequest(request('/api/rooms/'+a.code+'/post',{method:'POST',token:guest.token,body:{id:crypto.randomUUID(),text:'A contribution'}}),env);assert.equal(posted.status,200);
  assert.equal((await handleRequest(request('/api/rooms/'+b.code+'/view',{token:guest.token}),env)).status,403);
  const view=await handleRequest(request('/api/rooms/'+a.code+'/view',{token:a.token}),env);assert.equal((await view.json()).posts[0].text,'A contribution');
});
test('malformed codes and wrong HTTP methods cannot create or join a room',async()=>{
  const env=fixture();assert.equal((await handleRequest(request('/api/rooms/INVALID/join',{method:'POST'}),env)).status,400);
  const room=await create(env);assert.equal((await handleRequest(request('/api/rooms/'+room.code+'/join'),env)).status,405);
  assert.equal((await handleRequest(request('/api/rooms/'+room.code+'/view',{method:'POST',token:room.token}),env)).status,405);
  assert.equal((await handleRequest(request('/init',{method:'POST'}),env)).status,404);
});
test('service is disabled without a sufficiently long creation secret',async()=>{
  const env=fixture();env.ROOM_CREATOR_KEY='short';assert.equal((await handleRequest(request('/api/rooms',{method:'POST',token:'short'}),env)).status,503);
});
