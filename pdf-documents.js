/* PDF pages are rendered locally. The source file and the per-page board stay separate. */
(()=>{
'use strict';
const LIMIT=25*1024*1024, TOTAL=2*LIMIT, MAX_DOCS=5;
const READER='https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/';
const {dynamic}=window.ThinkFreelyI18n;
// The legacy build includes compatibility shims needed by older Chrome and Safari.
class PDFProblem extends Error {}
let docs=new Map(), active=null, base=null, sequence=0, busy=false, pending=null, panning=false;
const cache=new Map(), renders=new Map(), CACHE_LIMIT=5;
const blank=()=>({scene:'blank',objects:[],strokes:[]});
function make(tag,attrs={},text=''){
 const e=document.createElement(tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);e.textContent=text;return e;
}
function action(text,fn,id){const el=make('button',{type:'button',id},text);el.onclick=fn;return el}
const bar=make('section',{id:'pdfToolbar','aria-label':'PDF document',hidden:''});
const navigation=make('nav',{id:'pdfNavigation','aria-label':'PDF page navigation',hidden:''});
const summary=make('p',{id:'pdfPageStatus',role:'status','aria-live':'polite',class:'screenreader'});
const navError=make('p',{id:'pdfNavigationError',role:'alert',class:'status',hidden:''});
const form=make('form',{class:'tools pdfJump'});
const input=make('input',{id:'pdfJumpPage',type:'number',min:'1',step:'1',inputmode:'numeric',required:''});
const jump=make('button',{type:'submit',id:'pdfGoPage',class:'primary'},'Go');
const dialog=make('dialog',{id:'pdfJumpDialog','aria-labelledby':'pdfJumpTitle'});
const previous=action('‹',()=>turn(-1),'pdfPrevious');
const next=action('›',()=>turn(1),'pdfNext');
previous.setAttribute('aria-label','Previous PDF page');
next.setAttribute('aria-label','Next PDF page');
previous.setAttribute('aria-controls','stage');
next.setAttribute('aria-controls','stage');
const counter=action('1 / 1',()=>openJump(),'pdfPageCounter');
counter.setAttribute('aria-haspopup','dialog');counter.setAttribute('aria-controls',dialog.id);
const pdfList=make('select',{id:'pdfDocumentChoice','aria-label':'Open PDF document'});
const formLabel=make('label',{for:input.id},'Go to page');
const closeJump=action('Cancel',()=>dialog.close(),'pdfCancelJump');
function turn(delta){
 if(!active||busy)return;
 const page=active.page+delta;
 if(page>=1&&page<=active.doc.count)seek(active.doc,page);
}
function openJump(){
 if(!active||busy||dialog.open)return;
 input.value=String(active.page);
 dialog.showModal();input.focus();input.select();
}
dialog.addEventListener('close',()=>{if(!navigation.hidden)counter.focus({preventScroll:true})});
navigation.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
 e.preventDefault();turn(e.key==='ArrowLeft'?-1:1);
});
const zoomRow=make('div',{class:'tools pdfRow',id:'pdfZoom'});
const smaller=action('−',()=>zoom(-25),'pdfSmaller'), bigger=action('+',()=>zoom(25),'pdfBigger');
smaller.setAttribute('aria-label','Make PDF smaller');bigger.setAttribute('aria-label','Make PDF larger');
const fit=action('Fit page',()=>zoom(0,true),'pdfFit');
const zoomLabel=make('span',{id:'pdfZoomValue','data-ui-preserve':''});
const pan=action('Pan page',()=>{panning=!panning;refresh()},'pdfPan');
const leave=action('Back to my board',()=>returnToBoard(),'pdfBack');
const reopen=action('Open PDF',()=>{const doc=docs.get(pdfList.value)||docs.values().next().value;if(doc)seek(doc,doc.page)},'pdfReopen');
const stage=$('stage'), art=$('art'), anchor=document.createComment('PDF toolbar'), sceneDescription=$('sceneDescription');
const reading=make('details',{id:'pdfReading',hidden:''}), readingStatus=make('p',{role:'status'}), pageText=make('p',{class:'pdfReadable','data-ui-preserve':''});
const heading=make('p',{id:'pdfDocumentTitle','data-ui-preserve':''});
pageText.dir='auto';pageText.lang='';
form.append(formLabel,input,jump,closeJump);
dialog.append(make('h2',{id:'pdfJumpTitle'},'Go to page'),form);
const controls=make('div',{class:'pdfPageButtons'});
controls.append(previous,counter,next);navigation.append(controls,summary,navError);
zoomRow.append(smaller,zoomLabel,bigger,fit,pan);
const choices=make('div',{class:'tools pdfRow'});choices.append(pdfList,leave,reopen);
bar.append(heading,zoomRow,choices);
const navAnchor=document.createComment('PDF navigation at canvas edge');
stage.before(anchor,bar,navAnchor,navigation);
document.body.append(dialog);
reading.append(make('summary',{},'Read PDF page text'),readingStatus,pageText);
sceneDescription.append(reading);
reading.addEventListener('toggle',()=>{if(reading.open)showText()});
form.onsubmit=e=>{
 e.preventDefault();if(!active||busy||!form.reportValidity())return;
 const page=Number(input.value),doc=active.doc;
 dialog.close();seek(doc,page);
};
pdfList.onchange=()=>{const doc=docs.get(pdfList.value);if(doc)seek(doc,doc.page)};
function refresh(key,vars){
 const on=!!active, narrow=$('textOnly').checked;
 if(narrow){sceneDescription.before(bar,navigation)}
 else{if(bar.previousSibling!==anchor)anchor.after(bar);if(navigation.previousSibling!==navAnchor)navAnchor.after(navigation)}
 art.classList.toggle('pdf-present',on);art.classList.toggle('pdf-panning',on&&panning);
 if(on&&panning&&!narrow){stage.tabIndex=0;stage.setAttribute('aria-label','PDF page view')}else{stage.removeAttribute('tabindex');stage.removeAttribute('aria-label')}
 bar.hidden=!docs.size;bar.setAttribute('aria-busy',String(busy));
 heading.hidden=!on;
 heading.textContent=on?active.doc.name:'';
 navigation.hidden=leave.hidden=!on;
 navigation.setAttribute('aria-busy',String(busy));
 if(!on&&dialog.open)dialog.close();
 zoomRow.hidden=!on||narrow;
 reading.hidden=!on;reopen.hidden=on;
 pdfList.hidden=docs.size<2;
 const ids=[...docs.keys()];
 if(ids.join('|')!==[...pdfList.options].map(o=>o.value).join('|')){
  pdfList.replaceChildren(...ids.map(id=>{const el=new Option(docs.get(id).name,id);el.setAttribute('data-ui-preserve','');return el}));
 }
 if(on)pdfList.value=active.doc.id;
 pdfList.disabled=busy;
 previous.setAttribute('aria-disabled',String(busy||!on||active.page<=1));
 next.setAttribute('aria-disabled',String(busy||!on||active.page>=active.doc.count));
 counter.setAttribute('aria-disabled',String(busy||!on));
 jump.disabled=input.disabled=busy||!on;
 if(on){
  input.max=String(active.doc.count);
  const number=new Intl.NumberFormat(document.documentElement.lang);
  counter.textContent=number.format(active.page)+' / '+number.format(active.doc.count);
  dynamic(counter,'Page {page} of {count}. Go to page.',{page:active.page,count:active.doc.count},'aria-label');
  if(document.activeElement!==input||!busy)input.value=String(active.page);
 }
 navError.hidden=key!=='Unable to render this PDF page.';
 if(!navError.hidden)dynamic(navError,key,vars);
 if(key)dynamic(summary,key,vars);
 else if(on)dynamic(summary,'Page {page} of {count}',{page:active.page,count:active.doc.count});
 else dynamic(summary,'');
 pan.hidden=!on||active.doc.zoom<=100;
 pan.setAttribute('aria-pressed',String(panning));
 smaller.disabled=!on||active.doc.zoom<=75;
 bigger.disabled=!on||active.doc.zoom>=225;
 zoomLabel.textContent=on?new Intl.NumberFormat(document.documentElement.lang,{style:'percent'}).format(active.doc.zoom/100):'';
 $('newCanvas').textContent=on?'Clear page annotations':'New canvas';
 fitWidth();
}
function fitWidth(){
 if(!active)return;
 const room=stage.clientWidth-(matchMedia('(max-width: 820px)').matches?10:24);
 if(room>0){
  const ideal=Math.min(room,Math.max(240,(innerHeight-245)*(canvas.width/canvas.height)));
  stage.style.setProperty('--pdf-board-width',Math.round(ideal*active.doc.zoom/100)+'px');
 }
}
new ResizeObserver(fitWidth).observe(stage);
$('textOnly').addEventListener('change',()=>refresh());
document.addEventListener('thinkfreely:interface-language',()=>{if(active)zoomLabel.textContent=new Intl.NumberFormat(document.documentElement.lang,{style:'percent'}).format(active.doc.zoom/100)});
function zoom(delta,reset=false){
 if(!active)return;active.doc.zoom=reset?100:Math.min(225,Math.max(75,active.doc.zoom+delta));
 panning=active.doc.zoom>100;refresh();
 if(reset){stage.scrollLeft=0;stage.scrollTop=0}
}
async function openFile(file){
 if(!file||file.size>LIMIT)throw new PDFProblem('Choose a PDF under 25 MB.');
 if(!(await file.slice(0,1024).text()).includes('%PDF-'))throw new PDFProblem('This file is not a PDF.');
 let password=false,task;
 try{
  const lib=await import(READER+'legacy/build/pdf.mjs');lib.GlobalWorkerOptions.workerSrc=READER+'legacy/build/pdf.worker.mjs';
  const data=new Uint8Array(await file.arrayBuffer());
  task=lib.getDocument({data,isEvalSupported:false,enableXfa:false,useSystemFonts:true,cMapUrl:READER+'cmaps/',cMapPacked:true,standardFontDataUrl:READER+'standard_fonts/',wasmUrl:READER+'wasm/'});
  task.onPassword=()=>{password=true;task.destroy().catch(()=>{})};
  const pdf=await task.promise;
  if(!Number.isSafeInteger(pdf.numPages)||pdf.numPages<1)throw new PDFProblem('This PDF could not be opened.');
  return {file,pdf,task,count:pdf.numPages,name:file.name.slice(0,120),retained:false};
 }catch(e){if(task&&!password)await task.destroy().catch(()=>{});throw new PDFProblem(password||e?.name==='PasswordException'?'This PDF needs a password. Use an unlocked copy.':'This PDF could not be opened.')}
}
function release(source){if(source&&!source.retained)source.task.destroy().catch(()=>{})}
function startRender(source,n){
 let render=null,cancelled=false;
 const promise=(async()=>{
  const page=await source.pdf.getPage(n);if(cancelled)throw new Error('cancelled');
  const normal=page.getViewport({scale:1}),docScale=Math.min(2.5,1800/Math.max(normal.width,normal.height));
  if(!Number.isFinite(docScale)||docScale<=0)throw new PDFProblem('Unable to render this PDF page.');
  const vp=page.getViewport({scale:docScale}),surface=document.createElement('canvas');
  surface.width=Math.max(1,Math.ceil(vp.width));surface.height=Math.max(1,Math.ceil(vp.height));
  try{
   render=page.render({canvasContext:surface.getContext('2d'),viewport:vp});
   await render.promise;
   return {surface,shape:surface.height>surface.width?'portrait':surface.width/surface.height>1.45?'wide':'classic'};
  }finally{page.cleanup()}
 })();
 return {promise,cancel(){cancelled=true;render?.cancel?.()}};
}
const keyFor=(id,page)=>id+':'+page;
function remember(key,result){
 cache.delete(key);cache.set(key,result);
 while(cache.size>CACHE_LIMIT){
  const pinned=active?keyFor(active.doc.id,active.page):null;
  const evict=[...cache.keys()].find(k=>k!==key&&k!==pinned);if(!evict)break;cache.delete(evict);
 }
 return result;
}
function getRaster(doc,n){
 const key=keyFor(doc.id,n);
 if(cache.has(key))return {promise:Promise.resolve(remember(key,cache.get(key))),cancel(){}};
 if(renders.has(key))return renders.get(key);
 const task=startRender(doc,n);
 const promise=task.promise.then(result=>renders.get(key)===handle?remember(key,result):result).finally(()=>{if(renders.get(key)===handle)renders.delete(key)});
 const handle={promise,cancel(){task.cancel();if(renders.get(key)===handle)renders.delete(key)}};renders.set(key,handle);return handle;
}
function savedSlot(){
 return {state, past, future, story:$('story').value, visualNote:$('visualNote').value};
}
function stopWork(){
 window.ThinkFreelyBoard?.stopGesture();
 if(pointer!==null){const id=pointer;finish({pointerId:id});if(canvas.hasPointerCapture?.(id))canvas.releasePointerCapture(id)}
}
function saveSlot(){if(active)active.doc.pages.set(active.page,savedSlot());else base=savedSlot()}
function setSlot(slot){
 state=slot.state;past=slot.past||[];future=slot.future||[];
 $('story').value=slot.story||'';$('visualNote').value=slot.visualNote||'';
 window.ThinkFreelyBoard?.clearSelection();setMode('pen');update();
}
function pageShape(raw,shape){
 raw.format=shape;return raw;
}
async function seek(doc,n){
 if(!doc||!Number.isSafeInteger(n)||n<1||n>doc.count){
  if(active)dynamic(summary,'Choose a page number from this PDF.');
  return false;
 }
 if(active?.doc===doc&&active.page===n){refresh();return true}
 const ticket=++sequence;pending?.cancel();let candidate;
 busy=true;refresh('Preparing page {page}…',{page:n});
 try{
  const task=getRaster(doc,n);pending=task;candidate=await task.promise;
  if(ticket!==sequence)return false;
  stopWork();saveSlot();active={doc,page:n};doc.page=n;panning=doc.zoom>100;
  const slot=doc.pages.get(n)||{state:blank()};slot.state=pageShape(slot.state,candidate.shape);
  slot.state.pdfPage={id:doc.id,page:n};
  doc.pages.set(n,slot);setSlot(slot);
  stage.scrollLeft=stage.scrollTop=0;if(reading.open)showText();return true;
 }catch(e){if(ticket===sequence){busy=false;refresh('Unable to render this PDF page.');}return false}
 finally{if(ticket===sequence&&busy){
  busy=false;pending=null;refresh();
 }}
}
function returnToBoard(focus=true){
 ++sequence;pending?.cancel();pending=null;busy=false;
 if(active){stopWork();saveSlot();active=null;panning=false;setSlot(base||{state:blank()});base=null}
 refresh();if(focus&&!reopen.hidden)reopen.focus({preventScroll:true});
}
async function insert(source,n=1){
 const matched=[...docs.values()].find(d=>d.task===source.task);
 if(matched)return seek(matched,n);
 if(docs.size>=MAX_DOCS||[...docs.values()].reduce((sum,d)=>sum+d.file.size,0)+source.file.size>TOTAL)throw new PDFProblem('This board already has several large PDFs. Save your project and open a new project to add another.');
 const doc={...source,id:crypto.randomUUID?.()||'pdf-'+Date.now()+'-'+Math.random().toString(36).slice(2),page:n,zoom:100,pages:new Map()};
 docs.set(doc.id,doc);
 if(!await seek(doc,n)){docs.delete(doc.id);refresh();return false}
 source.retained=true;doc.retained=true;
 return true;
}
let textTicket=0;
async function showText(){
 const ticket=++textTicket;
 pageText.textContent='';
 if(!active)return;
 const {doc,page:n}=active;
 dynamic(readingStatus,'Preparing page {page}…',{page:n});
 try{
  const rendered=cache.get(keyFor(doc.id,n));
  let content=rendered?.text;
  if(content===undefined){
   const page=await doc.pdf.getPage(n);
   const reading=await page.getTextContent();
   content=reading.items.map(x=>typeof x.str==='string'?x.str+(x.hasEOL?'\n':' '):'').join('').trim().slice(0,16000);
   if(rendered)rendered.text=content;
  }
  if(ticket!==textTicket||active?.doc!==doc||active.page!==n)return;
  dynamic(readingStatus,content?'':'This page has no readable text. It may be a scanned image.');
  pageText.textContent=content;
 }catch{if(ticket===textTicket)dynamic(readingStatus,'Unable to read text from this PDF page.')}
}
const oldBackground=background;
background=function(){
 oldBackground();
 const ref=state.pdfPage,image=ref&&cache.get(keyFor(ref.id,ref.page))?.surface;
 if(!image)return;
 // Keep the PDF aspect ratio even when the canvas uses a different built-in format.
 const innerW=canvas.width-16,innerH=canvas.height-16;
 const scale=Math.min(innerW/image.width,innerH/image.height);
 const w=image.width*scale*W/canvas.width,h=image.height*scale*H/canvas.height;
 ctx.drawImage(image,(W-w)/2,(H-h)/2,w,h);
};
const oldChange=change;
change=function(fn,msg){
 if(!active)return oldChange(fn,msg);
 const ref={id:active.doc.id,page:active.page},format=state.format;
 return oldChange(()=>{fn();state.pdfPage=ref;state.format=format},msg);
};
const originalNew=$('newCanvas').onclick;
$('newCanvas').onclick=()=>{
 if(!active)return originalNew();
 change(()=>{state=blank()},'Page annotations cleared. Undo restores the previous annotations.');
};
const originalFormat=$('boardFormat').onchange;
$('boardFormat').onchange=()=>{
 if(!active)return originalFormat();
 $('boardFormat').value=state.format;
};
document.addEventListener('thinkfreely:boardrender',()=>{$('boardFormat').disabled=!!active;fitWidth()});
function encode(file){
 return new Promise((ok,no)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result.split(',')[1]);reader.onerror=()=>no(reader.error);reader.readAsDataURL(file)});
}
function cleanState(s){
 if(!s||!Object.hasOwn(scenes,s.scene)||!Array.isArray(s.objects)||!Array.isArray(s.strokes))throw new Error('Invalid board state');
 return s;
}
async function projectPayload(){
 if(!docs.size)return null;
 saveSlot();
 const liveRoot=base||savedSlot();const root={...liveRoot,state:clone(liveRoot.state)},activeID=active?.doc.id||null;
 const snapshots=[...docs.values()].map(d=>({
  id:d.id,page:d.page,zoom:d.zoom,file:d.file,name:d.name,
  pages:[...d.pages].map(([page,slot])=>({page,state:clone(slot.state),story:slot.story||'',visualNote:slot.visualNote||''}))
 }));
 const documents=[];
 for(const d of snapshots){const {file,...meta}=d;documents.push({...meta,data:await encode(file)})}
 return {state:root.state,story:root.story,visualNote:root.visualNote,pdfWorkspace:{documents,active:activeID}};
}
function decode(data,name){
 if(typeof data!=='string'||data.length>Math.ceil(LIMIT/3)*4)throw new Error('Invalid PDF payload');
 const raw=atob(data),bytes=new Uint8Array(raw.length);
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
 return new File([bytes],String(name||'').slice(0,120),{type:'application/pdf'});
}
async function prepareRestore(extension){
 if(!extension||!Array.isArray(extension.documents)||extension.documents.length>MAX_DOCS)throw new Error('Invalid PDF workspace');
 const prepared=new Map(), raster=null;let total=0;
 try{
  for(const entry of extension.documents){
   if(typeof entry.id!=='string'||!/^[-a-z0-9]{1,90}$/i.test(entry.id)||prepared.has(entry.id)||!Array.isArray(entry.pages))throw new Error('Invalid PDF document');
   const file=decode(entry.data,entry.name);total+=file.size;if(total>TOTAL)throw new Error('PDF space exceeded');
   const source=await openFile(file);
   const doc={...source,id:entry.id,page:entry.page,zoom:Number.isFinite(entry.zoom)?Math.min(225,Math.max(75,entry.zoom)):100,pages:new Map()};
   prepared.set(doc.id,doc);
   const valid=n=>Number.isSafeInteger(n)&&n>=1&&n<=doc.count;
   if(!valid(doc.page)||entry.pages.length>doc.count)throw new Error('Invalid PDF page');
   for(const p of entry.pages){
    if(!valid(p.page)||doc.pages.has(p.page))throw new Error('Invalid PDF page');
    const pageState=cleanState(p.state);
    pageState.pdfPage={id:doc.id,page:p.page};
    doc.pages.set(p.page,{state:pageState,story:typeof p.story==='string'?p.story:'',visualNote:typeof p.visualNote==='string'?p.visualNote:''});
   }
  }
  const doc=extension.active?prepared.get(extension.active):null;
  if(extension.active&&!doc)throw new Error('Invalid active document');
  return {prepared,doc,result:doc?await startRender(doc,doc.page).promise:raster};
 }catch(e){for(const source of prepared.values())release(source);throw e}
}
function setProject(project,prepared){
 const oldDocs=docs;
 ++sequence;pending?.cancel();pending=null;busy=false;stopWork();
 for(const handle of renders.values())handle.cancel();renders.clear();cache.clear();
 docs=prepared?.prepared||new Map();active=null;base=null;panning=false;
 const root={state:project.state,story:project.story,visualNote:project.visualNote};
 delete root.state.pdfPage;
 if(prepared?.doc){
  const doc=prepared.doc,n=doc.page;active={doc,page:n};base=root;panning=doc.zoom>100;
  const slot=doc.pages.get(n)||{state:blank()};pageShape(slot.state,prepared.result.shape);
  slot.state.pdfPage={id:doc.id,page:n};doc.pages.set(n,slot);
  remember(keyFor(doc.id,n),prepared.result);setSlot(slot);if(reading.open)showText();
 }else setSlot(root);
 refresh();
 document.dispatchEvent(new Event('thinkfreely:pdf-project-opened'));
 for(const source of oldDocs.values()){source.retained=false;release(source)}
}
async function prepareSnapshot(snapshot){
 const ref=snapshot?.pdfPage;
 if(!ref)return;
 const doc=docs.get(ref.id);
 if(!doc)throw new PDFProblem('The PDF for this saved version is not available.');
 await getRaster(doc,ref.page).promise;
}
window.ThinkFreelyPDF=Object.freeze({
 openFile,release,insert,startRender,problem:(e,fallback='This PDF could not be opened.')=>e instanceof PDFProblem?e.message:fallback,
 projectPayload,prepareRestore,setProject,prepareSnapshot,hasDocuments:()=>!!docs.size,
 focus:()=>{navigation.scrollIntoView({block:'nearest'});counter.focus({preventScroll:true})}
});
})();
