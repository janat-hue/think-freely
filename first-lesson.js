/* The optional introduction never changes the pupil's artwork. */
(()=>{
'use strict';
const text={
 en:["For parents and carers","Let your child build a scene, for example outside a bakery, and add a character. Ask: “What’s happening here?” or “What would change if this person arrived late?” Listen to their explanation rather than correcting the picture.","For teachers","Start with a question pupils can answer with a picture and a short explanation: “How can you tell it’s a right angle?” or “What does a frog need by the pond?” In history, compare a reconstruction with a source from the period. In pairs, one pupil builds and the other asks why.","For pupils: what to try next","Build and draw a circuit, or plan a fictional character’s day. Add arrows, numbers or words to show what matters and explain why. Or start a picture dictionary: add a new word next to a picture and record yourself using it in a sentence.","Back to the board"],
 cs:["Pro rodiče a další pečující","Nechte dítě poskládat scénu, třeba před pekárnou, a přidat postavu. Zeptejte se: „Co se tu děje?“ nebo „Co by se změnilo, kdyby postava přišla pozdě?“ Poslechněte si jeho vysvětlení, místo abyste obrázek opravovali.","Pro učitele","Začněte otázkou, na kterou žáci odpoví obrázkem a krátkým vysvětlením: „Jak poznáš pravý úhel?“ nebo „Co potřebuje žába u rybníka?“ V dějepise porovnejte rekonstrukci s dobovým pramenem. Ve dvojici jeden žák tvoří, druhý se ptá na důvod.","Pro žáky: co zkusit dál","Sestav nákres elektrického obvodu nebo vymysli den fiktivní postavy. Přidej šipky, čísla nebo slova, aby bylo jasné, co je důležité a proč. Nebo začni vlastní obrázkový slovníček: k obrázku připiš nové slovo a nahraj větu, ve které ho použiješ.","Zpět k tabuli"],
 de:["Für Eltern und Bezugspersonen","Lassen Sie Ihr Kind eine Szene gestalten, etwa vor einer Bäckerei, und eine Figur hinzufügen. Fragen Sie: „Was passiert hier?“ oder „Was wäre anders, wenn die Figur zu spät käme?“ Hören Sie sich lieber die Erklärung an, statt das Bild zu korrigieren.","Für Lehrkräfte","Beginnen Sie mit einer Frage, die sich mit einem Bild und einer kurzen Erklärung beantworten lässt: „Woran erkennst du einen rechten Winkel?“ oder „Was braucht ein Frosch am Teich?“ Vergleichen Sie im Geschichtsunterricht eine Rekonstruktion mit einer Quelle aus der Zeit. Zu zweit gestaltet ein Kind, das andere fragt nach dem Warum.","Für Schülerinnen und Schüler: Was du als Nächstes ausprobieren kannst","Zeichne einen Stromkreis oder plane den Tag einer erfundenen Figur. Zeig mit Pfeilen, Zahlen oder Wörtern, worauf es ankommt und warum. Oder beginne ein eigenes Bildwörterbuch: Schreib ein neues Wort neben ein Bild und nimm einen Satz mit dem Wort auf.","Zurück zur Tafel"],
 fr:["Pour les parents et les proches","Laissez votre enfant composer une scène, par exemple devant une boulangerie, et y placer un personnage. Demandez : « Que se passe-t-il ici ? » ou « Qu’est-ce qui changerait si le personnage arrivait en retard ? » Écoutez son explication plutôt que de corriger l’image.","Pour les enseignants","Commencez par une question à laquelle les élèves peuvent répondre avec un dessin et une courte explication : « Comment reconnais-tu un angle droit ? » ou « De quoi une grenouille a-t-elle besoin près de l’étang ? » En histoire, comparez une reconstitution à une source d’époque. En binôme, un élève crée et l’autre demande pourquoi.","Pour les élèves : à essayer ensuite","Compose le schéma d’un circuit électrique ou imagine la journée d’un personnage fictif. Ajoute des flèches, des nombres ou des mots pour montrer ce qui compte et pourquoi. Ou commence ton dictionnaire illustré : écris un mot nouveau à côté d’une image et enregistre une phrase où tu l’utilises.","Retour au tableau"],
 uk:["Для батьків та опікунів","Нехай дитина складе сцену, наприклад біля пекарні, і додасть персонажа. Запитайте: «Що тут відбувається?» або «Що змінилося б, якби персонаж запізнився?» Послухайте пояснення дитини, замість того щоб виправляти малюнок.","Для вчителів","Почніть із запитання, на яке можна відповісти малюнком і коротким поясненням: «Як розпізнати прямий кут?» або «Що потрібно жабі біля ставка?» На уроці історії порівняйте реконструкцію з джерелом тієї доби. У парі одна дитина створює сцену, а інша запитує, чому саме так.","Для учнів: що спробувати далі","Створи схему електричного кола або придумай день вигаданого персонажа. Додай стрілки, числа чи слова, щоб показати, що важливо й чому. Або почни власний ілюстрований словничок: підпиши зображення новим словом і запиши речення з ним.","Назад до дошки"],
 es:["Para familias y personas cuidadoras","Deja que tu peque cree una escena, por ejemplo delante de una panadería, y añada un personaje. Pregunta: «¿Qué está pasando aquí?» o «¿Qué cambiaría si el personaje llegara tarde?». Escucha su explicación en lugar de corregir el dibujo.","Para docentes","Empieza con una pregunta que pueda responderse con un dibujo y una explicación breve: «¿Cómo reconoces un ángulo recto?» o «¿Qué necesita una rana junto al estanque?». En historia, compara una reconstrucción con una fuente de la época. Por parejas, una persona crea y la otra pregunta por qué.","Para el alumnado: qué puedes probar después","Dibuja un circuito eléctrico o imagina el día de un personaje ficticio. Añade flechas, números o palabras para mostrar qué importa y por qué. O empieza tu diccionario ilustrado: escribe una palabra nueva junto a una imagen y graba una frase en la que la uses.","Volver a la pizarra"],
};
const menuCopy={
 en:["Ready-made pictures and ideas","Step by step"],
 cs:["Hotové obrázky a nápady","Krok za krokem"],
 uk:["Готові зображення та ідеї","Крок за кроком"],
 de:["Fertige Bilder und Ideen","Schritt für Schritt"],
 fr:["Images et idées pour commencer","Pas à pas"],
 es:["Imágenes e ideas para empezar","Paso a paso"],
 sk:["Hotové obrázky a nápady","Krok za krokom"],
 it:["Immagini e idee per cominciare","Passo dopo passo"],
};
const dogStart={
 en:["When the dog speaks","Tap a bubble and change one line.","Open the comic on a new board","More tips","When you’re ready, try another tool. What can you do with it your own way?"],
 cs:["Když pes promluví","Klepni na bublinu a změň jednu větu.","Otevřít komiks na nové tabuli","Další tipy","Až budeš chtít, vyzkoušej další nástroj. Co s ním můžeš udělat po svém?"],
 uk:["Коли пес заговорив","Натисни на бульбашку й зміни одне речення.","Відкрити комікс на новій дошці","Більше порад","Як захочеш, спробуй інший інструмент. Що ти можеш зробити з ним по-своєму?"],
 de:["Wenn der Hund spricht","Tippe auf eine Blase und ändere einen Satz.","Comic auf einer neuen Tafel öffnen","Weitere Tipps","Wenn du magst, probiere ein anderes Werkzeug aus. Was kannst du damit auf deine Art machen?"],
 fr:["Quand le chien parle","Touche une bulle et change une phrase.","Ouvrir la BD sur un nouveau tableau","Autres conseils","Quand tu veux, essaie un autre outil. Que peux-tu en faire à ta façon ?"],
 es:["Cuando el perro habla","Toca un bocadillo y cambia una frase.","Abrir el cómic en una pizarra nueva","Más consejos","Cuando quieras, prueba otra herramienta. ¿Qué puedes hacer con ella a tu manera?"],
 sk:["Keď pes prehovorí","Ťukni na bublinu a zmeň jednu vetu.","Otvoriť komiks na novej tabuli","Ďalšie tipy","Keď budeš chcieť, vyskúšaj ďalší nástroj. Čo s ním môžeš urobiť po svojom?"],
 it:["Quando il cane parla","Tocca un fumetto e cambia una frase.","Apri il fumetto su una nuova lavagna","Altri suggerimenti","Quando vuoi, prova un altro strumento. Che cosa puoi fare a modo tuo?"],
};
const pupilIdeas={
en:[
 ['Physics','Draw a battery, a bulb and a switch. Make two versions: one with the switch open and one with it closed. In which drawing could the bulb light up? Show why.'],
 ['Maths and geometry','On a square grid, draw a 3 × 3 square and a 2 × 4 rectangle. Compare their perimeters and areas. Mark how you worked each one out.'],
 ['Chemistry','Draw an ice cube and a glass of water. Add a third box for water vapour, which you cannot see. Label the three states. What changes and what stays the same?'],
 ['Biology','Sketch a mountain stream and a pond side by side. Add a trout and a carp. Where would you put each fish? Draw or label a clue that helped you decide.'],
 ['Geography','Sketch a river from its source to a reservoir. Use arrows to show which way the water flows. Where might a smaller stream join it?'],
 ['History','Open the street from around 1900. Circle two details you can see. Choose one detail you would check in a photograph from the time. What would you look for?'],
 ['Health and wellbeing','Draw an imaginary pupil’s afternoon. Make room for one thing they need to do and one thing that helps them rest. Why did you put them in that order?'],
 ["Creative writing: What if your dog spoke?", "Imagine the dog in the picture has just spoken. Try a different first line in a speech bubble. Add what the child is thinking in a thought bubble. Write a short story in Write / speak, or record it in the dog’s voice.",true]
],
cs:[
 ['Fyzika','Nakresli baterii, žárovku a vypínač. Udělej dvě verze obvodu: s rozpojeným a se sepnutým vypínačem. Ve které může žárovka svítit? Ukaž proč.'],
 ['Matematika a geometrie','Na čtvercovou síť nakresli čtverec 3 × 3 a obdélník 2 × 4. Porovnej jejich obvody a obsahy. V obrázku vyznač, jak jsi je zjistil/a.'],
 ['Chemie','Nakresli kostku ledu a sklenici vody. Přidej třetí políčko pro vodní páru, která není vidět. Pojmenuj tři skupenství. Co se mění a co zůstává stejné?'],
 ['Přírodopis','Načrtni vedle sebe horský potok a rybník. Přidej pstruha a kapra. Kam bys dal/a každou rybu? Nakresli nebo popiš, co ti při rozhodování pomohlo.'],
 ['Zeměpis','Načrtni řeku od pramene k vodní nádrži. Šipkami ukaž směr proudění. Kde by se do řeky mohl vlévat menší potok?'],
 ['Dějepis','Otevři scénu Ulice kolem roku 1900. Zakroužkuj dva detaily. Jeden si vyber k ověření na dobové fotce. Co bys na ní hledal/a?'],
 ['Výchova ke zdraví','Nakresli odpoledne vymyšlené postavy. Najdi místo pro jednu povinnost a jednu věc, při které si odpočine. Proč jsi zvolil/a právě tohle pořadí?'],
 ["Tvořivé psaní: Co kdyby tvůj pes promluvil?", "Představ si, že pes na obrázku právě promluvil. Vymysli mu jinou větu do bubliny Mluví. Do bubliny Myslí napiš, co si dítě pomyslí. V režimu Piš nebo mluv napiš krátký příběh nebo ho namluv jako pes.",true]
],
uk:[
 ['Фізика','Намалюй батарейку, лампочку й вимикач. Зроби два варіанти кола: з розімкненим і замкненим вимикачем. У якому лампочка може світитися? Покажи чому.'],
 ['Математика й геометрія','На сітці намалюй квадрат 3 × 3 і прямокутник 2 × 4. Порівняй їхні периметри й площі. Познач на малюнку, як ти їх визначив чи визначила.'],
 ['Хімія','Намалюй кубик льоду й склянку води. Додай третє поле для водяної пари, якої не видно. Назви три стани. Що змінюється, а що залишається тим самим?'],
 ['Біологія','Намалюй поруч гірський струмок і ставок. Додай форель і коропа. Де місце кожної риби? Намалюй або підпиши підказку, яка допомогла вирішити.'],
 ['Географія','Намалюй річку від джерела до водосховища. Стрілками покажи, куди тече вода. Де в річку міг би впадати менший струмок?'],
 ['Історія','Відкрий сцену вулиці приблизно 1900 року. Обведи дві деталі. Обери одну, щоб перевірити її за фотографією того часу. Що ти шукатимеш?'],
 ['Здоров’я і добробут','Намалюй другу половину дня вигаданого героя. Знайди місце для однієї справи, яку треба зробити, і одного заняття для відпочинку. Чому саме в такому порядку?'],
 ["Творче письмо: а що, як твій пес заговорить?", "Уяви, що пес на малюнку щойно заговорив. Вигадай іншу репліку для пса й запиши її в бульбашці мовлення. А думку дитини запиши в бульбашці думок. У режимі «Пиши або говори» напиши коротку історію або запиши її від імені пса.",true]
],
fr:[
 ['Physique','Dessine une pile, une ampoule et un interrupteur. Fais deux versions du circuit : interrupteur ouvert puis fermé. Dans quel dessin l’ampoule pourrait-elle s’allumer ? Montre pourquoi.'],
 ['Mathématiques et géométrie','Sur un quadrillage, dessine un carré de 3 × 3 et un rectangle de 2 × 4. Compare leurs périmètres et leurs aires. Indique sur ton dessin comment tu les as trouvés.'],
 ['Chimie','Dessine un glaçon et un verre d’eau. Ajoute une case pour la vapeur d’eau, qui est invisible. Nomme les trois états. Qu’est-ce qui change ? Qu’est-ce qui reste identique ?'],
 ['Biologie','Dessine côte à côte un torrent de montagne et un étang. Ajoute une truite et une carpe. Où mettrais-tu chaque poisson ? Dessine ou note un indice qui t’a aidé à choisir.'],
 ['Géographie','Dessine une rivière de sa source à une retenue d’eau. Indique avec des flèches dans quel sens l’eau coule. Où un ruisseau pourrait-il rejoindre la rivière ?'],
 ['Histoire','Ouvre la scène d’une rue vers 1900. Entoure deux détails. Choisis-en un à vérifier sur une photo de l’époque. Qu’y chercherais-tu ?'],
 ['Santé et bien-être','Dessine l’après-midi d’un personnage inventé. Prévois une chose qu’il doit faire et une autre qui l’aide à se reposer. Pourquoi dans cet ordre ?'],
 ["Écriture créative : et si ton chien parlait ?", "Imagine que le chien de l’image vient de parler. Invente une autre réplique pour le chien et écris-la dans une bulle de dialogue. Ajoute ce que pense l’enfant dans une bulle de pensée. Dans Écrire ou parler, écris une courte histoire ou enregistre-la en prenant la voix du chien.",true]
],
de:[
 ['Physik','Zeichne eine Batterie, eine Glühlampe und einen Schalter. Zeichne zwei Stromkreise: einen mit offenem und einen mit geschlossenem Schalter. In welcher Zeichnung könnte die Lampe leuchten? Zeig, warum.'],
 ['Mathematik und Geometrie','Zeichne auf einem Kästchenraster ein Quadrat mit 3 × 3 und ein Rechteck mit 2 × 4 Kästchen. Vergleiche Umfang und Flächeninhalt. Markiere, wie du beides herausgefunden hast.'],
 ['Chemie','Zeichne einen Eiswürfel und ein Glas Wasser. Lass ein drittes Feld für unsichtbaren Wasserdampf frei. Benenne die drei Aggregatzustände. Was ändert sich, was bleibt gleich?'],
 ['Biologie','Skizziere einen Bergbach und einen Teich nebeneinander. Füge eine Forelle und einen Karpfen hinzu. Welcher Fisch passt wohin? Zeichne oder beschrifte einen Hinweis, der dir beim Entscheiden geholfen hat.'],
 ['Geografie','Skizziere einen Fluss von der Quelle bis zum Stausee. Zeige mit Pfeilen, in welche Richtung das Wasser fließt. Wo könnte ein kleiner Bach in den Fluss münden?'],
 ['Geschichte','Öffne die Straßenszene um 1900. Kreise zwei Details ein. Wähle eines aus, das du auf einem Foto aus jener Zeit prüfen würdest. Wonach würdest du suchen?'],
 ['Gesundheit und Wohlbefinden','Zeichne den Nachmittag einer erfundenen Figur. Plane eine Aufgabe ein, die sie erledigen muss, und etwas, das ihr beim Ausruhen hilft. Warum in dieser Reihenfolge?'],
 ["Kreatives Schreiben: Was wäre, wenn dein Hund sprechen könnte?", "Stell dir vor, der Hund auf dem Bild hat gerade gesprochen. Schreib einen anderen Satz für den Hund in eine Sprechblase. Schreib in eine Gedankenblase, was das Kind denkt. Schreib unter Schreiben / Sprechen eine kurze Geschichte oder nimm sie mit der Stimme des Hundes auf.",true]
],
es:[
 ['Física','Dibuja una pila, una bombilla y un interruptor. Haz dos versiones del circuito: una con el interruptor abierto y otra con el interruptor cerrado. ¿En cuál podría encenderse la bombilla? Muestra por qué.'],
 ['Matemáticas y geometría','En una cuadrícula, dibuja un cuadrado de 3 × 3 y un rectángulo de 2 × 4. Compara sus perímetros y áreas. Marca en el dibujo cómo los has calculado.'],
 ['Química','Dibuja un cubito de hielo y un vaso de agua. Añade un tercer recuadro para el vapor de agua, que no se ve. Nombra los tres estados. ¿Qué cambia y qué sigue igual?'],
 ['Biología','Dibuja un arroyo de montaña y un estanque uno al lado del otro. Añade una trucha y una carpa. ¿Dónde pondrías cada pez? Dibuja o anota una pista que te haya ayudado a decidir.'],
 ['Geografía','Dibuja un río desde su nacimiento hasta un embalse. Usa flechas para señalar hacia dónde corre el agua. ¿Dónde podría desembocar en el río un arroyo más pequeño?'],
 ['Historia','Abre la escena de una calle hacia 1900. Rodea dos detalles. Elige uno para comprobarlo en una foto de la época. ¿Qué buscarías?'],
 ['Salud y bienestar','Dibuja la tarde de un personaje imaginario. Incluye una tarea que tiene que hacer y algo que le ayude a descansar. ¿Por qué lo has colocado en ese orden?'],
 ["Escritura creativa: ¿y si tu perro hablara?", "Imagina que el perro de la imagen acaba de hablar. Inventa otra frase para el perro y escríbela en un bocadillo. Añade lo que piensa el niño en una burbuja de pensamiento. En «Escribe o habla», escribe una historia breve o grábala con la voz del perro.",true]
]
};
const writingImageAlt={
 en:'A dog on a sofa says, “Hey, it’s too hot in here. How ’bout opening the window?” A surprised girl thinks, “What? Is he really talking to me?”',
 cs:'Psovi na gauči je horko a chce otevřít okno. Dívka si říká: „Cože? On na mě vážně mluví?“ Bubliny jsou v angličtině.',
 uk:'Псу на дивані спекотно, тож він просить відчинити вікно. Дитина дивується, що пес до неї заговорив. Текст у бульбашках англійською.',
 fr:'Le chien a trop chaud sur le canapé et demande qu’on ouvre la fenêtre. L’enfant se demande si le chien lui parle vraiment. Les bulles sont en anglais.',
 de:'Dem Hund auf dem Sofa ist zu heiß. Er möchte, dass jemand das Fenster öffnet. Das Kind fragt sich, ob der Hund wirklich mit ihm spricht. Die Blasen sind auf Englisch.',
 es:'El perro tiene calor en el sofá y pide que abran la ventana. La niña se pregunta si el perro le está hablando de verdad. Los bocadillos están en inglés.'
};
const teacherComic={
 "cs": [
  "Komiks: co bude dál?",
  "Promítněte první scénu se psem a dítětem. Nechte třídu vymyslet, co se stane po psí otázce. Dvojice vytvoří další políčko komiksu: poskládají scénu a v bublinách ukážou, co postavy řeknou a co si nechají pro sebe. Nakonec porovnejte dvě různá pokračování.",
  "Ukázka se psem"
 ],
 "en": [
  "Comic strip: what happens next?",
  "Show the opening scene with the dog and the child. Ask the class to imagine what happens after the dog’s question. In pairs, pupils make the next comic panel: they build a scene and use bubbles to show what characters say aloud and what they keep to themselves. Compare two different continuations.",
  "See the talking dog example"
 ],
 "uk": [
  "Комікс: що буде далі?",
  "Покажіть першу сцену з псом і дитиною. Запропонуйте класу уявити, що станеться після запитання пса. У парах учні створюють наступний кадр коміксу: складають сцену й у бульбашках показують, що герої кажуть уголос, а що залишають при собі. Порівняйте два різні продовження.",
  "Приклад із псом"
 ],
 "fr": [
  "Bande dessinée : que se passe-t-il ensuite ?",
  "Projetez la première scène avec le chien et l’enfant. Demandez à la classe d’imaginer ce qui se passe après la question du chien. En binômes, les élèves créent la case suivante : ils composent la scène et montrent dans des bulles ce que les personnages disent à voix haute ou gardent pour eux. Comparez deux suites différentes.",
  "Voir l’exemple du chien qui parle"
 ],
 "de": [
  "Comic: Wie geht es weiter?",
  "Zeigen Sie die erste Szene mit dem Hund und dem Kind. Lassen Sie die Klasse überlegen, was nach der Frage des Hundes passiert. Zu zweit gestalten die Lernenden das nächste Comicbild. In Sprech- und Gedankenblasen zeigen sie, was die Figuren laut sagen und was sie für sich behalten. Vergleichen Sie zwei verschiedene Fortsetzungen.",
  "Beispiel mit dem sprechenden Hund"
 ],
 "es": [
  "Cómic: ¿qué pasa después?",
  "Proyecta la primera escena con el perro y el niño. Pide a la clase que imagine qué pasa después de la pregunta del perro. En parejas, el alumnado crea la siguiente viñeta: compone la escena y muestra en bocadillos lo que los personajes dicen en voz alta y lo que se guardan para sí. Comparad dos continuaciones distintas.",
  "Ver el ejemplo del perro que habla"
 ]
};
const ideaResources=[
 {href:'https://openstax.org/books/physics/pages/19-2-series-circuits',text:{
  en:'Circuit diagrams · OpenStax',cs:'Schémata obvodů · OpenStax (anglicky)',uk:'Схеми кіл · OpenStax (англійською)',fr:'Schémas de circuits · OpenStax (en anglais)',de:'Schaltbilder · OpenStax (Englisch)',es:'Esquemas de circuitos · OpenStax (en inglés)'}},
 {href:'https://openstax.org/books/prealgebra-2e/pages/9-4-use-properties-of-rectangles-triangles-and-trapezoids',text:{
  en:'Perimeter and area · OpenStax',cs:'Obvod a obsah · OpenStax (anglicky)',uk:'Периметр і площа · OpenStax (англійською)',fr:'Périmètre et aire · OpenStax (en anglais)',de:'Umfang und Flächeninhalt · OpenStax (Englisch)',es:'Perímetro y área · OpenStax (en inglés)'}}
];
const keys='parentsTitle parents teachersTitle teachers nextTitle next back'.split(' ');
const root=document.getElementById('first-lesson');
const nodes=new Map([...root.querySelectorAll('[data-lesson]')].map(el=>[el.dataset.lesson,el]));
const privacyLink=document.getElementById("dataPrivacyLink");
const privacyText={"cs":["Data a soukromí","Otevírá se v nové kartě, tvoje rozpracovaná tabule zůstane otevřená.","data-privacy.cs.html"],"en":["Data & Privacy","Opens in a new tab so your board stays open.","data-privacy.html"],"de":["Daten und Datenschutz","Öffnet einen neuen Tab. Deine Tafel bleibt geöffnet.","data-privacy.de.html"],"fr":["Données et vie privée","S’ouvre dans un nouvel onglet pour que ton tableau reste ouvert.","data-privacy.fr.html"],"uk":["Дані та приватність","Відкриється в новій вкладці, а твоя дошка залишиться відкритою.","data-privacy.uk.html"],"es":["Datos y privacidad","Se abre en otra pestaña para que tu pizarra siga abierta.","data-privacy.es.html"],"sk":["Údaje a súkromie","Otvorí sa na novej karte, tvoja tabuľa zostane otvorená.","data-privacy.sk.html"],"it":["Dati e privacy","Si apre in una nuova scheda, così la tua lavagna resta aperta.","data-privacy.it.html"]};
for(const [locale,extra] of Object.entries(window.ThinkFreelyIntroLocales||{})){
 text[locale]=extra.text.slice(13);pupilIdeas[locale]=extra.pupilIdeas;writingImageAlt[locale]=extra.writingImageAlt;teacherComic[locale]=extra.teacherComic;
 extra.resources.forEach((value,i)=>{ideaResources[i].text[locale]=value;});
}
const languageUsage={
 en:{
  pupil:'Choose one of eight languages for the board, including Slovak and Italian. To practise a different language, open Words & sentences, choose your practice language and level, then use 🔊 Listen to pronunciation and tap a word or sentence. It plays only if your device has a voice for that language.',
  family:'Let your child keep the board in a language they know, such as Slovak, while practising Italian or another language. Pick a picture together. If audio is available, listen to one example and ask your child to say something about the picture in their own words.',
  teacher:'Give everyone the same picture. Let pupils choose the board language and their own practice language and level. For pronunciation, they can listen to a word or sentence, then say or record their own version. Think Freely does not grade how they speak.'
 },
 cs:{
  pupil:'Nahoře vyber jazyk tabule. Na výběr je osm jazyků včetně slovenštiny a italštiny. Ve Slovech a větách si můžeš zvlášť zvolit jazyk, který se učíš, i úroveň. Zapni 🔊 Poslech výslovnosti a klepni na slovo nebo větu. Ozve se, pokud má zařízení hlas pro daný jazyk.',
  family:'Dítě může tabuli ovládat třeba slovensky a přitom si procvičovat italštinu. Vyberte spolu obrázek. Jestli je dostupný poslech, pusťte si jednu ukázku a nechte dítě říct něco o obrázku vlastními slovy.',
  teacher:'Začněte se stejným obrázkem pro celou třídu. Žáci si sami vyberou jazyk ovládání, jazyk k procvičování i úroveň. Když je dostupný hlas, můžou si poslechnout slovo nebo větu a pak zkusit říct či nahrát vlastní. Tabule výslovnost nehodnotí.'
 },
 sk:{
  pupil:'Hore si vyber, v akom jazyku chceš tabuľu ovládať. Na výber je osem jazykov vrátane slovenčiny a taliančiny. V časti Slová a vety si zvlášť zvoľ jazyk na precvičovanie a úroveň. Zapni 🔊 Vypočuť si výslovnosť a ťukni na slovo alebo vetu. Ozve sa, ak má zariadenie hlas pre daný jazyk.',
  family:'Dieťa môže tabuľu ovládať napríklad po slovensky a pritom si precvičovať taliančinu. Vyberte spolu obrázok. Ak je zvuk k dispozícii, vypočujte si jednu ukážku a nechajte dieťa povedať o obrázku niečo vlastnými slovami.',
  teacher:'Začnite s rovnakým obrázkom pre celú triedu. Žiaci si sami vyberú jazyk tabule, jazyk na precvičovanie aj úroveň. Ak je hlas k dispozícii, môžu si vypočuť slovo alebo vetu a potom skúsiť povedať alebo nahrať vlastnú. Tabuľa výslovnosť nehodnotí.'
 },
 it:{
  pupil:'In alto puoi scegliere la lingua della lavagna: ce ne sono otto, tra cui l’italiano e lo slovacco. In Parole e frasi scegli a parte la lingua da esercitare e il livello. Attiva 🔊 Ascolta la pronuncia e tocca una parola o una frase. La sentirai se sul dispositivo è disponibile una voce per quella lingua.',
  family:'Lasciate che chi impara usi la lavagna in una lingua familiare, per esempio lo slovacco, e si eserciti in italiano. Scegliete insieme un’immagine. Se l’audio è disponibile, ascoltate un esempio e chiedete a chi impara di dire qualcosa sull’immagine con parole proprie.',
  teacher:'Partite dalla stessa immagine per tutta la classe. Lasciate che ciascuno scelga la lingua della lavagna, quella da esercitare e il proprio livello. Se la voce è disponibile, si può ascoltare una parola o una frase e poi provare a dire o registrare la propria versione. La lavagna non valuta la pronuncia.'
 },
 de:{
  pupil:'Oben wählst du die Tafelsprache. Es gibt acht Sprachen, darunter Slowakisch und Italienisch. Unter Wörter und Sätze kannst du Übungssprache und Niveau getrennt auswählen. Aktiviere 🔊 Aussprache anhören und tippe auf ein Wort oder einen Satz. Du hörst die Aussprache, wenn dein Gerät eine passende Stimme hat.',
  family:'Ihr Kind kann die Tafel in einer vertrauten Sprache wie Slowakisch bedienen und gleichzeitig Italienisch üben. Wählen Sie gemeinsam ein Bild. Wenn eine Stimme verfügbar ist, hören Sie sich ein Beispiel an. Lassen Sie Ihr Kind dann mit eigenen Worten etwas zum Bild sagen.',
  teacher:'Beginnen Sie mit demselben Bild für die ganze Klasse. Die Lernenden wählen Tafelsprache, Übungssprache und Niveau selbst. Wenn eine Stimme verfügbar ist, können sie ein Wort oder einen Satz anhören und dann eine eigene Version sprechen oder aufnehmen. Die Tafel bewertet die Aussprache nicht.'
 },
 fr:{
  pupil:'En haut, choisis la langue du tableau. Huit langues sont proposées, dont le slovaque et l’italien. Dans Mots et phrases, choisis séparément la langue à pratiquer et ton niveau. Active 🔊 Écouter la prononciation, puis touche un mot ou une phrase. Tu l’entendras si ton appareil dispose d’une voix pour cette langue.',
  family:'Votre enfant peut utiliser le tableau dans une langue qu’il connaît, comme le slovaque, tout en pratiquant l’italien. Choisissez une image ensemble. Si la lecture audio est disponible, écoutez un exemple et laissez votre enfant parler de l’image avec ses propres mots.',
  teacher:'Partez de la même image pour toute la classe. Laissez les élèves choisir la langue du tableau, la langue à pratiquer et leur niveau. Si une voix est disponible, ils peuvent écouter un mot ou une phrase, puis dire ou enregistrer leur propre version. Le tableau n’évalue pas la prononciation.'
 },
 es:{
  pupil:'Elige arriba el idioma de la pizarra. Hay ocho, entre ellos el eslovaco y el italiano. En Palabras y frases puedes elegir por separado el idioma que quieres practicar y el nivel. Activa 🔊 Escuchar la pronunciación y toca una palabra o una frase. La oirás si tu dispositivo tiene una voz para ese idioma.',
  family:'El niño o la niña puede usar la pizarra en un idioma que conozca, como el eslovaco, y practicar italiano al mismo tiempo. Elegid una imagen juntos. Si hay audio disponible, escuchad un ejemplo y dejad que os cuente algo de la imagen con sus propias palabras.',
  teacher:'Partid de la misma imagen para toda la clase. Cada estudiante elige el idioma de la pizarra, el que quiere practicar y su nivel. Si hay una voz disponible, pueden escuchar una palabra o una frase y luego decir o grabar su propia versión. La pizarra no evalúa la pronunciación.'
 },
 uk:{
  pupil:'Угорі вибери мову дошки. Є вісім мов, зокрема словацька й італійська. У розділі «Слова й речення» окремо вибери мову для вправ і свій рівень. Увімкни «🔊 Послухати вимову» й торкнися слова чи речення. Ти почуєш його, якщо на пристрої є голос для цієї мови.',
  family:'Дитина може користуватися дошкою знайомою мовою, наприклад словацькою, і водночас практикувати італійську. Виберіть зображення разом. Якщо доступний звук, послухайте один приклад і попросіть дитину розповісти щось про зображення своїми словами.',
  teacher:'Запропонуйте всьому класу те саме зображення. Нехай кожен сам вибере мову дошки, мову для вправ і рівень. Якщо є голос для потрібної мови, можна послухати слово чи речення, а потім сказати або записати власний варіант. Дошка не оцінює вимову.'
 }
};
const startByRole={
 "en": {
  "pupil": "For a scene, open Backgrounds. For a picture to put on the board, open Objects.",
  "family": "Try one action at a time: choose a scene in Backgrounds, or find a picture in Objects.",
  "teacher": "For a first activity, point to just one button: Backgrounds for a scene, or Objects to find an item."
 },
 "cs": {
  "pupil": "Chceš scénu nebo barvu? Otevři Pozadí. Chceš na tabuli přidat obrázek? Otevři Objekty.",
  "family": "Zkuste nejdřív jednu věc: vyberte scénu přes Pozadí, nebo najděte obrázek přes Objekty.",
  "teacher": "Na začátku ukažte jen jedno tlačítko: Pozadí pro výběr scény, nebo Objekty pro hledání v galerii."
 },
 "sk": {
  "pupil": "Chceš scénu alebo farbu? Otvor Pozadia. Chceš pridať obrázok? Otvor Predmety.",
  "family": "Skúste najprv jednu vec: cez Pozadia vyberte scénu alebo cez Predmety nájdite obrázok.",
  "teacher": "Najprv ukážte len jedno tlačidlo: Pozadia na výber scény alebo Predmety na hľadanie v galérii."
 },
 "it": {
  "pupil": "Per scegliere una scena o un colore, apri Sfondi. Per aggiungere un’immagine, apri Oggetti.",
  "family": "Provate una cosa alla volta: scegliete una scena in Sfondi oppure cercate un’immagine in Oggetti.",
  "teacher": "All’inizio mostrate un solo pulsante: Sfondi per scegliere una scena oppure Oggetti per cercare nella raccolta."
 },
 "de": {
  "pupil": "Öffne Hintergründe für eine Szene oder Farbe und Objekte für ein Bild zum Einfügen.",
  "family": "Probieren Sie erst eine Sache aus: eine Szene unter Hintergründe oder ein Bild unter Objekte.",
  "teacher": "Zeigen Sie am Anfang nur eine Schaltfläche: Hintergründe für eine Szene oder Objekte für die Suche in der Galerie."
 },
 "fr": {
  "pupil": "Ouvre Décors pour choisir une scène ou une couleur, et Objets pour ajouter une image.",
  "family": "Essayez une chose à la fois : choisissez une scène dans Décors ou cherchez une image dans Objets.",
  "teacher": "Au début, montrez un seul bouton : Décors pour choisir une scène ou Objets pour chercher dans la galerie."
 },
 "es": {
  "pupil": "Abre Fondos para elegir una escena o un color, y Objetos para añadir una imagen.",
  "family": "Probad primero una sola cosa: elegid una escena en Fondos o buscad una imagen en Objetos.",
  "teacher": "Al principio, mostrad solo un botón: Fondos para elegir una escena u Objetos para buscar en la galería."
 },
 "uk": {
  "pupil": "Щоб вибрати сцену або колір, відкрий «Тло». Щоб додати зображення, відкрий «Об’єкти».",
  "family": "Спробуйте спочатку щось одне: виберіть сцену в розділі «Тло» або знайдіть зображення в розділі «Об’єкти».",
  "teacher": "На початку покажіть лише одну кнопку: «Тло» для вибору сцени або «Об’єкти» для пошуку в галереї."
 }
};
function comicPreview(host){
 const image=document.createElement('img');image.src='assets/examples/talking-dog-comic.webp';
 image.width=960;image.height=720;image.loading='lazy';image.decoding='async';
 const copy=document.createElement('div'), title=document.createElement('strong'), prompt=document.createElement('p'), link=document.createElement('a'), explore=document.createElement('p');
 link.target='_blank';link.rel='noopener';link.className='ideaSource';
 explore.className='boardExplore';
 copy.append(title,prompt,link,explore);host.append(image,copy);
 return {image,title,prompt,link,explore};
}
const quickCard=comicPreview(document.querySelector('#boardHelp .dogStartPreview'));
const financeCopy={
 cs:['Kam mizí peníze?','Od školního oběda k rozpočtu domácnosti. Hotová lekce pro starší žáky.','Otevřít lekci','cs'],
 en:['Where does the money go?','From school lunch to a household budget. A ready-to-use lesson for older pupils.','Open the lesson','en'],
 sk:['Kam miznú peniaze?','Od školského obeda k rozpočtu domácnosti. Lekcia pre starších žiakov je po česky.','Otvoriť lekciu po česky','cs'],
 uk:['Куди йдуть гроші?','Від шкільного обіду до сімейного бюджету. Урок для старших учнів доступний англійською та чеською.','Відкрити урок англійською','en'],
 de:['Wofür geben wir Geld aus?','Vom Schulessen zum Haushaltsbudget. Die Unterrichtseinheit für ältere Lernende gibt es auf Englisch und Tschechisch.','Unterrichtseinheit auf Englisch öffnen','en'],
 fr:['Où va l’argent ?','Du repas à la cantine au budget du foyer. Cette activité pour les élèves plus âgés est disponible en anglais et en tchèque.','Ouvrir en anglais','en'],
 es:['¿En qué se va el dinero?','Del menú escolar al presupuesto del hogar. Actividad para alumnado de más edad, en inglés y checo.','Abrir en inglés','en'],
 it:['Dove vanno i soldi?','Dal pranzo a scuola al bilancio familiare. Attività per studenti più grandi, in inglese e in ceco.','Apri in inglese','en']
};
function localize(){
 const lang=document.documentElement.lang, words=text[lang]||text.en;
 const tips=languageUsage[lang]||languageUsage.en;
 const [pictures,guides]=menuCopy[lang]||menuCopy.en;
 const [title,prompt,open,more,explore]=dogStart[lang]||dogStart.en;
 nodes.get('toggle').textContent=pictures;
 const [financeTitle,financeIntro,financeOpen,financeLang]=financeCopy[lang]||financeCopy.en;
 document.getElementById('financeLessonTitle').textContent=financeTitle;
 document.getElementById('financeLessonIntro').textContent=financeIntro;
 const financeLink=document.getElementById('openFinanceLesson');
 financeLink.textContent=financeOpen;
 financeLink.href='rodinny-rozpocet.html?lang='+financeLang;

 document.getElementById('stepGuidesTitle').textContent=guides;
 document.querySelector('#boardHelpMore > summary').textContent=more;
 quickCard.image.alt=writingImageAlt[lang]||writingImageAlt.en;
 quickCard.title.textContent=title;
 quickCard.prompt.textContent=prompt;
 quickCard.link.href='?lang='+encodeURIComponent(lang)+'&example=talking-dog#art';
 quickCard.link.textContent=open;
 quickCard.explore.textContent=explore;
 for(const el of root.querySelectorAll('[data-usage-tip]')){
  const role=el.dataset.usageTip;
  el.textContent=(startByRole[lang]||startByRole.en)[role]+' '+tips[role];
 }
 for(let i=0;i<keys.length;i++)nodes.get(keys[i]).textContent=words[i];
 const ideas=(pupilIdeas[lang]||pupilIdeas.en).map(([name,instruction,illustrated],i)=>{
  const item=document.createElement('li'),label=document.createElement('strong');
  label.textContent=name+'. ';
  item.append(label,document.createTextNode(instruction));
  if(ideaResources[i]){
   const {href,text}=ideaResources[i],wrap=document.createElement('div'),link=document.createElement('a');
   link.className='ideaSource';link.href=href;link.target='_blank';link.rel='noopener noreferrer';
   link.textContent=text[lang]||text.en;
   wrap.append(link);item.append(wrap);
  }
  if(illustrated){
   item.id='creative-writing-example';
   const image=document.createElement('img');image.className='creativeWritingPicture';
   image.src='assets/examples/talking-dog-comic.webp';
   image.alt=writingImageAlt[lang]||writingImageAlt.en;
   image.loading='lazy';image.decoding='async';image.width=960;image.height=720;
   item.append(image);
  }
  return item;
 });
 document.getElementById('pupilIdeaList').replaceChildren(...ideas);
 const [comicTitle,comicTip,comicLink]=teacherComic[lang]||teacherComic.en;
 document.getElementById('teacherComicTitle').textContent=comicTitle;
 document.getElementById('teacherComicTip').textContent=comicTip;
 document.getElementById('openComicExample').textContent=comicLink;
 const translate=window.ThinkFreelyI18n.t;
 root.querySelector('#audio-download-guide').textContent=translate('For MP3, use Share & continue → Save audio. Downloading from the player can save the original recording instead, for example a WebM file.');
 document.getElementById('lessonDigitalHeading').textContent=translate("Digital culture and hygiene");
 document.getElementById('lessonDigitalWarning').textContent=translate("Ask before you record someone else. Don’t send or post a recording anywhere, not even in the class chat, unless everyone you can hear knows about it and has explicitly agreed.");
 document.getElementById('lessonDigitalOthers').textContent=translate("Ask before sharing someone else’s work or photo, too.");
 if(privacyLink){
  const [title,note,href]=privacyText[lang]||privacyText.en;
  privacyLink.href=href;
  privacyLink.firstElementChild.textContent=title;
  privacyLink.lastElementChild.textContent=' '+note;
 }

}
document.addEventListener('thinkfreely:interface-language',localize);
nodes.get('back').addEventListener('click',()=>{
 root.open=false;
 document.getElementById('backgroundToggle').focus();
});
function openLinkedLesson(){
 const sections={'#first-lesson':'first-lesson','#pupil-ideas':'pupil-ideas','#teacher-ideas':'teacher-ideas','#family-ideas':'family-ideas','#audio-download-guide':'first-lesson','#creative-writing-example':'pupil-ideas','#finance-lesson':'first-lesson'};
 const section=sections[location.hash];
 if(!section)return;
 root.open=true;
 document.getElementById(section).open=true;
 const target=['#creative-writing-example','#audio-download-guide','#finance-lesson'].includes(location.hash)?document.getElementById(location.hash.slice(1)):document.getElementById(section);
 requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));
}
window.addEventListener('hashchange',openLinkedLesson);
localize();
openLinkedLesson();
})();
