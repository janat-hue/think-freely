/* Locale-specific display names. Catalogue IDs stay stable in saved projects. */
(()=>{
'use strict';
const data=`
@People|Lidé|Люди|Personnages
person|Postava|Людина|Personnage
child|Dítě|Дитина|Enfant
adult|Dospělý|Дорослий|Adulte
older-person|Starší člověk|Літня людина|Personne âgée
wheelchair-user|Člověk na vozíku|Людина на кріслі колісному|Personne en fauteuil roulant
friends|Kamarádi|Друзі|Amis
family|Rodina|Родина|Famille
traveller|Cestovatel|Мандрівник|Voyageur
person-waving|Mávající postava|Людина, що махає рукою|Personne qui salue
person-running|Běžící postava|Людина, що біжить|Personne qui court
person-sitting|Sedící postava|Людина, що сидить|Personne assise
person-reading|Čtoucí postava|Людина, що читає|Personne qui lit
person-writing|Píšící postava|Людина, що пише|Personne qui écrit
person-dancing|Tančící postava|Людина, що танцює|Personne qui danse
person-jumping|Skákající postava|Людина, що стрибає|Personne qui saute
person-cycling|Cyklista|Велосипедист|Cycliste
person-skiing|Lyžař|Лижник|Skieur
person-skating|Bruslař|Ковзаняр|Patineur
person-snowboarding|Snowboardista|Сноубордист|Snowboardeur
person-gardening|Zahradník|Садівник|Jardinier
person-umbrella|Postava s deštníkem|Людина з парасолькою|Personne avec un parapluie
person-backpack|Postava s batohem|Людина з рюкзаком|Personne avec un sac à dos
person-cooking|Vařící postava|Людина, що готує|Personne qui cuisine
person-playing|Postava s míčem|Людина з м’ячем|Personne avec un ballon
person-musician|Kytarista|Гітарист|Guitariste
person-teacher|Učitel|Учитель|Enseignant
person-doctor|Lékař|Лікар|Médecin
person-carrying|Postava nesoucí krabici|Людина з коробкою|Personne portant une boîte
person-cane|Postava s bílou holí|Людина з білою тростиною|Personne avec une canne blanche
person-winter|Postava v zimním oblečení|Людина в зимовому одязі|Personne en tenue d’hiver
person-santa|Santa Claus|Санта-Клаус|Père Noël
person-angel|Anděl|Ангел|Ange
@Animals|Zvířata|Тварини|Animaux
bird|Pták|Птах|Oiseau
dog|Pes|Собака|Chien
cat|Kočka|Кіт|Chat
fox|Liška|Лисиця|Renard
duck|Kachna|Качка|Canard
owl|Sova|Сова|Hibou
horse|Kůň|Кінь|Cheval
rabbit|Králík|Кролик|Lapin
butterfly|Motýl|Метелик|Papillon
fish|Ryba|Риба|Poisson
whale|Velryba|Кит|Baleine
turtle|Želva|Черепаха|Tortue
@Nature & sky|Příroda a obloha|Природа й небо|Nature et ciel
moon|Měsíc|Місяць|Lune
tree|Strom|Дерево|Arbre
star|Hvězda|Зірка|Étoile
sun|Slunce|Сонце|Soleil
cloud|Mrak|Хмара|Nuage
rain|Dešťový mrak|Дощова хмара|Nuage de pluie
snow|Sněhová vločka|Сніжинка|Flocon de neige
flower|Květina|Квітка|Fleur
mushroom|Houba|Гриб|Champignon
leaf|List|Листок|Feuille
mountain|Hora|Гора|Montagne
wave|Vlna|Хвиля|Vague
fire|Oheň|Вогонь|Feu
rainbow|Duha|Веселка|Arc-en-ciel
@Places & transport|Místa a doprava|Місця й транспорт|Lieux et transports
door|Dveře|Двері|Porte
boat|Loď|Човен|Bateau
house|Dům|Будинок|Maison
school|Škola|Школа|École
castle|Hrad|Замок|Château
bridge|Most|Міст|Pont
tent|Stan|Намет|Tente
car|Auto|Автомобіль|Voiture
bicycle|Jízdní kolo|Велосипед|Vélo
train|Vlak|Потяг|Train
plane|Letadlo|Літак|Avion
rocket|Raketa|Ракета|Fusée
@Everyday things|Věci kolem nás|Повсякденні речі|Objets du quotidien
book|Kniha|Книжка|Livre
letter|Dopis|Лист|Lettre
key|Klíč|Ключ|Clé
umbrella|Deštník|Парасолька|Parapluie
bag|Batoh|Рюкзак|Sac à dos
cup|Hrnek|Горнятко|Tasse
chair|Židle|Стілець|Chaise
clock|Hodiny|Годинник|Horloge
camera|Fotoaparát|Фотоапарат|Appareil photo
guitar|Kytara|Гітара|Guitare
ball|Míč|М’яч|Ballon
gift|Dárek|Подарунок|Cadeau
lantern|Lucerna|Ліхтар|Lanterne
compass|Kompas|Компас|Boussole
telescope|Dalekohled|Телескоп|Télescope
bottle|Láhev|Пляшка|Bouteille
@Symbols & ideas|Symboly a nápady|Символи й ідеї|Symboles et idées
heart|Srdce|Серце|Cœur
question|Otázka|Запитання|Question
idea|Nápad|Ідея|Idée
peace|Mír|Мир|Paix
music-note|Nota|Музична нота|Note de musique
spiral|Spirála|Спіраль|Spirale
puzzle|Dílek skládačky|Деталь пазла|Pièce de puzzle
hourglass|Přesýpací hodiny|Пісочний годинник|Sablier
balance|Rovnováha|Рівновага|Équilibre
infinity|Nekonečno|Нескінченність|Infini
@Home & furniture|Domov a nábytek|Дім і меблі|Maison et mobilier
table|Stůl|Стіл|Table
sofa|Pohovka|Диван|Canapé
bed|Postel|Ліжко|Lit
lamp|Lampa|Лампа|Lampe
window|Okno|Вікно|Fenêtre
mirror|Zrcadlo|Дзеркало|Miroir
basket|Košík|Кошик|Panier
plant|Květina v květináči|Рослина в горщику|Plante en pot
bath|Vana|Ванна|Baignoire
broom|Koště|Мітла|Balai
@School & making|Škola a tvoření|Школа й творчість|École et bricolage
pencil|Tužka|Олівець|Crayon
pen-object|Pero|Ручка|Stylo
ruler|Pravítko|Лінійка|Règle
scissors|Nůžky|Ножиці|Ciseaux
notebook-object|Sešit|Зошит|Cahier
paintbrush|Štětec|Пензель|Pinceau
palette-object|Malířská paleta|Палітра|Palette de peinture
computer|Počítač|Комп’ютер|Ordinateur
paperclip|Kancelářská sponka|Скріпка|Trombone
magnifier|Lupa|Лупа|Loupe
@Food & drink|Jídlo a pití|Їжа й напої|Aliments et boissons
apple|Jablko|Яблуко|Pomme
banana|Banán|Банан|Banane
bread|Chléb|Хліб|Pain
cheese|Sýr|Сир|Fromage
carrot|Mrkev|Морква|Carotte
tomato|Rajče|Помідор|Tomate
sandwich|Sendvič|Сендвіч|Sandwich
water|Sklenice|Склянка|Verre
teapot|Konvička na čaj|Чайник|Théière
bowl|Miska|Миска|Bol
@Clothes & accessories|Oblečení a doplňky|Одяг і аксесуари|Vêtements et accessoires
coat|Kabát|Пальто|Manteau
shirt|Tričko|Футболка|T-shirt
jeans|Džíny|Джинси|Jean
dress|Šaty|Сукня|Robe
shoe|Bota|Черевик|Chaussure
hat|Klobouk|Капелюх|Chapeau
cap|Kšiltovka|Кепка|Casquette
scarf|Šála|Шарф|Écharpe
gloves|Rukavice|Рукавички|Gants
glasses|Brýle|Окуляри|Lunettes
@Garden & beach|Zahrada a pláž|Сад і пляж|Jardin et plage
rose|Růže|Троянда|Rose
sunflower|Slunečnice|Соняшник|Tournesol
cactus|Kaktus|Кактус|Cactus
palm|Palma|Пальма|Palmier
seedling|Sazenice|Саджанець|Jeune pousse
rock|Kámen|Камінь|Pierre
shell|Mušle|Мушля|Coquillage
bucket|Kbelík|Відро|Seau
beach-umbrella|Slunečník|Пляжна парасоля|Parasol
kite|Létající drak|Повітряний змій|Cerf-volant
@Winter|Zima|Зима|Hiver
snowman|Sněhulák|Сніговик|Bonhomme de neige
snowflake|Sněhová vločka|Сніжинка|Flocon de neige
snow-cloud|Sněhový mrak|Снігова хмара|Nuage de neige
snowy-mountain|Zasněžená hora|Засніжена гора|Montagne enneigée
skis|Lyže|Лижі|Skis
sledge|Sáňky|Санчата|Luge
ice-skate|Brusle|Ковзан|Patin à glace
hockey|Hokejka|Хокейна ключка|Crosse de hockey
winter-hat|Zimní čepice|Зимова шапка|Bonnet d’hiver
winter-scarf|Šála|Шарф|Écharpe
winter-gloves|Rukavice|Рукавички|Gants
winter-coat|Zimní kabát|Зимове пальто|Manteau d’hiver
hot-drink|Horký nápoj|Гарячий напій|Boisson chaude
evergreen|Jehličnatý strom|Вічнозелене дерево|Arbre à feuillage persistant
igloo|Iglú|Іглу|Igloo
icicles|Rampouchy|Бурульки|Glaçons suspendus
@Spring|Jaro|Весна|Printemps
spring-tulip|Tulipán|Тюльпан|Tulipe
spring-daffodil|Narcis|Нарцис|Jonquille
spring-snowdrop|Sněženka|Підсніжник|Perce-neige
spring-blossom|Květ|Цвіт|Fleur printanière
spring-seedling|Sazenice|Саджанець|Jeune pousse
spring-nest|Hnízdo s vejci|Гніздо з яйцями|Nid avec des œufs
spring-butterfly|Motýl|Метелик|Papillon
spring-bee|Včela|Бджола|Abeille
spring-ladybird|Beruška|Сонечко|Coccinelle
spring-snail|Šnek|Равлик|Escargot
spring-rainbow|Duha|Веселка|Arc-en-ciel
spring-watering-can|Konev|Лійка|Arrosoir
spring-rain-boots|Holínky|Гумові чоботи|Bottes de pluie
@Summer|Léto|Літо|Été
summer-sun|Letní slunce|Літнє сонце|Soleil d’été
summer-parasol|Slunečník|Пляжна парасоля|Parasol
summer-bucket|Kbelík|Відро|Seau
summer-sandcastle|Hrad z písku|Замок із піску|Château de sable
summer-ring|Nafukovací kruh|Надувний круг|Bouée
summer-mask|Potápěčská maska|Маска для пірнання|Masque de plongée
summer-swimsuit|Plavky|Купальник|Maillot de bain
summer-sunglasses|Sluneční brýle|Сонцезахисні окуляри|Lunettes de soleil
summer-icecream|Zmrzlina|Морозиво|Glace
summer-watermelon|Vodní meloun|Кавун|Pastèque
summer-strawberry|Jahoda|Полуниця|Fraise
summer-sunflower|Slunečnice|Соняшник|Tournesol
summer-shell|Mušle|Мушля|Coquillage
summer-hammock|Houpací síť|Гамак|Hamac
@Autumn|Podzim|Осінь|Automne
autumn-leaf|Spadaný list|Опалий листок|Feuille morte
autumn-maple|Javorový list|Кленовий листок|Feuille d’érable
autumn-pumpkin|Dýně|Гарбуз|Citrouille
autumn-acorn|Žalud|Жолудь|Gland
autumn-chestnut|Kaštan|Каштан|Marron
autumn-mushroom|Houba|Гриб|Champignon
autumn-apple|Jablko|Яблуко|Pomme
autumn-pear|Hruška|Груша|Poire
autumn-grapes|Hrozny|Виноград|Raisins
autumn-kite|Létající drak|Повітряний змій|Cerf-volant
autumn-umbrella|Deštník|Парасолька|Parapluie
autumn-rain|Dešťový mrak|Дощова хмара|Nuage de pluie
autumn-basket|Košík s úrodou|Кошик з урожаєм|Panier de récolte
autumn-hedgehog|Ježek|Їжак|Hérisson
@Christmas|Vánoce|Різдво|Noël
christmas-tree|Vánoční stromek|Різдвяна ялинка|Sapin de Noël
christmas-gift|Zabalený dárek|Запакований подарунок|Cadeau emballé
christmas-ornament|Ozdoba na stromek|Ялинкова прикраса|Décoration de sapin
christmas-wreath|Adventní věnec|Адвентовий вінок|Couronne de l’Avent
christmas-candle|Svíčka|Свічка|Bougie
christmas-bell|Zvonek|Дзвіночок|Clochette
christmas-star|Vánoční hvězda|Різдвяна зірка|Étoile de Noël
christmas-gingerbread|Perníková postavička|Пряникова фігурка|Bonhomme en pain d’épices
christmas-cookie|Vánoční cukroví|Різдвяне печиво|Biscuit de Noël
christmas-stocking|Vánoční punčocha|Різдвяна шкарпетка|Chaussette de Noël
christmas-candy-cane|Cukrová hůlka|Цукрова тростинка|Sucre d’orge
christmas-sleigh|Saně|Сани|Traîneau
christmas-deer|Jelen|Олень|Cerf
christmas-fish|Ryba|Риба|Poisson
christmas-church|Kostel|Церква|Église
christmas-music|Notový zápis|Ноти|Partition
@Easter|Velikonoce|Великдень|Pâques
easter-painted-egg|Kraslice|Писанка|Œuf peint
easter-eggs|Zdobená vajíčka|Прикрашені яйця|Œufs décorés
easter-basket|Velikonoční košík|Великодній кошик|Panier de Pâques
easter-rabbit|Králík|Кролик|Lapin
easter-chick|Kuře|Курча|Poussin
easter-hatching|Líhnoucí se kuře|Курча, що вилуплюється|Poussin qui éclot
easter-lamb|Jehně|Ягня|Agneau
easter-hen|Slepice|Курка|Poule
easter-willow|Kočičky|Вербові котики|Chatons de saule
easter-ribbons|Stužky|Стрічки|Rubans
easter-whip|Pomlázka|Плетена вербова гілка|Branche de saule tressée
easter-bread|Mazanec|Солодкий великодній хліб|Brioche de Pâques
easter-daffodil|Narcis|Нарцис|Jonquille
@New Year|Nový rok|Новий рік|Nouvel An
newyear-calendar|Kalendář|Календар|Calendrier
newyear-sunrise|Východ slunce|Схід сонця|Lever du soleil
newyear-notebook|Sešit|Зошит|Cahier
newyear-pencil|Tužka|Олівець|Crayon
newyear-compass|Kompas|Компас|Boussole
newyear-seedling|Sazenice|Саджанець|Jeune pousse
newyear-door|Dveře|Двері|Porte
newyear-horseshoe|Podkova|Підкова|Fer à cheval
newyear-clover|Čtyřlístek|Чотирилиста конюшина|Trèfle à quatre feuilles
newyear-dove|Holubice|Голубка|Colombe
@New Year's Eve|Silvestr|Переддень Нового року|Réveillon du Nouvel An
eve-fireworks|Ohňostroj|Феєрверк|Feu d’artifice
eve-sparkler|Prskavka|Бенгальський вогник|Cierge magique
eve-party-popper|Konfetové dělo|Хлопавка|Canon à confettis
eve-confetti|Konfety|Конфеті|Confettis
eve-balloon|Balónek|Повітряна кулька|Ballon de baudruche
eve-party-hat|Papírová čepička|Святковий ковпак|Chapeau de fête
eve-midnight|Hodiny ukazující půlnoc|Годинник на північ|Horloge à minuit
eve-drink|Slavnostní nápoj|Святковий напій|Boisson de fête
eve-microphone|Mikrofon|Мікрофон|Microphone
eve-disco|Diskokoule|Дискокуля|Boule à facettes
`;
const names=new Map(data.trim().split('\n').map(row=>{
 const [key,cs,uk,fr]=row.split('|');return [key,{cs,uk,fr}];
}));
const locale=()=>document.documentElement.lang;
const label=(key,fallback,lang=locale())=>names.get(key)?.[lang]||fallback;
window.ThinkFreelyObjectLocales=Object.freeze({label,locale});
})();
