/* A voluntary, localized welcome. No text entry and no mood is stored or sent. */
(()=>{
'use strict';
const url=new URL(location.href);
// Shared activities, projects linked elsewhere, and direct help links open without a detour.
const startWithWelcome=!url.hash&&[...url.searchParams.keys()].every(k=>['lang','release','v'].includes(k));
const by=id=>document.getElementById(id);
const root=by('tf-welcome'), tray=by('tf-welcome-board-tools'), art=by('art');
if(!root||!tray||!art)return;
const copy={
 cs:['Ahoj!','Jak se dnes máš?',['Dobře','Tak napůl','Dnes nic moc'],['To je fajn!','Klidně začni něčím malým.','Nemusíš nic vysvětlovat.'],'Co by ti dnes pomohlo nebo udělalo radost?','Poslechnout si slovíčka','Vybrat jinak','Rovnou na tabuli','Odpověď se neukládá.',['Co řekne mluvící pes?','Přidej šnekovi parťáka','Co se děje na tržišti?'],['Dokresli trojúhelník','Přidej stopu do sněhu','Dokresli něco do zahrady']],
 en:['Hi!','How are you today?',['Good','So-so','Not great'],['Good to hear!','It’s fine to start small.','You don’t have to explain.'],'What might help or make you smile today?','Listen to some words','Choose again','Go straight to the board','Your answer isn’t saved.',['What will the talking dog say?','Give the snail a friend','What’s happening at the market?'],['Turn a triangle into something','Leave a trail in the snow','Draw something in the garden']],
 uk:['Привіт!','Як ти сьогодні?',['Добре','Так собі','Не дуже'],['Приємно чути!','Можна почати з чогось простого.','Не потрібно нічого пояснювати.'],'Що сьогодні могло б тобі допомогти або порадувати?','Послухати слова','Обрати ще раз','Одразу до дошки','Твоя відповідь не зберігається.',['Що скаже пес, який уміє говорити?','Домалюй равликові друга','Що відбувається на ринку?'],['Перетвори трикутник на щось інше','Залиш слід на снігу','Домалюй щось у саду']],
 de:['Hallo!','Wie geht es dir heute?',['Gut','So lala','Nicht so gut'],['Das freut mich!','Du kannst klein anfangen.','Du musst nichts erklären.'],'Was könnte dir heute helfen oder Freude machen?','Wörter anhören','Neu wählen','Direkt zur Tafel','Deine Antwort wird nicht gespeichert.',['Was sagt der sprechende Hund?','Male der Schnecke einen Freund','Was passiert auf dem Markt?'],['Mach etwas aus einem Dreieck','Hinterlasse eine Spur im Schnee','Zeichne etwas in den Garten']],
 fr:['Salut !','Comment ça va aujourd’hui ?',['Bien','Comme ci, comme ça','Pas très bien'],['Ça fait plaisir !','Tu peux commencer par quelque chose de simple.','Tu n’as rien à expliquer.'],'Qu’est-ce qui pourrait t’aider ou te faire plaisir aujourd’hui ?','Écouter des mots','Choisir à nouveau','Aller directement au tableau','Ta réponse n’est pas enregistrée.',['Que va dire le chien qui parle ?','Dessine un ami pour l’escargot','Que se passe-t-il au marché ?'],['Transforme un triangle en autre chose','Laisse une trace dans la neige','Dessine quelque chose dans le jardin']],
 es:['¡Hola!','¿Cómo estás hoy?',['Bien','Regular','No muy bien'],['¡Me alegro!','Puedes empezar por algo sencillo.','No tienes que explicar nada.'],'¿Qué te ayudaría o te alegraría hoy?','Escuchar palabras','Elegir de nuevo','Ir directamente a la pizarra','Tu respuesta no se guarda.',['¿Qué dirá el perro que habla?','Dibuja un amigo para el caracol','¿Qué está pasando en el mercado?'],['Convierte un triángulo en otra cosa','Deja una huella en la nieve','Dibuja algo en el jardín']],
 sk:['Ahoj!','Ako sa dnes máš?',['Dobre','Tak napoly','Nič moc'],['To je fajn!','Pokojne začni niečím malým.','Nemusíš nič vysvetľovať.'],'Čo by ti dnes pomohlo alebo urobilo radosť?','Vypočuť si slovíčka','Vybrať znova','Rovno na tabuľu','Odpoveď sa neukladá.',['Čo povie hovoriaci pes?','Dokresli slimákovi kamaráta','Čo sa deje na trhovisku?'],['Dokresli trojuholník','Pridaj stopu do snehu','Dokresli niečo do záhrady']],
 it:['Ciao!','Come stai oggi?',['Bene','Così così','Non molto bene'],['Che bello!','Puoi cominciare con qualcosa di semplice.','Non devi spiegare nulla.'],'Che cosa potrebbe aiutarti o farti sorridere oggi?','Ascoltare qualche parola','Scegli di nuovo','Vai direttamente alla lavagna','La tua risposta non viene salvata.',['Che cosa dirà il cane parlante?','Disegna un amico per la lumaca','Che cosa succede al mercato?'],['Trasforma un triangolo in qualcos’altro','Lascia una traccia nella neve','Disegna qualcosa in giardino']]
};
const introduction={
 cs:'Jsem Pomerančový závodník. Mám hlavu plnou nápadů a rád ti jeden ukážu.',
 en:'I’m the Orange SnailRacer. My head is full of ideas, and I’d love to show you one.',
 uk:'Я Апельсиновий гонщик. У мене повно ідей, і я хочу показати тобі одну з них.',
 de:'Ich bin der Orangenflitzer. Mein Kopf steckt voller Ideen, und eine davon möchte ich dir zeigen.',
 fr:'Je suis le Bolide à l’orange. J’ai la tête pleine d’idées et j’aimerais t’en montrer une.',
 es:'Soy el Corredor Naranja. Tengo la cabeza llena de ideas y me gustaría enseñarte una.',
 sk:'Som Pomarančový pretekár. Mám hlavu plnú nápadov a rád ti jeden ukážem.',
 it:'Sono la Lumaca Arancina. Ho la testa piena di idee e mi piacerebbe mostrartene una.'
};
const osrMotto={
 cs:'🐌 Připraven k závodu. Předpokládaná rychlost: jeden nápad za zatáčku. 🤣',
 en:'🐌 Ready to race. Estimated speed: one idea per bend. 🤣',
 uk:'🐌 Готовий до перегонів. Орієнтовна швидкість: одна ідея за поворот. 🤣',
 de:'🐌 Bereit fürs Rennen. Geschätztes Tempo: eine Idee pro Kurve. 🤣',
 fr:'🐌 Prêt pour la course. Vitesse estimée : une idée par virage. 🤣',
 es:'🐌 Listo para la carrera. Velocidad estimada: una idea por curva. 🤣',
 sk:'🐌 Pripravený na preteky. Odhadovaná rýchlosť: jeden nápad za zákrutu. 🤣',
 it:'🐌 Pronta per la gara. Velocità stimata: un’idea per curva. 🤣'
};
const avatar=by('welcome-avatar');
const avatarAlt={cs:'Pomerančový závodník, šnek s pomerančem místo ulity',en:'The Orange SnailRacer, a snail with an orange for a shell',uk:'Апельсиновий гонщик, равлик з апельсином замість мушлі',de:'Der Orangenflitzer, eine Schnecke mit einer Orange als Haus',fr:'Le bolide à l’orange, un escargot avec une orange pour coquille',es:'El caracol corredor con una naranja por concha',sk:'Pomarančový pretekár, slimák s pomarančom namiesto ulity',it:'La lumaca da corsa con un’arancia al posto del guscio'};
const play=['talking-dog','object-remix','market'],calm=['triangle','winter','spring'];
let scene;
function initScene(){
 if(scene!==undefined)return;
 scene=Math.floor(Math.random()*play.length);
 try{
  // This counter is only the index of the last pair of examples in this tab.
  const key='think-freely-welcome-example', old=sessionStorage.getItem(key);
  if(/^[0-2]$/.test(old??''))scene=(Number(old)+1)%play.length;
  sessionStorage.setItem(key,String(scene));
 }catch{}
}
let mood=null;
const check=by('welcome-checkin'),response=by('welcome-response'),answer=by('welcome-answer'),
 back=by('welcome-back'),skip=by('welcome-skip'),listen=by('welcome-listen');
const moodButtons=[...root.querySelectorAll('[data-welcome-mood]')];
const [fun,quiet]=['welcome-play','welcome-calm'].map(by);
const put=(element,text)=>{if(element.textContent!==text)element.textContent=text;};
function starterLink(example,lang){
 const link=new URL(location.href);link.search='';link.hash='';
 link.searchParams.set('lang',lang);link.searchParams.set('example',example);
 return link.href;
}
function render(){
 const lang=document.documentElement.lang;
 const [hi,how,feel,replies,today,hear,again,direct,privacy,funTexts,calmTexts]=copy[lang]??copy.en;
 avatar.alt=avatarAlt[lang]??avatarAlt.en;
 put(by('welcome-osr-motto'),osrMotto[lang]??osrMotto.en);
 put(by('welcome-heading'),hi);put(by('welcome-intro'),introduction[lang]??introduction.en);put(by('welcome-question'),how);
 moodButtons.forEach((b,i)=>put(b.lastElementChild,feel[i]));
 put(answer,mood===null?'':replies[mood]);put(by('welcome-today'),today);
 put(listen.lastElementChild,hear);put(back,again);put(skip,direct);put(by('welcome-privacy'),privacy);
 fun.href=starterLink(play[scene],lang);quiet.href=starterLink(calm[scene],lang);
 put(fun.lastElementChild,funTexts[scene]);put(quiet.lastElementChild,calmTexts[scene]);
 check.hidden=mood!==null;response.hidden=back.hidden=mood===null;
}
const mainTools=document.querySelector('header .toptools');
const moved=[];
const observer=mainTools?new MutationObserver(gatherTools):null;
function gatherTools(){
 if(!mainTools)return;
 for(const el of [...mainTools.children]){
  if(el.id==='settingsToggle'||el.classList.contains('interface-language'))continue;
  const placeholder=document.createComment('board tool');
  el.before(placeholder);tray.append(el);
  moved.push([el,placeholder]);
 }
}
function close(toBoard=false){
 if(root.hidden)return;
 observer?.disconnect();
 root.hidden=tray.hidden=true;mood=null;
 for(const [el,placeholder] of moved.splice(0))placeholder.replaceWith(el);
 if(toBoard){
  art.tabIndex=-1;art.focus({preventScroll:true});art.scrollIntoView({block:'start'});
 }
}
function showWelcome(focus=false){
 initScene();mood=null;render();
 if(root.hidden){
  root.hidden=tray.hidden=false;
  gatherTools();
  observer?.observe(mainTools,{childList:true});
 }
 if(focus){
  const heading=by('welcome-heading');
  heading.tabIndex=-1;heading.focus({preventScroll:true});
  root.scrollIntoView({block:'start'});
 }
}
tray.addEventListener('click',()=>close(),true);
art.addEventListener('click',()=>close());
art.addEventListener('pointerup',()=>close());
art.addEventListener('keydown',e=>{if(e.key!=='Tab')close();});
moodButtons.forEach((b,i)=>b.addEventListener('click',()=>{mood=i;render();answer.focus({preventScroll:true});}));
back.addEventListener('click',()=>{mood=null;render();moodButtons[0].focus();});
skip.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();close(true);});
listen.addEventListener('click',()=>{close();by('createToggle').click();});
document.addEventListener('thinkfreely:interface-language',()=>{if(!root.hidden)render();});
window.addEventListener('hashchange',()=>{if(location.hash)close();});
avatar.src='assets/examples/object-remix-board.webp';
document.addEventListener('click',e=>{
 if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!e.target.closest?.('a.starterHome[href="#think-freely-home"]'))return;
 e.preventDefault();
 // Return to the welcome without touching the live board or loading the old example again on refresh.
 const home=new URL(location.href);
 home.searchParams.delete('example');
 home.searchParams.delete('sample');
 home.hash='';
 try{history.replaceState(history.state,'',home.href);}catch{}
 showWelcome(true);
});
if(startWithWelcome)showWelcome();
})();
