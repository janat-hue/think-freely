/* Dress-up figures and their outfit anchor points share the same 200 × 300 artwork grid. */
(()=>{
'use strict';
const art={"boy":["body",0.0,0.0],"girl":["body",0.0,0.0],"adult":["body",0.0,0.0],"wheelchair":["body",0.0,0.0],"bald":["body",0.0,0.0],"tired":["body",0.0,0.0],"stripe-shirt":["wear",0.0,-18.04],"flower-shirt":["wear",0.0,-18.04],"tshirt":["wear",0.0,-18.04],"sweater":["wear",0.0,-18.04],"hoodie":["wear",0.0,-18.04],"denim":["wear",0.0,-18.04],"raincoat":["wear",0.0,2.2],"winter-coat":["wear",0.0,2.2],"vest":["wear",0.0,-18.04],"beanie":["wear",0.88,-111.32],"cap":["wear",5.72,-100.76],"scarf":["wear",-1.32,-40.04],"glasses":["wear",0.0,-81.4],"headphones":["wear",0.0,-94.6],"headband":["wear",0.88,-96.8],"bag":["wear",7.48,-15.84],"jeans":["standing",0.0,58.08],"jeans-seated":["seated",9.68,44.44],"shorts":["standing",0.0,31.68],"skirt":["standing",0.44,36.08],"trainers":["standing",0.44,112.2],"cane":["prop",-33.44,-59.4],"walker":["prop",-37.84,-58.52],"blanket":["prop",-29.92,-70.84]};
const part=key=>typeof key==='string'&&key.startsWith('dress-')?art[key.slice(6)]:undefined;
const isBody=o=>part(o?.kind)?.[0]==='body';
const isSeated=o=>o.kind==='dress-wheelchair';
const safe=(v,a,b)=>Math.max(a,Math.min(b,v));
const poseScale={boy:1,girl:1,adult:1.14,wheelchair:1,bald:1.12,tired:1.02};
function placement(key,selected,objects,position){
 const info=part(key);if(!info)return null;
 if(info[0]==='body')return {kind:key,position,scale:poseScale[key.slice(6)]||1};
 const figures=objects.filter(isBody);
 if(!figures.length)return null;
 let body=isBody(selected)&&figures.includes(selected)?selected:null;
 if(!body&&figures.length===1)body=figures[0];
 else if(!body&&selected&&part(selected.kind)&&objects.includes(selected)){
  const [x,y]=objectPoint(selected);
  let nearest=Infinity;
  for(const candidate of figures){
   const [cx,cy]=objectPoint(candidate),d=Math.hypot(x-cx,y-cy);
   if(d<nearest&&d<=145*itemScale(candidate)){body=candidate;nearest=d}
  }
 }
 if(!body)return null;
 let kind=key;
 if(key==='dress-jeans'||key==='dress-jeans-seated')kind=isSeated(body)?'dress-jeans-seated':'dress-jeans';
 const [style,bx,by]=part(kind);
 const [x,y]=objectPoint(body),scale=itemScale(body);
 const direction=x<W*.76?1:-1;
 if(style==='prop'||isSeated(body)&&style==='standing'){
  return {kind,position,x:safe(x+direction*116*scale,16,W-16),y:safe(y+44*scale,16,H-16),scale};
 }
 const rotation=Number.isFinite(body.rotation)?body.rotation:0;
 const radians=rotation*Math.PI/180,mirror=body.flippedX===true?-1:1;
 return {
  kind,position,
  x:safe(x+scale*(bx*mirror*Math.cos(radians)-by*Math.sin(radians)),0,W),
  y:safe(y+scale*(bx*mirror*Math.sin(radians)+by*Math.cos(radians)),0,H),
  scale,...(rotation?{rotation}:{}),...(mirror<0?{flippedX:true}:{})
 };
}
const helpText={
 en:['Dress-up and conversation ideas','Add a character, then choose clothes. They land on the character; you can still move each piece.','Some illnesses aren’t visible at first glance. Even a simple “How are you feeling?” can help a lot. What might help right now? Ask the character rather than guessing from their appearance. They might want a break, a quieter place, some company, or space. Use an invented situation; nobody has to say anything personal.'],
 cs:['Tipy k oblékání a povídání','Vlož postavu a pak vyber oblečení. Oblečení se nasadí na postavu, ale můžeš ho dál přesouvat zvlášť.','Některé nemoci nejsou na první pohled vidět. I obyčejné „Jak ti je?“ může hodně pomoct. Co by ti teď pomohlo? Zeptej se postavy, nehádej podle vzhledu. Třeba chce pauzu, klidnější místo, společnost nebo chvíli o samotě. Vymyslete si situaci. Nikdo nemusí mluvit o sobě.'],
 sk:['Tipy na obliekanie a rozhovor','Vlož postavu a potom vyber oblečenie. Oblečenie sa nasadí na postavu, ale môžeš ním ďalej hýbať samostatne.','Niektoré choroby na prvý pohľad nevidno. Už obyčajné „Ako ti je?“ môže veľmi pomôcť. Čo by ti teraz pomohlo? Spýtaj sa postavy, nehádaj podľa vzhľadu. Možno chce prestávku, tichšie miesto, spoločnosť alebo chvíľu osamote. Vymyslite si situáciu. Nikto nemusí hovoriť o sebe.'],
 it:['Spunti per vestire e parlare','Aggiungi un personaggio e scegli i vestiti. Si posizionano sul personaggio, ma puoi spostarli uno alla volta.','Alcune malattie non si vedono a prima vista. Anche un semplice «Come ti senti?» può aiutare molto. Che cosa ti aiuterebbe adesso? Chiedilo al personaggio, senza giudicare dall’aspetto. Forse vuole una pausa, un posto più tranquillo, compagnia o un po’ di spazio. Inventate una situazione: nessuno deve parlare di sé.'],
 fr:['Idées pour habiller et discuter','Ajoute un personnage, puis choisis des vêtements. Ils se placent sur le personnage, mais tu peux les déplacer séparément.','Certaines maladies ne se voient pas au premier regard. Un simple « Comment tu te sens ? » peut déjà beaucoup aider. Qu’est-ce qui t’aiderait maintenant ? Pose la question au personnage au lieu de deviner d’après son apparence. Un moment de pause, un endroit plus calme, de la compagnie ou du temps seul ? Inventez une situation : personne n’a besoin de parler de soi.'],
 de:['Tipps zum Anziehen und Erzählen','Füge eine Figur hinzu und wähle Kleidung. Sie wird auf der Figur platziert, lässt sich aber einzeln verschieben.','Manche Krankheiten sieht man nicht auf den ersten Blick. Schon ein einfaches „Wie geht’s dir?“ kann viel helfen. Was würde dir jetzt helfen? Frag die Figur, statt vom Aussehen auf ihre Bedürfnisse zu schließen. Vielleicht braucht sie eine Pause, einen ruhigeren Ort, Gesellschaft oder Zeit für sich. Erfindet eine Situation. Niemand muss von sich erzählen.'],
 es:['Ideas para vestir y conversar','Añade un personaje y elige su ropa. Queda colocada sobre el personaje, pero puedes mover cada prenda por separado.','Algunas enfermedades no se ven a primera vista. Un simple «¿Cómo te encuentras?» puede ayudar mucho. ¿Qué te ayudaría ahora? Pregúntaselo al personaje en lugar de adivinarlo por su aspecto. Tal vez quiera una pausa, un sitio más tranquilo, compañía o estar a solas. Inventad una situación. Nadie tiene que hablar de sí mismo.'],
 uk:['Ідеї для перевдягання та розмови','Додай персонажа й вибери одяг. Він розташується на персонажі, але ти можеш пересувати кожну річ окремо.','Деяких хвороб не видно з першого погляду. Навіть просте «Як ти почуваєшся?» може дуже допомогти. Що б тобі зараз допомогло? Запитай персонажа, не роби висновків за зовнішністю. Можливо, потрібна перерва, тихіше місце, компанія або час наодинці. Ви́гадайте ситуацію. Ніхто не мусить розповідати про себе.']
};
function createHelp(){
 const el=document.createElement('details');el.id='dressUpHelp';el.hidden=true;el.setAttribute('data-ui-preserve','');
 for(const tag of ['summary','p','p']){const c=document.createElement(tag);c.setAttribute('data-ui-preserve','');el.append(c)}
 return el;
}
function updateHelp(el,category){
 el.hidden=category!=='Dress a character';
 if(el.hidden)return;
 const copy=helpText[document.documentElement.lang]||helpText.en;
 for(let i=0;i<copy.length;i++)el.children[i].textContent=copy[i];
}
window.ThinkFreelyDressUp=Object.freeze({placement,createHelp,updateHelp});
})();
