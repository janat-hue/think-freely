/* Local, fixed vocabulary for the atmosphere starter. */
(()=>{
'use strict';
const by=id=>document.getElementById(id);
const words=['Mesosphere','Troposphere','Exosphere','Thermosphere','Stratosphere'];
const order=['Troposphere','Stratosphere','Mesosphere','Thermosphere','Exosphere'];
const copy={
 en:['Layers of the atmosphere','Five bands above Earth, with clues and blank spaces for the English names. The drawing is not to scale.','Place each English name beside the clue that fits. Start at Earth’s surface.','Listen to the five names before you move them.','Explain one choice in English: I put ___ here because ___.','Which clue helped you recognise the layer?','Check the order only after you’ve tried.','English pronunciation','Check the order, from Earth upwards','NASA: Earth’s atmosphere'],
 cs:['Vrstvy atmosféry','Pět pásů nad Zemí s nápovědou a volnými místy pro anglické názvy. Obrázek není v měřítku.','Přesuň anglické názvy k obrázkům, kam patří. Začni u zemského povrchu.','Než názvy přiřadíš, můžeš si je poslechnout.','Zkus jednu volbu vysvětlit anglicky: I put ___ here because ___.','Co ti pomohlo vrstvu poznat?','Pořadí si zkontroluj až po vlastním pokusu.','Anglická výslovnost','Ověř pořadí od Země vzhůru','NASA: zemská atmosféra (anglicky)'],
 uk:['Шари атмосфери','П’ять смуг над Землею з підказками і місцями для англійських назв. Малюнок не в масштабі.','Перетягни англійські назви до відповідних підказок. Почни від поверхні Землі.','Перед тим як розставити назви, можеш їх послухати.','Поясни один вибір англійською: I put ___ here because ___.','Що допомогло тобі впізнати шар?','Перевір порядок після власної спроби.','Англійська вимова','Перевір порядок від Землі вгору','NASA: атмосфера Землі (англійською)'],
 de:['Schichten der Atmosphäre','Fünf Schichten mit Hinweisen und freien Feldern für die englischen Namen. Nicht maßstabsgetreu.','Zieh die englischen Namen zu den passenden Hinweisen. Beginne an der Erdoberfläche.','Hör dir die Namen an, bevor du sie zuordnest.','Erkläre eine Entscheidung auf Englisch: I put ___ here because ___.','Welcher Hinweis hat dir geholfen?','Prüfe die Reihenfolge erst nach deinem Versuch.','Englische Aussprache','Reihenfolge von der Erde aus überprüfen','NASA: Erdatmosphäre (Englisch)'],
 fr:['Les couches de l’atmosphère','Cinq bandes avec des indices et des cases pour les noms anglais. Schéma non à l’échelle.','Déplace les noms anglais vers les bons indices. Commence à la surface de la Terre.','Écoute les noms avant de les associer.','Explique un choix en anglais : I put ___ here because ___.','Quel indice t’a aidé à reconnaître la couche ?','Vérifie l’ordre après avoir essayé.','Prononciation anglaise','Vérifier l’ordre à partir de la Terre','NASA : l’atmosphère terrestre (en anglais)'],
 es:['Capas de la atmósfera','Cinco franjas con pistas y espacios para los nombres en inglés. Esquema no a escala.','Coloca cada nombre en inglés junto a su pista. Empieza en la superficie terrestre.','Escucha los nombres antes de colocarlos.','Explica una elección en inglés: I put ___ here because ___.','¿Qué pista te ayudó a reconocer la capa?','Comprueba el orden después de intentarlo.','Pronunciación en inglés','Comprobar el orden desde la Tierra hacia arriba','NASA: la atmósfera terrestre (en inglés)'],
 sk:['Vrstvy atmosféry','Päť pásov nad Zemou s nápovedou a miestom na anglické názvy. Obrázok nie je v mierke.','Presuň anglické názvy k správnym obrázkom. Začni pri zemskom povrchu.','Skôr než názvy priradíš, môžeš si ich vypočuť.','Skús jednu voľbu vysvetliť po anglicky: I put ___ here because ___.','Čo ti pomohlo vrstvu spoznať?','Poradie skontroluj až po vlastnom pokuse.','Anglická výslovnosť','Over poradie od Zeme smerom nahor','NASA: zemská atmosféra (po anglicky)'],
 it:['Strati dell’atmosfera','Cinque fasce con indizi e spazi per i nomi inglesi. Schema non in scala.','Sposta ogni nome inglese accanto all’indizio corrispondente. Parti dalla superficie terrestre.','Ascolta i nomi prima di abbinarli.','Spiega una scelta in inglese: I put ___ here because ___.','Quale indizio ti ha aiutato a riconoscere lo strato?','Controlla l’ordine dopo aver provato.','Pronuncia inglese','Controlla l’ordine dalla Terra verso l’alto','NASA: l’atmosfera terrestre (in inglese)']
};
const clues={
 en:['Read the picture clues','Most weather happens here.','The ozone layer is here.','Many meteors burn up here.','Auroras are often seen here.','This layer fades into space.'],
 cs:['Přečti si nápovědu z obrázku','Tady se odehrává většina počasí.','Tady je ozonová vrstva.','Tady shoří mnoho meteorů.','Tady často vzniká polární záře.','Tahle vrstva postupně přechází do vesmíru.'],
 uk:['Підказки до малюнка','Тут відбувається більшість погодних явищ.','Тут є озоновий шар.','Тут згорає багато метеорів.','Тут часто видно полярні сяйва.','Цей шар поступово переходить у космос.'],
 de:['Hinweise zum Bild','Hier spielt sich das meiste Wetter ab.','Hier liegt die Ozonschicht.','Hier verglühen viele Meteore.','Hier sind oft Polarlichter zu sehen.','Diese Schicht geht allmählich in den Weltraum über.'],
 fr:['Indices de l’image','La plupart des phénomènes météo se produisent ici.','La couche d’ozone se trouve ici.','Beaucoup de météores se consument ici.','On voit souvent des aurores ici.','Cette couche se fond progressivement dans l’espace.'],
 es:['Pistas de la imagen','Aquí ocurre la mayor parte de los fenómenos meteorológicos.','Aquí está la capa de ozono.','Aquí se desintegran muchos meteoros.','Aquí se ven auroras con frecuencia.','Esta capa se desvanece en el espacio.'],
 sk:['Nápoveda k obrázku','Tu prebieha väčšina poveternostných javov.','Tu sa nachádza ozónová vrstva.','Tu zhorí veľa meteorov.','Tu často vidno polárnu žiaru.','Táto vrstva postupne prechádza do vesmíru.'],
 it:['Indizi dell’immagine','Qui avviene la maggior parte dei fenomeni meteorologici.','Qui si trova lo strato di ozono.','Qui si consumano molte meteore.','Qui si vedono spesso le aurore.','Questo strato sfuma nello spazio.']
};
const strings=()=>copy[document.documentElement.lang]||copy.en;
const src='assets/examples/atmosphere-board.svg';
const buildItems=()=>words.map((text,i)=>({type:'text',text,x:777,y:196+84*i,size:30,color:'#192d3f'}));
function node(tag,text){const e=document.createElement(tag);if(text)e.textContent=text;return e;}
function supports(parent){
 const root=node('div');root.className='atmosphere-support';root.setAttribute('data-ui-preserve','');root.hidden=true;
 const audio=node('details'), title=node('summary'), wordsList=node('div');wordsList.className='tools';
 const playerOwner=root;
 const status=node('p');status.className='muted';status.setAttribute('role','status');status.hidden=true;
 for(const word of words){
  const button=node('button','🔊 '+word);button.type='button';button.lang='en';
  button.addEventListener('click',()=>{
   status.hidden=true;
   window.ThinkFreelyWordClips?.play(playerOwner,'assets/pronunciation/atmosphere/en/'+word.toLowerCase()+'.mp3',reason=>{
    status.hidden=false;status.textContent=window.ThinkFreelyI18n?.t?.(reason==='recording'?'Stop recording before listening.':'Audio could not be played. Try again.')||(reason==='recording'?'Stop recording before listening.':'Audio could not be played. Try again.');
   });
  });
  wordsList.append(button);
 }
 audio.append(title,wordsList,status);
 audio.addEventListener('toggle',()=>{if(!audio.open)window.ThinkFreelyWordClips?.stop(playerOwner);});
 const hints=node('details'), hintsTitle=node('summary'), hintList=node('ol');
 hints.append(hintsTitle,hintList);
 const solution=node('details'), solutionTitle=node('summary'), list=node('ol');
 list.lang='en';list.append(...order.map(w=>node('li',w)));
 const source=node('a');source.href='https://science.nasa.gov/earth/earth-atmosphere/earths-atmosphere-a-multi-layered-cake/';source.target='_blank';source.rel='noopener noreferrer';
 solution.append(solutionTitle,list,source);
 root.append(audio,hints,solution);parent.append(root);
 return visible=>{
  if(!visible){window.ThinkFreelyWordClips?.stop(playerOwner);audio.open=hints.open=solution.open=false;status.hidden=true;}
  root.hidden=!visible;
  const s=strings();
  title.textContent=s[7];solutionTitle.textContent=s[8];source.textContent=s[9];
  const [hintHeader,...lines]=clues[document.documentElement.lang]||clues.en;
  hintsTitle.textContent=hintHeader;hintList.replaceChildren(...lines.map(line=>node('li',line)));
 };
}
async function background(){
 // Rasterize the built-in vector diagram so editable project export can use the normal PNG background format.
 const load=async path=>{const img=new Image();await new Promise((ok,no)=>{img.onload=ok;img.onerror=no;img.src=path;});return img;};
 const diagram=await load(src),c=document.createElement('canvas');c.width=960;c.height=720;
 c.getContext('2d').drawImage(diagram,0,0,c.width,c.height);
 const data=c.toDataURL('image/png');return {data,image:await load(data)};
}
window.ThinkFreelyAtmosphere=Object.freeze({strings,src,buildItems,supports,background});
})();
