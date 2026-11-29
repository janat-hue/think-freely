import {test} from 'node:test';
import assert from 'node:assert/strict';
import {RoomModel, RoomError, LIMITS, digest, token, roomCode, normalCode, validCode, readJSON} from '../rooms/collaboration-core.mjs';
import {Store} from './memory-storage.mjs';

const post = (text, extra={}) => ({id:crypto.randomUUID(), text, ...extra});
async function fixture({moderated=true, mode='gallery'} = {}) {
  const store = new Store(), clock = {now:100000}, model = new RoomModel(store, () => clock.now), host = token(), guest = token(), other = token();
  await model.init({topic:'Can a question change your mind?',mode,moderated,hostHash:await digest(host)});
  await model.run('join',{},guest); await model.run('join',{},other);
  return {store,clock,model,host,guest,other};
}
const denied = async (fn, status) => assert.rejects(fn, e => e instanceof RoomError && e.status === status);
test('codes are normalized, sufficiently long and contain only unambiguous characters', () => {
  const codes = new Set(Array.from({length:1000}, roomCode)); assert.equal(codes.size,1000);
  for (const code of codes) { assert(validCode(code)); assert.equal(code.length,12); }
  assert.equal(normalCode('abcd-efgh-jk23'),'ABCDEFGHJK23'); assert(!validCode('0000OOOO1111'));
});
test('room requires a topic and valid mode and moderation choice', async () => {
  const {model}=await fixture();
  await denied(()=>new RoomModel(new Store()).init({topic:'',mode:'gallery',moderated:true,hostHash:'a'.repeat(64)}),400);
  await denied(()=>model.init({topic:'Topic',mode:'invalid',moderated:true,hostHash:'a'.repeat(64)}),400);
});
test('unknown tokens cannot read or moderate; joining generates an anonymous alias',async()=>{
  const {model,guest,other}=await fixture();
  await denied(()=>model.run('view',{},token()),403);
  assert.equal((await model.run('view',{},guest)).alias,'Participant 1');
  assert.equal((await model.run('view',{},other)).alias,'Participant 2');
  await denied(()=>model.run('pause',{paused:true},guest),403);
});
test('unapproved work is visible only to its author and host; auth hashes never leave server',async()=>{
  const {model,host,guest,other}=await fixture();
  const item=post('My own idea');await model.run('post',item,guest);
  assert.equal((await model.run('view',{},guest)).posts.length,1);
  assert.equal((await model.run('view',{},other)).posts.length,0);
  const hostView=await model.run('view',{},host);assert.equal(hostView.posts.length,1);
  assert(!JSON.stringify(hostView).includes(await digest(guest)));assert(!JSON.stringify(hostView).includes(host));
  assert.equal(hostView.posts[0].author,undefined);
  await model.run('moderate',{id:item.id,action:'approve'},host);
  assert.equal((await model.run('view',{},other)).posts.length,1);
});
test('silent debate supports visible threaded replies and respectful challenges without images',async()=>{
  const {model,host,guest,other,clock}=await fixture({mode:'silent',moderated:false});
  const root=post('I think so because…');await model.run('post',root,guest);
  const reply=post('What evidence might change your view?',{parent:root.id});await model.run('post',reply,other);
  const continuation=post('A counterexample could change my mind.',{parent:reply.id});await model.run('post',continuation,host);
  const view=await model.run('view',{},guest);assert.equal(view.posts.length,3);assert.equal(view.posts.find(p=>p.id===continuation.id).parent,root.id);
  clock.now+=1000;
  await denied(()=>model.run('post',post('',{image:'data:image/jpeg;base64,/9j/2Q==',description:'A drawing'}),host),400);
});
test('guests cannot reply to pending posts, guessed parent IDs or read pending replies',async()=>{
  const {model,guest,other,host}=await fixture();
  const root=post('Pending');await model.run('post',root,guest);
  await denied(()=>model.run('post',post('Guess',{parent:root.id}),other),404);
  await model.run('moderate',{id:root.id,action:'approve'},host);
  const reply=post('A question',{parent:root.id});await model.run('post',reply,other);
  assert.equal((await model.run('view',{},guest)).posts.length,1);
  assert.equal((await model.run('view',{},other)).posts.length,2);
});
test('a host cannot accidentally publish a reply under a hidden root',async()=>{
  const {model,host,guest}=await fixture();const root=post('Pending root');await model.run('post',root,guest);
  const reply=post('Host clarification',{parent:root.id});await model.run('post',reply,host);
  await denied(()=>model.run('moderate',{id:reply.id,action:'approve'},host),409);
});
test('duplicate retries are idempotent but IDs cannot be reused by another participant',async()=>{
  const {model,guest,other}=await fixture();const item=post('One copy');
  await Promise.all(Array.from({length:8},()=>model.run('post',item,guest)));
  assert.equal((await model.run('view',{},guest)).posts.length,1);
  await denied(()=>model.run('post',item,other),409);
});
test('concurrent posts are serialized without losing contributions',async()=>{
  const {model,guest,other,host}=await fixture({moderated:false});
  await Promise.all([guest,other,host].map((secret,i)=>model.run('post',post('Idea '+i),secret)));
  assert.equal((await model.run('view',{},host)).posts.length,3);
});
test('pause blocks new contributions and joins; host can resume',async()=>{
  const {model,host,guest}=await fixture();await model.run('pause',{paused:true},host);
  await denied(()=>model.run('post',post('Test'),guest),409);await denied(()=>model.run('join',{},token()),409);
  assert.equal((await model.run('view',{},guest)).paused,true);
  await model.run('pause',{paused:false},host);await model.run('post',post('Resumed'),guest);
});
test('removing a root removes replies atomically; guests cannot moderate or close',async()=>{
  const {model,host,guest,other,store}=await fixture({moderated:false});
  const root=post('Root');await model.run('post',root,guest);await model.run('post',post('Reply',{parent:root.id}),other);
  await denied(()=>model.run('moderate',{id:root.id,action:'remove'},other),403);await denied(()=>model.run('close',{},guest),403);
  await model.run('moderate',{id:root.id,action:'remove'},host);
  assert.equal((await model.run('view',{},guest)).posts.length,0);assert.equal((await store.get('room')).posts,0);
});
test('room expiry and alarms deny access and remove content, without reviving room codes',async()=>{
  const {model,host,guest,clock,store}=await fixture();await model.run('post',post('Temporary'),guest);
  await model.alarm();assert.equal(store.alarm,clock.now+LIMITS.ttl);
  clock.now+=LIMITS.ttl+1;await denied(()=>model.run('view',{},host),404);await model.alarm();
  assert.equal(store.data.size,1);assert.equal(store.alarm,null);assert.deepEqual(await store.get('room'),{expires:0});
  await denied(async()=>model.init({topic:'Other room',mode:'gallery',moderated:true,hostHash:await digest(host)}),409);
});
test('close removes members and all content and prevents rejoining',async()=>{
  const {model,host,guest,store}=await fixture();await model.run('post',post('To close'),guest);await model.run('close',{},host);
  assert.equal(store.data.size,1);await denied(()=>model.run('join',{},token()),404);
});
test('conditional refresh avoids resending pictures until revision changes',async()=>{
  const {model,host,guest}=await fixture();const first=await model.run('view',{},host);
  const unchanged=await model.run('view',{},host,String(first.revision));assert.equal(unchanged.unchanged,true);assert.equal(unchanged.posts,undefined);
  await model.run('post',post('New'),guest);assert.equal((await model.run('view',{},host,first.revision)).posts.length,1);
});
test('text, image and rapid-post limits are enforced on the server',async()=>{
  const {model,guest,host,clock}=await fixture();
  await denied(()=>model.run('post',post('x'.repeat(LIMITS.text+1)),guest),400);
  await denied(()=>model.run('post',post(''),guest),400);
  await denied(()=>model.run('post',post('',{image:'data:image/svg+xml,<svg></svg>',description:'image'}),guest),400);
  await denied(()=>model.run('post',post('',{image:'data:image/jpeg;base64,/9j/2Q=='}),host),400);
  await model.run('post',post('Once'),guest);await denied(()=>model.run('post',post('Too fast'),guest),429);
  clock.now+=1000;await model.run('post',post('Later'),guest);
});
test('participant and post caps cannot be bypassed with concurrent requests',async()=>{
  const {model,store,guest,other}=await fixture({moderated:false});
  const room=await store.get('room');room.members=LIMITS.members-1;await store.put('room',room);
  const joins=await Promise.allSettled([model.run('join',{},token()),model.run('join',{},token())]);assert.equal(joins.filter(x=>x.status==='fulfilled').length,1);
  const updated=await store.get('room');updated.posts=LIMITS.posts-1;await store.put('room',updated);
  const posts=await Promise.allSettled([model.run('post',post('A'),guest),model.run('post',post('B'),other)]);assert.equal(posts.filter(x=>x.status==='fulfilled').length,1);
});
test('bounded request reader handles streamed oversized, invalid and non-JSON input',async()=>{
  const request=body=>new Request('https://example.test',{method:'POST',headers:{'Content-Type':'application/json'},body});
  assert.deepEqual(await readJSON(request('{"text":"Hi"}')),{text:'Hi'});
  await denied(()=>readJSON(request('{broken')),400);await denied(()=>readJSON(request('[]')),400);
  await denied(()=>readJSON(request(JSON.stringify({text:'x'.repeat(LIMITS.body)}))),413);
  await denied(()=>readJSON(new Request('https://example.test',{method:'POST',body:'test'})),400);
});
export {Store};
