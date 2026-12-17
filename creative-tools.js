/* Think Freely: optional creative, linguistic and reciprocal pathways. */
(()=>{
'use strict';
const E=(tag,attrs={},text='')=>{let n=document.createElement(tag);for(let [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(text)n.textContent=text;return n};
const B=(text,fn)=>{let b=E('button',{type:'button'},text);b.onclick=fn;return b};
const css=E('style');css.textContent='.extraPalette,.exchangeActions{display:flex;flex-wrap:wrap;gap:6px}.paletteMore{border:0;padding:0}.paletteMore summary{font-size:.85em}.librarySearch{width:100%;min-height:44px;padding:8px;border:1px solid var(--line);border-radius:10px;background:var(--paper)}.wordGroup{display:grid;gap:7px}.wordGroup h3{margin:0;font-size:1em}.supportExample{border-left:3px solid var(--accent);padding-left:10px}.words button{text-align:left}#createPanel,#createPanel .field{grid-template-columns:minmax(0,1fr);min-width:0}#createPanel select,#createPanel textarea{min-width:0;max-width:100%}.scene{flex:1 1 88px;overflow-wrap:anywhere}.drawbar label[for=customColor]{font-size:.85em}.exchange{display:grid;gap:10px;border-top:1px solid var(--line);padding-top:12px}.exchange h3{margin:0;font-size:1.05em}.exchange textarea{min-height:80px}.exchange p{font-size:.9em}.contrast .scene i{border:2px solid #222}.objectGallery{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:6px;max-height:340px;overflow:auto;padding:5px}.objectTile{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:80px;padding:7px 4px;font-size:.85em;line-height:1.3;overflow-wrap:anywhere}.objectGlyph{font-size:1.8rem;line-height:1.2}.objectTile[aria-pressed=true]{outline:2px solid var(--accent);outline-offset:1px}.objectGalleryDetails summary{margin-block:8px}.picturePrompts{padding:12px;border:1px solid var(--line);border-radius:12px}.picturePrompts .content{padding:10px 0 0}.picturePrompts ul{padding-left:1.3em}.picturePrompts li{margin-block:10px}.picturePrompts select{max-width:100%}';document.head.append(css);
// Expanded colour choices; keep full native colour picker.
const cp=document.querySelector('label[for=customColor]');cp.classList.remove('screenreader');cp.textContent='Custom colour';
const more=E('details',{class:'paletteMore'}),sw=E('div',{class:'extraPalette','aria-label':'Additional colours'});more.append(E('summary',{},'More colours'),sw);$('swatches').after(more);
const extras=[['Black','#101820'],['White','#ffffff'],['Grey','#81878b'],['Crimson','#b52b48'],['Rose','#ed8fa9'],['Orange','#f18b39'],['Lemon','#f5d94e'],['Olive','#75843a'],['Mint','#9ad9bd'],['Emerald','#00886d'],['Turquoise','#2eb9b8'],['Sky blue','#86c9ee'],['Royal blue','#284eaa'],['Navy','#182b54'],['Violet','#7647b6'],['Plum','#6d385f'],['Sand','#d7bd99'],['Terracotta','#b65e44'],['Chocolate','#603d32'],['Pale peach','#f9d1ba'],['Ice blue','#dcecf4'],['Charcoal','#40454e'],['Copper','#a75a34'],['Lavender','#c6b7e5']];
extras.forEach(([name,c])=>{let b=B('',()=>setColour(c));b.className='swatch';b.dataset.colour=c;b.setAttribute('aria-label',name);b.setAttribute('aria-pressed',String(c===colour));b.title=name;let v=E('span');v.style.background=c;b.append(v);sw.append(b)});
$('textOnly').addEventListener('change',()=>more.hidden=$('textOnly').checked);
const pond=window.ThinkFreelyPond;
const photo=window.ThinkFreelyRealistic;
// Built-in backgrounds.
const bg={...photo.scenes,meadow:['Meadow','An open meadow with rolling hills and a path.','#b4d9e9','#d0dfa1'],mountain:['Mountains','A wide valley below snow-covered peaks.','#a8c6df','#6c8298'],winter:['Winter','Snowy hills and bare trees.','#bccfe0','#f0f5f8'],city:['City','A city street with buildings and pavement.','#b3c5df','#7a859c'],room:['Room','An interior with a window and wooden floor.','#f1e8d8','#b78e6c'],garden:['Garden','A garden with flower beds and a winding path.','#d7e9c2','#6f9970'],ocean:['Underwater','An underwater landscape with seaweed and light.','#83d5da','#1f627f'],space:['Space','A deep violet star field and distant planet.','#202b50','#78568c'],paper:['Notebook','Pale paper with horizontal lines.','#fffaf0','#e0d9ce']};
Object.assign(bg,{
 pond:['By the pond','A pond with reeds, trees and an open grassy bank.','#a3c4c0','#8ea668'],
 home:['House exterior','A house with a front door, windows and an open front garden.','#d3e6ed','#9fb990'],
 living:['Living room','A living room with a sofa, a window and space to arrange your own objects.','#eee5d9','#bd9b7c'],
 kitchen:['Kitchen','A kitchen with a counter, a sink and empty space for your own scene.','#e4e9de','#b7a38b'],
 schoolyard:['School exterior','A school building beside an open playground.','#d4e4ed','#b5bda5'],
 classroom:['Classroom','A classroom with a board, windows and desks at the sides.','#e9e5dc','#b9a389'],
 hallway:['School corridor','A school corridor with classroom doors and noticeboards.','#e7e9e4','#a5b0b6'],
 beach:['Beach','An open sandy beach with the sea, a headland and a clear horizon.','#b6dce9','#e4cfa3'],
 park:['Park','A park with trees, a path and a bench beside an open lawn.','#d0e4e6','#8eae7f'],
 courtyard:['Garden courtyard','A sheltered garden with a fence, raised beds and room to create.','#d9e9d2','#a2bd8b']
});
const sb=document.querySelector('.scenes:not(#schoolMapChoices)');
const maps=$('schoolMapChoices');
for(const [k,[name,desc,a,b]] of Object.entries(bg)){scenes[k]=desc;sceneNames[k]=name;const btn=B('',()=>change(()=>{state.scene=k;delete state.reference},'Background changed.'));btn.className='scene';btn.dataset.scene=k;btn.setAttribute('aria-pressed','false');let i=E('i',{'aria-hidden':'true'});if(!photo.thumbnail(k,i))i.style.background=k==='pond'?"center/cover no-repeat url('assets/pond/bg.webp')":'linear-gradient(155deg,'+a+' 0 46%,'+b+' 47% 100%)';btn.append(i,document.createTextNode(name));(k.startsWith('map-')?maps:sb).append(btn)}
sb.querySelectorAll('[data-scene]').forEach(b=>b.onclick=()=>{
 change(()=>{state.scene=b.dataset.scene;delete state.reference},'Background changed.');
 if(b.dataset.scene==='photo-doctor-office'){cat.value='At the doctor’s';search.value='';populate();}
 if(b.dataset.scene==='photo-school-gym'){cat.value='Sports & movement';search.value='';populate();}
 if(b.dataset.scene==='photo-deep-space'){cat.value='Space & astronomy';search.value='';populate();}
});
const originalBackground=background,images=new Map(),pending=new Set();
function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
function hill(c,y,a,b){curve(c,p=>{p.moveTo(0,y);p.bezierCurveTo(250,y-a,620,y+b,960,y-35);p.lineTo(960,H);p.lineTo(0,H)})}
function path(c){curve(c,p=>{p.moveTo(360,H);p.quadraticCurveTo(610,540,470,410);p.quadraticCurveTo(700,560,710,H)})}
function line(c,w,pts){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(...pts[0]);pts.slice(1).forEach(p=>ctx.lineTo(...p));ctx.stroke()}
function reference(data){if(images.has(data))return images.get(data);if(!pending.has(data)&&typeof data==='string'&&/^data:image\/(?:png|jpeg|webp);base64,/.test(data)){pending.add(data);let img=new Image();img.onload=()=>{pending.delete(data);images.set(data,img);if(state.reference===data)draw()};img.onerror=()=>pending.delete(data);img.src=data}return null}
background=function(){const k=state.scene;if(!bg[k])originalBackground();else{ctx.save();ctx.clearRect(0,0,W,H);const [,,a,b]=bg[k];ctx.fillStyle=gradient(a,'#fbefd8');ctx.fillRect(0,0,W,H);
if(!photo.background(ctx,k,W,H))switch(k){
case'pond':pond.background(ctx,W,H);break;
case'meadow':case'garden':circle(730,145,67,'#fff4c6');hill('#a7be89',410,170,60);hill('#719d69',510,170,35);hill('#b0c58b',620,105,30);path('#e5d6ae');if(k==='garden'){for(let i=0;i<42;i++){let x=(i*173+31)%W,y=520+(i*61)%180;if(x>360&&x<710)continue;line('#456c54',3,[[x,y],[x,y-22]]);circle(x,y-24,7,['#e7a4aa','#eac55d','#ad90cc'][i%3]);circle(x,y-24,3,'#fff5ce')}}break;
case'mountain':case'winter':circle(770,120,54,'#fff6df');poly('#9aafbe',[[0,460],[210,160],[350,340],[530,75],[790,400],[960,190],[960,720],[0,720]]);poly('#eff4f5',[[110,303],[210,160],[280,260],[235,242],[207,273],[185,230]]);poly('#f7f7f5',[[420,228],[530,75],[646,250],[570,197],[535,220],[505,180]]);hill(k==='winter'?'#dce8ee':'#76917c',490,90,35);hill(k==='winter'?'#f4f7fa':'#a3b18a',610,120,25);if(k==='winter'){for(let i=0;i<13;i++){let x=i*82,y=550+(i*17)%90;line('#6d7980',5,[[x,y],[x,y-85],[x-24,y-110]]);line('#6d7980',3,[[x,y-55],[x+28,y-88]])}}else path('#d2c1a0');break;
case'city':rect(0,480,W,240,'#b3b0ac');rect(0,590,W,130,'#6f7381');for(let i=0;i<9;i++){let x=i*115-18,h=160+(i*71)%230;rect(x,480-h,105,h,['#9a8b99','#839cae','#b5a08c'][i%3]);for(let y=490-h;y<450;y+=42)for(let z=x+14;z<x+90;z+=34)rect(z,y+8,19,23,'#f3e7cc')}for(let i=0;i<8;i++)rect(i*130,650,70,5,'#ece8d9');break;
case'room':rect(0,0,W,510,'#eee2cd');rect(0,510,W,210,'#bb9475');for(let i=0;i<11;i++)line('#a67e62',2,[[i*95,510],[i*125-140,720]]);rect(95,70,280,245,'#927864');rect(108,83,254,219,'#b5dce7');rect(230,83,9,219,'#927864');rect(108,188,254,9,'#927864');rect(0,485,W,14,'#c9b5a0');break;
case'ocean':ctx.fillStyle=gradient('#a6e2df','#164764');ctx.fillRect(0,0,W,H);hill('#b4b1a1',665,75,30);for(let i=0;i<14;i++){let x=i*75;line('#398579',9,[[x,720],[x-12,650],[x+14,600],[x-5,565]])}for(let i=0;i<18;i++)circle((i*149)%W,(i*83)%H,3+i%5,'#d7f0eb77');break;
case'space':ctx.fillStyle=gradient('#141d3a','#543e72');ctx.fillRect(0,0,W,H);for(let i=0;i<110;i++)circle((i*137+59)%W,(i*71+17)%H,i%13===0?2.8:1.2,'#f8efde');circle(700,205,96,'#ce9e90');ctx.strokeStyle='#e7c7b5';ctx.lineWidth=7;ctx.beginPath();ctx.ellipse(700,205,155,37,-.35,0,Math.PI*2);ctx.stroke();break;
case'home':rect(0,430,W,290,'#a8bd91');rect(200,240,560,290,'#e4d2b7');poly('#987a75',[[160,250],[480,80],[800,250]]);rect(425,365,110,165,'#6e8585');for(const x of [255,590]){rect(x,300,110,100,'#8f9995');rect(x+8,308,94,84,'#bfdde3');line('#f3eee0',5,[[x+55,308],[x+55,392]])}poly('#d7c8aa',[[430,530],[530,530],[640,720],[320,720]]);break;
case'living':rect(0,0,W,490,'#e9e1d5');rect(0,490,W,230,'#c3a187');rect(640,75,220,210,'#9b9589');rect(650,85,200,190,'#c5dfe6');line('#f4eee4',8,[[750,85],[750,275]]);rect(90,325,290,155,'#8caaa3');rect(70,380,330,115,'#79958f');rect(100,495,22,25,'#665a51');rect(347,495,22,25,'#665a51');poly('#d5bfac',[[320,540],[700,540],[840,665],[200,665]]);break;
case'kitchen':rect(0,0,W,480,'#eef0e9');rect(0,480,W,240,'#c9b79f');rect(80,300,800,210,'#a5b5aa');rect(65,290,830,22,'#e4d8c7');for(let x=85;x<850;x+=160){line('#7c9287',2,[[x,320],[x,500]]);rect(x+15,340,30,5,'#63786e')}rect(120,100,250,135,'#b9c9bd');rect(510,312,190,12,'#7a8e91');line('#7a8e91',8,[[600,300],[600,260],[625,250],[650,260]]);break;
case'schoolyard':rect(0,430,W,290,'#bcc4b1');rect(130,160,700,330,'#c7b7a5');rect(110,145,740,25,'#7a8b95');for(const y of [205,315])for(let x=175;x<800;x+=140){rect(x,y,85,65,'#85999f');rect(x+6,y+6,73,53,'#cee1e4')}rect(425,380,110,110,'#7f9196');rect(0,545,W,175,'#c7c6bc');line('#ece8dc',4,[[100,600],[860,600],[860,680],[100,680],[100,600]]);break;
case'classroom':rect(0,0,W,480,'#e8e3d7');rect(0,480,W,240,'#c2ad91');rect(280,100,430,230,'#948c7b');rect(292,112,406,206,'#42635e');rect(45,90,150,220,'#a3b6bd');rect(53,98,134,204,'#d2e5e9');line('#f4efe2',6,[[120,98],[120,302]]);for(const [x,y] of [[65,500],[725,500],[30,610],[760,610]]){rect(x,y,160,20,'#a68a6a');line('#6c7778',8,[[x+15,y+20],[x+15,y+75]]);line('#6c7778',8,[[x+145,y+20],[x+145,y+75]])}break;
case'hallway':rect(0,0,W,H,'#e7e9e4');poly('#b7b9af',[[0,720],[340,390],[620,390],[960,720]]);poly('#d3d9d5',[[0,0],[340,120],[340,390],[0,720]]);poly('#dce0db',[[960,0],[620,120],[620,390],[960,720]]);rect(415,200,130,190,'#a1b7b5');rect(430,215,100,95,'#d3e2df');poly('#8c9c9e',[[80,150],[220,180],[220,450],[80,565]]);poly('#a5ae9c',[[750,205],[890,165],[890,350],[750,385]]);break;
case'beach':rect(0,320,W,220,'#78b7c8');rect(0,480,W,240,'#e9d6ae');curve('#f8eed5',p=>{p.moveTo(0,475);p.bezierCurveTo(280,540,580,440,960,510);p.lineTo(960,530);p.bezierCurveTo(580,460,280,560,0,495)});poly('#829d91',[[0,300],[150,235],[300,320],[0,350]]);circle(770,115,55,'#fff3cd');break;
case'park':rect(0,390,W,330,'#a8c294');hill('#88a77f',480,65,20);path('#dfd0ac');for(const [x,y] of [[115,370],[815,380]]){rect(x-10,y,20,145,'#8c7c65');circle(x,y-35,85,'#72957c');circle(x-50,y,58,'#84a484')}rect(80,540,205,18,'#9d8269');rect(85,490,195,35,'#ab9278');line('#69776d',7,[[100,525],[100,595]]);line('#69776d',7,[[265,525],[265,595]]);break;
case'courtyard':rect(0,420,W,300,'#aac18f');rect(0,330,W,110,'#c7b497');for(let x=20;x<W;x+=45)line('#ae9c82',3,[[x,335],[x,440]]);rect(50,470,200,75,'#aa8a6c');rect(710,470,200,75,'#aa8a6c');for(let x=75;x<900;x+=55){if(x>260&&x<700)continue;line('#628361',5,[[x,480],[x,435]]);circle(x,430,13,'#a1b98a')}poly('#e1d2b4',[[390,440],[570,440],[700,720],[260,720]]);break;
case'paper':rect(0,0,W,H,'#fffaf0');for(let y=45;y<H;y+=35)line('#c9d4db',1,[[0,y],[W,y]]);line('#e8b3b3',2,[[85,0],[85,H]]);break
}ctx.restore()}
if(state.reference){let img=reference(state.reference);if(img){let scale=Math.min(W/img.width,H/img.height),w=img.width*scale,h=img.height*scale;ctx.drawImage(img,(W-w)/2,(H-h)/2,w,h)}}};
// Object library with platform pictograms and original existing shapes.
const groups={
 People:[['person','Person','', 'figure human woman man individual'],['child','Child','🧒','kid girl boy youngster'],['adult','Adult','🧑','grown-up'],['older-person','Older person','🧓','elderly senior'],['wheelchair-user','Wheelchair user','🧑‍🦽','wheelchair'],['friends','Friends','🧑‍🤝‍🧑','companions friendship'],['family','Family','👪','relatives'],['traveller','Traveller','🚶','wanderer pedestrian explorer']],
 'Pond & camping':pond.catalogue,
 Animals:[['bird','Bird','','flying creature'],['dog','Dog','🐕','puppy canine'],['cat','Cat','🐈','kitten feline'],['fox','Fox','🦊','vixen'],['duck','Duck','🦆','waterfowl'],['owl','Owl','🦉','nocturnal bird'],['horse','Horse','🐎','stallion pony'],['rabbit','Rabbit','🐇','hare bunny'],['butterfly','Butterfly','🦋','insect'],['fish','Fish','🐟','aquatic'],['whale','Whale','🐋','marine mammal'],['turtle','Turtle','🐢','tortoise']],
 'Nature & sky':[['moon','Moon','','lunar crescent'],['tree','Tree','','oak willow towering trunk foliage'],['star','Star','','starlight'],['sun','Sun','☀️','sunshine sunlight'],['cloud','Cloud','☁️','overcast mist'],['rain','Rain cloud','🌧️','rainfall shower downpour'],['snow','Snowflake','❄️','snow frost'],['flower','Flower','🌷','blossom bloom'],['mushroom','Mushroom','🍄','fungus'],['leaf','Leaf','🍃','leaves foliage'],['mountain','Mountain','⛰️','peak summit'],['wave','Wave','🌊','surf tide'],['fire','Fire','🔥','flame blaze'],['rainbow','Rainbow','🌈','spectrum']],
 'Places & transport':[['door','Door','','entrance doorway'],['boat','Boat','','sailboat vessel'],['house','House','🏠','home dwelling cottage'],['school','School','🏫','classroom'],['castle','Castle','🏰','fortress palace'],['bridge','Bridge','🌉','crossing'],['tent','Tent','⛺','shelter camping'],['car','Car','🚗','automobile vehicle'],['bicycle','Bicycle','🚲','bike cycle'],['train','Train','🚆','railway'],['plane','Aeroplane','✈️','aircraft airplane'],['rocket','Rocket','🚀','spacecraft']],
 'Everyday things':[['book','Book','📖','novel volume'],['letter','Letter','✉️','envelope correspondence'],['key','Key','🔑','unlock'],['umbrella','Umbrella','☂️','parasol'],['bag','Bag','🎒','backpack rucksack'],['cup','Cup','☕','mug'],['chair','Chair','🪑','seat'],['clock','Clock','🕰️','timepiece'],['camera','Camera','📷','photograph'],['guitar','Guitar','🎸','instrument'],['ball','Ball','⚽','football'],['gift','Gift','🎁','present'],['lantern','Lantern','🏮','lamp light'],['compass','Compass','🧭','navigation'],['telescope','Telescope','🔭','observatory'],['bottle','Bottle','🧴','container']],
 'Symbols & ideas':[['heart','Heart','♡','love affection'],['question','Question','?','uncertainty curiosity'],['idea','Idea','💡','inspiration thought'],['peace','Peace','☮','harmony'],['music-note','Music note','♫','melody'],['spiral','Spiral','🌀','whirl'],['puzzle','Puzzle piece','🧩','connection'],['hourglass','Hourglass','⌛','passage of time'],['balance','Balance','⚖️','justice equilibrium'],['infinity','Infinity','∞','endless']]
};
Object.assign(groups,{
 'Home & furniture':[['table','Table','⊓','desk dining furniture'],['sofa','Sofa','🛋️','couch lounge'],['bed','Bed','🛏️','bedroom sleep'],['lamp','Lamp','💡','light desk bedside'],['window','Window','🪟','glass view'],['mirror','Mirror','🪞','reflection'],['basket','Basket','🧺','storage laundry'],['plant','Potted plant','🪴','houseplant pot'],['bath','Bathtub','🛁','bathroom wash'],['broom','Broom','🧹','clean sweeping']],
 'School & making':[['pencil','Pencil','✏️','write draw sketch'],['pen-object','Pen','🖊️','writing ink'],['ruler','Ruler','📏','measure length'],['scissors','Scissors','✂️','cut craft'],['notebook-object','Notebook','📓','notes journal'],['paintbrush','Paintbrush','🖌️','art painting'],['palette-object','Paint palette','🎨','colour color'],['computer','Computer','💻','laptop technology'],['paperclip','Paper clip','📎','attach stationery'],['magnifier','Magnifying glass','🔎','inspect discover']],
 'Food & drink':[['apple','Apple','🍎','fruit snack'],['banana','Banana','🍌','fruit'],['bread','Bread','🍞','loaf toast'],['cheese','Cheese','🧀','food dairy'],['tomato','Tomato','🍅','vegetable fruit'],['sandwich','Sandwich','🥪','lunch picnic'],['water','Glass','🥛','glass drink milk'],['teapot','Teapot','🫖','tea drink'],['bowl','Bowl','🥣','breakfast soup']],
 'Fruit & vegetables':[['carrot','Carrot','🥕','vegetable']],
 'Clothes & accessories':[['coat','Coat','🧥','jacket warm'],['shirt','T-shirt','👕','top clothing'],['jeans','Jeans','👖','trousers pants'],['dress','Dress','👗','clothes'],['shoe','Shoe','👟','trainer sneaker'],['hat','Hat','👒','sunhat'],['cap','Cap','🧢','baseball hat'],['scarf','Scarf','🧣','winter warm'],['gloves','Gloves','🧤','hands winter'],['glasses','Glasses','👓','spectacles']],
 'Garden & beach':[['rose','Rose','🌹','flower garden'],['sunflower','Sunflower','🌻','flower yellow'],['cactus','Cactus','🌵','plant desert'],['palm','Palm tree','🌴','tropical beach'],['seedling','Seedling','🌱','plant grow'],['rock','Rock','🪨','stone pebble'],['shell','Shell','🐚','seashell sea'],['bucket','Bucket','🪣','water sand garden'],['beach-umbrella','Beach umbrella','⛱️','shade seaside'],['kite','Kite','🪁','wind flying']]
});
const seasonal=window.ThinkFreelySeasonal;
if(seasonal){Object.assign(groups,seasonal.groups);groups.People=seasonal.people}
for(const [category,items] of Object.entries(photo.catalogue)){
 const ids=new Set(items.map(row=>row[0]));
 groups[category]=[...items,...(groups[category]||[]).filter(row=>!ids.has(row[0]))];
}
const hideGalleryTile=id=>window.ThinkFreelySeasonIllustrations?.shouldHideFromGallery(id)||
 window.ThinkFreelyHolidayArt?.hideGalleryIds.includes(id)||window.ThinkFreelyDressKit?.hideGallery(id);
const seasonalKinds=new Set(Object.values(seasonal?.groups||{}).flat().map(x=>x[0]));
const om=Object.fromEntries(Object.values(groups).flat().map(x=>[x[0],x]));
const originalStamp=stamp;stamp=function(o){let item=om[o.kind];let [x,y]=objectPoint(o);if(photo.has(o.kind))return photo.stamp(ctx,o.kind,x,y,itemScale(o));if(pond.has(o.kind))return pond.stamp(ctx,o.kind,x,y,itemScale(o));if(seasonal?.figures[o.kind])return seasonal.drawPerson(ctx,seasonal.figures[o.kind],x,y,itemScale(o));if(item?.[2]?.startsWith('@'))return seasonal.drawSeasonal(ctx,item[2].slice(1),x,y,itemScale(o));if(!item?.[2])return originalStamp(o);ctx.save();ctx.translate(x,y);ctx.scale(itemScale(o),itemScale(o));ctx.font='94px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#263a43';ctx.fillText(item[2],0,0);ctx.restore()};
const obj=$('object'),field=obj.closest('.field'),tools=obj.parentElement;
const cat=E('select',{id:'objectCategory','aria-label':'Object category'}),search=E('input',{id:'objectSearch',type:'search',class:'librarySearch',placeholder:'Search objects or related words','aria-label':'Search objects'}),objStatus=E('p',{id:'objectStatus',class:'muted',role:'status'});
const categoryOrder=[...new Set(['People','Dress a character','Cartoon characters','Musical instruments','Sports & movement','Space & astronomy','Jobs','Food & drink','Fruit & vegetables','Kitchen & cooking','My room','Bathroom','Lab equipment',"Math & geometry","Physics equipment","Historical people","Historical objects","Nature & ecosystems","Cells, viruses & genetics","Human body","Freshwater fish","Marine animals","Health & wellbeing","At the doctor’s",'Birds','Vehicles','Devices & appliances','Shops & services','Garden & beach','Winter',...Object.keys(groups)])].filter(key=>Object.hasOwn(groups,key));
cat.append(new Option('All categories',''));categoryOrder.forEach(k=>cat.append(new Option(k,k)));
field.insertBefore(cat,tools);field.insertBefore(search,tools);field.append(objStatus);
const galleryDetails=E('details',{class:'objectGalleryDetails',open:''}),gallerySummary=E('summary',{},'Object gallery'),gallery=E('div',{class:'objectGallery',role:'group','aria-label':'Choose an object'});
galleryDetails.append(gallerySummary,gallery);field.insertBefore(galleryDetails,tools);
const uiLocale=()=>document.documentElement.lang;
const newLocale=()=>['sk','it'].includes(uiLocale());
const newTerms=(registry,key)=>window[registry]?.[uiLocale()]?.[key]?.split('|')||[];
const catalogueLabel=(key,fallback)=>window.ThinkFreelyObjectLocales?.label(key,fallback)||fallback;
const objectLabel=kind=>catalogueLabel(kind,om[kind]?.[1]||kind.replaceAll('-',' '));
artworkObjectName=objectLabel;
const groupLabel=cat=>catalogueLabel('@'+cat,cat);
const galleryLocale=()=>window.ThinkFreelyGalleryDisplayLanguage?.()||uiLocale();
const galleryLabel=(key,fallback)=>window.ThinkFreelyObjectLocales?.label(key,fallback,galleryLocale())||fallback;
const galleryObjectLabel=id=>galleryLabel(id,om[id]?.[1]||id.replaceAll('-',' '));
const galleryGroupLabel=key=>galleryLabel('@'+key,key);
const allGalleryCategories={
 en:'All categories',cs:'Všechny kategorie',uk:'Усі категорії',
 fr:'Toutes les catégories',de:'Alle Kategorien',es:'Todas las categorías',
 sk:'Všetky kategórie',it:'Tutte le categorie'
};
const message=(en,cs,uk,fr,de,es)=>({cs,uk,fr,de,es})[uiLocale()]||tfTranslate(en);
const cellGroup='Cells, viruses & genetics';
const cellComparison=E('details',{id:'cellComparison','data-ui-preserve':'',hidden:''});
const cellComparisonTitle=E('summary');
const cellComparisonText=E('p');
const cellComparisonAdd=B('',()=>{
 change(()=>state.objects.push(
  {kind:'photo-cell-human',x:170,y:365,scale:1,position:'middle-left'},
  {kind:'photo-cell-bacterium',x:480,y:365,scale:1,position:'middle-center'},
  {kind:'photo-cell-virus',x:790,y:365,scale:1,position:'middle-right'}
 ),'Scene elements added. Undo restores your previous canvas.');
});
cellComparisonAdd.id='addCellComparison';
cellComparisonAdd.type='button';
cellComparison.append(cellComparisonTitle,cellComparisonText,cellComparisonAdd);
field.insertBefore(cellComparison,galleryDetails);
const dressHelp=window.ThinkFreelyDressUp?.createHelp();if(dressHelp)field.insertBefore(dressHelp,galleryDetails);
const historyNote=E('p',{id:'historicalPeopleNote',class:'muted','data-ui-preserve':'',hidden:''});
field.insertBefore(historyNote,galleryDetails);

const openStax=E('details',{id:'biologySources','data-ui-preserve':'',hidden:''});
const openStaxSummary=E('summary');
const openStaxLinks=E('ul');
openStax.append(openStaxSummary,openStaxLinks);
field.insertBefore(openStax,galleryDetails);
const bioResources={
 [cellGroup]:[
  ['https://openstax.org/books/biology-2e/pages/4-2-prokaryotic-cells',['Prokaryotic cells','Prokaryotické buňky','Прокаріотичні клітини','Cellules procaryotes','Prokaryotische Zellen','Células procariotas']],
  ['https://openstax.org/books/biology-2e/pages/4-3-eukaryotic-cells',['Eukaryotic cells','Eukaryotické buňky','Еукаріотичні клітини','Cellules eucaryotes','Eukaryotische Zellen','Células eucariotas']],
  ['https://openstax.org/books/biology-2e/pages/21-chapter-summary',['Viruses','Viry','Віруси','Virus','Viren','Virus']]
 ],
 'Human body':[
  ['https://openstax.org/books/anatomy-and-physiology-2e/pages/7-1-divisions-of-the-skeletal-system',['Skeleton','Kostra','Скелет','Squelette','Skelett','Esqueleto']],
  ['https://openstax.org/books/anatomy-and-physiology-2e/pages/7-2-the-skull',['Skull','Lebka','Череп','Crâne','Schädel','Cráneo']],
  ['https://openstax.org/books/anatomy-and-physiology-2e/pages/1-2-structural-organization-of-the-human-body',['Human body and organ systems','Lidské tělo a orgánové soustavy','Тіло людини й системи органів','Corps humain et systèmes d’organes','Menschlicher Körper und Organsysteme','Cuerpo humano y sistemas de órganos']]
 ]
};
function localizeBioSources(){
 const refs=Object.hasOwn(bioResources,cat.value)?bioResources[cat.value]:null;
 openStax.hidden=!refs;
 if(!refs)return;
 openStaxSummary.textContent=message('More diagrams at OpenStax (English)','Podrobnější obrázky na OpenStax (anglicky)','Докладніші ілюстрації OpenStax (англійською)','Schémas détaillés chez OpenStax (en anglais)','Genauere Abbildungen bei OpenStax (Englisch)','Más ilustraciones en OpenStax (en inglés)');
 openStaxLinks.replaceChildren(...refs.map(([href,title])=>{
  const li=E('li');li.append(E('a',{href,target:'_blank',rel:'noopener noreferrer'},message(...title)));return li;
 }));
}

function localizeCellComparison(){
 cellComparison.hidden=cat.value!==cellGroup;
 if(cellComparison.hidden)return;
 cellComparisonTitle.textContent=message('Compare a human cell, a bacterium and a virus','Porovnej lidskou buňku, bakterii a virus','Порівняй клітину людини, бактерію та вірус','Compare une cellule humaine, une bactérie et un virus','Vergleiche eine menschliche Zelle, ein Bakterium und ein Virus','Compara una célula humana, una bacteria y un virus');
 cellComparisonAdd.textContent=message('Add all three to the board','Přidat všechny tři na tabuli','Додати всі три на дошку','Ajouter les trois au tableau','Alle drei zur Tafel hinzufügen','Añadir los tres a la pizarra');
 cellComparisonText.textContent=message(
  'A typical human cell has a nucleus. A bacterium is a cell without a nucleus. A virus is not a cell: it has genetic material (DNA or RNA) and a protein coat. A bacteriophage is a virus that infects bacteria. These diagrams are not to scale.',
  'Typická lidská buňka má jádro. Bakterie je buňka bez jádra. Virus není buňka: obsahuje genetickou informaci (DNA nebo RNA) a bílkovinný obal. Bakteriofág je virus, který napadá bakterie. Schémata nejsou ve stejném měřítku.',
  'Типова клітина людини має ядро. Бактерія — клітина без ядра. Вірус не є клітиною: він має генетичний матеріал (ДНК або РНК) і білкову оболонку. Бактеріофаг — вірус, який заражає бактерії. Схеми не в одному масштабі.',
  'Une cellule humaine typique a un noyau. Une bactérie est une cellule sans noyau. Un virus n’est pas une cellule : il contient du matériel génétique (ADN ou ARN) et une coque protéique. Un bactériophage est un virus qui infecte les bactéries. Les schémas ne sont pas à la même échelle.',
  'Eine typische menschliche Zelle hat einen Zellkern. Ein Bakterium ist eine Zelle ohne Zellkern. Ein Virus ist keine Zelle: Es enthält Erbmaterial (DNA oder RNA) und eine Proteinhülle. Ein Bakteriophage ist ein Virus, das Bakterien infiziert. Die Zeichnungen sind nicht maßstabsgetreu.',
  'Una célula humana típica tiene núcleo. Una bacteria es una célula sin núcleo. Un virus no es una célula: contiene material genético (ADN o ARN) y una cubierta de proteínas. Un bacteriófago es un virus que infecta bacterias. Los esquemas no están a escala.');
}
const previewGlyph={person:'♙',bird:'♧',moon:'☾',tree:'♧',star:'☆',door:'▯',boat:'⛵'};
function syncGallery(){for(const b of gallery.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.object===obj.value));document.dispatchEvent(new Event('thinkfreely:gallery-selection'));}
obj.addEventListener('change',syncGallery);
const ingredientSearchTerms={
 'photo-food-whole-cucumber':'cerstva okurka salatova cerstve okurky',
 'photo-food-red-tomato':'rajcata',
 'photo-food-pickled-cucumbers':'nakladane okurky okurka kysela okurky kysely uhorky cornichons gherkins',
 'photo-food-green-peas':'hrach hrasek',
 'photo-food-cabbage':'hlavkove zeli kapusta cerstve zeli zelne listy',
 'photo-food-quark':'mekky tvaroh plnotucny polotucny tvarg fromage blanc',
 'photo-food-bryndza':'brynza ovcí syr ovci bryndza sheep cheese',
 'photo-food-cottage-cheese':'cottage cerstvy zrnitý sýr zrnity syr',
 'photo-food-poppy-seeds':'modry mak mlety mak makova napln mak na peceni makova seminka poppyseed',
 'photo-food-sauerkraut':'kysele zeli kysane zeli na polevku zelnacka nakladane zeli kysla kapusta',
 'photo-food-dried-mushrooms':'susene hriby houby na polevku dried porcini',
 'photo-food-mashed-potatoes':'bramborove pyre kase mash potato purée',
 'photo-food-fries':'pecene hranolky french fries chips pommes',
 'photo-food-ketchup':'rajcatovy kecup tomato ketchup',
 'photo-food-mustard':'plnotucna horcice horcica',
 'photo-food-frankfurters':'parek parky frankfurtske parky wieners hot dog',
 'photo-food-grilled-sausage':'klobasa klobasy bratwurst',
 'photo-food-smoked-sausage':'klobasa klobasy uzena klobasa klobasa do polevky polska kielbasa',
 'photo-food-ground-paprika':'cervena paprika susena mleta susena mleta paprika cervena mleta paprika mleta cervena paprika paprika koreni paprika powder ground red paprika sweet paprika pimenton',
 'photo-food-caraway':'cely kmin kmin koreni rasca caraway carvi',
 'photo-food-marjoram':'susena majoranka majoran koreni marjoram dried herb',
 'photo-food-grill-seasoning':'grilovaci koreni smes na gril grilovaci smes bbq seasoning barbecue rub bbq rub',
 'photo-food-bell-pepper':'sladka paprika bell pepper capsicum'
};
function normaliseSearch(value){return value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'')}
function objectPreview(id,glyph){if(photo.has(id))return photo.preview(id);if(pond.has(id))return pond.preview(id);if(seasonal?.figures[id]||glyph?.startsWith('@')){const pic=E('canvas',{'aria-hidden':'true',class:'objectFigure'});pic.width=100;pic.height=140;pic.style.width='44px';pic.style.height='62px';const c=pic.getContext('2d');if(seasonal.figures[id])seasonal.drawPerson(c,seasonal.figures[id],50,77,.85);else seasonal.drawSeasonal(c,glyph.slice(1),50,73,.85);return pic}return E('span',{'aria-hidden':'true',class:'objectGlyph'},glyph||previewGlyph[id]||'◇')}
function populate(){
 localizeCellComparison();localizeBioSources();if(dressHelp)window.ThinkFreelyDressUp.updateHelp(dressHelp,cat.value);
 historyNote.hidden=cat.value!=='Historical people';
 historyNote.textContent=message(
  'Illustrations made with AI, inspired by the period. These are not historical photographs.',
  'Ilustrace vytvořené s pomocí AI. Jsou inspirované dobou, nejde o dobové fotografie.',
  'Ілюстрації створені за допомогою ШІ й натхнені епохою. Це не історичні фотографії.',
  'Illustrations créées avec l’IA, inspirées de l’époque. Ce ne sont pas des photos d’archives.',
  'Mit KI erstellte Illustrationen, von der jeweiligen Zeit inspiriert. Keine historischen Fotos.',
  'Ilustraciones hechas con IA e inspiradas en la época. No son fotografías históricas.'
 );

 photo.releasePreviews();
 const q=normaliseSearch(search.value.trim()),prev=obj.value,scroll=gallery.scrollTop;
 for(const o of cat.options){
  o.lang=galleryLocale();
  o.setAttribute('data-ui-preserve','');
  o.textContent=o.value?galleryGroupLabel(o.value):(allGalleryCategories[galleryLocale()]||allGalleryCategories.en);
 }
 // Prepare the filters off-DOM. Only render previews after a search or a language change.
 const tiles=document.createDocumentFragment(), options=document.createDocumentFragment();
 let count=0;
 for(const category of categoryOrder){
  if(cat.value&&cat.value!==category)continue;
  const items=groups[category];
  const localGroup=galleryGroupLabel(category);
  const found=items.filter(row=>!hideGalleryTile(row[0])&&normaliseSearch([row.join(' '),ingredientSearchTerms[row[0]]||'',category,localGroup,galleryObjectLabel(row[0]),objectLabel(row[0]),...fromLocal(extraTerms[row[0]]),...fromSpanish(esObjectTerms[row[0]]),...newTerms('ThinkFreelyNewObjectTerms',row[0]),waterSearchTags[row[0]]?.[{en:0,cs:1,uk:2,fr:3,de:4,es:5}[uiLocale()]]||''].join(' ')).includes(q));
  if(!found.length)continue;
  const og=E('optgroup',{label:localGroup,lang:galleryLocale(),'data-ui-preserve':''});
  for(const [id,,glyph] of found){
   const label=galleryObjectLabel(id),option=new Option(label+(glyph&&!glyph.startsWith('@')?' '+glyph:''),id);
   option.lang=galleryLocale();og.append(option);
   const tile=B('',()=>{
    obj.value=id;syncGallery();
    objStatus.textContent=newLocale()?tfTranslate('{label} selected. Choose Add, then drag it on the board.',{label}):message(
     label+' selected. Choose Add, then drag it on the board.',
     'Vybráno: '+label+'. Klikni na Přidat a pak objekt přetáhni na tabuli.',
     'Вибрано: '+label+'. Натисни «Додати», а потім перетягни об’єкт на дошці.',
     'Sélection : '+label+'. Clique sur « Ajouter », puis déplace l’objet sur le tableau.',
     'Ausgewählt: '+label+'. Wähle „Hinzufügen“ und ziehe das Objekt dann an die gewünschte Stelle.',
     'Has seleccionado '+label+'. Pulsa Añadir y arrástralo por la pizarra.'
    );
   });
   tile.setAttribute('data-ui-preserve','');tile.dataset.object=id;tile.className='objectTile';tile.lang=galleryLocale();tile.setAttribute('aria-label',label);
   tile.append(objectPreview(id,glyph),E('span',{},label));tiles.append(tile);count++;
  }
  options.append(og);
 }
 obj.replaceChildren(options);gallery.replaceChildren(tiles);gallery.scrollTop=scroll;
 if([...obj.options].some(o=>o.value===prev))obj.value=prev;
 syncGallery();
 gallerySummary.textContent=message('Object gallery','Galerie objektů','Галерея об’єктів','Galerie d’objets','Objektgalerie','Galería de objetos')+' ('+count+')';
 $('addObject').disabled=!count;
 objStatus.textContent=count?(newLocale()?tfTranslate('{count} objects available',{count}):message(count+' objects available','Dostupné objekty: '+count,'Доступні об’єкти: '+count,'Objets disponibles : '+count,'Verfügbare Objekte: '+count,'Objetos disponibles: '+count)):
  message('No matching objects. Try another word.','Žádný objekt neodpovídá. Zkus jiné slovo.','Немає відповідних об’єктів. Спробуй інше слово.','Aucun objet trouvé. Essaie un autre mot.','Keine passenden Objekte. Versuch es mit einem anderen Wort.','No hay objetos que coincidan. Prueba otra palabra.');
}
window.ThinkFreelyObjectLabel=objectLabel;
window.ThinkFreelyEnglishObjectLabel=kind=>om[kind]?.[1]||kind;
document.addEventListener('thinkfreely:interface-language',populate);
document.addEventListener('thinkfreely:gallery-language',populate);
cat.onchange=populate;search.oninput=populate;
// Optional differentiated vocabulary and discourse support.
const wordButton=B('Words & sentences',()=>{panel('storyPanel');$('supportDetails').open=true;$('supportLevel').focus()});$('tellToggle').after(wordButton);
const levels=[['none','No support'],['a1','A1'],['a2','A2'],['b1','B1'],['b2','B2'],['c1','C1+']];
for(let id of ['language','supportLevel'])$(id).replaceChildren(...levels.map(([v,t])=>new Option(t,v)));
const bank={
 a1:[['Describe','big|small|bright|dark|near|behind|next to|in front of|above|under|quiet|beautiful'],['Actions & feelings','walk|sit|stand|look at|listen|wait|help|happy|sad|tired|afraid|alone'],['Talk together','I see|I think|maybe|what|who|where|why|tell me|I like|what happens next'],['Examples','There is a … next to the …|The … looks … .|I think it is … .|What can you see?']],
 a2:[['Describe','landscape|path|shadow|crowded|empty|peaceful|colourful|familiar|between|opposite|across|in the distance'],['Actions & feelings','wander|explore|discover|notice|remember|choose|decide|relieved|worried|curious|surprised|excited'],['Talk together','perhaps|it looks like|I wonder|do you mean|what if|I agree|another idea|it reminds me of|in my experience|afterwards'],['Examples','A … is walking along … .|It reminds me of … .|Maybe the character feels … because … .|What happened before this?']],
 b1:[['Describe','remote|sheltered|abandoned|unfamiliar|overgrown|scattered|surrounded by|beneath|beyond|alongside|overlooking|in the foreground'],['Actions & feelings','hesitate|approach|glimpse|encounter|escape|reconsider|comfort|nostalgic|restless|confident|overwhelmed|determined'],['Talk together','it seems as if|could have|might be|from my perspective|I would imagine|how come|what makes you think|in contrast|another possibility|eventually'],['Examples','A figure stands beside …, surrounded by … .|The character might be waiting for … .|What makes you interpret it that way?|Rather than leaving, the character decides to … .']],
 b2:[['Describe','secluded|desolate|tranquil|dimly lit|weathered|mist-covered|towering|fragmented|striking|concealed|vivid|subtle'],['Actions & feelings','contemplate|overhear|retrieve|reveal|withstand|reconcile|interpret|uneasy|apprehensive|intrigued|disheartened|ambivalent'],['Talk together','alternatively|to some extent|it could suggest|I see your point|what led you to|a different reading|regardless of|contrary to|supposing that|the implication is'],['Examples','Unaware of …, the traveller continues towards … .|What initially appeared to be … turns out to be … .|I interpreted the image differently. Your idea makes me reconsider … .|Tired and uncertain, she stayed. Curiosity won.']],
 c1:[['Describe','ephemeral|immersive|idyllic|foreboding|sombre|otherworldly|juxtaposed|intricate|pervasive|unassuming|evocative|liminal'],['Actions & feelings','discern|evoke|embody|undermine|subvert|unravel|grapple with|yearn for|disillusioned|introspective|wistful|conflicted'],['Talk together','on closer inspection|one plausible interpretation|this resonates with|the underlying assumption|an alternative lens|notwithstanding|by implication|to complicate matters|how might this translate to|what remains unresolved'],['Examples','A solitary figure, dwarfed by the landscape, seems immersed in contemplation.|The juxtaposition of … and … evokes a sense of … .|Your interpretation foregrounds …, whereas mine initially emphasised … .|Rather than treating the scene as a conclusion, we might consider how it could inform … .']]
};
const starterHeading='Sentence starters & questions';
const purpose=E('select',{id:'languageFocus','aria-label':'Language focus'});
['All','Describe','Actions & feelings',starterHeading,'Examples'].forEach(x=>purpose.append(new Option(x,x)));
$('support').before(purpose);purpose.hidden=true;
const studyLanguages={en:'English',de:'Deutsch',fr:'Français',es:'Español',sk:'Slovenčina',it:'Italiano'};
const previousPracticeLanguages=['de','fr','es','sk','it'];
const galleryOnlyLanguages={cs:'Čeština (galerie)',uk:'Українська (галерея)'};
const selectableLanguages={...studyLanguages,...galleryOnlyLanguages};
const practiceChoices=[];
const requestedStudy=new URL(location.href).searchParams.get('practice');
let studyChoice=Object.hasOwn(selectableLanguages,requestedStudy)?requestedStudy:'auto';
const galleryLanguage=()=>studyChoice==='auto'?(previousPracticeLanguages.includes(uiLocale())?uiLocale():'en'):studyChoice;
const practiceLanguage=()=>Object.hasOwn(galleryOnlyLanguages,galleryLanguage())?'en':galleryLanguage();
window.ThinkFreelyGalleryLanguage=galleryLanguage;
window.ThinkFreelyPracticeLanguage=practiceLanguage;
window.ThinkFreelySoupLanguage=()=>studyChoice==='auto'?uiLocale():galleryLanguage();
const localStudyHeadings={
 sk:['Opis','Činnosti a pocity','Začiatky viet a otázky','Príklady'],
 it:['Descrizione','Azioni e sensazioni','Inizi di frase e domande','Esempi']
};
function practicePicker(id){
 const select=E('select',{id});
 select.append(new Option('Automatic', 'auto'));
 for(const [code,label] of Object.entries(selectableLanguages)){
  const option=new Option(label,code);
  option.lang=code;option.setAttribute('data-ui-preserve','');select.append(option);
 }
 select.value=studyChoice;practiceChoices.push(select);
 select.onchange=()=>{
  studyChoice=Object.hasOwn(selectableLanguages,select.value)?select.value:'auto';
  for(const picker of practiceChoices)picker.value=studyChoice;
  refreshPracticeLanguage();renderPrompts();
  document.dispatchEvent(new Event('thinkfreely:practice-language'));
 };
 return fieldForPrompt('Practice language',select);
}
document.querySelector('label[for=supportLevel]').before(practicePicker('practiceLanguage'));
let listenMode=false;
const listenButton=B('🔊 Listen to pronunciation',()=>{
 listenMode=!listenMode;
 listenButton.setAttribute('aria-pressed',String(listenMode));
 if(!listenMode)window.ThinkFreelyPracticePronunciation?.stop();
 renderSupport($('supportLevel').value);
});
listenButton.id='practicePronunciation';listenButton.setAttribute('aria-pressed','false');
const listenStatus=E('p',{id:'practicePronunciationStatus',class:'muted',role:'status',hidden:''});
const listenHint=E('p',{class:'muted',hidden:''},'Tap a word or sentence to hear it. In this mode, nothing is inserted into your story.');
function setListenStatus(msg){
 window.ThinkFreelyI18n.dynamic(listenStatus,msg);
 listenStatus.hidden=!msg;
}
$('support').before(listenButton,listenHint,listenStatus);

function addWord(w){
 const field=$('story'),start=field.selectionStart,end=field.selectionEnd;
 const prefix=start>0&&!/\s/.test(field.value[start-1])?' ':'';
 field.setRangeText(prefix+w+' ',start,end,'end');field.focus();
}
function renderSupport(level){
 $('language').value=$('supportLevel').value=level;
 const box=$('support'),lang=practiceLanguage();
 box.hidden=purpose.hidden=listenButton.hidden=level==='none';
 listenHint.hidden=level==='none'||!listenMode;setListenStatus('');window.ThinkFreelyPracticePronunciation?.stop();
 box.removeAttribute('lang');box.replaceChildren();
 const set=(window.ThinkFreelyExtraPracticeBanks?.[lang]||window.ThinkFreelyPracticeBanks?.[lang])?.[level];
 const groups=set?[
  ['Describe',set.describe.split('|')],
  ['Actions & feelings',set.actions.split('|')],
  [starterHeading,set.starters.split('|')],
  ['Examples',set.examples]
 ]:bank[level]?.map(([key,items])=>[key==='Talk together'?starterHeading:key,items.split('|')])||[];
 for(const [index,[name,items]] of groups.entries()){
  if(purpose.value!=='All'&&purpose.value!==name)continue;
  const group=E('section',{class:'wordGroup'}),local=localStudyHeadings[lang]?.[index];
  group.append(E('h3',local?{lang,'data-ui-preserve':''}:{},local||name));
  const words=E('div',{class:name==='Examples'?'content':'words',lang,'data-ui-preserve':''});
  for(const word of items){
   const example=name==='Examples';
   if(!listenMode&&example){words.append(E('p',{class:'supportExample'},word));continue;}
   const item=B(word,()=>listenMode?window.ThinkFreelyPracticePronunciation.speak(word,lang,setListenStatus):addWord(word));
   if(example)item.className='supportExample';
   words.append(item);
  }
  group.append(words);box.append(group);
 }
}
function refreshPracticeLanguage(){
 const lang=practiceLanguage();
 const label={de:'German practice level',fr:'French practice level',es:'Spanish practice level',sk:'Slovak practice level',it:'Italian practice level',en:'English practice level'}[lang];
 window.ThinkFreelyI18n.dynamic(document.querySelector('label[for=language]'),label);
 renderSupport($('supportLevel').value);
}
$('language').onchange=e=>{renderSupport(e.target.value);$('supportDetails').open=e.target.value!=='none'};
$('supportLevel').onchange=e=>renderSupport(e.target.value);
purpose.onchange=()=>renderSupport($('supportLevel').value);
document.addEventListener('thinkfreely:interface-language',refreshPracticeLanguage);
refreshPracticeLanguage();
// Optional picture prompts: learners choose their own level, purpose and response.
const picturePrompts={
 a1:{describe:['What can you see? Name three things.','Where is one object? Use in, on, under or next to.','Choose a colour or a feeling for your picture.'],story:['Who is in your picture?','What is the person doing?','Add one thing. What is it?'],respond:['What do you notice in your partner’s picture?','Ask: What is this? Where is it?','Tell your partner one thing you like.']},
 a2:{describe:['What are the people or animals doing?','Describe the place and the weather.','How might someone in the picture feel? Why?'],story:['What happened just before this moment?','What could happen next?','Add a surprising object. How does it change the story?'],respond:['Find one detail you want to know more about. Ask a question.','What does this picture remind you of?','Suggest another possible ending. Ask what your partner thinks.']},
 b1:{describe:['Describe the foreground and the background. What connects them?','What might be happening? Which details helped you decide?','What is uncertain or missing from the scene?'],story:['What might have happened before this moment?','Give a character a choice. What could happen in each case?','Tell the scene from another character’s point of view.'],respond:['What makes you interpret the picture that way?','Offer a different explanation for one detail.','What did your partner notice that you initially missed?']},
 b2:{describe:['Which details support your interpretation? What else could they suggest?','How do colour, space and position influence the mood?','Distinguish what you can observe from what you are inferring.'],story:['Build two plausible stories around the same scene.','What tension or dilemma could the picture contain?','Change one detail while keeping the rest. How does the meaning shift?'],respond:['Compare your interpretations. Where does each come from?','Ask a question that opens up another possibility.','Develop your partner’s idea while preserving what matters to them.']},
 c1:{describe:['Whose perspective is missing? How might it change our reading?','Which assumptions are you bringing to this interpretation?','How do ambiguity and juxtaposition shape the image’s meaning?'],story:['Retell the scene through a perspective that unsettles your first reading.','Explore a tension without resolving it into a simple moral.','What could remain deliberately unsaid, and to what effect?'],respond:['Which part of your partner’s interpretation challenges your assumptions?','Offer a counter-reading grounded in specific visual details.','How might your two readings coexist, or generate a third possibility?']}
};
const promptPanel=E('details',{class:'picturePrompts',id:'picturePrompts'}),promptBody=E('div',{class:'content'}),promptLevel=E('select',{id:'picturePromptLevel'}),promptPurpose=E('select',{id:'picturePromptPurpose'}),promptList=E('ul');
for(const [v,t] of levels.filter(([v])=>v!=='none'))promptLevel.append(new Option(t,v));
for(const [v,t] of [['describe','Describe a picture'],['story','Imagine a story'],['respond','Respond to someone’s picture']])promptPurpose.append(new Option(t,v));
// French picture activities mirror the existing difficulty and purpose choices.
const promptsFrench={
 a1:{describe:['Qu’est-ce que tu vois ?','Quelles couleurs vois-tu ?','Où est le personnage ?'],story:['Qui est le personnage ?','Où va le personnage ?','Que fait le personnage ?'],respond:['Qu’est-ce que tu remarques ?','Quelle partie préfères-tu ?','Pose une question sur l’image.']},
 a2:{describe:['Décris le lieu en deux phrases.','Que font les personnages ?','Quel détail attire ton regard ?'],story:['Que s’est-il passé juste avant ?','Que pourrait-il se passer ensuite ?','Imagine ce qu’un personnage dit.'],respond:['Qu’imagines-tu en regardant cette image ?','Choisis un détail et dis pourquoi il est important.','Pose une question à la personne qui a créé l’image.']},
 b1:{describe:['Quelle ambiance se dégage de l’image ? Appuie-toi sur deux détails.','Compare le premier plan et l’arrière-plan.','Qu’est-ce qui a pu se passer avant cette scène ?'],story:['Raconte la scène du point de vue d’un personnage.','Déplace un élément. Comment l’histoire change-t-elle ?','Imagine deux suites possibles.'],respond:['Quelle est ta première interprétation ? Explique-la à ton partenaire.','Quel détail ton partenaire a-t-il remarqué que tu n’avais pas vu ?','Que modifierais-tu dans la scène, et pourquoi ?']},
 b2:{describe:['Comment la composition influence-t-elle ta lecture ?','Distingue ce que tu observes de ce que tu déduis.','Quels détails appuient deux interprétations différentes ?'],story:['Raconte la même scène de deux points de vue différents.','Introduis un imprévu en déplaçant un seul objet.','Imagine une suite qui remet en question ta première lecture.'],respond:['Compare deux interprétations en citant des détails précis.','Qu’est-ce que la lecture de ton partenaire t’amène à revoir ?','Propose une autre lecture sans écarter celle de ton partenaire.']},
 c1:{describe:['Quel point de vue manque dans cette scène ? Que changerait-il à ta lecture ?','Sur quelles suppositions repose ton interprétation ?','Comment l’ambiguïté et la disposition des éléments façonnent-elles le sens de l’image ?'],story:['Raconte la scène depuis un point de vue qui bouscule ta première interprétation.','Explore une tension sans la réduire à une morale simple.','Que choisirais-tu de laisser implicite, et avec quel effet ?'],respond:['Quelle idée de ton partenaire remet en question une de tes suppositions ?','Propose une autre lecture en t’appuyant sur des éléments visuels précis.','Vos deux lectures peuvent-elles coexister ou faire naître une troisième interprétation ?']}
};
const promptsGerman={
 a1:{
  describe:['Was siehst du? Nenne drei Dinge.','Welche Farben siehst du?','Wo ist die Person? Benutze „auf“, „unter“ oder „neben“.'],
  story:['Wer ist auf deinem Bild?','Was macht die Person?','Füge eine Sache hinzu. Was ist das?'],
  respond:['Was fällt dir auf dem Bild auf?','Frag nach: Was ist das? Wo ist es?','Sag, was dir am Bild gefällt.']
 },
 a2:{
  describe:['Beschreibe den Ort in zwei Sätzen.','Was machen die Menschen oder Tiere?','Wie fühlt sich jemand im Bild? Warum?'],
  story:['Was ist kurz vorher passiert?','Was könnte danach passieren?','Stell dir vor, was eine Person sagt.'],
  respond:['Woran erinnert dich dieses Bild?','Wähle ein Detail aus und erkläre, warum es wichtig ist.','Stelle der Person, die das Bild gestaltet hat, eine Frage.']
 },
 b1:{
  describe:['Welche Stimmung hat das Bild? Nenne zwei Details.','Was ist im Vordergrund und was im Hintergrund? Wie hängen sie zusammen?','Was könnte in dieser Szene passieren? Woran erkennst du das?'],
  story:['Erzähle die Szene aus der Sicht einer Figur.','Verschiebe ein Element. Wie verändert sich die Geschichte?','Überlege dir zwei mögliche Fortsetzungen.'],
  respond:['Wie deutest du das Bild auf den ersten Blick? Begründe deine Antwort.','Was hat jemand anderes entdeckt, das dir zuerst entgangen ist?','Was würdest du an der Szene ändern und warum?']
 },
 b2:{
  describe:['Wie beeinflusst die Anordnung der Dinge deine Deutung?','Unterscheide, was du siehst und was du daraus schließt.','Welche Details sprechen für zwei verschiedene Deutungen?'],
  story:['Erzähle dieselbe Szene aus zwei verschiedenen Perspektiven.','Verschiebe nur ein Objekt, sodass etwas Unerwartetes passiert.','Erfinde eine Fortsetzung, die deinen ersten Eindruck infrage stellt.'],
  respond:['Vergleiche zwei Deutungen anhand konkreter Bilddetails.','Was bringt dich an der anderen Deutung zum Umdenken?','Schlage eine weitere Deutung vor, ohne die andere auszuschließen.']
 },
 c1:{
  describe:['Wessen Perspektive fehlt? Wie würde sie deine Deutung verändern?','Auf welchen Annahmen beruht deine Interpretation?','Wie beeinflussen Mehrdeutigkeit und die Anordnung der Elemente die Wirkung des Bildes?'],
  story:['Erzähle die Szene aus einer Perspektive, die deine erste Deutung erschüttert.','Erkunde einen Konflikt, ohne ihn auf eine einfache Moral zu reduzieren.','Was würdest du bewusst unausgesprochen lassen? Welche Wirkung hätte das?'],
  respond:['Welcher Gedanke einer anderen Person stellt eine deiner Annahmen infrage?','Entwickle eine Gegendeutung, die sich auf konkrete Bilddetails stützt.','Können beide Deutungen nebeneinander bestehen oder zu einer dritten führen?']
 }
};
const promptsCzech={
 "a1": {
  "describe": [
   "Co vidíš? Vyjmenuj tři věci.",
   "Jaké barvy vidíš?",
   "Kde je postava? Použij slova „na“, „pod“ nebo „vedle“."
  ],
  "story": [
   "Kdo je na tvém obrázku?",
   "Co postava dělá?",
   "Přidej jednu věc. Co to je?"
  ],
  "respond": [
   "Čeho si na obrázku všímáš?",
   "Zeptej se: Co je to? Kde to je?",
   "Řekni, co se ti na obrázku líbí."
  ]
 },
 "a2": {
  "describe": [
   "Popiš místo dvěma větami.",
   "Co lidé nebo zvířata dělají?",
   "Jak se asi někdo na obrázku cítí? Proč?"
  ],
  "story": [
   "Co se stalo těsně předtím?",
   "Co by se mohlo stát potom?",
   "Představ si, co jedna z postav říká."
  ],
  "respond": [
   "Co ti obrázek připomíná?",
   "Vyber jeden detail a vysvětli, proč je důležitý.",
   "Polož autorovi obrázku otázku."
  ]
 },
 "b1": {
  "describe": [
   "Jaká je na obrázku nálada? Uveď dva detaily.",
   "Co je v popředí a co v pozadí? Jak spolu souvisejí?",
   "Co se asi právě děje? Podle čeho tak soudíš?"
  ],
  "story": [
   "Vyprávěj scénu očima jedné z postav.",
   "Přesuň jeden prvek. Jak se změní příběh?",
   "Vymysli dvě možná pokračování."
  ],
  "respond": [
   "Jak si obrázek vykládáš na první pohled? Vysvětli proč.",
   "Čeho si někdo jiný všiml, ale tobě to zprvu uniklo?",
   "Co bys ve scéně změnil/a a proč?"
  ]
 },
 "b2": {
  "describe": [
   "Jak rozmístění prvků mění to, jak obrázku rozumíš?",
   "Rozliš, co opravdu vidíš a co si z toho vyvozuješ.",
   "Které detaily podporují dva různé výklady?"
  ],
  "story": [
   "Vyprávěj stejnou scénu ze dvou různých pohledů.",
   "Přesuň jen jeden objekt tak, aby se stalo něco nečekaného.",
   "Vymysli pokračování, které zpochybní tvůj první dojem."
  ],
  "respond": [
   "Porovnej dva výklady a ukaž konkrétní detaily.",
   "Co tě na výkladu někoho jiného přimělo změnit názor?",
   "Navrhni další výklad, aniž bys odmítl/a ten druhý."
  ]
 },
 "c1": {
  "describe": [
   "Čí pohled ve scéně chybí? Jak by změnil tvůj výklad?",
   "Z jakých předpokladů při výkladu vycházíš?",
   "Jak víceznačnost a uspořádání prvků mění vyznění obrázku?"
  ],
  "story": [
   "Vyprávěj scénu z pohledu, který naruší tvůj původní výklad.",
   "Prozkoumej konflikt, aniž bys ho zjednodušil/a na ponaučení.",
   "Co bys záměrně nevyřkl/a? Jaký by to mělo účinek?"
  ],
  "respond": [
   "Která myšlenka druhého člověka zpochybňuje jeden z tvých předpokladů?",
   "Navrhni opačný výklad opřený o konkrétní detaily.",
   "Mohou oba výklady obstát vedle sebe nebo vést ke třetímu?"
  ]
 }
};
function renderPrompts(){
 const locale=studyChoice==='auto'?document.documentElement.lang:studyChoice;
 const bank=window.ThinkFreelyExtraPicturePrompts?.[locale]||{fr:promptsFrench,de:promptsGerman,cs:promptsCzech,es:window.ThinkFreelySpanishPrompts}[locale]||picturePrompts;
 promptList.lang=bank===picturePrompts?'en':locale;
 promptList.replaceChildren(...bank[promptLevel.value][promptPurpose.value].map(t=>E('li',{},t)));
}
document.addEventListener('thinkfreely:interface-language',renderPrompts);
promptLevel.onchange=promptPurpose.onchange=renderPrompts;
promptPanel.append(E('summary',{},'Picture prompts'),promptBody);
promptBody.append(E('p',{class:'muted'},'Choose a question, adapt it or follow your own idea. Write, speak or draw.'),practicePicker('promptPracticeLanguage'),fieldForPrompt('Level',promptLevel),fieldForPrompt('What would you like to explore?',promptPurpose),promptList);
function fieldForPrompt(label,control){const f=E('div',{class:'field'});f.append(E('label',{for:control.id},label),control);return f}
$('supportDetails').before(promptPanel);renderPrompts();
// Word-based scene composition: a deliberately limited local keyword-to-object mapping.
const wordField=E('section',{class:'exchange','aria-labelledby':'wordCreateTitle'});
wordField.append(E('h3',{id:'wordCreateTitle'},'Create with words'));
const input=E('textarea',{rows:'3',id:'sceneWordsInput','aria-label':'Describe what you imagine',placeholder:'A rabbit under a tree in the forest…'});
const result=E('p',{class:'status',role:'status'});
const sceneWords={pond:'pond',blank:'blank white paper',coast:'coast coastal beach seaside shore cliff oceanfront',forest:'forest woodland woods grove',night:'night nocturnal twilight moonlit',desert:'desert dunes arid',meadow:'meadow field pasture countryside valley',mountain:'mountain mountains alpine peaks summit',winter:'winter snowy snow-covered frost',city:'city urban metropolis street',room:'room interior indoors living-room',garden:'garden flowerbed courtyard',ocean:'underwater seabed aquatic reef',space:'space galaxy cosmos outer-space',paper:'notebook ruled-paper'};
const words=t=>normaliseSearch(t.replace(/œ/gi,'oe')).match(/[\p{L}\p{N}]+/gu)||[];
const photoSceneWords={
 "photo-doctor-office":["doctor’s office","doctor office","medical examination room"],
 "photo-sea-coast":["Sea coast","sea"],
 "photo-open-ocean":["Open ocean","ocean"],
 "photo-freshwater-river":["Freshwater river","river"],
 "photo-reservoir":["Freshwater reservoir","reservoir"],
 "photo-mountain-stream":["Mountain stream","stream"],

 "photo-geometry-coordinates":["Coordinate grid"],
 "photo-school-gym":["school gym","gymnasium"],
 "photo-physics-classroom":["Physics classroom"],
 "photo-medieval-market":["Medieval marketplace"],
 "photo-street-1900":["Street around 1900"],
 "photo-classroom-1925":["Classroom around 1925"],
'photo-chemistry-lab':['chemistry lab','laboratory'],'photo-kitchen':['kitchen'],'photo-garden':['realistic garden'],'photo-winter-scene':['realistic winter','winter landscape'],'photo-bedroom':['my room','bedroom'],'photo-bathroom':['bathroom'],'photo-classroom':['realistic classroom'],'photo-home':['realistic living room'],'photo-town':['realistic town street'],'photo-clearing':['forest clearing','woodland clearing']};
const esSceneTerms={
 "photo-doctor-office":"consulta médica|consultorio médico",
 "photo-sea-coast":"Costa marina",
 "photo-open-ocean":"Océano bajo la superficie",
 "photo-freshwater-river":"Río",
 "photo-reservoir":"Embalse",
 "photo-mountain-stream":"Arroyo de montaña",

 "photo-geometry-coordinates":"Plano cartesiano",
 "photo-school-gym":"gimnasio escolar|gimnasio",
 "photo-physics-classroom":"Aula de física",
 "photo-medieval-market":"Mercado medieval",
 "photo-street-1900":"Calle hacia 1900",
 "photo-classroom-1925":"Aula hacia 1925",

 'photo-chemistry-lab':'laboratorio de química|laboratorio',
 'photo-kitchen':'cocina|cocina realista','photo-garden':'jardín realista',
 'photo-winter-scene':'paisaje invernal realista|invierno realista','photo-bedroom':'mi cuarto|mi habitación|dormitorio','photo-bathroom':'cuarto de baño|baño',
 'photo-classroom':'aula realista','photo-home':'salón realista|sala de estar realista','photo-town':'calle realista','photo-clearing':'claro del bosque',
 pond:'estanque',blank:'pizarra en blanco',coast:'costa|orilla del mar',forest:'bosque',night:'noche',desert:'desierto',meadow:'prado|valle',
 mountain:'montaña|montañas',winter:'invierno|paisaje nevado',city:'ciudad',room:'habitación|cuarto',garden:'jardín',ocean:'bajo el agua|fondo del mar',
 space:'espacio exterior|universo',paper:'cuaderno',beach:'playa',park:'parque',classroom:'aula'
};
const esObjectTerms={
 "photo-job-firefighter":"bombero",
 "photo-job-nurse":"enfermero",
 "photo-job-doctor":"médico|doctora|doctor",
 "photo-job-teacher":"maestro|maestra|docente",
 "photo-job-railway-dispatcher":"agente ferroviario",
 "photo-job-baker":"panadera",
 "photo-job-chef":"cocinero|chef",
 "photo-job-postal-worker":"cartera",
 "photo-job-plumber":"fontanero|plomera|plomero",
 "photo-job-librarian":"bibliotecario",
 "photo-job-photographer":"fotógrafo",
 "photo-job-gardener":"jardinera",
 "photo-job-cycle-mechanic":"mecánico de bicicletas",
 "photo-job-hairdresser":"peluquera",
 "photo-job-bus-driver":"conductora de autobús|chofer",
 "photo-job-shop-assistant":"dependiente|vendedora",
 "photo-job-vet":"veterinaria",
 "photo-job-builder":"trabajador de la construcción|obrera",
 "photo-job-musician":"música|guitarrista",
 "photo-job-auto-mechanic":"mecánica de coches|mecánico de autos",
 "photo-job-scientist":"científica|investigador",
 "photo-job-hospital-nurse":"enfermera de hospital",

 'photo-bath-toilet':'wc|retrete|váter',
 'photo-appliances-smartphone':'celular|móvil',
 'photo-food-czech-roll':'rohlík|panecillo checo', 'photo-kitchen-fridge':'frigorífico|refrigerador|nevera',
 'photo-kitchen-dishwasher':'lavavajillas|lavaplatos', 'photo-domestic-cat':'gatito|gato|gata',
 'photo-dog':'perrito|perro', 'photo-bedroom-bed':'cama', 'photo-winter2-ice-skates':'patines'
};
const fromSpanish=terms=>uiLocale()==='es'?(terms?.split('|')||[]):[];
const sceneTerms={
 "photo-doctor-office":["ordinace|u lékaře|u doktora","кабінет лікаря|у лікаря","cabinet médical|chez le médecin","Arztpraxis|beim Arzt"],
 "photo-sea-coast":["moře|pobřeží moře|mořské pobřeží","Морське узбережжя","Côte marine","Meeresküste"],
 "photo-open-ocean":["oceán|oceánu","Відкритий океан під водою","Pleine mer sous la surface","Unter der Oberfläche im offenen Ozean"],
 "photo-freshwater-river":["řeka|řece|řeky|řekou","Прісноводна річка","Rivière","Fluss"],
 "photo-reservoir":["vodní nádrž|přehrada|nádrži","Прісноводне водосховище","Lac de retenue","Stausee"],
 "photo-mountain-stream":["horský potok|horském potoce|potok","Гірський потік","Ruisseau de montagne","Gebirgsbach"],

 "photo-geometry-coordinates":["Souřadnicová síť","Координатна сітка","Repère cartésien","Koordinatensystem"],
 "photo-school-gym":["tělocvična|školní tělocvična","спортзал","gymnase","Turnhalle"],
 "photo-physics-classroom":["Učebna fyziky","Кабінет фізики","Salle de physique","Physikraum"],
 "photo-medieval-market":["Středověké tržiště","Середньовічна ринкова площа","Marché médiéval","Mittelalterlicher Marktplatz"],
 "photo-street-1900":["Ulice kolem roku 1900","Вулиця близько 1900 року","Rue vers 1900","Straße um 1900"],
 "photo-classroom-1925":["Školní třída kolem roku 1925","Шкільний клас близько 1925 року","Salle de classe vers 1925","Klassenzimmer um 1925"],

 'photo-chemistry-lab':['chemická laboratoř|laboratoř|laboratoři','хімічна лабораторія|лабораторія','laboratoire de chimie|laboratoire','chemielabor|labor'],
 'photo-kitchen':['kuchyň|kuchyně|kuchyni','кухня|кухні','cuisine','küche'],
 'photo-garden':['realistická zahrada','реалістичний сад','jardin réaliste','realistischer garten'],
 'photo-winter-scene':['realistická zimní krajina','реалістичний зимовий краєвид','paysage hivernal réaliste','realistische winterlandschaft'],
 'photo-bedroom':['můj pokoj|ložnice','моя кімната|спальня','ma chambre','mein zimmer|schlafzimmer'],
 'photo-bathroom':['koupelna|koupelně|koupelny','ванна кімната|ванній кімнаті','salle de bains|salle de bain','badezimmer'],
 'photo-classroom':['realistická třída','реалістичний клас','salle de classe réaliste','realistisches klassenzimmer'],
 'photo-home':['realistický obývák','реалістична вітальня','salon réaliste','realistisches wohnzimmer'],
 'photo-town':['realistická ulice','реалістична вулиця','rue réaliste','realistische straße'],
 'photo-clearing':['lesní mýtina','лісова галявина','clairière','waldlichtung'],
 pond:['rybník|rybníka|rybníku|rybníkem','ставок|ставка|ставку','étang','teich|teiche'],
 blank:['prázdná plocha','чиста дошка','page blanche','leere tafel|leere zeichenfläche|weißes blatt'],
 coast:['pobřeží|moře','узбережжя|моря','côte|bord de mer','küste|am meer|meeresküste'],
 forest:['les|lese|lesem','ліс|лісі|лісу','forêt|bois','wald|wälder|wäldern'],
 night:['noc|noci','ніч|ночі','nuit','nacht|nachts'],
 desert:['poušť|poušti','пустеля|пустелі','désert','wüste'],
 meadow:['louka|louce|louku|údolí','луг|лузі|долина|долині','prairie|vallée','wiese|wiesen|tal'],
 mountain:['hory|horách|horami','гори|горах','montagne|montagnes','berge|gebirge|alpen'],
 winter:['zima|zimě|zimní krajina','зима|взимку|зимовий пейзаж','hiver|paysage hivernal','winter|winterlandschaft'],
 city:['město|městě','місто|місті','ville|rue','stadt|straße'],
 room:['pokoj|pokoji|místnost','кімната|кімнаті','pièce|intérieur','zimmer|innenraum|wohnzimmer'],
 garden:['zahrada|zahradě','сад|саду','jardin','garten|gärten'],
 ocean:['pod vodou','під водою','sous l’eau|sous la mer','unter wasser|unter dem meer|meeresgrund'],
 space:['vesmír|vesmíru','космос|космосі','espace','weltall|weltraum|all'],
 paper:['sešit|sešitu','зошит|зошиті','cahier','notizbuch|heft'],
 beach:['pláž|pláži','пляж|пляжі','plage','strand|sandstrand'],
 park:['park|parku','парк|парку','parc','park|stadtpark'],
 classroom:['učebna|učebně|třídě','клас|класі','salle de classe','klassenzimmer|schulzimmer|klassenraum']
};
const extraTerms={
 "photo-fish-common-carp":["kapr|kapra|kapři|kaprem"],
 "photo-fish-northern-pike":["štika|štiku|štiky"],
 "photo-fish-european-perch":["okoun|okouna"],
 "photo-fish-wels-catfish":["sumec|sumce"],
 "photo-fish-zander":["candát|candáta"],
 "photo-fish-brown-trout":["pstruh|pstruha"],
 "photo-fish-european-eel":["úhoř|úhoře"],
 "photo-sea-seahorse":["koník"],
 "photo-sea-ray":["rejnok|rejnoka"],

 "photo-job-firefighter":["hasič","пожежник","pompier","Feuerwehrmann"],
 "photo-job-nurse":["zdravotník","медпрацівник","","Krankenpfleger"],
 "photo-job-doctor":["lékař|doktorka|doktor","лікар","docteur|docteure","Arzt"],
 "photo-job-teacher":["učitelka","учителька","instituteur|institutrice","Lehrer|Lehrerin"],
 "photo-job-railway-dispatcher":["výpravčí na nádraží","черговий по станції","agent de circulation ferroviaire","Fahrdienstleiter"],
 "photo-job-baker":["pekařka","пекарка","boulangère","Bäckerin"],
 "photo-job-chef":["kuchař","кухар","cuisinier|chef","Koch"],
 "photo-job-postal-worker":["pošťačka|poštovní doručovatel","поштар","factrice","Postbotin"],
 "photo-job-plumber":["instalatér","сантехнік","plombier","Installateur"],
 "photo-job-librarian":["knihovník","бібліотекар","","Bibliothekar"],
 "photo-job-photographer":["fotograf","фотограф","","Fotograf"],
 "photo-job-gardener":["zahradnice","садівниця","jardinière","Gärtnerin"],
 "photo-job-cycle-mechanic":["opravář kol|mechanik kol","майстер з ремонту велосипедів","mécanicien vélo","Fahrradmechaniker"],
 "photo-job-hairdresser":["kadeřnice","перукарка","coiffeuse","Friseurin"],
 "photo-job-electrician":["elektrikář","електрик","électricien","Elektriker"],
 "photo-job-bus-driver":["řidička autobusu","водійка автобуса","conductrice de bus","Busfahrerin"],
 "photo-job-shop-assistant":["prodavač","продавець","vendeur","Verkäufer"],
 "photo-job-vet":["veterinářka|zvěrolékař","ветеринарка","","Tierärztin"],
 "photo-job-builder":["stavařka|stavař|stavební dělník","будівельник","ouvrier du bâtiment","Bauarbeiter"],
 "photo-job-musician":["hudebnice|kytarista|kytaristka","музикантка","musicienne","Musikerin"],
 "photo-job-auto-mechanic":["automechanička|mechanik aut","автомеханікиня","mécanicienne automobile|garagiste","Automechanikerin|Kfz-Mechatroniker"],
 "photo-job-scientist":["vědkyně|výzkumník","науковиця|учений","chercheur|chercheuse","Wissenschaftlerin|Forscher"],
 "photo-job-hospital-nurse":["sestra|zdravotnice","медична сестра","infirmière hospitalière","Krankenschwester|Pflegefachfrau"],

 'photo-bath-toilet':['wc|záchod','туалет|wc','wc','wc|klo'],
 'photo-appliances-landline':['pevná linka|stolní telefon','домашній телефон','téléphone de maison','Festnetz'],
 'photo-appliances-smartphone':['mobil|smartphone','смартфон','smartphone','Smartphone'],
 'photo-transit-hatchback':['osobní auto|automobil','легковик|машина','automobile','Pkw'],
 'photo-services-post-office':['poštu|poště','поштове відділення','la poste','Postamt'],
 'photo-services-hospital':['nemocnici','лікарні','hôpital','Klinik'],
 'photo-dog':['pejsek|psa|psem','пес|песик','chien','hund'],
 'photo-domestic-cat':['kočička|kočku|kočkou','кішечка|кішку','chatte','kater'],
 'photo-duck':['kachna|kačenka|kachnu','качка','canard','ente'],

 frog:['žába|žábu|žábou|žáby','жаба|жабу','grenouille|grenouilles','frosch|frösche'],
 fisher:['rybář|rybáře|rybářem','рибалка|рибалку','pêcheur|pêcheuse','angler|anglerin|fischer'],
 'pond-tent':['stan|stany|stanu|stanem','намет|намети','tente|tentes','zelt|zelte'],
 'fishing-rod':['prut|rybářský prut|prutem','вудка|вудку','canne à pêche','angelrute|angel'],
 'landing-net':['podběrák|podběrákem','підсак','épuisette','kescher'],

 person:['postavu|postavou|člověk|dívka|chlapec','людина|людину|дівчина|хлопець','personne|fille|garçon|femme|homme','mensch|menschen|mädchen|junge|jungen|frau|mann|figur'],
 child:['dítětem|děti','дитину|дитиною|діти','enfant|enfants','kinder|kindern'],
 tree:['stromem|stromu|stromy','деревом|дерева|дереві','arbre|arbres','bäume|bäumen'],
 rabbit:['králíka|králíkem|králíci|zajíc','кролика|кроликом|кролики','lapin|lapins','hase|hasen'],
 cat:['kočku|kočkou|kočky','кішку|кішка|котом|кота','chatte|chats','katzen|kater'],
 dog:['psa|psem|psi|pejsek','собаку|собакою|пес|пса','chien|chiens','hunde|hunden'],
 fox:['lišku|liškou|lišky','лисицю|лисицею','renards|renarde','füchse|füchsen'],
 bird:['ptáka|ptákem|ptáci|ptáček','птаха|птахом|птахи','oiseaux','vögel|vögeln'],
 house:['domem|domu|domek','будинку|будинком|дім','maison|maisons','häuser|häusern'],
 cloud:['mrakem|mraky|oblaka','хмару|хмарою|хмари','nuages','wolken'],
 flower:['květinu|květiny|květinou|kytka','квітку|квіткою|квіти','fleurs','blumen'],
 car:['autem|auta','автомобілем|машина|машиною','voitures','autos|wagen'],
 star:['hvězdu|hvězdy','зірку|зірки','étoiles','sterne|sternen']
};
const waterSearchTags={"photo-sea-shark":["sea fish cartilaginous fish","mořské ryby paryby","морські риби хрящові риби","poissons marins poissons cartilagineux","Meeresfische Knorpelfische","peces marinos peces cartilaginosos"],"photo-sea-ray":["sea fish cartilaginous fish","mořské ryby paryby","морські риби хрящові риби","poissons marins poissons cartilagineux","Meeresfische Knorpelfische","peces marinos peces cartilaginosos"],"photo-sea-cod":["sea fish","mořské ryby","морські риби","poissons marins","Meeresfische","peces marinos"],"photo-sea-clownfish":["sea fish","mořské ryby","морські риби","poissons marins","Meeresfische","peces marinos"],"photo-sea-seahorse":["sea fish","mořské ryby","морські риби","poissons marins","Meeresfische","peces marinos"],"photo-sea-tuna":["sea fish","mořské ryby","морські риби","poissons marins","Meeresfische","peces marinos"],"photo-sea-blue-tang":["sea fish","mořské ryby","морські риби","poissons marins","Meeresfische","peces marinos"],"photo-sea-moray":["sea fish","mořské ryby","морські риби","poissons marins","Meeresfische","peces marinos"],"photo-sea-mackerel":["sea fish","mořské ryby","морські риби","poissons marins","Meeresfische","peces marinos"],"photo-sea-lionfish":["sea fish","mořské ryby","морські риби","poissons marins","Meeresfische","peces marinos"],"photo-sea-dolphin":["marine mammals","mořští savci","морські ссавці","mammifères marins","Meeressäugetiere","mamíferos marinos"],"photo-sea-humpback-whale":["marine mammals","mořští savci","морські ссавці","mammifères marins","Meeressäugetiere","mamíferos marinos"],"photo-sea-seal":["marine mammals","mořští savci","морські ссавці","mammifères marins","Meeressäugetiere","mamíferos marinos"],"photo-sea-turtle":["reptiles","plazi","плазуни","reptiles","Reptilien","reptiles"],"photo-sea-octopus":["molluscs cephalopods","měkkýši hlavonožci","молюски головоногі","mollusques céphalopodes","Weichtiere Kopffüßer","moluscos cefalópodos"],"photo-sea-squid":["molluscs cephalopods","měkkýši hlavonožci","молюски головоногі","mollusques céphalopodes","Weichtiere Kopffüßer","moluscos cefalópodos"],"photo-sea-crab":["crustaceans","korýši","ракоподібні","crustacés","Krebstiere","crustáceos"],"photo-sea-lobster":["crustaceans","korýši","ракоподібні","crustacés","Krebstiere","crustáceos"],"photo-sea-jellyfish":["cnidarians","žahavci","жалкі","cnidaires","Nesseltiere","cnidarios"],"photo-sea-starfish":["echinoderms","ostnokožci","голкошкірі","échinodermes","Stachelhäuter","equinodermos"]};
const fromLocal=list=>list?.[{cs:0,uk:1,fr:2,de:3}[uiLocale()]]?.split('|')||[];
populate();
function spans(tokens,term){
 const n=words(term);if(!n.length)return [];
 const out=[];
 for(let i=0;i+n.length<=tokens.length;i++){
  const match=n.every((v,j)=>tokens[i+j]===v||(j===n.length-1&&v.length>=3&&['en','fr','es'].includes(uiLocale())&&['s','es','x'].some(s=>tokens[i+j]===v+s)));
  if(match)out.push([i,i+n.length]);
 }
 return out;
}
const positions=['middle-center','middle-left','middle-right','bottom-left','bottom-right','top-left','top-right','bottom-center','top-center'];
const sky=new Set(['sun','moon','star','cloud','rain','snow','rainbow','bird']);
function sceneObjectTerms(kind,label,aliases){
 // Search tags group objects by season; they must not insert a whole season
 // or every person when a learner asks for one figure.
 if(seasonal?.figures[kind]){const original={person:'figure human woman man individual',child:'kid girl boy youngster',adult:'grown-up','older-person':'elderly senior','wheelchair-user':'wheelchair',friends:'companions friendship',family:'relatives',traveller:'wanderer pedestrian explorer'};return [label.toLowerCase(),kind,...(original[kind]||'').split(' ')].filter(Boolean)}
 if(seasonalKinds.has(kind))return [label.toLowerCase(),kind];
 return [label.toLowerCase(),kind,...aliases.split(' ')].filter(Boolean);
}
let wordResult=null;
function showWordResult(){
 if(!wordResult)return;
 if(wordResult==='empty'){result.textContent=message(
  'Write an idea first, or add objects yourself.','Nejdřív napiš nápad nebo přidej objekty přímo z galerie.',
  'Спочатку напиши ідею або додай об’єкти з галереї.','Écris d’abord une idée ou ajoute toi-même des objets.','Schreib zuerst eine Idee auf oder füge selbst Objekte hinzu.','Primero escribe una idea o añade objetos tú mismo.');return}
 if(wordResult==='none'){result.textContent=message(
  'No matching picture elements yet. Keep your idea in words, search the library or add your own marks.',
  'Z popisu se nepodařilo najít žádné objekty ani pozadí. Zkus jiná slova nebo přidej něco z galerie.',
  'Не вдалося знайти об’єкти чи тло за описом. Спробуй інші слова або додай щось із галереї.',
  'Aucun objet ni décor reconnu. Essaie d’autres mots ou ajoute des éléments de la galerie.','Keine passenden Objekte oder Hintergründe erkannt. Probiere andere Wörter oder füge etwas aus der Galerie hinzu.','No se han encontrado objetos ni fondos. Prueba otras palabras o añade algo de la galería.');return}
 const {scene,ids}=wordResult;
 const added=[...(scene?[tfTranslate(sceneNames[scene]||scene)]:[]),...ids.map(objectLabel)].join(', ');
 result.textContent=newLocale()?tfTranslate('Added: {items}. This tool recognises keywords; it does not generate an image. You can move the pieces or add your own.',{items:added}):message(
  'Added: '+added+'. This tool recognises keywords; it does not generate an image. You can move the pieces or add your own.',
  'Přidáno: '+added+'. Nástroj rozpoznává klíčová slova, negeneruje obrázek. Objekty můžeš přesunout nebo doplnit.',
  'Додано: '+added+'. Інструмент розпізнає ключові слова, а не генерує зображення. Об’єкти можна перемістити або доповнити.',
  'Ajout : '+added+'. L’outil reconnaît des mots-clés, il ne génère pas d’image. Tu peux déplacer les objets ou en ajouter.',
  'Hinzugefügt: '+added+'. Das Werkzeug erkennt Schlüsselwörter und erzeugt kein neues Bild. Du kannst die Objekte verschieben oder eigene hinzufügen.',
  'Elementos añadidos: '+added+'. Esta herramienta reconoce palabras clave; no genera imágenes. Puedes mover los objetos o añadir otros.'
 );
}
function buildFromWords(){
 const t=input.value.trim();if(!t){wordResult='empty';showWordResult();return}
 const tokens=words(t);
 const scene=[...new Set([...Object.keys(photo.scenes),...Object.keys(sceneWords),...Object.keys(sceneTerms)])].find(k=>
  [...(photoSceneWords[k]||[]),...(sceneWords[k]||'').split(' '),...fromLocal(sceneTerms[k]),...fromSpanish(esSceneTerms[k]),...newTerms('ThinkFreelyNewSceneTerms',k)].some(w=>spans(tokens,w).length)
 );
 const matches=[];
 for(const [kind,label,,aliases] of Object.values(groups).flat()){
  const pondAliases={ 'pond-tent':['tent'], 'fishing-rod':['rod'], 'landing-net':['landing net'] };
  const terms=[...sceneObjectTerms(kind,label,aliases),...(pondAliases[kind]||[]),objectLabel(kind),...fromLocal(extraTerms[kind]),...fromSpanish(esObjectTerms[kind]),...newTerms('ThinkFreelyNewObjectTerms',kind)];
  for(const term of new Set(terms))for(const [start,end] of spans(tokens,term))matches.push({kind,start,end});
 }
 // Prefer the longest mention at a location (e.g. "snow cloud" over "cloud").
 // Catalogue order breaks ties between a general item and a seasonal duplicate.
 const claimed=new Set(),found=new Set();
 matches.sort((a,b)=>(b.end-b.start)-(a.end-a.start)||a.start-b.start);
 for(const {kind,start,end} of matches){
  if(found.has(kind)||tokens.slice(start,end).some((_,j)=>claimed.has(start+j)))continue;
  found.add(kind);
  for(let i=start;i<end;i++)claimed.add(i);
 }
 if(!scene&&!found.size){wordResult='none';showWordResult();return}
 const ids=[...found];
 const placed=ids.map((kind,i)=>({kind,position:sky.has(kind)?['top-right','top-left','top-center'][i%3]:positions[i%positions.length]}));
 const has=terms=>terms.some(term=>spans(tokens,term).length);
 if(placed.length>1&&has(['under','beneath','below','pod','під','sous','unter','unterhalb','debajo de','bajo'])){placed[0].position='bottom-center';placed[1].position='middle-center'}
 if(placed.length>1&&has(['beside','next to','alongside','vedle','поруч','à côté de','neben','al lado de','junto a'])){placed[0].position='middle-left';placed[1].position='middle-center'}
 change(()=>{if(scene){state.scene=scene;delete state.reference}state.objects.push(...placed)},'Scene elements added. Undo restores your previous canvas.');
 $('visualNote').value=t;wordResult={scene,ids};showWordResult();
}
document.addEventListener('thinkfreely:interface-language',showWordResult);
wordField.append(input,B('Build a scene',buildFromWords),result);
$('createPanel').append(wordField);
const useWords=B('Use words',()=>{panel('createPanel');input.focus()});$('backgroundToggle').before(useWords);

// Real-life creative exchange, no accounts or automatic upload.
$('shareToggle').textContent='Share & continue';$('shareWords').checked=false;
const exchange=E('section',{class:'exchange','aria-labelledby':'exchangeTitle'});
exchange.append(E('h3',{id:'exchangeTitle'},'Create with someone'),E('p',{},'Invite a classmate, friend, parent, caregiver or teacher. Share a picture without its story, or share words or audio instead. Ask what they imagine, listen, and develop the idea together. No right answer. You decide what to keep.'));
const act=E('div',{class:'exchangeActions'});
act.append(B('Share picture only',()=>{$('sharePic').checked=true;$('shareWords').checked=false;$('shareVoice').checked=false;$('share').click()}),B('Share words only',()=>{$('sharePic').checked=false;$('shareWords').checked=true;$('shareVoice').checked=false;$('share').click()}),B('Share audio only',()=>{if(!audioBlob){$('shareStatus').textContent='Record or add audio first.';return}$('sharePic').checked=false;$('shareWords').checked=false;$('shareVoice').checked=true;$('share').click()}));
exchange.append(act);
const imp=E('input',{type:'file',accept:'image/png,image/jpeg,image/webp',hidden:''}),impStatus=E('p',{role:'status',class:'muted'});
const impBtn=B('Open someone’s picture',()=>imp.click());exchange.append(impBtn,imp,impStatus);
imp.onchange=async()=>{let file=imp.files[0];imp.value='';if(!file)return;if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>15*1024*1024){impStatus.textContent='Choose a PNG, JPEG or WebP under 15 MB.';return}try{const url=URL.createObjectURL(file),img=new Image();try{await new Promise((ok,no)=>{img.onload=ok;img.onerror=no;img.src=url});let c=document.createElement('canvas'),scale=Math.min(1,960/img.width,720/img.height);c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));c.getContext('2d').drawImage(img,0,0,c.width,c.height);let data=c.toDataURL('image/png');let ready=new Image();await new Promise((ok,no)=>{ready.onload=ok;ready.onerror=no;ready.src=data});images.set(data,ready);change(()=>{state={scene:'blank',reference:data,objects:[],strokes:[]}},'Shared picture opened. Undo restores your previous canvas.');impStatus.textContent='Create a new interpretation. The original file is unchanged.';panel('createPanel')}finally{URL.revokeObjectURL(url)}}catch(e){impStatus.textContent='Unable to open this picture.'}};
// Built-in pictures only. This never loads a URL supplied by the user.
window.ThinkFreelyStarterReference=async function(key){
 const hasWork=()=>past.length||future.length||current||state.scene!=='blank'||state.reference||state.objects.length||state.strokes.length||state.boardItems?.length||window.ThinkFreelyPDF?.hasDocuments();
 if(key==='household-budget'){
  if(hasWork())return false;
  const image=new Image();
  await new Promise((ok,no)=>{image.onload=ok;image.onerror=no;image.src='assets/examples/household-budget-board.svg'});
  const canvas=document.createElement('canvas');
  canvas.width=960;canvas.height=720;
  canvas.getContext('2d').drawImage(image,0,0);
  const data=canvas.toDataURL('image/png'), ready=new Image();
  await new Promise((ok,no)=>{ready.onload=ok;ready.onerror=no;ready.src=data});
  if(hasWork())return false;
  images.set(data,ready);
  change(()=>{state.format='classic';state.reference=data;});
  setMode('pen');return true;
 }
 if(key==='triangle'){
  if(hasWork())return false;
  change(()=>{
   state.format='classic';
   state.strokes=[{mode:'pen',color:'#253c42',size:8,points:[[480,260],[590,450],[370,450],[480,260]]}];
  });
  setMode('pen');return true;
 }
 if(key==='game-english'){
  if(hasWork())return false;
  const {map,items}=await window.ThinkFreelyGameEnglish.load();
  await Promise.all(items.map(item=>window.ThinkFreelyBoard.readyImage(item.data)));
  if(hasWork())return false;
  images.set(map.data,map.image);
  change(()=>{state.format='classic';state.reference=map.data;state.boardItems=items;});
  setMode('boardMove');return true;
 }
 if(window.ThinkFreelyScience?.has(key)){
  if(hasWork())return false;
  const {data,image}=await window.ThinkFreelyScience.background(key);
  if(hasWork())return false;
  images.set(data,image);
  change(()=>{state.format='classic';state.reference=data;});
  setMode('pen');return true;
 }
 if(key==='atmosphere'){
  if(hasWork())return false;
  const activity=window.ThinkFreelyAtmosphere;
  const {data,image}=await activity.background();
  if(hasWork())return false;
  images.set(data,image);
  change(()=>{state.format='classic';state.reference=data;state.boardItems=activity.buildItems();});
  setMode('boardMove');return true;
 }
 if(key==='solar-system'){
  if(hasWork())return false;
  change(()=>{
   state.scene='photo-deep-space';
   state.objects=[
    {kind:'photo-space-sun',x:101,y:553,scale:1.55},
    {kind:'photo-space-mars',x:296,y:193,scale:1.43},
    {kind:'photo-space-neptune',x:473,y:193,scale:1.1},
    {kind:'photo-space-venus',x:650,y:193,scale:1.36},
    {kind:'photo-space-saturn',x:818,y:193,scale:1.12},
    {kind:'photo-space-earth',x:296,y:372,scale:1.2},
    {kind:'photo-space-jupiter',x:473,y:372,scale:1.04},
    {kind:'photo-space-mercury',x:650,y:372,scale:1.4},
    {kind:'photo-space-uranus',x:818,y:372,scale:1.04}
   ];
  });
  setColour('#f4f3ef');setMode('boardMove');cat.value='Space & astronomy';search.value='';populate();return true;
 }
 if(key==='soup'){
  if(hasWork())return false;
  change(()=>{
   state.scene='photo-kitchen';
   state.objects=[
    {kind:'photo-produce-open-pot',x:479,y:595,scale:1.75},
    {kind:'photo-food-whole-carrot',x:161,y:573,scale:1.26},
    {kind:'photo-produce-potato',x:213,y:645,scale:1.03},
    {kind:'photo-produce-root-parsley',x:279,y:576,scale:1.04},
    {kind:'photo-produce-leek',x:755,y:577,scale:1.06,rotation:26},
    {kind:'photo-produce-dill',x:826,y:626,scale:1.02,rotation:-19},
    {kind:'photo-produce-lovage',x:696,y:656,scale:1.14,rotation:16}
   ];
  });
  setMode('boardMove');cat.value='Fruit & vegetables';search.value='';populate();return true;
 }
 if(key==='clinic'){
  if(hasWork())return false;
  change(()=>{
   state.scene='photo-doctor-office';
   state.objects=[
    {kind:'photo-clinic-person-nurse',x:570,y:253,scale:1.27},
    {kind:'photo-clinic-blood-pressure',x:823,y:249,scale:0.63},
    {kind:'photo-clinic-kit',x:462,y:382,scale:0.74},
    {kind:'photo-clinic-scales',x:101,y:552,scale:1.92},
    {kind:'photo-clinic-person-doctor',x:332,y:441,scale:2.14},
    {kind:'photo-clinic-person-child',x:667,y:454,scale:2.34,flippedX:true},
    {kind:'photo-clinic-mask',x:661,y:280,scale:0.64},
   ];
  });
  setMode('boardMove');cat.value='At the doctor’s';search.value='';populate();panel('createPanel');return true;
 }
 if(key==='market'){
  if(hasWork())return false;
  change(()=>{
   state.scene='photo-medieval-market';
   state.objects=[
    {kind:'photo-history-person-market-apprentice',x:300,y:368,scale:0.69},
    {kind:'photo-history-person-market-musician',x:616,y:416,scale:0.87},
    {kind:'photo-history-person-market-seller',x:181,y:467,scale:1.2},
    {kind:'photo-history-person-market-girl',x:450,y:504,scale:1.38},
    {kind:'photo-history-person-potter',x:804,y:502,scale:1.4},
   ];
  });
  setMode('boardMove');return true;
 }
 if(key==='ocean'){
  if(hasWork())return false;
  // Treat the diagram sizes as illustration, not scale. All five pieces remain editable.
  change(()=>{
   state.scene='photo-open-ocean';
   state.objects=[
    {kind:'photo-sea-dolphin',x:205,y:194,scale:1.04},
    {kind:'photo-cell-phage',x:445,y:216,scale:.91,rotation:180},
    {kind:'photo-sea-lionfish',x:701,y:248,scale:1.46},
    {kind:'photo-anatomy-skeleton',x:186,y:450,scale:.60,rotation:111},
    {kind:'photo-sea-ray',x:615,y:559,scale:2.08}
   ];
  });
  setMode('boardMove');return true;
 }
 const isDog=key==='talking-dog';
 if(!isDog&&!['winter','spring','summer','autumn','classroom','bedroom','see-think-wonder','object-remix'].includes(key))throw Error('Unknown example');
 if(isDog&&hasWork())return false;
 if(key==='object-remix'&&hasWork())return false;
 const result=await fetch(isDog?'assets/examples/talking-dog-comic-art.webp':'assets/examples/'+key+'-board.webp'+(key==='see-think-wonder'?'?v=2':['summer','autumn'].includes(key)?'?v=natural-scenes-1':''));
 if(!result.ok)throw Error('Example unavailable');
 const blob=await result.blob();
 const data=await new Promise((ok,no)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=no;reader.readAsDataURL(blob)});
 if(isDog){
  await window.ThinkFreelyBoard.readyImage(data);
  if(hasWork())return false;
  const title=message('When the dog speaks','Když pes promluví','Коли пес заговорив','Quand le chien parle','Wenn der Hund spricht','Cuando el perro habla');
  change(()=>{state.format='classic';state.boardItems=[
   {type:'image',data,label:title,x:480,y:360,width:900,ratio:2/3,layer:'photo-base'},
   {type:'text',bubble:'speech',text:'Hey, it’s too hot\nin here. How ’bout\nopening the window?',x:252,y:147,size:32,color:'#253c42'},
   {type:'text',bubble:'thought',text:'What? Is he really\ntalking to me?',x:679,y:137,size:32,color:'#253c42'}
  ];});
  setMode('boardMove');return true;
 }
 const img=new Image();
 await new Promise((ok,no)=>{img.onload=ok;img.onerror=no;img.src=data});
 // Do not change a board the learner already started while the image loaded.
 if(hasWork())return false;
 images.set(data,img);
 change(()=>{state.reference=data});
 if(key==='object-remix')setMode('pen');
 return true;
};
const reply=B('Continue with words or voice',()=>{panel('storyPanel');$('story').focus()});exchange.append(reply,E('p',{},'You can also talk in person or exchange a message. The other person does not need this app.'));
$('sharePanel').insertBefore(exchange,$('sharePanel').querySelector('details'));
update();
function openCellGuide(){
 const topic=location.hash==='#cell-basics'?cellGroup:location.hash==='#human-anatomy'?'Human body':location.hash==='#history-people'?'Historical people':location.hash==='#doctor-office'?'At the doctor’s':location.hash==='#sports-movement'?'Sports & movement':location.hash==='#fruit-vegetables'?'Fruit & vegetables':location.hash==='#space-astronomy'?'Space & astronomy':location.hash==='#dress-up'?'Dress a character':'';
 if(!topic)return;
 cat.value=topic;search.value='';
 populate();panel('createPanel');if(topic===cellGroup)cellComparison.open=true;
 requestAnimationFrame(()=>cat.scrollIntoView({block:'nearest'}));
}
window.addEventListener('hashchange',openCellGuide);
if(document.readyState==='loading')window.addEventListener('DOMContentLoaded',openCellGuide,{once:true});
else openCellGuide();

})();
// The public link opens only the map chooser; it does not share or overwrite any board.
if(new URL(location.href).searchParams.get('maps')==='1'){
 window.addEventListener('DOMContentLoaded',()=>{
  $('school-maps').open=true;
  panel('backgroundPanel');
  $('school-maps').querySelector('summary').focus();
 },{once:true});
}
