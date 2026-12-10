/* A single optional control for the selected gallery object. English is the first audio collection. */
(()=>{
'use strict';
const en={
 'photo-food-whole-carrot':'carrot',carrot:'carrot','photo-produce-potato':'potato',
 'photo-produce-onion':'yellow-onion','photo-produce-garlic':'garlic-bulb','photo-produce-chives':'chives',
 'photo-food-table-salt':'table-salt','photo-food-black-pepper':'black-pepper','photo-food-soup-noodles':'soup-noodles',
 'photo-food-stock-cube':'stock-cube','photo-food-liver-dumplings':'liver-dumplings',
 'photo-desk':'school-desk','photo-notebook':'open-notebook',
 'photo-bus':'city-bus','photo-bike':'city-bicycle','photo-music-guitar':'classical-guitar',
 'photo-music-piano':'upright-piano','photo-bio-bumblebee':'bumblebee',
 "photo-music-ukulele":"ukulele","photo-music-violin":"violin","photo-music-cello":"cello",
 "photo-music-harp":"concert-harp","photo-music-flute":"concert-flute","photo-music-recorder":"recorder",
 "photo-music-clarinet":"clarinet","photo-music-saxophone":"alto-saxophone","photo-music-bassoon":"bassoon",
 "photo-music-trumpet":"trumpet","photo-music-trombone":"trombone","photo-music-french-horn":"french-horn",
 "photo-music-accordion":"accordion","photo-music-drum-kit":"drum-kit","photo-music-xylophone":"xylophone",
 "photo-music-tambourine":"tambourine","photo-music-triangle":"triangle","photo-music-maracas":"maracas",
 "photo-produce-celeriac":"celeriac","photo-produce-parsley":"parsley-leaves","photo-produce-celery":"celery-stalks",
 "photo-produce-mango":"mango","photo-produce-pineapple":"pineapple","photo-produce-papaya":"papaya",
 "photo-produce-pitahaya":"dragon-fruit","photo-produce-lychee":"lychee","photo-produce-aubergine":"aubergine",
 "photo-produce-bok-choy":"bok-choy","photo-produce-cassava":"cassava-root","photo-produce-okra":"okra",
 "photo-produce-chayote":"chayote","photo-produce-mangosteen":"mangosteen","photo-produce-passion-fruit":"passion-fruit",
 "photo-produce-kumquat":"kumquat","photo-produce-guava":"guava","photo-produce-starfruit":"starfruit",
 "photo-space-sun":"sun","photo-space-mercury":"mercury","photo-space-venus":"venus",
 "photo-space-earth":"earth","photo-space-mars":"mars","photo-space-jupiter":"jupiter",
 "photo-space-saturn":"saturn","photo-space-uranus":"uranus","photo-space-neptune":"neptune",
 "photo-space-moon":"moon","photo-space-astronaut":"astronaut","photo-space-space-rocket":"space-rocket",
 "photo-space-satellite":"satellite","photo-space-rover":"mars-rover","photo-space-telescope":"telescope-on-a-tripod",
 "photo-space-asteroid":"asteroid","photo-space-comet":"comet","photo-space-lander":"lunar-lander",
 "photo-space-station":"space-station","photo-space-capsule":"space-capsule",
 "photo-board":"freestanding-chalkboard","photo-backpack":"school-backpack","photo-school-chair":"school-chair",
 "photo-pencil-case":"pencil-case","photo-pencil":"pencil","photo-ruler":"ruler",
 "photo-eraser":"eraser","photo-scissors":"school-scissors","photo-glue-stick":"glue-stick",
 "photo-textbooks":"stack-of-textbooks","photo-ring-binder":"ring-binder","photo-calculator":"calculator",
 "photo-globe":"globe","photo-school-clock":"classroom-wall-clock","photo-paintbrush":"paintbrush",
 "photo-paint-palette":"paint-palette","photo-felt-tip-pen":"felt-tip-pen","photo-water-bottle":"water-bottle",
 "pencil":"pencil","pen-object":"pen","ruler":"ruler",
 "scissors":"scissors","notebook-object":"notebook","paintbrush":"paintbrush",
 "palette-object":"paint-palette","computer":"computer","paperclip":"paper-clip",
 "magnifier":"magnifying-glass",
 "photo-bench":"town-bench","photo-crossing":"pedestrian-crossing-sign","photo-compact-car":"compact-car",
 "photo-delivery-van":"delivery-van","photo-lorry":"lorry","photo-tram":"tram",
 "photo-kick-scooter":"kick-scooter","photo-street-bin":"street-bin","photo-bus-shelter":"bus-shelter",
 "photo-streetlamp":"streetlamp","photo-traffic-light":"traffic-light","photo-street-clock":"street-clock",
 "photo-post-box":"post-box","photo-bike-rack":"bicycle-rack","photo-flower-planter":"flower-planter",
 "photo-road-cone":"traffic-cone","photo-news-kiosk":"news-kiosk","photo-zebra-crossing":"zebra-crossing",
 "door":"door","boat":"boat","house":"house",
 "school":"school","castle":"castle","bridge":"bridge",
 "tent":"tent","car":"car","bicycle":"bicycle",
 "train":"train","plane":"aeroplane","rocket":"rocket",
};
const fromSoup={
 'photo-produce-leek':'leek','photo-produce-root-parsley':'parsley-root',
 'photo-produce-dill':'dill','photo-produce-lovage':'lovage'
};
const copy={
 en:['Listen in English','Audio could not be played. Try again.','Stop recording before listening.'],
 cs:['Poslechnout anglicky','Zvuk se nepodařilo přehrát. Zkus to znovu.','Nejdřív ukonči nahrávání.'],
 uk:['Послухати англійською','Не вдалося відтворити звук. Спробуй ще раз.','Спочатку зупини запис.'],
 de:['Auf Englisch anhören','Audio konnte nicht abgespielt werden. Versuch es noch einmal.','Beende zuerst die Aufnahme.'],
 fr:['Écouter en anglais','Impossible de lire le son. Réessaie.','Arrête d’abord l’enregistrement.'],
 es:['Escuchar en inglés','No se ha podido reproducir el audio. Inténtalo de nuevo.','Detén primero la grabación.'],
 sk:['Vypočuť si po anglicky','Zvuk sa nepodarilo prehrať. Skús to znova.','Najprv ukonči nahrávanie.'],
 it:['Ascolta in inglese','Impossibile riprodurre l’audio. Riprova.','Prima interrompi la registrazione.']
};
const select=document.getElementById('object'),add=document.getElementById('addObject'),panel=document.getElementById('createPanel'),drawer=document.getElementById('drawer');
if(!select||!add||!panel||!drawer)return;
const button=document.createElement('button');button.type='button';button.id='galleryPronunciation';button.setAttribute('data-ui-preserve','');button.hidden=true;
const status=document.createElement('span');status.className='muted';status.setAttribute('data-ui-preserve','');status.setAttribute('role','status');status.hidden=true;
add.after(button,status);
const player=window.ThinkFreelyWordClips;
const ui=()=>copy[document.documentElement.lang]||copy.en;
let key='',source='';
function render(){
 const id=select.value;
 const next=window.ThinkFreelyPracticeLanguage?.()==='en'&&(
  (Object.hasOwn(fromSoup,id)&&'assets/pronunciation/soup/en/'+fromSoup[id]+'.mp3')||
  (Object.hasOwn(en,id)&&'assets/pronunciation/gallery/en/'+en[id]+'.mp3')
 );
 if(id!==key||next!==source){player.stop(button);status.textContent='';status.hidden=true;}
 key=id;source=next||'';
 button.hidden=!source;if(!source)return;
 const name=window.ThinkFreelyEnglishObjectLabel(id);
 button.textContent='🔊 '+ui()[0];
 button.setAttribute('aria-label',ui()[0]+': '+name);
}
button.addEventListener('click',()=>{
 if(!source)return;
 status.textContent='';status.hidden=true;
 player.play(button,source,reason=>{status.hidden=false;status.textContent=ui()[reason==='recording'?2:1];});
});
document.addEventListener('thinkfreely:gallery-selection',render);
document.addEventListener('thinkfreely:practice-language',render);
document.addEventListener('thinkfreely:interface-language',render);
const visibility=new MutationObserver(()=>{if(drawer.hidden||panel.hidden){player.stop(button);status.hidden=true;}});
for(const el of [drawer,panel])visibility.observe(el,{attributes:true,attributeFilter:['hidden']});
render();
})();
