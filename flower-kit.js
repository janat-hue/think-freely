/* Original movable flower illustrations. Species labels are independent of interface language. */
(()=>{
'use strict';
const locales=['en','cs','uk','fr','de','es','sk','it'];
const groups={
 meadow:['Meadow flowers','Luční květiny','Лучні квіти','Fleurs des prés','Wiesenblumen','Flores de pradera','Lúčne kvety','Fiori di prato'],
 garden:['Garden flowers','Zahradní květiny','Садові квіти','Fleurs de jardin','Gartenblumen','Flores de jardín','Záhradné kvety','Fiori da giardino']
};
const entries=[
 ["dandelion","meadow",92,[31,22,151,205],"Dandelion","Pampeliška","Кульбаба","Pissenlit","Löwenzahn","Diente de león","Púpava","Tarassaco"],
 ["daisy","meadow",65,[264,92,124,131],"Common daisy","Sedmikráska","Стокротка","Pâquerette","Gänseblümchen","Margarita común","Sedmokráska","Pratolina"],
 ["oxeye","meadow",136,[489,17,108,205],"Oxeye daisy","Kopretina","Королиця","Grande marguerite","Wiesen-Margerite","Margarita mayor","Margaréta","Margherita comune"],
 ["clover","meadow",94,[713,21,135,202],"Red clover","Jetel luční","Конюшина лучна","Trèfle des prés","Rotklee","Trébol rojo","Ďatelina lúčna","Trifoglio dei prati"],
 ["poppy","meadow",141,[920,22,135,200],"Common poppy","Vlčí mák","Мак дикий","Coquelicot","Klatschmohn","Amapola silvestre","Mak vlčí","Papavero comune"],
 ["cornflower","meadow",123,[47,266,111,196],"Cornflower","Chrpa","Волошка","Bleuet","Kornblume","Aciano","Nevädza","Fiordaliso"],
 ["bellflower","meadow",130,[253,275,154,187],"Bellflower","Zvonek","Дзвоники","Campanule","Glockenblume","Campanilla","Zvonček","Campanula"],
 ["chamomile","meadow",110,[482,273,133,190],"German chamomile","Heřmánek pravý","Ромашка лікарська","Camomille matricaire","Echte Kamille","Manzanilla común","Rumanček kamilkový","Camomilla comune"],
 ["yarrow","meadow",130,[698,271,149,191],"Yarrow","Řebříček","Деревій","Achillée millefeuille","Schafgarbe","Milenrama","Rebríček","Achillea"],
 ["chicory","meadow",139,[921,253,139,210],"Chicory","Čekanka","Цикорій","Chicorée sauvage","Wegwarte","Achicoria","Čakanka","Cicoria"],
 ["rose","garden",156,[47,500,137,202],"Garden rose","Zahradní růže","Садова троянда","Rose de jardin","Gartenrose","Rosa de jardín","Záhradná ruža","Rosa da giardino"],
 ["tulip","garden",134,[255,501,141,201],"Tulip","Tulipán","Тюльпан","Tulipe","Tulpe","Tulipán","Tulipán","Tulipano"],
 ["daffodil","garden",128,[482,496,121,206],"Daffodil","Narcis","Нарцис","Narcisse","Narzisse","Narciso","Narcis","Narciso"],
 ["peony","garden",158,[700,495,142,207],"Peony","Pivoňka","Півонія","Pivoine","Pfingstrose","Peonía","Pivonka","Peonia"],
 ["lavender","garden",122,[930,497,128,207],"Lavender","Levandule","Лаванда","Lavande","Lavendel","Lavanda","Levanduľa","Lavanda"],
 ["hydrangea","garden",173,[32,739,155,205],"Hydrangea","Hortenzie","Гортензія","Hortensia","Hortensie","Hortensia","Hortenzia","Ortensia"],
 ["sunflower","garden",186,[251,727,146,215],"Sunflower","Slunečnice","Соняшник","Tournesol","Sonnenblume","Girasol","Slnečnica","Girasole"],
 ["iris","garden",145,[496,733,110,212],"Iris","Kosatec","Півники","Iris","Schwertlilie","Lirio","Kosatec","Iris"],
 ["dahlia","garden",153,[710,734,111,208],"Dahlia","Jiřina","Жоржина","Dahlia","Dahlie","Dalia","Georgína","Dalia"],
 ["pansy","garden",96,[933,750,120,193],"Pansy","Maceška","Братки","Pensée","Stiefmütterchen","Pensamiento","Sirôtka","Viola del pensiero"]
];
const catalogue=Object.create(null),labels=Object.create(null),ids=new Set();
for(const names of Object.values(groups)){
 labels['@'+names[0]]=Object.fromEntries(locales.map((locale,i)=>[locale,names[i]]));
}
for(const [id,type,max,rect,...names] of entries){
 const key='flower-kit-'+id;ids.add(key);
 catalogue[key]=[names[0],groups[type][0],rect,max,'flower-kit.webp'];
 labels[key]=Object.fromEntries(locales.map((locale,i)=>[locale,names[i]]));
}
window.ThinkFreelyFlowerKit=Object.freeze({
 has:(lang,id)=>ids.has(id)&&Object.hasOwn(labels[id],lang)
});
if(window.ThinkFreelyGalleryCatalogue){
 window.ThinkFreelyGalleryCatalogue=Object.freeze({...window.ThinkFreelyGalleryCatalogue,...catalogue});
}
const old=window.ThinkFreelyObjectLocales;
if(old)window.ThinkFreelyObjectLocales=Object.freeze({
 ...old,label:(key,fallback,lang=old.locale())=>Object.hasOwn(labels,key)?labels[key][lang]||fallback:old.label(key,fallback,lang)
});
})();
