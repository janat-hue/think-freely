/* GTA-inspired language practice. The map and example mission are original. */
(()=>{
'use strict';
const id='gta-english';
const category='GTA / GTA VI vocabulary';
const src='assets/examples/gta-city-board.svg';
const groups=[
 ['Herní svět a hlášky','Game world and messages',[
  ['Wasted','Hra hlásí, že postava zemřela.','The game tells you your character has died.'],
  ['Busted','Hra hlásí, že postavu zatkla policie.','The game tells you your character was arrested.'],
  ['Heist','Loupežná mise, zpravidla na víc částí.','A robbery mission, often with several stages.'],
  ['Drive-by','Střelba z projíždějícího vozidla.','Shooting from a passing vehicle.'],
  ['Fixer','Postava, která domlouvá zakázky.','A character who arranges jobs.'],
  ['Loadout','Výbava zvolená pro misi.','The equipment selected for a mission.'],
  ['Sandbox','Otevřený herní svět, kde si volíš, co dělat.','An open game world where you choose what to do.'],
  ['NPC','Postava, kterou neovládá hráč.','A non-player character.']
 ]],
 ['Pokyny v misi','Mission instructions',[
  ['Head to','Vydej se k / do.','Go towards a place.'],
  ['Pick up','Vyzvedni / seber.','Collect an item or a person.'],
  ['Drop off','Doruč / někoho vysaď.','Deliver an item or leave a passenger at a stop.'],
  ['Take cover','Schovej se do úkrytu.','Move to a protected place in the game.'],
  ['Hold off','Zadrž / zdrž.','Keep someone back for a while.'],
  ['Lose the cops','Ve hře setřes policii.','In the game, get away from the pursuing police.']
 ]],
 ['Online a herní chat','Online play and chat',[
  ['Lobby','Místnost pro hráče před zápasem nebo prostor, kde se připojí ke hře.','A room where players gather or join a game session.'],
  ['Grind','Opakovat úkoly kvůli postupu nebo odměnám.','Repeat tasks to make progress or earn rewards.'],
  ['Respawn','Znovu se objevit ve hře.','Reappear in the game after being eliminated.'],
  ['Lag','Zpoždění mezi akcí a reakcí hry.','A delay between an action and the game’s response.'],
  ['DC','Disconnect: odpojení ze hry.','Disconnect: lose or end the connection.'],
  ['Meta','To, co se právě považuje za nejúčinnější.','What players currently consider most effective.'],
  ['OP','Overpowered: nepřiměřeně silné.','Overpowered: too strong compared with other options.'],
  ['Nerf','Oslabení postavy, schopnosti nebo předmětu.','A change that makes something less powerful.'],
  ['Buff','Posílení postavy, schopnosti nebo předmětu.','A change that makes something more powerful.'],
  ['Sweaty','Hodně vyhrocený nebo soutěživý.','Very intense or competitive.'],
  ['Tryhard','Rýpavé označení pro někoho, kdo se hodně snaží vyhrát.','A teasing or insulting label for someone seen as trying too hard.'],
  ['Griefing','Záměrné kažení hry ostatním.','Deliberately spoiling other players’ enjoyment.'],
  ['AFK','Away from keyboard: chvíli nejsem u hry.','Away from keyboard.'],
  ['BRB','Be right back: hned jsem zpátky.','Be right back.'],
  ['GG','Good game: dobrá hra, často na konci zápasu.','Good game, often said after a match.'],
  ['GLHF','Good luck, have fun: hodně štěstí a dobře se bav.','Good luck, have fun.']
 ]],
 ['Narážky a herní kultura','Wordplay and game culture',[
  ['GTA clone','Neformálně: hra, která hodně připomíná GTA.','An informal label for a game closely modelled on GTA.'],
  ['Parody wordplay','Slovní hříčky ve fiktivních značkách a reklamách, třeba eCola nebo Sprunk.','Puns or playful references in fictional advertising, such as eCola or Sprunk.'],
  ['Vice City','Fiktivní město v GTA VI.','A fictional city in GTA VI.'],
  ['Leonida','Fiktivní stát, ve kterém leží Vice City.','The fictional state where Vice City is set.']
 ]]
];
const cs=['GTA / GTA VI: Doruč zásilku','Kreslená mapa fiktivního města: garáž, obchod se zásilkou, uzavřený most a přístav. Na jihu vede druhý most.','Rozumíš pokynům, i když neznáš každé slovo?','Přečti si anglickou misi pod obrázkem. Co uděláš jako první?','Na tabuli posuň auto a balík. Vyznač cestu do přístavu.','Řekni nebo napiš jeden pokyn. Proč jsi zvolil/a tuhle trasu?','Co by se změnilo, kdyby byl severní most otevřený?'];
const en=['GTA / GTA VI: Drop off the parcel','An illustrated fictional city map shows a garage, a shop with a parcel, a closed bridge and a marina. There is a second bridge to the south.','Can you follow the mission without knowing every word?','Read the mission below. What do you need to do first?','Move the car and parcel on the board. Mark your route to the marina.','Say or write one instruction. Why did you choose that route?','What would change if the north bridge were open?'];
const extra=(locale=document.documentElement.lang)=>window.ThinkFreelyGameTranslations?.[locale];
const lang=()=>document.documentElement.lang==='cs'||extra()?document.documentElement.lang:'en';
const strings=()=>extra()?.preview||(lang()==='cs'?cs:en);
const instruction='Head to the shop and pick up the parcel. If the north bridge is closed, take the south bridge instead. Then drop off the parcel at the marina.';
const make=(tag,t)=>{const el=document.createElement(tag);if(t)el.textContent=t;return el;};
function mount(parent,kind){
 const root=make('section');root.className='atmosphere-support';root.hidden=true;root.setAttribute('data-ui-preserve','');parent.append(root);
 let last='';
 return (visible)=>{
  root.hidden=!visible;
  if(!visible){for(const details of root.querySelectorAll('details'))details.open=false;return;}
  if(last===document.documentElement.lang)return;
  last=document.documentElement.lang;const cz=lang()==='cs',s=strings(),local=extra()?.gta;
  const t=(key,csText,enText)=>local?.[key]??(cz?csText:enText);
  root.lang=lang();
  root.replaceChildren(make('h3',kind==='hub'?s[0]:t('instructions','Pokyny k misi','Mission instructions')));
  if(kind==='hub'){
   const description=make('p',t('intro','Vlastní městská mapa, krátká doručovací mise a slovníček pro starší hráče. Hru nepotřebuješ.','An original city map, a short delivery mission and a glossary for older players. No game needed.'));
   const a=make('a');a.className='game-feature-link';a.href='?lang='+encodeURIComponent(document.documentElement.lang)+'&sample='+id+'#winter-example';
   const em=make('span','📦'),detail=make('span'),words=make('span','Head to · pick up · drop off');
   em.className='game-icon';em.setAttribute('aria-hidden','true');words.lang='en';
   detail.append(make('strong',t('open','Otevřít misi a obrázek','Open the mission and picture')),words);a.append(em,detail);root.append(description,a);
  }else{
   const phrases=make('ul');phrases.className='game-phrases';
   for(const [i,t] of groups[1][2].slice(0,3).entries()){
    const item=make('li'),term=make('strong',t[0]);term.lang='en';item.append(term);
    const gloss=local?.phrases[i]||(cz?['vydej se','vyzvedni','doruč'][i]:'');if(gloss)item.append(make('span',gloss));phrases.append(item);
   }
   const p=make('p',instruction);p.lang='en';root.append(phrases,p);
   const answer=make('details');
   answer.append(make('summary',t('answerTitle','Zkontroluj trasu až po vlastním pokusu','Check your route after you try')),make('p',t('answer','Nejprve vyzvedni balík v obchodě. Severní most je zavřený, proto jeď přes jižní a balík doruč do přístavu. Slovo if říká, kdy máš použít jižní most.','Pick up the parcel at the shop first. The north bridge is closed, so cross the south bridge and drop off the parcel at the marina. The word if tells you when to use the south bridge.')));
   root.append(answer);
   const challenge=make('p',t('extra','Navíc: Zkus spolužákovi napsat vlastní misi se slovy head to, pick up a drop off. Můžeš také vymyslet vtipný anglický název obchodu a vysvětlit slovní hříčku.','Extra: Write your own mission for a classmate using head to, pick up and drop off. Or invent a funny English shop name and explain the pun.'));
   root.append(challenge);
  }
  const bank=make('details');
  bank.append(make('summary',t('glossary','Slovníček: GTA, GTA VI a herní chat','Glossary: GTA, GTA VI and gaming chat')));
  bank.append(make('p',t('note','Hlášky ze série, pokyny a běžný herní slang. Online výrazy nejsou seznam funkcí GTA VI.','Series terminology, instructions and common gaming slang. The online terms are not a list of GTA VI features.')));
  for(const [group,[czTitle,enTitle,rows]] of groups.entries()){
   const dl=make('dl');
   for(const [index,[term,czDef,enDef]] of rows.entries()){
    const t=make('dt',term);t.lang='en';dl.append(t,make('dd',local?.definitions?.[group]?.[index]??(cz?czDef:enDef)));
   }
   bank.append(make('h4',local?.groups[group]??(cz?czTitle:enTitle)),dl);
  }
  const hint=make('p',t('cards','Kartičky na tabuli: Objekty → GTA / GTA VI · slovíčka.','Board cards: Objects → GTA / GTA VI vocabulary.'));
  const source=make('a',t('source','GTA VI: Vice City a Leonida (Rockstar Games)','GTA VI: Vice City and Leonida (Rockstar Games)'));
  source.href='https://www.rockstargames.com/VI';source.rel='noopener noreferrer';source.target='_blank';
  const foot=make('p');foot.append(source);
  bank.append(hint,foot);
  root.append(bank);
 };
}
async function raster(src,width,height){
 const svg=new Image();svg.src=src;await svg.decode();
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 canvas.getContext('2d').drawImage(svg,0,0,width,height);
 const data=canvas.toDataURL('image/png'),image=new Image();image.src=data;await image.decode();
 return {data,image};
}
async function load(){
 const [map,car,parcel]=await Promise.all([raster(src,960,720),raster('assets/examples/game-english-car.svg',120,101),raster('assets/examples/gta-parcel.svg',100,86)]);
 const piece=(img,label,x,y,width,ratio)=>({type:'image',data:img.data,label,x,y,width,ratio,layer:'object'});
 return {map,items:[piece(car,'Car',187,273,104,101/120),piece(parcel,'Parcel',315,517,67,86/100)]};
}
const catalogue=window.ThinkFreelyGalleryCatalogue;
const names=window.ThinkFreelyObjectLocales;
const symbols=Object.create(null),defs=Object.create(null);
let i=0;
for(const [, ,rows] of groups)for(const [term,czDef,enDef] of rows){
 const key='gta-'+term.toLowerCase().replace(/ +/g,'-');
 symbols[key]=[term,category,[300*(i%4),128*Math.floor(i/4),300,128],244,'gta-vocabulary.svg'];
 defs[key]={term,czDef,enDef};i++;
}
if(catalogue)window.ThinkFreelyGalleryCatalogue=Object.freeze({...catalogue,...symbols});
if(names)window.ThinkFreelyObjectLocales=Object.freeze({
 ...names,label:(key,fallback,locale=names.locale())=>{
  if(key==='@'+category)return extra(locale)?.gta.category||(locale==='cs'?'GTA / GTA VI · slovíčka':fallback);
  return defs[key]?.term??names.label(key,fallback,locale);
 }
});
window.ThinkFreelyGta=Object.freeze({id,src,strings,mount,load,groups,lang});
})();
