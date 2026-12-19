/* Guided science pictures. No external images, tracking or collection. */
(()=>{
'use strict';
const ids=['water-cycle','greenhouse-effect'], has=id=>ids.includes(id);
const copy={
sk:{
 lesson:'Otvoriť celú lekciu',check:'Keď to skúsiš: vysvetlenie',connections:'Ako Zem „dýcha“ a čo ju chráni?',draw:'Prejsť na obrázok na tabuli',
 'water-cycle':[
 'Kolobeh vody: kam zmizla mláka?',
 'Slnko, jazero a dva oblaky. Šípka 1 stúpa od jazera, 2 je pri oblaku, 3 smeruje s dažďom k zemi a 4 vedie po rieke späť do jazera.',
 'Ráno bola na dvore mláka. Popoludní tam už nie je. Kam sa voda podela a prečo?',
 ['Nájdi šípku, ktorá ukazuje vodu na ceste do vzduchu.','Predstav si, že si kvapka. Dokresli alebo opíš jednu cestu späť do jazera.','Doplň alebo povedz: Voda z mláky sa ___, pretože ___.'],
 ['Voda nezmizla. Časť sa vyparila: z kvapalnej vody vznikla neviditeľná vodná para. Keď slnko vodu zohrieva, zvyčajne sa vyparuje rýchlejšie. Na nespevnenom povrchu sa časť vody môže vsiaknuť do pôdy.','1 Vyparovanie · 2 Kondenzácia: z pary v chladnejšom vzduchu vznikajú drobné kvapky; v oblakoch bývajú aj ľadové kryštáliky. · 3 Zrážky · 4 Voda odteká po povrchu alebo sa vsakuje.']],
 'greenhouse-effect':[
 'Skleníkový efekt: od paradajok k Zemi',
 'Vľavo slnko zohrieva zatvorený skleník s paradajkami. Vpravo slnko zohrieva povrch Zeme. Červené šípky ukazujú, že časť tepelného žiarenia uniká do vesmíru a časť sa z atmosféry vracia k povrchu.',
 'Predstav si, že v skleníku pestuješ paradajky. Čo potrebujú, aby rástli a mali plody?',
 ['Vyber, čo im pomôže: svetlo, voda, vzduch, živiny, vhodná teplota. Vysvetli jednu voľbu. Ako sa peľ dostane v zatvorenom skleníku na správne miesto v kvete?','Predpovedz, čo sa stane s teplotou, keď otvoríš dvere a vonku je chladnejšie. Nakresli alebo opíš, kadiaľ bude prúdiť vzduch.','Porovnaj obrázky: ako pôsobia steny skleníka a ako pôsobia skleníkové plyny?'],
 ['Steny a strecha skleníka spomaľujú miešanie teplého vzduchu s chladnejším vzduchom vonku. Preto treba vyvetrať, keď je vnútri príliš horúco.','Zem nemá sklenenú strechu. Slnko zohreje povrch a ten vyžaruje neviditeľné tepelné žiarenie. Skleníkové plyny časť tohto žiarenia pohltia a vyžiaria rôznymi smermi, aj späť k povrchu. Časť energie naďalej uniká do vesmíru.']],
 parallels:[
 ['Ako Zem „dýcha“?','Zem nemá pľúca. Les si však s okolím vymieňa plyny: na svetle rastliny pri fotosyntéze spotrebúvajú oxid uhličitý a uvoľňujú kyslík. Samy pritom dýchajú cez deň aj v noci.'],
 ['Čo ju chráni?','Ozónová vrstva je ako slnečník: zachytí veľkú časť škodlivého UV žiarenia. To nie je to isté ako skleníkový efekt, ktorý súvisí s tepelným žiarením zo Zeme.'],
 ['Čo jej škodí?','Prirodzený skleníkový efekt pomáha udržať Zem obývateľnú. Pri spaľovaní uhlia, ropy a plynu pridávame do ovzdušia viac oxidu uhličitého. Skleníkový efekt sa tým zosilňuje a Zem sa otepľuje. Čo by to mohlo znamenať pre záhradu počas horúceho a suchého leta?']]
},
cs:{
 lesson:'Otevřít celou lekci',check:'Až to zkusíš: vysvětlení', connections:'Jak Země „dýchá“ a co ji chrání?', draw:'Přejít k obrázku na tabuli',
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
 lesson:'Open the full lesson',check:'After you try: the explanation',connections:'How does Earth “breathe” and what protects it?',draw:'Go to the picture on the board',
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
de:{
 lesson:'Ganze Aktivität öffnen',check:'Nach dem Ausprobieren: die Erklärung',connections:'Wie „atmet“ die Erde, und was schützt sie?',draw:'Zum Bild auf der Tafel',
 'water-cycle':[
 'Der Wasserkreislauf: Wohin ist die Pfütze verschwunden?',
 'Ein See, die Sonne und zwei Wolken. Pfeil 1 führt vom See nach oben. Pfeil 2 steht an der Wolke, Pfeil 3 führt mit dem Regen zum Boden und Pfeil 4 am Fluss entlang zurück zum See.',
 'Morgens war auf dem Hof eine Pfütze. Nachmittags war sie weg. Wohin ist das Wasser verschwunden und warum?',
 ['Finde den Pfeil, der zeigt, wie Wasser in die Luft gelangt.','Stell dir vor, du bist ein Wassertropfen. Zeichne oder beschreibe einen Weg zurück in den See.','Ergänze: Das Wasser aus der Pfütze ist …, weil …'],
 ['Das Wasser ist nicht weg. Ein Teil ist verdunstet: Aus flüssigem Wasser wurde unsichtbarer Wasserdampf. Wärme beschleunigt meist die Verdunstung. Auf unbefestigtem Boden kann ein Teil auch versickern.','1 Verdunstung · 2 Kondensation: Wasserdampf kühlt ab, winzige Tropfen entstehen. Wolken können auch Eiskristalle enthalten. · 3 Niederschlag · 4 Wasser fließt oberirdisch ab oder versickert.']],
 'greenhouse-effect':[
 'Der Treibhauseffekt: von den Tomaten zur Erde',
 'Links erwärmt die Sonne ein geschlossenes Gewächshaus mit Tomaten. Rechts erwärmt sie die Erdoberfläche. Rote Pfeile zeigen: Ein Teil der Wärmestrahlung entweicht ins All, ein Teil gelangt aus der Atmosphäre zurück zur Erdoberfläche.',
 'Stell dir vor, du ziehst Tomaten im Gewächshaus. Was brauchen sie, damit sie wachsen und Früchte tragen?',
 ['Wähle aus, was ihnen hilft: Licht, Wasser, Luft, Nährstoffe und eine passende Temperatur. Begründe eine Wahl. Wie könnte der Pollen im geschlossenen Gewächshaus an die richtige Stelle in der Blüte gelangen?','Was passiert mit der Temperatur, wenn du die Tür öffnest und es draußen kühler ist? Zeichne oder beschreibe, wohin die Luft strömt.','Vergleiche die Bilder: Was bewirken die Wände des Gewächshauses? Was bewirken die Treibhausgase?'],
 ['Wände und Dach bremsen die Vermischung von warmer Innenluft und kühlerer Außenluft. Wenn es drinnen zu warm wird, hilft Lüften.','Die Erde hat kein Glasdach. Sonnenlicht wärmt die Oberfläche. Sie gibt unsichtbare Wärmestrahlung ab. Treibhausgase nehmen einen Teil davon auf und geben Strahlung in verschiedene Richtungen ab, auch zurück zur Oberfläche. Ein Teil der Energie entweicht weiterhin ins All.']],
 parallels:[
 ['Wie „atmet“ die Erde?','Die Erde hat keine Lunge. Ein Wald tauscht aber Gase mit seiner Umgebung aus. Bei Licht nehmen Pflanzen für die Fotosynthese Kohlendioxid auf und geben Sauerstoff ab. Sie atmen außerdem bei Tag und bei Nacht.'],
 ['Was schützt sie?','Die Ozonschicht wirkt ein bisschen wie ein Sonnenschirm: Sie hält viel schädliche UV-Strahlung zurück. Beim Treibhauseffekt geht es dagegen um Wärmestrahlung von der Erdoberfläche.'],
 ['Was schadet ihr?','Der natürliche Treibhauseffekt hält die Erde bewohnbar. Beim Verbrennen von Kohle, Erdöl und Erdgas gelangt zusätzliches Kohlendioxid in die Luft. Es verstärkt den Effekt und die Erde wird wärmer. Was könnte das für einen Garten in einem heißen, trockenen Sommer bedeuten?']]
},
uk:{
 lesson:'Відкрити весь урок',check:'Після спроби: пояснення',connections:'Як Земля «дихає» і що її захищає?',draw:'Перейти до малюнка на дошці',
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
function preview(id){
 const lang=language();
 const [name,alt,lead,tasks]=copy[lang][id];
 return {name,alt,lead,firstTask:tasks[0],src:src(id,lang),lang,
   width:id==='water-cycle'?1200:1000,height:id==='water-cycle'?720:650,
   draw:copy[lang].draw};
}
function renderTask(host,id,full){
 const wasOpen=host.dataset.picture===id?[...host.querySelectorAll('details[open]')].map(e=>e.dataset.scienceToggle):[];
 host.hidden=!has(id);
 if(host.hidden){host.replaceChildren();delete host.dataset.picture;return;}
 const lang=language(),c=copy[lang];
 const [,,lead,tasks,answers]=c[id];
 host.lang=lang;
 if(!full){
  delete host.dataset.picture;
  const url=new URL('.',location.href);
  url.searchParams.set('lang',document.documentElement.lang);
  url.searchParams.set('example',id);
  url.hash='science-starters';
  const link=el('a',c.lesson);
  link.href=url.href;
  link.target='_blank';link.rel='noopener';
  const action=el('p');action.append(link);
  host.replaceChildren(el('p',lead),action);
  return;
 }
 host.dataset.picture=id;
 const list=el('ol');list.append(...tasks.map(t=>el('li',t)));
 const details=el('details');details.dataset.scienceToggle='answer';
 details.append(el('summary',c.check),...answers.map(t=>el('p',t)));
 host.replaceChildren(el('p',lead),list,details);
 if(id==='greenhouse-effect'){
  const parallels=el('details');parallels.dataset.scienceToggle='parallels';
  parallels.append(el('summary',c.connections));
  for(const [heading,body] of c.parallels){const p=el('p');p.append(el('strong',heading),document.createTextNode(' '+body));parallels.append(p);}
  host.append(parallels);
 }
 for(const e of host.querySelectorAll('details'))e.open=wasOpen.includes(e.dataset.scienceToggle);
}
window.ThinkFreelyScience=Object.freeze({ids:Object.freeze(ids),has,background,preview,renderTask});
})();
