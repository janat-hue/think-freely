/* Local wayfinding: only opens controls already on the page. No input, AI or network calls. */
(()=>{
'use strict';
if(new URLSearchParams(location.search).get('guide')!=='1')return;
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
 ["Jak uložím práci?","V nabídce Uložit / otevřít projekt vyber Uložit upravitelný projekt. Stáhne se soubor .json, který můžeš později znovu otevřít."],
 ["Jak stáhnu MP3?","V Piš nebo mluv nahraj nebo přidej zvuk. Pak zvol Sdílej a pokračuj → Uložit nahrávku. Stažení z přehrávače může uložit jiný formát než MP3.","Ukázat první krok","Návod na MP3 krok za krokem"],
 ["Kam mám ukládat stažené soubory?","Hledej je ve Stažených souborech. Na iPhonu nebo iPadu se podívej do aplikace Soubory. Vytvoř si složku Think Freely a přesuň do ní projekt .json i nahrávku .mp3, pokud ji máš. Zvuk se ukládá zvlášť.","Ukázat tip ke složce"],
 ["Jak pokračuju v rozpracovaném projektu?","Zvol Uložit / otevřít projekt → Otevřít projekt a vyber stažený soubor .json. PNG je jen obrázek. Jestli máš na tabuli jinou rozpracovanou práci, nejdřív ji ulož.","Ukázat Otevřít projekt"],
 ]},
 en:{
 label:'Where do I find it?',intro:'What would you like to do on the board?',back:'Another question',show:'Show me',error:'This step isn’t available right now. Try a different question or “How to use Think Freely”.',
 rows:[
 ['What is Think Freely?','It’s a board for showing an idea. Draw it, build it with pictures, write it or record yourself saying it. Start with one thing.'],
 ['How do I add a picture?','Choose a picture in Objects and press Add. To use one from your device, choose Insert on the board.','Find a picture in the gallery','Insert my own picture'],
 ['Where do I change the language?','Change the board language at the top. In Objects, you can separately choose a language to practise and a language for help.','Board language','Practice language','Help language'],
 ['Where are the ready-made tasks?','Open Ready-made pictures and ideas to start with. Use Choose a picture to pick a topic.'],
 ["How do I save my work?","Under Save / open project, choose Save editable project. That downloads a .json file you can open again later."],
 ["How do I download an MP3?","First record or add audio in Write / speak. Then choose Share & continue → Save audio. Downloading from the audio player may save a file in a different format.","Show me the first step","MP3 guide, step by step"],
 ["Where should I keep my downloads?","Look in Downloads. On an iPhone or iPad, check the Files app. Make a Think Freely folder and move your .json project and any .mp3 recording there. Audio is saved separately.","Show me the folder tip"],
 ["How do I continue a project?","Choose Save / open project → Open project, then pick the downloaded .json file. A PNG is just a picture. Save any other work on the board before opening the project.","Show me Open project"],
 ]},
 uk:{
 label:'Де що знайти?',intro:'Що ти хочеш зробити на дошці?',back:'Інше запитання',show:'Покажи мені',error:'Зараз не вдалося відкрити цей крок. Обери інше запитання або відкрий інструкцію з користування Think Freely.',
 rows:[
 ['Що таке Think Freely?','Це дошка, на якій можна показати свою ідею: намалювати, скласти з малюнків, написати або записати голосом. Можна почати з чогось одного.'],
 ['Як додати малюнок?','Обери малюнок у розділі «Об’єкти» й натисни «Додати». Щоб використати малюнок зі свого пристрою, обери «Вставити» на дошці.','Знайти малюнок у галереї','Вставити свій малюнок'],
 ['Де змінити мову?','Мову кнопок і меню можна змінити вгорі. У розділі «Об’єкти» окремо обираються мова практики й мова підказки.','Мова кнопок і меню','Мова практики','Мова підказки'],
 ['Де знайти готове завдання?','Відкрий розділ «Готові зображення та ідеї» й обери тему зі списку малюнків.'],
 ["Як зберегти роботу?","У меню збереження й відкриття обери «Зберегти проєкт для редагування». Файл .json можна буде відкрити знову."],
 ["Як завантажити MP3?","Спершу запиши або додай звук у розділі «Пиши або говори». Потім у меню збереження та поширення обери «Зберегти аудіо». Плеєр може зберегти файл в іншому форматі.","Покажи перший крок","Покрокова інструкція англійською"],
 ["Де зберігати завантажені файли?","Шукай їх у папці завантажень. На iPhone або iPad відкрий програму «Файли». Створи папку Think Freely і перенеси туди проєкт .json та запис .mp3, якщо він є. Аудіо зберігається окремо.","Покажи пораду щодо папки"],
 ["Як продовжити роботу над проєктом?","У меню збереження й відкриття обери «Відкрити проєкт» та вибери файл .json. PNG — це лише зображення. Якщо на дошці є інша незавершена робота, спочатку збережи її.","Покажи, де відкрити проєкт"],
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
function mp3Guide(){
 closeDrawer();
 const guide=by(host.lang==='cs'?'mp3-guide-cs':'mp3-guide-en');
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
 [()=>project('saveProjectQuick')],
 [audioFirst,mp3Guide],
 [()=>project('projectFolderTip')],
 [()=>project('openProjectQuick')]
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
