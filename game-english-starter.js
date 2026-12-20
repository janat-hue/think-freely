/* A fictional game map for practising English instructions. No external assets or requests. */
(()=>{
'use strict';
const base='assets/examples/game-english-';
const cs=['Herní angličtina: Mise v garáži','Herní mapa shora: v garáži stojí oranžové auto a na stole leží klíče. Hlavní brána je zavřená. Od bočního východu vedou modré šipky ke kontrolnímu bodu.','Zvládneš misi podle anglických pokynů?','Nejdřív si přečti celé zadání. Co musíš udělat jako první?','Přesuň klíče a auto. Šipkou nebo čarou vyznač, kudy pojedeš.','Který pokyn platí jen někdy? Které anglické slovo ti to napovědělo?','Co by se změnilo, kdyby byla hlavní brána otevřená?','Mise: Přečti a vyzkoušej','Banka slov a spojení','Zkontroluj postup až po vlastním pokusu','Vymysli misi pro spolužáka. Použij before, then a if.'];
const en=['Gaming English: Garage mission','A top-down game map with an orange car and keys on a workbench. The main gate is closed. Blue arrows lead from the side exit to a checkpoint.','Can you complete the mission using the English instructions?','Read the whole mission first. What do you need to do first?','Move the keys and the car. Draw an arrow or a line to show your route.','Which instruction only applies sometimes? Which English word gave you the clue?','What would change if the main gate were open?','Mission: Read and try','Word and phrase bank','Check the steps after you try','Write a mission for a classmate. Use before, then and if.'];
const strings=()=>document.documentElement.lang==='cs'?cs:en;
const instruction='Before you leave the garage, pick up the keys. Then check the main gate. If it’s closed, take the side exit and follow the blue arrows to the checkpoint.';
const words=[
 ['pick up the keys','vezmi klíče','take the keys'],
 ['leave the garage','vyjeď z garáže','go out of the garage'],
 ['check the main gate','zkontroluj hlavní bránu','look to see if the main gate is open'],
 ['take the side exit','použij boční východ','go out through the side exit'],
 ['follow the arrows','jeď podle šipek','go in the direction the arrows point'],
 ['checkpoint','kontrolní bod','a marked point you need to reach'],
 ['before','než / předtím, než','earlier than another action'],
 ['then','potom / pak','next'],
 ['if','pokud / jestli','only when the condition is true']
];
// The small mission bank stays separate from the broader vocabulary.
const glossary=[
 [['Akce','Actions'],[
  ['pick up','sebrat / vzít','take something you find'],['drop','položit / upustit','put down something you are carrying'],
  ['equip','nasadit si / vzít do výbavy','make an item ready to use'],['swap','vyměnit','replace one thing with another'],
  ['hold','držet tlačítko','keep a button pressed'],['tap','krátce stisknout / klepnout','press briefly'],
  ['aim','zamířit','point at a target'],['dodge','uhnout / vyhnout se','move out of the way'],
  ['interact with','použít / aktivovat','use an object or talk to a character'],['follow','sledovat / jít podle','go behind someone or go the way shown'],
  ['deliver','doručit','bring something to a person or place'],['return to','vrátit se k / do','go back to a place or person']
 ]],
 [['Mise a herní nabídka','Missions and menus'],[
  ['objective','cíl úkolu','what you need to do'],['checkpoint','kontrolní bod','a point the game marks along the route'],
  ['waypoint','bod na mapě / značka trasy','a marker that helps you find a location'],['inventory','inventář / nesené předměty','the items you are carrying'],
  ['gear','výbava','things you use while playing'],['reward','odměna','what you get for finishing a task'],
  ['unlock','odemknout / zpřístupnit','make something available'],['upgrade','vylepšit / vylepšení','make something better, or the improvement itself'],
  ['cooldown','čekání do dalšího použití','time before you can use something again'],['respawn','znovu se objevit ve hře','reappear after being eliminated'],
  ['save progress','uložit postup','keep what you have done so far'],['retry','zkusit znovu','try one more time']
 ]],
 [['Pořadí a podmínky','Order and conditions'],[
  ['first','nejdřív','before everything else'],['then','potom / pak','next'],
  ['before','než / předtím, než','earlier than another action'],['after','poté, co / až po','later than another action'],
  ['once you’ve…','až budeš mít … hotovo','when you have finished something'],
  ['until','dokud / až do chvíle, kdy','up to the time something happens'],
  ['while','zatímco / během','at the same time as something else'],
  ['if','pokud / jestli','when this condition is true'],['unless','pokud ne / ledaže','except if'],
  ['otherwise','jinak','if that does not happen'],['either… or…','buď …, nebo …','choose between two options'],
  ['instead of','místo','do one thing rather than another']
 ]]
];
const exampleSentences=[
 'Hold the button until the gate opens.',
 'Once you’ve picked up the keys, return to the garage.',
 'Take the main exit unless the gate is closed.'
];
const node=(tag,text)=>{const el=document.createElement(tag);if(text)el.textContent=text;return el;};
function supports(parent,{hub=false}={}){
 const root=node('section');root.className='atmosphere-support';root.setAttribute('data-ui-preserve','');root.hidden=true;
 const heading=node('h3'), mission=node('p',instruction);mission.lang='en';
 const subtitle=node('p');subtitle.className='game-english-subtitle';subtitle.hidden=true;subtitle.setAttribute('data-ui-preserve','');
 if(!hub)root.prepend(subtitle);
 const bank=node('details'), bankTitle=node('summary'), terms=node('dl');
 const check=node('details'), checkTitle=node('summary'), steps=node('ol'), challenge=node('p');
 bank.append(bankTitle,terms);check.append(checkTitle,steps,challenge);
 const lexicon=node('details'), lexiconTitle=node('summary'), entries=node('div');
 lexicon.append(lexiconTitle,entries);
 const play=node('a'), school=node('a'), day=node('a'), garage=node('a');
 const cards=node('div');cards.className='game-cards';cards.append(play,school,day,garage);
 const phrases=node('ul');phrases.className='game-phrases';
 const vocabHint=node('p');
 if(hub)root.append(heading,cards,lexicon,vocabHint);
 else root.append(heading,phrases,mission,bank,check,lexicon,vocabHint);
 parent.append(root);
 return visible=>{
  if(!visible)bank.open=check.open=lexicon.open=false;
  root.hidden=!visible;
  subtitle.hidden=!visible;
  const isCzech=strings()===cs;
  subtitle.lang=isCzech?'cs':'en';
  subtitle.textContent=isCzech?'Hra: zjisti, co to umí.':'A game: see what it can do.';
  const s=strings(), cz=s===cs;
  heading.textContent=hub?(cz?'Vyber si hru':'Choose a game'):s[7];bankTitle.textContent=s[8];checkTitle.textContent=s[9];challenge.textContent=s[10];root.lang=cz?'cs':'en';
  const locale=encodeURIComponent(document.documentElement.lang);
  const card=(a,icon,title,phrase,href)=>{
   const sym=node('span',icon), body=node('span'), hint=node('span',phrase);
   sym.className='game-icon';sym.setAttribute('aria-hidden','true');hint.lang='en';
   body.append(node('strong',title),hint);a.href=href;a.replaceChildren(sym,body);
  };
  if(hub){
   card(play,'🚩','Follow the Path','Follow · jump · reach','follow-the-path.html?lang='+locale);
   card(school,'🚪',cz?'První den v nové škole':'First Day at a New School','Find · ask · go to','prvni-den-ve-skole.html?lang='+locale);
   card(day,'🗓️',cz?'Naplánuj si den':'Plan Your Day','Plan · leave time · change','naplanuj-si-den.html?lang='+locale);
   card(garage,'🔑',cz?'Mise v garáži':'Garage mission','Before · then · if','?lang='+locale+'&sample=game-english#winter-example');
  }else if(!phrases.childElementCount){
   for(const [word,tr] of [['Before','než'],['Then','potom'],['If','pokud']]){
    const li=node('li'), term=node('strong',word);term.lang='en';li.append(term);
    if(cz)li.append(node('span',tr));phrases.append(li);
   }
  }
  vocabHint.textContent=cz?'Kartičky na tabuli: v Objektech vyber Školní mise · slovíčka, Herní mise · slovíčka nebo Plánování dne · slovíčka.':'Find the cards in Objects → School mission vocabulary, Gaming mission vocabulary or Time planning vocabulary.';
  terms.replaceChildren(...words.flatMap(([label,translation,gloss])=>{
   const term=node('dt',label);term.lang='en';return [term,node('dd',cz?translation:gloss)];
  }));
  lexiconTitle.textContent=cz?'Herní slovníček: 36 slov a spojení':'Gaming glossary: 36 words and phrases';
  entries.replaceChildren(...glossary.map(([titles,group])=>{
   const section=node('section'),dl=node('dl');
   for(const [word,tr,definition] of group){
    const term=node('dt',word);term.lang='en';dl.append(term,node('dd',cz?tr:definition));
   }
   section.append(node('h4',titles[cz?0:1]),dl);
   return section;
  }));
  const examples=node('ul');examples.lang='en';examples.append(...exampleSentences.map(line=>node('li',line)));
  entries.append(node('h4',cz?'Tři pokyny na zkoušku':'Three instructions to try'),examples);
  const items=cz?['Vezmi klíče, než vyjedeš z garáže.','Zkontroluj hlavní bránu.','Je zavřená, takže použij boční východ a sleduj modré šipky ke kontrolnímu bodu. Kdyby byla otevřená, pokyn za if by neplatil.']:['Pick up the keys before you leave the garage.','Check the main gate.','It’s closed, so take the side exit and follow the blue arrows to the checkpoint. If it were open, the instruction starting with if would not apply.'];
  steps.replaceChildren(...items.map(line=>node('li',line)));
 };
}
async function raster(name,width,height){
 const svg=new Image();svg.src=base+name+'.svg?v=legible-1';await svg.decode();
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
 canvas.getContext('2d').drawImage(svg,0,0,width,height);
 const data=canvas.toDataURL('image/png'),image=new Image();image.src=data;await image.decode();
 return {data,image};
}
async function load(){
 const [map,keys,car]=await Promise.all([raster('map',960,720),raster('keys',80,45),raster('car',120,101)]);
 const asset=(img,label,x,y,width,ratio)=>({type:'image',data:img.data,label,x,y,width,ratio,layer:'object'});
 return {map,items:[asset(keys,'Keys',141,275,80,45/80),asset(car,'Car',287,206,120,101/120)]};
}
window.ThinkFreelyGameEnglish=Object.freeze({strings,supports,load,src:base+'board.svg?v=legible-1'});
})();
