/* Short, transferable language packs. Brand names identify the games only. */
(()=>{
'use strict';
const category='More games vocabulary';
const extra=locale=>window.ThinkFreelyGameTranslations?.[locale]?.more;
const packs=[
 ['🚌','Fortnite','https://www.epicgames.com/help/c-34254770/c-Trending_0/how-do-i-get-a-battle-bus-victory-royale-in-fortnite-a23351307',[
  ['Battle Bus','Autobus, ze kterého hráči na začátku seskakují.','The bus players jump from at the start.'],
  ['Land','Přistaň.','Touch down after coming through the air.'],
  ['Storm','Bouře, která postupně zmenšuje bezpečnou oblast.','A storm that shrinks the safe area.'],
  ['Shield','Ochrana navíc před ztrátou zdraví postavy.','An extra layer of protection before losing health.'],
  ['Victory Royale','Hláška po výhře v Battle Royale.','The win message in Battle Royale.']
 ],'Jump from the bus, land near a town and stay inside the safe area.'],
 ['💎','Brawl Stars','https://support.supercell.com/brawl-stars/en/articles/game-modes-14.html',[
  ['Brawler','Hratelná postava.','A playable character.'],
  ['Gem Grab','Herní režim, ve kterém týmy sbírají drahokamy.','A mode in which teams collect gems.'],
  ['Showdown','Režim, ve kterém vyhrává poslední hráč nebo tým.','A mode won by the last player or team standing.'],
  ['Brawl Ball','Režim, ve kterém se týmy snaží dát gól.','A mode in which teams try to score goals.'],
  ['Super','Zvláštní schopnost postavy.','A character’s special ability.']
 ],'Collect gems and keep them until the countdown ends.'],
 ['🚩','Roblox','https://en.help.roblox.com/hc/en-us/articles/31247519953172-Experience-Controls',[
  ['Experience','Hra nebo jiný svět vytvořený na Robloxu.','A game or another world someone makes on Roblox.'],
  ['Obby','Překážková dráha (z obstacle course).','An obstacle course.'],
  ['Avatar','Postava, za kterou vystupuješ.','The character that represents you.'],
  ['Checkpoint','Místo, odkud můžeš pokračovat po nezdaru.','A point you can continue from after a failed attempt.'],
  ['Respawn','Znovu se objevit ve hře.','Come back into the game.']
 ],'Jump over the obstacles and reach the next checkpoint.'],
 ['⛏️','Minecraft','https://www.minecraft.net/en-us/article/how-craft',[
  ['Craft','Vyrob něco ze surovin.','Make something from materials.'],
  ['Recipe','Návod, které suroviny použít k výrobě.','Which materials you need to make an item.'],
  ['Build','Postav / stavět.','Make a structure.'],
  ['Mine','Vytěž surovinu.','Dig out a material.'],
  ['Spawn','Objevit se v herním světě.','Appear in the game world.']
 ],'Mine some stone, then craft a tool.']
];
const make=(tag,value)=>{const el=document.createElement(tag);if(value)el.textContent=value;return el;};
function mount(parent){
 const root=make('section');root.className='atmosphere-support';root.setAttribute('data-ui-preserve','');parent.append(root);
 let last='';
 return ()=>{
  const language=document.documentElement.lang;
  if(last===language)return;
  last=language;const cz=language==='cs',local=extra(language);root.lang=cz||local?language:'en';
  const t=(key,csText,enText)=>local?.[key]??(cz?csText:enText);
  root.replaceChildren(make('h3',t('title','Slovíčka z dalších her','Words from more games')),make('p',t('intro','Vyber si hru, kterou znáš. Stejná slova často potkáš i jinde.','Pick a game you know. You’ll often meet the same words elsewhere.')));
  for(const [pack,[icon,title,url,rows]] of packs.entries()){
   const details=make('details'),dl=make('dl');
   details.append(make('summary',icon+' '+title));
   for(const [index,[term,czDef,enDef]] of rows.entries()){
    const t=make('dt',term);t.lang='en';dl.append(t,make('dd',local?.definitions?.[pack]?.[index]??(cz?czDef:enDef)));
   }
   const at=make('a',t('source','Oficiální zdroj','Official source'));at.href=url;at.target='_blank';at.rel='noopener noreferrer';
   const p=make('p');p.append(at);details.append(dl,p);root.append(details);
  }
  const task=make('details');task.append(make('summary',t('task','Minivýzva: Ke které hře se pokyn hodí?','Mini challenge: Which game fits the instruction?')));
  task.append(make('p',t('clue','Vyber jeden pokyn. Které anglické slovo tě navedlo? Někdy může sedět i jiná hra.','Pick one instruction. Which English word gave you a clue? More than one game may fit.')));
  for(const i of [2,0,3,1]){
   const [icon,title,,,clue]=packs[i],answer=make('details'),prompt=make('summary',clue);
   prompt.lang='en';answer.append(prompt,make('p',icon+' '+title));task.append(answer);
  }
  task.append(make('p',t('extra','Zkus napsat vlastní pokyn a nech někoho hádat. Nemusíš žádnou z her spouštět.','Write your own clue for someone to guess. You don’t need to open a game.')));
  root.append(task,make('p',t('cards','Kartičky najdeš v Objektech → Další hry · slovíčka.','Find the cards in Objects → More games vocabulary.')));
 };
}
const items={};let i=0;
for(const [,title,,rows] of packs)for(const [term] of rows){
 const key='game-pack-'+(title+' '+term).toLowerCase().replace(/ +/g,'-');
 items[key]=[term,category,[300*(i%4),128*Math.floor(i/4),300,128],244,'more-games-vocabulary.svg'];i++;
}
const catalogue=window.ThinkFreelyGalleryCatalogue,names=window.ThinkFreelyObjectLocales;
if(catalogue)window.ThinkFreelyGalleryCatalogue=Object.freeze({...catalogue,...items});
if(names)window.ThinkFreelyObjectLocales=Object.freeze({
 ...names,label:(key,fallback,locale=names.locale())=>key==='@'+category?(extra(locale)?.category||(locale==='cs'?'Další hry · slovíčka':fallback)):names.label(key,fallback,locale)
});
window.ThinkFreelyMoreGames=Object.freeze({mount,packs});
})();
