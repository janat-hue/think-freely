/* Local wayfinding: only opens controls already on the page. No input, AI or network calls. */
(()=>{
'use strict';
if(new URLSearchParams(location.search).get('guide')!=='1')return;
const by=id=>document.getElementById(id);
const art=by('art'), drawbar=art?.querySelector('.drawbar');
if(!drawbar)return;
const text={
 cs:{
 label:'Kde co najdu?',intro:'Co chceš na tabuli udělat?',back:'Jiná otázka',show:'Ukázat mi to',error:'Tento krok teď nejde otevřít. Zkus jinou otázku nebo návod „Jak používat Think Freely“.',
 rows:[
 ['Co je Think Freely?','Je to tabule, na které můžeš ukázat svůj nápad. Nakresli ho, poskládej z obrázků nebo ho napiš či nahraj hlasem. Klidně začni jednou věcí.'],
 ['Jak přidám obrázek?','V Objektech vyber obrázek z galerie a stiskni Přidat. Pro obrázek ze svého zařízení zvol na tabuli Vložit.','Najít obrázek v galerii','Vložit vlastní obrázek'],
 ['Kde změním jazyk?','Jazyk ovládání změníš nahoře. V Objektech si zvlášť vybereš jazyk, který chceš procvičovat, a jazyk nápovědy.','Jazyk ovládání','Jazyk procvičování','Jazyk nápovědy'],
 ['Kde najdu hotový úkol?','Otevři Hotové obrázky a nápady pro začátek. V nabídce Vyber obrázek si zvol téma.'],
 ['Jak uložím práci?','V nabídce Uložit / otevřít projekt vyber Uložit projekt. Soubor si nech pro příště, abys mohl/a měnit jednotlivé části tabule.'],
 ]},
 en:{
 label:'Where do I find it?',intro:'What would you like to do on the board?',back:'Another question',show:'Show me',error:'This step isn’t available right now. Try a different question or “How to use Think Freely”.',
 rows:[
 ['What is Think Freely?','It’s a board for showing an idea. Draw it, build it with pictures, write it or record yourself saying it. Start with one thing.'],
 ['How do I add a picture?','Choose a picture in Objects and press Add. To use one from your device, choose Insert on the board.','Find a picture in the gallery','Insert my own picture'],
 ['Where do I change the language?','Change the board language at the top. In Objects, you can separately choose a language to practise and a language for help.','Board language','Practice language','Help language'],
 ['Where are the ready-made tasks?','Open Ready-made pictures and ideas to start with. Use Choose a picture to pick a topic.'],
 ['How do I save my work?','Under Save / open project, choose to save the editable project. Keep the file so you can change individual parts of your board next time.'],
 ]},
 uk:{
 label:'Де що знайти?',intro:'Що ти хочеш зробити на дошці?',back:'Інше запитання',show:'Покажи мені',error:'Зараз не вдалося відкрити цей крок. Обери інше запитання або відкрий інструкцію з користування Think Freely.',
 rows:[
 ['Що таке Think Freely?','Це дошка, на якій можна показати свою ідею: намалювати, скласти з малюнків, написати або записати голосом. Можна почати з чогось одного.'],
 ['Як додати малюнок?','Обери малюнок у розділі «Об’єкти» й натисни «Додати». Щоб використати малюнок зі свого пристрою, обери «Вставити» на дошці.','Знайти малюнок у галереї','Вставити свій малюнок'],
 ['Де змінити мову?','Мову кнопок і меню можна змінити вгорі. У розділі «Об’єкти» окремо обираються мова практики й мова підказки.','Мова кнопок і меню','Мова практики','Мова підказки'],
 ['Де знайти готове завдання?','Відкрий розділ «Готові зображення та ідеї» й обери тему зі списку малюнків.'],
 ['Як зберегти роботу?','У меню збереження й відкриття проєкту обери збереження проєкту. Залиши файл, щоб згодом редагувати окремі частини дошки.'],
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
host.append(toggle,panel);drawbar.before(host);
const rows=()=>text[host.lang].rows;
const closeDrawer=()=>{if(!by('drawer').hidden)by('closeDrawer').click()};
function fromObjects(id){
 if(by('createPanel').hidden||by('drawer').hidden)by('createToggle').click();
 return by(id);
}
const paths=[
 [()=>{closeDrawer();return by('pen').getClientRects().length?by('pen'):toggle}],
 [()=>fromObjects('objectSearch'),()=>{
   closeDrawer();if(by('mediaPanel').hidden)by('mediaToggle').click();
   return by('mediaPanel').querySelector('[aria-controls="mediaPicture"]');
 }],
 [()=>{closeDrawer();return by('interfaceLanguage')},()=>fromObjects('galleryListenLanguage'),()=>fromObjects('gallerySupportLanguage')],
 [()=>{closeDrawer();by('first-lesson').open=true;return by('starterPicture')}],
 [()=>{closeDrawer();if(by('projectQuickPanel').hidden)by('projectToggle').click();return by('saveProjectQuick')}]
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
