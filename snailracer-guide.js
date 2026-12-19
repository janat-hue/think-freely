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
 ["Jak otočím nebo zrcadlím objekt?", "Zapni Přesun objektů a klepni na objekt z galerie. Klepnutí na ↻ ho otočí o 15°. Tažením za ↻ ho můžeš otočit o libovolný úhel. Tlačítko se dvěma trojúhelníky ho zrcadlí. Neplatí to pro celé pozadí ani vloženou fotku.", "Ukázat krok s otáčením"],
 ["Jak začnu na prázdné tabuli?", "V nabídce Další nástroje zvol Nová plocha. Odstraní obrázek i kresby. Pokud chceš práci zachovat, nejdřív ji ulož jako upravitelný projekt.", "Ukázat tlačítko Nová plocha"],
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
 ["How do I rotate or mirror an object?", "Choose Move objects and select a gallery object. Tap ↻ to turn it 15 degrees, or drag ↻ to turn it to any angle. The button with two triangles mirrors the object. This doesn’t apply to the whole background or an imported photo.", "Show the rotation step in English"],
 ["How do I start with a blank board?", "In More tools, choose New canvas to clear the picture and your drawing. If you want to keep your work, save an editable project first.", "Show me New canvas"],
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
 ["Як повернути або віддзеркалити об’єкт?", "Обери режим переміщення й натисни на об’єкт із галереї. Натисни ↻ для повороту на 15° або перетягни ↻, щоб повернути на довільний кут. Кнопка з двома трикутниками віддзеркалює об’єкт. Це не стосується всього тла чи вставленого фото.", "Покажи крок англійською"],
 ["Як почати з порожньої дошки?", "У меню додаткових інструментів обери «Нова дошка». Зображення й малюнки буде прибрано. Якщо хочеш зберегти роботу, спершу збережи проєкт для редагування.", "Покажи кнопку «Нова дошка»"],
 ]}
};
const lookupCopy={
 "cs": {
  "search": [
   "Napiš, co chceš udělat",
   "Třeba: Jak otočím obrázek?",
   "Najít návod",
   "Dotaz se nikam neposílá ani neukládá.",
   "Tohle jsem v návodech nenašel. Zkus jiné slovo nebo vyber otázku níže.",
   "Který z těchto návodů hledáš?"
  ],
  "terms": [
   "co je think freely|k cemu je|co je to za tabuli",
   "prid* obraz*|vloz* obraz*|prid* fot*|vloz* fot*|galer*|prid* objekt*|import* obraz*",
   "jazyk*|prepn* cestin*|prepn* anglictin*|preloz* ovladani",
   "hotov* obraz*|hotov* ukol*|pripraven* ukol*|kolobeh*|sklenik*|napad* pro zacatek",
   "uloz* projekt*|uloz* prac*|uloz* vysledek|stahn* obraz*|jpeg|png|txt|uloz*|vytisk*",
   "mp3|nahr* hlas*|uloz* nahravk*|stahn* zvuk*|uloz* zvuk*|nahrav*|audio",
   "stazen* soubor*|kam se to stah*|kam se to ulo*|kde je soubor|slozk*|download*",
   "otevr* projekt*|otevr* praci|pokrac*|rozpracov*|jin* zariz*|pren* projekt*|nahrat projekt|nahr* json|json",
   "otoc*|otac*|otocen*|zrcadl*|prevrat*|otočit|rotac*|preklop*",
   "cist* tabul*|prazdn* tabul*|nov* ploch*|zac* znovu|smaz* obraz*|odstran* obraz*|smaz* tabul*|vymaz* tabul*"
  ]
 },
 "en": {
  "search": [
   "Type what you want to do",
   "For example: How do I turn a picture?",
   "Find help",
   "Your question isn’t sent or saved.",
   "I couldn’t find that in the guide. Try different words or choose a question below.",
   "Which of these guides do you need?"
  ],
  "terms": [
   "what is think freely|what is this board|what is it for",
   "add* picture*|insert* picture*|add* photo*|upload* picture*|upload* photo*|gallery|add* object*",
   "language*|switch* english|switch* german|help language",
   "ready made*|example*|starter*|water cycle|greenhouse",
   "save* project*|save* work|save* result*|download* picture*|jpeg|png|txt|save*|print*",
   "mp3|save* audio|download* audio|record* voice|recording*|audio",
   "download* folder*|where is my file|where did it download|file location|downloads|folder*",
   "open* project*|open* work|resume*|continu*|another device|different device|switch* device*|transfer* project*|reopen*|json",
   "rotat*|mirror*|turn* picture*|turn* object*|flip*",
   "blank board|clear* board|new canvas|start over|remove* picture*|delete* picture*|erase* board"
  ]
 },
 "uk": {
  "search": [
   "Напиши, що хочеш зробити",
   "Наприклад: Як повернути малюнок?",
   "Знайти інструкцію",
   "Запитання нікуди не надсилається і не зберігається.",
   "Я не знайшов цього в інструкціях. Спробуй інші слова або обери запитання нижче.",
   "Яка інструкція тобі потрібна?"
  ],
  "terms": [
   "що таке think freely|що це за дошка|для чого ця дошка",
   "дод* малюн*|встав* малюн*|дод* фото*|встав* фото*|галере*|дод* об*",
   "мов*|перемк* англій*|перемк* україн*",
   "готов* завдан*|готов* зображ*|кругообіг|теплиц*|приклад*",
   "зберег* проєкт*|зберег* робот*|завантаж* зображ*|jpeg|png|txt|друк*|зберег*",
   "mp3|запис* голос*|зберег* аудіо|завантаж* аудіо|аудіо|запис*",
   "завантажен* файл*|де мій файл|куди зберег*|папк*|завантаження",
   "відкр* проєкт*|відкр* робот*|продовж*|інш* пристр*|перенес* проєкт*|json",
   "поверн* малюн*|поверн* об*|оберт*|віддзеркал*|дзеркал*",
   "порожн* дошк*|очист* дошк*|нов* дошк*|почат* спочатку|прибра* малюн*|видал* зображ*"
  ]
 }
};
const wordsOf=value=>value.toLowerCase().normalize('NFD')
 .replace(/[\u0300-\u036f]/g,c=>c==='\u0306'?c:'')
 .replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim().split(/\s+/).filter(Boolean);
function findTopics(value,lang){
 const query=wordsOf(value).map(word=>word.normalize('NFC'));
 const scores=lookupCopy[lang].terms.map(aliases=>Math.max(0,...aliases.split('|').map(alias=>{
  const parts=alias.split(' ').map(part=>[wordsOf(part).join(' ').normalize('NFC'),part.endsWith('*')]);
  const matches=parts.every(([part,prefix])=>query.some(word=>prefix?word.startsWith(part):word===part));
  return matches?parts.length:0;
 })));
 const best=Math.max(...scores);
 return best?scores.flatMap((score,i)=>score===best?[i]:[]).slice(0,3):[];
}
const make=(tag,attrs={})=>{const el=document.createElement(tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);return el};
const button=()=>make('button',{type:'button'});
const host=make('section',{id:'snailGuide',class:'snail-guide','data-ui-preserve':''});
const toggle=button(),slug=make('span'),avatar=make('img',{src:'assets/examples/object-remix-board.webp',alt:'',decoding:'async',width:'37',height:'37'});
toggle.id='snailGuideToggle';toggle.className='snail-guide__toggle';toggle.setAttribute('aria-expanded','false');
const panel=make('div',{id:'snailGuidePanel',class:'snail-guide__panel',hidden:''});
toggle.setAttribute('aria-controls',panel.id);
const intro=make('p',{id:'snailGuideIntro'}), choices=make('div',{class:'snail-guide__choices',role:'group','aria-labelledby':intro.id});
const form=make('form',{class:'snail-guide__search',autocomplete:'off'});
const label=make('label',{for:'snailGuideQuery'}),queryBox=make('input',{id:'snailGuideQuery',type:'search',maxlength:'150',enterkeyhint:'search',spellcheck:'false',autocapitalize:'off','aria-describedby':'snailGuidePrivacy'});
const submit=make('button',{type:'submit'}),searchRow=make('div',{class:'snail-guide__search-row'});
const privacy=make('p',{id:'snailGuidePrivacy',class:'muted'}),searchStatus=make('p',{role:'status',hidden:''});
searchRow.append(queryBox,submit);form.append(label,searchRow,privacy,searchStatus);

const answer=make('div',{class:'snail-guide__answer',hidden:''});
const question=make('h2',{tabindex:'-1','aria-describedby':'snailGuideReply'}),reply=make('p',{id:'snailGuideReply'});
const actions=make('div',{class:'snail-guide__actions'}),back=button(),notice=make('p',{role:'status',hidden:''});
let current=-1,highlight=null,timer;
toggle.append(avatar,slug);answer.append(question,reply,actions,notice);panel.append(form,intro,choices,answer);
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
function stepGuide(cs,en,step){
 closeDrawer();
 const guide=by(host.lang==='cs'?cs:en);
 for(let parent=guide;parent;parent=parent.parentElement)if(parent.tagName==='DETAILS')parent.open=true;
 const jump=guide.querySelector('[data-guide-jump] select');
 if(step!=null&&jump){jump.value=String(step);jump.dispatchEvent(new Event('change',{bubbles:true}));}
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
 [()=>project('openProjectQuick'),()=>stepGuide('project-video-guide','project-guide-en')],
 [()=>stepGuide('tools-video-guide','tools-guide-en',5)],
 [()=>{closeDrawer();if(by('boardPanel').hidden)by('boardToggle').click();return by('newCanvas')}]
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
 form.hidden=intro.hidden=choices.hidden=true;answer.hidden=false;notice.hidden=true;queryBox.value='';
 question.textContent=q;reply.textContent=a;
 actions.replaceChildren(...paths[index].map((path,i)=>{
  const el=button();el.textContent=labels[i]||text[host.lang].show;
  el.addEventListener('click',()=>showPath(path));return el;
 }),back);
 if(focus)question.focus();
}
function reset(focus=-1){
 const last=current;current=-1;answer.hidden=true;form.hidden=intro.hidden=choices.hidden=false;notice.hidden=true;
 queryBox.value='';showTopics();
 if(focus>=0)choices.children[focus]?.focus({preventScroll:true});
 return last;
}
back.addEventListener('click',()=>reset(current));
toggle.addEventListener('click',e=>{if(!panel.hidden){open(false);return}reset();open(true,e.detail!==0);if(e.detail===0)queryBox.focus({preventScroll:true});});
host.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.preventDefault();open(false,true)}});
function showTopics(results){
 const items=rows();
 searchStatus.hidden=!results;
 if(results)searchStatus.textContent=lookupCopy[host.lang].search[results.length?5:4];
 const indices=results?.length?results:items.map((_,i)=>i);
 choices.replaceChildren(...indices.map(i=>{
  const el=button();el.textContent=items[i][0];el.addEventListener('click',()=>select(i,true));return el;
 }));
}
form.addEventListener('submit',e=>{
 e.preventDefault();
 if(!queryBox.value.trim()){showTopics();queryBox.focus();return;}
 const results=findTopics(queryBox.value,host.lang);
 if(results.length===1){select(results[0],true);return;}
 showTopics(results);
});
queryBox.addEventListener('input',()=>{if(!searchStatus.hidden)showTopics();});
function localize(){
 const loc=document.documentElement.lang;
 host.lang=Object.hasOwn(text,loc)?loc:'en';
 const c=text[host.lang];
 slug.textContent='SnailRacer Guide · '+c.label;
 intro.textContent=c.intro;back.textContent=c.back;
 const [field,hint,find,privateNote]=lookupCopy[host.lang].search;
 label.textContent=field;queryBox.placeholder=hint;submit.textContent=find;privacy.textContent=privateNote;
 showTopics();
 if(current>=0)select(current,false);
}
localize();document.addEventListener('thinkfreely:interface-language',localize);
})();
