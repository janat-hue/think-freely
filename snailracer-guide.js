/* Local wayfinding: only opens controls already on the page. No input, AI or network calls. */
(()=>{
'use strict';
const by=id=>document.getElementById(id);
const layout=by('art')?.closest('.layout');
if(!layout)return;
const text={
 cs:{
 label:'Kde co najdu?',intro:'Co chceš na tabuli udělat?',back:'Jiná otázka',show:'Ukázat mi to',error:'Tento krok teď nejde otevřít. Zkus jinou otázku nebo návod „Jak používat Think Freely“.',
 rows:[
 ['Co je Think Freely?','Je to tabule, na které můžeš ukázat svůj nápad. Nakresli ho, poskládej z obrázků nebo ho napiš či nahraj hlasem. Klidně začni jednou věcí.'],
 ['Jak přidám obrázek?','V Objektech vyber obrázek z galerie a stiskni Přidat. Pro obrázek ze svého zařízení zvol na tabuli Vložit.','Najít obrázek v galerii','Vložit vlastní obrázek'],
 ['Kde změním jazyk?','Jazyk ovládání změníš nahoře. V Objektech si zvlášť vybereš jazyk, který chceš procvičovat, a jazyk nápovědy.','Jazyk ovládání','Jazyk procvičování','Jazyk nápovědy'],
 ['Kde najdu hotový úkol?','Otevři Hotové obrázky a nápady pro začátek. V nabídce Vyber obrázek si zvol téma.'],
 ["Jak stáhnu výsledek nebo uložím práci na později?", "Chceš výsledek poslat nebo vytisknout? V nabídce Sdílej a pokračuj ulož obrázek (PNG nebo JPEG), text (TXT) nebo nahrávku (MP3). Chceš na tabuli příště pokračovat? Ulož upravitelný projekt (.json) a později ho otevři přímo v Think Freely přes Otevřít projekt. Nahrávka se ukládá zvlášť.", "Ukázat stažení výsledku", "Ukázat uložení projektu"],
 ["Jak stáhnu MP3?","V Piš nebo mluv nahraj nebo přidej zvuk. Pak zvol Sdílej a pokračuj → Uložit nahrávku. Stažení z přehrávače může uložit jiný formát než MP3.","Ukázat první krok","Návod na MP3 krok za krokem"],
 ["Kde najdu stažené soubory?", "Windows: Průzkumník → Stažené soubory. Mac: Finder → Stažené. Android: Soubory → Stažené. iPhone nebo iPad: Soubory → Stažené. Když soubor nevidíš, zkontroluj seznam stažených souborů v prohlížeči. Projekt .json si můžeš dát do vlastní složky. MP3 ulož zvlášť.", "Ukázat tip ke složce"],
 ["Jak pokračuju v projektu na stejném nebo jiném zařízení?", "Přenes stažený projekt (.json), třeba přes USB nebo schválené úložiště. Na druhém zařízení otevři Think Freely v prohlížeči a zvol Uložit / otevřít projekt → Otevřít projekt. Vyber soubor .json. Na stejném zařízení přenos přeskoč. PNG není upravitelný projekt. Jinou rozpracovanou práci nejdřív ulož.", "Ukázat Otevřít projekt", "Návod krok za krokem"],
 ]},
 en:{
 label:'Where do I find it?',intro:'What would you like to do on the board?',back:'Another question',show:'Show me',error:'This step isn’t available right now. Try a different question or “How to use Think Freely”.',
 rows:[
 ['What is Think Freely?','It’s a board for showing an idea. Draw it, build it with pictures, write it or record yourself saying it. Start with one thing.'],
 ['How do I add a picture?','Choose a picture in Objects and press Add. To use one from your device, choose Insert on the board.','Find a picture in the gallery','Insert my own picture'],
 ['Where do I change the language?','Change the board language at the top. In Objects, you can separately choose a language to practise and a language for help.','Board language','Practice language','Help language'],
 ['Where are the ready-made tasks?','Open Ready-made pictures and ideas to start with. Use Choose a picture to pick a topic.'],
 ["How do I download the result or save my work for later?", "Want to share or print the result? In Keep / share, save a picture (PNG or JPEG), text (TXT) or a recording (MP3). Want to carry on another day? Save an editable project (.json) and later use Open project in Think Freely. Audio is saved separately.", "Show me where to download the result", "Show me where to save a project"],
 ["How do I download an MP3?","First record or add audio in Write / speak. Then choose Share & continue → Save audio. Downloading from the audio player may save a file in a different format.","Show me the first step","MP3 guide, step by step"],
 ["Where are my downloads?", "Windows: File Explorer → Downloads. Mac: Finder → Downloads. Android: Files → Downloads. iPhone or iPad: Files → Downloads. If the file isn’t there, check your browser’s downloads list. You can keep the .json project in your own folder. Save MP3 audio separately.", "Show me the folder tip"],
 ["How do I continue on the same or another device?", "Copy your downloaded .json project to the other device, for example via USB or approved storage. Open Think Freely in a browser there and choose Save / open project → Open project. Select the .json file. On the same device, skip the transfer. A PNG isn’t editable. Save any other work on the board first.", "Show me Open project", "Step-by-step guide"],
 ]},
 uk:{
 label:'Де що знайти?',intro:'Що ти хочеш зробити на дошці?',back:'Інше запитання',show:'Покажи мені',error:'Зараз не вдалося відкрити цей крок. Обери інше запитання або відкрий інструкцію з користування Think Freely.',
 rows:[
 ['Що таке Think Freely?','Це дошка, на якій можна показати свою ідею: намалювати, скласти з малюнків, написати або записати голосом. Можна почати з чогось одного.'],
 ['Як додати малюнок?','Обери малюнок у розділі «Об’єкти» й натисни «Додати». Щоб використати малюнок зі свого пристрою, обери «Вставити» на дошці.','Знайти малюнок у галереї','Вставити свій малюнок'],
 ['Де змінити мову?','Мову кнопок і меню можна змінити вгорі. У розділі «Об’єкти» окремо обираються мова практики й мова підказки.','Мова кнопок і меню','Мова практики','Мова підказки'],
 ['Де знайти готове завдання?','Відкрий розділ «Готові зображення та ідеї» й обери тему зі списку малюнків.'],
 ["Як завантажити результат або зберегти роботу на потім?", "Хочеш поділитися результатом чи роздрукувати його? У меню збереження та поширення збережи зображення (PNG або JPEG), текст (TXT) або запис (MP3). Хочеш продовжити роботу на дошці? Збережи проєкт для редагування (.json), а згодом відкрий його в Think Freely через «Відкрити проєкт». Аудіо зберігається окремо.", "Покажи, де завантажити результат", "Покажи, де зберегти проєкт"],
 ["Як завантажити MP3?","Спершу запиши або додай звук у розділі «Пиши або говори». Потім у меню збереження та поширення обери «Зберегти аудіо». Плеєр може зберегти файл в іншому форматі.","Покажи перший крок","Покрокова інструкція англійською"],
 ["Де знайти завантажені файли?", "Windows: Провідник → Завантаження. Mac: Finder → Завантаження. Android: Файли → Завантаження. iPhone або iPad: Файли → Завантаження. Якщо файлу там немає, перевір список завантажень у браузері. Проєкт .json можна зберегти у власній папці, а запис MP3 — окремо.", "Покажи пораду щодо папки"],
 ["Як продовжити роботу на цьому або іншому пристрої?", "Перенеси завантажений проєкт .json на інший пристрій, наприклад через USB або дозволене сховище. Відкрий там Think Freely у браузері та обери «Зберегти / відкрити проєкт» → «Відкрити проєкт». Вибери файл .json. На тому самому пристрої переносити нічого не потрібно. PNG — лише зображення. Спочатку збережи іншу незавершену роботу на дошці.", "Покажи, де відкрити проєкт", "Покрокова інструкція англійською"],
 ]}
};
const make=(tag,attrs={})=>{const el=document.createElement(tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);return el};
const button=()=>make('button',{type:'button'});
const host=make('section',{id:'snailGuide',class:'snail-guide','data-ui-preserve':''});
const toggle=button(),slug=make('span'),avatar=make('img',{src:'assets/examples/object-remix-board.webp',alt:'',decoding:'async',width:'37',height:'37'});
toggle.id='snailGuideToggle';toggle.className='snail-guide__toggle';toggle.setAttribute('aria-expanded','false');
const panel=make('div',{id:'snailGuidePanel',class:'snail-guide__panel',hidden:''});
toggle.setAttribute('aria-controls',panel.id);
const intro=make('p',{id:'snailGuideIntro'}), choices=make('div',{class:'snail-guide__choices',role:'group','aria-labelledby':intro.id});
const answer=make('div',{class:'snail-guide__answer',hidden:''});
const question=make('h2',{tabindex:'-1','aria-describedby':'snailGuideReply'}),reply=make('p',{id:'snailGuideReply'});
const actions=make('div',{class:'snail-guide__actions'}),back=button(),notice=make('p',{role:'status',hidden:''});
let current=-1,highlight=null,timer;
toggle.append(avatar,slug);answer.append(question,reply,actions,notice);panel.append(intro,choices,answer);
host.append(toggle,panel);layout.before(host);
const rows=()=>text[host.lang].rows;
const closeDrawer=()=>{if(!by('drawer').hidden)by('closeDrawer').click()};
function fromObjects(id){
 if(by('createPanel').hidden||by('drawer').hidden)by('createToggle').click();
 return by(id);
}
function project(id){
 closeDrawer();
 if(by('projectQuickPanel').hidden)by('projectToggle').click();
 return by(id);
}
function audioFirst(){
 if(by('saveAudio').disabled){
  if(by('storyPanel').hidden||by('drawer').hidden)by('tellToggle').click();
  return by('record');
 }
 if(by('sharePanel').hidden||by('drawer').hidden)by('shareToggle').click();
 return by('saveAudio');
}
function stepGuide(cs,en){
 closeDrawer();
 const guide=by(host.lang==='cs'?cs:en);
 for(let parent=guide;parent;parent=parent.parentElement)if(parent.tagName==='DETAILS')parent.open=true;
 return guide.querySelector('summary');
}
const paths=[
 [()=>{closeDrawer();return by('pen').getClientRects().length?by('pen'):toggle}],
 [()=>fromObjects('objectSearch'),()=>{
   closeDrawer();if(by('mediaPanel').hidden)by('mediaToggle').click();
   return by('mediaPanel').querySelector('[aria-controls="mediaPicture"]');
 }],
 [()=>{closeDrawer();return by('interfaceLanguage')},()=>fromObjects('galleryListenLanguage'),()=>fromObjects('gallerySupportLanguage')],
 [()=>{closeDrawer();by('first-lesson').open=true;return by('starterPicture')}],
 [()=>{
   if(by('sharePanel').hidden||by('drawer').hidden)by('shareToggle').click();
   return by('resultDownloadTitle');
 },()=>project('saveProjectQuick')],
 [audioFirst,()=>stepGuide('mp3-guide-cs','mp3-guide-en')],
 [()=>project('projectFolderTip')],
 [()=>project('openProjectQuick'),()=>stepGuide('project-video-guide','project-guide-en')]
];
function open(on,focus=false){
 panel.hidden=!on;toggle.setAttribute('aria-expanded',String(on));
 if(focus)(on?choices.firstElementChild:toggle)?.focus({preventScroll:true});
}
function clearHighlight(){if(highlight)highlight.classList.remove('snail-guide__target');highlight=null;clearTimeout(timer)}
function showPath(path){
 notice.hidden=true;
 // Close before scrolling so the guide itself doesn't shift the destination.
 open(false);
 try{
  const target=path();
  if(!target||target.closest('[hidden]')||!target.getClientRects().length)throw new Error('Unavailable destination');
  clearHighlight();highlight=target;target.classList.add('snail-guide__target');
  if(target.tabIndex<0&&!target.hasAttribute('tabindex'))target.setAttribute('tabindex','-1');
  target.focus({preventScroll:true});target.scrollIntoView({block:'center',inline:'nearest'});
  timer=setTimeout(clearHighlight,6500);
 }catch{
  open(true);notice.textContent=text[host.lang].error;notice.hidden=false;question.focus();
 }
}
function select(index,focus){
 current=index;
 const [q,a,...labels]=rows()[index];
 intro.hidden=choices.hidden=true;answer.hidden=false;notice.hidden=true;
 question.textContent=q;reply.textContent=a;
 actions.replaceChildren(...paths[index].map((path,i)=>{
  const el=button();el.textContent=labels[i]||text[host.lang].show;
  el.addEventListener('click',()=>showPath(path));return el;
 }),back);
 if(focus)question.focus();
}
function reset(focus=-1){
 const last=current;current=-1;answer.hidden=true;intro.hidden=choices.hidden=false;notice.hidden=true;
 if(focus>=0)choices.children[focus]?.focus({preventScroll:true});
 return last;
}
back.addEventListener('click',()=>reset(current));
toggle.addEventListener('click',()=>{if(!panel.hidden){open(false);return}reset();open(true,true)});
host.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.preventDefault();open(false,true)}});
function localize(){
 const loc=document.documentElement.lang;
 host.lang=Object.hasOwn(text,loc)?loc:'en';
 const c=text[host.lang];
 slug.textContent='SnailRacer Guide · '+c.label;
 intro.textContent=c.intro;back.textContent=c.back;
 choices.replaceChildren(...c.rows.map(([q],i)=>{
  const el=button();el.textContent=q;el.addEventListener('click',()=>select(i,true));return el;
 }));
 if(current>=0)select(current,false);
}
localize();document.addEventListener('thinkfreely:interface-language',localize);
})();
