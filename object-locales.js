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
photo-desk|Školní lavice|Шкільна парта|Table d’élève|Schulbank
photo-board|Tabule na stojanu|Дошка на підставці|Tableau sur pieds|Freistehende Tafel
photo-notebook|Otevřený sešit|Відкритий зошит|Cahier ouvert|Offenes Heft
photo-backpack|Školní batoh|Шкільний рюкзак|Sac à dos d’école|Schulrucksack
photo-sofa|Dvoumístná pohovka|Двомісний диван|Canapé deux places|Zweisitziges Sofa
photo-lamp|Stojací lampa|Торшер|Lampadaire|Stehlampe
photo-table|Jídelní stůl|Обідній стіл|Table à manger|Esstisch
photo-mug|Keramický hrnek|Керамічне горнятко|Tasse en céramique|Keramikbecher
photo-bus|Městský autobus|Міський автобус|Bus urbain|Stadtbus
photo-bike|Městské kolo|Міський велосипед|Vélo de ville|Stadtrad
photo-bench|Městská lavička|Міська лавка|Banc public|Parkbank
photo-crossing|Značka přechodu|Знак пішохідного переходу|Panneau de passage piéton|Verkehrsschild Fußgängerüberweg
photo-fox|Liška (celá)|Лисиця (на повний зріст)|Renard (en entier)|Fuchs (Ganzkörper)
photo-dog|Pes (celý)|Собака (на повний зріст)|Chien (en entier)|Hund (Ganzkörper)
photo-rabbit|Králík (celý)|Кролик (на повний зріст)|Lapin (en entier)|Kaninchen (Ganzkörper)
photo-duck|Kachna divoká|Крижень|Canard colvert|Stockente
photo-school-chair|Školní židle|Шкільний стілець|Chaise d’école|Schulstuhl
photo-pencil-case|Penál|Пенал|Trousse|Federmäppchen
photo-pencil|Tužka|Олівець|Crayon à papier|Bleistift
photo-ruler|Pravítko|Лінійка|Règle|Lineal
photo-eraser|Guma|Гумка|Gomme|Radiergummi
photo-scissors|Školní nůžky|Шкільні ножиці|Ciseaux d’écolier|Schulschere
photo-glue-stick|Lepicí tyčinka|Клей-олівець|Bâton de colle|Klebestift
photo-textbooks|Hromádka učebnic|Стос підручників|Pile de manuels scolaires|Stapel Schulbücher
photo-ring-binder|Kroužkový pořadač|Папка на кільцях|Classeur à anneaux|Ringordner
photo-calculator|Kalkulačka|Калькулятор|Calculatrice|Taschenrechner
photo-globe|Glóbus|Глобус|Globe terrestre|Globus
photo-school-clock|Hodiny do třídy|Настінний годинник для класу|Horloge de classe|Wanduhr fürs Klassenzimmer
photo-paintbrush|Štětec|Пензель|Pinceau|Malpinsel
photo-paint-palette|Malířská paleta|Палітра з фарбами|Palette de peinture|Farbpalette
photo-felt-tip-pen|Fix|Фломастер|Feutre|Filzstift
photo-water-bottle|Láhev na vodu|Пляшка для води|Gourde|Trinkflasche
photo-single-bed|Jednolůžková postel|Односпальне ліжко|Lit simple|Einzelbett
photo-dining-chair|Jídelní židle|Обідній стілець|Chaise de salle à manger|Esszimmerstuhl
photo-bookshelf|Knihovna|Книжкова полиця|Bibliothèque|Bücherregal
photo-bedside-cabinet|Noční stolek|Приліжкова тумбочка|Table de chevet|Nachttisch
photo-bedside-lamp|Noční lampička|Приліжкова лампа|Lampe de chevet|Nachttischlampe
photo-houseplant|Pokojová rostlina|Кімнатна рослина|Plante d’intérieur|Zimmerpflanze
photo-laundry-basket|Koš na prádlo|Кошик для білизни|Panier à linge|Wäschekorb
photo-vacuum|Vysavač|Пилосос|Aspirateur|Staubsauger
photo-fridge|Lednice|Холодильник|Réfrigérateur|Kühlschrank
photo-kettle|Rychlovarná konvice|Електрочайник|Bouilloire électrique|Wasserkocher
photo-toaster|Topinkovač|Тостер|Grille-pain|Toaster
photo-dinner-plate|Jídelní talíř|Обідня тарілка|Assiette plate|Essteller
photo-cooking-pot|Hrnec s poklicí|Каструля з кришкою|Casserole avec couvercle|Kochtopf mit Deckel
photo-wall-mirror|Nástěnné zrcadlo|Настінне дзеркало|Miroir mural|Wandspiegel
photo-footstool|Podnožka|Підставка для ніг|Repose-pieds|Fußhocker
photo-woven-rug|Tkaný koberec|Тканий килим|Tapis tissé|Gewebter Teppich
photo-compact-car|Malé auto|Малий автомобіль|Petite voiture|Kleinwagen
photo-delivery-van|Dodávka|Фургон для доставки|Camionnette de livraison|Lieferwagen
photo-lorry|Nákladní auto|Вантажівка|Camion|Lastwagen
photo-tram|Tramvaj|Трамвай|Tramway|Straßenbahn
photo-kick-scooter|Koloběžka|Самокат|Trottinette|Tretroller
photo-street-bin|Odpadkový koš na ulici|Вуличний смітник|Poubelle de rue|Straßenabfalleimer
photo-bus-shelter|Přístřešek na zastávce|Павільйон автобусної зупинки|Abribus|Bushaltestellenhäuschen
photo-streetlamp|Pouliční lampa|Вуличний ліхтар|Réverbère|Straßenlaterne
photo-traffic-light|Semafor|Світлофор|Feu de circulation|Ampel
photo-street-clock|Pouliční hodiny|Вуличний годинник|Horloge de rue|Straßenuhr
photo-post-box|Poštovní schránka|Поштова скринька|Boîte aux lettres publique|Briefkasten
photo-bike-rack|Stojan na kola|Велопарковка|Support à vélos|Fahrradständer
photo-flower-planter|Květinový truhlík|Вулична клумба в контейнері|Bac à fleurs|Pflanzkübel mit Blumen
photo-road-cone|Dopravní kužel|Дорожній конус|Cône de signalisation|Verkehrskegel
photo-news-kiosk|Novinový stánek|Газетний кіоск|Kiosque à journaux|Zeitungskiosk
photo-zebra-crossing|Přechod pro chodce|Пішохідний перехід|Passage piéton|Zebrastreifen
photo-domestic-cat|Kočka|Кішка|Chat|Katze
photo-white-horse|Kůň|Кінь|Cheval|Pferd
photo-brown-cow|Kráva|Корова|Vache|Kuh
photo-white-sheep|Ovce|Вівця|Mouton|Schaf
photo-goat|Koza|Коза|Chèvre|Ziege
photo-pig|Prase|Свиня|Cochon|Schwein
photo-hen|Slepice|Курка|Poule|Henne
photo-goose|Husa|Гуска|Oie|Gans
photo-red-squirrel|Veverka|Білка|Écureuil|Eichhörnchen
photo-hedgehog|Ježek|Їжак|Hérisson|Igel
photo-roe-deer|Srnec|Козуля|Chevreuil|Reh
photo-badger|Jezevec|Борсук|Blaireau|Dachs
photo-blackbird|Kos|Чорний дрізд|Merle noir|Amsel
photo-barn-owl|Sova pálená|Сипуха|Chouette effraie|Schleiereule
photo-otter|Vydra|Видра|Loutre|Fischotter
photo-wild-boar|Divoké prase|Дикий кабан|Sanglier|Wildschwein
photo-child-girl-walking|Jdoucí dívka|Дівчинка йде|Fille qui marche|Gehendes Mädchen
photo-child-boy-walking|Jdoucí chlapec|Хлопчик іде|Garçon qui marche|Gehender Junge
photo-child-girl-book|Dívka s knihou|Дівчинка з книжкою|Fille avec un livre|Mädchen mit einem Buch
photo-child-boy-backpack|Chlapec s batohem|Хлопчик із рюкзаком|Garçon avec un sac à dos|Junge mit Rucksack
photo-child-seated-reading|Sedící dítě s knihou|Дитина сидить і читає|Enfant assis qui lit|Sitzendes Kind beim Lesen
photo-child-waving|Mávající dítě|Дитина махає рукою|Enfant qui fait signe de la main|Winkendes Kind
photo-child-running|Běžící dítě|Дитина біжить|Enfant qui court|Laufendes Kind
photo-child-wheelchair|Dítě na vozíku|Дитина в кріслі колісному|Enfant en fauteuil roulant|Kind im Rollstuhl
photo-child-crouching|Dítě v podřepu|Дитина присіла навпочіпки|Enfant accroupi|Hockendes Kind
photo-child-girl-glasses|Dívka s brýlemi|Дівчинка в окулярах|Fille à lunettes|Mädchen mit Brille
photo-child-boy-ball|Chlapec s míčem|Хлопчик із м’ячем|Garçon avec un ballon|Junge mit Ball
photo-child-seated-floor|Dítě sedící na zemi|Дитина сидить на підлозі|Enfant assis par terre|Kind, das auf dem Boden sitzt
photo-teen-girl-standing|Dospívající dívka|Дівчина-підліток|Adolescente|Teenagerin
photo-teen-boy-glasses|Dospívající chlapec s brýlemi|Хлопець-підліток в окулярах|Adolescent à lunettes|Teenager mit Brille
photo-teen-girl-reading|Dospívající dívka při čtení|Дівчина-підліток читає|Adolescente qui lit|Lesende Teenagerin
photo-teen-boy-backpack|Dospívající chlapec s batohem|Хлопець-підліток із рюкзаком|Adolescent avec un sac à dos|Teenager mit Rucksack
photo-teacher-woman|Učitelka|Учителька|Enseignante|Lehrerin
photo-teacher-man|Učitel|Учитель|Enseignant|Lehrer
photo-older-woman-bag|Starší žena s taškou|Літня жінка із сумкою|Femme âgée avec un sac|Ältere Frau mit Tasche
photo-older-man-cane|Starší muž s holí|Літній чоловік із палицею|Homme âgé avec une canne|Älterer Mann mit Gehstock
photo-wooden-sled|Dřevěné sáňky|Дерев’яні санчата|Luge en bois|Holzschlitten
photo-downhill-skis|Sjezdové lyže s hůlkami|Гірські лижі з палицями|Skis alpins et bâtons|Abfahrtsski mit Skistöcken
photo-winter-boots|Zimní boty|Зимові чоботи|Bottes d’hiver|Winterstiefel
photo-snow-shovel|Lopata na sníh|Лопата для снігу|Pelle à neige|Schneeschaufel
photo-snowman|Sněhulák|Сніговик|Bonhomme de neige|Schneemann
photo-ice-skates|Brusle na led|Ковзани|Patins à glace|Schlittschuhe
photo-wool-hat|Vlněná čepice|Вовняна шапка|Bonnet en laine|Wollmütze
photo-knitted-mittens|Pletené palčáky|В’язані рукавиці|Moufles tricotées|Gestrickte Fäustlinge
photo-christmas-tree|Vánoční stromek|Різдвяна ялинка|Sapin de Noël|Weihnachtsbaum
photo-pine-wreath|Vánoční věnec na dveře|Різдвяний вінок на двері|Couronne de Noël pour la porte|Weihnachtlicher Türkranz
photo-wrapped-red-gift|Dárek v červeném obalu|Подарунок у червоній обгортці|Cadeau emballé en rouge|Rot verpacktes Geschenk
photo-glass-bauble|Skleněná vánoční koule|Скляна ялинкова кулька|Boule de Noël en verre|Weihnachtskugel aus Glas
photo-christmas-cookies|Talíř vánočního cukroví|Тарілка різдвяного печива|Assiette de biscuits de Noël|Teller mit Weihnachtsplätzchen
photo-brass-candle-lantern|Mosazná lucerna se svíčkou|Латунний ліхтар зі свічкою|Lanterne en laiton avec bougie|Messinglaterne mit Kerze
photo-christmas-stocking|Vánoční punčocha|Різдвяна панчоха|Chaussette de Noël|Weihnachtsstrumpf
photo-gingerbread-house|Perníková chaloupka|Пряниковий будиночок|Maison en pain d’épices|Lebkuchenhaus
photo-easter-egg-basket|Košík s kraslicemi|Кошик із писанками|Panier d’œufs de Pâques|Korb mit Ostereiern
photo-painted-easter-egg|Ručně malovaná kraslice|Розписане вручну великоднє яйце|Œuf de Pâques peint à la main|Handbemaltes Osterei
photo-knitted-easter-chick|Pletené velikonoční kuřátko|В’язане великоднє курчатко|Poussin de Pâques tricoté|Gestricktes Osterküken
photo-easter-willow-braid|Velikonoční pomlázka|Великодня плетінка з вербових гілочок|Tresse de rameaux de saule de Pâques|Geflochtene Osterrute aus Weidenzweigen
photo-bunch-of-daffodils|Kytice narcisů|Букет нарцисів|Bouquet de jonquilles|Strauß Narzissen
photo-pussy-willow-vase|Váza s kočičkami|Ваза з вербовими котиками|Vase de branches de saule à chatons|Vase mit Weidenkätzchen
photo-easter-sweet-bread|Velikonoční mazanec|Чеська великодня здоба|Brioche tchèque de Pâques|Böhmisches Osterbrot
photo-woven-spring-wreath|Pletený jarní věnec|Плетений весняний вінок|Couronne printanière tressée|Geflochtener Frühlingskranz
photo-midnight-clock|Hodiny ukazující půlnoc|Годинник, що показує північ|Horloge indiquant minuit|Uhr, die Mitternacht zeigt
photo-balloon-cluster|Svazek balónků|Зв’язка повітряних кульок|Bouquet de ballons|Bündel Luftballons
photo-party-hat|Papírová párty čepice|Святковий ковпачок|Chapeau de fête|Partyhut
photo-party-blower|Papírová frkačka|Святкова дудочка|Sans-gêne de fête|Luftrüssel
photo-juice-glasses-tray|Podnos se sklenicemi jablečného džusu|Таця зі склянками яблучного соку|Plateau de verres de jus de pomme|Tablett mit Gläsern Apfelsaft
photo-gold-star-centerpiece|Zlatá hvězda na stůl|Золота зірка для оздоблення столу|Étoile dorée décorative pour la table|Goldener Stern als Tischdeko
photo-paper-streamers|Papírové serpentiny|Паперовий серпантин|Serpentins en papier|Papierluftschlangen
photo-confetti-popper|Konfetový vystřelovač|Хлопавка з конфеті|Canon à confettis|Konfettikanone
photo-oak-tree|Dub|Дуб|Chêne|Eiche
photo-apple-tree|Jabloň s jablky|Яблуня з яблуками|Pommier avec des pommes|Apfelbaum mit Äpfeln
photo-birch-tree|Bříza|Береза|Bouleau|Birke
photo-clipped-shrub|Zastřižený keř|Підстрижений кущ|Arbuste taillé|Geschnittener Strauch
photo-rose-bush|Růžový keř|Кущ троянд|Rosier|Rosenstrauch
photo-garden-sunflowers|Slunečnice|Соняшники|Tournesols|Sonnenblumen
photo-lavender-clump|Trs levandule|Кущик лаванди|Touffe de lavande|Lavendelbusch
photo-tulip-clump|Trs tulipánů|Група тюльпанів|Touffe de tulipes|Tulpenbüschel
photo-daisy-clump|Trs kopretin|Куртинка ромашок|Touffe de marguerites|Margeritenbüschel
photo-watering-can|Zahradní konev|Садова лійка|Arrosoir|Gießkanne
photo-garden-trowel|Zahradní lopatka|Садова лопатка|Transplantoir|Pflanzkelle
photo-garden-wheelbarrow|Zahradní kolečko|Садова тачка|Brouette de jardin|Gartenschubkarre
photo-raised-vegetable-bed|Vyvýšený záhon se zeleninou|Висока грядка з овочами|Potager surélevé|Hochbeet mit Gemüse
photo-glass-greenhouse|Skleněný skleník|Скляна теплиця|Serre en verre|Glasgewächshaus
photo-wooden-tool-shed|Dřevěný zahradní domek|Дерев’яний садовий будиночок|Abri de jardin en bois|Gartenhaus aus Holz
photo-picket-fence|Krátký laťkový plůtek|Низький штахетник|Petite clôture à lattes|Niedriger Lattenzaun
photo-garden-birdhouse|Ptačí budka na sloupku|Шпаківня на стовпчику|Nichoir sur un poteau|Nistkasten auf einem Pfosten
photo-honeybee|Včela medonosná|Медоносна бджола|Abeille domestique|Honigbiene
photo-garden-butterfly|Motýl|Метелик|Papillon|Schmetterling
photo-garden-snail|Šnek|Равлик|Escargot|Schnecke
photo-food-czech-roll|rohlík|чеський рогалик|petit pain tchèque|Hörnchen (tschechisches Brötchen)
photo-food-vegetable-soup|zeleninová polévka|овочевий суп|soupe de légumes|Gemüsesuppe
photo-food-breakfast-plate|snídaně|сніданок|petit-déjeuner|Frühstück
photo-food-lunch-plate|oběd|обід|déjeuner|Mittagessen
photo-food-dinner-plate|večeře|вечеря|dîner|Abendessen
photo-food-snack-plate|svačina|перекус|goûter|Zwischenmahlzeit
photo-food-bread-slice|krajíc chleba|скибка хліба|tranche de pain|Scheibe Brot
photo-food-butter-dish|máslo|вершкове масло|beurre|Butter
photo-food-cheese-wedge|sýr|сир|fromage|Käse
photo-food-bowl-yogurt|bílý jogurt|йогурт без добавок|yaourt nature|Naturjoghurt
photo-food-red-apple|jablko|яблуко|pomme|Apfel
photo-food-yellow-banana|banán|банан|banane|Banane
photo-food-whole-orange|pomeranč|апельсин|orange|Orange
photo-food-green-pear|hruška|груша|poire|Birne
photo-food-strawberries|jahody|полуниця|fraises|Erdbeeren
photo-food-whole-carrot|mrkev|морква|carotte|Karotte
photo-food-whole-cucumber|okurka|огірок|concombre|Gurke
photo-food-red-tomato|rajče|помідор|tomate|Tomate
photo-food-green-salad|zelený salát|зелений салат|salade verte|grüner Salat
photo-food-bowl-rice|rýže|рис|riz|Reis
photo-food-spaghetti-plate|špagety|спагеті|spaghettis|Spaghetti
photo-food-fish-fillet|rybí filet|рибне філе|filet de poisson|Fischfilet
photo-food-chicken-drumsticks|kuřecí paličky|курячі гомілки|pilons de poulet|Hähnchenunterkeulen
photo-food-glass-water|sklenice vody|склянка води|verre d’eau|Glas Wasser
@Kitchen & cooking|Kuchyň a vaření|Кухня й готування|Cuisine et ustensiles|Küche und Kochen
photo-kitchen-fridge|Lednička|Холодильник|Réfrigérateur|Kühlschrank
photo-kitchen-dishwasher|Myčka nádobí|Посудомийна машина|Lave-vaisselle|Geschirrspüler
photo-kitchen-oven|Trouba|Духовка|Four|Backofen
photo-kitchen-microwave|Mikrovlnná trouba|Мікрохвильова піч|Four à micro-ondes|Mikrowelle
photo-kitchen-sink|Kuchyňský dřez|Кухонна мийка|Évier de cuisine|Küchenspüle
photo-kitchen-kettle|Rychlovarná konvice|Електрочайник|Bouilloire électrique|Wasserkocher
photo-kitchen-frying-pan|Pánev|Сковорідка|Poêle|Bratpfanne
photo-kitchen-saucepan|Rendlík|Ківш|Casserole|Stieltopf
photo-kitchen-cooking-pot|Hrnec|Каструля|Marmite|Kochtopf
photo-kitchen-wooden-spoon|Vařečka|Дерев’яна ложка|Cuillère en bois|Kochlöffel
photo-kitchen-rolling-pin|Váleček na těsto|Качалка|Rouleau à pâtisserie|Nudelholz
photo-kitchen-chopping-board|Krájecí prkénko|Обробна дошка|Planche à découper|Schneidebrett
photo-kitchen-grater|Struhadlo|Тертка|Râpe|Küchenreibe
photo-kitchen-colander|Cedník|Друшляк|Passoire|Küchensieb
photo-kitchen-whisk|Metlička|Вінчик|Fouet|Schneebesen
photo-kitchen-spatula|Obracečka|Кухонна лопатка|Spatule de cuisine|Pfannenwender
photo-kitchen-ladle|Naběračka|Ополоник|Louche|Schöpfkelle
photo-kitchen-measuring-jug|Odměrka|Мірний глечик|Verre doseur|Messbecher
photo-kitchen-red-mug|Červený hrnek|Червона чашка|Tasse rouge|Roter Becher
photo-kitchen-plate|Mělký talíř|Мілка тарілка|Assiette plate|Flacher Teller
photo-kitchen-bowl|Miska|Миска|Bol|Schüssel
photo-kitchen-fork|Vidlička|Виделка|Fourchette|Gabel
photo-kitchen-table-knife|Příborový nůž|Столовий ніж|Couteau de table|Tafelmesser
photo-kitchen-teaspoon|Čajová lžička|Чайна ложка|Petite cuillère|Teelöffel
@My room|Můj pokoj|Моя кімната|Ma chambre|Mein Zimmer
photo-bedroom-bed|Jednolůžko|Односпальне ліжко|Lit simple|Einzelbett
photo-bedroom-pillow|Polštář|Подушка|Oreiller|Kopfkissen
photo-bedroom-duvet|Složená přikrývka|Складена ковдра|Couette pliée|Gefaltete Bettdecke
photo-bedroom-nightstand|Noční stolek|Приліжкова тумбочка|Table de chevet|Nachttisch
photo-bedroom-lamp|Stolní lampička|Настільна лампа|Lampe de bureau|Schreibtischlampe
photo-bedroom-desk|Psací stůl|Письмовий стіл|Bureau|Schreibtisch
photo-bedroom-desk-chair|Otočná židle|Обертовий стілець|Chaise de bureau|Schreibtischstuhl
photo-bedroom-wardrobe|Šatní skříň|Шафа для одягу|Armoire|Kleiderschrank
photo-bedroom-drawers|Komoda|Комод|Commode|Kommode
photo-bedroom-bookcase|Knihovna|Книжкова шафа|Bibliothèque|Bücherregal
photo-bedroom-alarm|Budík|Будильник|Réveil|Wecker
photo-bedroom-slippers|Pantofle|Капці|Paire de chaussons|Paar Hausschuhe
photo-bedroom-backpack|Batoh|Рюкзак|Sac à dos|Rucksack
photo-bedroom-book|Kniha v pevné vazbě|Книжка у твердій палітурці|Livre relié|Gebundenes Buch
photo-bedroom-notebook|Otevřený sešit|Відкритий зошит|Cahier ouvert|Offenes Heft
photo-bedroom-pencil-case|Penál|Пенал|Trousse|Federmäppchen
photo-bedroom-teddy|Plyšový medvídek|Плюшевий ведмедик|Ours en peluche|Teddybär
photo-bedroom-plant|Pokojová rostlina v květináči|Кімнатна рослина в горщику|Plante en pot|Zimmerpflanze im Topf
photo-bedroom-basket|Koš na prádlo|Кошик для білизни|Panier à linge|Wäschekorb
photo-bedroom-headphones|Sluchátka|Навушники|Casque audio|Kopfhörer
photo-bedroom-guitar|Akustická kytara|Акустична гітара|Guitare acoustique|Akustikgitarre
photo-bedroom-ball|Fotbalový míč|Футбольний м’яч|Ballon de football|Fußball
photo-bedroom-poster|Plakát s horami|Плакат із горами|Affiche de montagne|Bergposter
photo-bedroom-mirror|Stojací zrcadlo|Підлогове дзеркало|Miroir sur pied|Standspiegel
@Bathroom|Koupelna|Ванна кімната|Salle de bains|Badezimmer
photo-bath-bathtub|Vana|Ванна|Baignoire|Badewanne
photo-bath-shower|Sprchový kout|Душова кабіна|Cabine de douche|Duschkabine
photo-bath-toilet|Toaleta|Унітаз|Toilettes|Toilette
photo-bath-sink|Umyvadlo|Умивальник|Lavabo|Waschbecken
photo-bath-tap|Vodovodní baterie|Змішувач|Robinet|Wasserhahn
photo-bath-mirror|Koupelnové zrcadlo|Дзеркало у ванній|Miroir de salle de bain|Badezimmerspiegel
photo-bath-towel|Osuška|Банний рушник|Serviette de bain|Badetuch
photo-bath-bathrobe|Župan|Халат|Peignoir de bain|Bademantel
photo-bath-laundry-hamper|Koš na prádlo|Кошик для білизни|Panier à linge|Wäschekorb
photo-bath-washing-machine|Pračka|Пральна машина|Lave-linge|Waschmaschine
photo-bath-scale|Osobní váha|Підлогові ваги|Pèse-personne|Personenwaage
photo-bath-bathmat|Koupelnová předložka|Килимок для ванної|Tapis de bain|Badematte
photo-bath-toothbrush|Zubní kartáček|Зубна щітка|Brosse à dents|Zahnbürste
photo-bath-toothpaste|Zubní pasta|Зубна паста|Dentifrice|Zahnpasta
photo-bath-bar-soap|Mýdlo|Мило|Savon solide|Seife
photo-bath-liquid-soap|Tekuté mýdlo|Рідке мило|Savon liquide|Flüssigseife
photo-bath-shampoo|Šampon|Шампунь|Shampoing|Shampoo
photo-bath-hairdryer|Fén|Фен|Sèche-cheveux|Haartrockner
photo-bath-comb|Hřeben|Гребінець|Peigne|Kamm
photo-bath-toilet-paper|Toaletní papír|Туалетний папір|Papier toilette|Toilettenpapier
photo-bath-tissues|Krabička s kapesníky|Коробка серветок|Boîte de mouchoirs|Taschentuchbox
photo-bath-sponge|Mycí houba|Губка для купання|Éponge de bain|Badeschwamm
photo-bath-bucket|Kbelík|Відро|Seau|Eimer
photo-bath-showerhead|Ruční sprcha|Ручна душова лійка|Douchette|Handbrause
photo-winter2-ice-skates|Brusle|Ковзани|Patins à glace|Schlittschuhe
photo-winter2-skis|Lyže|Лижі|Skis|Skier
photo-winter2-mittens|Modré palčáky|Сині рукавиці|Moufles bleues|Blaue Fäustlinge
photo-winter2-boots|Zimní boty|Зимові черевики|Bottes d’hiver|Winterstiefel
photo-winter2-shovel|Lopata na sníh|Лопата для снігу|Pelle à neige|Schneeschaufel
photo-winter2-sled|Dřevěné sáňky|Дерев’яні санчата|Luge en bois|Holzschlitten
photo-winter2-hat|Pletená čepice|В’язана шапка|Bonnet en laine|Wollmütze
photo-winter2-thermos|Termoska|Термос|Bouteille isotherme|Thermosflasche
photo-winter2-snowman|Sněhulák se šálou|Сніговик із шарфом|Bonhomme de neige avec écharpe|Schneemann mit Schal
photo-winter2-snowball|Sněhová koule|Сніжка|Boule de neige|Schneeball
photo-winter2-scarf|Pletená šála|В’язаний шарф|Écharpe tricotée|Strickschal
photo-winter2-jacket|Zimní bunda|Зимова куртка|Veste d’hiver|Winterjacke
photo-winter2-earmuffs|Klapky na uši|Навушники від холоду|Cache-oreilles|Ohrenschützer
photo-winter2-goggles|Lyžařské brýle|Лижні окуляри|Masque de ski|Skibrille
photo-winter2-snowboard|Snowboard|Сноуборд|Snowboard|Snowboard
photo-winter2-ski-helmet|Lyžařská helma|Лижний шолом|Casque de ski|Skihelm
photo-winter2-ski-poles|Lyžařské hůlky|Лижні палиці|Bâtons de ski|Skistöcke
photo-winter2-puck|Hokejový puk|Хокейна шайба|Palet de hockey|Eishockeypuck
photo-winter2-grit-bucket|Kbelík s posypovou solí|Відро з протиожеледною сіллю|Seau de sel de déneigement|Eimer mit Streusalz
photo-winter2-ice-scraper|Škrabka na led|Скребок для льоду|Grattoir à glace|Eiskratzer
photo-winter2-pine-branch|Zasněžená borová větvička|Засніжена соснова гілка|Branche de pin enneigée|Verschneiter Kiefernzweig
photo-winter2-lantern|Lucerna|Ліхтар|Lanterne|Laterne
photo-winter2-hot-cocoa|Hrnek horkého kakaa|Горнятко гарячого какао|Tasse de chocolat chaud|Tasse heißer Kakao
photo-winter2-blanket|Vlněná deka|Вовняна ковдра|Couverture en laine|Wolldecke
`;
const names=new Map(data.trim().split('\n').map(row=>{
 const [key,cs,uk,fr,de]=row.split('|');return [key,{cs,uk,fr,de}];
}));
const locale=()=>document.documentElement.lang;
const label=(key,fallback,lang=locale())=>names.get(key)?.[lang]||fallback;
window.ThinkFreelyObjectLocales=Object.freeze({label,locale});
})();
