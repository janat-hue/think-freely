/* Optional starter activity. No changes to the work on the board. */
(()=>{
'use strict';
const copy={
cs:['Přiřaď názvy k surovinám','Vyber slovo pod obrázky a pak klepni na surovinu. Až budeš chtít, zkontroluj své dvojice.','Slova k výběru','Ověřit dvojice','Teď klepni na obrázek, jehož název chceš zjistit.','Nápověda s obrázky','Zkusit znovu','Poslechnout výslovnost','Zvuk teď není dostupný.','Co ti pomohlo poznat, co je co? Ukaž na detail nebo o něm někomu řekni.','Sedí','Zkus porovnat','Přiřazeno',['Dlouhý bílý stonek s plochými zelenými listy','Světlý špičatý kořen','Jemné zelené lístky tenké jako nitky','Široké zelené lístky se zubatým okrajem']],
en:['Match the ingredients','Choose a word below the pictures, then tap an ingredient. Check your matches when you’re ready.','Words to choose from','Check my matches','Now tap a picture to reveal its name.','Picture clues','Try again','Listen to pronunciation','Audio isn’t available right now.','What helped you recognise each ingredient? Point to a detail or tell someone about it.','Matches','Compare again','Matched',['Long white stalk with flat green leaves','Pale pointed root','Fine green leaves like threads','Broad green leaves with toothed edges']],
uk:['Добери назви до продуктів','Вибери слово під малюнками, а потім натисни на продукт. Перевір свої пари, коли будеш готовий або готова.','Слова на вибір','Перевірити пари','Тепер натисни на малюнок, щоб побачити назву.','Підказки з малюнками','Спробувати ще раз','Послухати вимову','Звук зараз недоступний.','Що допомогло тобі впізнати кожен продукт? Покажи деталь або розкажи про неї.','Збігається','Порівняй ще раз','Вибрана назва',['Довге біле стебло з пласким зеленим листям','Світлий загострений корінь','Тонке зелене листя, схоже на нитки','Широке зелене листя із зубчастими краями']],
de:['Ordne die Zutaten zu','Wähle ein Wort unter den Bildern und tippe dann auf eine Zutat. Prüfe deine Zuordnungen, wenn du so weit bist.','Wörter zur Auswahl','Zuordnungen prüfen','Tippe jetzt auf ein Bild, um den Namen zu sehen.','Bildhilfe','Noch einmal','Aussprache anhören','Audio ist gerade nicht verfügbar.','Was hat dir geholfen, die Zutaten zu erkennen? Zeig auf ein Detail oder erzähl jemandem davon.','Passt','Vergleiche noch einmal','Zugeordnet',['Langer weißer Schaft mit flachen grünen Blättern','Helle spitze Wurzel','Feine grüne Blätter wie Fäden','Breite grüne Blätter mit gezacktem Rand']],
fr:['Associe les noms aux ingrédients','Choisis un mot sous les images, puis touche un ingrédient. Vérifie tes associations quand tu veux.','Mots à choisir','Vérifier mes associations','Touche maintenant une image pour découvrir son nom.','Indices en images','Réessayer','Écouter la prononciation','Le son n’est pas disponible pour le moment.','Qu’est-ce qui t’a aidé à reconnaître les ingrédients ? Montre un détail ou parle-en à quelqu’un.','Ça correspond','Compare encore','Nom choisi',['Longue tige blanche aux feuilles vertes aplaties','Racine claire et pointue','Fines feuilles vertes comme des fils','Larges feuilles vertes aux bords dentés']],
es:['Une los nombres con los ingredientes','Elige una palabra debajo de las imágenes y toca un ingrediente. Comprueba las parejas cuando quieras.','Palabras para elegir','Comprobar mis parejas','Ahora toca una imagen para ver su nombre.','Pistas con imágenes','Volver a intentarlo','Escuchar la pronunciación','El audio no está disponible en este momento.','¿Qué te ayudó a reconocer cada ingrediente? Señala un detalle o cuéntaselo a alguien.','Coincide','Compara otra vez','Nombre elegido',['Tallo blanco largo con hojas verdes planas','Raíz clara y puntiaguda','Hojas verdes finas como hilos','Hojas verdes anchas con bordes dentados']],
sk:['Priraď názvy k surovinám','Vyber slovo pod obrázkami a potom ťukni na surovinu. Keď budeš chcieť, skontroluj svoje dvojice.','Slová na výber','Skontrolovať dvojice','Teraz ťukni na obrázok, ktorého názov chceš zistiť.','Pomôcka s obrázkami','Skúsiť znova','Vypočuť si výslovnosť','Zvuk teraz nie je dostupný.','Čo ti pomohlo zistiť, čo je čo? Ukáž na detail alebo o ňom niekomu povedz.','Sedí','Skús porovnať','Priradené',['Dlhá biela stonka s plochými zelenými listami','Svetlý špicatý koreň','Jemné zelené lístky tenké ako nitky','Široké zelené lístky so zúbkovaným okrajom']],
it:['Abbina i nomi agli ingredienti','Scegli una parola sotto le immagini, poi tocca un ingrediente. Controlla gli abbinamenti quando vuoi.','Parole da scegliere','Controlla gli abbinamenti','Ora tocca un’immagine per scoprire il suo nome.','Indizi con immagini','Riprova','Ascolta la pronuncia','L’audio non è disponibile al momento.','Che cosa ti ha aiutato a riconoscere ogni ingrediente? Indica un dettaglio o raccontalo a qualcuno.','Corrisponde','Confronta di nuovo','Abbinato',['Lungo gambo bianco con foglie verdi piatte','Radice chiara e appuntita','Foglie verdi sottili come fili','Foglie verdi larghe con bordi dentati']]
};
const ingredients=[
 ['photo-produce-leek','Leek'],['photo-produce-root-parsley','Parsley root'],
 ['photo-produce-dill','Dill'],['photo-produce-lovage','Lovage']
];
const images=[2,0,3,1];
const englishClips=['leek','parsley-root','dill','lovage'];
let playing=null;
function stopClip(){
 if(!playing)return;
 const clip=playing;playing=null;clip.pause();
}
document.getElementById('record')?.addEventListener('click',stopClip,true);
document.addEventListener('thinkfreely:interface-language',stopClip);
document.addEventListener('thinkfreely:practice-language',stopClip);
window.addEventListener('pagehide',stopClip);

const E=(tag,cls)=>Object.assign(document.createElement(tag),cls?{className:cls}:{});
function button(){const b=E('button');b.type='button';return b;}
function wordsLanguage(){return window.ThinkFreelySoupLanguage?.()||document.documentElement.lang;}
function mount(anchor){
 const panel=E('details','soup-match'),title=E('summary'),body=E('div','soup-body');
 panel.setAttribute('data-ui-preserve','');panel.append(title,body);anchor.after(panel);
 const intro=E('p'),grid=E('div','soup-grid'),wordTitle=E('p','soup-word-title'),words=E('div','soup-words'),actions=E('div','soup-actions'),check=button(),reset=button(),hint=E('details','soup-hint'),hintTitle=E('summary'),hintGrid=E('div','soup-grid'),question=E('p'),status=E('p','soup-status');
 status.setAttribute('role','status');status.setAttribute('aria-atomic','true');
 grid.setAttribute('role','group');words.setAttribute('role','group');
 actions.append(check,reset);hint.append(hintTitle,hintGrid);body.append(intro,grid,wordTitle,words,actions,hint,question,status);
 let selected=null,attempts=new Map(),revealed=new Set(),checked=false;
 const t=()=>copy[document.documentElement.lang]||copy.en;
 const name=i=>window.ThinkFreelyObjectLocales.label(...ingredients[i],wordsLanguage());
 const say=i=>{
  const lang=wordsLanguage(),pronunciation=window.ThinkFreelyPracticePronunciation;
  stopClip();
  if(lang!=='en'){pronunciation.speak(name(i),lang,err=>{status.textContent=err?t()[8]:'';});return;}
  if(!document.getElementById('stopRecord')?.disabled){status.textContent=t()[8];return;}
  pronunciation.stop();
  status.textContent='';
  const clip=new Audio('assets/pronunciation/soup/en/'+englishClips[i]+'.mp3');
  playing=clip;
  const fail=()=>{if(playing===clip){playing=null;status.textContent=t()[8];}};
  clip.addEventListener('error',fail,{once:true});
  clip.addEventListener('ended',()=>{if(playing===clip)playing=null;},{once:true});
  // Start synchronously from the tap. No voice services or device voice selection.
  try{clip.play()?.catch(fail);}catch{fail();}
 };
 const makeAudio=()=>{const b=button();b.className='soup-audio';b.textContent='🔊';return b;};
 const cards=images.map((i,pos)=>{
  const card=E('div','soup-card'),pick=button(),num=E('span'),picked=E('span'),answer=E('div','soup-answer'),nameText=E('span'),audio=makeAudio();
  pick.className='soup-pick';num.textContent=String(pos+1);num.className='soup-number';
  pick.append(num,window.ThinkFreelyRealistic.preview(ingredients[i][0]),picked);
  audio.onclick=()=>say(i);answer.append(nameText,audio);card.append(pick,answer);grid.append(card);
  pick.onclick=()=>{
   if(checked){revealed.add(i);update();status.textContent=name(i);return;}
   if(selected===null){status.textContent=t()[1];return;}
   for(const [j,w] of attempts)if(w===selected)attempts.delete(j);
   attempts.set(i,selected);selected=null;update();status.textContent=t()[12]+': '+name(attempts.get(i));
  };
  return {i,pick,picked,answer,nameText,audio};
 });
 const bank=ingredients.map((_,i)=>{
  const b=button();words.append(b);
  b.onclick=()=>{selected=selected===i?null:i;status.textContent='';update();};
  const item=E('div','soup-card'),label=E('span'),audio=makeAudio();
  item.append(window.ThinkFreelyRealistic.preview(ingredients[i][0]),label,audio);hintGrid.append(item);
  audio.onclick=()=>say(i);return {i,b,label,audio};
 });
 function update(){
  const [heading,how,bankTitle,verify,after,clues,again,listen,,why,yes,retry,,descriptions]=t();
  const lang=wordsLanguage(),hasAudio=lang==='en'||window.ThinkFreelyPracticePronunciation.hasVoice(lang);
  title.textContent=heading;intro.textContent=checked?after:how;grid.setAttribute('aria-label',heading);wordTitle.textContent=bankTitle;words.setAttribute('aria-label',bankTitle);
  check.textContent=verify;check.hidden=checked;check.disabled=attempts.size===0;reset.textContent=again;reset.hidden=!checked;
  hintTitle.textContent=clues;question.textContent=why;question.hidden=!checked;
  for(const {i,b,label,audio} of bank){
   b.textContent=label.textContent=name(i);b.lang=label.lang=lang;b.disabled=checked;b.setAttribute('aria-pressed',String(selected===i));
   audio.setAttribute('aria-label',listen+': '+name(i));audio.hidden=!hasAudio;
  }
  for(const {i,pick,picked,answer,nameText,audio} of cards){
   const w=attempts.get(i),old=w===undefined?'':name(w),result=checked&&old?(w===i?yes:retry):'';
   picked.textContent=old;picked.lang=lang;
   pick.setAttribute('aria-label',descriptions[i]+(old?' · '+old:'')+(result?' · '+result:''));
   answer.hidden=!revealed.has(i);nameText.textContent=name(i);nameText.lang=lang;audio.hidden=!hasAudio;
   audio.setAttribute('aria-label',listen+': '+name(i));
   pick.title=result;pick.dataset.result=result?(w===i?'yes':'retry'):'';
   const existing=pick.querySelector('.soup-result');
   if(existing)existing.remove();
   if(result){const tag=E('span','soup-result');tag.textContent=result;pick.append(tag);}
  }
 }
 check.onclick=()=>{checked=true;selected=null;update();status.textContent=t()[4];cards[0].pick.focus();};
 reset.onclick=()=>{checked=false;attempts.clear();revealed.clear();stopClip();window.ThinkFreelyPracticePronunciation.stop();update();status.textContent='';bank[0].b.focus();};
 panel.addEventListener('toggle',()=>{if(!panel.open){stopClip();window.ThinkFreelyPracticePronunciation.stop();}else update();});
 document.addEventListener('thinkfreely:interface-language',()=>{status.textContent='';update();});
 document.addEventListener('thinkfreely:practice-language',()=>{status.textContent='';update();});
 window.speechSynthesis?.addEventListener?.('voiceschanged',update);
 update();return panel;
}
const params=new URLSearchParams(location.search);
const sample=document.getElementById('starterPicture');
if(sample){
 const panel=mount(document.getElementById('winterExampleImage'));
 const show=()=>{panel.hidden=sample.value!=='soup';if(panel.hidden)panel.open=false;};
 sample.addEventListener('change',show);show();
}
if(params.get('example')==='soup')mount(document.getElementById('stage'));
})();
