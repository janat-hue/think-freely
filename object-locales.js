/* Locale-specific display names. Catalogue IDs stay stable in saved projects. */
(()=>{
'use strict';
const data=`
@People|Lidé|Люди|Personnages|Menschen|Personas|Ľudia|Persone
person|Postava|Людина|Personnage|Person|Persona|Postava|Persona
child|Dítě|Дитина|Enfant|Kind|Niño o niña|Dieťa|Bambino o bambina
adult|Dospělý|Дорослий|Adulte|Erwachsene Person|Persona adulta|Dospelý|Persona adulta
older-person|Starší člověk|Літня людина|Personne âgée|Ältere Person|Persona mayor|Starší človek|Persona anziana
wheelchair-user|Člověk na vozíku|Людина на кріслі колісному|Personne en fauteuil roulant|Person im Rollstuhl|Persona en silla de ruedas|Človek na vozíku|Persona in sedia a rotelle
friends|Kamarádi|Друзі|Amis|Freunde|Amigos|Kamaráti|Amici
family|Rodina|Родина|Famille|Familie|Familia|Rodina|Famiglia
traveller|Cestovatel|Мандрівник|Voyageur|Reisende Person|Viajero|Cestovateľ|Persona in viaggio
person-waving|Mávající postava|Людина, що махає рукою|Personne qui salue|Winkende Person|Persona que saluda con la mano|Postava, ktorá máva|Persona che saluta con la mano
person-running|Běžící postava|Людина, що біжить|Personne qui court|Laufende Person|Persona corriendo|Bežiaca postava|Persona che corre
person-sitting|Sedící postava|Людина, що сидить|Personne assise|Sitzende Person|Persona sentada|Sediaca postava|Persona seduta
person-reading|Čtoucí postava|Людина, що читає|Personne qui lit|Lesende Person|Persona leyendo|Čítajúca postava|Persona che legge
person-writing|Píšící postava|Людина, що пише|Personne qui écrit|Schreibende Person|Persona escribiendo|Píšuca postava|Persona che scrive
person-dancing|Tančící postava|Людина, що танцює|Personne qui danse|Tanzende Person|Persona bailando|Tancujúca postava|Persona che balla
person-jumping|Skákající postava|Людина, що стрибає|Personne qui saute|Springende Person|Persona saltando|Skákajúca postava|Persona che salta
person-cycling|Cyklista|Велосипедист|Cycliste|Person auf dem Fahrrad|Ciclista|Cyklista|Ciclista
person-skiing|Lyžař|Лижник|Skieur|Person auf Skiern|Esquiador|Lyžiar|Persona con gli sci
person-skating|Bruslař|Ковзаняр|Patineur|Person auf Schlittschuhen|Patinador sobre hielo|Korčuliar|Persona che pattina sul ghiaccio
person-snowboarding|Snowboardista|Сноубордист|Snowboardeur|Person auf dem Snowboard|Persona haciendo snowboard|Snoubordista|Persona con lo snowboard
person-gardening|Zahradník|Садівник|Jardinier|Person bei der Gartenarbeit|Persona trabajando en el jardín|Záhradník|Persona che fa giardinaggio
person-umbrella|Postava s deštníkem|Людина з парасолькою|Personne avec un parapluie|Person mit Regenschirm|Persona con paraguas|Postava s dáždnikom|Persona con l’ombrello
person-backpack|Postava s batohem|Людина з рюкзаком|Personne avec un sac à dos|Person mit Rucksack|Persona con mochila|Postava s batohom|Persona con lo zaino
person-cooking|Vařící postava|Людина, що готує|Personne qui cuisine|Kochende Person|Persona cocinando|Postava pri varení|Persona che cucina
person-playing|Postava s míčem|Людина з м’ячем|Personne avec un ballon|Spielende Person|Persona con un balón|Postava s loptou|Persona con un pallone
person-musician|Kytarista|Гітарист|Guitariste|Musizierende Person|Guitarrista|Gitarista|Chitarrista
person-teacher|Učitel|Учитель|Enseignant|Lehrkraft|Docente|Učiteľ|Insegnante
person-doctor|Lékař|Лікар|Médecin|Ärztin oder Arzt|Médico o médica|Lekár|Medico
person-carrying|Postava nesoucí krabici|Людина з коробкою|Personne portant une boîte|Person, die etwas trägt|Persona que lleva una caja|Postava s krabicou|Persona che porta una scatola
person-cane|Postava s bílou holí|Людина з білою тростиною|Personne avec une canne blanche|Person mit Gehstock|Persona con bastón blanco|Postava s bielou palicou|Persona con un bastone bianco
person-winter|Postava v zimním oblečení|Людина в зимовому одязі|Personne en tenue d’hiver|Person in Winterkleidung|Persona con ropa de invierno|Postava v zimnom oblečení|Persona con abiti invernali
person-santa|Santa Claus|Санта-Клаус|Père Noël|Weihnachtsmann|Papá Noel|Santa Claus|Babbo Natale
person-angel|Anděl|Ангел|Ange|Engel|Ángel|Anjel|Angelo
@Animals|Zvířata|Тварини|Animaux|Tiere|Animales|Zvieratá|Animali
bird|Pták|Птах|Oiseau|Vogel|Pájaro|Vták|Uccello
dog|Pes|Собака|Chien|Hund|Perro|Pes|Cane
cat|Kočka|Кіт|Chat|Katze|Gato|Mačka|Gatto
fox|Liška|Лисиця|Renard|Fuchs|Zorro|Líška|Volpe
duck|Kachna|Качка|Canard|Ente|Pato|Kačica|Anatra
owl|Sova|Сова|Hibou|Eule|Búho|Sova|Gufo
horse|Kůň|Кінь|Cheval|Pferd|Caballo|Kôň|Cavallo
rabbit|Králík|Кролик|Lapin|Kaninchen|Conejo|Králik|Coniglio
butterfly|Motýl|Метелик|Papillon|Schmetterling|Mariposa|Motýľ|Farfalla
fish|Ryba|Риба|Poisson|Fisch|Pez|Ryba|Pesce
whale|Velryba|Кит|Baleine|Wal|Ballena|Veľryba|Balena
turtle|Želva|Черепаха|Tortue|Schildkröte|Tortuga|Korytnačka|Tartaruga
@Nature & sky|Příroda a obloha|Природа й небо|Nature et ciel|Natur und Himmel|Naturaleza y cielo|Príroda a obloha|Natura e cielo
moon|Měsíc|Місяць|Lune|Mond|Luna|Mesiac|Luna
tree|Strom|Дерево|Arbre|Baum|Árbol|Strom|Albero
star|Hvězda|Зірка|Étoile|Stern|Estrella|Hviezda|Stella
sun|Slunce|Сонце|Soleil|Sonne|Sol|Slnko|Sole
cloud|Mrak|Хмара|Nuage|Wolke|Nube|Oblak|Nuvola
rain|Dešťový mrak|Дощова хмара|Nuage de pluie|Regen|Nube de lluvia|Dažďový oblak|Nuvola di pioggia
snow|Sněhová vločka|Сніжинка|Flocon de neige|Schnee|Copo de nieve|Snehová vločka|Fiocco di neve
flower|Květina|Квітка|Fleur|Blume|Flor|Kvet|Fiore
mushroom|Houba|Гриб|Champignon|Pilz|Seta|Huba|Fungo
leaf|List|Листок|Feuille|Blatt|Hoja|List|Foglia
mountain|Hora|Гора|Montagne|Berg|Montaña|Hora|Montagna
wave|Vlna|Хвиля|Vague|Welle|Ola|Vlna|Onda
fire|Oheň|Вогонь|Feu|Feuer|Fuego|Oheň|Fuoco
rainbow|Duha|Веселка|Arc-en-ciel|Regenbogen|Arcoíris|Dúha|Arcobaleno
@Places & transport|Místa a doprava|Місця й транспорт|Lieux et transports|Orte und Verkehr|Lugares y transporte|Miesta a doprava|Luoghi e trasporti
door|Dveře|Двері|Porte|Tür|Puerta|Dvere|Porta
boat|Loď|Човен|Bateau|Boot|Barco|Loď|Barca
house|Dům|Будинок|Maison|Haus|Casa|Dom|Casa
school|Škola|Школа|École|Schule|Escuela|Škola|Scuola
castle|Hrad|Замок|Château|Burg|Castillo|Hrad|Castello
bridge|Most|Міст|Pont|Brücke|Puente|Most|Ponte
tent|Stan|Намет|Tente|Zelt|Tienda de campaña|Stan|Tenda da campeggio
car|Auto|Автомобіль|Voiture|Auto|Coche|Auto|Automobile
bicycle|Jízdní kolo|Велосипед|Vélo|Fahrrad|Bicicleta|Bicykel|Bicicletta
train|Vlak|Потяг|Train|Zug|Tren|Vlak|Treno
plane|Letadlo|Літак|Avion|Flugzeug|Avión|Lietadlo|Aereo
rocket|Raketa|Ракета|Fusée|Rakete|Cohete|Raketa|Razzo
@Everyday things|Věci kolem nás|Повсякденні речі|Objets du quotidien|Alltagsgegenstände|Objetos cotidianos|Veci okolo nás|Oggetti quotidiani
book|Kniha|Книжка|Livre|Buch|Libro|Kniha|Libro
letter|Dopis|Лист|Lettre|Brief|Carta|List|Lettera
key|Klíč|Ключ|Clé|Schlüssel|Llave|Kľúč|Chiave
umbrella|Deštník|Парасолька|Parapluie|Regenschirm|Paraguas|Dáždnik|Ombrello
bag|Batoh|Рюкзак|Sac à dos|Tasche|Mochila|Batoh|Zaino
cup|Hrnek|Горнятко|Tasse|Tasse|Taza|Hrnček|Tazza
chair|Židle|Стілець|Chaise|Stuhl|Silla|Stolička|Sedia
clock|Hodiny|Годинник|Horloge|Uhr|Reloj|Hodiny|Orologio
camera|Fotoaparát|Фотоапарат|Appareil photo|Kamera|Cámara de fotos|Fotoaparát|Macchina fotografica
guitar|Kytara|Гітара|Guitare|Gitarre|Guitarra|Gitara|Chitarra
ball|Míč|М’яч|Ballon|Ball|Pelota|Lopta|Palla
gift|Dárek|Подарунок|Cadeau|Geschenk|Regalo|Darček|Regalo
lantern|Lucerna|Ліхтар|Lanterne|Laterne|Farol|Lampáš|Lanterna
compass|Kompas|Компас|Boussole|Kompass|Brújula|Kompas|Bussola
telescope|Dalekohled|Телескоп|Télescope|Fernrohr|Telescopio|Ďalekohľad|Telescopio
bottle|Láhev|Пляшка|Bouteille|Flasche|Botella|Fľaša|Bottiglia
@Symbols & ideas|Symboly a nápady|Символи й ідеї|Symboles et idées|Symbole und Ideen|Símbolos e ideas|Symboly a nápady|Simboli e idee
heart|Srdce|Серце|Cœur|Herz|Corazón|Srdce|Cuore
question|Otázka|Запитання|Question|Fragezeichen|Signo de interrogación|Otázka|Punto interrogativo
idea|Nápad|Ідея|Idée|Idee|Idea|Nápad|Idea
peace|Mír|Мир|Paix|Friedenszeichen|Símbolo de la paz|Mier|Simbolo della pace
music-note|Nota|Музична нота|Note de musique|Musiknote|Nota musical|Nota|Nota musicale
spiral|Spirála|Спіраль|Spirale|Spirale|Espiral|Špirála|Spirale
puzzle|Dílek skládačky|Деталь пазла|Pièce de puzzle|Puzzleteil|Pieza de puzle|Dielik skladačky|Pezzo di puzzle
hourglass|Přesýpací hodiny|Пісочний годинник|Sablier|Sanduhr|Reloj de arena|Presýpacie hodiny|Clessidra
balance|Rovnováha|Рівновага|Équilibre|Waage|Equilibrio|Rovnováha|Equilibrio
infinity|Nekonečno|Нескінченність|Infini|Unendlichkeit|Infinito|Nekonečno|Infinito
@Home & furniture|Domov a nábytek|Дім і меблі|Maison et mobilier|Zuhause und Möbel|Hogar y muebles|Domov a nábytok|Casa e mobili
table|Stůl|Стіл|Table|Tisch|Mesa|Stôl|Tavolo
sofa|Pohovka|Диван|Canapé|Sofa|Sofá|Pohovka|Divano
bed|Postel|Ліжко|Lit|Bett|Cama|Posteľ|Letto
lamp|Lampa|Лампа|Lampe|Lampe|Lámpara|Lampa|Lampada
window|Okno|Вікно|Fenêtre|Fenster|Ventana|Okno|Finestra
mirror|Zrcadlo|Дзеркало|Miroir|Spiegel|Espejo|Zrkadlo|Specchio
basket|Košík|Кошик|Panier|Korb|Cesta|Košík|Cesto
plant|Květina v květináči|Рослина в горщику|Plante en pot|Pflanze|Planta en maceta|Rastlina v kvetináči|Pianta in vaso
bath|Vana|Ванна|Baignoire|Badewanne|Bañera|Vaňa|Vasca da bagno
broom|Koště|Мітла|Balai|Besen|Escoba|Metla|Scopa
@School & making|Škola a tvoření|Школа й творчість|École et bricolage|Schule und Basteln|Escuela y manualidades|Škola a tvorenie|Scuola e attività creative
pencil|Tužka|Олівець|Crayon|Bleistift|Lápiz|Ceruzka|Matita
pen-object|Pero|Ручка|Stylo|Stift|Bolígrafo|Pero|Penna
ruler|Pravítko|Лінійка|Règle|Lineal|Regla|Pravítko|Righello
scissors|Nůžky|Ножиці|Ciseaux|Schere|Tijeras|Nožnice|Forbici
notebook-object|Sešit|Зошит|Cahier|Notizbuch|Cuaderno|Zošit|Quaderno
paintbrush|Štětec|Пензель|Pinceau|Pinsel|Pincel|Štetec|Pennello
palette-object|Malířská paleta|Палітра|Palette de peinture|Farbpalette|Paleta de pintura|Maliarska paleta|Tavolozza
computer|Počítač|Комп’ютер|Ordinateur|Computer|Ordenador|Počítač|Computer
paperclip|Kancelářská sponka|Скріпка|Trombone|Büroklammer|Clip para papel|Kancelárska sponka|Graffetta
magnifier|Lupa|Лупа|Loupe|Lupe|Lupa|Lupa|Lente d’ingrandimento
@Food & drink|Jídlo a pití|Їжа й напої|Aliments et boissons|Essen und Trinken|Comida y bebida|Jedlo a pitie|Cibi e bevande
apple|Jablko|Яблуко|Pomme|Apfel|Manzana|Jablko|Mela
banana|Banán|Банан|Banane|Banane|Plátano|Banán|Banana
bread|Chléb|Хліб|Pain|Brot|Pan|Chlieb|Pane
cheese|Sýr|Сир|Fromage|Käse|Queso|Syr|Formaggio
carrot|Mrkev|Морква|Carotte|Karotte|Zanahoria|Mrkva|Carota
tomato|Rajče|Помідор|Tomate|Tomate|Tomate|Paradajka|Pomodoro
sandwich|Sendvič|Сендвіч|Sandwich|Sandwich|Sándwich|Sendvič|Panino
water|Sklenice|Склянка|Verre|Wasser|Vaso|Pohár|Bicchiere d’acqua
teapot|Konvička na čaj|Чайник|Théière|Teekanne|Tetera|Čajník|Teiera
bowl|Miska|Миска|Bol|Schüssel|Cuenco|Miska|Ciotola
@Clothes & accessories|Oblečení a doplňky|Одяг і аксесуари|Vêtements et accessoires|Kleidung und Accessoires|Ropa y accesorios|Oblečenie a doplnky|Vestiti e accessori
coat|Kabát|Пальто|Manteau|Mantel|Abrigo|Kabát|Cappotto
shirt|Tričko|Футболка|T-shirt|Hemd|Camiseta|Tričko|Maglietta
jeans|Džíny|Джинси|Jean|Jeans|Vaqueros|Džínsy|Jeans
dress|Šaty|Сукня|Robe|Kleid|Vestido|Šaty|Vestito
shoe|Bota|Черевик|Chaussure|Schuh|Bota|Topánka|Stivale
hat|Klobouk|Капелюх|Chapeau|Hut|Sombrero|Klobúk|Cappello
cap|Kšiltovka|Кепка|Casquette|Kappe|Gorra con visera|Šiltovka|Berretto con visiera
scarf|Šála|Шарф|Écharpe|Schal|Bufanda|Šál|Sciarpa
gloves|Rukavice|Рукавички|Gants|Handschuhe|Guantes|Rukavice|Guanti
glasses|Brýle|Окуляри|Lunettes|Brille|Gafas|Okuliare|Occhiali
@Garden & beach|Zahrada a pláž|Сад і пляж|Jardin et plage|Garten und Strand|Jardín y playa|Záhrada a pláž|Giardino e spiaggia
rose|Růže|Троянда|Rose|Rose|Rosa|Ruža|Rosa
sunflower|Slunečnice|Соняшник|Tournesol|Sonnenblume|Girasol|Slnečnica|Girasole
cactus|Kaktus|Кактус|Cactus|Kaktus|Cactus|Kaktus|Cactus
palm|Palma|Пальма|Palmier|Palme|Palmera|Palma|Palma
seedling|Sazenice|Саджанець|Jeune pousse|Keimling|Brote|Sadenica|Piantina
rock|Kámen|Камінь|Pierre|Stein|Piedra|Kameň|Sasso
shell|Mušle|Мушля|Coquillage|Muschel|Concha|Mušľa|Conchiglia
bucket|Kbelík|Відро|Seau|Eimer|Cubo|Vedro|Secchio
beach-umbrella|Slunečník|Пляжна парасоля|Parasol|Strandschirm|Sombrilla|Slnečník|Ombrellone
kite|Létající drak|Повітряний змій|Cerf-volant|Drachen|Cometa|Šarkan|Aquilone
@Winter|Zima|Зима|Hiver|Winter|Invierno|Zima|Inverno
snowman|Sněhulák|Сніговик|Bonhomme de neige|Schneemann|Muñeco de nieve|Snehuliak|Pupazzo di neve
snowflake|Sněhová vločka|Сніжинка|Flocon de neige|Schneeflocke|Copo de nieve|Snehová vločka|Fiocco di neve
snow-cloud|Sněhový mrak|Снігова хмара|Nuage de neige|Schneewolke|Nube de nieve|Snehový oblak|Nuvola di neve
snowy-mountain|Zasněžená hora|Засніжена гора|Montagne enneigée|Verschneiter Berg|Montaña nevada|Zasnežená hora|Montagna innevata
skis|Lyže|Лижі|Skis|Skier|Esquís|Lyže|Sci
sledge|Sáňky|Санчата|Luge|Schlitten|Trineo|Sánky|Slittino
ice-skate|Brusle|Ковзан|Patin à glace|Schlittschuh|Patín de hielo|Korčule|Pattino da ghiaccio
hockey|Hokejka|Хокейна ключка|Crosse de hockey|Eishockey|Palo de hockey|Hokejka|Mazza da hockey
winter-hat|Zimní čepice|Зимова шапка|Bonnet d’hiver|Wintermütze|Gorro de invierno|Zimná čiapka|Berretto invernale
winter-scarf|Šála|Шарф|Écharpe|Winterschal|Bufanda de invierno|Šál|Sciarpa invernale
winter-gloves|Rukavice|Рукавички|Gants|Winterhandschuhe|Guantes de invierno|Rukavice|Guanti invernali
winter-coat|Zimní kabát|Зимове пальто|Manteau d’hiver|Wintermantel|Abrigo de invierno|Zimný kabát|Cappotto invernale
hot-drink|Horký nápoj|Гарячий напій|Boisson chaude|Heißgetränk|Bebida caliente|Horúci nápoj|Bevanda calda
evergreen|Jehličnatý strom|Вічнозелене дерево|Arbre à feuillage persistant|Immergrüner Baum|Conífera|Ihličnatý strom|Albero sempreverde
igloo|Iglú|Іглу|Igloo|Iglu|Iglú|Iglu|Igloo
icicles|Rampouchy|Бурульки|Glaçons suspendus|Eiszapfen|Carámbanos|Cencúle|Ghiaccioli
@Spring|Jaro|Весна|Printemps|Frühling|Primavera|Jar|Primavera
spring-tulip|Tulipán|Тюльпан|Tulipe|Tulpe|Tulipán|Tulipán|Tulipano
spring-daffodil|Narcis|Нарцис|Jonquille|Narzisse|Narciso|Narcis|Narciso
spring-snowdrop|Sněženka|Підсніжник|Perce-neige|Schneeglöckchen|Campanilla de invierno|Snežienka|Bucaneve
spring-blossom|Květ|Цвіт|Fleur printanière|Blüte|Flor de primavera|Kvet|Fiore di primavera
spring-seedling|Sazenice|Саджанець|Jeune pousse|Keimling|Brote|Sadenica|Germoglio
spring-nest|Hnízdo s vejci|Гніздо з яйцями|Nid avec des œufs|Nest|Nido con huevos|Hniezdo s vajíčkami|Nido con uova
spring-butterfly|Motýl|Метелик|Papillon|Schmetterling|Mariposa|Motýľ|Farfalla
spring-bee|Včela|Бджола|Abeille|Biene|Abeja|Včela|Ape
spring-ladybird|Beruška|Сонечко|Coccinelle|Marienkäfer|Mariquita|Lienka|Coccinella
spring-snail|Šnek|Равлик|Escargot|Schnecke|Caracol|Slimák|Chiocciola
spring-rainbow|Duha|Веселка|Arc-en-ciel|Regenbogen|Arcoíris|Dúha|Arcobaleno
spring-watering-can|Konev|Лійка|Arrosoir|Gießkanne|Regadera|Krhla|Annaffiatoio
spring-rain-boots|Holínky|Гумові чоботи|Bottes de pluie|Gummistiefel|Botas de lluvia|Gumáky|Stivali da pioggia
@Summer|Léto|Літо|Été|Sommer|Verano|Leto|Estate
summer-sun|Letní slunce|Літнє сонце|Soleil d’été|Sonne|Sol de verano|Letné slnko|Sole estivo
summer-parasol|Slunečník|Пляжна парасоля|Parasol|Sonnenschirm|Sombrilla de playa|Slnečník|Ombrellone da spiaggia
summer-bucket|Kbelík|Відро|Seau|Strandeimer|Cubo de playa|Vedro|Secchiello da spiaggia
summer-sandcastle|Hrad z písku|Замок із піску|Château de sable|Sandburg|Castillo de arena|Hrad z piesku|Castello di sabbia
summer-ring|Nafukovací kruh|Надувний круг|Bouée|Schwimmring|Flotador|Nafukovacie koleso|Salvagente gonfiabile
summer-mask|Potápěčská maska|Маска для пірнання|Masque de plongée|Taucherbrille|Máscara de buceo|Potápačská maska|Maschera subacquea
summer-swimsuit|Plavky|Купальник|Maillot de bain|Badeanzug|Bañador|Plavky|Costume da bagno
summer-sunglasses|Sluneční brýle|Сонцезахисні окуляри|Lunettes de soleil|Sonnenbrille|Gafas de sol|Slnečné okuliare|Occhiali da sole
summer-icecream|Zmrzlina|Морозиво|Glace|Eis|Helado|Zmrzlina|Gelato
summer-watermelon|Vodní meloun|Кавун|Pastèque|Wassermelone|Sandía|Červený melón|Anguria
summer-strawberry|Jahoda|Полуниця|Fraise|Erdbeere|Fresa|Jahoda|Fragola
summer-sunflower|Slunečnice|Соняшник|Tournesol|Sonnenblume|Girasol|Slnečnica|Girasole
summer-shell|Mušle|Мушля|Coquillage|Muschel|Concha de mar|Mušľa|Conchiglia marina
summer-hammock|Houpací síť|Гамак|Hamac|Hängematte|Hamaca|Hojdacia sieť|Amaca
@Autumn|Podzim|Осінь|Automne|Herbst|Otoño|Jeseň|Autunno
autumn-leaf|Spadaný list|Опалий листок|Feuille morte|Herbstblatt|Hoja caída|Opadaný list|Foglia caduta
autumn-maple|Javorový list|Кленовий листок|Feuille d’érable|Ahornblatt|Hoja de arce|Javorový list|Foglia d’acero
autumn-pumpkin|Dýně|Гарбуз|Citrouille|Kürbis|Calabaza|Tekvica|Zucca
autumn-acorn|Žalud|Жолудь|Gland|Eichel|Bellota|Žaluď|Ghianda
autumn-chestnut|Kaštan|Каштан|Marron|Kastanie|Castaña|Gaštan|Castagna
autumn-mushroom|Houba|Гриб|Champignon|Pilz|Seta|Huba|Fungo
autumn-apple|Jablko|Яблуко|Pomme|Apfel|Manzana|Jablko|Mela
autumn-pear|Hruška|Груша|Poire|Birne|Pera|Hruška|Pera
autumn-grapes|Hrozny|Виноград|Raisins|Weintrauben|Uvas|Hrozno|Uva
autumn-kite|Létající drak|Повітряний змій|Cerf-volant|Drachen|Cometa|Šarkan|Aquilone
autumn-umbrella|Deštník|Парасолька|Parapluie|Regenschirm|Paraguas|Dáždnik|Ombrello
autumn-rain|Dešťový mrak|Дощова хмара|Nuage de pluie|Herbstregen|Nube de lluvia|Dažďový oblak|Nuvola di pioggia
autumn-basket|Košík s úrodou|Кошик з урожаєм|Panier de récolte|Erntekorb|Cesta con la cosecha|Košík s úrodou|Cesto del raccolto
autumn-hedgehog|Ježek|Їжак|Hérisson|Igel|Erizo|Jež|Riccio
@Christmas|Vánoce|Різдво|Noël|Weihnachten|Navidad|Vianoce|Natale
christmas-tree|Vánoční stromek|Різдвяна ялинка|Sapin de Noël|Weihnachtsbaum|Árbol de Navidad|Vianočný stromček|Albero di Natale
christmas-gift|Zabalený dárek|Запакований подарунок|Cadeau emballé|Weihnachtsgeschenk|Regalo envuelto|Zabalený darček|Pacco regalo
christmas-ornament|Ozdoba na stromek|Ялинкова прикраса|Décoration de sapin|Christbaumkugel|Adorno para el árbol|Ozdoba na stromček|Decorazione per l’albero di Natale
christmas-wreath|Adventní věnec|Адвентовий вінок|Couronne de l’Avent|Adventskranz|Corona de Adviento|Adventný veniec|Ghirlanda dell’Avvento
christmas-candle|Svíčka|Свічка|Bougie|Kerze|Vela|Sviečka|Candela
christmas-bell|Zvonek|Дзвіночок|Clochette|Weihnachtsglocke|Campanilla|Zvonček|Campanella
christmas-star|Vánoční hvězda|Різдвяна зірка|Étoile de Noël|Weihnachtsstern|Estrella de Navidad|Vianočná hviezda|Stella di Natale
christmas-gingerbread|Perníková postavička|Пряникова фігурка|Bonhomme en pain d’épices|Lebkuchen|Muñeco de pan de jengibre|Perníková postavička|Omino di pan di zenzero
christmas-cookie|Vánoční cukroví|Різдвяне печиво|Biscuit de Noël|Weihnachtsplätzchen|Galleta de Navidad|Vianočné pečivo|Biscotto di Natale
christmas-stocking|Vánoční punčocha|Різдвяна шкарпетка|Chaussette de Noël|Weihnachtsstrumpf|Calcetín de Navidad|Vianočná pančucha|Calza di Natale
christmas-candy-cane|Cukrová hůlka|Цукрова тростинка|Sucre d’orge|Zuckerstange|Bastón de caramelo|Cukrová palička|Bastoncino di zucchero
christmas-sleigh|Saně|Сани|Traîneau|Weihnachtsschlitten|Trineo de Navidad|Sane|Slitta di Natale
christmas-deer|Jelen|Олень|Cerf|Rentier|Ciervo|Jeleň|Cervo
christmas-fish|Ryba|Риба|Poisson|Weihnachtskarpfen|Pez|Ryba|Pesce
christmas-church|Kostel|Церква|Église|Kirche|Iglesia|Kostol|Chiesa
christmas-music|Notový zápis|Ноти|Partition|Weihnachtsmusik|Partitura|Notový zápis|Spartito
@Easter|Velikonoce|Великдень|Pâques|Ostern|Pascua|Veľká noc|Pasqua
easter-painted-egg|Kraslice|Писанка|Œuf peint|Bemaltes Osterei|Huevo de Pascua pintado|Kraslica|Uovo di Pasqua dipinto
easter-eggs|Zdobená vajíčka|Прикрашені яйця|Œufs décorés|Ostereier|Huevos decorados|Zdobené vajíčka|Uova decorate
easter-basket|Velikonoční košík|Великодній кошик|Panier de Pâques|Osterkorb|Cesta de Pascua|Veľkonočný košík|Cestino di Pasqua
easter-rabbit|Králík|Кролик|Lapin|Osterhase|Conejo de Pascua|Králik|Coniglio di Pasqua
easter-chick|Kuře|Курча|Poussin|Küken|Pollito|Kuriatko|Pulcino
easter-hatching|Líhnoucí se kuře|Курча, що вилуплюється|Poussin qui éclot|Schlüpfendes Küken|Pollito saliendo del cascarón|Liahnuce sa kuriatko|Pulcino che esce dall’uovo
easter-lamb|Jehně|Ягня|Agneau|Osterlamm|Cordero|Jahňa|Agnello
easter-hen|Slepice|Курка|Poule|Henne|Gallina|Sliepka|Gallina
easter-willow|Kočičky|Вербові котики|Chatons de saule|Weidenzweig|Rama de sauce con amentos|Bahniatka|Ramo di salice con amenti
easter-ribbons|Stužky|Стрічки|Rubans|Bunte Bänder|Cintas de colores|Stužky|Nastri colorati
easter-whip|Pomlázka|Плетена вербова гілка|Branche de saule tressée|Osterrute|Vara de sauce trenzada|Korbáč|Ramoscello di salice intrecciato
easter-bread|Mazanec|Солодкий великодній хліб|Brioche de Pâques|Osterbrot|Pan dulce de Pascua|Mazanec|Pane dolce di Pasqua
easter-daffodil|Narcis|Нарцис|Jonquille|Osterglocke|Narciso|Narcis|Narciso
@New Year|Nový rok|Новий рік|Nouvel An|Neujahr|Año Nuevo|Nový rok|Capodanno
newyear-calendar|Kalendář|Календар|Calendrier|Kalender|Calendario|Kalendár|Calendario
newyear-sunrise|Východ slunce|Схід сонця|Lever du soleil|Sonnenaufgang|Amanecer|Východ slnka|Alba
newyear-notebook|Sešit|Зошит|Cahier|Notizbuch|Cuaderno|Zošit|Quaderno
newyear-pencil|Tužka|Олівець|Crayon|Bleistift|Lápiz|Ceruzka|Matita
newyear-compass|Kompas|Компас|Boussole|Kompass|Brújula|Kompas|Bussola
newyear-seedling|Sazenice|Саджанець|Jeune pousse|Keimling|Brote|Sadenica|Germoglio
newyear-door|Dveře|Двері|Porte|Tür|Puerta|Dvere|Porta
newyear-horseshoe|Podkova|Підкова|Fer à cheval|Hufeisen|Herradura|Podkova|Ferro di cavallo
newyear-clover|Čtyřlístek|Чотирилиста конюшина|Trèfle à quatre feuilles|Glücksklee|Trébol de cuatro hojas|Štvorlístok|Quadrifoglio
newyear-dove|Holubice|Голубка|Colombe|Friedenstaube|Paloma|Holubica|Colomba
@New Year's Eve|Silvestr|Переддень Нового року|Réveillon du Nouvel An|Silvester|Nochevieja|Silvester|Vigilia di Capodanno
eve-fireworks|Ohňostroj|Феєрверк|Feu d’artifice|Feuerwerk|Fuegos artificiales|Ohňostroj|Fuochi d’artificio
eve-sparkler|Prskavka|Бенгальський вогник|Cierge magique|Wunderkerze|Bengala|Prskavka|Stellina scintillante
eve-party-popper|Konfetové dělo|Хлопавка|Canon à confettis|Konfettikanone|Cañón de confeti|Konfetové delo|Cannone spara coriandoli
eve-confetti|Konfety|Конфеті|Confettis|Konfetti|Confeti|Konfety|Coriandoli
eve-balloon|Balónek|Повітряна кулька|Ballon de baudruche|Luftballon|Globo|Balónik|Palloncino
eve-party-hat|Papírová čepička|Святковий ковпак|Chapeau de fête|Partyhut|Gorro de fiesta|Papierová čiapka|Cappellino da festa
eve-midnight|Hodiny ukazující půlnoc|Годинник на північ|Horloge à minuit|Mitternacht|Reloj que marca la medianoche|Hodiny ukazujúce polnoc|Orologio che segna mezzanotte
eve-drink|Slavnostní nápoj|Святковий напій|Boisson de fête|Getränk|Bebida de fiesta|Slávnostný nápoj|Bevanda per la festa
eve-microphone|Mikrofon|Мікрофон|Microphone|Mikrofon|Micrófono|Mikrofón|Microfono
eve-disco|Diskokoule|Дискокуля|Boule à facettes|Discokugel|Bola de discoteca|Diskoguľa|Palla da discoteca
@Pond & camping|Rybník a táboření|Ставок і кемпінг|Étang et camping|Teich und Camping|Estanque y campamento|Rybník a táborenie|Stagno e campeggio
frog|Žába|Жаба|Grenouille|Frosch|Rana|Žaba|Rana
fisher|Rybář|Рибалка|Pêcheur|Angler|Pescador|Rybár|Pescatore
pond-tent|Kempingový stan|Туристичний намет|Tente de camping|Campingzelt|Tienda de camping|Kempingový stan|Tenda da campeggio
fishing-rod|Rybářský prut|Вудка|Canne à pêche|Angelrute|Caña de pescar|Rybársky prút|Canna da pesca
landing-net|Podběrák|Підсак|Épuisette|Kescher|Red para sacar peces|Podberák|Retino da pesca
photo-desk|Školní lavice|Шкільна парта|Table d’élève|Schulbank|Pupitre|Školská lavica|Banco di scuola
photo-board|Tabule na stojanu|Дошка на підставці|Tableau sur pieds|Freistehende Tafel|Pizarra con soporte|Tabuľa na stojane|Lavagna con supporto
photo-notebook|Otevřený sešit|Відкритий зошит|Cahier ouvert|Offenes Heft|Cuaderno abierto|Otvorený zošit|Quaderno aperto
photo-backpack|Školní batoh|Шкільний рюкзак|Sac à dos d’école|Schulrucksack|Mochila escolar|Školský batoh|Zaino di scuola
photo-sofa|Dvoumístná pohovka|Двомісний диван|Canapé deux places|Zweisitziges Sofa|Sofá de dos plazas|Dvojmiestna pohovka|Divano a due posti
photo-lamp|Stojací lampa|Торшер|Lampadaire|Stehlampe|Lámpara de pie|Stojacia lampa|Lampada da terra
photo-table|Jídelní stůl|Обідній стіл|Table à manger|Esstisch|Mesa de comedor|Jedálenský stôl|Tavolo da pranzo
photo-mug|Keramický hrnek|Керамічне горнятко|Tasse en céramique|Keramikbecher|Taza de cerámica|Keramický hrnček|Tazza di ceramica
photo-bus|Městský autobus|Міський автобус|Bus urbain|Stadtbus|Autobús urbano|Mestský autobus|Autobus urbano
photo-bike|Městské kolo|Міський велосипед|Vélo de ville|Stadtrad|Bicicleta urbana|Mestský bicykel|Bicicletta da città
photo-bench|Městská lavička|Міська лавка|Banc public|Parkbank|Banco de calle|Mestská lavička|Panchina
photo-crossing|Značka přechodu|Знак пішохідного переходу|Panneau de passage piéton|Verkehrsschild Fußgängerüberweg|Señal de paso de peatones|Značka priechodu pre chodcov|Cartello di attraversamento pedonale
photo-fox|Liška (celá)|Лисиця (на повний зріст)|Renard (en entier)|Fuchs (Ganzkörper)|Zorro de cuerpo entero|Líška (celá)|Volpe (figura intera)
photo-dog|Pes (celý)|Собака (на повний зріст)|Chien (en entier)|Hund (Ganzkörper)|Perro de cuerpo entero|Pes (celý)|Cane (figura intera)
photo-rabbit|Králík (celý)|Кролик (на повний зріст)|Lapin (en entier)|Kaninchen (Ganzkörper)|Conejo de cuerpo entero|Králik (celý)|Coniglio (figura intera)
photo-duck|Kachna divoká|Крижень|Canard colvert|Stockente|Pato silvestre|Kačica divá|Germano reale
photo-school-chair|Školní židle|Шкільний стілець|Chaise d’école|Schulstuhl|Silla escolar|Školská stolička|Sedia di scuola
photo-pencil-case|Penál|Пенал|Trousse|Federmäppchen|Estuche escolar|Peračník|Astuccio
photo-pencil|Tužka|Олівець|Crayon à papier|Bleistift|Lápiz|Ceruzka|Matita
photo-ruler|Pravítko|Лінійка|Règle|Lineal|Regla|Pravítko|Righello
photo-eraser|Guma|Гумка|Gomme|Radiergummi|Goma de borrar|Guma|Gomma
photo-scissors|Školní nůžky|Шкільні ножиці|Ciseaux d’écolier|Schulschere|Tijeras escolares|Školské nožnice|Forbici da scuola
photo-glue-stick|Lepicí tyčinka|Клей-олівець|Bâton de colle|Klebestift|Pegamento en barra|Lepiaca tyčinka|Colla in stick
photo-textbooks|Hromádka učebnic|Стос підручників|Pile de manuels scolaires|Stapel Schulbücher|Pila de libros de texto|Kôpka učebníc|Pila di libri di scuola
photo-ring-binder|Kroužkový pořadač|Папка на кільцях|Classeur à anneaux|Ringordner|Carpeta de anillas|Krúžkový zakladač|Raccoglitore ad anelli
photo-calculator|Kalkulačka|Калькулятор|Calculatrice|Taschenrechner|Calculadora|Kalkulačka|Calcolatrice
photo-globe|Glóbus|Глобус|Globe terrestre|Globus|Globo terráqueo|Glóbus|Mappamondo
photo-school-clock|Hodiny do třídy|Настінний годинник для класу|Horloge de classe|Wanduhr fürs Klassenzimmer|Reloj del aula|Triedne hodiny|Orologio da aula
photo-paintbrush|Štětec|Пензель|Pinceau|Malpinsel|Pincel|Štetec|Pennello
photo-paint-palette|Malířská paleta|Палітра з фарбами|Palette de peinture|Farbpalette|Paleta de pintura|Maliarska paleta|Tavolozza
photo-felt-tip-pen|Fix|Фломастер|Feutre|Filzstift|Rotulador|Fixka|Pennarello
photo-water-bottle|Láhev na vodu|Пляшка для води|Gourde|Trinkflasche|Botella de agua|Fľaša na vodu|Borraccia
photo-single-bed|Jednolůžková postel|Односпальне ліжко|Lit simple|Einzelbett|Cama individual|Jednolôžková posteľ|Letto singolo
photo-dining-chair|Jídelní židle|Обідній стілець|Chaise de salle à manger|Esszimmerstuhl|Silla de comedor|Jedálenská stolička|Sedia da pranzo
photo-bookshelf|Knihovna|Книжкова полиця|Bibliothèque|Bücherregal|Estantería para libros|Knižnica|Libreria
photo-bedside-cabinet|Noční stolek|Приліжкова тумбочка|Table de chevet|Nachttisch|Mesita de noche|Nočný stolík|Comodino
photo-bedside-lamp|Noční lampička|Приліжкова лампа|Lampe de chevet|Nachttischlampe|Lámpara de noche|Nočná lampa|Lampada da comodino
photo-houseplant|Pokojová rostlina|Кімнатна рослина|Plante d’intérieur|Zimmerpflanze|Planta de interior|Izbová rastlina|Pianta da appartamento
photo-laundry-basket|Koš na prádlo|Кошик для білизни|Panier à linge|Wäschekorb|Cesto para la ropa|Kôš na bielizeň|Cesto della biancheria
photo-vacuum|Vysavač|Пилосос|Aspirateur|Staubsauger|Aspiradora|Vysávač|Aspirapolvere
photo-fridge|Lednice|Холодильник|Réfrigérateur|Kühlschrank|Nevera|Chladnička|Frigorifero
photo-kettle|Rychlovarná konvice|Електрочайник|Bouilloire électrique|Wasserkocher|Hervidor eléctrico|Rýchlovarná kanvica|Bollitore elettrico
photo-toaster|Topinkovač|Тостер|Grille-pain|Toaster|Tostadora|Hriankovač|Tostapane
photo-dinner-plate|Jídelní talíř|Обідня тарілка|Assiette plate|Essteller|Plato de comida|Jedálenský tanier|Piatto piano
photo-cooking-pot|Hrnec s poklicí|Каструля з кришкою|Casserole avec couvercle|Kochtopf mit Deckel|Olla con tapa|Hrniec s pokrievkou|Pentola con coperchio
photo-wall-mirror|Nástěnné zrcadlo|Настінне дзеркало|Miroir mural|Wandspiegel|Espejo de pared|Nástenné zrkadlo|Specchio da parete
photo-footstool|Podnožka|Підставка для ніг|Repose-pieds|Fußhocker|Reposapiés|Podnožka|Poggiapiedi
photo-woven-rug|Tkaný koberec|Тканий килим|Tapis tissé|Gewebter Teppich|Alfombra tejida|Tkaný koberec|Tappeto tessuto
photo-compact-car|Malé auto|Малий автомобіль|Petite voiture|Kleinwagen|Coche pequeño|Malé auto|Utilitaria
photo-delivery-van|Dodávka|Фургон для доставки|Camionnette de livraison|Lieferwagen|Furgoneta de reparto|Dodávka|Furgone per le consegne
photo-lorry|Nákladní auto|Вантажівка|Camion|Lastwagen|Camión|Nákladné auto|Camion
photo-tram|Tramvaj|Трамвай|Tramway|Straßenbahn|Tranvía|Električka|Tram
photo-kick-scooter|Koloběžka|Самокат|Trottinette|Tretroller|Patinete|Kolobežka|Monopattino
photo-street-bin|Odpadkový koš na ulici|Вуличний смітник|Poubelle de rue|Straßenabfalleimer|Papelera de calle|Pouličný odpadkový kôš|Cestino stradale
photo-bus-shelter|Přístřešek na zastávce|Павільйон автобусної зупинки|Abribus|Bushaltestellenhäuschen|Marquesina de autobús|Prístrešok na zastávke|Pensilina dell’autobus
photo-streetlamp|Pouliční lampa|Вуличний ліхтар|Réverbère|Straßenlaterne|Farola|Pouličná lampa|Lampione
photo-traffic-light|Semafor|Світлофор|Feu de circulation|Ampel|Semáforo|Semafor|Semaforo
photo-street-clock|Pouliční hodiny|Вуличний годинник|Horloge de rue|Straßenuhr|Reloj de calle|Pouličné hodiny|Orologio stradale
photo-post-box|Poštovní schránka|Поштова скринька|Boîte aux lettres publique|Briefkasten|Buzón de correos|Poštová schránka|Cassetta postale
photo-bike-rack|Stojan na kola|Велопарковка|Support à vélos|Fahrradständer|Aparcabicicletas|Stojan na bicykle|Rastrelliera per biciclette
photo-flower-planter|Květinový truhlík|Вулична клумба в контейнері|Bac à fleurs|Pflanzkübel mit Blumen|Jardinera con flores|Kvetinový hrantík|Fioriera
photo-road-cone|Dopravní kužel|Дорожній конус|Cône de signalisation|Verkehrskegel|Cono de tráfico|Dopravný kužeľ|Cono stradale
photo-news-kiosk|Novinový stánek|Газетний кіоск|Kiosque à journaux|Zeitungskiosk|Quiosco de prensa|Novinový stánok|Edicola
photo-zebra-crossing|Přechod pro chodce|Пішохідний перехід|Passage piéton|Zebrastreifen|Paso de peatones|Priechod pre chodcov|Attraversamento pedonale
photo-domestic-cat|Kočka|Кішка|Chat|Katze|Gato|Mačka|Gatto
photo-white-horse|Kůň|Кінь|Cheval|Pferd|Caballo blanco|Kôň|Cavallo
photo-brown-cow|Kráva|Корова|Vache|Kuh|Vaca marrón|Krava|Mucca
photo-white-sheep|Ovce|Вівця|Mouton|Schaf|Oveja blanca|Ovca|Pecora
photo-goat|Koza|Коза|Chèvre|Ziege|Cabra|Koza|Capra
photo-pig|Prase|Свиня|Cochon|Schwein|Cerdo|Prasa|Maiale
photo-hen|Slepice|Курка|Poule|Henne|Gallina|Sliepka|Gallina
photo-goose|Husa|Гуска|Oie|Gans|Ganso|Hus|Oca
photo-red-squirrel|Veverka|Білка|Écureuil|Eichhörnchen|Ardilla|Veverica|Scoiattolo rosso
photo-hedgehog|Ježek|Їжак|Hérisson|Igel|Erizo|Jež|Riccio
photo-roe-deer|Srnec|Козуля|Chevreuil|Reh|Corzo|Srnec|Capriolo
photo-badger|Jezevec|Борсук|Blaireau|Dachs|Tejón|Jazvec|Tasso
photo-blackbird|Kos|Чорний дрізд|Merle noir|Amsel|Mirlo|Drozd čierny|Merlo
photo-barn-owl|Sova pálená|Сипуха|Chouette effraie|Schleiereule|Lechuza común|Plamienka driemavá|Barbagianni
photo-otter|Vydra|Видра|Loutre|Fischotter|Nutria|Vydra|Lontra
photo-wild-boar|Divoké prase|Дикий кабан|Sanglier|Wildschwein|Jabalí|Diviak|Cinghiale
photo-child-girl-walking|Jdoucí dívka|Дівчинка йде|Fille qui marche|Gehendes Mädchen|Niña caminando|Kráčajúce dievča|Bambina che cammina
photo-child-boy-walking|Jdoucí chlapec|Хлопчик іде|Garçon qui marche|Gehender Junge|Niño caminando|Kráčajúci chlapec|Bambino che cammina
photo-child-girl-book|Dívka s knihou|Дівчинка з книжкою|Fille avec un livre|Mädchen mit einem Buch|Niña con un libro|Dievča s knihou|Bambina con un libro
photo-child-boy-backpack|Chlapec s batohem|Хлопчик із рюкзаком|Garçon avec un sac à dos|Junge mit Rucksack|Niño con mochila|Chlapec s batohom|Bambino con lo zaino
photo-child-seated-reading|Sedící dítě s knihou|Дитина сидить і читає|Enfant assis qui lit|Sitzendes Kind beim Lesen|Niño sentado leyendo|Sediace dieťa s knihou|Bambino seduto che legge
photo-child-waving|Mávající dítě|Дитина махає рукою|Enfant qui fait signe de la main|Winkendes Kind|Niño saludando con la mano|Dieťa, ktoré máva|Bambino che saluta con la mano
photo-child-running|Běžící dítě|Дитина біжить|Enfant qui court|Laufendes Kind|Niño corriendo|Bežiace dieťa|Bambino che corre
photo-child-wheelchair|Dítě na vozíku|Дитина в кріслі колісному|Enfant en fauteuil roulant|Kind im Rollstuhl|Niño en silla de ruedas|Dieťa na vozíku|Bambino in sedia a rotelle
photo-child-crouching|Dítě v podřepu|Дитина присіла навпочіпки|Enfant accroupi|Hockendes Kind|Niño en cuclillas|Dieťa v podrepe|Bambino accovacciato
photo-child-girl-glasses|Dívka s brýlemi|Дівчинка в окулярах|Fille à lunettes|Mädchen mit Brille|Niña con gafas|Dievča s okuliarmi|Bambina con gli occhiali
photo-child-boy-ball|Chlapec s míčem|Хлопчик із м’ячем|Garçon avec un ballon|Junge mit Ball|Niño con un balón|Chlapec s loptou|Bambino con un pallone
photo-child-seated-floor|Dítě sedící na zemi|Дитина сидить на підлозі|Enfant assis par terre|Kind, das auf dem Boden sitzt|Niño sentado en el suelo|Dieťa sediace na zemi|Bambino seduto per terra
photo-teen-girl-standing|Dospívající dívka|Дівчина-підліток|Adolescente|Teenagerin|Chica adolescente de pie|Dospievajúce dievča|Ragazza adolescente
photo-teen-boy-glasses|Dospívající chlapec s brýlemi|Хлопець-підліток в окулярах|Adolescent à lunettes|Teenager mit Brille|Chico adolescente con gafas|Dospievajúci chlapec s okuliarmi|Ragazzo con gli occhiali
photo-teen-girl-reading|Dospívající dívka při čtení|Дівчина-підліток читає|Adolescente qui lit|Lesende Teenagerin|Chica adolescente leyendo|Dospievajúce dievča pri čítaní|Ragazza che legge
photo-teen-boy-backpack|Dospívající chlapec s batohem|Хлопець-підліток із рюкзаком|Adolescent avec un sac à dos|Teenager mit Rucksack|Chico adolescente con mochila|Dospievajúci chlapec s batohom|Ragazzo con lo zaino
photo-teacher-woman|Učitelka|Учителька|Enseignante|Lehrerin|Profesora|Učiteľka|Maestra
photo-teacher-man|Učitel|Учитель|Enseignant|Lehrer|Profesor|Učiteľ|Maestro
photo-older-woman-bag|Starší žena s taškou|Літня жінка із сумкою|Femme âgée avec un sac|Ältere Frau mit Tasche|Mujer mayor con un bolso|Staršia žena s taškou|Donna anziana con una borsa
photo-older-man-cane|Starší muž s holí|Літній чоловік із палицею|Homme âgé avec une canne|Älterer Mann mit Gehstock|Hombre mayor con un bastón|Starší muž s palicou|Uomo anziano con un bastone
photo-wooden-sled|Dřevěné sáňky|Дерев’яні санчата|Luge en bois|Holzschlitten|Trineo de madera|Drevené sánky|Slittino di legno
photo-downhill-skis|Sjezdové lyže s hůlkami|Гірські лижі з палицями|Skis alpins et bâtons|Abfahrtsski mit Skistöcken|Esquís alpinos y bastones|Zjazdové lyže s palicami|Sci da discesa con bastoncini
photo-winter-boots|Zimní boty|Зимові чоботи|Bottes d’hiver|Winterstiefel|Botas de invierno|Zimné topánky|Stivali invernali
photo-snow-shovel|Lopata na sníh|Лопата для снігу|Pelle à neige|Schneeschaufel|Pala quitanieves|Lopata na sneh|Pala da neve
photo-snowman|Sněhulák|Сніговик|Bonhomme de neige|Schneemann|Muñeco de nieve|Snehuliak|Pupazzo di neve
photo-ice-skates|Brusle na led|Ковзани|Patins à glace|Schlittschuhe|Patines de hielo|Korčule na ľad|Pattini da ghiaccio
photo-wool-hat|Vlněná čepice|Вовняна шапка|Bonnet en laine|Wollmütze|Gorro de lana|Vlnená čiapka|Berretto di lana
photo-knitted-mittens|Pletené palčáky|В’язані рукавиці|Moufles tricotées|Gestrickte Fäustlinge|Manoplas de punto|Pletené palčiaky|Moffole lavorate a maglia
photo-christmas-tree|Vánoční stromek|Різдвяна ялинка|Sapin de Noël|Weihnachtsbaum|Árbol de Navidad|Vianočný stromček|Albero di Natale
photo-pine-wreath|Vánoční věnec na dveře|Різдвяний вінок на двері|Couronne de Noël pour la porte|Weihnachtlicher Türkranz|Corona de Navidad para la puerta|Vianočný veniec na dvere|Ghirlanda di Natale per la porta
photo-wrapped-red-gift|Dárek v červeném obalu|Подарунок у червоній обгортці|Cadeau emballé en rouge|Rot verpacktes Geschenk|Regalo envuelto en rojo|Darček v červenom obale|Regalo incartato di rosso
photo-glass-bauble|Skleněná vánoční koule|Скляна ялинкова кулька|Boule de Noël en verre|Weihnachtskugel aus Glas|Bola de Navidad de cristal|Sklenená vianočná guľa|Pallina di Natale in vetro
photo-christmas-cookies|Talíř vánočního cukroví|Тарілка різдвяного печива|Assiette de biscuits de Noël|Teller mit Weihnachtsplätzchen|Plato de galletas navideñas|Tanier vianočného pečiva|Piatto di biscotti di Natale
photo-brass-candle-lantern|Mosazná lucerna se svíčkou|Латунний ліхтар зі свічкою|Lanterne en laiton avec bougie|Messinglaterne mit Kerze|Farol de latón con una vela|Mosadzný lampáš so sviečkou|Lanterna di ottone con candela
photo-christmas-stocking|Vánoční punčocha|Різдвяна панчоха|Chaussette de Noël|Weihnachtsstrumpf|Calcetín de Navidad|Vianočná pančucha|Calza di Natale
photo-gingerbread-house|Perníková chaloupka|Пряниковий будиночок|Maison en pain d’épices|Lebkuchenhaus|Casita de jengibre|Perníková chalúpka|Casetta di pan di zenzero
photo-easter-egg-basket|Košík s kraslicemi|Кошик із писанками|Panier d’œufs de Pâques|Korb mit Ostereiern|Cesta de huevos de Pascua|Košík s kraslicami|Cestino di uova di Pasqua
photo-painted-easter-egg|Ručně malovaná kraslice|Розписане вручну великоднє яйце|Œuf de Pâques peint à la main|Handbemaltes Osterei|Huevo de Pascua pintado a mano|Ručne maľovaná kraslica|Uovo di Pasqua dipinto a mano
photo-knitted-easter-chick|Pletené velikonoční kuřátko|В’язане великоднє курчатко|Poussin de Pâques tricoté|Gestricktes Osterküken|Pollito de Pascua de punto|Pletené veľkonočné kuriatko|Pulcino di Pasqua lavorato a maglia
photo-easter-willow-braid|Velikonoční pomlázka|Великодня плетінка з вербових гілочок|Tresse de rameaux de saule de Pâques|Geflochtene Osterrute aus Weidenzweigen|Trenza de Pascua de ramas de sauce|Veľkonočný korbáč|Treccia pasquale di rami di salice
photo-bunch-of-daffodils|Kytice narcisů|Букет нарцисів|Bouquet de jonquilles|Strauß Narzissen|Ramo de narcisos|Kytica narcisov|Mazzo di narcisi
photo-pussy-willow-vase|Váza s kočičkami|Ваза з вербовими котиками|Vase de branches de saule à chatons|Vase mit Weidenkätzchen|Jarrón con ramas de sauce|Váza s bahniatkami|Vaso di rami di salice con amenti
photo-easter-sweet-bread|Velikonoční mazanec|Чеська великодня здоба|Brioche tchèque de Pâques|Böhmisches Osterbrot|Pan dulce checo de Pascua|Veľkonočný mazanec|Pane dolce ceco di Pasqua
photo-woven-spring-wreath|Pletený jarní věnec|Плетений весняний вінок|Couronne printanière tressée|Geflochtener Frühlingskranz|Corona trenzada de primavera|Pletený jarný veniec|Ghirlanda primaverile intrecciata
photo-midnight-clock|Hodiny ukazující půlnoc|Годинник, що показує північ|Horloge indiquant minuit|Uhr, die Mitternacht zeigt|Reloj que marca la medianoche|Hodiny ukazujúce polnoc|Orologio che segna mezzanotte
photo-balloon-cluster|Svazek balónků|Зв’язка повітряних кульок|Bouquet de ballons|Bündel Luftballons|Ramo de globos|Zväzok balónikov|Mazzo di palloncini
photo-party-hat|Papírová párty čepice|Святковий ковпачок|Chapeau de fête|Partyhut|Gorro de fiesta de papel|Papierová párty čiapka|Cappellino di carta da festa
photo-party-blower|Papírová frkačka|Святкова дудочка|Sans-gêne de fête|Luftrüssel|Matasuegras|Papierová frkačka|Trombettina di carta
photo-juice-glasses-tray|Podnos se sklenicemi jablečného džusu|Таця зі склянками яблучного соку|Plateau de verres de jus de pomme|Tablett mit Gläsern Apfelsaft|Bandeja con vasos de zumo de manzana|Podnos s pohármi jablkového džúsu|Vassoio con bicchieri di succo di mela
photo-gold-star-centerpiece|Zlatá hvězda na stůl|Золота зірка для оздоблення столу|Étoile dorée décorative pour la table|Goldener Stern als Tischdeko|Estrella dorada para decorar la mesa|Zlatá hviezda na stôl|Centrotavola a stella dorata
photo-paper-streamers|Papírové serpentiny|Паперовий серпантин|Serpentins en papier|Papierluftschlangen|Serpentinas de papel|Papierové serpentíny|Stelle filanti di carta
photo-confetti-popper|Konfetový vystřelovač|Хлопавка з конфеті|Canon à confettis|Konfettikanone|Cañón de confeti|Vystreľovač konfiet|Cannone spara coriandoli
photo-oak-tree|Dub|Дуб|Chêne|Eiche|Roble|Dub|Quercia
photo-apple-tree|Jabloň s jablky|Яблуня з яблуками|Pommier avec des pommes|Apfelbaum mit Äpfeln|Manzano con manzanas|Jabloň s jablkami|Melo con le mele
photo-birch-tree|Bříza|Береза|Bouleau|Birke|Abedul|Breza|Betulla
photo-clipped-shrub|Zastřižený keř|Підстрижений кущ|Arbuste taillé|Geschnittener Strauch|Arbusto recortado|Zastrihnutý ker|Arbusto potato
photo-rose-bush|Růžový keř|Кущ троянд|Rosier|Rosenstrauch|Rosal|Ružový ker|Roseto
photo-garden-sunflowers|Slunečnice|Соняшники|Tournesols|Sonnenblumen|Girasoles|Slnečnice|Girasoli
photo-lavender-clump|Trs levandule|Кущик лаванди|Touffe de lavande|Lavendelbusch|Mata de lavanda|Trs levandule|Ciuffo di lavanda
photo-tulip-clump|Trs tulipánů|Група тюльпанів|Touffe de tulipes|Tulpenbüschel|Grupo de tulipanes|Trs tulipánov|Gruppo di tulipani
photo-daisy-clump|Trs kopretin|Куртинка ромашок|Touffe de marguerites|Margeritenbüschel|Grupo de margaritas|Trs margarét|Gruppo di margherite
photo-watering-can|Zahradní konev|Садова лійка|Arrosoir|Gießkanne|Regadera|Záhradná krhla|Annaffiatoio
photo-garden-trowel|Zahradní lopatka|Садова лопатка|Transplantoir|Pflanzkelle|Palita de jardinería|Záhradná lopatka|Paletta da giardino
photo-garden-wheelbarrow|Zahradní kolečko|Садова тачка|Brouette de jardin|Gartenschubkarre|Carretilla|Fúrik|Carriola
photo-raised-vegetable-bed|Vyvýšený záhon se zeleninou|Висока грядка з овочами|Potager surélevé|Hochbeet mit Gemüse|Huerto elevado con verduras|Vyvýšený záhon so zeleninou|Orto rialzato con verdure
photo-glass-greenhouse|Skleněný skleník|Скляна теплиця|Serre en verre|Glasgewächshaus|Invernadero de cristal|Sklenený skleník|Serra di vetro
photo-wooden-tool-shed|Dřevěný zahradní domek|Дерев’яний садовий будиночок|Abri de jardin en bois|Gartenhaus aus Holz|Caseta de madera para herramientas|Drevený záhradný domček|Casetta di legno da giardino
photo-picket-fence|Krátký laťkový plůtek|Низький штахетник|Petite clôture à lattes|Niedriger Lattenzaun|Valla baja de madera|Krátky latkový plôtik|Staccionata bassa
photo-garden-birdhouse|Ptačí budka na sloupku|Шпаківня на стовпчику|Nichoir sur un poteau|Nistkasten auf einem Pfosten|Casita para pájaros en un poste|Vtáčia búdka na stĺpiku|Casetta per uccelli su un palo
photo-honeybee|Včela medonosná|Медоносна бджола|Abeille domestique|Honigbiene|Abeja de la miel|Včela medonosná|Ape mellifera
photo-garden-butterfly|Motýl|Метелик|Papillon|Schmetterling|Mariposa|Motýľ|Farfalla
photo-garden-snail|Šnek|Равлик|Escargot|Schnecke|Caracol|Slimák|Chiocciola
photo-food-czech-roll|rohlík|чеський рогалик|petit pain tchèque|Hörnchen (tschechisches Brötchen)|Panecillo checo (rohlík)|rožok|Panino ceco (rohlík)
photo-food-vegetable-soup|zeleninová polévka|овочевий суп|soupe de légumes|Gemüsesuppe|Sopa de verduras|zeleninová polievka|Zuppa di verdure
photo-food-breakfast-plate|snídaně|сніданок|petit-déjeuner|Frühstück|Desayuno|raňajky|Colazione
photo-food-lunch-plate|oběd|обід|déjeuner|Mittagessen|Almuerzo|obed|Pranzo
photo-food-dinner-plate|večeře|вечеря|dîner|Abendessen|Cena|večera|Cena
photo-food-snack-plate|svačina|перекус|goûter|Zwischenmahlzeit|Merienda|desiata|Merenda
photo-food-bread-slice|krajíc chleba|скибка хліба|tranche de pain|Scheibe Brot|Rebanada de pan|kraječek chleba|Fetta di pane
photo-food-butter-dish|máslo|вершкове масло|beurre|Butter|Mantequilla|maslo|Burro
photo-food-cheese-wedge|sýr|сир|fromage|Käse|Queso|syr|Formaggio
photo-food-bowl-yogurt|bílý jogurt|йогурт без добавок|yaourt nature|Naturjoghurt|Yogur natural|biely jogurt|Yogurt bianco
photo-food-red-apple|jablko|яблуко|pomme|Apfel|Manzana roja|jablko|Mela
photo-food-yellow-banana|banán|банан|banane|Banane|Plátano|banán|Banana
photo-food-whole-orange|pomeranč|апельсин|orange|Orange|Naranja|pomaranč|Arancia
photo-food-green-pear|hruška|груша|poire|Birne|Pera verde|hruška|Pera
photo-food-strawberries|jahody|полуниця|fraises|Erdbeeren|Fresas|jahody|Fragole
photo-food-whole-carrot|mrkev|морква|carotte|Karotte|Zanahoria|mrkva|Carota
photo-food-lentils|Čočka|Сочевиця|Lentilles|Linsen|Lentejas|Šošovica|Lenticchie
photo-food-green-peas|Hrášek|Зелений горошок|Petits pois|Grüne Erbsen|Guisantes|Hrášok|Piselli
photo-food-cabbage|Bílé zelí|Білокачанна капуста|Chou blanc|Weißkohl|Repollo blanco|Biela kapusta|Cavolo cappuccio bianco
photo-food-quark|Tvaroh|Кисломолочний сир|Fromage blanc|Quark|Queso quark|Tvaroh|Quark
photo-food-bryndza|Bryndza|Бринза|Bryndza (fromage de brebis)|Bryndza (Schafskäse)|Bryndza (queso de oveja)|Bryndza|Bryndza (formaggio di pecora)
photo-food-cottage-cheese|Cottage sýr|Зернистий сир|Cottage cheese|Körniger Frischkäse|Queso cottage|Cottage syr|Fiocchi di latte
photo-food-poppy-seeds|Mák|Мак|Graines de pavot|Mohn|Semillas de amapola|Mak|Semi di papavero
photo-food-sauerkraut|Kysané zelí|Квашена капуста|Choucroute|Sauerkraut|Chucrut|Kyslá kapusta|Crauti
photo-food-dried-mushrooms|Sušené houby|Сушені гриби|Champignons séchés|Getrocknete Pilze|Setas secas|Sušené huby|Funghi secchi
photo-food-mashed-potatoes|Bramborová kaše|Картопляне пюре|Purée de pommes de terre|Kartoffelpüree|Puré de patatas|Zemiaková kaša|Purè di patate
photo-food-fries|Hranolky|Картопля фрі|Frites|Pommes frites|Patatas fritas|Hranolky|Patatine fritte
photo-food-ketchup|Kečup|Кетчуп|Ketchup|Ketchup|Kétchup|Kečup|Ketchup
photo-food-mustard|Hořčice|Гірчиця|Moutarde|Senf|Mostaza|Horčica|Senape
photo-food-frankfurters|Párky|Сосиски|Saucisses de Francfort|Wiener Würstchen|Salchichas tipo Frankfurt|Párky|Würstel
photo-food-smoked-sausage|Uzená klobása|Копчена ковбаса|Saucisse fumée|Geräucherte Wurst|Salchicha ahumada|Údená klobása|Salsiccia affumicata
photo-food-pickled-cucumbers|Kyselé okurky|Мариновані огірки|Cornichons au vinaigre|Gewürzgurken|Pepinillos en vinagre|Kyslé uhorky|Cetriolini sott’aceto
photo-food-mayonnaise|Majonéza|Майонез|Mayonnaise|Mayonnaise|Mayonesa|Majonéza|Maionese
photo-food-fried-carp|Smažený kapr|Смажений короп|Carpe frite|Gebratener Karpfen|Carpa frita|Vyprážaný kapor|Carpa fritta
photo-food-bell-pepper|Červená paprika|Червоний солодкий перець|Poivron rouge|Rote Paprika|Pimiento rojo|Červená paprika|Peperone rosso
photo-food-whole-cucumber|Okurka salátová|огірок|concombre|Gurke|Pepino|uhorka|Cetriolo
photo-food-red-tomato|Rajče|помідор|tomate|Tomate|Tomate|paradajka|Pomodoro
photo-food-green-salad|zelený salát|зелений салат|salade verte|grüner Salat|Ensalada verde|zelený šalát|Insalata verde
photo-food-bowl-rice|rýže|рис|riz|Reis|Cuenco de arroz|ryža|Riso
photo-food-spaghetti-plate|špagety|спагеті|spaghettis|Spaghetti|Plato de espaguetis|špagety|Spaghetti
photo-food-fish-fillet|rybí filet|рибне філе|filet de poisson|Fischfilet|Filete de pescado|rybie filé|Filetto di pesce
photo-food-chicken-drumsticks|kuřecí paličky|курячі гомілки|pilons de poulet|Hähnchenunterkeulen|Muslitos de pollo|kuracie paličky|Fusi di pollo
photo-food-chicken-breast|Kuřecí prso|Куряча грудка|Blanc de poulet|Hähnchenbrust|Pechuga de pollo|Kuracie prsia|Petto di pollo
photo-food-beef-steak|Hovězí steak|Яловичий стейк|Steak de bœuf|Rindersteak|Filete de ternera|Hovädzí steak|Bistecca di manzo
photo-food-sliced-ham|Plátky šunky|Скибочки шинки|Tranches de jambon|Schinkenscheiben|Lonchas de jamón cocido|Plátky šunky|Fette di prosciutto cotto
photo-food-grilled-sausage|Grilovaná klobása|Ковбаска на грилі|Saucisse grillée|Grillwurst|Salchicha a la parrilla|Grilovaná klobása|Salsiccia alla griglia
photo-food-rabbit-leg|Králičí stehno|Кроляча ніжка|Cuisse de lapin|Kaninchenkeule|Muslo de conejo|Králičie stehno|Coscia di coniglio
photo-food-turkey-breast|Krůtí prso|Індича грудка|Blanc de dinde|Putenbrust|Pechuga de pavo|Morčacie prsia|Petto di tacchino
photo-food-venison-steak|Jelení steak (zvěřina)|Стейк з оленини|Steak de cerf (gibier)|Hirschsteak (Wild)|Filete de ciervo (carne de caza)|Jelení steak (divina)|Bistecca di cervo (selvaggina)
photo-food-fish-fingers|Rybí prsty|Рибні палички|Bâtonnets de poisson|Fischstäbchen|Palitos de pescado|Rybie prsty|Bastoncini di pesce
photo-food-grilled-salmon|Grilovaný losos|Лосось на грилі|Saumon grillé|Gegrillter Lachs|Salmón a la parrilla|Grilovaný losos|Salmone alla griglia
photo-food-pork-cutlets|Vepřové plátky na řízky|Свинячі відбивні для шніцеля|Escalopes de porc à paner|Schweineschnitzel zum Panieren|Filetes de cerdo para empanar|Bravčové plátky na rezne|Fettine di maiale da impanare
photo-food-pork-schnitzel|Smažený vepřový řízek|Смажений свинячий шніцель|Escalope de porc panée et frite|Paniertes Schweineschnitzel|Escalope de cerdo empanado|Vyprážaný bravčový rezeň|Cotoletta di maiale impanata
photo-food-pork-chop|Vepřová kotleta s kostí|Свиняча відбивна на кістці|Côtelette de porc avec os|Schweinekotelett mit Knochen|Chuleta de cerdo con hueso|Bravčová kotleta s kosťou|Braciola di maiale con osso
photo-food-stock-cube|Kostka bujónu|Бульйонний кубик|Cube de bouillon|Brühwürfel|Pastilla de caldo|Kocka bujónu|Dado da brodo
photo-food-soup-noodles|Polévkové nudle|Локшина для супу|Vermicelles pour la soupe|Suppennudeln|Fideos para sopa|Polievkové rezance|Tagliolini da brodo
photo-food-liver-dumplings|Játrové knedlíčky|Печінкові кнедлики|Boulettes de foie|Leberknödel|Albóndigas de hígado|Pečeňové halušky do polievky|Canederli di fegato
photo-food-table-salt|Kuchyňská sůl|Кухонна сіль|Sel de table|Speisesalz|Sal de mesa|Kuchynská soľ|Sale da cucina
photo-food-ground-paprika|Mletá paprika|Мелена паприка|Paprika moulu|Paprikapulver|Pimentón molido|Mletá paprika|Paprica macinata
photo-food-caraway|Kmín|Кмин|Graines de carvi|Kümmel|Alcaravea|Rasca|Semi di carvi
photo-food-marjoram|Majoránka|Сушений майоран|Marjolaine séchée|Getrockneter Majoran|Mejorana seca|Majorán|Maggiorana essiccata
photo-food-grill-seasoning|Grilovací koření|Приправа для гриля|Mélange d’épices pour grillades|Grillgewürz|Condimento para parrilla|Grilovacie korenie|Miscela di spezie per griglia
photo-food-black-pepper|Černý pepř|Чорний перець|Poivre noir|Schwarzer Pfeffer|Pimienta negra|Čierne korenie|Pepe nero
photo-food-glass-water|sklenice vody|склянка води|verre d’eau|Glas Wasser|Vaso de agua|pohár vody|Bicchiere d’acqua
@Kitchen & cooking|Kuchyň a vaření|Кухня й готування|Cuisine et ustensiles|Küche und Kochen|Cocina y utensilios|Kuchyňa a varenie|Cucina e utensili
photo-kitchen-fridge|Lednička|Холодильник|Réfrigérateur|Kühlschrank|Nevera con congelador|Chladnička|Frigorifero
photo-kitchen-dishwasher|Myčka nádobí|Посудомийна машина|Lave-vaisselle|Geschirrspüler|Lavavajillas|Umývačka riadu|Lavastoviglie
photo-kitchen-oven|Trouba|Духовка|Four|Backofen|Horno|Rúra|Forno
photo-kitchen-microwave|Mikrovlnná trouba|Мікрохвильова піч|Four à micro-ondes|Mikrowelle|Microondas|Mikrovlnná rúra|Forno a microonde
photo-kitchen-sink|Kuchyňský dřez|Кухонна мийка|Évier de cuisine|Küchenspüle|Fregadero|Kuchynský drez|Lavello
photo-kitchen-kettle|Rychlovarná konvice|Електрочайник|Bouilloire électrique|Wasserkocher|Hervidor de agua eléctrico|Rýchlovarná kanvica|Bollitore elettrico
photo-kitchen-frying-pan|Pánev|Сковорідка|Poêle|Bratpfanne|Sartén|Panvica|Padella
photo-kitchen-saucepan|Rendlík|Ківш|Casserole|Stieltopf|Cazo con tapa|Rajnica|Casseruola
photo-kitchen-cooking-pot|Hrnec|Каструля|Marmite|Kochtopf|Olla azul|Hrniec|Pentola
photo-kitchen-wooden-spoon|Vařečka|Дерев’яна ложка|Cuillère en bois|Kochlöffel|Cuchara de madera|Varecha|Cucchiaio di legno
photo-kitchen-rolling-pin|Váleček na těsto|Качалка|Rouleau à pâtisserie|Nudelholz|Rodillo de cocina|Valček na cesto|Mattarello
photo-kitchen-chopping-board|Krájecí prkénko|Обробна дошка|Planche à découper|Schneidebrett|Tabla de cortar|Doska na krájanie|Tagliere
photo-kitchen-grater|Struhadlo|Тертка|Râpe|Küchenreibe|Rallador|Strúhadlo|Grattugia
photo-kitchen-colander|Cedník|Друшляк|Passoire|Küchensieb|Escurridor|Cedidlo|Scolapasta
photo-kitchen-whisk|Metlička|Вінчик|Fouet|Schneebesen|Batidor de varillas|Metlička|Frusta
photo-kitchen-spatula|Obracečka|Кухонна лопатка|Spatule de cuisine|Pfannenwender|Espátula de cocina|Obracačka|Paletta da cucina
photo-kitchen-ladle|Naběračka|Ополоник|Louche|Schöpfkelle|Cucharón|Naberačka|Mestolo
photo-kitchen-measuring-jug|Odměrka|Мірний глечик|Verre doseur|Messbecher|Jarra medidora|Odmerka|Caraffa graduata
photo-kitchen-red-mug|Červený hrnek|Червона чашка|Tasse rouge|Roter Becher|Taza roja|Červený hrnček|Tazza rossa
photo-kitchen-plate|Mělký talíř|Мілка тарілка|Assiette plate|Flacher Teller|Plato llano|Plytký tanier|Piatto piano
photo-kitchen-bowl|Miska|Миска|Bol|Schüssel|Cuenco|Miska|Ciotola
photo-kitchen-fork|Vidlička|Виделка|Fourchette|Gabel|Tenedor|Vidlička|Forchetta
photo-kitchen-table-knife|Příborový nůž|Столовий ніж|Couteau de table|Tafelmesser|Cuchillo de mesa|Príborový nôž|Coltello da tavola
photo-kitchen-teaspoon|Čajová lžička|Чайна ложка|Petite cuillère|Teelöffel|Cucharilla|Čajová lyžička|Cucchiaino
@My room|Můj pokoj|Моя кімната|Ma chambre|Mein Zimmer|Mi habitación|Moja izba|La mia stanza
photo-bedroom-bed|Jednolůžko|Односпальне ліжко|Lit simple|Einzelbett|Cama de una plaza|Jednolôžková posteľ|Letto singolo
photo-bedroom-pillow|Polštář|Подушка|Oreiller|Kopfkissen|Almohada|Vankúš|Cuscino
photo-bedroom-duvet|Složená přikrývka|Складена ковдра|Couette pliée|Gefaltete Bettdecke|Edredón doblado|Poskladaná prikrývka|Piumone piegato
photo-bedroom-nightstand|Noční stolek|Приліжкова тумбочка|Table de chevet|Nachttisch|Mesita de noche|Nočný stolík|Comodino
photo-bedroom-lamp|Stolní lampička|Настільна лампа|Lampe de bureau|Schreibtischlampe|Lámpara de escritorio|Stolová lampa|Lampada da scrivania
photo-bedroom-desk|Psací stůl|Письмовий стіл|Bureau|Schreibtisch|Escritorio|Písací stôl|Scrivania
photo-bedroom-desk-chair|Otočná židle|Обертовий стілець|Chaise de bureau|Schreibtischstuhl|Silla giratoria|Otočná stolička|Sedia girevole
photo-bedroom-wardrobe|Šatní skříň|Шафа для одягу|Armoire|Kleiderschrank|Armario para ropa|Šatníková skriňa|Armadio
photo-bedroom-drawers|Komoda|Комод|Commode|Kommode|Cómoda|Komoda|Cassettiera
photo-bedroom-bookcase|Knihovna|Книжкова шафа|Bibliothèque|Bücherregal|Estantería|Knižnica|Libreria
photo-bedroom-alarm|Budík|Будильник|Réveil|Wecker|Despertador|Budík|Sveglia
photo-bedroom-slippers|Pantofle|Капці|Paire de chaussons|Paar Hausschuhe|Zapatillas de casa|Papuče|Pantofole
photo-bedroom-backpack|Batoh|Рюкзак|Sac à dos|Rucksack|Mochila|Batoh|Zaino
photo-bedroom-book|Kniha v pevné vazbě|Книжка у твердій палітурці|Livre relié|Gebundenes Buch|Libro de tapa dura|Kniha v pevnej väzbe|Libro con copertina rigida
photo-bedroom-notebook|Otevřený sešit|Відкритий зошит|Cahier ouvert|Offenes Heft|Cuaderno abierto|Otvorený zošit|Quaderno aperto
photo-bedroom-pencil-case|Penál|Пенал|Trousse|Federmäppchen|Estuche para lápices|Peračník|Astuccio
photo-bedroom-teddy|Plyšový medvídek|Плюшевий ведмедик|Ours en peluche|Teddybär|Osito de peluche|Plyšový medvedík|Orsacchiotto di peluche
photo-bedroom-plant|Pokojová rostlina v květináči|Кімнатна рослина в горщику|Plante en pot|Zimmerpflanze im Topf|Planta en maceta|Izbová rastlina v kvetináči|Pianta in vaso
photo-bedroom-basket|Koš na prádlo|Кошик для білизни|Panier à linge|Wäschekorb|Cesto de la ropa|Kôš na bielizeň|Cesto della biancheria
photo-bedroom-headphones|Sluchátka|Навушники|Casque audio|Kopfhörer|Auriculares|Slúchadlá|Cuffie
photo-bedroom-guitar|Akustická kytara|Акустична гітара|Guitare acoustique|Akustikgitarre|Guitarra acústica|Akustická gitara|Chitarra acustica
photo-bedroom-ball|Fotbalový míč|Футбольний м’яч|Ballon de football|Fußball|Balón de fútbol|Futbalová lopta|Pallone da calcio
photo-bedroom-poster|Plakát s horami|Плакат із горами|Affiche de montagne|Bergposter|Póster de montañas|Plagát s horami|Poster di montagna
photo-bedroom-mirror|Stojací zrcadlo|Підлогове дзеркало|Miroir sur pied|Standspiegel|Espejo de pie|Stojace zrkadlo|Specchio da terra
@Bathroom|Koupelna|Ванна кімната|Salle de bains|Badezimmer|Baño|Kúpeľňa|Bagno
photo-bath-bathtub|Vana|Ванна|Baignoire|Badewanne|Bañera|Vaňa|Vasca da bagno
photo-bath-shower|Sprchový kout|Душова кабіна|Cabine de douche|Duschkabine|Cabina de ducha|Sprchový kút|Cabina doccia
photo-bath-toilet|Toaleta|Унітаз|Toilettes|Toilette|Inodoro|Toaleta|WC
photo-bath-sink|Umyvadlo|Умивальник|Lavabo|Waschbecken|Lavabo|Umývadlo|Lavabo
photo-bath-tap|Vodovodní baterie|Змішувач|Robinet|Wasserhahn|Grifo|Vodovodná batéria|Rubinetto
photo-bath-mirror|Koupelnové zrcadlo|Дзеркало у ванній|Miroir de salle de bain|Badezimmerspiegel|Espejo de baño|Kúpeľňové zrkadlo|Specchio da bagno
photo-bath-towel|Osuška|Банний рушник|Serviette de bain|Badetuch|Toalla de baño|Osuška|Telo da bagno
photo-bath-bathrobe|Župan|Халат|Peignoir de bain|Bademantel|Albornoz|Župan|Accappatoio
photo-bath-laundry-hamper|Koš na prádlo|Кошик для білизни|Panier à linge|Wäschekorb|Cesto para la ropa sucia|Kôš na bielizeň|Cesto della biancheria
photo-bath-washing-machine|Pračka|Пральна машина|Lave-linge|Waschmaschine|Lavadora|Práčka|Lavatrice
photo-bath-scale|Osobní váha|Підлогові ваги|Pèse-personne|Personenwaage|Báscula de baño|Osobná váha|Bilancia pesapersone
photo-bath-bathmat|Koupelnová předložka|Килимок для ванної|Tapis de bain|Badematte|Alfombrilla de baño|Kúpeľňová predložka|Tappetino da bagno
photo-bath-toothbrush|Zubní kartáček|Зубна щітка|Brosse à dents|Zahnbürste|Cepillo de dientes|Zubná kefka|Spazzolino da denti
photo-bath-toothpaste|Zubní pasta|Зубна паста|Dentifrice|Zahnpasta|Pasta de dientes|Zubná pasta|Dentifricio
photo-bath-bar-soap|Mýdlo|Мило|Savon solide|Seife|Pastilla de jabón|Mydlo|Saponetta
photo-bath-liquid-soap|Tekuté mýdlo|Рідке мило|Savon liquide|Flüssigseife|Jabón líquido|Tekuté mydlo|Sapone liquido
photo-bath-shampoo|Šampon|Шампунь|Shampoing|Shampoo|Champú|Šampón|Shampoo
photo-bath-hairdryer|Fén|Фен|Sèche-cheveux|Haartrockner|Secador de pelo|Fén|Asciugacapelli
photo-bath-comb|Hřeben|Гребінець|Peigne|Kamm|Peine|Hrebeň|Pettine
photo-bath-toilet-paper|Toaletní papír|Туалетний папір|Papier toilette|Toilettenpapier|Papel higiénico|Toaletný papier|Carta igienica
photo-bath-tissues|Krabička s kapesníky|Коробка серветок|Boîte de mouchoirs|Taschentuchbox|Caja de pañuelos de papel|Škatuľka s vreckovkami|Scatola di fazzoletti
photo-bath-sponge|Mycí houba|Губка для купання|Éponge de bain|Badeschwamm|Esponja de baño|Špongia na umývanie|Spugna da bagno
photo-bath-bucket|Kbelík|Відро|Seau|Eimer|Cubo|Vedro|Secchio
photo-bath-showerhead|Ruční sprcha|Ручна душова лійка|Douchette|Handbrause|Alcachofa de ducha de mano|Ručná sprcha|Soffione della doccia a mano
photo-winter2-ice-skates|Brusle|Ковзани|Patins à glace|Schlittschuhe|Patines para hielo|Korčule|Pattini da ghiaccio
photo-winter2-skis|Lyže|Лижі|Skis|Skier|Esquís|Lyže|Sci
photo-winter2-mittens|Modré palčáky|Сині рукавиці|Moufles bleues|Blaue Fäustlinge|Manoplas azules|Modré palčiaky|Moffole blu
photo-winter2-boots|Zimní boty|Зимові черевики|Bottes d’hiver|Winterstiefel|Botas de nieve|Zimné topánky|Stivali invernali
photo-winter2-shovel|Lopata na sníh|Лопата для снігу|Pelle à neige|Schneeschaufel|Pala para la nieve|Lopata na sneh|Pala da neve
photo-winter2-sled|Dřevěné sáňky|Дерев’яні санчата|Luge en bois|Holzschlitten|Trineo de madera para la nieve|Drevené sánky|Slittino di legno
photo-winter2-hat|Pletená čepice|В’язана шапка|Bonnet en laine|Wollmütze|Gorro de punto|Pletená čiapka|Berretto di maglia
photo-winter2-thermos|Termoska|Термос|Bouteille isotherme|Thermosflasche|Termo|Termoska|Thermos
photo-winter2-snowman|Sněhulák se šálou|Сніговик із шарфом|Bonhomme de neige avec écharpe|Schneemann mit Schal|Muñeco de nieve con bufanda|Snehuliak so šálom|Pupazzo di neve con sciarpa
photo-winter2-snowball|Sněhová koule|Сніжка|Boule de neige|Schneeball|Bola de nieve|Snehová guľa|Palla di neve
photo-winter2-scarf|Pletená šála|В’язаний шарф|Écharpe tricotée|Strickschal|Bufanda de punto|Pletený šál|Sciarpa di maglia
photo-winter2-jacket|Zimní bunda|Зимова куртка|Veste d’hiver|Winterjacke|Chaqueta de invierno|Zimná bunda|Giacca invernale
photo-winter2-earmuffs|Klapky na uši|Навушники від холоду|Cache-oreilles|Ohrenschützer|Orejeras|Klapky na uši|Paraorecchie
photo-winter2-goggles|Lyžařské brýle|Лижні окуляри|Masque de ski|Skibrille|Gafas de esquí|Lyžiarske okuliare|Maschera da sci
photo-winter2-snowboard|Snowboard|Сноуборд|Snowboard|Snowboard|Tabla de snowboard|Snoubord|Snowboard
photo-winter2-ski-helmet|Lyžařská helma|Лижний шолом|Casque de ski|Skihelm|Casco de esquí|Lyžiarska prilba|Casco da sci
photo-winter2-ski-poles|Lyžařské hůlky|Лижні палиці|Bâtons de ski|Skistöcke|Bastones de esquí|Lyžiarske palice|Bastoncini da sci
photo-winter2-puck|Hokejový puk|Хокейна шайба|Palet de hockey|Eishockeypuck|Disco de hockey|Hokejový puk|Disco da hockey
photo-winter2-grit-bucket|Kbelík s posypovou solí|Відро з протиожеледною сіллю|Seau de sel de déneigement|Eimer mit Streusalz|Cubo con sal para el hielo|Vedro s posypovou soľou|Secchio con sale antighiaccio
photo-winter2-ice-scraper|Škrabka na led|Скребок для льоду|Grattoir à glace|Eiskratzer|Rascador de hielo|Škrabka na ľad|Raschietto per il ghiaccio
photo-winter2-pine-branch|Zasněžená borová větvička|Засніжена соснова гілка|Branche de pin enneigée|Verschneiter Kiefernzweig|Rama de pino nevada|Zasnežená borovicová vetvička|Ramo di pino innevato
photo-winter2-lantern|Lucerna|Ліхтар|Lanterne|Laterne|Farol|Lampáš|Lanterna
photo-winter2-hot-cocoa|Hrnek horkého kakaa|Горнятко гарячого какао|Tasse de chocolat chaud|Tasse heißer Kakao|Taza de chocolate caliente|Hrnček horúceho kakaa|Tazza di cioccolata calda
photo-winter2-blanket|Vlněná deka|Вовняна ковдра|Couverture en laine|Wolldecke|Manta de lana|Vlnená deka|Coperta di lana
@Birds|Ptáci|Птахи|Oiseaux|Vögel|Aves|Vtáky|Uccelli
photo-birds-sparrow|Vrabec|Горобець|Moineau|Spatz|Gorrión|Vrabec|Passero
photo-birds-robin|Červenka|Вільшанка|Rougegorge|Rotkehlchen|Petirrojo|Červienka|Pettirosso
photo-birds-great-tit|Sýkora koňadra|Велика синиця|Mésange charbonnière|Kohlmeise|Carbonero común|Sýkorka veľká|Cinciallegra
photo-birds-blue-tit|Sýkora modřinka|Блакитна синиця|Mésange bleue|Blaumeise|Herrerillo común|Sýkorka belasá|Cinciarella
photo-birds-goldfinch|Stehlík|Щиглик|Chardonneret|Stieglitz|Jilguero|Stehlík|Cardellino
photo-birds-chaffinch|Pěnkava|Зяблик|Pinson des arbres|Buchfink|Pinzón vulgar|Pinka|Fringuello
photo-birds-magpie|Straka|Сорока|Pie|Elster|Urraca|Straka|Gazza
photo-birds-jay|Sojka|Сойка|Geai des chênes|Eichelhäher|Arrendajo|Sojka|Ghiandaia
photo-birds-pigeon|Holub|Голуб|Pigeon|Taube|Paloma|Holub|Piccione
photo-birds-woodpecker|Žluna zelená|Зелена жовна|Pic vert|Grünspecht|Pito real|Žlna zelená|Picchio verde
photo-birds-stork|Čáp bílý|Білий лелека|Cigogne blanche|Weißstorch|Cigüeña blanca|Bocian biely|Cicogna bianca
photo-birds-heron|Volavka popelavá|Сіра чапля|Héron cendré|Graureiher|Garza real|Volavka popolavá|Airone cenerino
photo-birds-swan|Labuť|Лебідь|Cygne|Schwan|Cisne|Labuť|Cigno
photo-birds-gull|Racek|Мартин|Mouette|Möwe|Gaviota|Čajka|Gabbiano
photo-birds-kingfisher|Ledňáček|Рибалочка|Martin-pêcheur|Eisvogel|Martín pescador|Rybárik|Martin pescatore
photo-birds-starling|Špaček|Шпак|Étourneau|Star|Estornino|Škorec|Storno
photo-birds-swallow|Vlaštovka|Ластівка|Hirondelle|Schwalbe|Golondrina|Lastovička|Rondine
photo-birds-swift|Rorýs|Серпокрилець|Martinet|Mauersegler|Vencejo|Dážďovník|Rondone
photo-birds-eagle|Orel|Орел|Aigle|Adler|Águila|Orol|Aquila
photo-birds-eagle-owl|Výr|Пугач|Grand-duc|Uhu|Búho real|Výr|Gufo reale
@Vehicles|Dopravní prostředky|Транспортні засоби|Véhicules|Fahrzeuge|Vehículos|Dopravné prostriedky|Mezzi di trasporto
photo-transit-hatchback|Auto|Автомобіль|Voiture|Auto|Coche|Auto|Auto
photo-transit-taxi|Taxi|Таксі|Taxi|Taxi|Taxi|Taxík|Taxi
photo-transit-van|Dodávka|Фургон|Camionnette|Lieferwagen|Furgoneta|Dodávka|Furgone
photo-transit-articulated-bus|Kloubový autobus|Зчленований автобус|Bus articulé|Gelenkbus|Autobús articulado|Kĺbový autobus|Autobus snodato
photo-transit-school-bus|Školní autobus|Шкільний автобус|Bus scolaire|Schulbus|Autobús escolar|Školský autobus|Scuolabus
photo-transit-tram|Tramvaj|Трамвай|Tramway|Straßenbahn|Tranvía|Električka|Tram
photo-transit-passenger-train|Osobní vlak|Пасажирський поїзд|Train de voyageurs|Personenzug|Tren de pasajeros|Osobný vlak|Treno passeggeri
photo-transit-steam-locomotive|Parní lokomotiva|Паротяг|Locomotive à vapeur|Dampflokomotive|Locomotora de vapor|Parný rušeň|Locomotiva a vapore
photo-transit-metro|Metro|Потяг метро|Métro|U-Bahn|Metro|Metro|Metropolitana
photo-transit-trolleybus|Trolejbus|Тролейбус|Trolleybus|Oberleitungsbus|Trolebús|Trolejbus|Filobus
photo-transit-motor-scooter|Skútr|Моторолер|Scooter|Motorroller|Ciclomotor|Skúter|Scooter
photo-transit-electric-scooter|Elektrokoloběžka|Електросамокат|Trottinette électrique|E-Scooter|Patinete eléctrico|Elektrická kolobežka|Monopattino elettrico
photo-transit-motorcycle|Motorka|Мотоцикл|Moto|Motorrad|Moto|Motorka|Motocicletta
photo-transit-mobility-scooter|Elektrický vozík|Електроскутер для людей з інвалідністю|Scooter de mobilité|Elektromobil|Scooter de movilidad|Elektrický vozík|Scooter elettrico per la mobilità
photo-transit-cargo-bike|Nákladní kolo|Вантажний велосипед|Vélo cargo|Lastenrad|Bicicleta de carga|Nákladný bicykel|Bici da carico
photo-transit-ambulance|Sanitka|Швидка допомога|Ambulance|Krankenwagen|Ambulancia|Sanitka|Ambulanza
photo-transit-fire-engine|Hasičské auto|Пожежна машина|Camion de pompiers|Feuerwehrauto|Camión de bomberos|Hasičské auto|Camion dei vigili del fuoco
photo-transit-recycling-truck|Popelářské auto|Сміттєвоз|Camion de collecte|Müllwagen|Camión de reciclaje|Smetiarske auto|Camion della raccolta dei rifiuti
photo-transit-airplane|Letadlo|Пасажирський літак|Avion de ligne|Passagierflugzeug|Avión de pasajeros|Lietadlo|Aereo di linea
photo-transit-ferry|Trajekt|Пором|Ferry|Fähre|Ferri|Trajekt|Traghetto
@Devices & appliances|Technika a spotřebiče|Техніка й побутові прилади|Appareils et électroménager|Technik und Haushaltsgeräte|Tecnología y electrodomésticos|Technika a spotrebiče|Tecnologia ed elettrodomestici
photo-appliances-landline|Pevný telefon|Стаціонарний телефон|Téléphone fixe|Festnetztelefon|Teléfono fijo|Telefón s pevnou linkou|Telefono fisso
photo-appliances-smartphone|Mobilní telefon|Мобільний телефон|Téléphone portable|Handy|Teléfono móvil|Mobil|Cellulare
photo-appliances-canister-vacuum|Vysavač s hadicí|Пилосос зі шлангом|Aspirateur traîneau|Bodenstaubsauger|Aspiradora de trineo|Vysávač s hadicou|Aspirapolvere a traino
photo-appliances-robot-vacuum|Robotický vysavač|Робот-пилосос|Aspirateur robot|Saugroboter|Robot aspirador|Robotický vysávač|Robot aspirapolvere
photo-appliances-stick-vacuum|Tyčový vysavač|Вертикальний пилосос|Aspirateur balai|Akku-Staubsauger|Aspiradora escoba|Tyčový vysávač|Scopa elettrica
photo-appliances-dryer|Sušička prádla|Сушильна машина|Sèche-linge|Wäschetrockner|Secadora|Sušička bielizne|Asciugatrice
photo-appliances-iron|Žehlička|Праска|Fer à repasser|Bügeleisen|Plancha|Žehlička|Ferro da stiro
photo-appliances-toaster|Topinkovač|Тостер|Grille-pain|Toaster|Tostadora|Hriankovač|Tostapane
photo-appliances-blender|Stolní mixér|Стаціонарний блендер|Blender|Standmixer|Batidora de vaso|Stolový mixér|Frullatore
photo-appliances-stand-mixer|Stolní šlehač|Планетарний міксер|Robot pâtissier|Standrührgerät|Batidora amasadora|Stolový šľahač|Planetaria
photo-appliances-coffee-machine|Kávovar|Кавомашина|Machine à café|Kaffeemaschine|Cafetera|Kávovar|Macchina da caffè
photo-appliances-air-fryer|Horkovzdušná fritéza|Аерофритюрниця|Friteuse à air|Heißluftfritteuse|Freidora de aire|Teplovzdušná fritéza|Friggitrice ad aria
photo-appliances-rice-cooker|Rýžovar|Рисоварка|Cuiseur à riz|Reiskocher|Arrocera|Ryžovar|Cuociriso
photo-appliances-food-processor|Kuchyňský robot|Кухонний комбайн|Robot multifonction|Küchenmaschine|Procesador de alimentos|Kuchynský robot|Robot da cucina
photo-appliances-sandwich-press|Sendvičovač|Сендвічниця|Appareil à croque-monsieur|Sandwichmaker|Sandwichera|Sendvičovač|Piastra per panini
photo-appliances-hairdryer|Fén na vlasy|Фен для волосся|Sèche-cheveux|Haartrockner|Secador de pelo|Fén na vlasy|Asciugacapelli
photo-appliances-electric-toothbrush|Elektrický kartáček|Електрична зубна щітка|Brosse à dents électrique|Elektrische Zahnbürste|Cepillo de dientes eléctrico|Elektrická zubná kefka|Spazzolino elettrico
photo-appliances-fan|Ventilátor|Вентилятор|Ventilateur|Ventilator|Ventilador|Ventilátor|Ventilatore
photo-appliances-air-purifier|Čistička vzduchu|Очищувач повітря|Purificateur d’air|Luftreiniger|Purificador de aire|Čistička vzduchu|Purificatore d’aria
photo-appliances-tv|Televize|Телевізор|Téléviseur|Fernseher|Televisor|Televízor|Televisore
@Shops & services|Obchody a služby|Магазини й послуги|Commerces et services|Geschäfte und Dienstleistungen|Comercios y servicios|Obchody a služby|Negozi e servizi
photo-services-post-office|Pošta|Пошта|Bureau de poste|Postfiliale|Oficina de correos|Pošta|Ufficio postale
photo-services-hospital|Nemocnice|Лікарня|Hôpital|Krankenhaus|Hospital|Nemocnica|Ospedale
photo-services-pharmacy|Lékárna|Аптека|Pharmacie|Apotheke|Farmacia|Lekáreň|Farmacia
photo-services-library|Knihovna|Бібліотека|Bibliothèque|Bibliothek|Biblioteca|Knižnica|Biblioteca
photo-services-fire-station|Hasičská stanice|Пожежна частина|Caserne de pompiers|Feuerwache|Parque de bomberos|Hasičská stanica|Caserma dei vigili del fuoco
photo-services-police-station|Policejní stanice|Відділок поліції|Commissariat|Polizeiwache|Comisaría|Policajná stanica|Stazione di polizia
photo-services-train-station|Vlakové nádraží|Залізничний вокзал|Gare|Bahnhof|Estación de tren|Železničná stanica|Stazione ferroviaria
photo-services-town-hall|Radnice|Ратуша|Mairie|Rathaus|Ayuntamiento|Radnica|Municipio
photo-services-bakery|Pekárna|Пекарня|Boulangerie|Bäckerei|Panadería|Pekáreň|Panetteria
photo-services-grocery|Potraviny|Продуктовий магазин|Épicerie|Lebensmittelladen|Tienda de alimentación|Potraviny|Negozio di alimentari
photo-services-hardware-shop|Železářství|Магазин інструментів|Quincaillerie|Eisenwarenladen|Ferretería|Železiarstvo|Ferramenta
photo-services-bike-repair|Opravna kol|Майстерня з ремонту велосипедів|Atelier de réparation de vélos|Fahrradwerkstatt|Taller de bicicletas|Opravovňa bicyklov|Ciclofficina
photo-services-hairdresser|Kadeřnictví|Перукарня|Salon de coiffure|Friseursalon|Peluquería|Kaderníctvo|Parrucchiere
photo-services-vet|Veterina|Ветеринарна клініка|Clinique vétérinaire|Tierarztpraxis|Clínica veterinaria|Veterinárna ambulancia|Ambulatorio veterinario
photo-services-dentist|Zubní ordinace|Стоматологічний кабінет|Cabinet dentaire|Zahnarztpraxis|Clínica dental|Zubná ambulancia|Studio dentistico
photo-services-cinema|Kino|Кінотеатр|Cinéma|Kino|Cine|Kino|Cinema
photo-services-pool|Plavecký bazén|Басейн|Piscine municipale|Hallenbad|Piscina municipal|Plavecký bazén|Piscina comunale
photo-services-recycling|Sběrné místo|Пункт приймання вторсировини|Point de recyclage|Recyclingstation|Punto de reciclaje|Zberné miesto|Centro di raccolta dei rifiuti
photo-services-petrol-station|Čerpací stanice|Заправна станція|Station-service|Tankstelle|Gasolinera|Čerpacia stanica|Distributore di carburante
photo-services-cafe|Kavárna|Кав’ярня|Café|Café|Cafetería|Kaviareň|Bar
@Lab equipment|Laboratorní pomůcky|Лабораторне обладнання|Matériel de laboratoire|Laborgeräte|Material de laboratorio|Laboratórne pomôcky|Attrezzatura da laboratorio
photo-lab-beaker|Kádinka|Хімічний стакан|Bécher|Becherglas|Vaso de precipitados|Kadička|Becher
photo-lab-flask|Erlenmeyerova baňka|Колба Ерленмеєра|Fiole Erlenmeyer|Erlenmeyerkolben|Matraz Erlenmeyer|Erlenmeyerova banka|Beuta di Erlenmeyer
photo-lab-cylinder|Odměrný válec|Мірний циліндр|Éprouvette graduée|Messzylinder|Probeta graduada|Odmerný valec|Cilindro graduato
photo-lab-rack|Stojánek na zkumavky|Штатив для пробірок|Porte-éprouvettes|Reagenzglasständer|Gradilla para tubos de ensayo|Stojan na skúmavky|Portaprovette
photo-lab-test-tube|Zkumavka|Пробірка|Tube à essai|Reagenzglas|Tubo de ensayo|Skúmavka|Provetta
photo-lab-pipette|Kapací pipeta|Піпетка-крапельниця|Pipette compte-gouttes|Tropfpipette|Pipeta cuentagotas|Kvapkacia pipeta|Pipetta contagocce
photo-lab-funnel|Nálevka|Лійка|Entonnoir|Trichter|Embudo|Lievik|Imbuto
photo-lab-stirring-rod|Skleněná tyčinka|Скляна паличка|Baguette en verre|Glasrührstab|Varilla de vidrio|Sklenená tyčinka|Bacchetta di vetro
photo-lab-petri-dish|Petriho miska|Чашка Петрі|Boîte de Petri|Petrischale|Placa de Petri|Petriho miska|Piastra di Petri
photo-lab-wash-bottle|Střička|Промивалка|Pissette|Spritzflasche|Frasco lavador|Strička|Spruzzetta
photo-lab-balance|Laboratorní váhy|Лабораторні ваги|Balance de laboratoire|Laborwaage|Balanza de laboratorio|Laboratórne váhy|Bilancia da laboratorio
photo-lab-goggles|Ochranné brýle|Захисні окуляри|Lunettes de protection|Schutzbrille|Gafas de protección|Ochranné okuliare|Occhiali protettivi
photo-lab-gloves|Ochranné rukavice|Захисні рукавички|Gants de protection|Schutzhandschuhe|Guantes de protección|Ochranné rukavice|Guanti protettivi
photo-lab-coat|Laboratorní plášť|Лабораторний халат|Blouse de laboratoire|Laborkittel|Bata de laboratorio|Laboratórny plášť|Camice da laboratorio
photo-lab-clamp|Držák na zkumavku|Тримач для пробірки|Pince à tube à essai|Reagenzglashalter|Pinza para tubo de ensayo|Držiak na skúmavku|Pinza per provette
photo-lab-stand|Laboratorní stojan|Лабораторний штатив|Support de laboratoire|Stativ|Soporte de laboratorio|Laboratórny stojan|Supporto da laboratorio
photo-lab-mortar|Třecí miska s tloučkem|Ступка з товкачиком|Mortier et pilon|Mörser mit Stößel|Mortero con mano|Trecia miska s tĺčikom|Mortaio con pestello
photo-lab-evaporating-dish|Odpařovací miska|Випарювальна чашка|Capsule d’évaporation|Abdampfschale|Cápsula de evaporación|Odparovacia miska|Capsula di evaporazione
photo-lab-tripod|Laboratorní trojnožka|Лабораторна тринога|Trépied de laboratoire|Labordreifuß|Trípode de laboratorio|Laboratórna trojnožka|Treppiede da laboratorio
photo-lab-spatula|Laboratorní špachtle|Лабораторний шпатель|Spatule de laboratoire|Laborspatel|Espátula de laboratorio|Laboratórna špachtľa|Spatola da laboratorio
@Math & geometry|Matematika a geometrie|Математика й геометрія|Mathématiques et géométrie|Mathematik und Geometrie|Matemáticas y geometría|Matematika a geometria|Matematica e geometria
photo-geo-point|Bod|Точка|Point|Punkt|Punto|Bod|Punto
photo-geo-segment|Úsečka|Відрізок|Segment|Strecke|Segmento|Úsečka|Segmento
photo-geo-ray|Polopřímka|Промінь|Demi-droite|Halbgerade|Semirrecta|Polpriamka|Semiretta
photo-geo-line|Přímka|Пряма|Droite|Gerade|Recta|Priamka|Retta
photo-geo-parallel|Rovnoběžky|Паралельні прямі|Droites parallèles|Parallele Geraden|Rectas paralelas|Rovnobežky|Rette parallele
photo-geo-perpendicular|Kolmice|Перпендикулярні прямі|Droites perpendiculaires|Senkrechte Geraden|Rectas perpendiculares|Kolmice|Rette perpendicolari
photo-geo-acute|Ostrý úhel|Гострий кут|Angle aigu|Spitzer Winkel|Ángulo agudo|Ostrý uhol|Angolo acuto
photo-geo-right|Pravý úhel|Прямий кут|Angle droit|Rechter Winkel|Ángulo recto|Pravý uhol|Angolo retto
photo-geo-obtuse|Tupý úhel|Тупий кут|Angle obtus|Stumpfer Winkel|Ángulo obtuso|Tupý uhol|Angolo ottuso
photo-geo-straight|Přímý úhel|Розгорнутий кут|Angle plat|Gestreckter Winkel|Ángulo llano|Priamy uhol|Angolo piatto
photo-geo-square|Čtverec|Квадрат|Carré|Quadrat|Cuadrado|Štvorec|Quadrato
photo-geo-rectangle|Obdélník|Прямокутник|Rectangle|Rechteck|Rectángulo|Obdĺžnik|Rettangolo
photo-geo-equilateral|Rovnostranný trojúhelník|Рівносторонній трикутник|Triangle équilatéral|Gleichseitiges Dreieck|Triángulo equilátero|Rovnostranný trojuholník|Triangolo equilatero
photo-geo-isosceles|Rovnoramenný trojúhelník|Рівнобедрений трикутник|Triangle isocèle|Gleichschenkliges Dreieck|Triángulo isósceles|Rovnoramenný trojuholník|Triangolo isoscele
photo-geo-right-triangle|Pravoúhlý trojúhelník|Прямокутний трикутник|Triangle rectangle|Rechtwinkliges Dreieck|Triángulo rectángulo|Pravouhlý trojuholník|Triangolo rettangolo
photo-geo-parallelogram|Rovnoběžník|Паралелограм|Parallélogramme|Parallelogramm|Paralelogramo|Rovnobežník|Parallelogramma
photo-geo-trapezoid|Lichoběžník|Трапеція|Trapèze|Trapez|Trapecio|Lichobežník|Trapezio
photo-geo-hexagon|Pravidelný šestiúhelník|Правильний шестикутник|Hexagone régulier|Regelmäßiges Sechseck|Hexágono regular|Pravidelný šesťuholník|Esagono regolare
photo-geo-circle|Kružnice se středem|Коло з центром|Cercle avec son centre|Kreislinie mit Mittelpunkt|Circunferencia con centro|Kružnica so stredom|Circonferenza con centro
photo-geo-symmetry|Osa souměrnosti|Вісь симетрії|Axe de symétrie|Symmetrieachse|Eje de simetría|Os súmernosti|Asse di simmetria
photo-geo-half-disk|Polovina kruhu|Половина круга|Demi-disque|Halbkreisfläche|Semicírculo|Polovica kruhu|Semicerchio
photo-geo-quarter-disk|Čtvrtina kruhu|Чверть круга|Quart de disque|Viertelkreisfläche|Cuarto de círculo|Štvrtina kruhu|Quarto di cerchio
photo-geo-fraction-strip|Proužek rozdělený na čtvrtiny|Смужка, поділена на чверті|Bande divisée en quarts|In Viertel unterteilter Bruchstreifen|Tira dividida en cuartos|Pásik rozdelený na štvrtiny|Striscia divisa in quarti
photo-geo-number-line|Číselná osa|Числова пряма|Droite graduée|Zahlengerade|Recta numérica|Číselná os|Retta numerica
@Physics equipment|Fyzikální pomůcky|Обладнання для фізики|Matériel de physique|Physikgeräte|Material de física|Fyzikálne pomôcky|Strumenti di fisica
photo-physics-bar-magnet|Tyčový magnet|Стержневий магніт|Aimant droit|Stabmagnet|Imán de barra|Tyčový magnet|Magnete a barra
photo-physics-spring|Pružina|Гвинтова пружина|Ressort hélicoïdal|Schraubenfeder|Muelle helicoidal|Pružina|Molla
photo-physics-force-meter|Siloměr|Динамометр|Dynamomètre|Federkraftmesser|Dinamómetro|Silomer|Dinamometro
photo-physics-wooden-block|Dřevěný kvádr|Дерев’яний брусок|Bloc de bois|Holzklotz|Bloque de madera|Drevený kváder|Blocco di legno
photo-physics-pulley|Kladka|Шків|Poulie|Umlenkrolle|Polea|Kladka|Carrucola
photo-physics-glass-prism|Skleněný hranol|Скляна призма|Prisme en verre|Glasprisma|Prisma de vidrio|Sklenený hranol|Prisma di vetro
photo-physics-mirror|Rovinné zrcadlo|Плоске дзеркало|Miroir plan|Planspiegel|Espejo plano|Rovinné zrkadlo|Specchio piano
photo-physics-flashlight|Svítilna|Ліхтарик|Lampe de poche|Taschenlampe|Linterna|Baterka|Torcia
photo-physics-small-bulb|Malá žárovka|Маленька лампочка|Petite ampoule|Kleine Glühlampe|Bombilla pequeña|Malá žiarovka|Lampadina
photo-physics-battery|Baterie|Батарейка|Pile|Batterie|Pila|Batéria|Pila
photo-physics-test-lead|Vodič se svorkami|Провід із затискачами|Cordon à pinces|Messleitung mit Klemmen|Cable con pinzas|Vodič so svorkami|Cavo con morsetti
photo-physics-switch|Vypínač|Електричний вимикач|Interrupteur électrique|Elektrischer Schalter|Interruptor eléctrico|Vypínač|Interruttore
photo-physics-lens|Lupa|Лупа|Loupe|Lupe|Lupa|Lupa|Lente d’ingrandimento
photo-physics-ball|Gumový míček|Гумовий м’ячик|Balle en caoutchouc|Gummiball|Pelota de goma|Gumená loptička|Pallina di gomma
photo-physics-hooked-mass|Závaží s háčkem|Тягарець із гачком|Masse à crochet|Hakengewicht|Pesa con gancho|Závažie s háčikom|Massa con gancio
photo-physics-ramp|Nakloněná rovina|Похила площина|Plan incliné|Schiefe Ebene|Plano inclinado|Naklonená rovina|Piano inclinato
photo-physics-cart|Pokusný vozík|Лабораторний візок|Chariot de laboratoire|Versuchswagen|Carrito de laboratorio|Pokusný vozík|Carrello da laboratorio
photo-physics-tuning-fork|Ladička|Камертон|Diapason|Stimmgabel|Diapasón|Ladička|Diapason
photo-physics-stopwatch|Stopky|Секундомір|Chronomètre|Stoppuhr|Cronómetro|Stopky|Cronometro
photo-physics-ruler|Pravítko|Лінійка|Règle graduée|Lineal|Regla graduada|Pravítko|Righello
@Historical people|Dobové postavy|Історичні постаті|Personnages d’époque|Figuren aus früheren Zeiten|Personajes de época|Dobové postavy|Personaggi d’epoca
photo-history-person-market-seller|Trhovkyně · kolem 1450|Продавчиня на ринку · бл. 1450|Marchande au marché · vers 1450|Markthändlerin · um 1450|Vendedora del mercado · hacia 1450|Trhovníčka · okolo 1450|Venditrice al mercato · intorno al 1450
photo-history-person-potter|Hrnčíř · kolem 1450|Гончар · бл. 1450|Potier · vers 1450|Töpfer · um 1450|Alfarero · hacia 1450|Hrnčiar · okolo 1450|Vasaio · intorno al 1450
photo-history-person-market-girl|Dívka na trhu · kolem 1450|Дівчинка на ринку · бл. 1450|Fillette au marché · vers 1450|Mädchen auf dem Markt · um 1450|Niña en el mercado · hacia 1450|Dievča na trhu · okolo 1450|Bambina al mercato · intorno al 1450
photo-history-person-street-woman|Žena s košíkem · kolem 1900|Жінка з кошиком · бл. 1900|Femme au panier · vers 1900|Frau mit Korb · um 1900|Mujer con cesta · hacia 1900|Žena s košíkom · okolo 1900|Donna con cestino · intorno al 1900
photo-history-person-newspaper-seller|Prodejce novin · kolem 1900|Продавець газет · бл. 1900|Vendeur de journaux · vers 1900|Zeitungsverkäufer · um 1900|Vendedor de periódicos · hacia 1900|Predajca novín · okolo 1900|Venditore di giornali · intorno al 1900
photo-history-person-street-sweeper|Zametač ulic · kolem 1900|Двірник · бл. 1900|Balayeur de rue · vers 1900|Straßenkehrer · um 1900|Barrendero · hacia 1900|Zametač ulíc · okolo 1900|Spazzino · intorno al 1900
photo-history-person-classroom-teacher|Učitelka · kolem 1925|Учителька · бл. 1925|Institutrice · vers 1925|Lehrerin · um 1925|Maestra · hacia 1925|Učiteľka · okolo 1925|Maestra · intorno al 1925
photo-history-person-classroom-girl|Školačka s brašnou · kolem 1925|Школярка з портфелем · бл. 1925|Écolière au cartable · vers 1925|Schülerin mit Schulranzen · um 1925|Escolar con cartera · hacia 1925|Školáčka s aktovkou · okolo 1925|Scolara con cartella · intorno al 1925
photo-history-person-classroom-boy|Školák s tabulkou · kolem 1925|Школяр з грифельною дошкою · бл. 1925|Écolier à l’ardoise · vers 1925|Schüler mit Schiefertafel · um 1925|Escolar con pizarra · hacia 1925|Školák s tabuľkou · okolo 1925|Scolaro con lavagnetta · intorno al 1925
photo-history-person-market-baker|Pekař · kolem 1450|Пекар · бл. 1450|Boulanger · vers 1450|Bäcker · um 1450|Panadero · hacia 1450|Pekár · okolo 1450|Panettiere · intorno al 1450
photo-history-person-market-seamstress|Švadlena · kolem 1450|Швачка · бл. 1450|Couturière · vers 1450|Näherin · um 1450|Costurera · hacia 1450|Krajčírka · okolo 1450|Sarta · intorno al 1450
photo-history-person-street-conductor|Průvodčí v tramvaji · kolem 1900|Кондуктор трамвая · бл. 1900|Receveur de tramway · vers 1900|Straßenbahnschaffner · um 1900|Revisor de tranvía · hacia 1900|Sprievodca v električke · okolo 1900|Bigliettaio del tram · intorno al 1900
photo-history-person-street-porter|Nosič zavazadel · kolem 1900|Носій багажу · бл. 1900|Porteur de bagages · vers 1900|Gepäckträger · um 1900|Mozo de equipajes · hacia 1900|Nosič batožiny · okolo 1900|Facchino con bagagli · intorno al 1900
photo-history-person-classroom-teacher-man|Učitel se zápisníkem · kolem 1925|Учитель із записником · бл. 1925|Instituteur avec un carnet · vers 1925|Lehrer mit Notizbuch · um 1925|Maestro con cuaderno · hacia 1925|Učiteľ so zápisníkom · okolo 1925|Maestro con taccuino · intorno al 1925
photo-history-person-classroom-caretaker|Školnice · kolem 1925|Шкільна доглядачка · бл. 1925|Gardienne de l’école · vers 1925|Schulhausmeisterin · um 1925|Conserje de la escuela · hacia 1925|Školníčka · okolo 1925|Custode della scuola · intorno al 1925
photo-history-person-market-apprentice|Učeň · kolem 1450|Підмайстер · бл. 1450|Apprenti · vers 1450|Lehrling · um 1450|Aprendiz · hacia 1450|Učeň · okolo 1450|Apprendista · intorno al 1450
photo-history-person-market-musician|Loutnista · kolem 1450|Лютніст · бл. 1450|Joueur de luth · vers 1450|Lautenspieler · um 1450|Laudista · hacia 1450|Lutnista · okolo 1450|Suonatore di liuto · intorno al 1450
photo-history-person-street-photographer|Fotograf · kolem 1900|Фотограф · бл. 1900|Photographe · vers 1900|Fotograf · um 1900|Fotógrafo · hacia 1900|Fotograf · okolo 1900|Fotografo · intorno al 1900
photo-history-person-street-shopkeeper|Obchodnice s balíčkem · kolem 1900|Крамарка з пакунком · бл. 1900|Commerçante avec un colis · vers 1900|Ladeninhaberin mit einem Paket · um 1900|Comerciante con un paquete · hacia 1900|Predavačka s balíčkom · okolo 1900|Negoziante con un pacco · intorno al 1900
photo-history-person-classroom-girl-reading|Školačka s otevřenou knihou · kolem 1925|Школярка з розгорнутою книжкою · бл. 1925|Écolière qui lit · vers 1925|Lesende Schülerin · um 1925|Escolar leyendo · hacia 1925|Školáčka s otvorenou knihou · okolo 1925|Scolara con libro aperto · intorno al 1925
photo-history-person-classroom-boy-books|Školák se svazkem knih · kolem 1925|Школяр зі стосом книжок · бл. 1925|Écolier avec des livres · vers 1925|Schüler mit Büchern · um 1925|Escolar con libros · hacia 1925|Školák so zväzkom kníh · okolo 1925|Scolaro con una pila di libri · intorno al 1925
@Historical objects|Dobové předměty|Історичні предмети|Objets d’époque|Historische Gegenstände|Objetos de época|Dobové predmety|Oggetti d’epoca
photo-history-bucket|Dřevěné vědro|Дерев’яне відро|Seau en bois|Holzeimer|Cubo de madera|Drevené vedro|Secchio di legno
photo-history-wicker-basket|Proutěný koš|Плетений кошик|Panier en osier|Weidenkorb|Cesta de mimbre|Prútený kôš|Cesto di vimini
photo-history-wagon-wheel|Dřevěné kolo od vozu|Дерев’яне колесо від воза|Roue de chariot en bois|Hölzernes Wagenrad|Rueda de carro de madera|Drevené koleso z voza|Ruota di legno da carro
photo-history-jug|Hliněný džbán|Глиняний глечик|Cruche en terre cuite|Tonkrug|Jarra de barro|Hlinený džbán|Brocca di terracotta
photo-history-book|Kniha s kovovými sponami|Книга з металевими застібками|Livre à fermoirs|Buch mit Metallschließen|Libro con cierres|Kniha s kovovými sponami|Libro con fermagli di metallo
photo-history-canvas|Složené plátno|Складене полотно|Toile pliée|Gefaltetes Tuch|Lona doblada|Poskladané plátno|Tela piegata
photo-history-scale|Rovnoramenné váhy|Рівноплечі терези|Balance à deux plateaux|Balkenwaage|Balanza de dos platos|Rovnoramenné váhy|Bilancia a due piatti
photo-history-grain-scoop|Dřevěná naběračka|Дерев’яний совок|Pelle à grain en bois|Hölzerne Getreideschaufel|Pala de madera para grano|Drevená naberačka|Paletta di legno per il grano
photo-history-chest|Dřevěná truhla|Дерев’яна скриня|Coffre en bois|Holztruhe|Arcón de madera|Drevená truhlica|Baule di legno
photo-history-bowl|Dřevěná mísa|Дерев’яна миска|Bol en bois|Holzschale|Cuenco de madera|Drevená misa|Ciotola di legno
photo-history-cap|Bekovka|Кепка|Casquette plate|Schiebermütze|Boina con visera|Bekovka|Coppola
photo-history-street-lantern|Dobová pouliční lucerna|Старовинний вуличний ліхтар|Réverbère ancien|Historische Straßenlaterne|Farol antiguo|Dobový pouličný lampáš|Lampione d’epoca
photo-history-pram|Dobový kočárek|Старовинна дитяча коляска|Landau ancien|Historischer Kinderwagen|Cochecito antiguo|Dobový kočík|Carrozzina d’epoca
photo-history-suitcase|Kožený kufr|Шкіряна валіза|Valise en cuir|Lederkoffer|Maleta de cuero|Kožený kufor|Valigia di cuoio
photo-history-telephone|Dobový telefon|Старовинний телефон|Téléphone ancien|Historisches Telefon|Teléfono antiguo|Dobový telefón|Telefono d’epoca
photo-history-slate|Břidlicová školní tabulka|Грифельна дошка для письма|Ardoise d’écolier|Schiefertafel|Pizarra escolar de mano|Bridlicová školská tabuľka|Lavagnetta scolastica di ardesia
photo-history-ink|Pero a kalamář|Перо й чорнильниця|Porte-plume et encrier|Federhalter und Tintenfass|Plumilla y tintero|Pero a kalamár|Pennino e calamaio
photo-history-abacus|Školní počítadlo|Шкільна рахівниця|Boulier d’écolier|Schulrechenrahmen|Ábaco escolar|Školské počítadlo|Abaco scolastico
photo-history-desk|Dobová školní lavice|Старовинна шкільна парта|Pupitre d’écolier ancien|Historische Schulbank|Pupitre antiguo con banco|Dobová školská lavica|Banco di scuola d’epoca
photo-history-satchel|Kožená školní aktovka|Шкіряний шкільний ранець|Cartable en cuir|Lederschulranzen|Cartera escolar de cuero|Kožená školská aktovka|Cartella di cuoio
@Nature & ecosystems|Příroda a ekosystémy|Природа й екосистеми|Nature et écosystèmes|Natur und Ökosysteme|Naturaleza y ecosistemas|Príroda a ekosystémy|Natura ed ecosistemi
photo-bio-water-lily|Leknín|Латаття|Nénuphar|Seerose|Nenúfar|Lekno|Ninfea
photo-bio-cattails|Orobinec|Рогіз|Massette|Rohrkolben|Espadaña|Pálka|Tifa
photo-bio-duckweed|Okřehek|Ряска|Lentilles d’eau|Wasserlinsen|Lenteja de agua|Žaburinka|Lenticchia d’acqua
photo-bio-pond-snail|Vodní plž|Водяний равлик|Escargot d’eau douce|Wasserschnecke|Caracol de agua dulce|Vodný ulitník|Chiocciola d’acqua dolce
photo-bio-dragonfly|Vážka|Бабка|Libellule|Libelle|Libélula|Vážka|Libellula
photo-bio-tadpole|Pulec|Пуголовок|Têtard|Kaulquappe|Renacuajo|Žubrienka|Girino
photo-bio-freshwater-fish|Sladkovodní ryba|Прісноводна риба|Poisson d’eau douce|Süßwasserfisch|Pez de agua dulce|Sladkovodná ryba|Pesce d’acqua dolce
photo-bio-crayfish|Rak|Річковий рак|Écrevisse|Flusskrebs|Cangrejo de río|Rak|Gambero di fiume
photo-bio-oak-leaf|Dubový list|Дубовий листок|Feuille de chêne|Eichenblatt|Hoja de roble|Dubový list|Foglia di quercia
photo-bio-acorn|Žalud|Жолудь|Gland|Eichel|Bellota|Žaluď|Ghianda
photo-bio-pine-cone|Borová šiška|Соснова шишка|Pomme de pin|Kiefernzapfen|Piña de pino|Borovicová šiška|Pigna
photo-bio-moss|Mech|Мох|Mousse|Moos|Musgo|Mach|Muschio
photo-bio-fern|List kapradiny|Листок папороті|Fronde de fougère|Farnwedel|Fronda de helecho|List paprade|Fronda di felce
photo-bio-mushroom|Hřib|Боровик|Bolet|Röhrling|Boleto|Hríb|Boleto
photo-bio-earthworm|Žížala|Дощовий черв’як|Ver de terre|Regenwurm|Lombriz de tierra|Dážďovka|Lombrico
photo-bio-germinating-seed|Klíčící semeno|Проростаюча насінина|Graine en germination|Keimender Samen|Semilla germinando|Klíčiace semeno|Seme che germoglia
photo-bio-dandelion|Pampeliška|Кульбаба|Pissenlit|Löwenzahn|Diente de león|Púpava|Tarassaco
photo-bio-ladybird|Beruška|Сонечко|Coccinelle|Marienkäfer|Mariquita|Lienka|Coccinella
photo-bio-bumblebee|Čmelák|Джміль|Bourdon|Hummel|Abejorro|Čmeľ|Bombo
photo-bio-daisy|Sedmikráska|Стокротка|Pâquerette|Gänseblümchen|Margarita|Sedmokráska|Pratolina
@At the doctor’s|U lékaře|У лікаря|Chez le médecin|Beim Arzt|En la consulta médica|U lekára|Dal medico
photo-clinic-stethoscope|Fonendoskop|Стетоскоп|Stéthoscope|Stethoskop|Estetoscopio|Fonendoskop|Fonendoscopio
photo-clinic-thermometer|Digitální teploměr|Цифровий термометр|Thermomètre numérique|Digitales Thermometer|Termómetro digital|Digitálny teplomer|Termometro digitale
photo-clinic-blood-pressure|Tlakoměr|Тонометр|Tensiomètre|Blutdruckmessgerät|Tensiómetro|Tlakomer|Misuratore di pressione
photo-clinic-oximeter|Pulzní oxymetr na prst|Пальцевий пульсоксиметр|Oxymètre de pouls au doigt|Finger-Pulsoximeter|Pulsioxímetro de dedo|Prstový pulzný oxymeter|Pulsossimetro da dito
photo-clinic-otoscope|Otoskop (na vyšetření ucha)|Отоскоп|Otoscope|Otoskop|Otoscopio|Otoskop (na vyšetrenie ucha)|Otoscopio
photo-clinic-tongue-depressor|Dřevěná špátle|Шпатель для язика|Abaisse-langue en bois|Holz-Zungenspatel|Bajalenguas de madera|Drevená špachtľa|Abbassalingua di legno
photo-clinic-reflex-hammer|Reflexní kladívko|Рефлекторний молоточок|Marteau à réflexes|Reflexhammer|Martillo de reflejos|Reflexné kladivko|Martelletto per riflessi
photo-clinic-tape|Měřicí páska|Вимірювальна стрічка|Ruban à mesurer|Maßband|Cinta métrica|Meracie pásmo|Metro a nastro
photo-clinic-scales|Osobní váha|Медичні ваги|Balance médicale|Personenwaage|Báscula médica|Osobná váha|Bilancia pesapersone
photo-clinic-clipboard|Desky s papírem a tužkou|Планшет із папером та олівцем|Porte-bloc avec papier et crayon|Klemmbrett mit Papier und Stift|Portapapeles con papel y lápiz|Podložka s papierom a ceruzkou|Portablocco con foglio e matita
photo-clinic-mask|Rouška|Медична маска|Masque chirurgical|Medizinische Maske|Mascarilla quirúrgica|Rúško|Mascherina chirurgica
photo-clinic-gloves|Vyšetřovací rukavice|Медичні рукавички|Gants d’examen|Untersuchungshandschuhe|Guantes de exploración|Vyšetrovacie rukavice|Guanti da visita
photo-clinic-gauze|Gázové obinadlo|Марлевий бинт|Bande de gaze|Mullbinde|Venda de gasa|Gázový obväz|Benda di garza
photo-clinic-plaster|Náplast|Пластир|Pansement adhésif|Pflaster|Tirita|Náplasť|Cerotto
photo-clinic-kit|Lékárnička|Аптечка|Trousse de premiers secours|Erste-Hilfe-Kasten|Botiquín|Lekárnička|Kit di primo soccorso
photo-clinic-sanitizer|Dezinfekce na ruce|Антисептик для рук|Gel désinfectant pour les mains|Händedesinfektionsmittel|Gel desinfectante de manos|Dezinfekcia na ruky|Gel igienizzante per le mani
photo-clinic-person-doctor|Lékařka|Лікарка|Médecin|Ärztin|Médica|Lekárka|Medica
photo-clinic-person-nurse|Zdravotní bratr|Медбрат|Infirmier|Krankenpfleger|Enfermero|Zdravotný brat|Infermiere
photo-clinic-person-child|Dítě na vyšetření|Дитина на огляді|Enfant en consultation|Kind bei der Untersuchung|Paciente infantil|Dieťa na vyšetrení|Bambino durante la visita
photo-clinic-person-parent|Rodič jako doprovod|Батько, який супроводжує дитину|Parent accompagnant|Begleitender Elternteil|Padre acompañante|Sprevádzajúci rodič|Genitore accompagnatore
@Health & wellbeing|Zdraví a pohoda|Здоров’я й добробут|Santé et bien-être|Gesundheit und Wohlbefinden|Salud y bienestar|Zdravie a pohoda|Salute e benessere
photo-wellbeing-water-bottle|Láhev s vodou|Пляшка з водою|Gourde d’eau|Wasserflasche|Botella de agua|Fľaša s vodou|Borraccia d’acqua
photo-wellbeing-pillow|Polštář|Подушка|Oreiller|Kissen|Almohada|Vankúš|Cuscino
photo-wellbeing-alarm-clock|Budík|Будильник|Réveil|Wecker|Despertador|Budík|Sveglia
photo-wellbeing-blanket|Složená deka|Складена ковдра|Couverture pliée|Gefaltete Decke|Manta doblada|Poskladaná deka|Coperta piegata
photo-wellbeing-sleep-mask|Maska na spaní|Маска для сну|Masque de sommeil|Schlafmaske|Antifaz para dormir|Maska na spanie|Mascherina per dormire
photo-wellbeing-soap|Tuhé mýdlo|Брускове мило|Savon solide|Stück Seife|Pastilla de jabón|Tuhé mydlo|Saponetta
photo-wellbeing-toothbrush-set|Zubní kartáček a pasta|Зубна щітка й паста|Brosse à dents et dentifrice|Zahnbürste und Zahnpasta|Cepillo y pasta de dientes|Zubná kefka a pasta|Spazzolino e dentifricio
photo-wellbeing-hand-towel|Ručník na ruce|Рушник для рук|Essuie-mains|Handtuch|Toalla de manos|Uterák na ruky|Asciugamano per le mani
photo-wellbeing-tissues|Krabička kapesníků|Коробка серветок|Boîte de mouchoirs|Taschentuchbox|Caja de pañuelos|Škatuľka s vreckovkami|Scatola di fazzoletti
photo-wellbeing-liquid-soap|Tekuté mýdlo s pumpičkou|Рідке мило з дозатором|Savon liquide à pompe|Flüssigseife mit Spender|Jabón líquido con dispensador|Tekuté mydlo s pumpičkou|Sapone liquido con dosatore
photo-wellbeing-trainers|Běžecké boty|Бігові кросівки|Chaussures de course|Laufschuhe|Zapatillas para correr|Bežecké topánky|Scarpe da corsa
photo-wellbeing-exercise-mat|Podložka na cvičení|Килимок для вправ|Tapis de sport|Gymnastikmatte|Esterilla de ejercicio|Podložka na cvičenie|Tappetino per esercizi
photo-wellbeing-jump-rope|Švihadlo|Скакалка|Corde à sauter|Springseil|Cuerda para saltar|Švihadlo|Corda per saltare
photo-wellbeing-american-football|Míč na americký fotbal|М’яч для американського футболу|Ballon de football américain|Football für American Football|Balón de fútbol americano|Lopta na americký futbal|Pallone da football americano
photo-wellbeing-helmet|Cyklistická helma|Велосипедний шолом|Casque de vélo|Fahrradhelm|Casco de bicicleta|Cyklistická prilba|Casco da bicicletta
photo-wellbeing-book|Rozevřená kniha|Розгорнута книжка|Livre ouvert|Aufgeschlagenes Buch|Libro abierto|Otvorená kniha|Libro aperto
photo-wellbeing-board-game|Desková hra|Настільна гра|Jeu de société|Brettspiel|Juego de mesa|Stolová hra|Gioco da tavolo
photo-wellbeing-ear-defenders|Chrániče sluchu|Протишумні навушники|Casque antibruit|Gehörschutz|Orejeras antirruido|Chrániče sluchu|Cuffie antirumore
photo-wellbeing-phone|Chytrý telefon|Смартфон|Smartphone|Smartphone|Teléfono inteligente|Smartfón|Smartphone
photo-wellbeing-wheelchair|Mechanický vozík|Механічне крісло колісне|Fauteuil roulant manuel|Manueller Rollstuhl|Silla de ruedas manual|Mechanický vozík|Sedia a rotelle manuale
@Jobs|Povolání|Професії|Métiers|Berufe|Profesiones|Povolania|Professioni
photo-job-firefighter|Hasička|Пожежниця|Pompière|Feuerwehrfrau|Bombera|Hasička|Vigile del fuoco
photo-job-nurse|Zdravotní bratr|Медбрат|Infirmier|Krankenpfleger|Enfermero|Zdravotný brat|Infermiere
photo-job-doctor|Lékařka|Лікарка|Médecin|Ärztin|Médica|Lekárka|Medica
photo-job-teacher|Učitel|Учитель|Professeur des écoles|Grundschullehrer|Maestro de primaria|Učiteľ|Maestro
photo-job-railway-dispatcher|Výpravčí|Чергова по станції|Agente de circulation ferroviaire|Fahrdienstleiterin|Agente de circulación ferroviaria|Výpravca|Addetta alla circolazione ferroviaria
photo-job-baker|Pekař|Пекар|Boulanger|Bäcker|Panadero|Pekár|Panettiere
photo-job-chef|Kuchařka|Кухарка|Cuisinière|Köchin|Cocinera|Kuchárka|Cuoca
photo-job-postal-worker|Pošťák|Листоноша|Facteur|Postbote|Cartero|Poštár|Postino
photo-job-plumber|Instalatérka|Сантехнікиня|Plombière|Installateurin|Fontanera|Inštalatérka|Idraulica
photo-job-librarian|Knihovnice|Бібліотекарка|Bibliothécaire|Bibliothekarin|Bibliotecaria|Knihovníčka|Bibliotecaria
photo-job-photographer|Fotografka|Фотографка|Photographe|Fotografin|Fotógrafa|Fotografka|Fotografa
photo-job-gardener|Zahradník|Садівник|Jardinier|Gärtner|Jardinero|Záhradník|Giardiniere
photo-job-cycle-mechanic|Opravářka kol|Майстриня з ремонту велосипедів|Mécanicienne vélo|Fahrradmechanikerin|Mecánica de bicicletas|Opravárka bicyklov|Meccanica di biciclette
photo-job-hairdresser|Kadeřník|Перукар|Coiffeur|Friseur|Peluquero|Kaderník|Parrucchiere
photo-job-electrician|Elektrikářka|Електрикиня|Électricienne|Elektrikerin|Electricista|Elektrikárka|Elettricista
photo-job-bus-driver|Řidič autobusu|Водій автобуса|Conducteur de bus|Busfahrer|Conductor de autobús|Vodič autobusu|Autista di autobus
photo-job-shop-assistant|Prodavačka|Продавчиня|Vendeuse|Verkäuferin|Dependienta|Predavačka|Commessa
photo-job-vet|Veterinář|Ветеринар|Vétérinaire|Tierarzt|Veterinario|Veterinár|Veterinario
photo-job-builder|Stavební dělnice|Будівельниця|Ouvrière du bâtiment|Bauarbeiterin|Trabajadora de la construcción|Stavebná robotníčka|Operaia edile
photo-job-musician|Hudebník|Музикант|Musicien|Musiker|Músico|Hudobník|Musicista
photo-job-auto-mechanic|Automechanik|Автомеханік|Mécanicien automobile|Automechaniker|Mecánico de coches|Automechanik|Meccanico d’auto
photo-job-scientist|Vědec|Науковець|Scientifique|Wissenschaftler|Científico|Vedec|Scienziato
photo-job-hospital-nurse|Zdravotní sestra|Медсестра|Infirmière|Krankenpflegerin|Enfermera|Zdravotná sestra|Infermiera
@Freshwater fish|Sladkovodní ryby|Прісноводні риби|Poissons d’eau douce|Süßwasserfische|Peces de agua dulce|Sladkovodné ryby|Pesci d’acqua dolce
photo-fish-common-carp|Kapr obecný|Короп звичайний|Carpe commune|Karpfen|Carpa común|Kapor rybničný|Carpa comune
photo-fish-northern-pike|Štika obecná|Щука звичайна|Grand brochet|Hecht|Lucio europeo|Šťuka severná|Luccio
photo-fish-wels-catfish|Sumec velký|Сом європейський|Silure glane|Europäischer Wels|Siluro europeo|Sumec veľký|Siluro
photo-fish-european-perch|Okoun říční|Окунь звичайний|Perche commune|Flussbarsch|Perca europea|Ostriež zelenkavý|Persico reale
photo-fish-zander|Candát obecný|Судак звичайний|Sandre|Zander|Lucioperca|Zubáč veľkoústy|Lucioperca
photo-fish-tench|Lín obecný|Лин звичайний|Tanche|Schleie|Tenca|Lieň sliznatý|Tinca
photo-fish-european-eel|Úhoř říční|Вугор європейський|Anguille européenne|Europäischer Aal|Anguila europea|Úhor európsky|Anguilla europea
photo-fish-common-bream|Cejn velký|Лящ звичайний|Brème commune|Brachse|Brema común|Pleskáč vysoký|Abramide
photo-fish-common-roach|Plotice obecná|Плітка звичайна|Gardon commun|Rotauge|Rutilo|Plotica červenooká|Rutilo
photo-fish-common-rudd|Perlín ostrobřichý|Краснопірка звичайна|Rotengle|Rotfeder|Escardinio|Červenica ostrobruchá|Scardola europea
photo-fish-brown-trout|Pstruh obecný|Форель струмкова|Truite commune|Bachforelle|Trucha común|Pstruh potočný|Trota fario
photo-fish-rainbow-trout|Pstruh duhový|Форель райдужна|Truite arc-en-ciel|Regenbogenforelle|Trucha arcoíris|Pstruh dúhový|Trota iridea
photo-fish-grayling|Lipan podhorní|Харіус європейський|Ombre commun|Europäische Äsche|Tímalo europeo|Lipeň tymiánový|Temolo
photo-fish-barbel|Parma obecná|Марена звичайна|Barbeau fluviatile|Flussbarbe|Barbo común europeo|Mrena severná|Barbo europeo
photo-fish-chub|Jelec tloušť|Головень європейський|Chevesne|Döbel|Cacho europeo|Jalec hlavatý|Cavedano europeo
photo-fish-bullhead|Vranka obecná|Бабець європейський|Chabot commun|Groppe|Cavilat|Hlaváč bieloplutvý|Scazzone
photo-fish-burbot|Mník jednovousý|Минь річковий|Lotte de rivière|Quappe|Lota|Mieň sladkovodný|Bottatrice
photo-fish-crucian-carp|Karas obecný|Карась звичайний|Carassin commun|Karausche|Carpín cruciano|Karas zlatistý|Carassio comune
photo-fish-bitterling|Hořavka duhová|Гірчак європейський|Bouvière|Europäischer Bitterling|Amarguillo europeo|Lopatka dúhová|Rodeo amaro
photo-fish-stickleback|Koljuška tříostná|Колючка триголкова|Épinoche à trois épines|Dreistachliger Stichling|Espinoso|Pichľavka siná|Spinarello a tre spine
@Marine animals|Mořští živočichové|Морські тварини|Animaux marins|Meerestiere|Animales marinos|Morské živočíchy|Animali marini
photo-sea-shark|Žralok|Акула|Requin|Hai|Tiburón|Žralok|Squalo
photo-sea-ray|Trnucha|Хвостокол|Raie pastenague|Stechrochen|Raya látigo|Raja|Pastinaca
photo-sea-cod|Treska|Тріска|Morue|Kabeljau|Bacalao|Treska|Merluzzo
photo-sea-clownfish|Klaun očkatý|Риба-клоун|Poisson-clown|Clownfisch|Pez payaso|Klaun očkatý|Pesce pagliaccio
photo-sea-seahorse|Mořský koník|Морський коник|Hippocampe|Seepferdchen|Caballito de mar|Morský koník|Cavalluccio marino
photo-sea-tuna|Tuňák|Тунець|Thon|Thunfisch|Atún|Tuniak|Tonno
photo-sea-blue-tang|Bodlok pestrý|Риба-хірург блакитна|Poisson-chirurgien bleu|Paletten-Doktorfisch|Pez cirujano azul|Modrý bodlok (Paracanthurus hepatus)|Pesce chirurgo blu
photo-sea-moray|Muréna|Мурена|Murène|Muräne|Morena|Muréna|Murena
photo-sea-mackerel|Makrela|Скумбрія|Maquereau|Makrele|Caballa|Makrela|Sgombro
photo-sea-lionfish|Perutýn|Крилатка|Poisson-lion|Feuerfisch|Pez león|Perutín|Pesce leone
photo-sea-dolphin|Delfín|Дельфін|Dauphin|Delfin|Delfín|Delfín|Delfino
photo-sea-humpback-whale|Keporkak|Горбатий кит|Baleine à bosse|Buckelwal|Ballena jorobada|Vráskavec dlhoplutvý|Megattera
photo-sea-seal|Tuleň|Тюлень|Phoque|Seehund|Foca|Tuleň|Foca
photo-sea-turtle|Mořská želva|Морська черепаха|Tortue marine|Meeresschildkröte|Tortuga marina|Morská korytnačka|Tartaruga marina
photo-sea-octopus|Chobotnice|Восьминіг|Pieuvre|Krake|Pulpo|Chobotnica|Polpo
photo-sea-squid|Oliheň|Кальмар|Calmar|Kalmar|Calamar|Kalmár|Calamaro
photo-sea-crab|Krab|Краб|Crabe|Krabbe|Cangrejo|Krab|Granchio
photo-sea-lobster|Humr|Омар|Homard|Hummer|Bogavante|Homár|Astice
photo-sea-jellyfish|Medúza|Медуза|Méduse|Qualle|Medusa|Medúza|Medusa
photo-sea-starfish|Hvězdice|Морська зірка|Étoile de mer|Seestern|Estrella de mar|Hviezdica|Stella marina
@Cells, viruses & genetics|Buňky, viry a genetika|Клітини, віруси й генетика|Cellules, virus et génétique|Zellen, Viren und Genetik|Células, virus y genética|Bunky, vírusy a genetika|Cellule, virus e genetica
photo-cell-human|Lidská buňka (eukaryotická)|Клітина людини (еукаріотична)|Cellule humaine (eucaryote)|Menschliche Zelle (eukaryotisch)|Célula humana (eucariota)|Ľudská bunka (eukaryotická)|Cellula umana (eucariotica)
photo-cell-plant|Rostlinná buňka (eukaryotická)|Рослинна клітина (еукаріотична)|Cellule végétale (eucaryote)|Pflanzenzelle (eukaryotisch)|Célula vegetal (eucariota)|Rastlinná bunka (eukaryotická)|Cellula vegetale (eucariotica)
photo-cell-bacterium|Bakteriální buňka (prokaryotická)|Бактеріальна клітина (прокаріотична)|Cellule bactérienne (procaryote)|Bakterienzelle (prokaryotisch)|Célula bacteriana (procariota)|Bakteriálna bunka (prokaryotická)|Cellula batterica (procariotica)
photo-cell-virus|Obalený virus (schéma)|Вірус з оболонкою (схема)|Virus enveloppé (schéma)|Behülltes Virus (Schema)|Virus con envoltura (esquema)|Obalený vírus (schéma)|Virus con involucro (schema)
photo-cell-phage|Bakteriofág (virus bakterií)|Бактеріофаг (вірус бактерій)|Bactériophage (virus de bactéries)|Bakteriophage (Virus von Bakterien)|Bacteriófago (virus de bacterias)|Bakteriofág (vírus baktérií)|Batteriofago (virus dei batteri)
photo-cell-dna|DNA (dvojitá šroubovice)|ДНК (подвійна спіраль)|ADN (double hélice)|DNA (Doppelhelix)|ADN (doble hélice)|DNA (dvojitá závitnica)|DNA (doppia elica)
photo-cell-rna|RNA (příklad jednoho vlákna)|РНК (приклад одного ланцюга)|ARN (exemple simple brin)|RNA (einzelsträngiges Beispiel)|ARN (ejemplo de cadena sencilla)|RNA (príklad jedného vlákna)|RNA (esempio a singolo filamento)
photo-cell-nucleus|Buněčné jádro|Клітинне ядро|Noyau cellulaire|Zellkern|Núcleo celular|Bunkové jadro|Nucleo cellulare
photo-cell-mito|Mitochondrie|Мітохондрія|Mitochondrie|Mitochondrium|Mitocondria|Mitochondria|Mitocondrio
photo-cell-chloro|Chloroplast|Хлоропласт|Chloroplaste|Chloroplast|Cloroplasto|Chloroplast|Cloroplasto
photo-cell-ribosome|Ribozom|Рибосома|Ribosome|Ribosom|Ribosoma|Ribozóm|Ribosoma
photo-cell-membrane|Buněčná membrána (detail)|Клітинна мембрана (деталь)|Membrane cellulaire (détail)|Zellmembran (Ausschnitt)|Membrana celular (detalle)|Bunková membrána (detail)|Membrana cellulare (dettaglio)
@Human body|Lidské tělo|Тіло людини|Corps humain|Menschlicher Körper|Cuerpo humano|Ľudské telo|Corpo umano
photo-anatomy-body|Lidské tělo (zepředu)|Тіло людини (вигляд спереду)|Corps humain (vue de face)|Menschlicher Körper (Vorderansicht)|Cuerpo humano (vista frontal)|Ľudské telo (spredu)|Corpo umano (vista frontale)
photo-anatomy-skeleton|Lidská kostra (schéma)|Скелет людини (схема)|Squelette humain (schéma)|Menschliches Skelett (Schema)|Esqueleto humano (esquema)|Ľudská kostra (schéma)|Scheletro umano (schema)
photo-anatomy-skull|Lidská lebka (zepředu)|Череп людини (вигляд спереду)|Crâne humain (vue de face)|Menschlicher Schädel (Vorderansicht)|Cráneo humano (vista frontal)|Ľudská lebka (spredu)|Cranio umano (vista frontale)
photo-anatomy-heart|Srdce|Серце|Cœur|Herz|Corazón|Srdce|Cuore
photo-anatomy-lungs|Plíce|Легені|Poumons|Lunge|Pulmones|Pľúca|Polmoni
photo-anatomy-brain|Mozek|Мозок|Cerveau|Gehirn|Cerebro|Mozog|Cervello
photo-anatomy-stomach|Žaludek|Шлунок|Estomac|Magen|Estómago|Žalúdok|Stomaco
photo-anatomy-intestines|Střeva|Кишківник|Intestins|Darm|Intestinos|Črevá|Intestino
photo-anatomy-liver|Játra|Печінка|Foie|Leber|Hígado|Pečeň|Fegato
photo-anatomy-kidneys|Ledviny|Нирки|Reins|Nieren|Riñones|Obličky|Reni
photo-anatomy-eye|Oko|Око|Œil|Auge|Ojo|Oko|Occhio
photo-anatomy-ear|Ušní boltec|Вушна раковина|Pavillon de l’oreille|Ohrmuschel|Pabellón auricular|Ušnica|Padiglione auricolare
photo-anatomy-hand-bones|Kosti ruky|Кістки кисті|Os de la main|Handknochen|Huesos de la mano|Kosti ruky|Ossa della mano
photo-anatomy-spine|Páteř|Хребет|Colonne vertébrale|Wirbelsäule|Columna vertebral|Chrbtica|Colonna vertebrale
photo-anatomy-ribcage|Hrudní koš|Грудна клітка|Cage thoracique|Brustkorb|Caja torácica|Hrudný kôš|Gabbia toracica
photo-anatomy-pelvis|Pánev|Таз|Bassin|Becken|Pelvis|Panva|Bacino
photo-anatomy-femur|Stehenní kost|Стегнова кістка|Fémur|Oberschenkelknochen|Fémur|Stehenná kosť|Femore
photo-anatomy-tooth|Zub|Зуб|Dent|Zahn|Diente|Zub|Dente
photo-anatomy-tongue|Jazyk|Язик|Langue|Zunge|Lengua|Jazyk|Lingua
photo-anatomy-muscle|Kosterní sval (schéma)|Скелетний м’яз (схема)|Muscle squelettique (schéma)|Skelettmuskel (Schema)|Músculo esquelético (esquema)|Kostrový sval (schéma)|Muscolo scheletrico (schema)
@Cartoon characters|Kreslené postavy|Мультперсонажі|Personnages de dessin animé|Zeichentrickfiguren|Personajes animados|Kreslené postavy|Personaggi dei cartoni animati
cast-yellow-sponge|Žlutý houbák|Жовта губка|Éponge jaune|Gelber Schwamm|Esponjita amarilla|Žltý hubkáč|Spugna gialla
cast-grumpy-cuttlefish|Mrzutý sépiák|Буркотлива каракатиця|Seiche grognon|Mürrischer Tintenfisch|Sepia gruñona|Mrzutý sépiak|Seppia brontolona
cast-pink-starfish|Růžový hvězdář|Рожева морська зірка|Étoile de mer rose|Rosa Seestern|Estrella de mar rosa|Ružový hviezdar|Stella marina rosa
cast-sax-girl|Saxofonistka|Саксофоністка|Saxophoniste|Saxofonspielerin|Saxofonista|Saxofonistka|Sassofonista
cast-sax-girl-yellow-hair|Saxofonistka se žlutými vlasy|Саксофоністка з жовтим волоссям|Saxophoniste aux cheveux jaunes|Saxofonspielerin mit gelben Haaren|Saxofonista de pelo amarillo|Saxofonistka so žltými vlasmi|Sassofonista con i capelli gialli
cast-star-baby|Miminko s dudlíkem a žlutými vlásky do hvězdy|Малюк із пустушкою й жовтим волоссям у формі зірки|Bébé à la tétine et aux cheveux jaunes en étoile|Baby mit Schnuller und gelben Haaren in Sternform|Bebé con chupete y pelo amarillo en forma de estrella|Bábätko s cumlíkom a žltými vláskami v tvare hviezdy|Neonato con ciuccio e capelli gialli a stella
cast-greedy-egg|Chamtivé vejce|Жадібне яйце|Œuf cupide|Gieriges Ei|Huevo avaricioso|Chamtivé vajce|Uovo ingordo
cast-skate-boy|Vtipálek na skateboardu|Жартівник на скейтборді|Blagueur en skateboard|Skateboard-Scherzkeks|Bromista en monopatín|Vtipkár na skejtborde|Burlone sullo skateboard
cast-umbrella-detective|Detektivka s deštníkem|Детективка з парасолькою|Détective au parapluie|Detektivin mit Regenschirm|Detective del paraguas|Detektívka s dáždnikom|Detective con l’ombrello
cast-honey-cub|Medvídek s medem|Ведмежа з медом|Ourson au miel|Honigbärchen|Osito de la miel|Medvedík s medom|Orsetto con il miele
cast-rescue-pup|Záchranářské štěně|Цуценя-рятівник|Chiot sauveteur|Rettungswelpe|Cachorro rescatista|Záchranárske šteniatko|Cucciolo soccorritore
cast-sprout-robot|Robot se sazeničkou|Робот із паростком|Robot au planton|Roboter mit Setzling|Robot con un brote|Robot so sadenicou|Robot con una piantina
cast-rocket-alien|Mimozemšťánek s raketou|Інопланетянин із ракетою|Extraterrestre à la fusée|Alien mit Rakete|Extraterrestre con cohete|Mimozemšťan s raketou|Alieno con il razzo
cast-mouse-baker|Myšák pekař|Мишеня-пекар|Souris boulangère|Bäckermaus|Ratón panadero|Myšiak pekár|Topolino panettiere
cast-map-explorer|Průzkumnice s mapou|Дослідниця з мапою|Exploratrice à la carte|Entdeckerin mit Karte|Exploradora con mapa|Prieskumníčka s mapou|Esploratrice con la mappa
cast-apprentice-wizard|Čarodějský učeň|Учень-чарівник|Apprenti sorcier|Zauberlehrling|Aprendiz de mago|Čarodejnícky učeň|Apprendista stregone
cast-ice-skater|Ledová kouzelnice|Крижана чарівниця|Magicienne des glaces|Eiszauberin|Maga del hielo|Ľadová kúzelníčka|Maga del ghiaccio
cast-trail-dragon|Dráček na výletě|Дракончик у поході|Dragon randonneur|Wanderdrache|Dragón excursionista|Dráčik na výlete|Draghetto in escursione
cast-fox-cartographer|Liška kartografka|Лисиця-картографка|Renarde cartographe|Füchsin mit Landkarte|Zorra cartógrafa|Líška kartografka|Volpe cartografa
cast-scooter-inventor|Vynálezkyně koloběžky|Винахідниця самоката|Inventrice de trottinette|Roller-Erfinderin|Inventora del patinete|Vynálezkyňa kolobežky|Inventrice sul monopattino
cast-plumber|Instalatér s klíčem|Сантехнік із ключем|Plombier à la clé|Klempner mit Rohrzange|Fontanero con llave|Inštalatér s kľúčom|Idraulico con una chiave inglese
cast-mail-rabbit|Králičí pošťák|Кролик-листоноша|Lapin facteur|Posthase|Conejo cartero|Zajačí poštár|Coniglio postino
cast-dog-detective|Psí detektiv|Пес-детектив|Chien détective|Detektivhund|Perro detective|Psí detektív|Cane detective
cast-shield-turtle|Želva se štítem|Черепаха зі щитом|Tortue au bouclier|Schildkröte mit Schutzschild|Tortuga con escudo|Korytnačka so štítom|Tartaruga con lo scudo
cast-library-ghost|Duch knihovník|Привид-бібліотекар|Fantôme bibliothécaire|Bibliotheksgeist|Fantasma bibliotecario|Duch knihovník|Fantasma bibliotecario
cast-lantern-bat|Netopýr s lucernou|Кажан із ліхтарем|Chauve-souris à la lanterne|Fledermaus mit Laterne|Murciélago con farol|Netopier s lampášom|Pipistrello con la lanterna
cast-magic-cat|Kocour kouzelník|Кіт-фокусник|Chat magicien|Zauberkater|Gato mago|Kocúr kúzelník|Gatto mago
cast-pirate-girl|Pirátka s mapou pokladu|Піратка з мапою скарбів|Pirate à la carte au trésor|Piratin mit Schatzkarte|Pirata con mapa del tesoro|Pirátka s mapou pokladu|Pirata con la mappa del tesoro
cast-smiling-snowman|Usměvavý sněhulák|Усміхнений сніговик|Bonhomme de neige souriant|Lächelnder Schneemann|Muñeco de nieve sonriente|Usmiaty snehuliak|Pupazzo di neve sorridente
photo-garden-pool|Zahradní bazén|Садовий басейн|Piscine de jardin|Gartenpool|Piscina de jardín|Záhradný bazén|Piscina da giardino
photo-garden-pond|Zahradní jezírko|Садовий ставок|Bassin de jardin|Gartenteich|Estanque de jardín|Záhradné jazierko|Laghetto da giardino
photo-garden-fountain|Zahradní fontána|Садовий фонтан|Fontaine de jardin|Gartenbrunnen|Fuente de jardín|Záhradná fontána|Fontana da giardino
@Musical instruments|Hudební nástroje|Музичні інструменти|Instruments de musique|Musikinstrumente|Instrumentos musicales|Hudobné nástroje|Strumenti musicali
photo-music-guitar|Klasická kytara|Класична гітара|Guitare classique|Klassische Gitarre|Guitarra clásica|Klasická gitara|Chitarra classica
photo-music-ukulele|Ukulele|Укулеле|Ukulélé|Ukulele|Ukelele|Ukulele|Ukulele
photo-music-violin|Housle|Скрипка|Violon|Geige|Violín|Husle|Violino
photo-music-cello|Violončelo|Віолончель|Violoncelle|Cello|Violonchelo|Violončelo|Violoncello
photo-music-harp|Koncertní harfa|Концертна арфа|Harpe de concert|Konzertharfe|Arpa de concierto|Koncertná harfa|Arpa da concerto
photo-music-flute|Příčná flétna|Поперечна флейта|Flûte traversière|Querflöte|Flauta travesera|Priečna flauta|Flauto traverso
photo-music-recorder|Zobcová flétna|Блокфлейта|Flûte à bec|Blockflöte|Flauta dulce|Zobcová flauta|Flauto dolce
photo-music-clarinet|Klarinet|Кларнет|Clarinette|Klarinette|Clarinete|Klarinet|Clarinetto
photo-music-saxophone|Altsaxofon|Альт-саксофон|Saxophone alto|Altsaxofon|Saxofón alto|Altsaxofón|Sassofono contralto
photo-music-bassoon|Fagot|Фагот|Basson|Fagott|Fagot|Fagot|Fagotto
photo-music-trumpet|Trubka|Труба|Trompette|Trompete|Trompeta|Trúbka|Tromba
photo-music-trombone|Pozoun|Тромбон|Trombone|Posaune|Trombón|Trombón|Trombone
photo-music-french-horn|Lesní roh|Валторна|Cor d’harmonie|Waldhorn|Trompa|Lesný roh|Corno francese
photo-music-piano|Pianino|Піаніно|Piano droit|Klavier|Piano vertical|Pianíno|Pianoforte verticale
photo-music-accordion|Akordeon|Акордеон|Accordéon|Akkordeon|Acordeón|Akordeón|Fisarmonica
photo-music-drum-kit|Bicí souprava|Ударна установка|Batterie|Schlagzeug|Batería|Bicia súprava|Batteria
photo-music-xylophone|Xylofon|Ксилофон|Xylophone|Xylofon|Xilófono|Xylofón|Xilofono
photo-music-tambourine|Tamburína|Тамбурин|Tambourin|Tamburin|Pandereta|Tamburína|Tamburello
photo-music-triangle|Triangl|Трикутник|Triangle|Triangel|Triángulo|Triangel|Triangolo
photo-music-maracas|Marakasy|Маракаси|Maracas|Maracas|Maracas|Marakasy|Maracas
@Sports & movement|Sport a pohyb|Спорт і рух|Sport et mouvement|Sport und Bewegung|Deporte y movimiento|Šport a pohyb|Sport e movimento
photo-sport-football|Fotbalový míč|Футбольний м’яч|Ballon de football|Fußball|Balón de fútbol|Futbalová lopta|Pallone da calcio
photo-sport-basketball|Basketbalový míč|Баскетбольний м’яч|Ballon de basket|Basketball|Balón de baloncesto|Basketbalová lopta|Pallone da basket
photo-sport-volleyball|Volejbalový míč|Волейбольний м’яч|Ballon de volley|Volleyball|Balón de voleibol|Volejbalová lopta|Pallone da pallavolo
photo-sport-handball|Míč na házenou|М’яч для гандболу|Ballon de handball|Handball|Balón de balonmano|Hádzanárska lopta|Pallone da pallamano
photo-sport-tennis-ball|Tenisový míček|Тенісний м’яч|Balle de tennis|Tennisball|Pelota de tenis|Tenisová loptička|Pallina da tennis
photo-sport-goal|Fotbalová branka|Футбольні ворота|But de football|Fußballtor|Portería de fútbol|Futbalová bránka|Porta da calcio
photo-sport-hoop|Basketbalový koš|Баскетбольний кошик|Panier de basket|Basketballkorb|Canasta de baloncesto|Basketbalový kôš|Canestro da basket
photo-sport-net|Volejbalová síť|Волейбольна сітка|Filet de volley|Volleyballnetz|Red de voleibol|Volejbalová sieť|Rete da pallavolo
photo-sport-cones|Tréninkové kužely|Тренувальні конуси|Plots d’entraînement|Trainingshütchen|Conos de entrenamiento|Tréningové kužele|Coni da allenamento
photo-sport-relay|Štafetové kolíky|Естафетні палички|Témoins de relais|Staffelstäbe|Testigos de relevos|Štafetové kolíky|Testimoni da staffetta
photo-sport-tennis-racket|Tenisová raketa|Тенісна ракетка|Raquette de tennis|Tennisschläger|Raqueta de tenis|Tenisová raketa|Racchetta da tennis
photo-sport-badminton-racket|Badmintonová raketa|Ракетка для бадмінтону|Raquette de badminton|Badmintonschläger|Raqueta de bádminton|Bedmintonová raketa|Racchetta da badminton
photo-sport-shuttlecock|Badmintonový košíček|Волан|Volant de badminton|Federball|Volante de bádminton|Bedmintonový košík|Volano
photo-sport-table-tennis|Pálka na stolní tenis|Ракетка для настільного тенісу|Raquette de tennis de table|Tischtennisschläger|Pala de tenis de mesa|Raketa na stolný tenis|Racchetta da ping pong
photo-sport-floorball|Florbalová hůl a míček|Ключка й м’яч для флорболу|Crosse et balle de floorball|Floorballschläger und Ball|Palo y pelota de floorball|Florbalová hokejka a loptička|Bastone e pallina da floorball
photo-sport-mat|Žíněnka|Гімнастичний мат|Tapis de gymnastique|Turnmatte|Colchoneta de gimnasia|Žinenka|Materassino da ginnastica
photo-sport-hula-hoops|Obruče|Гімнастичні обручі|Cerceaux|Gymnastikreifen|Aros de gimnasia|Obruče|Cerchi da ginnastica
photo-sport-hurdle|Tréninková překážka|Тренувальний бар’єр|Haie d’entraînement|Trainingshürde|Valla de entrenamiento|Tréningová prekážka|Ostacolo da allenamento
photo-sport-helmet|Cyklistická přilba|Велошолом|Casque de vélo|Fahrradhelm|Casco de ciclismo|Cyklistická prilba|Casco da ciclismo
photo-sport-skate|Brusle na led|Ковзан|Patin à glace|Schlittschuh|Patín de hielo|Korčuľa na ľad|Pattino da ghiaccio
photo-produce-open-pot|Otevřený hrnec|Відкрита каструля|Marmite ouverte|Offener Kochtopf|Olla abierta|Otvorený hrniec|Pentola aperta
@Fruit & vegetables|Ovoce a zelenina|Фрукти й овочі|Fruits et légumes|Obst und Gemüse|Frutas y verduras|Ovocie a zelenina|Frutta e verdura
photo-produce-root-parsley|Kořen petržele|Корінь петрушки|Racine de persil|Petersilienwurzel|Raíz de perejil|Koreň petržlenu|Radice di prezzemolo
photo-produce-leek|Pórek|Цибуля-порей|Poireau|Lauch|Puerro|Pór|Porro
photo-produce-dill|Kopr|Кріп|Aneth|Dill|Eneldo|Kôpor|Aneto
photo-produce-lovage|Libeček|Любисток|Livèche|Liebstöckel|Levístico|Ligurček|Levistico
photo-produce-celeriac|Bulvový celer|Коренева селера|Céleri-rave|Knollensellerie|Apionabo|Zeler buľvový|Sedano rapa
photo-produce-chives|Pažitka|Шніт-цибуля|Ciboulette|Schnittlauch|Cebollino|Pažítka|Erba cipollina
photo-produce-parsley|Petrželová nať|Зелень петрушки|Persil plat|Glatte Petersilie|Perejil de hoja plana|Petržlenová vňať|Prezzemolo a foglia liscia
photo-produce-potato|Brambora|Картоплина|Pomme de terre|Kartoffel|Patata|Zemiak|Patata
photo-produce-onion|Žlutá cibule|Жовта цибуля|Oignon jaune|Gelbe Zwiebel|Cebolla amarilla|Žltá cibuľa|Cipolla dorata
photo-produce-garlic|Palice česneku|Головка часнику|Tête d’ail|Knoblauchknolle|Cabeza de ajo|Hlávka cesnaku|Testa d’aglio
photo-produce-celery|Řapíkatý celer|Стеблова селера|Céleri-branche|Stangensellerie|Apio en rama|Stopkový zeler|Sedano da costa
photo-produce-mango|Mango|Манго|Mangue|Mango|Mango|Mango|Mango
photo-produce-pineapple|Ananas|Ананас|Ananas|Ananas|Piña|Ananás|Ananas
photo-produce-papaya|Papája|Папая|Papaye|Papaya|Papaya|Papája|Papaya
photo-produce-pitahaya|Pitahaya (dračí ovoce)|Пітахая (драконів фрукт)|Pitaya (fruit du dragon)|Pitahaya (Drachenfrucht)|Pitahaya (fruta del dragón)|Pitahaya (dračie ovocie)|Pitaya (frutto del drago)
photo-produce-lychee|Liči|Лічі|Litchi|Litschi|Lichi|Liči|Litchi
photo-produce-aubergine|Lilek|Баклажан|Aubergine|Aubergine|Berenjena|Baklažán|Melanzana
photo-produce-bok-choy|Pak choi|Пак-чой|Pak-choï|Pak Choi|Pak choi|Pak čoi|Pak choi
photo-produce-cassava|Kořen manioku|Корінь маніоку|Racine de manioc|Maniokwurzel|Yuca (raíz de mandioca)|Koreň manioku|Radice di manioca
photo-produce-okra|Okra (ibiškovec)|Бамія (окра)|Gombo (okra)|Okra|Okra (quimbombó)|Okra (ibištek jedlý)|Okra (gombo)
photo-produce-chayote|Čajot|Чайот|Chayote|Chayote|Chayote|Čajot|Chayote
photo-produce-mangosteen|Mangostan|Мангостин|Mangoustan|Mangostan|Mangostán|Mangostan|Mangostano
photo-produce-passion-fruit|Marakuja|Маракуя|Fruit de la passion|Passionsfrucht|Maracuyá|Marakuja|Frutto della passione
photo-produce-kumquat|Kumkvat|Кумкват|Kumquat|Kumquat|Kumquat|Kumkvat|Kumquat
photo-produce-guava|Kvajáva|Гуава|Goyave|Guave|Guayaba|Guava|Guava
photo-produce-starfruit|Karambola|Карамбола|Carambole|Sternfrucht|Carambola|Karambola|Carambola
@Space & astronomy|Vesmír a astronomie|Космос і астрономія|Espace et astronomie|Weltall und Astronomie|Espacio y astronomía|Vesmír a astronómia|Spazio e astronomia
photo-space-sun|Slunce|Сонце|Soleil|Sonne|Sol|Slnko|Sole
photo-space-mercury|Merkur|Меркурій|Mercure|Merkur|Mercurio|Merkúr|Mercurio
photo-space-venus|Venuše|Венера|Vénus|Venus|Venus|Venuša|Venere
photo-space-earth|Země|Земля|Terre|Erde|Tierra|Zem|Terra
photo-space-mars|Mars|Марс|Mars|Mars|Marte|Mars|Marte
photo-space-jupiter|Jupiter|Юпітер|Jupiter|Jupiter|Júpiter|Jupiter|Giove
photo-space-saturn|Saturn|Сатурн|Saturne|Saturn|Saturno|Saturn|Saturno
photo-space-uranus|Uran|Уран|Uranus|Uranus|Urano|Urán|Urano
photo-space-neptune|Neptun|Нептун|Neptune|Neptun|Neptuno|Neptún|Nettuno
photo-space-moon|Měsíc|Місяць|Lune|Mond|Luna|Mesiac|Luna
photo-space-astronaut|Astronaut|Астронавт|Astronaute|Astronaut|Astronauta|Astronaut|Astronauta
photo-space-space-rocket|Vesmírná raketa|Космічна ракета|Fusée spatiale|Weltraumrakete|Cohete espacial|Vesmírna raketa|Razzo spaziale
photo-space-satellite|Umělá družice|Штучний супутник|Satellite artificiel|Künstlicher Satellit|Satélite artificial|Umelá družica|Satellite artificiale
photo-space-rover|Marsovské vozítko|Марсохід|Rover martien|Marsrover|Vehículo explorador marciano|Marsovské vozidlo|Rover marziano
photo-space-telescope|Dalekohled na stativu|Телескоп на штативі|Télescope sur trépied|Teleskop auf Stativ|Telescopio sobre trípode|Ďalekohľad na statíve|Telescopio su treppiede
photo-space-asteroid|Planetka (asteroid)|Астероїд|Astéroïde|Asteroid|Asteroide|Planétka (asteroid)|Asteroide
photo-space-comet|Kometa|Комета|Comète|Komet|Cometa|Kométa|Cometa
photo-space-lander|Přistávací modul na Měsíc|Місячний посадковий модуль|Module lunaire|Mondlandefähre|Módulo lunar|Lunárny pristávací modul|Modulo lunare
photo-space-station|Vesmírná stanice|Космічна станція|Station spatiale|Raumstation|Estación espacial|Vesmírna stanica|Stazione spaziale
photo-space-capsule|Vesmírná kapsle|Космічна капсула|Capsule spatiale|Raumkapsel|Cápsula espacial|Vesmírna kapsula|Capsula spaziale
@Dress a character|Obleč postavu|Одягни персонажа|Habille un personnage|Zieh eine Figur an|Viste a un personaje|Obleč postavu|Vesti un personaggio
dress-boy|Kluk|Хлопчик|Garçon|Junge|Niño|Chlapec|Bambino
dress-girl|Holka|Дівчинка|Fille|Mädchen|Niña|Dievča|Bambina
dress-adult|Dospělá postava|Доросла людина|Adulte|Erwachsene Person|Persona adulta|Dospelá postava|Persona adulta
dress-wheelchair|Postava na vozíku|Людина на кріслі колісному|Personne en fauteuil roulant|Person im Rollstuhl|Persona en silla de ruedas|Postava na vozíku|Persona in sedia a rotelle
dress-bald|Postava bez vlasů|Людина без волосся|Person sans cheveux|Person ohne Haare|Persona sin pelo|Postava bez vlasov|Persona senza capelli
dress-tired|Unavená postava|Втомлена людина|Personne fatiguée|Müde Person|Persona cansada|Unavená postava|Persona stanca
dress-stripe-shirt|Pruhované tričko|Смугаста футболка|T-shirt rayé|Gestreiftes T-Shirt|Camiseta de rayas|Pruhované tričko|Maglietta a righe
dress-flower-shirt|Tričko s květy|Футболка з квітами|T-shirt fleuri|T-Shirt mit Blumenmuster|Camiseta de flores|Tričko s kvetmi|Maglietta a fiori
dress-tshirt|Žluté tričko|Жовта футболка|T-shirt jaune|Gelbes T-Shirt|Camiseta amarilla|Žlté tričko|Maglietta gialla
dress-sweater|Pletený svetr|В’язаний светр|Pull en maille|Strickpullover|Jersey de punto|Pletený sveter|Maglione
dress-hoodie|Mikina s kapucí|Худі|Sweat à capuche|Kapuzensweatshirt|Sudadera con capucha|Mikina s kapucňou|Felpa con cappuccio
dress-denim|Džínová bunda|Джинсова куртка|Veste en jean|Jeansjacke|Chaqueta vaquera|Džínsová bunda|Giacca di jeans
dress-raincoat|Pláštěnka|Дощовик|Imperméable|Regenmantel|Impermeable|Pršiplášť|Impermeabile
dress-winter-coat|Zimní kabát|Зимове пальто|Manteau d’hiver|Wintermantel|Abrigo de invierno|Zimný kabát|Cappotto invernale
dress-vest|Vesta|Жилет|Gilet sans manches|Weste|Chaleco|Vesta|Gilet
dress-beanie|Pletená čepice|В’язана шапка|Bonnet|Strickmütze|Gorro de punto|Pletená čiapka|Berretto di lana
dress-cap|Kšiltovka|Кепка|Casquette|Baseballkappe|Gorra|Šiltovka|Cappellino
dress-scarf|Šála|Шарф|Écharpe|Schal|Bufanda|Šál|Sciarpa
dress-glasses|Brýle|Окуляри|Lunettes|Brille|Gafas|Okuliare|Occhiali
dress-headphones|Chrániče sluchu|Захисні навушники|Casque antibruit|Gehörschutz|Protectores auditivos|Chrániče sluchu|Cuffie antirumore
dress-headband|Čelenka|Обруч для волосся|Bandeau|Haarband|Diadema|Čelenka|Fascia per capelli
dress-bag|Taška přes rameno|Сумка через плече|Sac en bandoulière|Umhängetasche|Bolso bandolera|Taška cez plece|Borsa a tracolla
dress-jeans|Džíny na stojící postavu|Джинси для постаті стоячи|Jean pour une personne debout|Jeans für eine stehende Figur|Vaqueros para una figura de pie|Džínsy na stojacu postavu|Jeans per una figura in piedi
dress-jeans-seated|Džíny na sedící postavu|Джинси для постаті сидячи|Jean pour une personne assise|Jeans für eine sitzende Figur|Vaqueros para una figura sentada|Džínsy na sediacu postavu|Jeans per una figura seduta
dress-shorts|Kraťasy|Шорти|Short|Kurze Hose|Pantalones cortos|Krátke nohavice|Pantaloncini
dress-skirt|Sukně|Спідниця|Jupe|Rock|Falda|Sukňa|Gonna
dress-trainers|Tenisky|Кросівки|Baskets|Turnschuhe|Zapatillas deportivas|Tenisky|Scarpe da ginnastica
dress-cane|Opěrná hůl|Тростина для ходьби|Canne de marche|Gehstock|Bastón de apoyo|Oporná palica|Bastone da passeggio
dress-walker|Chodítko|Ходунки|Déambulateur|Gehgestell|Andador|Chodítko|Deambulatore
dress-blanket|Měkká deka|М’яка ковдра|Couverture douce|Weiche Decke|Manta suave|Mäkká deka|Coperta morbida
@Types of homes|Typy domů a bydlení|Типи житла|Types de logements|Haus- und Wohnformen|Tipos de vivienda|Typy domov a bývania|Tipi di abitazione
photo-housing-cabin|Chata|Дачний будиночок|Cabane de vacances|Ferienhütte|Cabaña|Chata|Casetta di vacanza
photo-housing-country-cottage|Chalupa|Сільський будинок|Maison de campagne|Landhaus|Casa rural|Chalupa|Casa di campagna
photo-housing-log-cabin|Srub|Зруб|Cabane en rondins|Blockhütte|Cabaña de troncos|Zrub|Baita di tronchi
photo-housing-treehouse|Dům na stromě|Будиночок на дереві|Cabane dans un arbre|Baumhaus|Casa en el árbol|Domček na strome|Casa sull’albero
photo-housing-houseboat|Hausbót|Плавучий будинок|Maison flottante|Hausboot|Casa flotante|Hausbót|Casa galleggiante
photo-housing-lighthouse|Maják|Маяк|Phare|Leuchtturm|Faro|Maják|Faro
photo-housing-camper-van|Obytná dodávka|Кемпер|Van aménagé|Campingbus|Furgoneta cámper|Obytná dodávka|Furgone camperizzato
photo-housing-caravan|Obytný přívěs|Житловий причіп|Caravane|Wohnwagen|Caravana|Obytný príves|Roulotte
photo-housing-tent|Stan|Намет|Tente|Zelt|Tienda de campaña|Stan|Tenda da campeggio
photo-housing-yurt|Jurta|Юрта|Yourte|Jurte|Yurta|Jurta|Iurta
photo-housing-a-frame|Chata do áčka|А-подібний будиночок|Chalet en A|A-Haus|Cabaña en forma de A|Chata v tvare A|Baita a forma di A
photo-housing-chalet|Horská chata|Гірське шале|Chalet de montagne|Berghütte|Chalé de montaña|Horská chata|Chalet di montagna
photo-housing-beach-house|Dům u pláže|Будинок біля пляжу|Maison de plage|Strandhaus|Casa de playa|Dom pri pláži|Casa sulla spiaggia
photo-housing-stilt-house|Dům na kůlech|Будинок на палях|Maison sur pilotis|Pfahlhaus|Casa sobre pilotes|Dom na koloch|Casa su palafitte
photo-housing-tiny-house|Minidům|Мінібудинок|Mini-maison|Minihaus|Minicasa|Minidom|Mini casa
photo-housing-bungalow|Bungalov|Бунгало|Bungalow|Bungalow|Bungaló|Bungalov|Bungalow
photo-housing-villa|Vila|Вілла|Villa|Villa|Villa|Vila|Villa
photo-housing-terraced-house|Řadový dům|Рядний будинок|Maison mitoyenne|Reihenhaus|Casa adosada|Radový dom|Casa a schiera
photo-housing-block-of-flats|Bytový dům|Багатоквартирний будинок|Immeuble d’habitation|Mehrfamilienhaus|Bloque de pisos|Bytový dom|Condominio
photo-housing-castle|Hrad|Замок|Château fort|Burg|Castillo|Hrad|Castello
photo-housing-skyscraper|Mrakodrap|Хмарочос|Gratte-ciel|Wolkenkratzer|Rascacielos|Mrakodrap|Grattacielo
`;
const names=new Map(data.trim().split('\n').map(row=>{
 const [key,cs,uk,fr,de,es,sk,it]=row.split('|');return [key,{cs,uk,fr,de,es,sk,it}];
}));
const locale=()=>document.documentElement.lang;
const label=(key,fallback,lang=locale())=>names.get(key)?.[lang]||fallback;
window.ThinkFreelyObjectLocales=Object.freeze({label,locale});
})();
