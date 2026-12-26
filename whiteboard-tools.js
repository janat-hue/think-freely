/* Optional whiteboard tools for Think Freely. Local artwork and optional media cards. */
(()=>{
'use strict';
const el=(tag,attrs={},text='')=>{const n=document.createElement(tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(text)n.textContent=text;return n};
const button=(label,fn)=>{const n=el('button',{type:'button'},label);n.onclick=fn;return n};
const field=(label,id,control)=>{const n=el('div',{class:'field'});n.append(el('label',{for:id},label),control);return n};
const css=el('style');css.textContent='.boardHelp p,.boardHelp ul{max-width:75ch;font-size:.9em;margin:0 0 7px}.boardHelp ul{padding-inline-start:1.35em}.boardHelp li{margin-block:5px}.boardPanel{padding:12px;border-top:1px solid var(--line);display:grid;gap:12px}.boardPanel input[type=number],.boardPanel input[type=text]{min-height:44px;width:100%;border:1px solid var(--line);background:var(--paper);border-radius:8px;padding:8px}.boardPanel textarea{min-height:75px}.boardGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}.boardPanel h3{margin:0;font-size:1em}.boardPanel .muted{font-size:.85em}.stage canvas{aspect-ratio:var(--board-ratio,4/3);width:min(100%,calc((100dvh - 220px)*var(--board-aspect,1.33333)))}@media(max-width:820px){.stage canvas{width:100%}}@media(min-width:821px){body.drawerOpen .stage canvas{width:100%}}.stage canvas[data-moving=true]{cursor:move}.stage canvas[data-typing=true]{cursor:text}.boardHelp[hidden],.boardPanel[hidden]{display:none!important}';document.head.append(css);
const formats={classic:[960,720],wide:[1280,720],square:[960,960],portrait:[720,960]};
const items=()=>Array.isArray(state.boardItems)?state.boardItems:[];
const isBubble=it=>it?.type==='text'&&(it.bubble==='speech'||it.bubble==='thought');
const isUnderlay=it=>it.layer==='paper'||it.layer==='photo-base';
const canLayerPhoto=it=>it?.type==='image'&&it.layer!=='paper'&&!['pdf-page','worksheet','qr-code'].includes(it.labelType);
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
const finite=(v,fallback)=>Number.isFinite(Number(v))?Number(v):fallback;
let selected=-1,drag=null,textPoint=null,active=null;
const help=$('boardHelp');
const helpMore=el('details',{id:'boardHelpMore'});
const quickStart=el('div',{class:'dogStartPreview','data-ui-preserve':''});
const helpRow=(lead,text)=>{const li=el('li');li.append(el('strong',{},lead),document.createTextNode(' '+text));return li};
const helpSteps=el('ul');helpSteps.append(helpRow("Create a scene or a sketch.","Draw, write and move objects. Find characters, shapes and lab equipment in Objects. Find historical scenes in Backgrounds."),helpRow("Bring the scene to life.","Select a figure, animal, car or another object from the gallery. “Animate an object” moves it briefly, then returns it to its starting point. To move it somewhere else, choose “Move to a spot” and tap where you want it to stay."),helpRow("Add your own materials.","Use Insert to add a picture or a PDF. Turn pages on the board and draw on them. Use Insert → Notation for a fraction or formula."),helpRow("Not sure how to say it?","Choose Type text → Add a bubble → Sentence help. Choose the language you want to practise and a help language. Tap a phrase to put it in the bubble, then change or complete it yourself. A topic is suggested for the background you choose, and you can switch to any other topic."),helpRow("Explain it in your own words.","In Write / speak, write an explanation or record and listen to a voice comment about your picture. Open Words & sentences if you want language support."));
helpMore.append(el("summary",{"data-ui-preserve":""},"More tips"),el("p",{},"Use the board to show how you think. Make illustrated notes, build your own picture dictionary or keep lesson notes in a way that works for you."),helpSteps,el("p",{},"Save the project to continue later. You choose whether to share your work. In Accessibility, you can increase the text size or contrast."),el("p",{},"If your interactive whiteboard supports touch in the browser, you can draw, erase and move objects directly on it in Think Freely."));
help.append(quickStart,helpMore);
const boardPanel=el('section',{id:'boardPanel',class:'boardPanel',hidden:'','aria-label':'Whiteboard tools'});
const boardToggle=button('Board tools',()=>{boardPanel.hidden=!boardPanel.hidden;boardToggle.setAttribute('aria-expanded',String(!boardPanel.hidden));if(!boardPanel.hidden)format.focus()});
boardToggle.id='boardToggle';boardToggle.setAttribute('aria-expanded','false');boardToggle.setAttribute('aria-controls','boardPanel');$('newCanvas').after(boardToggle);
$('art').insertBefore(boardPanel,$('stage'));
const format=el('select',{id:'boardFormat'});for(const [k,t] of [['classic','Standard (4:3)'],['wide','Wide (16:9)'],['square','Square (1:1)'],['portrait','Portrait (3:4)']])format.append(new Option(t,k));
format.onchange=()=>change(()=>{state.format=format.value},'Canvas format changed. Existing artwork scales to fit.');
const formatRow=el('div',{class:'boardGrid'});formatRow.append(field('Canvas format','boardFormat',format));
boardPanel.append(formatRow,el('p',{class:'muted'},'Changing format scales existing artwork to fit.'));
const bgTypes={grid:['Squared paper','White paper with a light square grid.','#fff','#dce3eb'],dots:['Dot grid','White paper with small evenly spaced grey dots.','#fff','#aeb6c4'],ruled:['Ruled paper','White paper with horizontal guide lines.','#fff','#c8d6e5'],chalk:['Dark board','A deep charcoal drawing board.','#242c34','#242c34']};
const sceneList=document.querySelector('.scenes:not(#schoolMapChoices)');
for(const [k,[name,desc,a,b]] of Object.entries(bgTypes)){
 scenes[k]=desc;sceneNames[k]=name;const btn=button('',()=>{change(()=>{state.scene=k;delete state.reference},'Board background changed.');if(k==='chalk'&&colour==='#253c42')setColour('#ffffff')});btn.className='scene';btn.dataset.scene=k;btn.setAttribute('aria-pressed','false');
 const preview=el('i',{'aria-hidden':'true'});preview.style.background=k==='grid'?'repeating-linear-gradient(0deg,transparent 0 6px,#b6c4d2 6px 7px),repeating-linear-gradient(90deg,#fff 0 6px,#b6c4d2 6px 7px)':k==='dots'?'radial-gradient(circle,#9da9b7 1px,white 1.5px) 0 0/7px 7px':k==='ruled'?'repeating-linear-gradient(0deg,#fff 0 5px,#b6c4d2 5px 6px)':a;
 btn.append(preview,document.createTextNode(name));sceneList.append(btn)
}
const previousBackground=background;
background=function(){const k=state.scene;if(!bgTypes[k])return previousBackground();ctx.save();ctx.fillStyle=bgTypes[k][2];ctx.fillRect(0,0,W,H);ctx.strokeStyle=bgTypes[k][3];ctx.fillStyle=bgTypes[k][3];ctx.lineWidth=1.2;if(k==='grid'||k==='ruled'){ctx.beginPath();for(let y=24;y<H;y+=24){ctx.moveTo(0,y);ctx.lineTo(W,y)}if(k==='grid')for(let x=24;x<W;x+=24){ctx.moveTo(x,0);ctx.lineTo(x,H)}ctx.stroke()}else if(k==='dots'){for(let y=24;y<H;y+=24)for(let x=24;x<W;x+=24){ctx.beginPath();ctx.arc(x,y,1.6,0,Math.PI*2);ctx.fill()}}ctx.restore()};
// Arrow is a regular undoable ink stroke. Line remains available for connections.
const arrow=button('→ Arrow',()=>setMode('arrow'));arrow.id='arrowTool';arrow.setAttribute('aria-pressed','false');$('lineTool').after(arrow);
const move=button('Move items',()=>setMode('boardMove'));move.id='boardMove';move.setAttribute('aria-pressed','false');arrow.after(move);
const typeText=button('T Type text',()=>{boardPanel.hidden=true;boardToggle.setAttribute('aria-expanded','false');setMode('boardText');canvas.focus({preventScroll:true});});
typeText.setAttribute('aria-controls','inlineTextTools');
typeText.id='boardTypeText';typeText.setAttribute('aria-pressed','false');$('pen').after(typeText);
const originalSetMode=setMode;setMode=function(m){originalSetMode(m);arrow.setAttribute('aria-pressed',String(m==='arrow'));move.setAttribute('aria-pressed',String(m==='boardMove'));canvas.dataset.moving=String(m==='boardMove');canvas.style.cursor=m==='boardMove'?'grab':'';canvas.dataset.typing=String(m==='boardText');typeText.setAttribute('aria-pressed',String(m==='boardText'));if(m!=='boardText')textPoint=null};
const originalStroke=stroke;stroke=function(s,inkContext=ic){if(s.mode!=='arrow')return originalStroke(s,inkContext);if(!s.points?.length)return;const [x,y]=s.points[0],[a,b]=s.points[s.points.length-1],len=Math.hypot(a-x,b-y);if(len<2)return;const angle=Math.atan2(b-y,a-x),head=Math.min(len*.48,Math.max(14,s.size*3.5));inkContext.save();inkContext.strokeStyle=s.color;inkContext.lineWidth=s.size;inkContext.lineCap='round';inkContext.lineJoin='round';inkContext.beginPath();inkContext.moveTo(x,y);inkContext.lineTo(a,b);inkContext.moveTo(a-head*Math.cos(angle-.48),b-head*Math.sin(angle-.48));inkContext.lineTo(a,b);inkContext.lineTo(a-head*Math.cos(angle+.48),b-head*Math.sin(angle+.48));inkContext.stroke();inkContext.restore()};
// Text blocks and local image stickers remain editable in project files.
const textInput=el('textarea',{id:'boardText',rows:'2',placeholder:'Type any words, notes or labels…',maxlength:'2000'});
const size=el('input',{id:'boardTextSize',type:'number',min:'14',max:'100',value:'34',step:'2'});
const textColour=el('input',{id:'boardTextColour',type:'color',value:'#253c42'});
const position=el('select',{id:'boardPosition'});for(const [v,t] of [['middle-center','Centre'],['top-left','Top left'],['top-center','Top centre'],['top-right','Top right'],['middle-left','Middle left'],['middle-right','Middle right'],['bottom-left','Bottom left'],['bottom-center','Bottom centre'],['bottom-right','Bottom right']])position.append(new Option(t,v));
const group=el('div',{class:'boardGrid'});group.append(field('Text size','boardTextSize',size),field('Text colour','boardTextColour',textColour),field('Placement','boardPosition',position));

function notationKeys(input, compact=false){
 const wrap=el('div',{class:'notationKeys'});
 const basic=[['+','Plus'],['−','Minus'],['×','Multiply'],['÷','Divide'],['=','Equals'],['<','Less than'],['>','Greater than']];
 const more=[['≠','Not equal'],['≈','Approximately equal'],['≤','Less than or equal'],['≥','Greater than or equal'],['√','Square root'],['±','Plus or minus'],['→','Right arrow'],['←','Left arrow'],['⇌','Reversible reaction'],['Δ','Delta'],['°','Degree'],['·','Middle dot'],['%','Percent'],['π','Pi']];
 function row(name,symbols,pattern){
  const toolbar=el('div',{class:'notationRow',role:'group','aria-label':name});
  for(const [symbol,label] of symbols){
   const b=button(symbol,()=>{
    const start=input.selectionStart,end=input.selectionEnd;
    if(input.value.length-end+start+symbol.length>input.maxLength)return;
    input.setRangeText(symbol,start,end,'end');
    input.focus({preventScroll:true});
    input.dispatchEvent(new Event('input',{bubbles:true}));
   });
   if(pattern&&window.ThinkFreelyI18n)window.ThinkFreelyI18n.dynamic(b,pattern,{value:label},'aria-label');
   else b.setAttribute('aria-label',label);
   toolbar.append(b);
  }
  return toolbar;
 }
 const digits=s=>[...s].map((n,i)=>[n,String(i)]);
 const moreDetails=el('details');moreDetails.append(el('summary',{},compact?'Notation symbols':'More symbols'));
 if(compact)moreDetails.append(row('Basic symbols',basic));
 else wrap.append(row('Basic symbols',basic));
 const caption=name=>el('p',{class:'muted notationCaption'},name);
 moreDetails.append(row('More symbols',more),
  caption('Fractions'),row('Fractions',[['½','One half'],['¼','One quarter'],['¾','Three quarters'],['⅓','One third'],['⅔','Two thirds'],['⁄','Fraction slash']]),
  caption('Superscripts'),row('Superscripts',digits('⁰¹²³⁴⁵⁶⁷⁸⁹'),'Superscript {value}'),
  caption('Subscripts'),row('Subscripts',digits('₀₁₂₃₄₅₆₇₈₉'),'Subscript {value}'));
 wrap.append(moreDetails);return wrap;
}
const notationStyle=el('style');notationStyle.textContent='.notationKeys{display:grid;gap:6px;min-width:0}.notationRow{display:flex;flex-wrap:wrap;gap:5px;margin:6px 0}.notationRow button{min-width:44px;min-height:44px;padding:4px 8px;font-size:1.04em}.notationKeys .notationCaption{margin:10px 0 0;font-weight:600}.notationKeys details{margin:0;padding:5px 8px}.notationKeys summary{min-height:40px;padding-top:6px}.notationForm{display:grid;gap:8px}.notationForm p{margin:0;font-size:.92em}';document.head.append(notationStyle);

const status=el('p',{class:'status',role:'status'});
const t=(source,vars)=>window.ThinkFreelyI18n?.t(source,vars)??source.replace(/\{(\w+)\}/g,(m,key)=>vars?.[key]??m);
const itemLabel=(item,fallback='Picture')=>{
 const vars=item.labelVariables;
 if(item.labelType==='pdf-page'&&item.type==='image'&&vars&&typeof vars.file==='string'&&Number.isInteger(vars.page))return t('{file} · page {page}',vars);
 if(item.type==='ink-group'){
  const legacyNumber=/^Drawing piece (\d+)$/.exec(item.label||'')?.[1];
  if(legacyNumber)return t('Drawing piece {number}',{number:legacyNumber});
 }
 const defaults={linked:'Linked picture',pasted:'Pasted picture',worksheet:'Writing sheet',youtube:'YouTube video','qr-code':'QR code'};
 const labelType=Object.hasOwn(defaults,item.labelType)?defaults[item.labelType]:null;
 if(labelType)return t(labelType);
 return item.label||t(fallback);
};
position.onchange=()=>{textPoint=null};
function addItem(item){change(()=>{if(!Array.isArray(state.boardItems))state.boardItems=[];state.boardItems.push(item);selected=state.boardItems.length-1;active={kind:'board',i:selected}},'Board item added.');setMode('boardMove');canvas.scrollIntoView({block:'nearest'});canvas.focus({preventScroll:true})}
const addText=button('Add text to board',()=>{let t=textInput.value.trim();if(!t){status.textContent='Type something first.';return}const [x,y]=textPoint||xy(position.value);addItem({type:'text',text:t,x,y,size:clamp(finite(size.value,34),14,100),color:textColour.value});textInput.value='';status.textContent='Text added. Drag it on the board or use the item controls.'});
const bubbleLimit=220;
const addBubble=button('Add a bubble',()=>openBubble());addBubble.id='addSpeechBubble';
const bubbleDialog=el('dialog',{id:'speechBubbleDialog','aria-labelledby':'speechBubbleTitle'});
const bubbleTitle=el('h2',{id:'speechBubbleTitle'},'Comic bubble');
const bubbleText=el('textarea',{id:'speechBubbleText',rows:'4',maxlength:String(bubbleLimit),required:'',autofocus:''});
const bubbleKind=el('select',{id:'speechBubbleKind'});bubbleKind.append(new Option('Speaking','speech'),new Option('Thinking','thought'));
const bubbleForm=el('form',{id:'speechBubbleForm'}),bubbleActions=el('div',{class:'tools'});
const bubbleSave=el('button',{id:'saveSpeechBubble',type:'submit'},'Apply changes');
const closeBubble=()=>bubbleDialog.close();
bubbleActions.append(bubbleSave,button('Cancel',closeBubble));
bubbleForm.append(field('Words in the bubble','speechBubbleText',bubbleText),field('Bubble type','speechBubbleKind',bubbleKind),bubbleActions);
bubbleDialog.append(bubbleTitle,bubbleForm);document.body.append(bubbleDialog);
bubbleDialog.style.cssText='max-width:min(27rem,calc(100% - 24px));width:100%;border:1px solid var(--line);border-radius:14px;background:var(--paper);color:var(--ink);padding:16px';
bubbleText.style.cssText='width:100%;font-size:max(16px,1em)';
let bubbleTarget=null,bubblePlacement=null;
function openBubble(item=null){
 if(bubbleDialog.open)return;
 bubbleTarget=item;
 bubblePlacement=inlineDraft?.point||textPoint||xy(position.value);
 finishInline(true);
 bubbleText.value=item?.text||'';
 bubbleKind.value=item?.bubble||'speech';
 bubbleSave.textContent=t(item?'Save bubble':'Add bubble to board');
 bubbleDialog.showModal();
 bubbleText.focus();
}
bubbleForm.onsubmit=e=>{
 e.preventDefault();
 const words=bubbleText.value.trim().slice(0,bubbleLimit);
 if(!words){bubbleText.focus();return}
 const bubble=bubbleKind.value==='thought'?'thought':'speech';
 const it=bubbleTarget;
 if(it&&!items().includes(it)){closeBubble();return}
 closeBubble();
 if(it){change(()=>{it.text=words;it.bubble=bubble},t('Bubble updated.'));return}
 const [x,y]=bubblePlacement;
 const entry={type:'text',bubble,text:words,x,y,size:clamp(finite(size.value,34),18,44),color:textColour.value};
 const bounds=baseBounds(entry);
 entry.x=clamp(x,bounds.w/2,W-bounds.w/2);
 entry.y=clamp(y,bounds.h/2,H-bounds.h/2);
 addItem(entry);
};
const file=el('input',{type:'file',accept:'image/png,image/jpeg,image/webp',hidden:''});
const addImage=button('Add a picture / photo',()=>file.click());
const imgCache=new Map(),loading=new Set();
function getImage(data){if(typeof data!=='string'||!/^data:image\/(?:png|jpeg|webp);base64,/.test(data))return null;if(imgCache.has(data))return imgCache.get(data);if(!loading.has(data)){loading.add(data);const img=new Image();img.onload=()=>{loading.delete(data);imgCache.set(data,img);draw()};img.onerror=()=>loading.delete(data);img.src=data}return null}
async function addLocalImage(f,at,labelType=null){
 if(!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size>15*1024*1024){status.textContent='Choose PNG, JPEG or WebP under 15 MB.';return false}
 const url=URL.createObjectURL(f);
 try{
  const img=new Image();await new Promise((ok,no)=>{img.onload=ok;img.onerror=no;img.src=url});
  const c=document.createElement('canvas'),s=Math.min(1,960/img.width,720/img.height);c.width=Math.max(1,Math.round(img.width*s));c.height=Math.max(1,Math.round(img.height*s));c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  const data=c.toDataURL('image/png'),loaded=new Image();await new Promise((ok,no)=>{loaded.onload=ok;loaded.onerror=no;loaded.src=data});imgCache.set(data,loaded);
  const [x,y]=at||xy(position.value);addItem({type:'image',data,label:(f.name||'Pasted picture').slice(0,120),labelType:labelType||(!f.name?'pasted':null),x,y,width:Math.min(280,300*c.width/c.height),ratio:c.height/c.width,layer:'photo-base'});
  status.textContent='Picture added locally. Drag it on the board.';canvas.focus({preventScroll:true});return true;
 }catch(e){status.textContent='This picture could not be opened.';return false}finally{URL.revokeObjectURL(url)}
}
file.onchange=async()=>{const f=file.files[0];file.value='';if(f)await addLocalImage(f)};
canvas.addEventListener('dragover',e=>{if([...e.dataTransfer.types].includes('Files')){e.preventDefault();e.dataTransfer.dropEffect='copy'}});
canvas.addEventListener('drop',async e=>{if(!e.dataTransfer.files.length)return;e.preventDefault();const files=[...e.dataTransfer.files];if(files.length>1){status.textContent='Add one picture at a time.';return}await addLocalImage(files[0],point(e))});
document.addEventListener('paste',async e=>{
 if(e.target.closest?.('input,textarea,[contenteditable=true]'))return;
 const f=[...(e.clipboardData?.items||[])].find(i=>i.kind==='file'&&i.type.startsWith('image/'))?.getAsFile();if(!f)return;e.preventDefault();await addLocalImage(f,undefined,f.name?null:'pasted');
});

boardPanel.append(el('h3',{},'Text and pictures'),field('Text to add','boardText',textInput),group,addText,addBubble,addImage,file,status);
// The text tool keeps input beside the point picked on the artwork.
const textTools=el('div',{id:'inlineTextTools',class:'tools inlineTextTools',hidden:''});
const inlineHint=el('span',{id:'inlineTextHint',class:'muted'},'Tap the board and type.');
const typeFromKeyboard=button('Type without tapping',()=>{finishInline(true);openInline(xy(position.value),null)});
typeFromKeyboard.id='typeWithoutTap';
textTools.append(inlineHint,typeFromKeyboard);
$('stage').before(textTools);
const inlineForm=el('form',{id:'inlineTextEditor',class:'inlineTextEditor',hidden:''});
const inlineInput=el('textarea',{id:'inlineBoardText',rows:'2',maxlength:'2000','aria-label':'Text on the board',placeholder:'Type here…',enterkeyhint:'done'});
const inlineSave=el('button',{id:'inlineTextSave',type:'submit','aria-label':'Place text on the board',title:'Place text on the board'},'✓');
const inlineCancel=button('×',()=>{finishInline(false);canvas.focus({preventScroll:true})});
inlineCancel.id='inlineTextCancel';inlineCancel.setAttribute('aria-label','Cancel');inlineCancel.title='Cancel';
inlineForm.append(inlineInput,inlineSave,inlineCancel);
$('stage').append(inlineForm);
const inlineCSS=el('style');inlineCSS.textContent='.inlineTextTools:not([hidden]){display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:6px 12px}.inlineTextTools .muted{flex-basis:100%}.inlineTextEditor:not([hidden]){position:absolute;z-index:7;display:flex;gap:3px;align-items:stretch;padding:4px;border:2px solid var(--accent);border-radius:8px;background:var(--paper)}.inlineTextEditor textarea{font-size:max(16px,1em);width:100%;min-width:0;min-height:44px;max-height:160px;padding:4px;resize:vertical}.inlineTextEditor button{min-width:44px;width:44px;padding:0;min-height:44px;flex-shrink:0}@media print{.inlineTextEditor,.inlineTextTools{display:none!important}}';document.head.append(inlineCSS);
let inlineDraft=null,inlinePress=null,skipInlineClick=false;
// A tap's synthesized click can land on the newly positioned editor button.
$('stage').addEventListener('pointerdown',()=>{skipInlineClick=false},true);
$('stage').addEventListener('click',e=>{
 if(!skipInlineClick||e.detail===0)return;
 skipInlineClick=false;e.preventDefault();e.stopImmediatePropagation();
},true);
function refreshTextTools(){
 const enabled=mode==='boardText'&&!$('textOnly').checked;
 textTools.hidden=!enabled;
 if(enabled&&addBubble.parentElement!==textTools)textTools.insertBefore(addBubble,typeFromKeyboard);
 else if(!enabled&&addBubble.parentElement===textTools)boardPanel.insertBefore(addBubble,addImage);
}
function positionInline(){
 if(!inlineDraft)return;
 const r=canvas.getBoundingClientRect(),stage=$('stage'),sr=stage.getBoundingClientRect();
 const [x,y]=inlineDraft.point,w=Math.min(265,Math.max(145,r.width-10));
 inlineForm.style.width=w+'px';
 const h=inlineForm.offsetHeight;
 const l=clamp(x*r.width/W-w/2,4,Math.max(4,r.width-w-4));
 const top=clamp(y*r.height/H-h/2,4,Math.max(4,r.height-h-4));
 inlineForm.style.left=(r.left-sr.left+stage.scrollLeft+l)+'px';
 inlineForm.style.top=(r.top-sr.top+stage.scrollTop+top)+'px';
}
function openInline(p,item){
 if($('textOnly').checked)return;
 inlineDraft={point:p,item,board:state};textPoint=p;
 inlineInput.value=item?.text||'';inlineForm.hidden=false;positionInline();
 inlineInput.focus({preventScroll:true});
 if(item)inlineInput.setSelectionRange(inlineInput.value.length,inlineInput.value.length);
}
function finishInline(save,keepOpen=false){
 const d=inlineDraft;if(!d)return;
 const words=inlineInput.value.trim();inlineDraft=null;if(!keepOpen)inlineForm.hidden=true;inlineInput.value='';
 if(!save||!words||d.board!==state)return;
 if(d.item){
  if(items().includes(d.item)&&d.item.text!==words)change(()=>{d.item.text=words},'Board item updated.');
  return;
 }
 const [x,y]=d.point;
 const entry={type:'text',x,y,text:words,size:clamp(finite(size.value,34),14,100),color:textColour.value};
 const b=baseBounds(entry);entry.x=b.w>=W?W/2:clamp(x,b.w/2,W-b.w/2);entry.y=b.h>=H?H/2:clamp(y,b.h/2,H-b.h/2);
 change(()=>{if(!Array.isArray(state.boardItems))state.boardItems=[];state.boardItems.push(entry);selected=state.boardItems.length-1;active={kind:'board',i:selected}},'Board item added.');
}
inlineForm.onsubmit=e=>{e.preventDefault();finishInline(true);canvas.focus({preventScroll:true})};
inlineInput.addEventListener('keydown',e=>{
 if(e.isComposing)return;
 if(e.key==='Escape'||(e.key==='Enter'&&!e.shiftKey)){
  e.preventDefault();finishInline(e.key==='Enter');canvas.focus({preventScroll:true});
 }
});
canvas.addEventListener('keydown',e=>{
 if(mode==='boardText'&&(e.key==='Enter'||e.key===' ')){
  e.preventDefault();finishInline(true);openInline(xy(position.value),null);
 }
});
new ResizeObserver(positionInline).observe(canvas);
for(const id of ['backgroundToggle','createToggle','tellToggle','shareToggle','undo','redo','newCanvas','mediaToggle','boardToggle']){
 $(id)?.addEventListener('click',()=>finishInline(true),true);
}

// Keyboard-accessible editing and positioning.
const editor=el('section',{class:'content',hidden:'','aria-label':'Edit board items'}),select=el('select',{id:'boardItemSelect'}),edit=el('textarea',{id:'boardEditText',rows:'2',maxlength:'2000'}),editField=field('Edit text','boardEditText',edit),scale=el('input',{type:'number',id:'boardItemSize',min:'14',max:'900',step:'2'}),xInput=el('input',{type:'number',id:'boardX',min:'0',max:'100',step:'1'}),yInput=el('input',{type:'number',id:'boardY',min:'0',max:'100',step:'1'}),desc=el('input',{id:'boardImageDescription',type:'text',maxlength:'300'}),descField=field('Picture description (optional)','boardImageDescription',desc),editColour=el('input',{type:'color',id:'boardEditColour'}),colourField=field('Text colour','boardEditColour',editColour);
const paper=el('input',{id:'boardPaperLayer',type:'checkbox'}),paperField=el('label',{class:'check'});paperField.append(paper,document.createTextNode(' Draw over this picture (worksheet)'));
const edits=el('div',{class:'boardGrid'});edits.append(field('Size','boardItemSize',scale),field('Horizontal position (%)','boardX',xInput),field('Vertical position (%)','boardY',yInput),colourField);
const editNotation=notationKeys(edit,true);editField.append(editNotation);
function isText(it){return it.type==='text'||it.type==='note'}
function selectedItem(){return items()[selected]}
function syncEditor(){const a=items();editor.hidden=!a.length;if(!a.length){selected=-1;return}selected=clamp(selected,0,a.length-1);syncItemNames();select.value=String(selected);const it=selectedItem();scale.closest('.field').hidden=it.type==='ink-group';editField.hidden=colourField.hidden=!isText(it);descField.hidden=paperField.hidden=it.type!=='image';paper.checked=isUnderlay(it);edit.value=isText(it)?it.text:'';desc.value=it.description||'';scale.min=isText(it)?'14':'30';scale.max=isText(it)?'100':'900';scale.value=isText(it)?it.size:it.width;xInput.value=Math.round(it.x/W*100);yInput.value=Math.round(it.y/H*100);editColour.value=it.color||'#253c42'}
function syncItemNames(){select.replaceChildren(...items().map((it,i)=>new Option((i+1)+'. '+(isText(it)?String(it.text).replace(/\s+/g,' ').slice(0,45):it.description||itemLabel(it)),i)));if(selected>=0)select.value=String(selected)}
select.onchange=()=>{selected=Number(select.value);syncEditor();setMode('boardMove')};
function editItem(fn,msg){if(!selectedItem())return;change(()=>fn(selectedItem()),msg)}
const apply=button('Apply changes',()=>editItem(it=>{it.x=clamp(finite(xInput.value,it.x/W*100),0,100)*W/100;it.y=clamp(finite(yInput.value,it.y/H*100),0,100)*H/100;if(it.type==='ink-group')return;if(isText(it)){it.text=edit.value.trim().slice(0,isBubble(it)?bubbleLimit:2000)||it.text;it.size=clamp(finite(scale.value,it.size),14,100);it.color=editColour.value}else{it.width=clamp(finite(scale.value,it.width),30,900);it.description=desc.value.trim();if(it.type==='image'){if(paper.checked){if(!isUnderlay(it))it.layer='paper'}else delete it.layer}}},'Board item updated.'));
const controls=el('div',{class:'tools'});for(const [label,dx,dy] of [['← Left',-20,0],['↑ Up',0,-20],['↓ Down',0,20],['→ Right',20,0]])controls.append(button(label,()=>editItem(it=>{it.x=clamp(it.x+dx,0,W);it.y=clamp(it.y+dy,0,H)},'Board item moved.')));
controls.append(button('Duplicate',()=>{if(selectedItem()?.type==='ink-group'){window.ThinkFreelyLasso?.duplicate(selectedItem());return}if(selectedItem())addItem({...clone(selectedItem()),x:clamp(selectedItem().x+25,0,W),y:clamp(selectedItem().y+25,0,H)})}),button('Remove item',()=>{if(selectedItem()?.type==='ink-group'){window.ThinkFreelyLasso?.remove(selectedItem());return}if(selectedItem())change(()=>items().splice(selected,1),'Board item removed.')}));
editor.append(el('h3',{},'Move or edit an item'),field('Board item','boardItemSelect',select),editField,descField,paperField,edits,apply,controls,el('p',{class:'muted'},'Use Move items to drag objects, text or pictures. Arrow keys move a selected item when the board has focus. These controls also work without dragging.'));
boardPanel.append(editor);
// Use the original logical coordinates so existing drawings and projects remain compatible.
// Canvas format changes intentionally scale the entire composition; export matches the chosen format.
function textLayout(it){const font=clamp(finite(it.size,34),14,100);ctx.font=font+'px system-ui, sans-serif';const maxWidth=it.type==='note'?240:W*.84,lines=[];for(const paragraph of String(it.text||'').slice(0,2000).split('\n')){let part='';for(const word of paragraph.split(/\s+/)){let next=part?part+' '+word:word;if(part&&ctx.measureText(next).width>maxWidth){lines.push(part);part=word}else part=next}lines.push(part)}const height=font*1.25,width=Math.min(maxWidth,Math.max(font,...lines.map(t=>ctx.measureText(t).width)));return {font,lines,width,height,total:height*lines.length}}
function bubbleLayout(it,target=ctx){
 const max=370,parts=String(it.text||'').slice(0,bubbleLimit).split('\n');
 if(parts.length>8)parts.splice(7,parts.length-7,parts.slice(7).join(' '));
 let font=clamp(finite(it.size,34),18,44),lines=[];
 function wrap(){
  target.font=font+'px system-ui, sans-serif';lines=[];
  for(const paragraph of parts){
   let line='';
   for(const word of paragraph.split(/\s+/).filter(Boolean)){
    const combined=line?line+' '+word:word;
    if(target.measureText(combined).width<=max){line=combined;continue}
    if(line)lines.push(line);line='';
    for(const letter of word){
     if(line&&target.measureText(line+letter).width>max){lines.push(line);line=''}
     line+=letter;
    }
   }
   lines.push(line);
  }
 }
 wrap();
 while(lines.length*font*1.22>H-90&&font>18){font=Math.max(18,font-2);wrap();}
 const height=font*1.22;
 return {lines,height,w:Math.max(108,...lines.map(x=>Math.ceil(target.measureText(x).width)+54)),h:Math.max(66,lines.length*height+30),tail:29};
}
function drawBubble(it,b,target=ctx){
 const l=bubbleLayout(it,target),{x,y,w}=b,h=l.h,thought=it.bubble==='thought',radius=thought?Math.min(34,h/2):Math.min(21,h/2),bottom=y+h;
 target.fillStyle='#fffef9';target.strokeStyle='#253c42';target.lineWidth=3.5;target.lineJoin='round';
 target.beginPath();target.moveTo(x+radius,y);target.lineTo(x+w-radius,y);target.quadraticCurveTo(x+w,y,x+w,y+radius);target.lineTo(x+w,bottom-radius);
 target.quadraticCurveTo(x+w,bottom,x+w-radius,bottom);
 if(!thought){target.lineTo(x+57,bottom);target.lineTo(x+26,bottom+24);target.lineTo(x+31,bottom);}
 target.lineTo(x+radius,bottom);target.quadraticCurveTo(x,bottom,x,bottom-radius);target.lineTo(x,y+radius);target.quadraticCurveTo(x,y,x+radius,y);
 target.closePath();target.fill();target.stroke();
 if(thought)for(const [dx,dy,r] of [[45,9,7],[25,22,4]]){target.beginPath();target.arc(x+dx,bottom+dy,r,0,Math.PI*2);target.fill();target.stroke();}
 target.fillStyle=/^#[0-9a-f]{6}$/i.test(it.color)?it.color:'#253c42';target.textAlign='center';target.textBaseline='middle';
 l.lines.forEach((value,i)=>target.fillText(value,x+w/2,y+(h-l.lines.length*l.height)/2+l.height*(i+.5),w-40));
}
function baseBounds(it){if(it.type==='ink-group'&&window.ThinkFreelyLasso)return window.ThinkFreelyLasso.baseBounds(it);const x=finite(it.x,W/2),y=finite(it.y,H/2);if(isBubble(it)){ctx.save();const l=bubbleLayout(it);ctx.restore();return {x:x-l.w/2,y:y-(l.h+l.tail)/2,w:l.w,h:l.h+l.tail}}if(isText(it)){ctx.save();const l=textLayout(it);ctx.restore();const w=it.type==='note'?280:l.width,h=it.type==='note'?Math.max(150,l.total+40):l.total;return {x:x-w/2,y:y-h/2,w,h}}const w=clamp(finite(it.width,200),30,900),format=formats[state.format]||formats.classic,ratio=it.labelType==='qr-code'?(format[0]/W)/(format[1]/H):finite(it.ratio,1),h=w*clamp(ratio,.05,20);return {x:x-w/2,y:y-h/2,w,h}}
function bounds(it){const b=baseBounds(it),s=itemScale(it),x=finite(it.x,W/2),y=finite(it.y,H/2);return {x:x+(b.x-x)*s,y:y+(b.y-y)*s,w:b.w*s,h:b.h*s}}
function drawBoardItem(it){
 if(!it||!['text','note','image','youtube','web'].includes(it.type))return;
 ctx.save();const s=itemScale(it),cx=finite(it.x,W/2),cy=finite(it.y,H/2);ctx.translate(cx,cy);ctx.scale(s,s);ctx.translate(-cx,-cy);const b=baseBounds(it);
 if(isBubble(it))drawBubble(it,b);
 else if(isText(it)){
  const l=textLayout(it);
  if(it.type==='note'){ctx.fillStyle=/^#[0-9a-f]{6}$/i.test(it.fill)?it.fill:'#fff0af';ctx.fillRect(b.x,b.y,b.w,b.h);ctx.strokeStyle='#8c805b';ctx.lineWidth=1;ctx.strokeRect(b.x,b.y,b.w,b.h)}
  ctx.fillStyle=/^#[0-9a-f]{6}$/i.test(it.color)?it.color:'#253c42';ctx.textAlign='center';ctx.textBaseline='middle';l.lines.forEach((t,i)=>ctx.fillText(t,b.x+b.w/2,b.y+(b.h-l.total)/2+l.height*(i+.5),it.type==='note'?240:W*.84));
 }else if(it.type==='image'){const img=getImage(it.data);if(it.labelType==='qr-code')ctx.imageSmoothingEnabled=false;if(img)ctx.drawImage(img,b.x,b.y,b.w,b.h)}
 else{
  ctx.fillStyle='#f0f1f8';ctx.fillRect(b.x,b.y,b.w,b.h);ctx.strokeStyle='#4146a1';ctx.lineWidth=2;ctx.strokeRect(b.x,b.y,b.w,b.h);
  ctx.fillStyle='#22243a';ctx.textAlign='center';ctx.font='22px system-ui, sans-serif';ctx.fillText(t(it.type==='youtube'?'YouTube video':'Web / embed'),it.x,it.y-24,b.w-24);ctx.font='16px system-ui, sans-serif';ctx.fillText(String(itemLabel(it,'Media link')).slice(0,80),it.x,it.y+12,b.w-24);ctx.fillText(String(it.url||'').slice(0,110),it.x,it.y+42,b.w-24);
 }
 ctx.restore();
}
const boardDescription=el('p',{'aria-live':'polite','data-ui-preserve':''});$('description').after(boardDescription);
function describeItems(){const a=items();boardDescription.textContent=a.length?t('Board items: {items}.',{items:a.map(it=>isText(it)?t(isBubble(it)?'Bubble: {value}':'Text: {value}',{value:it.text}):it.description||itemLabel(it)).join('; ')}):''}
const baseDraw=draw;
draw=function(){
 const [w,h]=formats[state.format]||formats.classic;if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 canvas.style.setProperty('--board-ratio',w+'/'+h);canvas.style.setProperty('--board-aspect',String(w/h));ctx.setTransform(w/W,0,0,h/H,0,0);
 baseDraw();
 // Worksheet pages and photo underlays sit below gallery objects and ink.
 if(items().some(isUnderlay)){background();for(const it of items().filter(isUnderlay))drawBoardItem(it);state.objects.forEach(stamp);ctx.drawImage(ink,0,0)}
 for(const it of items().filter(it=>!isUnderlay(it)))drawBoardItem(it);
 document.dispatchEvent(new Event('thinkfreely:boardrender'));
};
const priorUpdate=update;update=function(){priorUpdate();format.value=Object.hasOwn(formats,state.format)?state.format:'classic';syncEditor();describeItems()};
document.addEventListener('thinkfreely:interface-language',()=>{syncItemNames();describeItems();draw()});
const angleOf=o=>Number.isFinite(o?.rotation)?(o.rotation%360)*Math.PI/180:0;
const normalizedAngle=value=>((Math.round(value)%360)+360)%360;
const unturnedStamp=stamp;
stamp=function(o){
 const a=angleOf(o),mirror=o.flippedX===true;if(!a&&!mirror)return unturnedStamp(o);
 const [x,y]=objectPoint(o);ctx.save();
 try{ctx.translate(x,y);ctx.rotate(a);if(mirror)ctx.scale(-1,1);ctx.translate(-x,-y);return unturnedStamp(o)}
 finally{ctx.restore()}
};
function turnedPoint([x,y],[cx,cy],a){
 const dx=x-cx,dy=y-cy,c=Math.cos(a),s=Math.sin(a);
 return [cx+dx*c-dy*s,cy+dx*s+dy*c]
}
function objectSelectionBounds(o){
 const b=objectBounds(o),a=angleOf(o),mirror=o.flippedX===true;if(!a&&!mirror)return b;
 const center=objectPoint(o),corners=[[b.x,b.y],[b.x+b.w,b.y],[b.x+b.w,b.y+b.h],[b.x,b.y+b.h]].map(([x,y])=>turnedPoint([mirror?2*center[0]-x:x,y],center,a));
 const xs=corners.map(p=>p[0]),ys=corners.map(p=>p[1]),x=Math.min(...xs),y=Math.min(...ys);
 return {x,y,w:Math.max(...xs)-x,h:Math.max(...ys)-y}
}
function objectBounds(o){const [x,y]=objectPoint(o),s=itemScale(o);if(window.ThinkFreelyRealistic?.has(o.kind))return window.ThinkFreelyRealistic.bounds(o.kind,x,y,s);if(window.ThinkFreelyPond?.has(o.kind))return window.ThinkFreelyPond.bounds(o.kind,x,y,s);if(o.kind==='tree')return {x:x-60*s,y:y-90*s,w:120*s,h:155*s};return {x:x-60*s,y:y-80*s,w:120*s,h:150*s}}
function target(ref){return ref?.kind==='object'?state.objects[ref.i]:ref?.kind==='board'?items()[ref.i]:null}
function targetPoint(ref){const it=target(ref);return ref.kind==='object'?objectPoint(it):[it.x,it.y]}
// A selected drawing has a forgiving, visible touch target, even between its strokes.
function inkTargetBox(it){
 const b=bounds(it),r=canvas.getBoundingClientRect();
 const sx=r.width/W||1,sy=r.height/H||1;
 const w=Math.min(r.width||W,Math.max(44,b.w*sx+12)),h=Math.min(r.height||H,Math.max(44,b.h*sy+12));
 return {x:clamp((b.x+b.w/2)*sx-w/2,0,Math.max(0,r.width-w)),y:clamp((b.y+b.h/2)*sy-h/2,0,Math.max(0,r.height-h)),w,h,sx,sy};
}
function untransformObjectPoint(p,o){
 const center=objectPoint(o),[x,y]=turnedPoint(p,center,-angleOf(o));
 return [o.flippedX===true?2*center[0]-x:x,y]
}
function hit(p,placedOnly=false){
 if(!placedOnly&&target(active)?.type==='ink-group'){
  const b=inkTargetBox(target(active)),x=p[0]*b.sx,y=p[1]*b.sy;
  if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h)return active;
 }
 const contains=(b,[x,y]=p)=>x>=b.x-8&&x<=b.x+b.w+8&&y>=b.y-8&&y<=b.y+b.h+8;
 for(let i=items().length-1;i>=0;i--)if(items()[i].type!=='ink-group'&&!isUnderlay(items()[i])&&contains(bounds(items()[i])))return {kind:'board',i};
 for(let i=items().length-1;i>=0;i--)if(items()[i].type==='ink-group'&&contains(bounds(items()[i])))return {kind:'board',i};
 for(let i=state.objects.length-1;i>=0;i--)if(contains(objectBounds(state.objects[i]),untransformObjectPoint(p,state.objects[i])))return {kind:'object',i};
 if(placedOnly)return null;
 for(let i=items().length-1;i>=0;i--)if(isUnderlay(items()[i])&&contains(bounds(items()[i])))return {kind:'board',i};
 return null;
}
function deleteTarget(ref){
 const it=target(ref);if(!it)return false;
 active=null;
 if(ref.kind==='board'&&it.type==='ink-group'&&window.ThinkFreelyLasso){window.ThinkFreelyLasso.remove(it);return true}
 const list=ref.kind==='board'?items():state.objects;
 change(()=>list.splice(ref.i,1),'Item deleted. Undo restores it.');
 return true;
}
function eraseAt(p){
 // Tapping removes a foreground item. Worksheet/background paper is only removed
 // through the explicit selection command, so erasing a dot cannot remove it.
 const ref=hit(p);
 if(ref?.kind==='board'&&target(ref)?.layer==='paper')return false;
 return deleteTarget(ref);
}
function selectTarget(ref){
 active=ref;
 if(ref?.kind==='board'){selected=ref.i;syncEditor()}
 else if(ref?.kind==='object')$('placedObject').value=String(ref.i);
 syncSelection();
}
function beginDrag(ref,e){if(drag||e.button>0||e.isPrimary===false)return;e.preventDefault();selectTarget(ref);const [x,y]=targetPoint(ref);drag={id:e.pointerId,ref,start:point(e),x,y,original:clone(target(ref))};canvas.setPointerCapture(e.pointerId);if(e.pointerType!=='touch')canvas.focus({preventScroll:true});canvas.style.cursor='grabbing'}
function moveTarget(ref,x,y,message){const it=target(ref);if(!it)return;change(()=>{it.x=clamp(x,0,W);it.y=clamp(y,0,H)},message)}
const placementHelp=el('details',{class:'boardPlacementHelp'});placementHelp.append(el('summary',{},'Place without dragging (optional)'),el('label',{for:'position'},'Starting position'),$('position'));
$('addObject').parentElement.after(placementHelp);
$('addObject').onclick=()=>{
 const kind=$('object').value,position=$('position').value;
 const sticker=window.ThinkFreelyDressUp?.placement(kind,target(active),state.objects,position)||{kind,position};
 change(()=>state.objects.push(sticker),'Object added. Drag it on the board.');
 selectTarget({kind:'object',i:state.objects.length-1});setMode('boardMove');
 if(!document.body.classList.contains('create-open')){
  canvas.scrollIntoView({block:'nearest'});canvas.focus({preventScroll:true});
 }
};
$('moveObject').onclick=()=>{const it=state.objects[Number($('placedObject').value)];if(!it)return;change(()=>{it.position=$('position').value;delete it.x;delete it.y},'Object moved.');selectTarget({kind:'object',i:Number($('placedObject').value)});setMode('boardMove')};
$('placedObject').addEventListener('change',()=>{selectTarget({kind:'object',i:Number($('placedObject').value)});setMode('boardMove')});
select.addEventListener('change',()=>selectTarget({kind:'board',i:Number(select.value)}));
canvas.addEventListener('pointerdown',e=>{
 if(mode==='boardText'){
  e.stopImmediatePropagation();e.preventDefault();if(e.button>0||e.isPrimary===false)return;
  inlinePress={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);return;
 }
 if(mode!=='boardMove')return;e.stopImmediatePropagation();e.preventDefault();if(drag||e.button>0)return;
 const p=point(e),ref=hit(p);if(!ref){active=null;syncSelection();notify('Choose an object, text block or picture to move.');return}
 beginDrag(ref,e);
},true);
canvas.addEventListener('pointerup',e=>{
 if(mode!=='boardText')return;
 e.stopImmediatePropagation();
 const start=inlinePress;if(!start||start.id!==e.pointerId)return;inlinePress=null;
 if(Math.hypot(e.clientX-start.x,e.clientY-start.y)>14)return;
 const p=point(e);finishInline(true,true);const found=target(hit(p));
 const it=found?.type==='text'&&!isBubble(found)?found:null;
 openInline(it?[it.x,it.y]:p,it);skipInlineClick=true;
},true);
for(const event of ['pointercancel','lostpointercapture'])canvas.addEventListener(event,e=>{if(inlinePress?.id===e.pointerId)inlinePress=null;},true);
canvas.addEventListener('pointermove',e=>{
 if(mode!=='boardMove'&&!drag)return;e.stopImmediatePropagation();
 if(!drag){canvas.style.cursor=hit(point(e))?'grab':'default';return}
 if(e.pointerId!==drag.id)return;e.preventDefault();const p=point(e),it=target(drag.ref);if(!it)return;if(drag.resize){resizeFromPoint(drag,p,it);draw();return}it.x=clamp(drag.x+p[0]-drag.start[0],0,W);it.y=clamp(drag.y+p[1]-drag.start[1],0,H);draw();
},true);
function endDrag(e){
 if(!drag||e.pointerId!==drag.id)return;e.stopImmediatePropagation();const d=drag;drag=null;const it=target(d.ref);canvas.style.cursor='grab';if(!it)return;
 const x=it.x,y=it.y,scale=itemScale(it);for(const k of Object.keys(it))delete it[k];Object.assign(it,d.original);
 if(e.type==='pointercancel'||e.type==='lostpointercapture'){update();return}
 if(d.resize){if(scale!==itemScale(d.original))change(()=>{it.scale=scale},'Item resized.');else update();return}
 if(Number.isFinite(x)&&Number.isFinite(y)&&(x!==d.x||y!==d.y))moveTarget(d.ref,x,y,'Item moved.');else update();
}
for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,endDrag,true);
canvas.addEventListener('keydown',e=>{
 if(mode!=='boardMove'||!target(active)||drag||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();deleteTarget(active);return}
 if(['+','=','-','_','0'].includes(e.key)){e.preventDefault();resizeTarget(active,e.key==='0'?1:itemScale(target(active))*(e.key==='-'||e.key==='_'?1/1.1:1.1));return}
 const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!delta)return;e.preventDefault();const [x,y]=targetPoint(active),step=e.shiftKey?1:10;moveTarget(active,x+delta[0]*step,y+delta[1]*step,'Item moved.');
});
move.title='Drag objects, text or pictures. Use the corner handle or size controls to resize. Select an item, then use arrow keys on the board for precise movement.';
const moveHelp=el('p',{class:'screenreader',id:'moveHelp'},'Use Move items to drag objects, or use Lasso & Move to pick up a drawing. Use the arrow keys to move a selection without dragging.');$('stage').before(moveHelp);canvas.setAttribute('aria-describedby','moveHelp');
// Selection and resizing controls live above the canvas, never in exports.
function resizeTarget(ref,value){const it=target(ref);if(!it)return;const next=clamp(finite(value,1),.2,5);if(next===itemScale(it))return;change(()=>{it.scale=next},'Item resized.');syncSelection()}
function resizeFromPoint(d,p,it){const dx=d.start[0]-d.x,dy=d.start[1]-d.y,denom=dx*dx+dy*dy;const factor=denom>1?((p[0]-d.x)*dx+(p[1]-d.y)*dy)/denom:1;it.scale=Math.round(clamp(itemScale(d.original)*factor,.2,5)*1000)/1000}
function beginResize(e){const it=target(active);if(!it||drag||e.button>0)return;e.preventDefault();e.stopPropagation();const [x,y]=targetPoint(active);drag={id:e.pointerId,ref:{...active},resize:true,start:point(e),x,y,original:clone(it)};canvas.setPointerCapture(e.pointerId);canvas.focus({preventScroll:true});canvas.style.cursor='nwse-resize'}
const resizeTools=el('div',{id:'resizeTools',class:'tools resizeTools',hidden:'','aria-label':'Selected item size'}),sizeLabel=el('span',{id:'selectedSizeLabel'}),percent=el('input',{id:'itemScale',type:'number',min:'20',max:'500',step:'10',value:'100','aria-label':'Item size (%)'});
percent.onchange=()=>resizeTarget(active,Number(percent.value)/100);percent.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();resizeTarget(active,Number(percent.value)/100)}});
resizeTools.append(sizeLabel,button('Smaller',()=>resizeTarget(active,itemScale(target(active))/1.2)),field('Size (%)','itemScale',percent),button('Apply size',()=>resizeTarget(active,Number(percent.value)/100)),button('Larger',()=>resizeTarget(active,itemScale(target(active))*1.2)),button('Reset size',()=>resizeTarget(active,1)));
$('stage').after(resizeTools);
const selectionLayer=el('div',{id:'selectionLayer',class:'selectionLayer',hidden:''}),selectionFrame=el('div',{class:'selectionFrame','aria-hidden':'true'}),resizeHandle=button('Size',()=>{});resizeHandle.id='resizeHandle';resizeHandle.setAttribute('aria-label','Resize selected item');resizeHandle.title='Drag to resize. Use the size controls or + and − without dragging.';resizeHandle.addEventListener('pointerdown',beginResize);const grip=el('span',{class:'selectionGrip','aria-hidden':'true'});
grip.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18M9 6l3-3 3 3m-6 12 3 3 3-3M6 9l-3 3 3 3m12-6 3 3-3 3"/></svg>';
// Only artwork from the object gallery gets a rotation handle. PDF, text and media keep their controls.
let turning=null;
const rotationHandle=button('↻',e=>{if(e.detail===0)stepRotation(e.shiftKey?-15:15)});
rotationHandle.id='rotateHandle';rotationHandle.hidden=true;
const rotationHint=el('span',{id:'objectRotateHint',class:'screenreader','data-ui-preserve':''});$('stage').before(rotationHint);
rotationHandle.setAttribute('aria-describedby',rotationHint.id);
function rotateObject(o,next){
 if(!o||!state.objects.includes(o))return;
 const value=normalizedAngle(next);
 if(value===normalizedAngle(o.rotation||0))return;
 change(()=>{if(value)o.rotation=value;else delete o.rotation},t('Object angle: {angle}°',{angle:value}));
}
function stepRotation(delta){
 if(mode==='boardMove'&&!turning&&!drag&&active?.kind==='object'){
  const o=target(active);if(o)rotateObject(o,(o.rotation||0)+delta);
 }
}
rotationHandle.addEventListener('keydown',e=>{
 const delta={ArrowLeft:-15,ArrowDown:-15,ArrowRight:15,ArrowUp:15}[e.key];
 if(delta){e.preventDefault();stepRotation(delta)}
});
rotationHandle.addEventListener('pointerdown',e=>{
 if(turning||drag||active?.kind!=='object'||e.button!==0||e.isPrimary===false)return;
 const o=target(active);if(!o)return;
 const center=objectPoint(o),p=point(e);
 turning={id:e.pointerId,o,original:o.rotation,center,startX:e.clientX,startY:e.clientY,start:Math.atan2(p[1]-center[1],p[0]-center[0]),moved:false,reverse:e.shiftKey};
 rotationHandle.setPointerCapture(e.pointerId);
 if(e.pointerType!=='touch')rotationHandle.focus({preventScroll:true});
});
rotationHandle.addEventListener('pointermove',e=>{
 const d=turning;if(!d||d.id!==e.pointerId)return;
 if(!d.moved&&Math.hypot(e.clientX-d.startX,e.clientY-d.startY)<6)return;
 d.moved=true;
 const p=point(e);
 if(Math.hypot(p[0]-d.center[0],p[1]-d.center[1])<10)return;
 const a=Math.atan2(p[1]-d.center[1],p[0]-d.center[0]);
 d.o.rotation=normalizedAngle((d.original||0)+(a-d.start)*180/Math.PI);draw();
});
function endRotation(e){
 const d=turning;if(!d||d.id!==e.pointerId)return;
 turning=null;
 const value=d.moved?d.o.rotation:(d.original||0)+(d.reverse?-15:15);
 if(d.original===undefined)delete d.o.rotation;else d.o.rotation=d.original;
 if(e.type==='pointerup'&&d.o===target(active)&&mode==='boardMove')rotateObject(d.o,value);
 draw();
}
for(const event of ['pointerup','pointercancel','lostpointercapture'])rotationHandle.addEventListener(event,endRotation);
const flipHandle=button('',()=>{
 if(mode!=='boardMove'||turning||drag||active?.kind!=='object')return;
 const o=target(active);if(!o)return;
 change(()=>{if(o.flippedX===true)delete o.flippedX;else o.flippedX=true},t('Object flipped left to right.'));
});
flipHandle.id='flipHandle';flipHandle.hidden=true;
flipHandle.innerHTML='<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3v18" stroke-dasharray="2 2"/><path d="M9 5 3 19h6zM15 5l6 14h-6z"/></svg>';
selectionLayer.append(selectionFrame,grip,resizeHandle,rotationHandle,flipHandle);$('stage').append(selectionLayer);
const resizeCSS=el('style');resizeCSS.textContent='.resizeTools{padding:6px 12px;display:flex;align-items:center;flex-wrap:wrap;gap:8px}.resizeTools #selectedSizeLabel{max-width:22ch;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.resizeTools .field{display:flex;align-items:center;gap:6px;margin:0}.resizeTools input{width:85px;min-height:44px;border:1px solid var(--line);border-radius:8px;padding:6px;background:var(--paper)}.selectionLayer{position:absolute;pointer-events:none;overflow:hidden;z-index:3}.selectionFrame{position:absolute;border:2px dashed var(--accent);box-sizing:border-box;pointer-events:none}.selectionLayer[data-ink="yes"]{z-index:5}.selectionLayer[data-ink="yes"] .selectionFrame{border:3px solid var(--accent);border-radius:8px;box-shadow:0 0 0 2px var(--paper),inset 0 0 0 2px var(--paper)}.selectionGrip{position:absolute;width:24px;height:24px;padding:3px;border-radius:6px;background:var(--accent);color:white;box-shadow:0 0 0 2px var(--paper);pointer-events:none}.selectionGrip svg{display:block;width:100%;height:100%}.selectionLayer button{position:absolute;width:44px;height:44px;min-width:44px;padding:0;border:2px solid var(--accent);border-radius:8px;background:var(--paper);color:var(--ink);font-size:.75rem;cursor:nwse-resize;touch-action:none;pointer-events:auto}.selectionLayer[hidden],.resizeTools[hidden]{display:none!important}@media print{.selectionLayer,.resizeTools{display:none!important}}';document.head.append(resizeCSS);
const rotateCSS=el('style');rotateCSS.textContent='.boardDeleteRow:not([hidden]){display:flex;flex-wrap:wrap;gap:8px}#rotateHandle{cursor:grab;color:white;background:var(--accent);font-size:1.55rem;font-weight:700;line-height:1}#rotateHandle:active{cursor:grabbing}#rotateHandle:focus-visible,#flipHandle:focus-visible{outline-offset:-5px}#flipHandle{cursor:pointer;display:grid;place-items:center;color:var(--accent)}#flipHandle[hidden]{display:none!important}';document.head.append(rotateCSS);
const deleteRow=el('div',{class:'boardDeleteRow',hidden:''});
const deleteSelection=button('Delete selection',()=>{if(deleteTarget(active))canvas.focus({preventScroll:true})});
deleteSelection.id='deleteBoardSelection';
const photoLayerButton=button('',()=>{
 const it=target(active);if(!canLayerPhoto(it))return;
 const behind=it.layer==='photo-base';
 change(()=>{if(behind)delete it.layer;else it.layer='photo-base'},t(behind?'Picture moved in front of objects.':'Picture moved behind objects.'));
});
photoLayerButton.id='photoLayerButton';photoLayerButton.hidden=true;
const editBubble=button('Edit bubble',()=>{const it=target(active);if(isBubble(it))openBubble(it)});editBubble.id='editSpeechBubble';editBubble.hidden=true;
deleteRow.append(deleteSelection,photoLayerButton,editBubble);$('stage').after(deleteRow);
function syncSelection(){
 const it=target(active),editing=mode==='boardMove'&&!$('textOnly').checked;
 editBubble.hidden=!editing||!isBubble(it);
 photoLayerButton.hidden=!editing||!canLayerPhoto(it);
 if(!photoLayerButton.hidden)photoLayerButton.textContent=t(it.layer==='photo-base'?'Picture in front of objects':'Picture behind objects');
 deleteRow.hidden=!editing||!it;resizeTools.hidden=!editing;selectionLayer.hidden=!editing||!it;for(const control of resizeTools.querySelectorAll('button,input'))control.disabled=!it;if(!editing)return;if(!it){sizeLabel.textContent=t('Select an item');percent.value='';return}
 if(document.activeElement!==percent)percent.value=String(Math.round(itemScale(it)*100));sizeLabel.textContent=active.kind==='object'?(window.ThinkFreelyObjectLabel?.(it.kind)||it.kind.replaceAll('-',' ')):(isBubble(it)?t('Comic bubble'):it.type==='text'||it.type==='note'?t('Text / note'):itemLabel(it));
 const r=canvas.getBoundingClientRect(),stage=$('stage'),sr=stage.getBoundingClientRect();if(!r.width||!r.height){selectionLayer.hidden=true;return}
 const b=active.kind==='object'?objectSelectionBounds(it):bounds(it),sx=r.width/W,sy=r.height/H;
 const inkSelected=it.type==='ink-group',frame=inkSelected?inkTargetBox(it):{x:b.x*sx,y:b.y*sy,w:b.w*sx,h:b.h*sy};
 selectionLayer.dataset.ink=inkSelected?'yes':'no';
 resizeHandle.hidden=inkSelected;
 rotationHandle.hidden=flipHandle.hidden=active.kind!=='object';
 if(!flipHandle.hidden){
  const label=t('Flip left to right');
  flipHandle.setAttribute('aria-label',label);flipHandle.title=label;
  flipHandle.setAttribute('aria-pressed',String(it.flippedX===true));
 }
 if(!rotationHandle.hidden){
  rotationHandle.setAttribute('aria-label',t('Rotate selected object'));rotationHandle.title=t('Drag to rotate, or tap to turn 15 degrees.');
  rotationHint.textContent=t('Drag to rotate, or tap to turn 15 degrees. Use left and right arrows to turn without dragging.');
 }
 Object.assign(grip.style,{left:clamp(frame.x+frame.w/2-12,2,Math.max(2,r.width-26))+'px',top:clamp(frame.y+3,2,Math.max(2,r.height-26))+'px'});
 Object.assign(selectionLayer.style,{left:(r.left-sr.left+stage.scrollLeft)+'px',top:(r.top-sr.top+stage.scrollTop)+'px',width:r.width+'px',height:r.height+'px'});
 Object.assign(selectionFrame.style,{left:frame.x+'px',top:frame.y+'px',width:frame.w+'px',height:frame.h+'px'});
 const maxX=Math.max(0,r.width-44),maxY=Math.max(0,r.height-44);
 const sizeX=clamp(frame.x+frame.w-22,0,maxX),sizeY=clamp(frame.y+frame.h-22,0,maxY);
 Object.assign(resizeHandle.style,{left:sizeX+'px',top:sizeY+'px'});
 if(!rotationHandle.hidden&&!turning){
  // Keep the 44px Rotate, Flip and Resize touch targets separate, even at canvas edges.
  const row=92,maxRow=Math.max(0,r.width-row);
  const x=clamp(frame.x+(frame.w-row)/2,0,maxRow);
  const before=clamp(frame.y-48,0,maxY),after=clamp(frame.y+frame.h+4,0,maxY);
  const candidates=[[x,before],[clamp(frame.x-row-4,0,maxRow),before],
   [clamp(frame.x+frame.w+4,0,maxRow),before],[x,after],
   [x,clamp(sizeY-48,0,maxY)],[x,clamp(sizeY+48,0,maxY)]];
  const [left,top]=candidates.find(([a,b])=>a+row<=sizeX||a>=sizeX+44||b+44<=sizeY||b>=sizeY+44)||candidates[0];
  Object.assign(rotationHandle.style,{left:left+'px',top:top+'px'});
  Object.assign(flipHandle.style,{left:(left+48)+'px',top:top+'px'});
 }
}
document.addEventListener('thinkfreely:boardrender',syncSelection);document.addEventListener('thinkfreely:interface-language',syncSelection);new ResizeObserver(syncSelection).observe(canvas);
const moveSetMode=setMode;setMode=function(m){if(m!=='boardText'){inlinePress=null;finishInline(true)}moveSetMode(m);refreshTextTools();$('stage').dataset.erasing=m==='erase'?'yes':'no';syncSelection()};
$('textOnly').addEventListener('change',syncSelection);
$('textOnly').addEventListener('change',()=>{const hide=$('textOnly').checked;boardToggle.hidden=hide;move.hidden=hide;arrow.hidden=hide;typeText.hidden=hide;if(hide){finishInline(true);boardPanel.hidden=true;boardToggle.setAttribute('aria-expanded','false')}refreshTextTools()});
window.ThinkFreelyBoard=Object.freeze({
 add:addItem,notationKeys,items,bounds,label:itemLabel,redraw:()=>draw(),image:addLocalImage,eraseAt,
 drawPreviewBubble:(target,it)=>{
  target.save();
  try{
   const l=bubbleLayout(it,target);
   drawBubble(it,{x:it.x-l.w/2,y:it.y-(l.h+l.tail)/2,w:l.w},target);
  }finally{target.restore();}
 },
 activeItem:()=>active?.kind==='board'?items()[active.i]:null,
 activeGalleryObject:()=>active?.kind==='object'?target(active):null,
 galleryObjectAt:p=>{const ref=hit(p);return ref?.kind==='object'?target(ref):null},
 clearSelection:()=>{active=null;syncSelection()},
 select:(i,focus=true)=>{selectTarget({kind:'board',i});setMode('boardMove');if(focus)canvas.focus({preventScroll:true})},
 dragPlaced:e=>{const ref=hit(point(e),true);if(!ref)return false;setMode('boardMove');beginDrag(ref,e);return true},
 drag:(i,e)=>{setMode('boardMove');beginDrag({kind:'board',i},e)},
 edit:(i,fn)=>{if(items()[i])change(()=>fn(items()[i]),'Board item updated.')},
 readyImage:async data=>{const img=new Image();await new Promise((ok,no)=>{img.onload=ok;img.onerror=no;img.src=data});imgCache.set(data,img)},
 position:()=>xy(position.value),
 stopGesture:()=>{finishInline(true);if(drag)endDrag({pointerId:drag.id,type:'pointercancel',stopImmediatePropagation(){}})}
});
update();
})();