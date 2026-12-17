/* Keep frequent tools on the board, secondary controls behind one disclosure. */
(()=>{
'use strict';
const primary=$('brushTools'), boardPanel=$('boardPanel'), more=$('boardToggle'), insert=$('mediaToggle');
const drawbar=primary.closest('.drawbar'), art=$('art');
const make=(tag,attrs={},text='')=>{
 const el=document.createElement(tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);el.textContent=text;return el;
};
const dynamic=window.ThinkFreelyI18n.dynamic;
const palettePanel=make('section',{id:'boardPalette',class:'compactPalette','aria-label':'Ink colours',hidden:''});
const colourButton=make('button',{id:'colourToggle',type:'button','aria-expanded':'false','aria-controls':palettePanel.id});
const chip=make('span',{class:'boardColourChip','aria-hidden':'true'});
colourButton.append(chip,make('span',{},'Colour'));
const quick=make('div',{class:'compactQuickColours',role:'group','aria-label':'Ink colours'});
for(const value of ['#253c42','#e47762','#477ca7']){
 const swatch=$('swatches').querySelector('[data-colour="'+value+'"]');
 if(swatch)quick.append(swatch);
}
const paletteMore=drawbar.querySelector('.paletteMore');
const colourLabel=document.querySelector('label[for=customColor]');
const custom=make('div',{class:'tools paletteCustom'});
custom.append(colourLabel,$('customColor'));
palettePanel.append($('swatches'),paletteMore,custom);
drawbar.after(palettePanel);

const secondary=make('div',{class:'tools compactSecondary'});
const range=make('div',{class:'tools compactBrushSize'});
range.append(document.querySelector('label[for=brushSize]'),$('brushSize'));
secondary.append($('lineTool'),$('arrowTool'),$('rectTool'),$('circleTool'),$('boardMove'),range,$('redo'),$('newCanvas'));
boardPanel.prepend(secondary);
more.textContent='More tools';
boardPanel.setAttribute('aria-label','More tools');
primary.append($('pen'),$('erase'),$('boardTypeText'),$('lassoTool'),$('undo'),insert,more,quick,colourButton);
const bottom=art.querySelector('.artbottom');
bottom.prepend($('sceneLabel'));
const help=art.querySelector('.boardHelp');
if(help)drawbar.before(help);
art.querySelector('.artbar')?.remove();
art.classList.add('compact-board');

function palette(open,focus=false){
 palettePanel.hidden=!open;colourButton.setAttribute('aria-expanded',String(open));
 if(!open)paletteMore.open=false;
 if(focus){
  if(open)(palettePanel.querySelector('.swatch[aria-pressed=true]:not(.extraPalette .swatch)')||palettePanel.querySelector('.swatch'))?.focus({preventScroll:true});
  else colourButton.focus({preventScroll:true});
 }
}
function refreshColour(){
 chip.style.backgroundColor=$('customColor').value;
 const swatch=[...art.querySelectorAll('.swatch')].find(el=>el.dataset.colour===$('customColor').value);
 const name=swatch?.getAttribute('aria-label')||window.ThinkFreelyI18n.t('Custom colour');
 dynamic(colourButton,'Current colour: {colour}',{colour:name},'aria-description');
}
colourButton.onclick=()=>palette(palettePanel.hidden,true);
palettePanel.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();palette(false,true)}});
palettePanel.addEventListener('click',e=>{if(e.target.closest('.swatch'))palette(false,true)});
quick.addEventListener('click',()=>palette(false));
const originalColour=setColour;
setColour=function(c){originalColour(c);refreshColour()};
document.addEventListener('thinkfreely:interface-language',refreshColour);
refreshColour();
for(const el of [insert,more,$('pen'),$('erase'),$('boardTypeText'),$('lassoTool')])el.addEventListener('click',()=>palette(false));
$('textOnly').addEventListener('change',()=>palette(false));
document.addEventListener('thinkfreely:boardrender',()=>{
 if(document.body.classList.contains('story-open')&&!palettePanel.hidden)palette(false);
});
const originalPanel=panel;
panel=function(id){if(id==='storyPanel')palette(false);return originalPanel(id)};
for(const id of ['lineTool','arrowTool','rectTool','circleTool','boardMove']){
 $(id).addEventListener('click',()=>{
  boardPanel.hidden=true;more.setAttribute('aria-expanded','false');
  canvas.focus({preventScroll:true});canvas.scrollIntoView({block:'nearest'});
 });
}
const originalMore=more.onclick;
more.onclick=()=>{originalMore();if(!boardPanel.hidden)secondary.querySelector('button')?.focus({preventScroll:true})};
boardPanel.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!boardPanel.hidden){e.preventDefault();boardPanel.hidden=true;more.setAttribute('aria-expanded','false');more.focus({preventScroll:true})}
});
})();
