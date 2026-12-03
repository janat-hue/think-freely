/* Locale-specific display names. Catalogue IDs stay stable in saved projects. */
(()=>{
'use strict';
const data=`
@People|Lidé|Люди|Personnages|Menschen
person|Postava|Людина|Personnage|Person
child|Dítě|Дитина|Enfant|Kind
adult|Dospělý|Дорослий|Adulte|Erwachsene Person
older-person|Starší člověk|Літня людина|Personne âgée|Ältere Person
wheelchair-user|Člověk na vozíku|Людина на кріслі колісному|Personne en fauteuil roulant|Person im Rollstuhl
friends|Kamarádi|Друзі|Amis|Freunde
family|Rodina|Родина|Famille|Familie
traveller|Cestovatel|Мандрівник|Voyageur|Reisende Person
person-waving|Mávající postava|Людина, що махає рукою|Personne qui salue|Winkende Person
person-running|Běžící postava|Людина, що біжить|Personne qui court|Laufende Person
person-sitting|Sedící postava|Людина, що сидить|Personne assise|Sitzende Person
person-reading|Čtoucí postava|Людина, що читає|Personne qui lit|Lesende Person
person-writing|Píšící postava|Людина, що пише|Personne qui écrit|Schreibende Person
person-dancing|Tančící postava|Людина, що танцює|Personne qui danse|Tanzende Person
person-jumping|Skákající postava|Людина, що стрибає|Personne qui saute|Springende Person
person-cycling|Cyklista|Велосипедист|Cycliste|Person auf dem Fahrrad
person-skiing|Lyžař|Лижник|Skieur|Person auf Skiern
person-skating|Bruslař|Ковзаняр|Patineur|Person auf Schlittschuhen
person-snowboarding|Snowboardista|Сноубордист|Snowboardeur|Person auf dem Snowboard
person-gardening|Zahradník|Садівник|Jardinier|Person bei der Gartenarbeit
person-umbrella|Postava s deštníkem|Людина з парасолькою|Personne avec un parapluie|Person mit Regenschirm
person-backpack|Postava s batohem|Людина з рюкзаком|Personne avec un sac à dos|Person mit Rucksack
person-cooking|Vařící postava|Людина, що готує|Personne qui cuisine|Kochende Person
person-playing|Postava s míčem|Людина з м’ячем|Personne avec un ballon|Spielende Person
person-musician|Kytarista|Гітарист|Guitariste|Musizierende Person
person-teacher|Učitel|Учитель|Enseignant|Lehrkraft
person-doctor|Lékař|Лікар|Médecin|Ärztin oder Arzt
person-carrying|Postava nesoucí krabici|Людина з коробкою|Personne portant une boîte|Person, die etwas trägt
person-cane|Postava s bílou holí|Людина з білою тростиною|Personne avec une canne blanche|Person mit Gehstock
person-winter|Postava v zimním oblečení|Людина в зимовому одязі|Personne en tenue d’hiver|Person in Winterkleidung
person-santa|Santa Claus|Санта-Клаус|Père Noël|Weihnachtsmann
person-angel|Anděl|Ангел|Ange|Engel
@Animals|Zvířata|Тварини|Animaux|Tiere
bird|Pták|Птах|Oiseau|Vogel
dog|Pes|Собака|Chien|Hund
cat|Kočka|Кіт|Chat|Katze
fox|Liška|Лисиця|Renard|Fuchs
duck|Kachna|Качка|Canard|Ente
owl|Sova|Сова|Hibou|Eule
horse|Kůň|Кінь|Cheval|Pferd
rabbit|Králík|Кролик|Lapin|Kaninchen
butterfly|Motýl|Метелик|Papillon|Schmetterling
fish|Ryba|Риба|Poisson|Fisch
whale|Velryba|Кит|Baleine|Wal
turtle|Želva|Черепаха|Tortue|Schildkröte
@Nature & sky|Příroda a obloha|Природа й небо|Nature et ciel|Natur und Himmel
moon|Měsíc|Місяць|Lune|Mond
tree|Strom|Дерево|Arbre|Baum
star|Hvězda|Зірка|Étoile|Stern
sun|Slunce|Сонце|Soleil|Sonne
cloud|Mrak|Хмара|Nuage|Wolke
rain|Dešťový mrak|Дощова хмара|Nuage de pluie|Regen
snow|Sněhová vločka|Сніжинка|Flocon de neige|Schnee
flower|Květina|Квітка|Fleur|Blume
mushroom|Houba|Гриб|Champignon|Pilz
leaf|List|Листок|Feuille|Blatt
mountain|Hora|Гора|Montagne|Berg
wave|Vlna|Хвиля|Vague|Welle
fire|Oheň|Вогонь|Feu|Feuer
rainbow|Duha|Веселка|Arc-en-ciel|Regenbogen
@Places & transport|Místa a doprava|Місця й транспорт|Lieux et transports|Orte und Verkehr
door|Dveře|Двері|Porte|Tür
boat|Loď|Човен|Bateau|Boot
house|Dům|Будинок|Maison|Haus
school|Škola|Школа|École|Schule
castle|Hrad|Замок|Château|Burg
bridge|Most|Міст|Pont|Brücke
tent|Stan|Намет|Tente|Zelt
car|Auto|Автомобіль|Voiture|Auto
bicycle|Jízdní kolo|Велосипед|Vélo|Fahrrad
train|Vlak|Потяг|Train|Zug
plane|Letadlo|Літак|Avion|Flugzeug
rocket|Raketa|Ракета|Fusée|Rakete
@Everyday things|Věci kolem nás|Повсякденні речі|Objets du quotidien|Alltagsgegenstände
book|Kniha|Книжка|Livre|Buch
letter|Dopis|Лист|Lettre|Brief
key|Klíč|Ключ|Clé|Schlüssel
umbrella|Deštník|Парасолька|Parapluie|Regenschirm
bag|Batoh|Рюкзак|Sac à dos|Tasche
cup|Hrnek|Горнятко|Tasse|Tasse
chair|Židle|Стілець|Chaise|Stuhl
clock|Hodiny|Годинник|Horloge|Uhr
camera|Fotoaparát|Фотоапарат|Appareil photo|Kamera
guitar|Kytara|Гітара|Guitare|Gitarre
ball|Míč|М’яч|Ballon|Ball
gift|Dárek|Подарунок|Cadeau|Geschenk
lantern|Lucerna|Ліхтар|Lanterne|Laterne
compass|Kompas|Компас|Boussole|Kompass
telescope|Dalekohled|Телескоп|Télescope|Fernrohr
bottle|Láhev|Пляшка|Bouteille|Flasche
@Symbols & ideas|Symboly a nápady|Символи й ідеї|Symboles et idées|Symbole und Ideen
heart|Srdce|Серце|Cœur|Herz
question|Otázka|Запитання|Question|Fragezeichen
idea|Nápad|Ідея|Idée|Idee
peace|Mír|Мир|Paix|Friedenszeichen
music-note|Nota|Музична нота|Note de musique|Musiknote
spiral|Spirála|Спіраль|Spirale|Spirale
puzzle|Dílek skládačky|Деталь пазла|Pièce de puzzle|Puzzleteil
hourglass|Přesýpací hodiny|Пісочний годинник|Sablier|Sanduhr
balance|Rovnováha|Рівновага|Équilibre|Waage
infinity|Nekonečno|Нескінченність|Infini|Unendlichkeit
@Home & furniture|Domov a nábytek|Дім і меблі|Maison et mobilier|Zuhause und Möbel
table|Stůl|Стіл|Table|Tisch
sofa|Pohovka|Диван|Canapé|Sofa
bed|Postel|Ліжко|Lit|Bett
lamp|Lampa|Лампа|Lampe|Lampe
window|Okno|Вікно|Fenêtre|Fenster
mirror|Zrcadlo|Дзеркало|Miroir|Spiegel
basket|Košík|Кошик|Panier|Korb
plant|Květina v květináči|Рослина в горщику|Plante en pot|Pflanze
bath|Vana|Ванна|Baignoire|Badewanne
broom|Koště|Мітла|Balai|Besen
@School & making|Škola a tvoření|Школа й творчість|École et bricolage|Schule und Basteln
pencil|Tužka|Олівець|Crayon|Bleistift
pen-object|Pero|Ручка|Stylo|Stift
ruler|Pravítko|Лінійка|Règle|Lineal
scissors|Nůžky|Ножиці|Ciseaux|Schere
notebook-object|Sešit|Зошит|Cahier|Notizbuch
paintbrush|Štětec|Пензель|Pinceau|Pinsel
palette-object|Malířská paleta|Палітра|Palette de peinture|Farbpalette
computer|Počítač|Комп’ютер|Ordinateur|Computer
paperclip|Kancelářská sponka|Скріпка|Trombone|Büroklammer
magnifier|Lupa|Лупа|Loupe|Lupe
@Food & drink|Jídlo a pití|Їжа й напої|Aliments et boissons|Essen und Trinken
apple|Jablko|Яблуко|Pomme|Apfel
banana|Banán|Банан|Banane|Banane
bread|Chléb|Хліб|Pain|Brot
cheese|Sýr|Сир|Fromage|Käse
carrot|Mrkev|Морква|Carotte|Karotte
tomato|Rajče|Помідор|Tomate|Tomate
sandwich|Sendvič|Сендвіч|Sandwich|Sandwich
water|Sklenice|Склянка|Verre|Wasser
teapot|Konvička na čaj|Чайник|Théière|Teekanne
bowl|Miska|Миска|Bol|Schüssel
@Clothes & accessories|Oblečení a doplňky|Одяг і аксесуари|Vêtements et accessoires|Kleidung und Accessoires
coat|Kabát|Пальто|Manteau|Mantel
shirt|Tričko|Футболка|T-shirt|Hemd
jeans|Džíny|Джинси|Jean|Jeans
dress|Šaty|Сукня|Robe|Kleid
shoe|Bota|Черевик|Chaussure|Schuh
hat|Klobouk|Капелюх|Chapeau|Hut
cap|Kšiltovka|Кепка|Casquette|Kappe
scarf|Šála|Шарф|Écharpe|Schal
gloves|Rukavice|Рукавички|Gants|Handschuhe
glasses|Brýle|Окуляри|Lunettes|Brille
@Garden & beach|Zahrada a pláž|Сад і пляж|Jardin et plage|Garten und Strand
rose|Růže|Троянда|Rose|Rose
sunflower|Slunečnice|Соняшник|Tournesol|Sonnenblume
cactus|Kaktus|Кактус|Cactus|Kaktus
palm|Palma|Пальма|Palmier|Palme
seedling|Sazenice|Саджанець|Jeune pousse|Keimling
rock|Kámen|Камінь|Pierre|Stein
shell|Mušle|Мушля|Coquillage|Muschel
bucket|Kbelík|Відро|Seau|Eimer
beach-umbrella|Slunečník|Пляжна парасоля|Parasol|Strandschirm
kite|Létající drak|Повітряний змій|Cerf-volant|Drachen
@Winter|Zima|Зима|Hiver|Winter
snowman|Sněhulák|Сніговик|Bonhomme de neige|Schneemann
snowflake|Sněhová vločka|Сніжинка|Flocon de neige|Schneeflocke
snow-cloud|Sněhový mrak|Снігова хмара|Nuage de neige|Schneewolke
snowy-mountain|Zasněžená hora|Засніжена гора|Montagne enneigée|Verschneiter Berg
skis|Lyže|Лижі|Skis|Skier
sledge|Sáňky|Санчата|Luge|Schlitten
ice-skate|Brusle|Ковзан|Patin à glace|Schlittschuh
hockey|Hokejka|Хокейна ключка|Crosse de hockey|Eishockey
winter-hat|Zimní čepice|Зимова шапка|Bonnet d’hiver|Wintermütze
winter-scarf|Šála|Шарф|Écharpe|Winterschal
winter-gloves|Rukavice|Рукавички|Gants|Winterhandschuhe
winter-coat|Zimní kabát|Зимове пальто|Manteau d’hiver|Wintermantel
hot-drink|Horký nápoj|Гарячий напій|Boisson chaude|Heißgetränk
evergreen|Jehličnatý strom|Вічнозелене дерево|Arbre à feuillage persistant|Immergrüner Baum
igloo|Iglú|Іглу|Igloo|Iglu
icicles|Rampouchy|Бурульки|Glaçons suspendus|Eiszapfen
@Spring|Jaro|Весна|Printemps|Frühling
spring-tulip|Tulipán|Тюльпан|Tulipe|Tulpe
spring-daffodil|Narcis|Нарцис|Jonquille|Narzisse
spring-snowdrop|Sněženka|Підсніжник|Perce-neige|Schneeglöckchen
spring-blossom|Květ|Цвіт|Fleur printanière|Blüte
spring-seedling|Sazenice|Саджанець|Jeune pousse|Keimling
spring-nest|Hnízdo s vejci|Гніздо з яйцями|Nid avec des œufs|Nest
spring-butterfly|Motýl|Метелик|Papillon|Schmetterling
spring-bee|Včela|Бджола|Abeille|Biene
spring-ladybird|Beruška|Сонечко|Coccinelle|Marienkäfer
spring-snail|Šnek|Равлик|Escargot|Schnecke
spring-rainbow|Duha|Веселка|Arc-en-ciel|Regenbogen
spring-watering-can|Konev|Лійка|Arrosoir|Gießkanne
spring-rain-boots|Holínky|Гумові чоботи|Bottes de pluie|Gummistiefel
@Summer|Léto|Літо|Été|Sommer
summer-sun|Letní slunce|Літнє сонце|Soleil d’été|Sonne
summer-parasol|Slunečník|Пляжна парасоля|Parasol|Sonnenschirm
summer-bucket|Kbelík|Відро|Seau|Strandeimer
summer-sandcastle|Hrad z písku|Замок із піску|Château de sable|Sandburg
summer-ring|Nafukovací kruh|Надувний круг|Bouée|Schwimmring
summer-mask|Potápěčská maska|Маска для пірнання|Masque de plongée|Taucherbrille
summer-swimsuit|Plavky|Купальник|Maillot de bain|Badeanzug
summer-sunglasses|Sluneční brýle|Сонцезахисні окуляри|Lunettes de soleil|Sonnenbrille
summer-icecream|Zmrzlina|Морозиво|Glace|Eis
summer-watermelon|Vodní meloun|Кавун|Pastèque|Wassermelone
summer-strawberry|Jahoda|Полуниця|Fraise|Erdbeere
summer-sunflower|Slunečnice|Соняшник|Tournesol|Sonnenblume
summer-shell|Mušle|Мушля|Coquillage|Muschel
summer-hammock|Houpací síť|Гамак|Hamac|Hängematte
@Autumn|Podzim|Осінь|Automne|Herbst
autumn-leaf|Spadaný list|Опалий листок|Feuille morte|Herbstblatt
autumn-maple|Javorový list|Кленовий листок|Feuille d’érable|Ahornblatt
autumn-pumpkin|Dýně|Гарбуз|Citrouille|Kürbis
autumn-acorn|Žalud|Жолудь|Gland|Eichel
autumn-chestnut|Kaštan|Каштан|Marron|Kastanie
autumn-mushroom|Houba|Гриб|Champignon|Pilz
autumn-apple|Jablko|Яблуко|Pomme|Apfel
autumn-pear|Hruška|Груша|Poire|Birne
autumn-grapes|Hrozny|Виноград|Raisins|Weintrauben
autumn-kite|Létající drak|Повітряний змій|Cerf-volant|Drachen
autumn-umbrella|Deštník|Парасолька|Parapluie|Regenschirm
autumn-rain|Dešťový mrak|Дощова хмара|Nuage de pluie|Herbstregen
autumn-basket|Košík s úrodou|Кошик з урожаєм|Panier de récolte|Erntekorb
autumn-hedgehog|Ježek|Їжак|Hérisson|Igel
@Christmas|Vánoce|Різдво|Noël|Weihnachten
christmas-tree|Vánoční stromek|Різдвяна ялинка|Sapin de Noël|Weihnachtsbaum
christmas-gift|Zabalený dárek|Запакований подарунок|Cadeau emballé|Weihnachtsgeschenk
christmas-ornament|Ozdoba na stromek|Ялинкова прикраса|Décoration de sapin|Christbaumkugel
christmas-wreath|Adventní věnec|Адвентовий вінок|Couronne de l’Avent|Adventskranz
christmas-candle|Svíčka|Свічка|Bougie|Kerze
christmas-bell|Zvonek|Дзвіночок|Clochette|Weihnachtsglocke
christmas-star|Vánoční hvězda|Різдвяна зірка|Étoile de Noël|Weihnachtsstern
christmas-gingerbread|Perníková postavička|Пряникова фігурка|Bonhomme en pain d’épices|Lebkuchen
christmas-cookie|Vánoční cukroví|Різдвяне печиво|Biscuit de Noël|Weihnachtsplätzchen
christmas-stocking|Vánoční punčocha|Різдвяна шкарпетка|Chaussette de Noël|Weihnachtsstrumpf
christmas-candy-cane|Cukrová hůlka|Цукрова тростинка|Sucre d’orge|Zuckerstange
christmas-sleigh|Saně|Сани|Traîneau|Weihnachtsschlitten
christmas-deer|Jelen|Олень|Cerf|Rentier
christmas-fish|Ryba|Риба|Poisson|Weihnachtskarpfen
christmas-church|Kostel|Церква|Église|Kirche
christmas-music|Notový zápis|Ноти|Partition|Weihnachtsmusik
@Easter|Velikonoce|Великдень|Pâques|Ostern
easter-painted-egg|Kraslice|Писанка|Œuf peint|Bemaltes Osterei
easter-eggs|Zdobená vajíčka|Прикрашені яйця|Œufs décorés|Ostereier
easter-basket|Velikonoční košík|Великодній кошик|Panier de Pâques|Osterkorb
easter-rabbit|Králík|Кролик|Lapin|Osterhase
easter-chick|Kuře|Курча|Poussin|Küken
easter-hatching|Líhnoucí se kuře|Курча, що вилуплюється|Poussin qui éclot|Schlüpfendes Küken
easter-lamb|Jehně|Ягня|Agneau|Osterlamm
easter-hen|Slepice|Курка|Poule|Henne
easter-willow|Kočičky|Вербові котики|Chatons de saule|Weidenzweig
easter-ribbons|Stužky|Стрічки|Rubans|Bunte Bänder
easter-whip|Pomlázka|Плетена вербова гілка|Branche de saule tressée|Osterrute
easter-bread|Mazanec|Солодкий великодній хліб|Brioche de Pâques|Osterbrot
easter-daffodil|Narcis|Нарцис|Jonquille|Osterglocke
@New Year|Nový rok|Новий рік|Nouvel An|Neujahr
newyear-calendar|Kalendář|Календар|Calendrier|Kalender
newyear-sunrise|Východ slunce|Схід сонця|Lever du soleil|Sonnenaufgang
newyear-notebook|Sešit|Зошит|Cahier|Notizbuch
newyear-pencil|Tužka|Олівець|Crayon|Bleistift
newyear-compass|Kompas|Компас|Boussole|Kompass
newyear-seedling|Sazenice|Саджанець|Jeune pousse|Keimling
newyear-door|Dveře|Двері|Porte|Tür
newyear-horseshoe|Podkova|Підкова|Fer à cheval|Hufeisen
newyear-clover|Čtyřlístek|Чотирилиста конюшина|Trèfle à quatre feuilles|Glücksklee
newyear-dove|Holubice|Голубка|Colombe|Friedenstaube
@New Year's Eve|Silvestr|Переддень Нового року|Réveillon du Nouvel An|Silvester
eve-fireworks|Ohňostroj|Феєрверк|Feu d’artifice|Feuerwerk
eve-sparkler|Prskavka|Бенгальський вогник|Cierge magique|Wunderkerze
eve-party-popper|Konfetové dělo|Хлопавка|Canon à confettis|Konfettikanone
eve-confetti|Konfety|Конфеті|Confettis|Konfetti
eve-balloon|Balónek|Повітряна кулька|Ballon de baudruche|Luftballon
eve-party-hat|Papírová čepička|Святковий ковпак|Chapeau de fête|Partyhut
eve-midnight|Hodiny ukazující půlnoc|Годинник на північ|Horloge à minuit|Mitternacht
eve-drink|Slavnostní nápoj|Святковий напій|Boisson de fête|Getränk
eve-microphone|Mikrofon|Мікрофон|Microphone|Mikrofon
eve-disco|Diskokoule|Дискокуля|Boule à facettes|Discokugel
@Pond & camping|Rybník a táboření|Ставок і кемпінг|Étang et camping|Teich und Camping
frog|Žába|Жаба|Grenouille|Frosch
fisher|Rybář|Рибалка|Pêcheur|Angler
pond-tent|Kempingový stan|Туристичний намет|Tente de camping|Campingzelt
fishing-rod|Rybářský prut|Вудка|Canne à pêche|Angelrute
landing-net|Podběrák|Підсак|Épuisette|Kescher
`;
const names=new Map(data.trim().split('\n').map(row=>{
 const [key,cs,uk,fr,de]=row.split('|');return [key,{cs,uk,fr,de}];
}));
const locale=()=>document.documentElement.lang;
const label=(key,fallback,lang=locale())=>names.get(key)?.[lang]||fallback;
window.ThinkFreelyObjectLocales=Object.freeze({label,locale});
})();
