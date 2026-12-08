import {languages,samples} from './word-cloud-languages.mjs?v=sk-it-1';
const $=id=>document.getElementById(id);
const query=new URLSearchParams(location.search);
const read=(store,key)=>{try{return window[store].getItem(key)||'';}catch{return '';}};
const save=(store,key,value)=>{try{window[store].setItem(key,value);}catch{}};
const preview=window.THINK_FREELY_WORD_CLOUD?.demo===true;
let lang=query.get('lang')||read('localStorage','think-freely-interface-language')||navigator.language.split('-')[0];
if(!Object.hasOwn(languages,lang))lang='en';
const msg=k=>languages[lang][k]||languages.en[k]||languages.en.unavailable;
const status=k=>{$('status').textContent=k?msg(k):'';};
let id=query.get('cloud')||'';
let host=id?read('sessionStorage','tf-cloud-host:'+id):'';
let sent=id&&read('localStorage','tf-cloud-sent:'+id)==='yes';
let ticket=id&&read('localStorage','tf-cloud-ticket:'+id);
let current, active=0, signature='', terminal=false, generation=0, polling=false;
const uuid=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
const hostView=()=>Boolean(host);
const guestUrl=()=>{
  const url=new URL('word-cloud.html',location.href);
  url.searchParams.set('lang',lang);url.searchParams.set('cloud',id);return url.href;
};
function translate(){
  document.documentElement.lang=lang;
  document.title=msg('title')+' · Think Freely';
  $('lang').value=lang;
  $('back').href='./?lang='+encodeURIComponent(lang);
  document.querySelectorAll('[data-wc]').forEach(x=>{x.textContent=msg(x.dataset.wc);});
  $('idea').textContent=msg('ideaLine');
  $('preview').textContent=msg('demo');$('preview').hidden=!preview;
  $('words').setAttribute('aria-label',msg('cloudHeading'));
  if(current){signature='';paint(current);}
  if(hostView())drawShare();
  status('');
}
$('lang').addEventListener('change',()=>{
  lang=$('lang').value;
  const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);
  translate();
});
async function request(action,body={}){
  if(preview){
    const {makeDemo}=await import('./word-cloud-demo.mjs?v=1');
    return makeDemo(action,body,id,host);
  }
  const base=window.THINK_FREELY_WORD_CLOUD?.apiBase||window.THINK_FREELY_ROOMS?.apiBase;
  if(!base)throw new Error('unavailable');
  const method=action==='view'?'GET':'POST';
  const address=new URL('/api/clouds'+(action==='create'?'':'/'+encodeURIComponent(id)+'/'+action),base);
  const headers=method==='POST'?{'Content-Type':'application/json'}:{};
  if(['hide','stop','delete'].includes(action))headers.Authorization='Bearer '+host;
  const res=await fetch(address,{method,headers,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',...(method==='POST'?{body:JSON.stringify(body)}:{})});
  const data=await res.json();
  if(!res.ok)throw new Error(data.error||'unavailable');
  return data;
}
function paint(data){
  current=data;
  $('setup').hidden=true;$('activity').hidden=false;
  $('question').textContent=data.question;
  $('contribute').hidden=!data.open||sent;
  $('recorded').hidden=!sent;
  $('closed').hidden=data.open;
  $('empty').hidden=data.words.length>0;
  $('shareCloud').hidden=!hostView();$('manage').hidden=!hostView();$('stop').disabled=!data.open;
  const stamp=JSON.stringify(data.words);
  if(stamp===signature)return;
  signature=stamp;
  const old=new Map([...$('words').children].map(li=>[li.dataset.id,li]));
  const modOld=new Map([...$('moderate').children].map(li=>[li.dataset.id,li]));
  const retained=new Set(data.words.map(w=>w.id));
  for (const [k,v] of [...old,...modOld])if(!retained.has(k))v.remove();
  for(const w of data.words){
    let el=old.get(w.id);
    if(!el){
      el=document.createElement('li');el.dataset.id=w.id;el.textContent=w.word;$('words').append(el);
    }
    el.style.setProperty('--steps',Math.min(5,Math.log2(w.count)*2).toFixed(2));
    if(hostView()){
      let line=modOld.get(w.id);
      if(!line){
        line=document.createElement('li');line.dataset.id=w.id;
        const name=document.createElement('span');name.textContent=w.word;
        const button=document.createElement('button');button.type='button';
        button.addEventListener('click',()=>mutate('hide',{id:w.id},button));
        line.append(name,button);$('moderate').append(line);
      }
      const b=line.lastElementChild;b.textContent=msg('hide');b.setAttribute('aria-label',msg('hide')+': '+w.word);
    }
  }
}
async function drawShare(){
  const url=guestUrl();
  $('guestLink').value=url;$('qr').alt=msg('guestLink');$('qr').hidden=true;$('qrError').hidden=true;
  try{
    const {default:qrcode}=await import('./vendor/qrcode-generator.js');
    const qr=qrcode(0,'M');qr.addData(url);qr.make();
    const output=qr.createDataURL(5,20);
    if($('guestLink').value===url){$('qr').src=output;$('qr').hidden=false;}
  }catch{if($('guestLink').value===url)$('qrError').hidden=false;}
}
async function mutate(action,body,button){
  if(active||terminal)return;
  active=1;generation++;
  if(button)button.disabled=true;
  status('');
  try{
    const result=await request(action,body);
    if(action==='delete'){
      terminal=true;save('sessionStorage','tf-cloud-host:'+id,'');location.replace('word-cloud.html?lang='+encodeURIComponent(lang));
    }else{
      if(action==='add'){
        sent=true;save('localStorage','tf-cloud-sent:'+id,'yes');$('word').value='';
      }
      paint(result);
      if(action==='add'){$('recorded').tabIndex=-1;$('recorded').focus();}
      if(action==='hide')$('manage').querySelector('summary').focus();
    }
  }catch(e){if(e.message==='expired')endView();else status(e.message);}
  finally{
    active=0;
    if(button)button.disabled=action==='stop'&&current&&!current.open;
  }
}
function endView(){
  terminal=true;$('activity').hidden=true;status('expired');
}
async function refresh(){
  if(!id||terminal||document.hidden||active||polling)return;
  const version=generation;polling=true;
  try{
    const data=await request('view');
    if(!active&&!terminal&&version===generation)paint(data);
  }catch(e){if(e.message==='expired'&&!active)endView();else if(!current&&!active)status('unavailable');}
  finally{polling=false;}
}
$('copy').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText($('guestLink').value);status('copied');}
  catch{$('guestLink').focus();$('guestLink').select();}
});
$('idea').addEventListener('click',()=>{$('q').value=msg('ideaLine');$('q').focus();});
async function create(question,sample=false){
  if(active)return;active=1;status('');
  const button=sample?$('sample'):$('create').querySelector('button');
  button.disabled=true;
  try{
    let output=await request('create',{question});
    id=output.id;host=output.host;
    save('sessionStorage','tf-cloud-host:'+id,host);
    history.replaceState(null,'',guestUrl());
    if(sample)for(const word of samples[lang])output=await request('add',{word,ticket:uuid()});
    // The creation response is the only one with the host secret.
    delete output.host;
    paint(output);$('shareCloud').open=true;drawShare();
    $('question').tabIndex=-1;$('question').focus();
  }catch(e){status(e.message);}
  finally{active=0;button.disabled=false;}
}
$('create').addEventListener('submit',e=>{e.preventDefault();create($('q').value);});
$('sample').addEventListener('click',()=>create(msg('ideaLine'),true));
$('contribute').addEventListener('submit',e=>{
  e.preventDefault();
  if(!ticket){ticket=uuid();save('localStorage','tf-cloud-ticket:'+id,ticket);}
  mutate('add',{word:$('word').value,ticket},e.submitter);
});
$('stop').addEventListener('click',e=>mutate('stop',{},e.currentTarget));
$('delete').addEventListener('click',e=>{if(confirm(msg('confirm')))mutate('delete',{},e.currentTarget);});
translate();
if(id){
  if(!/^[a-f0-9]{32}$/.test(id))endView();
  else if(preview)window.addEventListener('storage',e=>{if(e.key==='tf-demo-cloud:'+id)refresh();});
  refresh();
}else{
  $('setup').hidden=false;
  $('sample').hidden=!preview;
}
document.addEventListener('visibilitychange',refresh);
setInterval(refresh,hostView()?3500:6000);
