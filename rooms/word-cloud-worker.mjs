import {DurableObject} from 'cloudflare:workers';
import {CloudError, CloudModel, hex, hash, validId} from './word-cloud-core.mjs';
const json=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}});
const error=e=>json({error:e instanceof CloudError ? e.message : 'unavailable'},e instanceof CloudError ? e.status : 503);
async function read(request) {
  if (request.headers.get('content-type')?.split(';')[0]!=='application/json' || !request.body) throw new CloudError('badRequest');
  const chunks=[]; let size=0; const reader=request.body.getReader();
  try {
    for (;;) {
      const {value,done}=await reader.read();
      if(done)break;
      size+=value.length;
      if(size>2048){await reader.cancel();throw new CloudError('badRequest',413);}
      chunks.push(value);
    }
    const bytes=new Uint8Array(size); let off=0;
    for(const chunk of chunks){bytes.set(chunk,off);off+=chunk.length;}
    const v=JSON.parse(new TextDecoder().decode(bytes));
    if(!v || typeof v!=='object' || Array.isArray(v)) throw new Error();
    return v;
  } catch(e) {throw e instanceof CloudError ? e : new CloudError('badRequest');}
  finally {reader.releaseLock();}
}
export class WordCloud extends DurableObject {
  constructor(ctx,env){super(ctx,env);this.model=new CloudModel(ctx.storage);}
  alarm(){return this.model.alarm();}
  async fetch(request) {
    try {
      const action=new URL(request.url).pathname.slice(1);
      const body=request.method==='POST' ? await read(request) : {};
      if(action==='reserve') {await this.model.reserve();return json({ok:true});}
      return json(action==='init' ? await this.model.init(body.question,body.hostHash) : await this.model.run(action,body,request.headers.get('authorization')?.replace(/^Bearer /,'')||''));
    } catch(e) {return error(e);}
  }
}
export async function cloudRequest(request,env) {
  const path=new URL(request.url).pathname, origin=request.headers.get('origin')||'';
  if (!(env.CLOUD_ORIGINS||'').split(',').map(s=>s.trim()).includes(origin) || !origin) return error(new CloudError('forbidden',403));
  const wrap=r=>{
    const h=new Headers(r.headers);
    h.set('Access-Control-Allow-Origin',origin);
    h.set('Access-Control-Allow-Methods','GET, POST, OPTIONS');
    h.set('Access-Control-Allow-Headers','Content-Type, Authorization');
    h.set('Access-Control-Max-Age','600');h.set('Vary','Origin');
    return new Response(r.body,{status:r.status,headers:h});
  };
  if(request.method==='OPTIONS')return wrap(new Response(null,{status:204}));
  try {
    const ns=env.WORD_CLOUDS.jurisdiction('eu');
    const req=(name,action,body,auth='')=>ns.getByName(name).fetch('https://cloud.internal/'+action,body===null ? {} : {method:'POST',headers:{'Content-Type':'application/json',Authorization:auth},body:JSON.stringify(body)});
    if(path==='/api/clouds'){
      if(request.method!=='POST')throw new CloudError('badRequest',405);
      const {question}=await read(request);
      if(typeof question!=='string'|| !question.trim()||[...question.trim()].length>120 || /[\p{Cc}\p{Cf}]/u.test(question.trim()))throw new CloudError('badQuestion');
      const budget=await req('hourly-budget','reserve',{});
      if(!budget.ok)return wrap(budget);
      const id=hex(16), host=hex(16);
      const result=await req(id,'init',{question,hostHash:await hash(host)});
      return wrap(result.ok ? json({id,host,...await result.json()},201) : result);
    }
    const [,id,action]=path.match(/^\/api\/clouds\/([^/]+)\/(view|add|hide|stop|delete)$/)||[];
    if(!validId(id))throw new CloudError('expired',404);
    if(request.method!==(action==='view'?'GET':'POST'))throw new CloudError('badRequest',405);
    return wrap(await req(id,action,action==='view'?null:await read(request),request.headers.get('authorization')||''));
  } catch(e){return wrap(error(e));}
}
