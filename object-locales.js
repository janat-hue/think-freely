/* Locale-specific display names. Catalogue IDs stay stable in saved projects. */
(()=>{
'use strict';
const data=`
@People|Lidé|Люди|Personnages|Menschen|Personas
person|Postava|Людина|Personnage|Person|Persona
child|Dítě|Дитина|Enfant|Kind|Niño o niña
adult|Dospělý|Дорослий|Adulte|Erwachsene Person|Persona adulta
older-person|Starší člověk|Літня людина|Personne âgée|Ältere Person|Persona mayor
wheelchair-user|Člověk na vozíku|Людина на кріслі колісному|Personne en fauteuil roulant|Person im Rollstuhl|Persona en silla de ruedas
friends|Kamarádi|Друзі|Amis|Freunde|Amigos
family|Rodina|Родина|Famille|Familie|Familia
traveller|Cestovatel|Мандрівник|Voyageur|Reisende Person|Viajero
person-waving|Mávající postava|Людина, що махає рукою|Personne qui salue|Winkende Person|Persona que saluda con la mano
person-running|Běžící postava|Людина, що біжить|Personne qui court|Laufende Person|Persona corriendo
person-sitting|Sedící postava|Людина, що сидить|Personne assise|Sitzende Person|Persona sentada
person-reading|Čtoucí postava|Людина, що читає|Personne qui lit|Lesende Person|Persona leyendo
person-writing|Píšící postava|Людина, що пише|Personne qui écrit|Schreibende Person|Persona escribiendo
person-dancing|Tančící postava|Людина, що танцює|Personne qui danse|Tanzende Person|Persona bailando
person-jumping|Skákající postava|Людина, що стрибає|Personne qui saute|Springende Person|Persona saltando
person-cycling|Cyklista|Велосипедист|Cycliste|Person auf dem Fahrrad|Ciclista
person-skiing|Lyžař|Лижник|Skieur|Person auf Skiern|Esquiador
person-skating|Bruslař|Ковзаняр|Patineur|Person auf Schlittschuhen|Patinador sobre hielo
person-snowboarding|Snowboardista|Сноубордист|Snowboardeur|Person auf dem Snowboard|Persona haciendo snowboard
person-gardening|Zahradník|Садівник|Jardinier|Person bei der Gartenarbeit|Persona trabajando en el jardín
person-umbrella|Postava s deštníkem|Людина з парасолькою|Personne avec un parapluie|Person mit Regenschirm|Persona con paraguas
person-backpack|Postava s batohem|Людина з рюкзаком|Personne avec un sac à dos|Person mit Rucksack|Persona con mochila
person-cooking|Vařící postava|Людина, що готує|Personne qui cuisine|Kochende Person|Persona cocinando
person-playing|Postava s míčem|Людина з м’ячем|Personne avec un ballon|Spielende Person|Persona con un balón
person-musician|Kytarista|Гітарист|Guitariste|Musizierende Person|Guitarrista
person-teacher|Učitel|Учитель|Enseignant|Lehrkraft|Docente
person-doctor|Lékař|Лікар|Médecin|Ärztin oder Arzt|Médico o médica
person-carrying|Postava nesoucí krabici|Людина з коробкою|Personne portant une boîte|Person, die etwas trägt|Persona que lleva una caja
person-cane|Postava s bílou holí|Людина з білою тростиною|Personne avec une canne blanche|Person mit Gehstock|Persona con bastón blanco
person-winter|Postava v zimním oblečení|Людина в зимовому одязі|Personne en tenue d’hiver|Person in Winterkleidung|Persona con ropa de invierno
person-santa|Santa Claus|Санта-Клаус|Père Noël|Weihnachtsmann|Papá Noel
person-angel|Anděl|Ангел|Ange|Engel|Ángel
@Animals|Zvířata|Тварини|Animaux|Tiere|Animales
bird|Pták|Птах|Oiseau|Vogel|Pájaro
dog|Pes|Собака|Chien|Hund|Perro
cat|Kočka|Кіт|Chat|Katze|Gato
fox|Liška|Лисиця|Renard|Fuchs|Zorro
duck|Kachna|Качка|Canard|Ente|Pato
owl|Sova|Сова|Hibou|Eule|Búho
horse|Kůň|Кінь|Cheval|Pferd|Caballo
rabbit|Králík|Кролик|Lapin|Kaninchen|Conejo
butterfly|Motýl|Метелик|Papillon|Schmetterling|Mariposa
fish|Ryba|Риба|Poisson|Fisch|Pez
whale|Velryba|Кит|Baleine|Wal|Ballena
turtle|Želva|Черепаха|Tortue|Schildkröte|Tortuga
@Nature & sky|Příroda a obloha|Природа й небо|Nature et ciel|Natur und Himmel|Naturaleza y cielo
moon|Měsíc|Місяць|Lune|Mond|Luna
tree|Strom|Дерево|Arbre|Baum|Árbol
star|Hvězda|Зірка|Étoile|Stern|Estrella
sun|Slunce|Сонце|Soleil|Sonne|Sol
cloud|Mrak|Хмара|Nuage|Wolke|Nube
rain|Dešťový mrak|Дощова хмара|Nuage de pluie|Regen|Nube de lluvia
snow|Sněhová vločka|Сніжинка|Flocon de neige|Schnee|Copo de nieve
flower|Květina|Квітка|Fleur|Blume|Flor
mushroom|Houba|Гриб|Champignon|Pilz|Seta
leaf|List|Листок|Feuille|Blatt|Hoja
mountain|Hora|Гора|Montagne|Berg|Montaña
wave|Vlna|Хвиля|Vague|Welle|Ola
fire|Oheň|Вогонь|Feu|Feuer|Fuego
rainbow|Duha|Веселка|Arc-en-ciel|Regenbogen|Arcoíris
@Places & transport|Místa a doprava|Місця й транспорт|Lieux et transports|Orte und Verkehr|Lugares y transporte
door|Dveře|Двері|Porte|Tür|Puerta
boat|Loď|Човен|Bateau|Boot|Barco
house|Dům|Будинок|Maison|Haus|Casa
school|Škola|Школа|École|Schule|Escuela
castle|Hrad|Замок|Château|Burg|Castillo
bridge|Most|Міст|Pont|Brücke|Puente
tent|Stan|Намет|Tente|Zelt|Tienda de campaña
car|Auto|Автомобіль|Voiture|Auto|Coche
bicycle|Jízdní kolo|Велосипед|Vélo|Fahrrad|Bicicleta
train|Vlak|Потяг|Train|Zug|Tren
plane|Letadlo|Літак|Avion|Flugzeug|Avión
rocket|Raketa|Ракета|Fusée|Rakete|Cohete
@Everyday things|Věci kolem nás|Повсякденні речі|Objets du quotidien|Alltagsgegenstände|Objetos cotidianos
book|Kniha|Книжка|Livre|Buch|Libro
letter|Dopis|Лист|Lettre|Brief|Carta
key|Klíč|Ключ|Clé|Schlüssel|Llave
umbrella|Deštník|Парасолька|Parapluie|Regenschirm|Paraguas
bag|Batoh|Рюкзак|Sac à dos|Tasche|Mochila
cup|Hrnek|Горнятко|Tasse|Tasse|Taza
chair|Židle|Стілець|Chaise|Stuhl|Silla
clock|Hodiny|Годинник|Horloge|Uhr|Reloj
camera|Fotoaparát|Фотоапарат|Appareil photo|Kamera|Cámara de fotos
guitar|Kytara|Гітара|Guitare|Gitarre|Guitarra
ball|Míč|М’яч|Ballon|Ball|Pelota
gift|Dárek|Подарунок|Cadeau|Geschenk|Regalo
lantern|Lucerna|Ліхтар|Lanterne|Laterne|Farol
compass|Kompas|Компас|Boussole|Kompass|Brújula
telescope|Dalekohled|Телескоп|Télescope|Fernrohr|Telescopio
bottle|Láhev|Пляшка|Bouteille|Flasche|Botella
@Symbols & ideas|Symboly a nápady|Символи й ідеї|Symboles et idées|Symbole und Ideen|Símbolos e ideas
heart|Srdce|Серце|Cœur|Herz|Corazón
question|Otázka|Запитання|Question|Fragezeichen|Signo de interrogación
idea|Nápad|Ідея|Idée|Idee|Idea
peace|Mír|Мир|Paix|Friedenszeichen|Símbolo de la paz
music-note|Nota|Музична нота|Note de musique|Musiknote|Nota musical
spiral|Spirála|Спіраль|Spirale|Spirale|Espiral
puzzle|Dílek skládačky|Деталь пазла|Pièce de puzzle|Puzzleteil|Pieza de puzle
hourglass|Přesýpací hodiny|Пісочний годинник|Sablier|Sanduhr|Reloj de arena
balance|Rovnováha|Рівновага|Équilibre|Waage|Equilibrio
infinity|Nekonečno|Нескінченність|Infini|Unendlichkeit|Infinito
@Home & furniture|Domov a nábytek|Дім і меблі|Maison et mobilier|Zuhause und Möbel|Hogar y muebles
table|Stůl|Стіл|Table|Tisch|Mesa
sofa|Pohovka|Диван|Canapé|Sofa|Sofá
bed|Postel|Ліжко|Lit|Bett|Cama
lamp|Lampa|Лампа|Lampe|Lampe|Lámpara
window|Okno|Вікно|Fenêtre|Fenster|Ventana
mirror|Zrcadlo|Дзеркало|Miroir|Spiegel|Espejo
basket|Košík|Кошик|Panier|Korb|Cesta
plant|Květina v květináči|Рослина в горщику|Plante en pot|Pflanze|Planta en maceta
bath|Vana|Ванна|Baignoire|Badewanne|Bañera
broom|Koště|Мітла|Balai|Besen|Escoba
@School & making|Škola a tvoření|Школа й творчість|École et bricolage|Schule und Basteln|Escuela y manualidades
pencil|Tužka|Олівець|Crayon|Bleistift|Lápiz
pen-object|Pero|Ручка|Stylo|Stift|Bolígrafo
ruler|Pravítko|Лінійка|Règle|Lineal|Regla
scissors|Nůžky|Ножиці|Ciseaux|Schere|Tijeras
notebook-object|Sešit|Зошит|Cahier|Notizbuch|Cuaderno
paintbrush|Štětec|Пензель|Pinceau|Pinsel|Pincel
palette-object|Malířská paleta|Палітра|Palette de peinture|Farbpalette|Paleta de pintura
computer|Počítač|Комп’ютер|Ordinateur|Computer|Ordenador
paperclip|Kancelářská sponka|Скріпка|Trombone|Büroklammer|Clip para papel
magnifier|Lupa|Лупа|Loupe|Lupe|Lupa
@Food & drink|Jídlo a pití|Їжа й напої|Aliments et boissons|Essen und Trinken|Comida y bebida
apple|Jablko|Яблуко|Pomme|Apfel|Manzana
banana|Banán|Банан|Banane|Banane|Plátano
bread|Chléb|Хліб|Pain|Brot|Pan
cheese|Sýr|Сир|Fromage|Käse|Queso
carrot|Mrkev|Морква|Carotte|Karotte|Zanahoria
tomato|Rajče|Помідор|Tomate|Tomate|Tomate
sandwich|Sendvič|Сендвіч|Sandwich|Sandwich|Sándwich
water|Sklenice|Склянка|Verre|Wasser|Vaso
teapot|Konvička na čaj|Чайник|Théière|Teekanne|Tetera
bowl|Miska|Миска|Bol|Schüssel|Cuenco
@Clothes & accessories|Oblečení a doplňky|Одяг і аксесуари|Vêtements et accessoires|Kleidung und Accessoires|Ropa y accesorios
coat|Kabát|Пальто|Manteau|Mantel|Abrigo
shirt|Tričko|Футболка|T-shirt|Hemd|Camiseta
jeans|Džíny|Джинси|Jean|Jeans|Vaqueros
dress|Šaty|Сукня|Robe|Kleid|Vestido
shoe|Bota|Черевик|Chaussure|Schuh|Bota
hat|Klobouk|Капелюх|Chapeau|Hut|Sombrero
cap|Kšiltovka|Кепка|Casquette|Kappe|Gorra con visera
scarf|Šála|Шарф|Écharpe|Schal|Bufanda
gloves|Rukavice|Рукавички|Gants|Handschuhe|Guantes
glasses|Brýle|Окуляри|Lunettes|Brille|Gafas
@Garden & beach|Zahrada a pláž|Сад і пляж|Jardin et plage|Garten und Strand|Jardín y playa
rose|Růže|Троянда|Rose|Rose|Rosa
sunflower|Slunečnice|Соняшник|Tournesol|Sonnenblume|Girasol
cactus|Kaktus|Кактус|Cactus|Kaktus|Cactus
palm|Palma|Пальма|Palmier|Palme|Palmera
seedling|Sazenice|Саджанець|Jeune pousse|Keimling|Brote
rock|Kámen|Камінь|Pierre|Stein|Piedra
shell|Mušle|Мушля|Coquillage|Muschel|Concha
bucket|Kbelík|Відро|Seau|Eimer|Cubo
beach-umbrella|Slunečník|Пляжна парасоля|Parasol|Strandschirm|Sombrilla
kite|Létající drak|Повітряний змій|Cerf-volant|Drachen|Cometa
@Winter|Zima|Зима|Hiver|Winter|Invierno
snowman|Sněhulák|Сніговик|Bonhomme de neige|Schneemann|Muñeco de nieve
snowflake|Sněhová vločka|Сніжинка|Flocon de neige|Schneeflocke|Copo de nieve
snow-cloud|Sněhový mrak|Снігова хмара|Nuage de neige|Schneewolke|Nube de nieve
snowy-mountain|Zasněžená hora|Засніжена гора|Montagne enneigée|Verschneiter Berg|Montaña nevada
skis|Lyže|Лижі|Skis|Skier|Esquís
sledge|Sáňky|Санчата|Luge|Schlitten|Trineo
ice-skate|Brusle|Ковзан|Patin à glace|Schlittschuh|Patín de hielo
hockey|Hokejka|Хокейна ключка|Crosse de hockey|Eishockey|Palo de hockey
winter-hat|Zimní čepice|Зимова шапка|Bonnet d’hiver|Wintermütze|Gorro de invierno
winter-scarf|Šála|Шарф|Écharpe|Winterschal|Bufanda de invierno
winter-gloves|Rukavice|Рукавички|Gants|Winterhandschuhe|Guantes de invierno
winter-coat|Zimní kabát|Зимове пальто|Manteau d’hiver|Wintermantel|Abrigo de invierno
hot-drink|Horký nápoj|Гарячий напій|Boisson chaude|Heißgetränk|Bebida caliente
evergreen|Jehličnatý strom|Вічнозелене дерево|Arbre à feuillage persistant|Immergrüner Baum|Conífera
igloo|Iglú|Іглу|Igloo|Iglu|Iglú
icicles|Rampouchy|Бурульки|Glaçons suspendus|Eiszapfen|Carámbanos
@Spring|Jaro|Весна|Printemps|Frühling|Primavera
spring-tulip|Tulipán|Тюльпан|Tulipe|Tulpe|Tulipán
spring-daffodil|Narcis|Нарцис|Jonquille|Narzisse|Narciso
spring-snowdrop|Sněženka|Підсніжник|Perce-neige|Schneeglöckchen|Campanilla de invierno
spring-blossom|Květ|Цвіт|Fleur printanière|Blüte|Flor de primavera
spring-seedling|Sazenice|Саджанець|Jeune pousse|Keimling|Brote
spring-nest|Hnízdo s vejci|Гніздо з яйцями|Nid avec des œufs|Nest|Nido con huevos
spring-butterfly|Motýl|Метелик|Papillon|Schmetterling|Mariposa
spring-bee|Včela|Бджола|Abeille|Biene|Abeja
spring-ladybird|Beruška|Сонечко|Coccinelle|Marienkäfer|Mariquita
spring-snail|Šnek|Равлик|Escargot|Schnecke|Caracol
spring-rainbow|Duha|Веселка|Arc-en-ciel|Regenbogen|Arcoíris
spring-watering-can|Konev|Лійка|Arrosoir|Gießkanne|Regadera
spring-rain-boots|Holínky|Гумові чоботи|Bottes de pluie|Gummistiefel|Botas de lluvia
@Summer|Léto|Літо|Été|Sommer|Verano
summer-sun|Letní slunce|Літнє сонце|Soleil d’été|Sonne|Sol de verano
summer-parasol|Slunečník|Пляжна парасоля|Parasol|Sonnenschirm|Sombrilla de playa
summer-bucket|Kbelík|Відро|Seau|Strandeimer|Cubo de playa
summer-sandcastle|Hrad z písku|Замок із піску|Château de sable|Sandburg|Castillo de arena
summer-ring|Nafukovací kruh|Надувний круг|Bouée|Schwimmring|Flotador
summer-mask|Potápěčská maska|Маска для пірнання|Masque de plongée|Taucherbrille|Máscara de buceo
summer-swimsuit|Plavky|Купальник|Maillot de bain|Badeanzug|Bañador
summer-sunglasses|Sluneční brýle|Сонцезахисні окуляри|Lunettes de soleil|Sonnenbrille|Gafas de sol
summer-icecream|Zmrzlina|Морозиво|Glace|Eis|Helado
summer-watermelon|Vodní meloun|Кавун|Pastèque|Wassermelone|Sandía
summer-strawberry|Jahoda|Полуниця|Fraise|Erdbeere|Fresa
summer-sunflower|Slunečnice|Соняшник|Tournesol|Sonnenblume|Girasol
summer-shell|Mušle|Мушля|Coquillage|Muschel|Concha de mar
summer-hammock|Houpací síť|Гамак|Hamac|Hängematte|Hamaca
@Autumn|Podzim|Осінь|Automne|Herbst|Otoño
autumn-leaf|Spadaný list|Опалий листок|Feuille morte|Herbstblatt|Hoja caída
autumn-maple|Javorový list|Кленовий листок|Feuille d’érable|Ahornblatt|Hoja de arce
autumn-pumpkin|Dýně|Гарбуз|Citrouille|Kürbis|Calabaza
autumn-acorn|Žalud|Жолудь|Gland|Eichel|Bellota
autumn-chestnut|Kaštan|Каштан|Marron|Kastanie|Castaña
autumn-mushroom|Houba|Гриб|Champignon|Pilz|Seta
autumn-apple|Jablko|Яблуко|Pomme|Apfel|Manzana
autumn-pear|Hruška|Груша|Poire|Birne|Pera
autumn-grapes|Hrozny|Виноград|Raisins|Weintrauben|Uvas
autumn-kite|Létající drak|Повітряний змій|Cerf-volant|Drachen|Cometa
autumn-umbrella|Deštník|Парасолька|Parapluie|Regenschirm|Paraguas
autumn-rain|Dešťový mrak|Дощова хмара|Nuage de pluie|Herbstregen|Nube de lluvia
autumn-basket|Košík s úrodou|Кошик з урожаєм|Panier de récolte|Erntekorb|Cesta con la cosecha
autumn-hedgehog|Ježek|Їжак|Hérisson|Igel|Erizo
@Christmas|Vánoce|Різдво|Noël|Weihnachten|Navidad
christmas-tree|Vánoční stromek|Різдвяна ялинка|Sapin de Noël|Weihnachtsbaum|Árbol de Navidad
christmas-gift|Zabalený dárek|Запакований подарунок|Cadeau emballé|Weihnachtsgeschenk|Regalo envuelto
christmas-ornament|Ozdoba na stromek|Ялинкова прикраса|Décoration de sapin|Christbaumkugel|Adorno para el árbol
christmas-wreath|Adventní věnec|Адвентовий вінок|Couronne de l’Avent|Adventskranz|Corona de Adviento
christmas-candle|Svíčka|Свічка|Bougie|Kerze|Vela
christmas-bell|Zvonek|Дзвіночок|Clochette|Weihnachtsglocke|Campanilla
christmas-star|Vánoční hvězda|Різдвяна зірка|Étoile de Noël|Weihnachtsstern|Estrella de Navidad
christmas-gingerbread|Perníková postavička|Пряникова фігурка|Bonhomme en pain d’épices|Lebkuchen|Muñeco de pan de jengibre
christmas-cookie|Vánoční cukroví|Різдвяне печиво|Biscuit de Noël|Weihnachtsplätzchen|Galleta de Navidad
christmas-stocking|Vánoční punčocha|Різдвяна шкарпетка|Chaussette de Noël|Weihnachtsstrumpf|Calcetín de Navidad
christmas-candy-cane|Cukrová hůlka|Цукрова тростинка|Sucre d’orge|Zuckerstange|Bastón de caramelo
christmas-sleigh|Saně|Сани|Traîneau|Weihnachtsschlitten|Trineo de Navidad
christmas-deer|Jelen|Олень|Cerf|Rentier|Ciervo
christmas-fish|Ryba|Риба|Poisson|Weihnachtskarpfen|Pez
christmas-church|Kostel|Церква|Église|Kirche|Iglesia
christmas-music|Notový zápis|Ноти|Partition|Weihnachtsmusik|Partitura
@Easter|Velikonoce|Великдень|Pâques|Ostern|Pascua
easter-painted-egg|Kraslice|Писанка|Œuf peint|Bemaltes Osterei|Huevo de Pascua pintado
easter-eggs|Zdobená vajíčka|Прикрашені яйця|Œufs décorés|Ostereier|Huevos decorados
easter-basket|Velikonoční košík|Великодній кошик|Panier de Pâques|Osterkorb|Cesta de Pascua
easter-rabbit|Králík|Кролик|Lapin|Osterhase|Conejo de Pascua
easter-chick|Kuře|Курча|Poussin|Küken|Pollito
easter-hatching|Líhnoucí se kuře|Курча, що вилуплюється|Poussin qui éclot|Schlüpfendes Küken|Pollito saliendo del cascarón
easter-lamb|Jehně|Ягня|Agneau|Osterlamm|Cordero
easter-hen|Slepice|Курка|Poule|Henne|Gallina
easter-willow|Kočičky|Вербові котики|Chatons de saule|Weidenzweig|Rama de sauce con amentos
easter-ribbons|Stužky|Стрічки|Rubans|Bunte Bänder|Cintas de colores
easter-whip|Pomlázka|Плетена вербова гілка|Branche de saule tressée|Osterrute|Vara de sauce trenzada
easter-bread|Mazanec|Солодкий великодній хліб|Brioche de Pâques|Osterbrot|Pan dulce de Pascua
easter-daffodil|Narcis|Нарцис|Jonquille|Osterglocke|Narciso
@New Year|Nový rok|Новий рік|Nouvel An|Neujahr|Año Nuevo
newyear-calendar|Kalendář|Календар|Calendrier|Kalender|Calendario
newyear-sunrise|Východ slunce|Схід сонця|Lever du soleil|Sonnenaufgang|Amanecer
newyear-notebook|Sešit|Зошит|Cahier|Notizbuch|Cuaderno
newyear-pencil|Tužka|Олівець|Crayon|Bleistift|Lápiz
newyear-compass|Kompas|Компас|Boussole|Kompass|Brújula
newyear-seedling|Sazenice|Саджанець|Jeune pousse|Keimling|Brote
newyear-door|Dveře|Двері|Porte|Tür|Puerta
newyear-horseshoe|Podkova|Підкова|Fer à cheval|Hufeisen|Herradura
newyear-clover|Čtyřlístek|Чотирилиста конюшина|Trèfle à quatre feuilles|Glücksklee|Trébol de cuatro hojas
newyear-dove|Holubice|Голубка|Colombe|Friedenstaube|Paloma
@New Year's Eve|Silvestr|Переддень Нового року|Réveillon du Nouvel An|Silvester|Nochevieja
eve-fireworks|Ohňostroj|Феєрверк|Feu d’artifice|Feuerwerk|Fuegos artificiales
eve-sparkler|Prskavka|Бенгальський вогник|Cierge magique|Wunderkerze|Bengala
eve-party-popper|Konfetové dělo|Хлопавка|Canon à confettis|Konfettikanone|Cañón de confeti
eve-confetti|Konfety|Конфеті|Confettis|Konfetti|Confeti
eve-balloon|Balónek|Повітряна кулька|Ballon de baudruche|Luftballon|Globo
eve-party-hat|Papírová čepička|Святковий ковпак|Chapeau de fête|Partyhut|Gorro de fiesta
eve-midnight|Hodiny ukazující půlnoc|Годинник на північ|Horloge à minuit|Mitternacht|Reloj que marca la medianoche
eve-drink|Slavnostní nápoj|Святковий напій|Boisson de fête|Getränk|Bebida de fiesta
eve-microphone|Mikrofon|Мікрофон|Microphone|Mikrofon|Micrófono
eve-disco|Diskokoule|Дискокуля|Boule à facettes|Discokugel|Bola de discoteca
@Pond & camping|Rybník a táboření|Ставок і кемпінг|Étang et camping|Teich und Camping|Estanque y campamento
frog|Žába|Жаба|Grenouille|Frosch|Rana
fisher|Rybář|Рибалка|Pêcheur|Angler|Pescador
pond-tent|Kempingový stan|Туристичний намет|Tente de camping|Campingzelt|Tienda de camping
fishing-rod|Rybářský prut|Вудка|Canne à pêche|Angelrute|Caña de pescar
landing-net|Podběrák|Підсак|Épuisette|Kescher|Red para sacar peces
photo-desk|Školní lavice|Шкільна парта|Table d’élève|Schulbank|Pupitre
photo-board|Tabule na stojanu|Дошка на підставці|Tableau sur pieds|Freistehende Tafel|Pizarra con soporte
photo-notebook|Otevřený sešit|Відкритий зошит|Cahier ouvert|Offenes Heft|Cuaderno abierto
photo-backpack|Školní batoh|Шкільний рюкзак|Sac à dos d’école|Schulrucksack|Mochila escolar
photo-sofa|Dvoumístná pohovka|Двомісний диван|Canapé deux places|Zweisitziges Sofa|Sofá de dos plazas
photo-lamp|Stojací lampa|Торшер|Lampadaire|Stehlampe|Lámpara de pie
photo-table|Jídelní stůl|Обідній стіл|Table à manger|Esstisch|Mesa de comedor
photo-mug|Keramický hrnek|Керамічне горнятко|Tasse en céramique|Keramikbecher|Taza de cerámica
photo-bus|Městský autobus|Міський автобус|Bus urbain|Stadtbus|Autobús urbano
photo-bike|Městské kolo|Міський велосипед|Vélo de ville|Stadtrad|Bicicleta urbana
photo-bench|Městská lavička|Міська лавка|Banc public|Parkbank|Banco de calle
photo-crossing|Značka přechodu|Знак пішохідного переходу|Panneau de passage piéton|Verkehrsschild Fußgängerüberweg|Señal de paso de peatones
photo-fox|Liška (celá)|Лисиця (на повний зріст)|Renard (en entier)|Fuchs (Ganzkörper)|Zorro de cuerpo entero
photo-dog|Pes (celý)|Собака (на повний зріст)|Chien (en entier)|Hund (Ganzkörper)|Perro de cuerpo entero
photo-rabbit|Králík (celý)|Кролик (на повний зріст)|Lapin (en entier)|Kaninchen (Ganzkörper)|Conejo de cuerpo entero
photo-duck|Kachna divoká|Крижень|Canard colvert|Stockente|Pato silvestre
photo-school-chair|Školní židle|Шкільний стілець|Chaise d’école|Schulstuhl|Silla escolar
photo-pencil-case|Penál|Пенал|Trousse|Federmäppchen|Estuche escolar
photo-pencil|Tužka|Олівець|Crayon à papier|Bleistift|Lápiz
photo-ruler|Pravítko|Лінійка|Règle|Lineal|Regla
photo-eraser|Guma|Гумка|Gomme|Radiergummi|Goma de borrar
photo-scissors|Školní nůžky|Шкільні ножиці|Ciseaux d’écolier|Schulschere|Tijeras escolares
photo-glue-stick|Lepicí tyčinka|Клей-олівець|Bâton de colle|Klebestift|Pegamento en barra
photo-textbooks|Hromádka učebnic|Стос підручників|Pile de manuels scolaires|Stapel Schulbücher|Pila de libros de texto
photo-ring-binder|Kroužkový pořadač|Папка на кільцях|Classeur à anneaux|Ringordner|Carpeta de anillas
photo-calculator|Kalkulačka|Калькулятор|Calculatrice|Taschenrechner|Calculadora
photo-globe|Glóbus|Глобус|Globe terrestre|Globus|Globo terráqueo
photo-school-clock|Hodiny do třídy|Настінний годинник для класу|Horloge de classe|Wanduhr fürs Klassenzimmer|Reloj del aula
photo-paintbrush|Štětec|Пензель|Pinceau|Malpinsel|Pincel
photo-paint-palette|Malířská paleta|Палітра з фарбами|Palette de peinture|Farbpalette|Paleta de pintura
photo-felt-tip-pen|Fix|Фломастер|Feutre|Filzstift|Rotulador
photo-water-bottle|Láhev na vodu|Пляшка для води|Gourde|Trinkflasche|Botella de agua
photo-single-bed|Jednolůžková postel|Односпальне ліжко|Lit simple|Einzelbett|Cama individual
photo-dining-chair|Jídelní židle|Обідній стілець|Chaise de salle à manger|Esszimmerstuhl|Silla de comedor
photo-bookshelf|Knihovna|Книжкова полиця|Bibliothèque|Bücherregal|Estantería para libros
photo-bedside-cabinet|Noční stolek|Приліжкова тумбочка|Table de chevet|Nachttisch|Mesita de noche
photo-bedside-lamp|Noční lampička|Приліжкова лампа|Lampe de chevet|Nachttischlampe|Lámpara de noche
photo-houseplant|Pokojová rostlina|Кімнатна рослина|Plante d’intérieur|Zimmerpflanze|Planta de interior
photo-laundry-basket|Koš na prádlo|Кошик для білизни|Panier à linge|Wäschekorb|Cesto para la ropa
photo-vacuum|Vysavač|Пилосос|Aspirateur|Staubsauger|Aspiradora
photo-fridge|Lednice|Холодильник|Réfrigérateur|Kühlschrank|Nevera
photo-kettle|Rychlovarná konvice|Електрочайник|Bouilloire électrique|Wasserkocher|Hervidor eléctrico
photo-toaster|Topinkovač|Тостер|Grille-pain|Toaster|Tostadora
photo-dinner-plate|Jídelní talíř|Обідня тарілка|Assiette plate|Essteller|Plato de comida
photo-cooking-pot|Hrnec s poklicí|Каструля з кришкою|Casserole avec couvercle|Kochtopf mit Deckel|Olla con tapa
photo-wall-mirror|Nástěnné zrcadlo|Настінне дзеркало|Miroir mural|Wandspiegel|Espejo de pared
photo-footstool|Podnožka|Підставка для ніг|Repose-pieds|Fußhocker|Reposapiés
photo-woven-rug|Tkaný koberec|Тканий килим|Tapis tissé|Gewebter Teppich|Alfombra tejida
photo-compact-car|Malé auto|Малий автомобіль|Petite voiture|Kleinwagen|Coche pequeño
photo-delivery-van|Dodávka|Фургон для доставки|Camionnette de livraison|Lieferwagen|Furgoneta de reparto
photo-lorry|Nákladní auto|Вантажівка|Camion|Lastwagen|Camión
photo-tram|Tramvaj|Трамвай|Tramway|Straßenbahn|Tranvía
photo-kick-scooter|Koloběžka|Самокат|Trottinette|Tretroller|Patinete
photo-street-bin|Odpadkový koš na ulici|Вуличний смітник|Poubelle de rue|Straßenabfalleimer|Papelera de calle
photo-bus-shelter|Přístřešek na zastávce|Павільйон автобусної зупинки|Abribus|Bushaltestellenhäuschen|Marquesina de autobús
photo-streetlamp|Pouliční lampa|Вуличний ліхтар|Réverbère|Straßenlaterne|Farola
photo-traffic-light|Semafor|Світлофор|Feu de circulation|Ampel|Semáforo
photo-street-clock|Pouliční hodiny|Вуличний годинник|Horloge de rue|Straßenuhr|Reloj de calle
photo-post-box|Poštovní schránka|Поштова скринька|Boîte aux lettres publique|Briefkasten|Buzón de correos
photo-bike-rack|Stojan na kola|Велопарковка|Support à vélos|Fahrradständer|Aparcabicicletas
photo-flower-planter|Květinový truhlík|Вулична клумба в контейнері|Bac à fleurs|Pflanzkübel mit Blumen|Jardinera con flores
photo-road-cone|Dopravní kužel|Дорожній конус|Cône de signalisation|Verkehrskegel|Cono de tráfico
photo-news-kiosk|Novinový stánek|Газетний кіоск|Kiosque à journaux|Zeitungskiosk|Quiosco de prensa
photo-zebra-crossing|Přechod pro chodce|Пішохідний перехід|Passage piéton|Zebrastreifen|Paso de peatones
photo-domestic-cat|Kočka|Кішка|Chat|Katze|Gato
photo-white-horse|Kůň|Кінь|Cheval|Pferd|Caballo blanco
photo-brown-cow|Kráva|Корова|Vache|Kuh|Vaca marrón
photo-white-sheep|Ovce|Вівця|Mouton|Schaf|Oveja blanca
photo-goat|Koza|Коза|Chèvre|Ziege|Cabra
photo-pig|Prase|Свиня|Cochon|Schwein|Cerdo
photo-hen|Slepice|Курка|Poule|Henne|Gallina
photo-goose|Husa|Гуска|Oie|Gans|Ganso
photo-red-squirrel|Veverka|Білка|Écureuil|Eichhörnchen|Ardilla
photo-hedgehog|Ježek|Їжак|Hérisson|Igel|Erizo
photo-roe-deer|Srnec|Козуля|Chevreuil|Reh|Corzo
photo-badger|Jezevec|Борсук|Blaireau|Dachs|Tejón
photo-blackbird|Kos|Чорний дрізд|Merle noir|Amsel|Mirlo
photo-barn-owl|Sova pálená|Сипуха|Chouette effraie|Schleiereule|Lechuza común
photo-otter|Vydra|Видра|Loutre|Fischotter|Nutria
photo-wild-boar|Divoké prase|Дикий кабан|Sanglier|Wildschwein|Jabalí
photo-child-girl-walking|Jdoucí dívka|Дівчинка йде|Fille qui marche|Gehendes Mädchen|Niña caminando
photo-child-boy-walking|Jdoucí chlapec|Хлопчик іде|Garçon qui marche|Gehender Junge|Niño caminando
photo-child-girl-book|Dívka s knihou|Дівчинка з книжкою|Fille avec un livre|Mädchen mit einem Buch|Niña con un libro
photo-child-boy-backpack|Chlapec s batohem|Хлопчик із рюкзаком|Garçon avec un sac à dos|Junge mit Rucksack|Niño con mochila
photo-child-seated-reading|Sedící dítě s knihou|Дитина сидить і читає|Enfant assis qui lit|Sitzendes Kind beim Lesen|Niño sentado leyendo
photo-child-waving|Mávající dítě|Дитина махає рукою|Enfant qui fait signe de la main|Winkendes Kind|Niño saludando con la mano
photo-child-running|Běžící dítě|Дитина біжить|Enfant qui court|Laufendes Kind|Niño corriendo
photo-child-wheelchair|Dítě na vozíku|Дитина в кріслі колісному|Enfant en fauteuil roulant|Kind im Rollstuhl|Niño en silla de ruedas
photo-child-crouching|Dítě v podřepu|Дитина присіла навпочіпки|Enfant accroupi|Hockendes Kind|Niño en cuclillas
photo-child-girl-glasses|Dívka s brýlemi|Дівчинка в окулярах|Fille à lunettes|Mädchen mit Brille|Niña con gafas
photo-child-boy-ball|Chlapec s míčem|Хлопчик із м’ячем|Garçon avec un ballon|Junge mit Ball|Niño con un balón
photo-child-seated-floor|Dítě sedící na zemi|Дитина сидить на підлозі|Enfant assis par terre|Kind, das auf dem Boden sitzt|Niño sentado en el suelo
photo-teen-girl-standing|Dospívající dívka|Дівчина-підліток|Adolescente|Teenagerin|Chica adolescente de pie
photo-teen-boy-glasses|Dospívající chlapec s brýlemi|Хлопець-підліток в окулярах|Adolescent à lunettes|Teenager mit Brille|Chico adolescente con gafas
photo-teen-girl-reading|Dospívající dívka při čtení|Дівчина-підліток читає|Adolescente qui lit|Lesende Teenagerin|Chica adolescente leyendo
photo-teen-boy-backpack|Dospívající chlapec s batohem|Хлопець-підліток із рюкзаком|Adolescent avec un sac à dos|Teenager mit Rucksack|Chico adolescente con mochila
photo-teacher-woman|Učitelka|Учителька|Enseignante|Lehrerin|Profesora
photo-teacher-man|Učitel|Учитель|Enseignant|Lehrer|Profesor
photo-older-woman-bag|Starší žena s taškou|Літня жінка із сумкою|Femme âgée avec un sac|Ältere Frau mit Tasche|Mujer mayor con un bolso
photo-older-man-cane|Starší muž s holí|Літній чоловік із палицею|Homme âgé avec une canne|Älterer Mann mit Gehstock|Hombre mayor con un bastón
photo-wooden-sled|Dřevěné sáňky|Дерев’яні санчата|Luge en bois|Holzschlitten|Trineo de madera
photo-downhill-skis|Sjezdové lyže s hůlkami|Гірські лижі з палицями|Skis alpins et bâtons|Abfahrtsski mit Skistöcken|Esquís alpinos y bastones
photo-winter-boots|Zimní boty|Зимові чоботи|Bottes d’hiver|Winterstiefel|Botas de invierno
photo-snow-shovel|Lopata na sníh|Лопата для снігу|Pelle à neige|Schneeschaufel|Pala quitanieves
photo-snowman|Sněhulák|Сніговик|Bonhomme de neige|Schneemann|Muñeco de nieve
photo-ice-skates|Brusle na led|Ковзани|Patins à glace|Schlittschuhe|Patines de hielo
photo-wool-hat|Vlněná čepice|Вовняна шапка|Bonnet en laine|Wollmütze|Gorro de lana
photo-knitted-mittens|Pletené palčáky|В’язані рукавиці|Moufles tricotées|Gestrickte Fäustlinge|Manoplas de punto
photo-christmas-tree|Vánoční stromek|Різдвяна ялинка|Sapin de Noël|Weihnachtsbaum|Árbol de Navidad
photo-pine-wreath|Vánoční věnec na dveře|Різдвяний вінок на двері|Couronne de Noël pour la porte|Weihnachtlicher Türkranz|Corona de Navidad para la puerta
photo-wrapped-red-gift|Dárek v červeném obalu|Подарунок у червоній обгортці|Cadeau emballé en rouge|Rot verpacktes Geschenk|Regalo envuelto en rojo
photo-glass-bauble|Skleněná vánoční koule|Скляна ялинкова кулька|Boule de Noël en verre|Weihnachtskugel aus Glas|Bola de Navidad de cristal
photo-christmas-cookies|Talíř vánočního cukroví|Тарілка різдвяного печива|Assiette de biscuits de Noël|Teller mit Weihnachtsplätzchen|Plato de galletas navideñas
photo-brass-candle-lantern|Mosazná lucerna se svíčkou|Латунний ліхтар зі свічкою|Lanterne en laiton avec bougie|Messinglaterne mit Kerze|Farol de latón con una vela
photo-christmas-stocking|Vánoční punčocha|Різдвяна панчоха|Chaussette de Noël|Weihnachtsstrumpf|Calcetín de Navidad
photo-gingerbread-house|Perníková chaloupka|Пряниковий будиночок|Maison en pain d’épices|Lebkuchenhaus|Casita de jengibre
photo-easter-egg-basket|Košík s kraslicemi|Кошик із писанками|Panier d’œufs de Pâques|Korb mit Ostereiern|Cesta de huevos de Pascua
photo-painted-easter-egg|Ručně malovaná kraslice|Розписане вручну великоднє яйце|Œuf de Pâques peint à la main|Handbemaltes Osterei|Huevo de Pascua pintado a mano
photo-knitted-easter-chick|Pletené velikonoční kuřátko|В’язане великоднє курчатко|Poussin de Pâques tricoté|Gestricktes Osterküken|Pollito de Pascua de punto
photo-easter-willow-braid|Velikonoční pomlázka|Великодня плетінка з вербових гілочок|Tresse de rameaux de saule de Pâques|Geflochtene Osterrute aus Weidenzweigen|Trenza de Pascua de ramas de sauce
photo-bunch-of-daffodils|Kytice narcisů|Букет нарцисів|Bouquet de jonquilles|Strauß Narzissen|Ramo de narcisos
photo-pussy-willow-vase|Váza s kočičkami|Ваза з вербовими котиками|Vase de branches de saule à chatons|Vase mit Weidenkätzchen|Jarrón con ramas de sauce
photo-easter-sweet-bread|Velikonoční mazanec|Чеська великодня здоба|Brioche tchèque de Pâques|Böhmisches Osterbrot|Pan dulce checo de Pascua
photo-woven-spring-wreath|Pletený jarní věnec|Плетений весняний вінок|Couronne printanière tressée|Geflochtener Frühlingskranz|Corona trenzada de primavera
photo-midnight-clock|Hodiny ukazující půlnoc|Годинник, що показує північ|Horloge indiquant minuit|Uhr, die Mitternacht zeigt|Reloj que marca la medianoche
photo-balloon-cluster|Svazek balónků|Зв’язка повітряних кульок|Bouquet de ballons|Bündel Luftballons|Ramo de globos
photo-party-hat|Papírová párty čepice|Святковий ковпачок|Chapeau de fête|Partyhut|Gorro de fiesta de papel
photo-party-blower|Papírová frkačka|Святкова дудочка|Sans-gêne de fête|Luftrüssel|Matasuegras
photo-juice-glasses-tray|Podnos se sklenicemi jablečného džusu|Таця зі склянками яблучного соку|Plateau de verres de jus de pomme|Tablett mit Gläsern Apfelsaft|Bandeja con vasos de zumo de manzana
photo-gold-star-centerpiece|Zlatá hvězda na stůl|Золота зірка для оздоблення столу|Étoile dorée décorative pour la table|Goldener Stern als Tischdeko|Estrella dorada para decorar la mesa
photo-paper-streamers|Papírové serpentiny|Паперовий серпантин|Serpentins en papier|Papierluftschlangen|Serpentinas de papel
photo-confetti-popper|Konfetový vystřelovač|Хлопавка з конфеті|Canon à confettis|Konfettikanone|Cañón de confeti
photo-oak-tree|Dub|Дуб|Chêne|Eiche|Roble
photo-apple-tree|Jabloň s jablky|Яблуня з яблуками|Pommier avec des pommes|Apfelbaum mit Äpfeln|Manzano con manzanas
photo-birch-tree|Bříza|Береза|Bouleau|Birke|Abedul
photo-clipped-shrub|Zastřižený keř|Підстрижений кущ|Arbuste taillé|Geschnittener Strauch|Arbusto recortado
photo-rose-bush|Růžový keř|Кущ троянд|Rosier|Rosenstrauch|Rosal
photo-garden-sunflowers|Slunečnice|Соняшники|Tournesols|Sonnenblumen|Girasoles
photo-lavender-clump|Trs levandule|Кущик лаванди|Touffe de lavande|Lavendelbusch|Mata de lavanda
photo-tulip-clump|Trs tulipánů|Група тюльпанів|Touffe de tulipes|Tulpenbüschel|Grupo de tulipanes
photo-daisy-clump|Trs kopretin|Куртинка ромашок|Touffe de marguerites|Margeritenbüschel|Grupo de margaritas
photo-watering-can|Zahradní konev|Садова лійка|Arrosoir|Gießkanne|Regadera
photo-garden-trowel|Zahradní lopatka|Садова лопатка|Transplantoir|Pflanzkelle|Palita de jardinería
photo-garden-wheelbarrow|Zahradní kolečko|Садова тачка|Brouette de jardin|Gartenschubkarre|Carretilla
photo-raised-vegetable-bed|Vyvýšený záhon se zeleninou|Висока грядка з овочами|Potager surélevé|Hochbeet mit Gemüse|Huerto elevado con verduras
photo-glass-greenhouse|Skleněný skleník|Скляна теплиця|Serre en verre|Glasgewächshaus|Invernadero de cristal
photo-wooden-tool-shed|Dřevěný zahradní domek|Дерев’яний садовий будиночок|Abri de jardin en bois|Gartenhaus aus Holz|Caseta de madera para herramientas
photo-picket-fence|Krátký laťkový plůtek|Низький штахетник|Petite clôture à lattes|Niedriger Lattenzaun|Valla baja de madera
photo-garden-birdhouse|Ptačí budka na sloupku|Шпаківня на стовпчику|Nichoir sur un poteau|Nistkasten auf einem Pfosten|Casita para pájaros en un poste
photo-honeybee|Včela medonosná|Медоносна бджола|Abeille domestique|Honigbiene|Abeja de la miel
photo-garden-butterfly|Motýl|Метелик|Papillon|Schmetterling|Mariposa
photo-garden-snail|Šnek|Равлик|Escargot|Schnecke|Caracol
photo-food-czech-roll|rohlík|чеський рогалик|petit pain tchèque|Hörnchen (tschechisches Brötchen)|Panecillo checo (rohlík)
photo-food-vegetable-soup|zeleninová polévka|овочевий суп|soupe de légumes|Gemüsesuppe|Sopa de verduras
photo-food-breakfast-plate|snídaně|сніданок|petit-déjeuner|Frühstück|Desayuno
photo-food-lunch-plate|oběd|обід|déjeuner|Mittagessen|Almuerzo
photo-food-dinner-plate|večeře|вечеря|dîner|Abendessen|Cena
photo-food-snack-plate|svačina|перекус|goûter|Zwischenmahlzeit|Merienda
photo-food-bread-slice|krajíc chleba|скибка хліба|tranche de pain|Scheibe Brot|Rebanada de pan
photo-food-butter-dish|máslo|вершкове масло|beurre|Butter|Mantequilla
photo-food-cheese-wedge|sýr|сир|fromage|Käse|Queso
photo-food-bowl-yogurt|bílý jogurt|йогурт без добавок|yaourt nature|Naturjoghurt|Yogur natural
photo-food-red-apple|jablko|яблуко|pomme|Apfel|Manzana roja
photo-food-yellow-banana|banán|банан|banane|Banane|Plátano
photo-food-whole-orange|pomeranč|апельсин|orange|Orange|Naranja
photo-food-green-pear|hruška|груша|poire|Birne|Pera verde
photo-food-strawberries|jahody|полуниця|fraises|Erdbeeren|Fresas
photo-food-whole-carrot|mrkev|морква|carotte|Karotte|Zanahoria
photo-food-whole-cucumber|okurka|огірок|concombre|Gurke|Pepino
photo-food-red-tomato|rajče|помідор|tomate|Tomate|Tomate
photo-food-green-salad|zelený salát|зелений салат|salade verte|grüner Salat|Ensalada verde
photo-food-bowl-rice|rýže|рис|riz|Reis|Cuenco de arroz
photo-food-spaghetti-plate|špagety|спагеті|spaghettis|Spaghetti|Plato de espaguetis
photo-food-fish-fillet|rybí filet|рибне філе|filet de poisson|Fischfilet|Filete de pescado
photo-food-chicken-drumsticks|kuřecí paličky|курячі гомілки|pilons de poulet|Hähnchenunterkeulen|Muslitos de pollo
photo-food-glass-water|sklenice vody|склянка води|verre d’eau|Glas Wasser|Vaso de agua
@Kitchen & cooking|Kuchyň a vaření|Кухня й готування|Cuisine et ustensiles|Küche und Kochen|Cocina y utensilios
photo-kitchen-fridge|Lednička|Холодильник|Réfrigérateur|Kühlschrank|Nevera con congelador
photo-kitchen-dishwasher|Myčka nádobí|Посудомийна машина|Lave-vaisselle|Geschirrspüler|Lavavajillas
photo-kitchen-oven|Trouba|Духовка|Four|Backofen|Horno
photo-kitchen-microwave|Mikrovlnná trouba|Мікрохвильова піч|Four à micro-ondes|Mikrowelle|Microondas
photo-kitchen-sink|Kuchyňský dřez|Кухонна мийка|Évier de cuisine|Küchenspüle|Fregadero
photo-kitchen-kettle|Rychlovarná konvice|Електрочайник|Bouilloire électrique|Wasserkocher|Hervidor de agua eléctrico
photo-kitchen-frying-pan|Pánev|Сковорідка|Poêle|Bratpfanne|Sartén
photo-kitchen-saucepan|Rendlík|Ківш|Casserole|Stieltopf|Cazo con tapa
photo-kitchen-cooking-pot|Hrnec|Каструля|Marmite|Kochtopf|Olla azul
photo-kitchen-wooden-spoon|Vařečka|Дерев’яна ложка|Cuillère en bois|Kochlöffel|Cuchara de madera
photo-kitchen-rolling-pin|Váleček na těsto|Качалка|Rouleau à pâtisserie|Nudelholz|Rodillo de cocina
photo-kitchen-chopping-board|Krájecí prkénko|Обробна дошка|Planche à découper|Schneidebrett|Tabla de cortar
photo-kitchen-grater|Struhadlo|Тертка|Râpe|Küchenreibe|Rallador
photo-kitchen-colander|Cedník|Друшляк|Passoire|Küchensieb|Escurridor
photo-kitchen-whisk|Metlička|Вінчик|Fouet|Schneebesen|Batidor de varillas
photo-kitchen-spatula|Obracečka|Кухонна лопатка|Spatule de cuisine|Pfannenwender|Espátula de cocina
photo-kitchen-ladle|Naběračka|Ополоник|Louche|Schöpfkelle|Cucharón
photo-kitchen-measuring-jug|Odměrka|Мірний глечик|Verre doseur|Messbecher|Jarra medidora
photo-kitchen-red-mug|Červený hrnek|Червона чашка|Tasse rouge|Roter Becher|Taza roja
photo-kitchen-plate|Mělký talíř|Мілка тарілка|Assiette plate|Flacher Teller|Plato llano
photo-kitchen-bowl|Miska|Миска|Bol|Schüssel|Cuenco
photo-kitchen-fork|Vidlička|Виделка|Fourchette|Gabel|Tenedor
photo-kitchen-table-knife|Příborový nůž|Столовий ніж|Couteau de table|Tafelmesser|Cuchillo de mesa
photo-kitchen-teaspoon|Čajová lžička|Чайна ложка|Petite cuillère|Teelöffel|Cucharilla
@My room|Můj pokoj|Моя кімната|Ma chambre|Mein Zimmer|Mi habitación
photo-bedroom-bed|Jednolůžko|Односпальне ліжко|Lit simple|Einzelbett|Cama de una plaza
photo-bedroom-pillow|Polštář|Подушка|Oreiller|Kopfkissen|Almohada
photo-bedroom-duvet|Složená přikrývka|Складена ковдра|Couette pliée|Gefaltete Bettdecke|Edredón doblado
photo-bedroom-nightstand|Noční stolek|Приліжкова тумбочка|Table de chevet|Nachttisch|Mesita de noche
photo-bedroom-lamp|Stolní lampička|Настільна лампа|Lampe de bureau|Schreibtischlampe|Lámpara de escritorio
photo-bedroom-desk|Psací stůl|Письмовий стіл|Bureau|Schreibtisch|Escritorio
photo-bedroom-desk-chair|Otočná židle|Обертовий стілець|Chaise de bureau|Schreibtischstuhl|Silla giratoria
photo-bedroom-wardrobe|Šatní skříň|Шафа для одягу|Armoire|Kleiderschrank|Armario para ropa
photo-bedroom-drawers|Komoda|Комод|Commode|Kommode|Cómoda
photo-bedroom-bookcase|Knihovna|Книжкова шафа|Bibliothèque|Bücherregal|Estantería
photo-bedroom-alarm|Budík|Будильник|Réveil|Wecker|Despertador
photo-bedroom-slippers|Pantofle|Капці|Paire de chaussons|Paar Hausschuhe|Zapatillas de casa
photo-bedroom-backpack|Batoh|Рюкзак|Sac à dos|Rucksack|Mochila
photo-bedroom-book|Kniha v pevné vazbě|Книжка у твердій палітурці|Livre relié|Gebundenes Buch|Libro de tapa dura
photo-bedroom-notebook|Otevřený sešit|Відкритий зошит|Cahier ouvert|Offenes Heft|Cuaderno abierto
photo-bedroom-pencil-case|Penál|Пенал|Trousse|Federmäppchen|Estuche para lápices
photo-bedroom-teddy|Plyšový medvídek|Плюшевий ведмедик|Ours en peluche|Teddybär|Osito de peluche
photo-bedroom-plant|Pokojová rostlina v květináči|Кімнатна рослина в горщику|Plante en pot|Zimmerpflanze im Topf|Planta en maceta
photo-bedroom-basket|Koš na prádlo|Кошик для білизни|Panier à linge|Wäschekorb|Cesto de la ropa
photo-bedroom-headphones|Sluchátka|Навушники|Casque audio|Kopfhörer|Auriculares
photo-bedroom-guitar|Akustická kytara|Акустична гітара|Guitare acoustique|Akustikgitarre|Guitarra acústica
photo-bedroom-ball|Fotbalový míč|Футбольний м’яч|Ballon de football|Fußball|Balón de fútbol
photo-bedroom-poster|Plakát s horami|Плакат із горами|Affiche de montagne|Bergposter|Póster de montañas
photo-bedroom-mirror|Stojací zrcadlo|Підлогове дзеркало|Miroir sur pied|Standspiegel|Espejo de pie
@Bathroom|Koupelna|Ванна кімната|Salle de bains|Badezimmer|Baño
photo-bath-bathtub|Vana|Ванна|Baignoire|Badewanne|Bañera
photo-bath-shower|Sprchový kout|Душова кабіна|Cabine de douche|Duschkabine|Cabina de ducha
photo-bath-toilet|Toaleta|Унітаз|Toilettes|Toilette|Inodoro
photo-bath-sink|Umyvadlo|Умивальник|Lavabo|Waschbecken|Lavabo
photo-bath-tap|Vodovodní baterie|Змішувач|Robinet|Wasserhahn|Grifo
photo-bath-mirror|Koupelnové zrcadlo|Дзеркало у ванній|Miroir de salle de bain|Badezimmerspiegel|Espejo de baño
photo-bath-towel|Osuška|Банний рушник|Serviette de bain|Badetuch|Toalla de baño
photo-bath-bathrobe|Župan|Халат|Peignoir de bain|Bademantel|Albornoz
photo-bath-laundry-hamper|Koš na prádlo|Кошик для білизни|Panier à linge|Wäschekorb|Cesto para la ropa sucia
photo-bath-washing-machine|Pračka|Пральна машина|Lave-linge|Waschmaschine|Lavadora
photo-bath-scale|Osobní váha|Підлогові ваги|Pèse-personne|Personenwaage|Báscula de baño
photo-bath-bathmat|Koupelnová předložka|Килимок для ванної|Tapis de bain|Badematte|Alfombrilla de baño
photo-bath-toothbrush|Zubní kartáček|Зубна щітка|Brosse à dents|Zahnbürste|Cepillo de dientes
photo-bath-toothpaste|Zubní pasta|Зубна паста|Dentifrice|Zahnpasta|Pasta de dientes
photo-bath-bar-soap|Mýdlo|Мило|Savon solide|Seife|Pastilla de jabón
photo-bath-liquid-soap|Tekuté mýdlo|Рідке мило|Savon liquide|Flüssigseife|Jabón líquido
photo-bath-shampoo|Šampon|Шампунь|Shampoing|Shampoo|Champú
photo-bath-hairdryer|Fén|Фен|Sèche-cheveux|Haartrockner|Secador de pelo
photo-bath-comb|Hřeben|Гребінець|Peigne|Kamm|Peine
photo-bath-toilet-paper|Toaletní papír|Туалетний папір|Papier toilette|Toilettenpapier|Papel higiénico
photo-bath-tissues|Krabička s kapesníky|Коробка серветок|Boîte de mouchoirs|Taschentuchbox|Caja de pañuelos de papel
photo-bath-sponge|Mycí houba|Губка для купання|Éponge de bain|Badeschwamm|Esponja de baño
photo-bath-bucket|Kbelík|Відро|Seau|Eimer|Cubo
photo-bath-showerhead|Ruční sprcha|Ручна душова лійка|Douchette|Handbrause|Alcachofa de ducha de mano
photo-winter2-ice-skates|Brusle|Ковзани|Patins à glace|Schlittschuhe|Patines para hielo
photo-winter2-skis|Lyže|Лижі|Skis|Skier|Esquís
photo-winter2-mittens|Modré palčáky|Сині рукавиці|Moufles bleues|Blaue Fäustlinge|Manoplas azules
photo-winter2-boots|Zimní boty|Зимові черевики|Bottes d’hiver|Winterstiefel|Botas de nieve
photo-winter2-shovel|Lopata na sníh|Лопата для снігу|Pelle à neige|Schneeschaufel|Pala para la nieve
photo-winter2-sled|Dřevěné sáňky|Дерев’яні санчата|Luge en bois|Holzschlitten|Trineo de madera para la nieve
photo-winter2-hat|Pletená čepice|В’язана шапка|Bonnet en laine|Wollmütze|Gorro de punto
photo-winter2-thermos|Termoska|Термос|Bouteille isotherme|Thermosflasche|Termo
photo-winter2-snowman|Sněhulák se šálou|Сніговик із шарфом|Bonhomme de neige avec écharpe|Schneemann mit Schal|Muñeco de nieve con bufanda
photo-winter2-snowball|Sněhová koule|Сніжка|Boule de neige|Schneeball|Bola de nieve
photo-winter2-scarf|Pletená šála|В’язаний шарф|Écharpe tricotée|Strickschal|Bufanda de punto
photo-winter2-jacket|Zimní bunda|Зимова куртка|Veste d’hiver|Winterjacke|Chaqueta de invierno
photo-winter2-earmuffs|Klapky na uši|Навушники від холоду|Cache-oreilles|Ohrenschützer|Orejeras
photo-winter2-goggles|Lyžařské brýle|Лижні окуляри|Masque de ski|Skibrille|Gafas de esquí
photo-winter2-snowboard|Snowboard|Сноуборд|Snowboard|Snowboard|Tabla de snowboard
photo-winter2-ski-helmet|Lyžařská helma|Лижний шолом|Casque de ski|Skihelm|Casco de esquí
photo-winter2-ski-poles|Lyžařské hůlky|Лижні палиці|Bâtons de ski|Skistöcke|Bastones de esquí
photo-winter2-puck|Hokejový puk|Хокейна шайба|Palet de hockey|Eishockeypuck|Disco de hockey
photo-winter2-grit-bucket|Kbelík s posypovou solí|Відро з протиожеледною сіллю|Seau de sel de déneigement|Eimer mit Streusalz|Cubo con sal para el hielo
photo-winter2-ice-scraper|Škrabka na led|Скребок для льоду|Grattoir à glace|Eiskratzer|Rascador de hielo
photo-winter2-pine-branch|Zasněžená borová větvička|Засніжена соснова гілка|Branche de pin enneigée|Verschneiter Kiefernzweig|Rama de pino nevada
photo-winter2-lantern|Lucerna|Ліхтар|Lanterne|Laterne|Farol
photo-winter2-hot-cocoa|Hrnek horkého kakaa|Горнятко гарячого какао|Tasse de chocolat chaud|Tasse heißer Kakao|Taza de chocolate caliente
photo-winter2-blanket|Vlněná deka|Вовняна ковдра|Couverture en laine|Wolldecke|Manta de lana
@Birds|Ptáci|Птахи|Oiseaux|Vögel|Aves
photo-birds-sparrow|Vrabec|Горобець|Moineau|Spatz|Gorrión
photo-birds-robin|Červenka|Вільшанка|Rougegorge|Rotkehlchen|Petirrojo
photo-birds-great-tit|Sýkora koňadra|Велика синиця|Mésange charbonnière|Kohlmeise|Carbonero común
photo-birds-blue-tit|Sýkora modřinka|Блакитна синиця|Mésange bleue|Blaumeise|Herrerillo común
photo-birds-goldfinch|Stehlík|Щиглик|Chardonneret|Stieglitz|Jilguero
photo-birds-chaffinch|Pěnkava|Зяблик|Pinson des arbres|Buchfink|Pinzón vulgar
photo-birds-magpie|Straka|Сорока|Pie|Elster|Urraca
photo-birds-jay|Sojka|Сойка|Geai des chênes|Eichelhäher|Arrendajo
photo-birds-pigeon|Holub|Голуб|Pigeon|Taube|Paloma
photo-birds-woodpecker|Žluna zelená|Зелена жовна|Pic vert|Grünspecht|Pito real
photo-birds-stork|Čáp bílý|Білий лелека|Cigogne blanche|Weißstorch|Cigüeña blanca
photo-birds-heron|Volavka popelavá|Сіра чапля|Héron cendré|Graureiher|Garza real
photo-birds-swan|Labuť|Лебідь|Cygne|Schwan|Cisne
photo-birds-gull|Racek|Мартин|Mouette|Möwe|Gaviota
photo-birds-kingfisher|Ledňáček|Рибалочка|Martin-pêcheur|Eisvogel|Martín pescador
photo-birds-starling|Špaček|Шпак|Étourneau|Star|Estornino
photo-birds-swallow|Vlaštovka|Ластівка|Hirondelle|Schwalbe|Golondrina
photo-birds-swift|Rorýs|Серпокрилець|Martinet|Mauersegler|Vencejo
photo-birds-eagle|Orel|Орел|Aigle|Adler|Águila
photo-birds-eagle-owl|Výr|Пугач|Grand-duc|Uhu|Búho real
@Vehicles|Dopravní prostředky|Транспортні засоби|Véhicules|Fahrzeuge|Vehículos
photo-transit-hatchback|Auto|Автомобіль|Voiture|Auto|Coche
photo-transit-taxi|Taxi|Таксі|Taxi|Taxi|Taxi
photo-transit-van|Dodávka|Фургон|Camionnette|Lieferwagen|Furgoneta
photo-transit-articulated-bus|Kloubový autobus|Зчленований автобус|Bus articulé|Gelenkbus|Autobús articulado
photo-transit-school-bus|Školní autobus|Шкільний автобус|Bus scolaire|Schulbus|Autobús escolar
photo-transit-tram|Tramvaj|Трамвай|Tramway|Straßenbahn|Tranvía
photo-transit-passenger-train|Osobní vlak|Пасажирський поїзд|Train de voyageurs|Personenzug|Tren de pasajeros
photo-transit-steam-locomotive|Parní lokomotiva|Паротяг|Locomotive à vapeur|Dampflokomotive|Locomotora de vapor
photo-transit-metro|Metro|Потяг метро|Métro|U-Bahn|Metro
photo-transit-trolleybus|Trolejbus|Тролейбус|Trolleybus|Oberleitungsbus|Trolebús
photo-transit-motor-scooter|Skútr|Моторолер|Scooter|Motorroller|Ciclomotor
photo-transit-electric-scooter|Elektrokoloběžka|Електросамокат|Trottinette électrique|E-Scooter|Patinete eléctrico
photo-transit-motorcycle|Motorka|Мотоцикл|Moto|Motorrad|Moto
photo-transit-mobility-scooter|Elektrický vozík|Електроскутер для людей з інвалідністю|Scooter de mobilité|Elektromobil|Scooter de movilidad
photo-transit-cargo-bike|Nákladní kolo|Вантажний велосипед|Vélo cargo|Lastenrad|Bicicleta de carga
photo-transit-ambulance|Sanitka|Швидка допомога|Ambulance|Krankenwagen|Ambulancia
photo-transit-fire-engine|Hasičské auto|Пожежна машина|Camion de pompiers|Feuerwehrauto|Camión de bomberos
photo-transit-recycling-truck|Popelářské auto|Сміттєвоз|Camion de collecte|Müllwagen|Camión de reciclaje
photo-transit-airplane|Letadlo|Пасажирський літак|Avion de ligne|Passagierflugzeug|Avión de pasajeros
photo-transit-ferry|Trajekt|Пором|Ferry|Fähre|Ferri
@Devices & appliances|Technika a spotřebiče|Техніка й побутові прилади|Appareils et électroménager|Technik und Haushaltsgeräte|Tecnología y electrodomésticos
photo-appliances-landline|Pevný telefon|Стаціонарний телефон|Téléphone fixe|Festnetztelefon|Teléfono fijo
photo-appliances-smartphone|Mobilní telefon|Мобільний телефон|Téléphone portable|Handy|Teléfono móvil
photo-appliances-canister-vacuum|Vysavač s hadicí|Пилосос зі шлангом|Aspirateur traîneau|Bodenstaubsauger|Aspiradora de trineo
photo-appliances-robot-vacuum|Robotický vysavač|Робот-пилосос|Aspirateur robot|Saugroboter|Robot aspirador
photo-appliances-stick-vacuum|Tyčový vysavač|Вертикальний пилосос|Aspirateur balai|Akku-Staubsauger|Aspiradora escoba
photo-appliances-dryer|Sušička prádla|Сушильна машина|Sèche-linge|Wäschetrockner|Secadora
photo-appliances-iron|Žehlička|Праска|Fer à repasser|Bügeleisen|Plancha
photo-appliances-toaster|Topinkovač|Тостер|Grille-pain|Toaster|Tostadora
photo-appliances-blender|Stolní mixér|Стаціонарний блендер|Blender|Standmixer|Batidora de vaso
photo-appliances-stand-mixer|Stolní šlehač|Планетарний міксер|Robot pâtissier|Standrührgerät|Batidora amasadora
photo-appliances-coffee-machine|Kávovar|Кавомашина|Machine à café|Kaffeemaschine|Cafetera
photo-appliances-air-fryer|Horkovzdušná fritéza|Аерофритюрниця|Friteuse à air|Heißluftfritteuse|Freidora de aire
photo-appliances-rice-cooker|Rýžovar|Рисоварка|Cuiseur à riz|Reiskocher|Arrocera
photo-appliances-food-processor|Kuchyňský robot|Кухонний комбайн|Robot multifonction|Küchenmaschine|Procesador de alimentos
photo-appliances-sandwich-press|Sendvičovač|Сендвічниця|Appareil à croque-monsieur|Sandwichmaker|Sandwichera
photo-appliances-hairdryer|Fén na vlasy|Фен для волосся|Sèche-cheveux|Haartrockner|Secador de pelo
photo-appliances-electric-toothbrush|Elektrický kartáček|Електрична зубна щітка|Brosse à dents électrique|Elektrische Zahnbürste|Cepillo de dientes eléctrico
photo-appliances-fan|Ventilátor|Вентилятор|Ventilateur|Ventilator|Ventilador
photo-appliances-air-purifier|Čistička vzduchu|Очищувач повітря|Purificateur d’air|Luftreiniger|Purificador de aire
photo-appliances-tv|Televize|Телевізор|Téléviseur|Fernseher|Televisor
@Shops & services|Obchody a služby|Магазини й послуги|Commerces et services|Geschäfte und Dienstleistungen|Comercios y servicios
photo-services-post-office|Pošta|Пошта|Bureau de poste|Postfiliale|Oficina de correos
photo-services-hospital|Nemocnice|Лікарня|Hôpital|Krankenhaus|Hospital
photo-services-pharmacy|Lékárna|Аптека|Pharmacie|Apotheke|Farmacia
photo-services-library|Knihovna|Бібліотека|Bibliothèque|Bibliothek|Biblioteca
photo-services-fire-station|Hasičská stanice|Пожежна частина|Caserne de pompiers|Feuerwache|Parque de bomberos
photo-services-police-station|Policejní stanice|Відділок поліції|Commissariat|Polizeiwache|Comisaría
photo-services-train-station|Vlakové nádraží|Залізничний вокзал|Gare|Bahnhof|Estación de tren
photo-services-town-hall|Radnice|Ратуша|Mairie|Rathaus|Ayuntamiento
photo-services-bakery|Pekárna|Пекарня|Boulangerie|Bäckerei|Panadería
photo-services-grocery|Potraviny|Продуктовий магазин|Épicerie|Lebensmittelladen|Tienda de alimentación
photo-services-hardware-shop|Železářství|Магазин інструментів|Quincaillerie|Eisenwarenladen|Ferretería
photo-services-bike-repair|Opravna kol|Майстерня з ремонту велосипедів|Atelier de réparation de vélos|Fahrradwerkstatt|Taller de bicicletas
photo-services-hairdresser|Kadeřnictví|Перукарня|Salon de coiffure|Friseursalon|Peluquería
photo-services-vet|Veterina|Ветеринарна клініка|Clinique vétérinaire|Tierarztpraxis|Clínica veterinaria
photo-services-dentist|Zubní ordinace|Стоматологічний кабінет|Cabinet dentaire|Zahnarztpraxis|Clínica dental
photo-services-cinema|Kino|Кінотеатр|Cinéma|Kino|Cine
photo-services-pool|Plavecký bazén|Басейн|Piscine municipale|Hallenbad|Piscina municipal
photo-services-recycling|Sběrné místo|Пункт приймання вторсировини|Point de recyclage|Recyclingstation|Punto de reciclaje
photo-services-petrol-station|Čerpací stanice|Заправна станція|Station-service|Tankstelle|Gasolinera
photo-services-cafe|Kavárna|Кав’ярня|Café|Café|Cafetería
@Lab equipment|Laboratorní pomůcky|Лабораторне обладнання|Matériel de laboratoire|Laborgeräte|Material de laboratorio
photo-lab-beaker|Kádinka|Хімічний стакан|Bécher|Becherglas|Vaso de precipitados
photo-lab-flask|Erlenmeyerova baňka|Колба Ерленмеєра|Fiole Erlenmeyer|Erlenmeyerkolben|Matraz Erlenmeyer
photo-lab-cylinder|Odměrný válec|Мірний циліндр|Éprouvette graduée|Messzylinder|Probeta graduada
photo-lab-rack|Stojánek na zkumavky|Штатив для пробірок|Porte-éprouvettes|Reagenzglasständer|Gradilla para tubos de ensayo
photo-lab-test-tube|Zkumavka|Пробірка|Tube à essai|Reagenzglas|Tubo de ensayo
photo-lab-pipette|Kapací pipeta|Піпетка-крапельниця|Pipette compte-gouttes|Tropfpipette|Pipeta cuentagotas
photo-lab-funnel|Nálevka|Лійка|Entonnoir|Trichter|Embudo
photo-lab-stirring-rod|Skleněná tyčinka|Скляна паличка|Baguette en verre|Glasrührstab|Varilla de vidrio
photo-lab-petri-dish|Petriho miska|Чашка Петрі|Boîte de Petri|Petrischale|Placa de Petri
photo-lab-wash-bottle|Střička|Промивалка|Pissette|Spritzflasche|Frasco lavador
photo-lab-balance|Laboratorní váhy|Лабораторні ваги|Balance de laboratoire|Laborwaage|Balanza de laboratorio
photo-lab-goggles|Ochranné brýle|Захисні окуляри|Lunettes de protection|Schutzbrille|Gafas de protección
photo-lab-gloves|Ochranné rukavice|Захисні рукавички|Gants de protection|Schutzhandschuhe|Guantes de protección
photo-lab-coat|Laboratorní plášť|Лабораторний халат|Blouse de laboratoire|Laborkittel|Bata de laboratorio
photo-lab-clamp|Držák na zkumavku|Тримач для пробірки|Pince à tube à essai|Reagenzglashalter|Pinza para tubo de ensayo
photo-lab-stand|Laboratorní stojan|Лабораторний штатив|Support de laboratoire|Stativ|Soporte de laboratorio
photo-lab-mortar|Třecí miska s tloučkem|Ступка з товкачиком|Mortier et pilon|Mörser mit Stößel|Mortero con mano
photo-lab-evaporating-dish|Odpařovací miska|Випарювальна чашка|Capsule d’évaporation|Abdampfschale|Cápsula de evaporación
photo-lab-tripod|Laboratorní trojnožka|Лабораторна тринога|Trépied de laboratoire|Labordreifuß|Trípode de laboratorio
photo-lab-spatula|Laboratorní špachtle|Лабораторний шпатель|Spatule de laboratoire|Laborspatel|Espátula de laboratorio
@Math & geometry|Matematika a geometrie|Математика й геометрія|Mathématiques et géométrie|Mathematik und Geometrie|Matemáticas y geometría
photo-geo-point|Bod|Точка|Point|Punkt|Punto
photo-geo-segment|Úsečka|Відрізок|Segment|Strecke|Segmento
photo-geo-ray|Polopřímka|Промінь|Demi-droite|Halbgerade|Semirrecta
photo-geo-line|Přímka|Пряма|Droite|Gerade|Recta
photo-geo-parallel|Rovnoběžky|Паралельні прямі|Droites parallèles|Parallele Geraden|Rectas paralelas
photo-geo-perpendicular|Kolmice|Перпендикулярні прямі|Droites perpendiculaires|Senkrechte Geraden|Rectas perpendiculares
photo-geo-acute|Ostrý úhel|Гострий кут|Angle aigu|Spitzer Winkel|Ángulo agudo
photo-geo-right|Pravý úhel|Прямий кут|Angle droit|Rechter Winkel|Ángulo recto
photo-geo-obtuse|Tupý úhel|Тупий кут|Angle obtus|Stumpfer Winkel|Ángulo obtuso
photo-geo-straight|Přímý úhel|Розгорнутий кут|Angle plat|Gestreckter Winkel|Ángulo llano
photo-geo-square|Čtverec|Квадрат|Carré|Quadrat|Cuadrado
photo-geo-rectangle|Obdélník|Прямокутник|Rectangle|Rechteck|Rectángulo
photo-geo-equilateral|Rovnostranný trojúhelník|Рівносторонній трикутник|Triangle équilatéral|Gleichseitiges Dreieck|Triángulo equilátero
photo-geo-isosceles|Rovnoramenný trojúhelník|Рівнобедрений трикутник|Triangle isocèle|Gleichschenkliges Dreieck|Triángulo isósceles
photo-geo-right-triangle|Pravoúhlý trojúhelník|Прямокутний трикутник|Triangle rectangle|Rechtwinkliges Dreieck|Triángulo rectángulo
photo-geo-parallelogram|Rovnoběžník|Паралелограм|Parallélogramme|Parallelogramm|Paralelogramo
photo-geo-trapezoid|Lichoběžník|Трапеція|Trapèze|Trapez|Trapecio
photo-geo-hexagon|Pravidelný šestiúhelník|Правильний шестикутник|Hexagone régulier|Regelmäßiges Sechseck|Hexágono regular
photo-geo-circle|Kružnice se středem|Коло з центром|Cercle avec son centre|Kreislinie mit Mittelpunkt|Circunferencia con centro
photo-geo-symmetry|Osa souměrnosti|Вісь симетрії|Axe de symétrie|Symmetrieachse|Eje de simetría
photo-geo-half-disk|Polovina kruhu|Половина круга|Demi-disque|Halbkreisfläche|Semicírculo
photo-geo-quarter-disk|Čtvrtina kruhu|Чверть круга|Quart de disque|Viertelkreisfläche|Cuarto de círculo
photo-geo-fraction-strip|Proužek rozdělený na čtvrtiny|Смужка, поділена на чверті|Bande divisée en quarts|In Viertel unterteilter Bruchstreifen|Tira dividida en cuartos
photo-geo-number-line|Číselná osa|Числова пряма|Droite graduée|Zahlengerade|Recta numérica
@Physics equipment|Fyzikální pomůcky|Обладнання для фізики|Matériel de physique|Physikgeräte|Material de física
photo-physics-bar-magnet|Tyčový magnet|Стержневий магніт|Aimant droit|Stabmagnet|Imán de barra
photo-physics-spring|Pružina|Гвинтова пружина|Ressort hélicoïdal|Schraubenfeder|Muelle helicoidal
photo-physics-force-meter|Siloměr|Динамометр|Dynamomètre|Federkraftmesser|Dinamómetro
photo-physics-wooden-block|Dřevěný kvádr|Дерев’яний брусок|Bloc de bois|Holzklotz|Bloque de madera
photo-physics-pulley|Kladka|Шків|Poulie|Umlenkrolle|Polea
photo-physics-glass-prism|Skleněný hranol|Скляна призма|Prisme en verre|Glasprisma|Prisma de vidrio
photo-physics-mirror|Rovinné zrcadlo|Плоске дзеркало|Miroir plan|Planspiegel|Espejo plano
photo-physics-flashlight|Svítilna|Ліхтарик|Lampe de poche|Taschenlampe|Linterna
photo-physics-small-bulb|Malá žárovka|Маленька лампочка|Petite ampoule|Kleine Glühlampe|Bombilla pequeña
photo-physics-battery|Baterie|Батарейка|Pile|Batterie|Pila
photo-physics-test-lead|Vodič se svorkami|Провід із затискачами|Cordon à pinces|Messleitung mit Klemmen|Cable con pinzas
photo-physics-switch|Vypínač|Електричний вимикач|Interrupteur électrique|Elektrischer Schalter|Interruptor eléctrico
photo-physics-lens|Lupa|Лупа|Loupe|Lupe|Lupa
photo-physics-ball|Gumový míček|Гумовий м’ячик|Balle en caoutchouc|Gummiball|Pelota de goma
photo-physics-hooked-mass|Závaží s háčkem|Тягарець із гачком|Masse à crochet|Hakengewicht|Pesa con gancho
photo-physics-ramp|Nakloněná rovina|Похила площина|Plan incliné|Schiefe Ebene|Plano inclinado
photo-physics-cart|Pokusný vozík|Лабораторний візок|Chariot de laboratoire|Versuchswagen|Carrito de laboratorio
photo-physics-tuning-fork|Ladička|Камертон|Diapason|Stimmgabel|Diapasón
photo-physics-stopwatch|Stopky|Секундомір|Chronomètre|Stoppuhr|Cronómetro
photo-physics-ruler|Pravítko|Лінійка|Règle graduée|Lineal|Regla graduada
@Historical people|Dobové postavy|Історичні постаті|Personnages d’époque|Figuren aus früheren Zeiten|Personajes de época
photo-history-person-market-seller|Trhovkyně · kolem 1450|Продавчиня на ринку · бл. 1450|Marchande au marché · vers 1450|Markthändlerin · um 1450|Vendedora del mercado · hacia 1450
photo-history-person-potter|Hrnčíř · kolem 1450|Гончар · бл. 1450|Potier · vers 1450|Töpfer · um 1450|Alfarero · hacia 1450
photo-history-person-market-girl|Dívka na trhu · kolem 1450|Дівчинка на ринку · бл. 1450|Fillette au marché · vers 1450|Mädchen auf dem Markt · um 1450|Niña en el mercado · hacia 1450
photo-history-person-street-woman|Žena s košíkem · kolem 1900|Жінка з кошиком · бл. 1900|Femme au panier · vers 1900|Frau mit Korb · um 1900|Mujer con cesta · hacia 1900
photo-history-person-newspaper-seller|Prodejce novin · kolem 1900|Продавець газет · бл. 1900|Vendeur de journaux · vers 1900|Zeitungsverkäufer · um 1900|Vendedor de periódicos · hacia 1900
photo-history-person-street-sweeper|Zametač ulic · kolem 1900|Двірник · бл. 1900|Balayeur de rue · vers 1900|Straßenkehrer · um 1900|Barrendero · hacia 1900
photo-history-person-classroom-teacher|Učitelka · kolem 1925|Учителька · бл. 1925|Institutrice · vers 1925|Lehrerin · um 1925|Maestra · hacia 1925
photo-history-person-classroom-girl|Školačka s brašnou · kolem 1925|Школярка з портфелем · бл. 1925|Écolière au cartable · vers 1925|Schülerin mit Schulranzen · um 1925|Escolar con cartera · hacia 1925
photo-history-person-classroom-boy|Školák s tabulkou · kolem 1925|Школяр з грифельною дошкою · бл. 1925|Écolier à l’ardoise · vers 1925|Schüler mit Schiefertafel · um 1925|Escolar con pizarra · hacia 1925
photo-history-person-market-baker|Pekař · kolem 1450|Пекар · бл. 1450|Boulanger · vers 1450|Bäcker · um 1450|Panadero · hacia 1450
photo-history-person-market-seamstress|Švadlena · kolem 1450|Швачка · бл. 1450|Couturière · vers 1450|Näherin · um 1450|Costurera · hacia 1450
photo-history-person-street-conductor|Průvodčí v tramvaji · kolem 1900|Кондуктор трамвая · бл. 1900|Receveur de tramway · vers 1900|Straßenbahnschaffner · um 1900|Revisor de tranvía · hacia 1900
photo-history-person-street-porter|Nosič zavazadel · kolem 1900|Носій багажу · бл. 1900|Porteur de bagages · vers 1900|Gepäckträger · um 1900|Mozo de equipajes · hacia 1900
photo-history-person-classroom-teacher-man|Učitel se zápisníkem · kolem 1925|Учитель із записником · бл. 1925|Instituteur avec un carnet · vers 1925|Lehrer mit Notizbuch · um 1925|Maestro con cuaderno · hacia 1925
photo-history-person-classroom-caretaker|Školnice · kolem 1925|Шкільна доглядачка · бл. 1925|Gardienne de l’école · vers 1925|Schulhausmeisterin · um 1925|Conserje de la escuela · hacia 1925
photo-history-person-market-apprentice|Učeň · kolem 1450|Підмайстер · бл. 1450|Apprenti · vers 1450|Lehrling · um 1450|Aprendiz · hacia 1450
photo-history-person-market-musician|Loutnista · kolem 1450|Лютніст · бл. 1450|Joueur de luth · vers 1450|Lautenspieler · um 1450|Laudista · hacia 1450
photo-history-person-street-photographer|Fotograf · kolem 1900|Фотограф · бл. 1900|Photographe · vers 1900|Fotograf · um 1900|Fotógrafo · hacia 1900
photo-history-person-street-shopkeeper|Obchodnice s balíčkem · kolem 1900|Крамарка з пакунком · бл. 1900|Commerçante avec un colis · vers 1900|Ladeninhaberin mit einem Paket · um 1900|Comerciante con un paquete · hacia 1900
photo-history-person-classroom-girl-reading|Školačka s otevřenou knihou · kolem 1925|Школярка з розгорнутою книжкою · бл. 1925|Écolière qui lit · vers 1925|Lesende Schülerin · um 1925|Escolar leyendo · hacia 1925
photo-history-person-classroom-boy-books|Školák se svazkem knih · kolem 1925|Школяр зі стосом книжок · бл. 1925|Écolier avec des livres · vers 1925|Schüler mit Büchern · um 1925|Escolar con libros · hacia 1925
@Historical objects|Dobové předměty|Історичні предмети|Objets d’époque|Historische Gegenstände|Objetos de época
photo-history-bucket|Dřevěné vědro|Дерев’яне відро|Seau en bois|Holzeimer|Cubo de madera
photo-history-wicker-basket|Proutěný koš|Плетений кошик|Panier en osier|Weidenkorb|Cesta de mimbre
photo-history-wagon-wheel|Dřevěné kolo od vozu|Дерев’яне колесо від воза|Roue de chariot en bois|Hölzernes Wagenrad|Rueda de carro de madera
photo-history-jug|Hliněný džbán|Глиняний глечик|Cruche en terre cuite|Tonkrug|Jarra de barro
photo-history-book|Kniha s kovovými sponami|Книга з металевими застібками|Livre à fermoirs|Buch mit Metallschließen|Libro con cierres
photo-history-canvas|Složené plátno|Складене полотно|Toile pliée|Gefaltetes Tuch|Lona doblada
photo-history-scale|Rovnoramenné váhy|Рівноплечі терези|Balance à deux plateaux|Balkenwaage|Balanza de dos platos
photo-history-grain-scoop|Dřevěná naběračka|Дерев’яний совок|Pelle à grain en bois|Hölzerne Getreideschaufel|Pala de madera para grano
photo-history-chest|Dřevěná truhla|Дерев’яна скриня|Coffre en bois|Holztruhe|Arcón de madera
photo-history-bowl|Dřevěná mísa|Дерев’яна миска|Bol en bois|Holzschale|Cuenco de madera
photo-history-cap|Bekovka|Кепка|Casquette plate|Schiebermütze|Boina con visera
photo-history-street-lantern|Dobová pouliční lucerna|Старовинний вуличний ліхтар|Réverbère ancien|Historische Straßenlaterne|Farol antiguo
photo-history-pram|Dobový kočárek|Старовинна дитяча коляска|Landau ancien|Historischer Kinderwagen|Cochecito antiguo
photo-history-suitcase|Kožený kufr|Шкіряна валіза|Valise en cuir|Lederkoffer|Maleta de cuero
photo-history-telephone|Dobový telefon|Старовинний телефон|Téléphone ancien|Historisches Telefon|Teléfono antiguo
photo-history-slate|Břidlicová školní tabulka|Грифельна дошка для письма|Ardoise d’écolier|Schiefertafel|Pizarra escolar de mano
photo-history-ink|Pero a kalamář|Перо й чорнильниця|Porte-plume et encrier|Federhalter und Tintenfass|Plumilla y tintero
photo-history-abacus|Školní počítadlo|Шкільна рахівниця|Boulier d’écolier|Schulrechenrahmen|Ábaco escolar
photo-history-desk|Dobová školní lavice|Старовинна шкільна парта|Pupitre d’écolier ancien|Historische Schulbank|Pupitre antiguo con banco
photo-history-satchel|Kožená školní aktovka|Шкіряний шкільний ранець|Cartable en cuir|Lederschulranzen|Cartera escolar de cuero
@Nature & ecosystems|Příroda a ekosystémy|Природа й екосистеми|Nature et écosystèmes|Natur und Ökosysteme|Naturaleza y ecosistemas
photo-bio-water-lily|Leknín|Латаття|Nénuphar|Seerose|Nenúfar
photo-bio-cattails|Orobinec|Рогіз|Massette|Rohrkolben|Espadaña
photo-bio-duckweed|Okřehek|Ряска|Lentilles d’eau|Wasserlinsen|Lenteja de agua
photo-bio-pond-snail|Vodní plž|Водяний равлик|Escargot d’eau douce|Wasserschnecke|Caracol de agua dulce
photo-bio-dragonfly|Vážka|Бабка|Libellule|Libelle|Libélula
photo-bio-tadpole|Pulec|Пуголовок|Têtard|Kaulquappe|Renacuajo
photo-bio-freshwater-fish|Sladkovodní ryba|Прісноводна риба|Poisson d’eau douce|Süßwasserfisch|Pez de agua dulce
photo-bio-crayfish|Rak|Річковий рак|Écrevisse|Flusskrebs|Cangrejo de río
photo-bio-oak-leaf|Dubový list|Дубовий листок|Feuille de chêne|Eichenblatt|Hoja de roble
photo-bio-acorn|Žalud|Жолудь|Gland|Eichel|Bellota
photo-bio-pine-cone|Borová šiška|Соснова шишка|Pomme de pin|Kiefernzapfen|Piña de pino
photo-bio-moss|Mech|Мох|Mousse|Moos|Musgo
photo-bio-fern|List kapradiny|Листок папороті|Fronde de fougère|Farnwedel|Fronda de helecho
photo-bio-mushroom|Hřib|Боровик|Bolet|Röhrling|Boleto
photo-bio-earthworm|Žížala|Дощовий черв’як|Ver de terre|Regenwurm|Lombriz de tierra
photo-bio-germinating-seed|Klíčící semeno|Проростаюча насінина|Graine en germination|Keimender Samen|Semilla germinando
photo-bio-dandelion|Pampeliška|Кульбаба|Pissenlit|Löwenzahn|Diente de león
photo-bio-ladybird|Beruška|Сонечко|Coccinelle|Marienkäfer|Mariquita
photo-bio-bumblebee|Čmelák|Джміль|Bourdon|Hummel|Abejorro
photo-bio-daisy|Sedmikráska|Стокротка|Pâquerette|Gänseblümchen|Margarita
@At the doctor’s|U lékaře|У лікаря|Chez le médecin|Beim Arzt|En la consulta médica
photo-clinic-stethoscope|Fonendoskop|Стетоскоп|Stéthoscope|Stethoskop|Estetoscopio
photo-clinic-thermometer|Digitální teploměr|Цифровий термометр|Thermomètre numérique|Digitales Thermometer|Termómetro digital
photo-clinic-blood-pressure|Tlakoměr|Тонометр|Tensiomètre|Blutdruckmessgerät|Tensiómetro
photo-clinic-oximeter|Pulzní oxymetr na prst|Пальцевий пульсоксиметр|Oxymètre de pouls au doigt|Finger-Pulsoximeter|Pulsioxímetro de dedo
photo-clinic-otoscope|Otoskop (na vyšetření ucha)|Отоскоп|Otoscope|Otoskop|Otoscopio
photo-clinic-tongue-depressor|Dřevěná špátle|Шпатель для язика|Abaisse-langue en bois|Holz-Zungenspatel|Bajalenguas de madera
photo-clinic-reflex-hammer|Reflexní kladívko|Рефлекторний молоточок|Marteau à réflexes|Reflexhammer|Martillo de reflejos
photo-clinic-tape|Měřicí páska|Вимірювальна стрічка|Ruban à mesurer|Maßband|Cinta métrica
photo-clinic-scales|Osobní váha|Медичні ваги|Balance médicale|Personenwaage|Báscula médica
photo-clinic-clipboard|Desky s papírem a tužkou|Планшет із папером та олівцем|Porte-bloc avec papier et crayon|Klemmbrett mit Papier und Stift|Portapapeles con papel y lápiz
photo-clinic-mask|Rouška|Медична маска|Masque chirurgical|Medizinische Maske|Mascarilla quirúrgica
photo-clinic-gloves|Vyšetřovací rukavice|Медичні рукавички|Gants d’examen|Untersuchungshandschuhe|Guantes de exploración
photo-clinic-gauze|Gázové obinadlo|Марлевий бинт|Bande de gaze|Mullbinde|Venda de gasa
photo-clinic-plaster|Náplast|Пластир|Pansement adhésif|Pflaster|Tirita
photo-clinic-kit|Lékárnička|Аптечка|Trousse de premiers secours|Erste-Hilfe-Kasten|Botiquín
photo-clinic-sanitizer|Dezinfekce na ruce|Антисептик для рук|Gel désinfectant pour les mains|Händedesinfektionsmittel|Gel desinfectante de manos
photo-clinic-person-doctor|Lékařka|Лікарка|Médecin|Ärztin|Médica
photo-clinic-person-nurse|Zdravotní bratr|Медбрат|Infirmier|Krankenpfleger|Enfermero
photo-clinic-person-child|Dítě na vyšetření|Дитина на огляді|Enfant en consultation|Kind bei der Untersuchung|Paciente infantil
photo-clinic-person-parent|Rodič jako doprovod|Батько, який супроводжує дитину|Parent accompagnant|Begleitender Elternteil|Padre acompañante
@Health & wellbeing|Zdraví a pohoda|Здоров’я й добробут|Santé et bien-être|Gesundheit und Wohlbefinden|Salud y bienestar
photo-wellbeing-water-bottle|Láhev s vodou|Пляшка з водою|Gourde d’eau|Wasserflasche|Botella de agua
photo-wellbeing-pillow|Polštář|Подушка|Oreiller|Kissen|Almohada
photo-wellbeing-alarm-clock|Budík|Будильник|Réveil|Wecker|Despertador
photo-wellbeing-blanket|Složená deka|Складена ковдра|Couverture pliée|Gefaltete Decke|Manta doblada
photo-wellbeing-sleep-mask|Maska na spaní|Маска для сну|Masque de sommeil|Schlafmaske|Antifaz para dormir
photo-wellbeing-soap|Tuhé mýdlo|Брускове мило|Savon solide|Stück Seife|Pastilla de jabón
photo-wellbeing-toothbrush-set|Zubní kartáček a pasta|Зубна щітка й паста|Brosse à dents et dentifrice|Zahnbürste und Zahnpasta|Cepillo y pasta de dientes
photo-wellbeing-hand-towel|Ručník na ruce|Рушник для рук|Essuie-mains|Handtuch|Toalla de manos
photo-wellbeing-tissues|Krabička kapesníků|Коробка серветок|Boîte de mouchoirs|Taschentuchbox|Caja de pañuelos
photo-wellbeing-liquid-soap|Tekuté mýdlo s pumpičkou|Рідке мило з дозатором|Savon liquide à pompe|Flüssigseife mit Spender|Jabón líquido con dispensador
photo-wellbeing-trainers|Běžecké boty|Бігові кросівки|Chaussures de course|Laufschuhe|Zapatillas para correr
photo-wellbeing-exercise-mat|Podložka na cvičení|Килимок для вправ|Tapis de sport|Gymnastikmatte|Esterilla de ejercicio
photo-wellbeing-jump-rope|Švihadlo|Скакалка|Corde à sauter|Springseil|Cuerda para saltar
photo-wellbeing-american-football|Míč na americký fotbal|М’яч для американського футболу|Ballon de football américain|Football für American Football|Balón de fútbol americano
photo-wellbeing-helmet|Cyklistická helma|Велосипедний шолом|Casque de vélo|Fahrradhelm|Casco de bicicleta
photo-wellbeing-book|Rozevřená kniha|Розгорнута книжка|Livre ouvert|Aufgeschlagenes Buch|Libro abierto
photo-wellbeing-board-game|Desková hra|Настільна гра|Jeu de société|Brettspiel|Juego de mesa
photo-wellbeing-ear-defenders|Chrániče sluchu|Протишумні навушники|Casque antibruit|Gehörschutz|Orejeras antirruido
photo-wellbeing-phone|Chytrý telefon|Смартфон|Smartphone|Smartphone|Teléfono inteligente
photo-wellbeing-wheelchair|Mechanický vozík|Механічне крісло колісне|Fauteuil roulant manuel|Manueller Rollstuhl|Silla de ruedas manual
@Jobs|Povolání|Професії|Métiers|Berufe|Profesiones
photo-job-firefighter|Hasička|Пожежниця|Pompière|Feuerwehrfrau|Bombera
photo-job-nurse|Zdravotní bratr|Медбрат|Infirmier|Krankenpfleger|Enfermero
photo-job-doctor|Lékařka|Лікарка|Médecin|Ärztin|Médica
photo-job-teacher|Učitel|Учитель|Professeur des écoles|Grundschullehrer|Maestro de primaria
photo-job-railway-dispatcher|Výpravčí|Чергова по станції|Agente de circulation ferroviaire|Fahrdienstleiterin|Agente de circulación ferroviaria
photo-job-baker|Pekař|Пекар|Boulanger|Bäcker|Panadero
photo-job-chef|Kuchařka|Кухарка|Cuisinière|Köchin|Cocinera
photo-job-postal-worker|Pošťák|Листоноша|Facteur|Postbote|Cartero
photo-job-plumber|Instalatérka|Сантехнікиня|Plombière|Installateurin|Fontanera
photo-job-librarian|Knihovnice|Бібліотекарка|Bibliothécaire|Bibliothekarin|Bibliotecaria
photo-job-photographer|Fotografka|Фотографка|Photographe|Fotografin|Fotógrafa
photo-job-gardener|Zahradník|Садівник|Jardinier|Gärtner|Jardinero
photo-job-cycle-mechanic|Opravářka kol|Майстриня з ремонту велосипедів|Mécanicienne vélo|Fahrradmechanikerin|Mecánica de bicicletas
photo-job-hairdresser|Kadeřník|Перукар|Coiffeur|Friseur|Peluquero
photo-job-electrician|Elektrikářka|Електрикиня|Électricienne|Elektrikerin|Electricista
photo-job-bus-driver|Řidič autobusu|Водій автобуса|Conducteur de bus|Busfahrer|Conductor de autobús
photo-job-shop-assistant|Prodavačka|Продавчиня|Vendeuse|Verkäuferin|Dependienta
photo-job-vet|Veterinář|Ветеринар|Vétérinaire|Tierarzt|Veterinario
photo-job-builder|Stavební dělnice|Будівельниця|Ouvrière du bâtiment|Bauarbeiterin|Trabajadora de la construcción
photo-job-musician|Hudebník|Музикант|Musicien|Musiker|Músico
photo-job-auto-mechanic|Automechanik|Автомеханік|Mécanicien automobile|Automechaniker|Mecánico de coches
photo-job-scientist|Vědec|Науковець|Scientifique|Wissenschaftler|Científico
photo-job-hospital-nurse|Zdravotní sestra|Медсестра|Infirmière|Krankenpflegerin|Enfermera
@Freshwater fish|Sladkovodní ryby|Прісноводні риби|Poissons d’eau douce|Süßwasserfische|Peces de agua dulce
photo-fish-common-carp|Kapr obecný|Короп звичайний|Carpe commune|Karpfen|Carpa común
photo-fish-northern-pike|Štika obecná|Щука звичайна|Grand brochet|Hecht|Lucio europeo
photo-fish-wels-catfish|Sumec velký|Сом європейський|Silure glane|Europäischer Wels|Siluro europeo
photo-fish-european-perch|Okoun říční|Окунь звичайний|Perche commune|Flussbarsch|Perca europea
photo-fish-zander|Candát obecný|Судак звичайний|Sandre|Zander|Lucioperca
photo-fish-tench|Lín obecný|Лин звичайний|Tanche|Schleie|Tenca
photo-fish-european-eel|Úhoř říční|Вугор європейський|Anguille européenne|Europäischer Aal|Anguila europea
photo-fish-common-bream|Cejn velký|Лящ звичайний|Brème commune|Brachse|Brema común
photo-fish-common-roach|Plotice obecná|Плітка звичайна|Gardon commun|Rotauge|Rutilo
photo-fish-common-rudd|Perlín ostrobřichý|Краснопірка звичайна|Rotengle|Rotfeder|Escardinio
photo-fish-brown-trout|Pstruh obecný|Форель струмкова|Truite commune|Bachforelle|Trucha común
photo-fish-rainbow-trout|Pstruh duhový|Форель райдужна|Truite arc-en-ciel|Regenbogenforelle|Trucha arcoíris
photo-fish-grayling|Lipan podhorní|Харіус європейський|Ombre commun|Europäische Äsche|Tímalo europeo
photo-fish-barbel|Parma obecná|Марена звичайна|Barbeau fluviatile|Flussbarbe|Barbo común europeo
photo-fish-chub|Jelec tloušť|Головень європейський|Chevesne|Döbel|Cacho europeo
photo-fish-bullhead|Vranka obecná|Бабець європейський|Chabot commun|Groppe|Cavilat
photo-fish-burbot|Mník jednovousý|Минь річковий|Lotte de rivière|Quappe|Lota
photo-fish-crucian-carp|Karas obecný|Карась звичайний|Carassin commun|Karausche|Carpín cruciano
photo-fish-bitterling|Hořavka duhová|Гірчак європейський|Bouvière|Europäischer Bitterling|Amarguillo europeo
photo-fish-stickleback|Koljuška tříostná|Колючка триголкова|Épinoche à trois épines|Dreistachliger Stichling|Espinoso
@Marine animals|Mořští živočichové|Морські тварини|Animaux marins|Meerestiere|Animales marinos
photo-sea-shark|Žralok|Акула|Requin|Hai|Tiburón
photo-sea-ray|Trnucha|Хвостокол|Raie pastenague|Stechrochen|Raya látigo
photo-sea-cod|Treska|Тріска|Morue|Kabeljau|Bacalao
photo-sea-clownfish|Klaun očkatý|Риба-клоун|Poisson-clown|Clownfisch|Pez payaso
photo-sea-seahorse|Mořský koník|Морський коник|Hippocampe|Seepferdchen|Caballito de mar
photo-sea-tuna|Tuňák|Тунець|Thon|Thunfisch|Atún
photo-sea-blue-tang|Bodlok pestrý|Риба-хірург блакитна|Poisson-chirurgien bleu|Paletten-Doktorfisch|Pez cirujano azul
photo-sea-moray|Muréna|Мурена|Murène|Muräne|Morena
photo-sea-mackerel|Makrela|Скумбрія|Maquereau|Makrele|Caballa
photo-sea-lionfish|Perutýn|Крилатка|Poisson-lion|Feuerfisch|Pez león
photo-sea-dolphin|Delfín|Дельфін|Dauphin|Delfin|Delfín
photo-sea-humpback-whale|Keporkak|Горбатий кит|Baleine à bosse|Buckelwal|Ballena jorobada
photo-sea-seal|Tuleň|Тюлень|Phoque|Seehund|Foca
photo-sea-turtle|Mořská želva|Морська черепаха|Tortue marine|Meeresschildkröte|Tortuga marina
photo-sea-octopus|Chobotnice|Восьминіг|Pieuvre|Krake|Pulpo
photo-sea-squid|Oliheň|Кальмар|Calmar|Kalmar|Calamar
photo-sea-crab|Krab|Краб|Crabe|Krabbe|Cangrejo
photo-sea-lobster|Humr|Омар|Homard|Hummer|Bogavante
photo-sea-jellyfish|Medúza|Медуза|Méduse|Qualle|Medusa
photo-sea-starfish|Hvězdice|Морська зірка|Étoile de mer|Seestern|Estrella de mar
@Cells, viruses & genetics|Buňky, viry a genetika|Клітини, віруси й генетика|Cellules, virus et génétique|Zellen, Viren und Genetik|Células, virus y genética
photo-cell-human|Lidská buňka (eukaryotická)|Клітина людини (еукаріотична)|Cellule humaine (eucaryote)|Menschliche Zelle (eukaryotisch)|Célula humana (eucariota)
photo-cell-plant|Rostlinná buňka (eukaryotická)|Рослинна клітина (еукаріотична)|Cellule végétale (eucaryote)|Pflanzenzelle (eukaryotisch)|Célula vegetal (eucariota)
photo-cell-bacterium|Bakteriální buňka (prokaryotická)|Бактеріальна клітина (прокаріотична)|Cellule bactérienne (procaryote)|Bakterienzelle (prokaryotisch)|Célula bacteriana (procariota)
photo-cell-virus|Obalený virus (schéma)|Вірус з оболонкою (схема)|Virus enveloppé (schéma)|Behülltes Virus (Schema)|Virus con envoltura (esquema)
photo-cell-phage|Bakteriofág (virus bakterií)|Бактеріофаг (вірус бактерій)|Bactériophage (virus de bactéries)|Bakteriophage (Virus von Bakterien)|Bacteriófago (virus de bacterias)
photo-cell-dna|DNA (dvojitá šroubovice)|ДНК (подвійна спіраль)|ADN (double hélice)|DNA (Doppelhelix)|ADN (doble hélice)
photo-cell-rna|RNA (příklad jednoho vlákna)|РНК (приклад одного ланцюга)|ARN (exemple simple brin)|RNA (einzelsträngiges Beispiel)|ARN (ejemplo de cadena sencilla)
photo-cell-nucleus|Buněčné jádro|Клітинне ядро|Noyau cellulaire|Zellkern|Núcleo celular
photo-cell-mito|Mitochondrie|Мітохондрія|Mitochondrie|Mitochondrium|Mitocondria
photo-cell-chloro|Chloroplast|Хлоропласт|Chloroplaste|Chloroplast|Cloroplasto
photo-cell-ribosome|Ribozom|Рибосома|Ribosome|Ribosom|Ribosoma
photo-cell-membrane|Buněčná membrána (detail)|Клітинна мембрана (деталь)|Membrane cellulaire (détail)|Zellmembran (Ausschnitt)|Membrana celular (detalle)
@Human body|Lidské tělo|Тіло людини|Corps humain|Menschlicher Körper|Cuerpo humano
photo-anatomy-body|Lidské tělo (zepředu)|Тіло людини (вигляд спереду)|Corps humain (vue de face)|Menschlicher Körper (Vorderansicht)|Cuerpo humano (vista frontal)
photo-anatomy-skeleton|Lidská kostra (schéma)|Скелет людини (схема)|Squelette humain (schéma)|Menschliches Skelett (Schema)|Esqueleto humano (esquema)
photo-anatomy-skull|Lidská lebka (zepředu)|Череп людини (вигляд спереду)|Crâne humain (vue de face)|Menschlicher Schädel (Vorderansicht)|Cráneo humano (vista frontal)
photo-anatomy-heart|Srdce|Серце|Cœur|Herz|Corazón
photo-anatomy-lungs|Plíce|Легені|Poumons|Lunge|Pulmones
photo-anatomy-brain|Mozek|Мозок|Cerveau|Gehirn|Cerebro
photo-anatomy-stomach|Žaludek|Шлунок|Estomac|Magen|Estómago
photo-anatomy-intestines|Střeva|Кишківник|Intestins|Darm|Intestinos
photo-anatomy-liver|Játra|Печінка|Foie|Leber|Hígado
photo-anatomy-kidneys|Ledviny|Нирки|Reins|Nieren|Riñones
photo-anatomy-eye|Oko|Око|Œil|Auge|Ojo
photo-anatomy-ear|Ušní boltec|Вушна раковина|Pavillon de l’oreille|Ohrmuschel|Pabellón auricular
photo-anatomy-hand-bones|Kosti ruky|Кістки кисті|Os de la main|Handknochen|Huesos de la mano
photo-anatomy-spine|Páteř|Хребет|Colonne vertébrale|Wirbelsäule|Columna vertebral
photo-anatomy-ribcage|Hrudní koš|Грудна клітка|Cage thoracique|Brustkorb|Caja torácica
photo-anatomy-pelvis|Pánev|Таз|Bassin|Becken|Pelvis
photo-anatomy-femur|Stehenní kost|Стегнова кістка|Fémur|Oberschenkelknochen|Fémur
photo-anatomy-tooth|Zub|Зуб|Dent|Zahn|Diente
photo-anatomy-tongue|Jazyk|Язик|Langue|Zunge|Lengua
photo-anatomy-muscle|Kosterní sval (schéma)|Скелетний м’яз (схема)|Muscle squelettique (schéma)|Skelettmuskel (Schema)|Músculo esquelético (esquema)
@Cartoon characters|Seriálové postavy|Мультперсонажі|Personnages de dessin animé|Zeichentrickfiguren|Personajes animados
cast-yellow-sponge|Žlutý houbák|Жовта губка|Éponge jaune|Gelber Schwamm|Esponjita amarilla
cast-pink-starfish|Růžový hvězdář|Рожева морська зірка|Étoile de mer rose|Rosa Seestern|Estrella de mar rosa
cast-sax-girl|Saxofonistka|Саксофоністка|Saxophoniste|Saxofonspielerin|Saxofonista
cast-sax-girl-yellow-hair|Saxofonistka se žlutými vlasy|Саксофоністка з жовтим волоссям|Saxophoniste aux cheveux jaunes|Saxofonspielerin mit gelben Haaren|Saxofonista de pelo amarillo
cast-star-baby|Miminko s dudlíkem a žlutými vlásky do hvězdy|Малюк із пустушкою й жовтим волоссям у формі зірки|Bébé à la tétine et aux cheveux jaunes en étoile|Baby mit Schnuller und gelben Haaren in Sternform|Bebé con chupete y pelo amarillo en forma de estrella
cast-greedy-egg|Chamtivé vejce|Жадібне яйце|Œuf cupide|Gieriges Ei|Huevo avaricioso
cast-skate-boy|Vtipálek na skateboardu|Жартівник на скейтборді|Blagueur en skateboard|Skateboard-Scherzkeks|Bromista en monopatín
cast-umbrella-detective|Detektivka s deštníkem|Детективка з парасолькою|Détective au parapluie|Detektivin mit Regenschirm|Detective del paraguas
cast-honey-cub|Medvídek s medem|Ведмежа з медом|Ourson au miel|Honigbärchen|Osito de la miel
cast-rescue-pup|Záchranářské štěně|Цуценя-рятівник|Chiot sauveteur|Rettungswelpe|Cachorro rescatista
cast-sprout-robot|Robot se sazeničkou|Робот із паростком|Robot au planton|Roboter mit Setzling|Robot con un brote
cast-rocket-alien|Mimozemšťánek s raketou|Інопланетянин із ракетою|Extraterrestre à la fusée|Alien mit Rakete|Extraterrestre con cohete
cast-mouse-baker|Myšák pekař|Мишеня-пекар|Souris boulangère|Bäckermaus|Ratón panadero
cast-map-explorer|Průzkumnice s mapou|Дослідниця з мапою|Exploratrice à la carte|Entdeckerin mit Karte|Exploradora con mapa
cast-apprentice-wizard|Čarodějský učeň|Учень-чарівник|Apprenti sorcier|Zauberlehrling|Aprendiz de mago
cast-ice-skater|Ledová kouzelnice|Крижана чарівниця|Magicienne des glaces|Eiszauberin|Maga del hielo
cast-trail-dragon|Dráček na výletě|Дракончик у поході|Dragon randonneur|Wanderdrache|Dragón excursionista
cast-fox-cartographer|Liška kartografka|Лисиця-картографка|Renarde cartographe|Füchsin mit Landkarte|Zorra cartógrafa
cast-scooter-inventor|Vynálezkyně koloběžky|Винахідниця самоката|Inventrice de trottinette|Roller-Erfinderin|Inventora del patinete
cast-plumber|Instalatér s klíčem|Сантехнік із ключем|Plombier à la clé|Klempner mit Rohrzange|Fontanero con llave
cast-mail-rabbit|Králičí pošťák|Кролик-листоноша|Lapin facteur|Posthase|Conejo cartero
cast-dog-detective|Psí detektiv|Пес-детектив|Chien détective|Detektivhund|Perro detective
cast-shield-turtle|Želva se štítem|Черепаха зі щитом|Tortue au bouclier|Schildkröte mit Schutzschild|Tortuga con escudo
cast-library-ghost|Duch knihovník|Привид-бібліотекар|Fantôme bibliothécaire|Bibliotheksgeist|Fantasma bibliotecario
cast-lantern-bat|Netopýr s lucernou|Кажан із ліхтарем|Chauve-souris à la lanterne|Fledermaus mit Laterne|Murciélago con farol
cast-magic-cat|Kocour kouzelník|Кіт-фокусник|Chat magicien|Zauberkater|Gato mago
cast-pirate-girl|Pirátka s mapou pokladu|Піратка з мапою скарбів|Pirate à la carte au trésor|Piratin mit Schatzkarte|Pirata con mapa del tesoro
cast-smiling-snowman|Usměvavý sněhulák|Усміхнений сніговик|Bonhomme de neige souriant|Lächelnder Schneemann|Muñeco de nieve sonriente
photo-garden-pool|Zahradní bazén|Садовий басейн|Piscine de jardin|Gartenpool|Piscina de jardín
photo-garden-pond|Zahradní jezírko|Садовий ставок|Bassin de jardin|Gartenteich|Estanque de jardín
photo-garden-fountain|Zahradní fontána|Садовий фонтан|Fontaine de jardin|Gartenbrunnen|Fuente de jardín
`;
const names=new Map(data.trim().split('\n').map(row=>{
 const [key,cs,uk,fr,de,es]=row.split('|');return [key,{cs,uk,fr,de,es}];
}));
const locale=()=>document.documentElement.lang;
const label=(key,fallback,lang=locale())=>names.get(key)?.[lang]||fallback;
window.ThinkFreelyObjectLocales=Object.freeze({label,locale});
})();
