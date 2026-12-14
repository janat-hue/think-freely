/* Guided science pictures. No external images, tracking or collection. */
(()=>{
'use strict';
const ids=['water-cycle','greenhouse-effect'], has=id=>ids.includes(id);
const copy={
cs:{
 menu:'Hotové obrázky a úkoly: voda a Země',open:'Otevřít obrázek na samostatné tabuli', check:'Až to zkusíš: vysvětlení', connections:'Jak Země „dýchá“ a co ji chrání?', draw:'Přejít k obrázku na tabuli',failed:'Obrázek se nepodařilo vložit. Nahoře si ho můžeš prohlédnout nebo ho otevřít na samostatné tabuli.',
 'water-cycle':[
 'Koloběh vody: kam zmizela louže?',
 'Slunce, jezero a dva mraky. Šipka 1 stoupá od jezera, 2 je u mraku, 3 míří s deštěm k zemi a 4 vede po řece zpět k jezeru.',
 'Ráno byla na dvoře louže. Odpoledne už tam není. Kam se voda poděla a proč?',
 ['Najdi šipku, která ukazuje vodu na cestě do vzduchu.','Představ si, že jsi kapka. Dokresli nebo popiš jednu cestu, kterou se dostaneš zpátky do jezera.','Doplň nebo řekni: Voda z louže se ___, protože ___.'],
 ['Voda nezmizela. Část se vypařila: z kapalné vody se stala neviditelná vodní pára. Když slunce vodu ohřívá, vypařuje se obvykle rychleji. Na nezpevněném povrchu se část vody může vsáknout do půdy.','1 Vypařování · 2 Kondenzace: pára v chladnějším vzduchu tvoří drobné kapky; v oblacích bývají také ledové krystalky. · 3 Srážky · 4 Voda odtéká po povrchu nebo se vsakuje.']],
 'greenhouse-effect':[
 'Skleníkový efekt: od rajčat k Zemi',
 'Vlevo slunce ohřívá zavřený skleník s rajčaty. Vpravo slunce ohřívá povrch Země. Červené šipky ukazují, že část tepelného záření uniká do vesmíru a část se z atmosféry vrací k povrchu.',
 'Představ si, že ve skleníku pěstuješ rajčata. Co potřebují, aby rostla a měla plody?',
 ['Vyber, co jim pomůže: světlo, voda, vzduch, živiny, vhodná teplota. Vysvětli jednu volbu. Jak se pyl dostane v zavřeném skleníku na správné místo v květu?','Předpověz, co se stane s teplotou, když otevřeš dveře a venku je chladněji. Nakresli nebo popiš, kudy se pohne vzduch.','Srovnej oba obrázky: co dělají stěny skleníku a co dělají skleníkové plyny?'],
 ['Ve skleníku stěny a střecha brání tomu, aby se teplý vzduch rychle mísil s chladnějším venkovním vzduchem. Proto pomáhá větrat, když je uvnitř moc horko.','Země skleněnou střechu nemá. Slunce ohřeje povrch a ten vysílá neviditelné tepelné záření. Skleníkové plyny pohltí jeho část a vyzáří ji různými směry, i zpět k povrchu. Část energie pořád uniká do vesmíru.']],
 parallels:[
 ['Jak Země „dýchá“?','Země nemá plíce. Les ale s okolím vyměňuje plyny: na světle rostliny při fotosyntéze spotřebovávají oxid uhličitý a uvolňují kyslík. Samy také dýchají ve dne i v noci.'],
 ['Co ji chrání?','Ozonová vrstva je jako slunečník: zachytí velkou část škodlivého UV záření. To není totéž jako skleníkový efekt, který se týká tepelného záření ze Země.'],
 ['Co jí škodí?','Přirozený skleníkový efekt pomáhá udržet Zemi obyvatelnou. Když spalováním uhlí, ropy a plynu přidáváme do vzduchu další oxid uhličitý, účinek zesiluje a Země se otepluje. Co by to mohlo znamenat pro zahradu během horkého a suchého léta?']]
},
en:{
 menu:'Ready-made science pictures: water and Earth',open:'Open the picture on a separate board',check:'After you try: the explanation',connections:'How does Earth “breathe” and what protects it?',draw:'Go to the picture on the board',failed:'The picture could not be placed on the board. See it above or open it on a separate board.',
 'water-cycle':[
 'The water cycle: where did the puddle go?','A lake, the Sun and two clouds. Arrow 1 rises from the lake, 2 is by a cloud, 3 falls with the rain and 4 follows the river back to the lake.',
 'A puddle was here after the rain. By the afternoon it was gone. Where did the water go, and why?',
 ['Find the arrow that shows water moving into the air.','Imagine you are a drop. Draw or describe one route back to the lake.','Finish: The water from the puddle ___ because ___.'],
 ['The water didn’t disappear. Some evaporated: liquid water became invisible water vapour. Warmth usually makes it evaporate faster. Some can also soak into the soil.','1 Evaporation · 2 Condensation: water vapour cools and tiny droplets form; clouds may also contain ice crystals. · 3 Precipitation · 4 Water runs off or soaks into the ground.']],
 'greenhouse-effect':[
 'The greenhouse effect: from tomatoes to Earth','Left: sunlight warms a closed greenhouse. Right: sunlight warms the ground; some heat radiation reaches space and some is sent back towards the surface.',
 'Imagine you are growing tomatoes. What do they need to grow and bear fruit?',
 ['Pick what helps: light, water, air, nutrients and a suitable temperature. Explain one choice. How might pollen move inside a closed greenhouse?','Predict what happens to the temperature if you open the door and it is cooler outside. Draw or describe how the air moves.','Compare the pictures: what do the glass walls do? What do greenhouse gases do?'],
 ['The walls and roof slow down the mixing of warm inside air with cooler outside air. Opening the door helps if it gets too hot.','Earth has no glass roof. Sunlight warms the ground, which gives off invisible heat radiation. Greenhouse gases absorb some and send it in different directions, including back toward the surface. Some energy still escapes to space.']],
 parallels:[
 ['How does Earth “breathe”?','Earth has no lungs. A forest exchanges gases with the air: in light, plants use carbon dioxide to make food and release oxygen. They also respire day and night.'],
 ['What protects it?','The ozone layer works a bit like a sunshade: it absorbs much harmful UV. That is different from the greenhouse effect, which concerns heat radiation from Earth.'],
 ['What harms it?','The natural greenhouse effect helps keep Earth habitable. Burning coal, oil and gas adds carbon dioxide and strengthens it, warming Earth. What might this mean for a garden during a hot, dry summer?']]
},
uk:{
 menu:'Готові малюнки й завдання: вода та Земля',open:'Відкрити малюнок на окремій дошці',check:'Після спроби: пояснення',connections:'Як Земля «дихає» і що її захищає?',draw:'Перейти до малюнка на дошці',failed:'Не вдалося додати малюнок на дошку. Подивися на нього вище або відкрий на окремій дошці.',
 'water-cycle':[
 'Кругообіг води: куди поділася калюжа?','Озеро, Сонце й дві хмари. Стрілка 1 іде від озера вгору, 2 біля хмари, 3 вниз із дощем, а 4 уздовж річки до озера.',
 'Після дощу тут була калюжа. По обіді її вже не було. Куди поділася вода й чому?',
 ['Знайди стрілку, яка показує, як вода потрапляє в повітря.','Уяви, що ти краплинка. Намалюй або опиши один шлях назад до озера.','Доповни: Вода з калюжі ___, тому що ___.'],
 ['Вода не зникла. Частина випарувалася: рідка вода перетворилася на невидиму водяну пару. У теплі вода зазвичай випаровується швидше. Частина води також може просочитися в ґрунт.','1 Випаровування · 2 Конденсація: пара охолоджується й утворює краплинки; у хмарах бувають і кристали льоду. · 3 Опади · 4 Вода стікає або просочується в ґрунт.']],
 'greenhouse-effect':[
 'Парниковий ефект: від помідорів до Землі','Ліворуч Сонце нагріває теплицю. Праворуч воно нагріває поверхню Землі. Частина теплового випромінювання виходить у космос, а частина повертається до поверхні.',
 'Уяви, що ти вирощуєш помідори. Що їм потрібно, щоб рости й давати плоди?',
 ['Обери, що допомагає: світло, вода, повітря, поживні речовини, відповідна температура. Поясни один вибір. Як пилок може переміщатися в закритій теплиці?','Що станеться з температурою, якщо відчинити двері, а надворі прохолодніше? Намалюй або опиши, куди рухатиметься повітря.','Порівняй малюнки: що роблять скляні стіни й що роблять парникові гази?'],
 ['Стіни й дах теплиці не дають теплому повітрю швидко змішатися з холоднішим повітрям зовні. Якщо всередині спекотно, можна відчинити двері.','У Землі немає скляного даху. Сонце нагріває поверхню, і та випромінює невидиме тепло. Парникові гази поглинають частину цього випромінювання й віддають його в різних напрямках, зокрема назад до поверхні. Частина енергії все одно виходить у космос.']],
 parallels:[
 ['Як Земля «дихає»?','Земля не має легень. Ліс обмінюється газами з повітрям: на світлі рослини під час фотосинтезу поглинають вуглекислий газ і виділяють кисень. Вони також дихають удень і вночі.'],
 ['Що її захищає?','Озоновий шар, як парасоля від Сонця, поглинає значну частину шкідливого ультрафіолету. Це не те саме, що парниковий ефект, який пов’язаний із тепловим випромінюванням Землі.'],
 ['Що їй шкодить?','Природний парниковий ефект допомагає зберігати придатну для життя температуру. Спалюючи вугілля, нафту й газ, ми додаємо вуглекислий газ і посилюємо цей ефект: Земля нагрівається. Що це може означати для саду в спекотне, сухе літо?']]
}
};
const language=()=>Object.hasOwn(copy,document.documentElement.lang)?document.documentElement.lang:'en';
const src=(id,lang)=>id==='water-cycle'?'assets/examples/water-cycle-board.svg':'assets/examples/greenhouse-effect-board-'+lang+'.svg';
function el(tag,text){const n=document.createElement(tag);if(text)n.textContent=text;return n;}
function load(url){return new Promise((ok,no)=>{const image=new Image();image.onload=()=>ok(image);image.onerror=no;image.src=url;});}
async function background(id){
 if(!has(id))throw new Error('Unknown science picture');
 const source=await load(src(id,language())),c=el('canvas');c.width=960;c.height=720;
 const ctx=c.getContext('2d'),scale=Math.min(c.width/source.width,c.height/source.height);
 ctx.fillStyle='#fffcf5';ctx.fillRect(0,0,c.width,c.height);
 ctx.drawImage(source,(c.width-source.width*scale)/2,(c.height-source.height*scale)/2,source.width*scale,source.height*scale);
 const data=c.toDataURL('image/png');return {data,image:await load(data)};
}
window.ThinkFreelyScience=Object.freeze({has,background});
const q=new URLSearchParams(location.search),requested=q.get('example');
const section=document.getElementById('science-starters'),body=document.getElementById('science-starter-body');
const active=has(requested);
let state='waiting';
function card(id,lang,c,showAll){
 const [title,alt,lead,tasks,answers]=c[id];
 const a=el('section');a.className='science-starter-card';a.lang=lang;
 const h=el('h3',title);h.id='science-title-'+id;a.setAttribute('aria-labelledby',h.id);a.append(h);
 if(!showAll||state==='failed'){const image=el('img');image.alt=alt;image.loading='lazy';image.width=id==='water-cycle'?1200:1000;image.height=id==='water-cycle'?720:650;image.src=src(id,lang);a.append(image);}
 a.append(el('p',lead));
 const list=el('ol');list.append(...tasks.map(t=>el('li',t)));a.append(list);
 const details=el('details');details.dataset.scienceToggle=id;
 details.append(el('summary',c.check),...answers.map(t=>el('p',t)));a.append(details);
 if(id==='greenhouse-effect'){
  const parallels=el('details');parallels.dataset.scienceToggle='parallels';
  parallels.append(el('summary',c.connections));
  for(const [heading,body] of c.parallels){const p=el('p');p.append(el('strong',heading),document.createTextNode(' '+body));parallels.append(p);}
  a.append(parallels);
 }
 if(showAll){
  const read=el('details');read.dataset.scienceToggle='picture';
  read.append(el('summary',lang==='cs'?'Popis obrázku':lang==='uk'?'Опис малюнка':'Picture description'),el('p',alt));a.append(read);
 }
 const link=el('a',showAll&&state==='ready'?c.draw:c.open);link.className='science-link';
 if(showAll&&state==='ready')link.href='#art';
 else{
  const url=new URL('.',location.href);url.searchParams.set('lang',document.documentElement.lang);url.searchParams.set('example',id);
  url.hash='science-starters';link.href=url.href;
  link.target='_blank';link.rel='noopener';
 }
 a.append(link);
 if(showAll&&state==='failed'){const p=el('p',c.failed);p.setAttribute('role','status');a.append(p);}
 return a;
}
function render(){
 const lang=language(),c=copy[lang],previous=[...body.querySelectorAll('details[open]')].map(e=>e.dataset.scienceToggle);
 section.querySelector('summary').textContent=c.menu;section.lang=lang;
 body.replaceChildren(...(active?[card(requested,lang,c,true)]:ids.map(id=>card(id,lang,c,false))));
 for(const e of body.querySelectorAll('details'))e.open=previous.includes(e.dataset.scienceToggle);
 section.hidden=false;
}
render();
if(active||location.hash==='#science-starters')section.open=true;
window.addEventListener('hashchange',()=>{if(location.hash==='#science-starters')section.open=true;});
document.addEventListener('thinkfreely:interface-language',render);
window.addEventListener('DOMContentLoaded',async()=>{
 if(!active)return;
 try{state=await window.ThinkFreelyStarterReference(requested)?'ready':'failed';}
 catch{state='failed';}
 render();
 if(location.hash==='#science-starters')requestAnimationFrame(()=>section.scrollIntoView({block:'start'}));
});
})();
