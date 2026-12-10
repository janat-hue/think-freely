/* Plain colours and alpha behind the existing artwork. The checkerboard is CSS only. */
(()=>{
'use strict';
const t=window.ThinkFreelyI18n.t;
const scene='solid-colour',white='#ffffff';
const presets=[
 ['White background',white],['Cream background','#fff3d4'],['Light blue background','#dceffc'],
 ['Light green background','#e0f0d7'],['Lavender background','#eadff6']
];
const colourOf=s=>typeof s.backgroundColour==='string'&&/^#[a-f0-9]{6}$/i.test(s.backgroundColour)?s.backgroundColour.toLowerCase():white;
const opacityOf=s=>Number.isFinite(s.backgroundOpacity)?Math.max(0,Math.min(100,Math.round(s.backgroundOpacity))):100;
const create=(name,attrs={})=>{const el=document.createElement(name);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);return el};
const translation=(el,key,attribute=null)=>window.ThinkFreelyI18n.dynamic(el,key,{},attribute);
scenes[scene]='Solid colour background';
sceneNames[scene]='Solid colour background';

const root=create('details',{id:'solidBackground'});
const summary=create('summary');translation(summary,'Background colour and transparency');
const chips=create('div',{class:'solid-background-presets',role:'group'});
translation(chips,'Solid background colours','aria-label');
const choose=(colour,opacity)=>{
 if(state.scene===scene&&!state.reference&&colourOf(state)===colour&&opacityOf(state)===opacity)return;
 change(()=>{state.scene=scene;state.backgroundColour=colour;state.backgroundOpacity=opacity;delete state.reference});
};
const chip=(label,colour)=>{
 const button=create('button',{type:'button','aria-pressed':'false'});
 const swatch=create('i',{'aria-hidden':'true'}),text=create('span');translation(text,label);
 if(colour)swatch.style.backgroundColor=colour;else swatch.className='solid-background-checker';
 button.append(swatch,text);
 button.addEventListener('click',()=>choose(colour||colourOf(state),colour?(state.scene===scene&&opacityOf(state)>0?opacityOf(state):100):0));
 chips.append(button);return [button,colour];
};
const buttons=[...presets.map(args=>chip(...args)),chip('Transparent background',null)];
const field=(label,control)=>{
 const wrap=create('div',{class:'field'}),caption=create('label',{for:control.id});translation(caption,label);wrap.append(caption,control);return wrap;
};
const custom=create('input',{id:'solidBackgroundColour',type:'color',value:white});
custom.addEventListener('change',()=>choose(/^#[a-f0-9]{6}$/i.test(custom.value)?custom.value.toLowerCase():white,state.scene===scene&&opacityOf(state)>0?opacityOf(state):100));
const slider=create('input',{id:'solidBackgroundOpacity',type:'range',min:'0',max:'100',step:'1',value:'100'});
const indicator=create('output',{for:slider.id,'aria-hidden':'true'});
const opacity=field('Background opacity',slider);opacity.append(indicator);
function showValue(){const value=slider.value+'%';if(indicator.textContent!==value)indicator.textContent=value;if(slider.getAttribute('aria-valuetext')!==value)slider.setAttribute('aria-valuetext',value)}
slider.addEventListener('input',showValue);
slider.addEventListener('change',()=>choose(colourOf(state),Number(slider.value)));
const hint=create('p',{class:'muted'});translation(hint,'The checkerboard shows transparency and does not appear in the saved PNG.');
root.append(summary,chips,field('Custom background colour',custom),opacity,hint);
document.querySelector('#backgroundPanel > .scenes[aria-label]').before(root);
const styles=create('style');
styles.textContent=`
#solidBackground{margin:0 0 .45rem}
.solid-background-presets{display:flex;flex-wrap:wrap;gap:.45rem;margin:.5rem 0}
.solid-background-presets button{display:inline-flex;align-items:center;text-align:left;gap:.4rem;min-height:44px}
.solid-background-presets i{width:1.15em;height:1.15em;flex:none;border:1px solid #6f6f6f;border-radius:.2em}
.solid-background-checker,html[data-partial-background] #stage #canvas,html[data-partial-background] #createBoardPreview canvas{background:#fff repeating-conic-gradient(#dedede 0% 25%,#fff 0% 50%) 0 0/14px 14px}
#solidBackgroundOpacity{width:min(100%,14rem)}
#solidBackgroundColour{min-height:44px;min-width:52px}
#solidBackground output{font-variant-numeric:tabular-nums}
`;
document.head.append(styles);
const originalBackground=background;
background=function(){
 if(state.scene!==scene)return originalBackground();
 ctx.clearRect(0,0,W,H);
 const opacity=opacityOf(state);
 if(!opacity)return;
 ctx.save();ctx.globalAlpha=opacity/100;ctx.fillStyle=colourOf(state);ctx.fillRect(0,0,W,H);ctx.restore();
};
const previousDescription=artworkDescription;
artworkDescription=function(saved=state){
 const fallback=previousDescription(saved);
 if(saved.scene!==scene||saved.reference)return fallback;
 const was=t('Solid colour background');
 const alpha=opacityOf(saved),colour=colourOf(saved);
 const name=presets.find(([,hex])=>hex===colour)?.[0];
 const display=alpha?t('Background: {colour}, {percent}% opacity.',{colour:name?t(name):colour,percent:alpha}):t('Transparent background');
 return fallback.startsWith(was)?display+fallback.slice(was.length):display+' '+fallback;
};
const previousText=renderArtworkText;
renderArtworkText=function(){
 previousText();
 if(state.scene===scene&&opacityOf(state)===0&&$('sceneLabel').textContent!==t('Transparent background'))$('sceneLabel').textContent=t('Transparent background');
};
function synchronize(){
 const on=state.scene===scene&&!state.reference;
 const colour=on?colourOf(state):white,alpha=on?opacityOf(state):100;
 document.documentElement.toggleAttribute('data-partial-background',on&&alpha<100);
 for(const [button,hex] of buttons){const pressed=String(on&&(hex?alpha>0&&hex===colour:alpha===0));if(button.getAttribute('aria-pressed')!==pressed)button.setAttribute('aria-pressed',pressed);}
 if(custom.value!==colour)custom.value=colour;
 if(slider.value!==String(alpha))slider.value=alpha;
 showValue();
}
document.addEventListener('thinkfreely:boardrender',synchronize);
document.addEventListener('thinkfreely:interface-language',()=>renderArtworkText());
synchronize();
})();
