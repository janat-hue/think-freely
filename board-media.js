/* Optional media imports. Artwork stays local; external content loads on request. */
(()=>{
'use strict';
function publicURL(value){
 let u;try{u=new URL(String(value).trim())}catch{throw new MediaInputError('Use a public HTTPS link without a login or password.')}
 if(u.protocol!=='https:'||u.username||u.password||(!u.hostname.includes('.')||u.hostname.includes(':'))||/^(localhost|127\.|0\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.)/i.test(u.hostname)||u.hostname.endsWith('.local'))throw new MediaInputError('Use a public HTTPS link without a login or password.');
 return u;
}
function youtubeURL(value){
 const u=publicURL(value),host=u.hostname.toLowerCase().replace(/^www\./,''),parts=u.pathname.split('/').filter(Boolean);
 let id;if(host==='youtu.be')id=parts[0];else if(['youtube.com','m.youtube.com','youtube-nocookie.com'].includes(host))id=parts[0]==='watch'?u.searchParams.get('v'):['embed','shorts','live'].includes(parts[0])?parts[1]:null;
 if(!/^[a-zA-Z0-9_-]{11}$/.test(id||''))throw new MediaInputError('Paste a link to one YouTube video.');
 return {url:'https://www.youtube.com/watch?v='+id,embed:'https://www.youtube-nocookie.com/embed/'+id+'?autoplay=0&playsinline=1',id};
}
function webURL(value){
 let text=String(value).trim();
 if(text.startsWith('<')){const doc=new DOMParser().parseFromString(text,'text/html');text=doc.querySelector('iframe')?.getAttribute('src')||''}
 const u=publicURL(text);
 if(u.origin===location.origin)throw new MediaInputError('Choose a page outside this application.');
 return u.href;
}
class MediaInputError extends Error {}
// Interface and imports.
const board=window.ThinkFreelyBoard;if(!board)return;
const t=(source,vars)=>window.ThinkFreelyI18n?.t(source,vars)??source.replace(/\{(\w+)\}/g,(m,key)=>vars?.[key]??m);
const message=(el,source,vars={})=>{if(window.ThinkFreelyI18n)window.ThinkFreelyI18n.dynamic(el,source,vars);else el.textContent=t(source,vars)};
const E=(tag,attrs={},text='')=>{const n=document.createElement(tag);for(const [k,v]of Object.entries(attrs))n.setAttribute(k,v);n.textContent=text;return n};
const B=(text,fn)=>{const b=E('button',{type:'button'},text);b.onclick=fn;return b};
const F=(text,id,control)=>{const d=E('div',{class:'field'});d.append(E('label',{for:id},text),control);return d};
const panel=E('section',{id:'mediaPanel',class:'boardPanel',hidden:'','aria-label':'Insert on the board'});
const toggle=B('Insert',()=>{panel.hidden=!panel.hidden;toggle.setAttribute('aria-expanded',String(!panel.hidden));if(!panel.hidden)panel.scrollIntoView({block:'nearest'})});toggle.id='mediaToggle';toggle.setAttribute('aria-controls','mediaPanel');toggle.setAttribute('aria-expanded','false');$('boardToggle').after(toggle);($('pdfToolbar')||$('stage')).before(panel);
const msg=E('p',{id:'mediaStatus',class:'status',role:'status'}),menu=E('div',{class:'tools mediaMenu'}),forms=E('div');panel.append(E('h3',{},'Insert on the board'),menu,forms,msg);
const entries=new Map();
function entry(name,id,build){const body=E('section',{id,hidden:''});const btn=B(name,()=>{for(const [b,d]of entries){d.hidden=b!==btn;b.setAttribute('aria-pressed',String(b===btn))}say('');body.querySelector('input,textarea,button')?.focus()});btn.setAttribute('aria-pressed','false');btn.setAttribute('aria-controls',id);menu.append(btn);entries.set(btn,body);forms.append(body);build(body)}
const say=(key,vars)=>message(msg,key,vars);
function report(e,key='This item could not be opened.'){say(e instanceof MediaInputError?e.message:key)}
function center(type,more){const [x,y]=board.position();return {type,x,y,...more}}
entry('Picture / photo','mediaPicture',d=>{d.append(E('p',{},'Choose a PNG, JPEG or WebP picture from your device.'),B('Choose picture',()=>$('boardPanel').querySelector('input[type=file]').click()))});

entry('Notation','mediaNotation',d=>{
 const input=E('textarea',{id:'notationInput',rows:'2',maxlength:'2000',spellcheck:'false',autocapitalize:'none','aria-describedby':'notationHelp'});
 const add=B('Add notation to board',()=>{
  const text=input.value.trim();
  if(!text){say('Type or choose a symbol first.');input.focus();return}
  panel.hidden=true;toggle.setAttribute('aria-expanded','false');
  board.add(center('text',{text,size:38,color:colour}));
  input.value='';say('');
 });add.id='addNotation';add.classList.add('primary');
 d.classList.add('notationForm');
 d.append(F('Write an expression','notationInput',input),
  E('p',{class:'muted',id:'notationHelp'},'Type or tap symbols. For example: ½ + ¼ = ¾ or H₂O. Edit it later in Board tools.'),
  board.notationKeys(input),add);
});
entry('Image link','mediaImageLink',d=>{
 const input=E('input',{id:'imageLink',type:'url',placeholder:'https://…',autocomplete:'off'}),add=B('Add linked image',async()=>{
  let timeout;add.disabled=true;const abort=new AbortController();
  try{
   const u=publicURL(input.value);if(u.origin===location.origin)throw new MediaInputError('Choose a public image link.');timeout=setTimeout(()=>abort.abort(),20000);say('Opening image…');
   const res=await fetch(u.href,{mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',signal:abort.signal});
   if(!res.ok)throw new MediaInputError('The image server did not return this picture.');
   const type=(res.headers.get('content-type')||'').split(';')[0];if(!['image/png','image/jpeg','image/webp'].includes(type))throw new MediaInputError('Use a direct PNG, JPEG or WebP image link.');
   const reader=res.body.getReader(),chunks=[];let total=0;
   try{while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>15*1024*1024){await reader.cancel();throw new MediaInputError('Choose an image under 15 MB.')}chunks.push(value)}}finally{reader.releaseLock()}
   if(!await board.image(new File(chunks,'Linked picture',{type}),undefined,'linked'))throw new MediaInputError('This picture could not be opened.');say('Picture added. You can move it on the board.');
  }catch(e){say(e.name==='AbortError'?'The image took too long to open. Download it and use Picture / photo.':e instanceof TypeError?'This server does not allow image import. Download the picture and use Picture / photo.':e instanceof MediaInputError?e.message:'This picture could not be opened.')}finally{clearTimeout(timeout);add.disabled=false}
 });
 d.append(F('Direct image link','imageLink',input),add,E('p',{class:'muted'},'The image is requested only when you choose Add. Some servers block imports; you can use a downloaded copy instead.'));
});
entry('PDF / worksheet','mediaPDF',d=>{
 const pdfTools=window.ThinkFreelyPDF;
 const file=E('input',{type:'file',id:'pdfFile',accept:'.pdf,application/pdf'}),page=E('input',{type:'number',id:'pdfPage',value:'1',min:'1',step:'1'}),info=E('p',{role:'status'}),controls=E('div',{hidden:''});let prepared=null,job=0;
 const entire=B('Insert entire PDF',async()=>{
  if(!prepared)return;
  const source=prepared,ticket=job;
  entire.disabled=add.disabled=file.disabled=true;
  try{
   say('Preparing page {page}…',{page:1});
   if(!await pdfTools.insert(source,1))throw new MediaInputError('Unable to render this PDF page.');
   if(ticket!==job)return;
   panel.hidden=true;toggle.setAttribute('aria-expanded','false');
   say('');
   pdfTools.focus();
  }catch(e){say(pdfTools.problem(e,e instanceof MediaInputError?e.message:undefined))}
  finally{file.disabled=false;if(ticket===job)entire.disabled=add.disabled=false}
 });
 entire.id='pdfEntire';entire.classList.add('primary');
 const add=B('Add PDF page to board',async()=>{
  const n=Number(page.value);if(!prepared||!Number.isInteger(n)||n<1||n>prepared.count){say('Choose a page number from this PDF.');return}
  entire.disabled=add.disabled=file.disabled=true;const ticket=job,source=prepared;
  try{
   say('Preparing page {page}…',{page:n});
   const {surface}=await pdfTools.startRender(source,n).promise;
   if(ticket!==job)return;
   const data=surface.toDataURL('image/png');await board.readyImage(data);
   const ratio=surface.height/surface.width;board.add({type:'image',data,label:source.name+' · page '+n,labelType:'pdf-page',labelVariables:{file:source.name,page:n},x:480,y:360,width:Math.min(780,620/ratio),ratio,layer:'paper'});
   say('Page {page} added. Draw or type over it; use Move items to reposition it.',{page:n});
  }catch(e){say(pdfTools.problem(e))}finally{file.disabled=false;if(ticket===job)entire.disabled=add.disabled=false}
 });
 file.onchange=async()=>{
  const f=file.files[0];file.value='';if(!f)return;
  const ticket=++job;controls.hidden=true;pdfTools.release(prepared);prepared=null;message(info,'Opening PDF…');
  try{
   const source=await pdfTools.openFile(f);
   if(ticket!==job){pdfTools.release(source);return}
   prepared=source;page.max=String(source.count);page.value='1';controls.hidden=false;
   message(info,'{file} · Pages: {count}. Choose which page to insert.',{file:source.name,count:source.count});
  }catch(e){if(ticket===job)message(info,pdfTools.problem(e))}
 };
 document.addEventListener('thinkfreely:pdf-project-opened',()=>{++job;pdfTools.release(prepared);prepared=null;controls.hidden=true;message(info,'')});
 const single=E('details');single.append(E('summary',{},'Insert just one page'),F('Page to insert','pdfPage',page),add);
 controls.append(entire,single);
 d.append(F('PDF from your device','pdfFile',file),info,controls,E('p',{class:'muted'},'Use the whole PDF to turn pages and keep notes with each page. The PDF stays on your device.'));
});
entry('QR code','mediaQR',d=>{
 const field=E('input',{id:'qrLink',type:'text',inputmode:'url',placeholder:'https://example.org/',spellcheck:'false',autocapitalize:'none',autocomplete:'off'});
 const form=E('form',{id:'qrForm',class:'content',novalidate:''});
 const generate=E('button',{id:'qrGenerate',type:'submit',class:'primary'},'Create QR code');
 const output=E('div',{id:'qrResult',class:'content',hidden:''});
 const graphic=E('img',{id:'qrImage',width:'240',height:'240',alt:'QR code',style:'display:block;max-width:100%;height:auto;border:1px solid var(--line);border-radius:8px'});
 const linkText=E('p',{id:'qrLinkText',class:'muted','data-ui-preserve':'',style:'overflow-wrap:anywhere',dir:'ltr'});
 let ready=null,inputVersion=0;
 function clear(){ready=null;output.hidden=true;graphic.removeAttribute('src');linkText.textContent=''}
 field.addEventListener('input',()=>{inputVersion++;clear();say('')});
 function readLink(value){
  const supplied=value.trim();
  if(!supplied||/[\s\u0000-\u001f]/u.test(supplied))throw new MediaInputError('Enter an HTTP or HTTPS web link.');
  let u;
  try{
   const candidate=/^\/\//.test(supplied)?'https:'+supplied:
    /^[a-z][a-z0-9+.-]*:/i.test(supplied)?supplied:'https://'+supplied;
   u=new URL(candidate);
  }catch{throw new MediaInputError('Enter an HTTP or HTTPS web link.')}
  if(!['http:','https:'].includes(u.protocol)||!u.hostname.includes('.')||u.username||u.password)
   throw new MediaInputError('Enter an HTTP or HTTPS web link.');
  if(u.href.length>1500)throw new MediaInputError('This link is too long for a clear QR code. Try a shorter link.');
  return u;
 }
 form.onsubmit=async e=>{
  e.preventDefault();const version=++inputVersion;clear();
  try{
   const url=readLink(field.value);
   generate.disabled=true;
   // Same-site module; the link never leaves the browser during creation.
   const {default:encoder}=await import('./vendor/qrcode-generator.js?v=2.0.4');
   if(version!==inputVersion)return;
   const code=encoder(0,'M');
   code.addData(url.href,'Byte');code.make();
   const size=code.getModuleCount(),quiet=4,pixel=Math.max(4,Math.floor(640/(size+2*quiet)));
   const surface=document.createElement('canvas');
   surface.width=surface.height=(size+quiet*2)*pixel;
   const ctx=surface.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,surface.width,surface.height);
   ctx.fillStyle='#000';
   for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(code.isDark(y,x))ctx.fillRect((x+quiet)*pixel,(y+quiet)*pixel,pixel,pixel);
   const data=surface.toDataURL('image/png');
   ready={url,data,surface};
   graphic.src=data;
   window.ThinkFreelyI18n.dynamic(graphic,'QR code for {site}',{site:url.hostname},'alt');
   linkText.textContent=url.href;output.hidden=false;
   say('QR code ready. Add it to the board or save it as an image.');
  }catch(e){if(version===inputVersion)report(e,'Could not create a QR code.')}
  finally{generate.disabled=false}
 };
 const add=B('Add QR code to board',async()=>{
  const selected=ready;if(!selected)return;
  add.disabled=true;
  try{
   await board.readyImage(selected.data);
   if(ready!==selected)return;
   panel.hidden=true;toggle.setAttribute('aria-expanded','false');
   board.add(center('image',{data:selected.data,label:'QR code',labelType:'qr-code',description:selected.url.href,width:400,ratio:1}));
  }catch{say('Could not add the QR code to the board.')}
  finally{add.disabled=false}
 });
 const save=B('Save QR code as PNG',()=>{
  const selected=ready;if(!selected)return;
  selected.surface.toBlob(blob=>{if(blob)download(blob,'qr-code.png');else say('Could not save the QR code.')},'image/png');
 });
 const actions=E('div',{class:'actions'});actions.append(add,save);
 form.append(F('Web link for the QR code','qrLink',field),generate);
 output.append(graphic,linkText,actions);
 d.append(form,output,E('p',{class:'muted'},'The QR code is created on your device. Share only links you want others to open.'));
});
entry('Worksheet paper','mediaWorksheet',d=>{
 const title=E('input',{id:'worksheetTitle',type:'text',maxlength:'120',placeholder:'Title (optional)'}),prompt=E('textarea',{id:'worksheetPrompt',rows:'2',maxlength:'300',placeholder:'Question or instructions (optional)'});
 d.append(F('Title','worksheetTitle',title),F('Instructions','worksheetPrompt',prompt),B('Add writing sheet',async()=>{
  const c=document.createElement('canvas');c.width=960;c.height=720;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,960,720);x.fillStyle='#253c42';x.font='bold 30px system-ui';x.fillText(title.value.trim(),55,65,850);x.font='22px system-ui';let y=110;
  for(const para of prompt.value.trim().split('\n')){let line='';for(const word of para.split(/\s+/)){const next=line?line+' '+word:word;if(line&&x.measureText(next).width>850){x.fillText(line,55,y);y+=30;line=word}else line=next}x.fillText(line,55,y);y+=30}
  x.strokeStyle='#c8d6e5';x.lineWidth=1;for(let h=Math.max(180,y+20);h<680;h+=38){x.beginPath();x.moveTo(55,h);x.lineTo(905,h);x.stroke()}
  const data=c.toDataURL('image/png');await board.readyImage(data);board.add({type:'image',data,label:title.value.trim()||'Writing sheet',labelType:title.value.trim()?null:'worksheet',x:480,y:360,width:900,ratio:.75,layer:'paper'});say('Writing sheet added. You can draw or type over it.');
 }));
});
entry('YouTube video','mediaYouTube',d=>{
 const url=E('input',{id:'youtubeLink',type:'url',placeholder:'https://www.youtube.com/watch?v=…',autocomplete:'off'}),label=E('input',{id:'youtubeTitle',maxlength:'120',placeholder:'Video title (optional)'});
 d.append(F('YouTube link','youtubeLink',url),F('Title','youtubeTitle',label),B('Add video',()=>{try{const v=youtubeURL(url.value);board.add(center('youtube',{url:v.url,label:label.value.trim()||'YouTube video',labelType:label.value.trim()?null:'youtube',width:600,ratio:.66}));say('Video card added. Choose Load on board when you want to open the player.')}catch(e){report(e)}}));
});
entry('Web / embed','mediaWeb',d=>{
 const url=E('textarea',{id:'webLink',rows:'2',placeholder:'https://… or an iframe embed code',maxlength:'5000'}),label=E('input',{id:'webTitle',maxlength:'120',placeholder:'Title (optional)'});
 d.append(F('Web link or iframe code','webLink',url),F('Title','webTitle',label),B('Add web content',()=>{try{const href=webURL(url.value);board.add(center('web',{url:href,label:label.value.trim()||new URL(href).hostname,width:620,ratio:.7}));say('Web card added. Some sites prevent embedding; use Open in new tab if needed.')}catch(e){report(e)}}));
});
entry('Sticky note','mediaSticky',d=>{
 const text=E('textarea',{id:'stickyText',rows:'3',maxlength:'2000',placeholder:'Your note…'}),fill=E('select',{id:'stickyColour'});for(const [v,t]of [['#fff0af','Soft yellow'],['#e3f0e2','Soft green'],['#eee4f6','Soft lilac'],['#dcebf7','Soft blue']])fill.append(new Option(t,v));
 d.append(F('Note','stickyText',text),F('Note colour','stickyColour',fill),B('Add sticky note',()=>{if(!text.value.trim()){say('Write a note first.');return}board.add(center('note',{text:text.value.trim(),size:24,color:'#253c42',fill:fill.value}));text.value='';say('Note added. Drag it or edit its text in Board tools.')}));
});
panel.append(E('p',{class:'muted'},'Videos and websites connect to their provider only when you choose Load on board or Open in new tab. They are saved as links in editable projects and shown as link cards in pictures shared with a room.'));
// Interactive media sits over its canvas card. Export always contains a link card,
// never an inaccessible or tainted capture of another website.
const style=E('style');style.textContent=`.stage{position:relative}.mediaLayer{position:absolute;pointer-events:none;overflow:hidden}.boardMediaCard{position:absolute;display:flex;flex-direction:column;pointer-events:none;overflow:hidden;border:2px solid var(--accent);border-radius:8px;background:transparent}.boardMediaCard .mediaBar{display:flex;flex-wrap:wrap;gap:4px;align-items:center;padding:4px;background:var(--paper);pointer-events:auto;cursor:grab;touch-action:none}.boardMediaCard button,.boardMediaCard a{font-size:.8rem;padding:5px 8px;min-height:36px}.boardMediaCard a{color:var(--accent);background:var(--paper);border-radius:6px}.boardMediaCard iframe{width:100%;flex:1;min-height:0;border:0;background:#fff;pointer-events:auto}.boardMediaCard .mediaNotice{margin:0;padding:4px 8px;font-size:.8rem;background:var(--paper);pointer-events:none}.mediaMenu{flex-wrap:wrap}.mediaMenu button[aria-pressed=true]{background:var(--accent);color:white}.mediaLayer[hidden]{display:none}@media print{.mediaLayer{display:none}}`;document.head.append(style);
const layer=E('div',{class:'mediaLayer',id:'mediaLayer','aria-label':'Media on the board'});$('stage').append(layer);const cards=new Map();
function stopAll(){for(const {frame,close,load}of cards.values()){frame?.remove();close.hidden=true;load.hidden=false}for(const c of cards.values())c.frame=null}
function syncMedia(){
 const stage=$('stage'),r=canvas.getBoundingClientRect(),s=stage.getBoundingClientRect();layer.hidden=$('textOnly').checked||!r.width||!r.height;
 Object.assign(layer.style,{left:(r.left-s.left+stage.scrollLeft)+'px',top:(r.top-s.top+stage.scrollTop)+'px',width:r.width+'px',height:r.height+'px'});
 const live=new Set();board.items().forEach((it,i)=>{
  if(!['youtube','web'].includes(it.type))return;
  let href,embed;try{if(it.type==='youtube'){const v=youtubeURL(it.url);href=v.url;embed=v.embed}else href=embed=webURL(it.url)}catch{return}
  live.add(it);let record=cards.get(it);
  if(!record){
   const card=E('section',{class:'boardMediaCard','data-ui-preserve-attributes':'aria-label','aria-label':board.label(it,'Media')}),bar=E('div',{class:'mediaBar'}),move=B('Move',()=>board.select(board.items().indexOf(it))),load=B('Load on board',()=>{
    const box=card.getBoundingClientRect();if(it.type==='youtube'&&(box.width<204||box.height-bar.getBoundingClientRect().height-card.querySelector('.mediaNotice').getBoundingClientRect().height<204)){card.querySelector('.mediaNotice').textContent='The player needs more space. Enlarge this item in Board tools or use Open in new tab.';return}
    const frame=E('iframe',{src:embed,title:board.label(it,'Embedded content'),'data-ui-preserve':'',referrerpolicy:'strict-origin-when-cross-origin',sandbox:it.type==='youtube'?'allow-scripts allow-same-origin allow-presentation allow-popups':'allow-scripts allow-forms allow-popups',allow:'fullscreen; picture-in-picture',allowfullscreen:''});
    record.frame=frame;card.append(frame);load.hidden=true;close.hidden=false;
   }),close=B('Unload',()=>{record.frame?.remove();record.frame=null;load.hidden=false;close.hidden=true}),link=E('a',{href,target:'_blank',rel:'noopener noreferrer'},'Open in new tab');close.hidden=true;
   move.classList.add('mediaMove');bar.append(move,load,close,link);bar.addEventListener('pointerdown',e=>{if(document.body.classList.contains('story-open')||e.target.closest('button,a'))return;board.drag(board.items().indexOf(it),e)});
   card.append(bar,E('p',{class:'mediaNotice'},'Drag the bar to move. If content is blocked, open it in a new tab.'));layer.append(card);record={card,frame:null,load,close};cards.set(it,record);
  }
  record.card.setAttribute('aria-label',board.label(it,'Media'));
  if(record.frame)record.frame.title=board.label(it,'Embedded content');
  const b=board.bounds(it);Object.assign(record.card.style,{left:(b.x/960*100)+'%',top:(b.y/720*100)+'%',width:(b.w/960*100)+'%',height:(b.h/720*100)+'%'});
 });
 for(const [it,record]of cards)if(!live.has(it)){record.card.remove();cards.delete(it)}
}
document.addEventListener('thinkfreely:boardrender',syncMedia);new ResizeObserver(syncMedia).observe(canvas);$('textOnly').addEventListener('change',()=>{if($('textOnly').checked)stopAll();syncMedia();toggle.hidden=$('textOnly').checked;panel.hidden=true;toggle.setAttribute('aria-expanded','false')});
$('record').addEventListener('click',stopAll,true);document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAll()});
syncMedia();
})();
