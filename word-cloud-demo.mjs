import {CloudError, CloudModel, hex, hash} from './rooms/word-cloud-core.mjs';

export async function makeDemo(action, body, id, host) {
  const localKey=cloudId=>'tf-demo-cloud:'+cloudId;
  // Remove expired demo data at next visit (live removes it automatically).
  if(action==='create'){
    for(const key of Object.keys(localStorage)){
      if(!key.startsWith('tf-demo-cloud:'))continue;
      try{if(JSON.parse(localStorage.getItem(key))?.expires<=Date.now())localStorage.removeItem(key);}catch{}
    }
    id=hex(16);host=hex(16);
  }
  async function run(){
    const key=localKey(id);
    const storage={
      async get(){return JSON.parse(localStorage.getItem(key)||'null');},
      async put(_k,data){localStorage.setItem(key,JSON.stringify(data));},
      async delete(){localStorage.removeItem(key);},
      async setAlarm(){},
      async deleteAlarm(){},
      transaction(f){return f(storage);}
    };
    const model=new CloudModel(storage);
    if(action==='create')return {id,host,...await model.init(body.question,await hash(host))};
    return model.run(action,body,host);
  }
  try{return await (navigator.locks?.request('tf-demo-cloud:'+id,run)??run());}
  catch(e){if(e instanceof CloudError)throw e;throw new Error('unavailable');}
}
