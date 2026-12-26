/* Optional phrase support in the comic editor. No translation service or network requests. */
(()=>{
'use strict';
const form=document.getElementById('speechBubbleForm'),input=document.getElementById('speechBubbleText'),dialog=document.getElementById('speechBubbleDialog');
if(!form||!input||!dialog)return;
const languages={cs:'Čeština',en:'English',de:'Deutsch',fr:'Français',es:'Español',sk:'Slovenčina',it:'Italiano',uk:'Українська'};
// The same meanings in every language; ellipses are invitations to complete a sentence.
const bank={
cs:['Ahoj!','Dobrý den!','Jak se jmenuješ?','Jmenuji se …','Jsem …','Pracuji v této škole.','Jsem školnice.','Co děláš?','Kde je …?','Co je to?','Můžeš mi pomoct?','Nerozumím.','Můžeš to zopakovat?','Děkuji!','Vidím …','Tady je …','Potřebuji …','Hledám …','Líbí se mi …','Mám radost!'],
en:['Hi!','Good morning!','What’s your name?','My name is …','I’m …','I work at this school.','I’m the school caretaker.','What are you doing?','Where is …?','What is this?','Can you help me?','I don’t understand.','Can you say that again?','Thank you!','I can see …','Here is …','I need …','I’m looking for …','I like …','I’m happy!'],
de:['Hallo!','Guten Morgen!','Wie heißt du?','Ich heiße …','Ich bin …','Ich arbeite an dieser Schule.','Ich bin die Hausmeisterin der Schule.','Was machst du?','Wo ist …?','Was ist das?','Kannst du mir helfen?','Ich verstehe nicht.','Kannst du das wiederholen?','Danke!','Ich sehe …','Hier ist …','Ich brauche …','Ich suche …','Mir gefällt …','Ich freue mich!'],
fr:['Salut !','Bonjour !','Comment tu t’appelles ?','Je m’appelle …','Je suis …','Je travaille dans cette école.','Je suis la gardienne de l’école.','Qu’est-ce que tu fais ?','Où est … ?','Qu’est-ce que c’est ?','Tu peux m’aider ?','Je ne comprends pas.','Tu peux répéter ?','Merci !','Je vois …','Voici …','J’ai besoin de …','Je cherche …','J’aime bien …','Ça me fait plaisir !'],
es:['¡Hola!','¡Buenos días!','¿Cómo te llamas?','Me llamo …','Soy …','Trabajo en esta escuela.','Soy la conserje de la escuela.','¿Qué haces?','¿Dónde está …?','¿Qué es esto?','¿Puedes ayudarme?','No entiendo.','¿Puedes repetirlo?','¡Gracias!','Veo …','Aquí está …','Necesito …','Busco …','Me gusta …','¡Qué alegría!'],
sk:['Ahoj!','Dobrý deň!','Ako sa voláš?','Volám sa …','Som …','Pracujem v tejto škole.','Som školníčka.','Čo robíš?','Kde je …?','Čo je to?','Môžeš mi pomôcť?','Nerozumiem.','Môžeš to zopakovať?','Ďakujem!','Vidím …','Tu je …','Potrebujem …','Hľadám …','Páči sa mi …','Teším sa!'],
it:['Ciao!','Buongiorno!','Come ti chiami?','Mi chiamo …','Sono …','Lavoro in questa scuola.','Sono la collaboratrice scolastica.','Che cosa fai?','Dov’è …?','Che cos’è questo?','Puoi aiutarmi?','Non capisco.','Puoi ripetere?','Grazie!','Vedo …','Ecco …','Ho bisogno di …','Sto cercando …','Mi piace …','Che gioia!'],
uk:['Привіт!','Добрий день!','Як тебе звати?','Мене звати …','Я …','Я працюю в цій школі.','Я доглядаю за школою.','Що ти робиш?','Де …?','Що це?','Можеш мені допомогти?','Я не розумію.','Можеш повторити?','Дякую!','Я бачу …','Ось …','Мені потрібно …','Я шукаю …','Мені подобається …','Я радію!']
};
const copy={
cs:['Větná nápověda','Klikni na frázi. Vloží se na místo kurzoru nebo nahradí označený text. Můžeš ji upravit.','Procvičuji','Nápověda v jazyce','Bez překladu','Vyber téma','Pozdravy a představení','Postavy a otázky','Když potřebuji pomoc','Co vidím a potřebuji','Fráze je příliš dlouhá. Zkrať text v bublině.'],
en:['Sentence help','Choose a phrase to insert it at the cursor or replace selected text. You can edit it.','Practising','Help language','No translation','Choose a topic','Greetings and introductions','Characters and questions','When I need help','What I see and need','That phrase is too long. Shorten the bubble text.'],
de:['Satzhilfe','Wähle einen Satz. Er wird an der Cursorposition eingefügt oder ersetzt markierten Text. Du kannst ihn ändern.','Übungssprache','Hilfssprache','Ohne Übersetzung','Thema wählen','Begrüßen und vorstellen','Figuren und Fragen','Wenn ich Hilfe brauche','Was ich sehe und brauche','Der Satz ist zu lang. Kürze den Text in der Sprechblase.'],
fr:['Aide pour les phrases','Choisis une phrase pour l’insérer au curseur ou remplacer le texte sélectionné. Tu peux la modifier.','Langue à pratiquer','Langue de l’aide','Sans traduction','Choisis un thème','Saluer et se présenter','Personnages et questions','Quand j’ai besoin d’aide','Ce que je vois et ce dont j’ai besoin','Cette phrase est trop longue. Raccourcis le texte de la bulle.'],
es:['Ayuda para formar frases','Elige una frase para insertarla donde está el cursor o sustituir el texto seleccionado. Puedes modificarla.','Idioma de práctica','Idioma de ayuda','Sin traducción','Elige un tema','Saludos y presentaciones','Personajes y preguntas','Cuando necesito ayuda','Lo que veo y necesito','La frase es demasiado larga. Acorta el texto del bocadillo.'],
sk:['Vetná nápoveda','Klikni na frázu. Vloží sa na miesto kurzora alebo nahradí označený text. Môžeš ju upraviť.','Precvičujem si','Jazyk nápovedy','Bez prekladu','Vyber tému','Pozdravy a predstavenie','Postavy a otázky','Keď potrebujem pomoc','Čo vidím a potrebujem','Fráza je príliš dlhá. Skráť text v bubline.'],
it:['Aiuto per le frasi','Scegli una frase per inserirla nella posizione del cursore o sostituire il testo selezionato. Puoi modificarla.','Lingua da praticare','Lingua di supporto','Senza traduzione','Scegli un tema','Saluti e presentazioni','Personaggi e domande','Quando ho bisogno di aiuto','Quello che vedo e mi serve','La frase è troppo lunga. Accorcia il testo del fumetto.'],
uk:['Підказки для речень','Вибери фразу: вона вставиться в місце курсора або замінить виділений текст. Її можна змінити.','Мова для практики','Мова підказки','Без перекладу','Вибери тему','Вітання і знайомство','Персонажі та запитання','Коли потрібна допомога','Що я бачу і що мені потрібно','Фраза задовга. Скороти текст у хмаринці.']
};
const topics=[[0,1,2,3,4],[5,6,7,8,9],[10,11,12,13],[14,15,16,17,18,19]];
const sceneData=window.ThinkFreelyScenePhrases||{topics:{},sceneTopics:{}};
const sceneIds=Object.keys(sceneData.topics);
const topicCopy={
 cs:['Obecné věty','Podle situace','Téma se nabídne podle pozadí. Můžeš si vybrat i jiné.'],
 en:['General phrases','By situation','The background suggests a topic. You can choose a different one.'],
 de:['Allgemeine Sätze','Nach Situation','Der Hintergrund schlägt ein Thema vor. Du kannst auch ein anderes wählen.'],
 fr:['Phrases générales','Par situation','Le décor propose un thème. Tu peux aussi en choisir un autre.'],
 es:['Frases generales','Por situación','El fondo sugiere un tema. Puedes elegir otro.'],
 sk:['Všeobecné vety','Podľa situácie','Téma sa ponúkne podľa pozadia. Môžeš si vybrať aj inú.'],
 it:['Frasi generali','Per situazione','Lo sfondo suggerisce un tema. Puoi sceglierne un altro.'],
 uk:['Загальні фрази','За ситуацією','Фон підказує тему. Можна вибрати іншу.']
};
let lastScene=null;
const el=(tag,attrs={})=>{const n=document.createElement(tag);for(const [k,v]of Object.entries(attrs))n.setAttribute(k,v);return n};
const details=el('details',{id:'bubbleLanguageHelp','data-ui-preserve':''}),summary=el('summary'),tip=el('p'),grid=el('div',{class:'bubbleLangGrid'}),list=el('div',{class:'bubblePhraseList',id:'bubblePhraseList'}),status=el('p',{role:'status',class:'muted'});
function picker(id,values){const l=el('label',{for:id}),caption=el('span'),s=el('select',{id});for(const c of values){const o=new Option(languages[c]||'',c);if(languages[c])o.lang=c;s.append(o);}l.append(caption,s);return {l,caption,s}}
const target=picker('bubblePracticeLanguage',Object.keys(languages)),help=picker('bubbleHelpLanguage',['none',...Object.keys(languages)]),topic=picker('bubblePhraseTopic',['0','1','2','3',...sceneIds]);
const generalGroup=el('optgroup'),sceneGroup=el('optgroup');
const topicOptions=[...topic.s.options];generalGroup.append(...topicOptions.slice(0,topics.length));sceneGroup.append(...topicOptions.slice(topics.length));
topic.s.append(generalGroup);if(sceneIds.length)topic.s.append(sceneGroup);
topic.s.value='0';
grid.append(target.l,help.l);details.append(summary,tip,grid,topic.l,list,status);form.children[0].after(details);
const style=el('style');style.textContent='#speechBubbleDialog{max-height:calc(100dvh - 24px);overflow-y:auto;box-sizing:border-box}#bubbleLanguageHelp{margin:.45rem 0;padding:.5rem .65rem;border:1px solid var(--line);border-radius:8px;min-width:0}#bubbleLanguageHelp summary{cursor:pointer;min-height:40px;display:list-item;padding:8px 0;font-weight:650}#bubbleLanguageHelp p{margin:.25rem 0 .45rem;font-size:.92em}#bubbleLanguageHelp label{display:grid;min-width:0;gap:4px;font-size:.87em}#bubbleLanguageHelp select{min-width:0;width:100%;min-height:44px}#bubbleLanguageHelp .bubbleLangGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:8px}#bubbleLanguageHelp .bubblePhraseList{display:grid;gap:5px;margin-top:8px;max-height:200px;overflow:auto;overscroll-behavior:contain;padding:2px}#bubbleLanguageHelp .bubblePhraseList button{text-align:start;white-space:normal;min-height:44px;display:grid;gap:2px;padding:8px;overflow-wrap:anywhere;width:100%}#bubbleLanguageHelp .bubblePhraseList small{font-weight:400;font-size:.9em}';
document.head.append(style);
const valid=(value)=>Object.hasOwn(bank,value);
const locale=()=>valid(document.documentElement.lang)?document.documentElement.lang:'en';
function render(){
 const loc=locale(),c=copy[loc],tc=topicCopy[loc],lang=target.s.value,gloss=help.s.value,scene=sceneData.topics[topic.s.value];
 const indices=topics[Number(topic.s.value)]||topics[0];
 const phrases=scene?scene.phrases[lang]:indices.map(i=>bank[lang][i]);
 const translations=valid(gloss)&&gloss!==lang?(scene?scene.phrases[gloss]:indices.map(i=>bank[gloss][i])):null;
 summary.textContent=c[0];tip.textContent=c[1]+' '+tc[2];target.caption.textContent=c[2];help.caption.textContent=c[3];help.s.options[0].textContent=c[4];topic.caption.textContent=c[5];
 generalGroup.label=tc[0];sceneGroup.label=tc[1];
 for(let i=0;i<topics.length;i++)topicOptions[i].textContent=c[i+6];
 sceneIds.forEach((id,i)=>topicOptions[topics.length+i].textContent=sceneData.topics[id].labels[loc]);
 list.replaceChildren();list.scrollTop=0;status.textContent='';
 for(const [i,sentence] of phrases.entries()){
  const b=el('button',{type:'button'}),phrase=el('strong',{lang});phrase.textContent=sentence;b.append(phrase);
  if(translations){const g=el('small',{lang:gloss});g.textContent=translations[i];b.append(g)}
  b.addEventListener('click',()=>{
   // Work only in the draft; the existing Save/Cancel/Undo workflow still applies.
   const start=input.selectionStart,end=input.selectionEnd;
   const before=input.value.slice(0,start),after=input.value.slice(end);
   const prefix=before&&!/\s$/.test(before)?' ':'',suffix=after&&!/^\s/.test(after)?' ':'';
   const addition=prefix+sentence+suffix;
   if(input.value.length-(end-start)+addition.length>input.maxLength){status.textContent=c[10];return;}
   input.setRangeText(addition,start,end,'end');
   input.dispatchEvent(new Event('input',{bubbles:true}));status.textContent='';
   input.focus({preventScroll:true});
  });list.append(b)
 }
}
function syncOnOpen(){
 const gallery=document.getElementById('galleryListenLanguage')?.value;
 const hint=document.getElementById('gallerySupportLanguage')?.value;
 const fallback=window.ThinkFreelyGalleryLanguage?.()||window.ThinkFreelyPracticeLanguage?.()||'en';
 target.s.value=valid(gallery)?gallery:valid(fallback)?fallback:'en';
 help.s.value=valid(hint)?hint:locale();
 // Use the active built-in background as a suggestion, not a restriction.
 // If a learner chose a different topic, keep it while that background stays unchanged.
 const sceneKey=typeof state!=='undefined'&&!state.reference?state.scene:'custom';
 if(sceneKey!==lastScene){
  topic.s.value=sceneData.sceneTopics[sceneKey]||'0';lastScene=sceneKey;
 }
 details.open=false;render();
}
target.s.addEventListener('change',render);help.s.addEventListener('change',render);topic.s.addEventListener('change',render);
document.addEventListener('thinkfreely:interface-language',()=>{if(dialog.open)render()});
new MutationObserver(()=>{if(dialog.open)syncOnOpen()}).observe(dialog,{attributes:true,attributeFilter:['open']});
syncOnOpen();
})();
