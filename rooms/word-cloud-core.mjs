export const TTL = 2 * 60 * 60 * 1000;
const LIMIT = 80;
export class CloudError extends Error {
  constructor(code, status=400) { super(code); this.status=status; }
}
const assert = (ok, code, status) => { if (!ok) throw new CloudError(code,status); };
export const hex = size => Array.from(crypto.getRandomValues(new Uint8Array(size)), n=>n.toString(16).padStart(2,'0')).join('');
export const validId = id => typeof id === 'string' && /^[a-f0-9]{32}$/.test(id);
export const hash = async text => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))), n=>n.toString(16).padStart(2,'0')).join('');
const clean = v => typeof v === 'string' ? v.normalize('NFC').trim() : '';
export const cleanWord = v => {
  const word = clean(v);
  assert(word.length && [...word].length <= 24 && /^\p{L}[\p{L}\p{M}]*(?:[’ʼ'\-]\p{L}[\p{L}\p{M}]*)*$/u.test(word), 'badWord');
  return word;
};
const snapshot = c => ({question:c.question, expires:c.expires, open:c.open, words:c.words.map(({id,word,count})=>({id,word,count}))});
export class CloudModel {
  constructor(storage, now = Date.now) { this.storage=storage; this.now=now; }
  async alarm() { await this.storage.deleteAll(); }
  async reserve() {
    return this.storage.transaction(async s => {
      const hour=Math.floor(this.now()/3600000);
      const old=await s.get('budget');
      const count=old?.hour===hour ? old.count : 0;
      assert(count<60,'busy',429);
      await s.put('budget',{hour,count:count+1});
    });
  }
  async init(question, hostHash) {
    question=clean(question);
    assert(question.length && [...question].length<=120 && !/[\p{Cc}\p{Cf}]/u.test(question),'badQuestion');
    assert(typeof hostHash === 'string' && /^[a-f0-9]{64}$/.test(hostHash),'forbidden',403);
    return this.storage.transaction(async s => {
      assert(!await s.get('cloud'),'conflict',409);
      const data={question,hostHash,expires:this.now()+TTL,open:true,words:[],seen:[],hidden:[]};
      await s.setAlarm(data.expires);
      await s.put('cloud',data);
      return snapshot(data);
    });
  }
  async run(action, body, credential) {
    const hostAction=['hide','stop','delete'].includes(action);
    const hostHash=hostAction && validId(credential) ? await hash(credential) : '';
    return this.storage.transaction(async s=>{
      const c=await s.get('cloud');
      assert(c && this.now()<c.expires,'expired',404);
      if (action==='view') return snapshot(c);
      if (hostAction) assert(hostHash && hostHash===c.hostHash,'forbidden',403);
      if (action==='delete') { await s.delete('cloud'); await s.deleteAlarm(); return {deleted:true}; }
      if (action==='stop') c.open=false;
      if (action==='hide') {
        const removed=c.words.find(x=>x.id===body.id);
        if(removed) { c.words=c.words.filter(x=>x.id!==body.id); c.hidden.push(removed.key); }
      }
      if (action==='add') {
        assert(c.open,'closed',409);
        const word=cleanWord(body.word);
        assert(validId(body.ticket),'badRequest');
        if (c.seen.includes(body.ticket)) return snapshot(c);
        assert(c.seen.length<LIMIT,'full',409);
        const key=word.toLowerCase();
        if (!c.hidden.includes(key)) {
          const prior=c.words.find(x=>x.key===key);
          if(prior) prior.count++; else c.words.push({id:hex(8),key,word,count:1});
        }
        c.seen.push(body.ticket);
      }
      await s.put('cloud',c);
      return snapshot(c);
    });
  }
}
