// Separate adult-only pilot. The access code is not stored in this repository.
import { DurableObject } from "cloudflare:workers";
import page from "./pilot-page.js";

const TTL=2*60*60*1000, MAX_BODY=105000, MAX_ITEMS=24;
const PILOT_HASH="7168642bb06a3d19304b91eafa1e214499b2e03a0dc96acf4c08e43e5e41139a";
async function pilotAllowed(value){if(typeof value!=="string"||value.length<24||value.length>100)return false;const hash=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value))),b=>b.toString(16).padStart(2,"0")).join("");return equal(hash,PILOT_HASH)}
const random=()=>Array.from(crypto.getRandomValues(new Uint8Array(24)),b=>b.toString(16).padStart(2,"0")).join("");
const hex=s=>typeof s==="string"&&/^[a-f0-9]{48}$/.test(s);
const headers={"Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer"};
const json=(data,status=200)=>Response.json(data,{status,headers});
const fail=(message,status=400)=>json({error:message},status);
const auth=r=>r.headers.get("Authorization")?.replace(/^Bearer /,"")||"";
async function equal(a,b){
  if(typeof a!=="string"||typeof b!=="string"||!a||!b)return false;
  const enc=new TextEncoder(),x=new Uint8Array(await crypto.subtle.digest("SHA-256",enc.encode(a))),y=new Uint8Array(await crypto.subtle.digest("SHA-256",enc.encode(b)));
  let d=0;for(let i=0;i<x.length;i++)d|=x[i]^y[i];return d===0;
}
async function read(r){
  if(!r.body||!r.headers.get("Content-Type")?.startsWith("application/json"))throw new Error("JSON required");
  const reader=r.body.getReader(), chunks=[];let total=0;
  try{while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>MAX_BODY){await reader.cancel();throw new Error("Too large")}chunks.push(value)}}
  finally{reader.releaseLock()}
  const buf=new Uint8Array(total);let n=0;for(const c of chunks){buf.set(c,n);n+=c.length}
  const data=JSON.parse(new TextDecoder().decode(buf));if(!data||typeof data!=="object"||Array.isArray(data))throw new Error("Invalid JSON");return data;
}
function pictureOK(data){
  if(typeof data!=="string"||data.length>95000||!/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(data))return false;
  try{const b=atob(data.split(",")[1]);return b.length>4&&b.charCodeAt(0)===255&&b.charCodeAt(1)===216&&b.charCodeAt(b.length-2)===255&&b.charCodeAt(b.length-1)===217}catch{return false}
}
export class CreativeRoom extends DurableObject{
  constructor(ctx,env){super(ctx,env);this.store=ctx.storage}
  async alarm(){await this.store.transaction(async t=>{const r=await t.get("room");if(r&&r.expires>Date.now()){await t.setAlarm(r.expires);return}const entries=await t.list({prefix:"item:"});if(entries.size)await t.delete([...entries.keys()]);await t.delete("room")})}
  async fetch(r){
    const path=new URL(r.url).pathname;
    if(path==="/health")return json({durableObject:"ok"});
    if(path==="/init"&&r.method==="POST"){
      const body=await read(r);
      if(!hex(body.id)||!hex(body.host)||!hex(body.invite))return fail("Invalid tokens");
      const made=await this.store.transaction(async t=>{const prev=await t.get("room");if(prev&&prev.expires>Date.now())return false;const stale=await t.list({prefix:"item:"});if(stale.size)await t.delete([...stale.keys()]);const expires=Date.now()+TTL;await t.put("room",{id:body.id,host:body.host,invite:body.invite,expires,count:0});await t.setAlarm(expires);return true});
      return made?json({ok:true}):fail("Room exists",409);
    }
    const room=await this.store.get("room");
    if(!room||room.expires<=Date.now()||r.headers.get("X-Room-ID")!==room.id)return fail("Room ended or unavailable",404);
    const token=auth(r),host=await equal(token,room.host),guest=host||await equal(token,room.invite);
    if(!guest)return fail("Invitation required",403);
    if(path==="/view"&&r.method==="GET"){
      const entries=Array.from((await this.store.list({prefix:"item:"})).values());
      return json({role:host?"host":"guest",expires:room.expires,items:entries.filter(x=>host||x.approved)});
    }
    if(path==="/submit"&&r.method==="POST"){
      const b=await read(r),text=typeof b.text==="string"?b.text.trim():"",image=b.image||"";
      if(text.length>2000||(!text&&!image)||(image&&!pictureOK(image)))return fail("Use a short note or a small JPEG picture");
      const id=random();
      const ok=await this.store.transaction(async t=>{
        const m=await t.get("room");if(!m||m.id!==room.id||m.expires<=Date.now()||m.count>=MAX_ITEMS)return false;
        await t.put("item:"+id,{id,text,image,approved:false,created:Date.now()});m.count++;await t.put("room",m);return true;
      });
      return ok?json({ok:true,status:"awaiting-host"}):fail("Room is full or closed",409);
    }
    if(!host)return fail("Host access required",403);
    if(path==="/moderate"&&r.method==="POST"){
      const b=await read(r);if(!hex(b.id)||!["approve","remove"].includes(b.action))return fail("Invalid action");
      const ok=await this.store.transaction(async t=>{
        const m=await t.get("room"),k="item:"+b.id,item=await t.get(k);if(!m||m.id!==room.id||!item||m.expires<=Date.now())return false;
        if(b.action==="approve"){item.approved=true;await t.put(k,item)}else{await t.delete(k);m.count--;await t.put("room",m)}return true;
      });return ok?json({ok:true}):fail("Item unavailable",404)
    }
    if(path==="/close"&&r.method==="POST"){const closed=await this.store.transaction(async t=>{const m=await t.get("room");if(!m||m.id!==room.id)return false;const entries=await t.list({prefix:"item:"});if(entries.size)await t.delete([...entries.keys()]);await t.delete("room");await t.deleteAlarm();return true});return closed?json({ok:true}):fail("Room ended",404)}
    return fail("Not found",404)
  }
}
export default{
  async fetch(r,env){
    try{
      const url=new URL(r.url),p=url.pathname;
      const ns=env.ROOMS.jurisdiction("eu");
      if(p==="/health"&&r.method==="GET"){const q=await ns.getByName("infrastructure-check").fetch("https://internal.invalid/health");return json({service:"Think Freely Rooms pilot",durableObjects:q.ok?"ok":"failed",roomsEnabled:true,studentUse:false},q.ok?200:503)}
      if(p==="/"&&r.method==="GET")return new Response(page,{headers:{...headers,"Content-Type":"text/html; charset=utf-8","Content-Security-Policy":"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"}});
      
      if(r.method==="POST"&&r.headers.get("Origin")!==url.origin)return fail("Origin not allowed",403);
      if(p==="/api/create"&&r.method==="POST"){
        if(!await pilotAllowed(auth(r)))return fail("Pilot access required",403);
        const id=random(),host=random(),invite=random(),stub=ns.getByName("adult-pilot-single-room");
        const q=await stub.fetch("https://internal.invalid/init",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id,host,invite})});
        return q.ok?json({id,host,invite}):fail(q.status===409?"A test room is already active. Close it first or wait for expiry.":"Could not create room",q.status===409?409:503)
      }
      const m=p.match(/^\/api\/room\/([a-f0-9]{48})\/(view|submit|moderate|close)$/);
      if(!m)return fail("Not found",404);
      if((m[2]==="view"&&r.method!=="GET")||(m[2]!=="view"&&r.method!=="POST"))return fail("Method not allowed",405);
      if(!hex(auth(r)))return fail("Invitation required",403);
      if(r.method==="POST"){const body=await read(r);return ns.getByName("adult-pilot-single-room").fetch("https://internal.invalid/"+m[2],{method:"POST",headers:{"Authorization":"Bearer "+auth(r),"Content-Type":"application/json","X-Room-ID":m[1]},body:JSON.stringify(body)})}
      return ns.getByName("adult-pilot-single-room").fetch("https://internal.invalid/view",{headers:{"Authorization":"Bearer "+auth(r),"X-Room-ID":m[1]}})
    }catch{return fail("Request could not be completed",400)}
  }
};
