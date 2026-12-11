/* Original movable camping and pond artwork. The 15 IDs remain stable in saved projects. */
(()=>{
'use strict';
const group='Pond & camping';
const locales=['en','cs','uk','fr','de','es','sk','it'];
const entries=[
 ["sleeping-bag",142,[53,17,147,155],"Sleeping bag","Spacák","Спальний мішок","Sac de couchage","Schlafsack","Saco de dormir","Spací vak","Sacco a pelo"],
 ["camping-stove",120,[266,58,128,98],"Camping stove","Kempingový vařič","Туристичний пальник","Réchaud de camping","Campingkocher","Hornillo de camping","Kempingový varič","Fornello da campeggio"],
 ["solar-shower",117,[504,15,93,155],"Solar camp shower","Solární sprcha","Сонячний душ для кемпінгу","Douche solaire de camping","Solar-Campingdusche","Ducha solar de camping","Solárna sprcha","Doccia solare da campeggio"],
 ["sleeping-mat",140,[691,33,168,128],"Sleeping mat","Karimatka","Туристичний килимок","Tapis de sol","Isomatte","Esterilla aislante","Karimatka","Materassino isolante"],
 ["lantern",95,[947,17,87,137],"Camping lantern","Kempingová lucerna","Кемпінговий ліхтар","Lanterne de camping","Campinglaterne","Farol de camping","Kempingový lampáš","Lanterna da campeggio"],
 ["camp-chair",138,[43,208,143,138],"Folding camping chair","Skládací kempingová židle","Складаний кемпінговий стілець","Chaise de camping pliante","Klappbarer Campingstuhl","Silla plegable de camping","Skladacia kempingová stolička","Sedia da campeggio pieghevole"],
 ["camp-table",145,[261,230,145,112],"Folding camping table","Skládací kempingový stůl","Складаний кемпінговий стіл","Table de camping pliante","Klappbarer Campingtisch","Mesa plegable de camping","Skladací kempingový stôl","Tavolo da campeggio pieghevole"],
 ["picnic-blanket",160,[450,232,198,104],"Picnic blanket","Pikniková deka","Ковдра для пікніка","Couverture de pique-nique","Picknickdecke","Manta de pícnic","Pikniková deka","Coperta da picnic"],
 ["picnic-basket",133,[699,198,142,136],"Picnic basket","Piknikový koš","Кошик для пікніка","Panier de pique-nique","Picknickkorb","Cesta de pícnic","Piknikový kôš","Cestino da picnic"],
 ["canoe",185,[890,225,203,97],"Canoe","Kánoe","Каное","Canoë","Kanu","Canoa","Kanoe","Canoa"],
 ["paddle",145,[27,376,164,143],"Canoe paddle","Pádlo","Весло","Pagaie","Paddel","Pala de canoa","Pádlo","Pagaia"],
 ["life-jacket",125,[267,384,128,128],"Life jacket","Záchranná vesta","Рятувальний жилет","Gilet de sauvetage","Rettungsweste","Chaleco salvavidas","Záchranná vesta","Giubbotto salvagente"],
 ["cattails",150,[476,379,154,145],"Cattails","Orobinec","Рогіз","Massette","Rohrkolben","Espadaña","Pálka","Tifa"],
 ["water-lily",110,[681,418,181,90],"Water lily","Leknín","Латаття","Nénuphar","Seerose","Nenúfar","Lekno","Ninfea"],
 ["campfire",120,[933,390,112,129],"Campfire","Táborák","Табірне вогнище","Feu de camp","Lagerfeuer","Hoguera","Táborák","Falò"]
];
const catalogue=Object.create(null),labels=Object.create(null);
for(const [id,max,rect,...names] of entries){
 const key='pond-kit-'+id;
 catalogue[key]=[names[0],group,rect,max,'pond-camp-kit.webp'];
 labels[key]=Object.fromEntries(locales.map((locale,i)=>[locale,names[i]]));
}
window.ThinkFreelyPondCamp=Object.freeze({
 has:(lang,id)=>Object.hasOwn(labels,id)&&Object.hasOwn(labels[id],lang)
});
if(window.ThinkFreelyGalleryCatalogue){
 window.ThinkFreelyGalleryCatalogue=Object.freeze({...window.ThinkFreelyGalleryCatalogue,...catalogue});
}
const old=window.ThinkFreelyObjectLocales;
if(old)window.ThinkFreelyObjectLocales=Object.freeze({
 ...old,label:(key,fallback,lang=old.locale())=>Object.hasOwn(labels,key)?labels[key][lang]||fallback:old.label(key,fallback,lang)
});
})();
