/* Realistic dress-up figures and footwear. Legacy objects are still available to saved boards. */
(()=>{
'use strict';
const group='Dress a character';
const locales=['en','cs','uk','fr','de','es','sk','it'];
const entries=[
 ["fit-teen-boy","body",[50,7,155,440],264,"dress-realistic-young.webp","Teenage boy","Dospívající kluk","Хлопець-підліток","Adolescent","Teenager (Junge)","Chico adolescente","Dospievajúci chlapec","Ragazzo adolescente"], ["fit-teen-girl","body",[303,7,146,440],256,"dress-realistic-young.webp","Teenage girl","Dospívající dívka","Дівчина-підліток","Adolescente","Teenagerin","Chica adolescente","Dospievajúce dievča","Ragazza adolescente"], ["fit-little-child","body",[545,7,157,440],208,"dress-realistic-young.webp","Young child","Malé dítě","Маленька дитина","Jeune enfant","Kleines Kind","Niño pequeño","Malé dieťa","Bambino piccolo"],
 ["fit-boy","body",[8,8,300,450],264,"dress-realistic-people.webp","Boy","Kluk","Хлопчик","Garçon","Junge","Niño","Chlapec","Bambino"],
 ["fit-girl","body",[324,8,300,450],264,"dress-realistic-people.webp","Girl","Holka","Дівчинка","Fille","Mädchen","Niña","Dievča","Bambina"],
 ["fit-adult","body",[640,8,300,450],264,"dress-realistic-people.webp","Adult","Dospělá postava","Доросла людина","Adulte","Erwachsene Person","Persona adulta","Dospelá postava","Persona adulta"],
 ["fit-wheelchair","body",[8,474,300,450],264,"dress-realistic-people.webp","Person using a wheelchair","Postava na vozíku","Людина на кріслі колісному","Personne en fauteuil roulant","Person im Rollstuhl","Persona en silla de ruedas","Postava na vozíku","Persona in sedia a rotelle"],
 ["fit-bald","body",[324,474,300,450],264,"dress-realistic-people.webp","Person without hair","Postava bez vlasů","Людина без волосся","Personne sans cheveux","Person ohne Haare","Persona sin pelo","Postava bez vlasov","Persona senza capelli"],
 ["fit-chronic","body",[640,474,300,450],264,"dress-realistic-people.webp","Person living with a chronic condition","Člověk s chronickým onemocněním","Людина з хронічним захворюванням","Personne vivant avec une maladie chronique","Person mit einer chronischen Erkrankung","Persona con una enfermedad crónica","Človek s chronickým ochorením","Persona con una malattia cronica"],
 ["fit-trainers","foot",[11,67,244,120],72,"dress-realistic-shoes.webp","Canvas trainers","Plátěné tenisky","Текстильні кеди","Baskets en toile","Stoffturnschuhe","Zapatillas de lona","Plátenné tenisky","Scarpe da ginnastica in tela"],
 ["fit-formal","foot",[277,68,244,117],72,"dress-realistic-shoes.webp","Formal lace-up shoes","Společenské boty na tkaničky","Класичні туфлі на шнурівці","Chaussures habillées à lacets","Elegante Schnürschuhe","Zapatos de vestir con cordones","Spoločenské šnurovacie topánky","Scarpe eleganti con lacci"],
 ["fit-rainboots","foot",[543,16,244,222],72,"dress-realistic-shoes.webp","Rain boots","Holínky","Гумові чоботи","Bottes de pluie","Gummistiefel","Botas de agua","Gumáky","Stivali da pioggia"],
 ["fit-hiking","foot",[809,45,244,163],72,"dress-realistic-shoes.webp","Hiking boots","Turistické boty","Туристичні черевики","Chaussures de randonnée","Wanderschuhe","Botas de senderismo","Turistické topánky","Scarponcini da trekking"],
 ["fit-sandals","foot",[11,332,244,98],72,"dress-realistic-shoes.webp","Sandals","Sandály","Сандалі","Sandales","Sandalen","Sandalias","Sandále","Sandali"],
 ["fit-snowboots","foot",[277,279,244,203],72,"dress-realistic-shoes.webp","Snow boots","Sněhule","Зимові чоботи","Bottes de neige","Schneestiefel","Botas de nieve","Snehule","Doposci"],
 ["fit-slippers","foot",[543,332,244,98],72,"dress-realistic-shoes.webp","Slippers","Pantofle","Домашні капці","Chaussons","Hausschuhe","Pantuflas","Papuče","Pantofole"],
 ["fit-flats","foot",[809,330,244,102],72,"dress-realistic-shoes.webp","Ballet flats","Baleríny","Балетки","Ballerines","Ballerinas","Bailarinas","Baleríny","Ballerine"],
 ["fit-football","foot",[11,575,244,120],72,"dress-realistic-shoes.webp","Football boots","Kopačky","Футбольні бутси","Chaussures de football","Fußballschuhe","Botas de fútbol","Kopačky","Scarpe da calcio"],
 ["fit-loafers","foot",[277,576,244,117],72,"dress-realistic-shoes.webp","Loafers","Mokasíny","Лофери","Mocassins","Loafer","Mocasines","Mokasíny","Mocassini"],
 ["fit-water","foot",[543,576,244,117],72,"dress-realistic-shoes.webp","Water shoes","Boty do vody","Взуття для води","Chaussures aquatiques","Wasserschuhe","Escarpines acuáticos","Topánky do vody","Scarpe da acqua"],
 ["fit-work","foot",[809,575,244,120],72,"dress-realistic-shoes.webp","Slip-on work shoes","Nazouvací pracovní boty","Робочі туфлі без шнурків","Chaussures de travail sans lacets","Arbeits-Slipper","Zapatos de trabajo sin cordones","Pracovné nazúvacie topánky","Scarpe da lavoro senza lacci"],
 ["fit-stripe-shirt","wear",[11,108,244,271],111.42,"dress-realistic-wear.webp","Striped T-shirt","Pruhované tričko","Смугаста футболка","T-shirt rayé","Gestreiftes T-Shirt","Camiseta de rayas","Pruhované tričko","Maglietta a righe"],
 ["fit-tshirt","wear",[277,102,244,283],116.35,"dress-realistic-wear.webp","Yellow T-shirt","Žluté tričko","Жовта футболка","T-shirt jaune","Gelbes T-Shirt","Camiseta amarilla","Žlté tričko","Maglietta gialla"],
 ["fit-hoodie","wear",[543,94,244,300],123.34,"dress-realistic-wear.webp","Hoodie","Mikina s kapucí","Худі","Sweat à capuche","Kapuzenpullover","Sudadera con capucha","Mikina s kapucňou","Felpa con cappuccio"],
 ["fit-sweater","wear",[809,97,244,293],120.47,"dress-realistic-wear.webp","Knitted jumper","Pletený svetr","В’язаний светр","Pull en maille","Strickpullover","Jersey de punto","Pletený sveter","Maglione"],
 ["fit-denim","wear",[11,582,244,300],123.34,"dress-realistic-wear.webp","Denim jacket","Džínová bunda","Джинсова куртка","Veste en jean","Jeansjacke","Chaqueta vaquera","Džínsová bunda","Giacca di jeans"],
 ["fit-raincoat","wear",[277,549,244,366],150.48,"dress-realistic-wear.webp","Raincoat","Pláštěnka","Дощовик","Imperméable","Regenmantel","Impermeable","Pršiplášť","Impermeabile"],
 ["fit-jeans","standing",[543,505,244,454],115.36,"dress-realistic-wear.webp","Jeans (standing pose)","Džíny na stojící postavu","Джинси для постаті стоячи","Jean pour une personne debout","Jeans für eine stehende Figur","Vaqueros para una figura de pie","Džínsy na stojacu postavu","Jeans per una figura in piedi"],
 ["fit-jeans-seated","seated",[809,573,244,317],80.55,"dress-realistic-wear.webp","Jeans (seated pose)","Džíny na sedící postavu","Джинси для постаті сидячи","Jean pour une personne assise","Jeans für eine sitzende Figur","Vaqueros para una figura sentada","Džínsy na sediacu postavu","Jeans per una figura seduta"]
];
const landmarks={"dress-fit-teen-boy":{"torso":[-0.21,-48.87,51.79],"collar":[-0.21,-86.08],"eyes":[-0.21,-111.23,24.64],"hair":[-0.21,-120.78,32.18],"hips":[0.29,-9.15,51.29],"legs":[-1.22,51.7,48.27],"heels":[0.29,129.64,45.26]},"dress-fit-teen-girl":{"torso":[-0.28,-45.68,46.43],"collar":[-0.28,-83.53],"eyes":[-0.28,-106.74,24.73],"hair":[-0.79,-116.33,28.26],"hips":[-0.28,-9.85,45.42],"legs":[-0.79,52.22,43.4],"heels":[-0.79,125.9,43.9]},"dress-fit-little-child":{"torso":[-0.36,-34.28,44.32],"collar":[-0.36,-62.16],"eyes":[-0.36,-82.58,21.91],"hair":[0.14,-94.53,27.89],"hips":[-0.36,0.58,41.33],"legs":[0.14,49.38,35.85],"heels":[0.14,101.67,40.83]},"dress-fit-boy":{"torso":[-0.13,-37.22,67.16],"collar":[-0.64,-74.36],"eyes":[-0.64,-98.78,35.11],"hair":[-1.15,-110.99,34.09],"hips":[0.89,6.54,46.81],"legs":[0.38,57.41,50.37],"heels":[-0.64,119.99,60.03]},"dress-fit-girl":{"torso":[-0.97,-39.92,69.4],"collar":[-0.45,-75.9],"eyes":[-0.45,-99.04,34.96],"hair":[-0.45,-110.35,36.5],"hips":[-0.97,2.75,49.35],"legs":[-0.45,54.17,50.9],"heels":[-0.45,119.97,57.58]},"dress-fit-adult":{"torso":[-0.55,-37.45,78.73],"collar":[-1.05,-72.05],"eyes":[-1.55,-95.62,35.1],"hair":[-1.05,-110.16,38.11],"hips":[-1.05,-3.85,59.18],"legs":[-1.05,55.33,55.66],"heels":[-1.05,120.02,58.17]},"dress-fit-wheelchair":{"torso":[-3.52,-40.17,98.53],"collar":[-5.18,-73.93],"eyes":[-2.41,-97.18,37.64],"hair":[-1.86,-106.04,38.75],"hips":[-0.75,0.24,71.96],"legs":[-0.75,43.42,75.84],"heels":[2.02,106.53,65.87]},"dress-fit-bald":{"torso":[-1.11,-38.74,72.25],"collar":[-0.6,-74.36],"eyes":[-1.11,-101.32,35.11],"hair":[-0.6,-109.46,34.6],"hips":[-1.11,2.97,54.95],"legs":[-0.6,55.38,54.44],"heels":[-0.09,120.5,58.51]},"dress-fit-chronic":{"torso":[0.04,-33.62,77.57],"collar":[-0.46,-71.15],"eyes":[-0.96,-99.18,33.53],"hair":[-0.46,-109.69,35.53],"hips":[0.54,8.42,58.05],"legs":[0.04,58.97,57.55],"heels":[0.04,120.02,62.06]}};
const catalogue=Object.create(null),labels=Object.create(null),parts=Object.create(null),soleHeight=Object.create(null),garmentHeight=Object.create(null);
const oldTiles=new Set(['dress-boy','dress-girl','dress-adult','dress-wheelchair','dress-bald','dress-tired','dress-trainers','dress-stripe-shirt','dress-tshirt','dress-hoodie','dress-sweater','dress-denim','dress-raincoat','dress-jeans','dress-jeans-seated']);
for(const [id,type,rect,max,file,...names] of entries){
 const key='dress-'+id;
 catalogue[key]=[names[0],group,rect,max,file];
 labels[key]=Object.fromEntries(locales.map((locale,i)=>[locale,names[i]]));
 parts[key]=type==='foot'?['footwear',0,111]:type==='wear'?['wear',0,-38]:
  type==='standing'?['standing',0,57]:type==='seated'?['seated',0,48]:['body',0,0];
 if(type==='foot')soleHeight[key]=72*rect[3]/rect[2];
 if(type==='wear'||type==='standing'||type==='seated')garmentHeight[key]=max*rect[3]/Math.max(rect[2],rect[3]);
}
window.ThinkFreelyDressKit=Object.freeze({
 youngClip:id=>['dress-fit-teen-boy','dress-fit-teen-girl','dress-fit-little-child'].includes(id),
 has:(lang,id)=>Object.hasOwn(labels,id)&&Object.hasOwn(labels[id],lang),
 part:id=>parts[id],
 landmarks:id=>landmarks[id],
 shoeHeight:id=>soleHeight[id],
 garmentHeight:id=>garmentHeight[id],
 hideGallery:id=>oldTiles.has(id)
});
if(window.ThinkFreelyGalleryCatalogue){
 window.ThinkFreelyGalleryCatalogue=Object.freeze({...window.ThinkFreelyGalleryCatalogue,...catalogue});
}
const old=window.ThinkFreelyObjectLocales;
if(old)window.ThinkFreelyObjectLocales=Object.freeze({
 ...old,label:(key,fallback,lang=old.locale())=>Object.hasOwn(labels,key)?labels[key][lang]||fallback:old.label(key,fallback,lang)
});
})();
