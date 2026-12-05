/* The optional introduction never changes the pupil's artwork. */
(()=>{
'use strict';
const text={
 en:[
'Try the board (10 minutes)','Where will you put the frog?','Put your story together and ask: “How do you see it?”',
'Think Freely is a board for showing how you think. An image can help you find words, change an idea or tell a story. You don’t need the prettiest picture or the right answer.',
'Build a scene.','In Backgrounds & objects, choose By the pond. Add the tent and the frog, then move the frog. Does that change what might happen next? You can draw a track in the grass or add a note.',
'Write or record two sentences.','Open Write / speak. First say what you see, then imagine what happens next. Use any language or the one you’re learning. For example:',
'I can see a frog next to the tent. Nobody has noticed it yet.',
'Notice one detail.','Read your sentences or listen to the recording. Which detail helps someone picture the scene? Can you make something clearer? Ask someone else: “How do you see it? What did you notice first?” You can open Note after listening below the recording.',
'Decide what to share.','You can save the picture without sending your recording. If your group has opened a Word cloud, you can contribute one word about the mood. The cloud gets the word, not your picture or voice.',
'For parents and carers','Imagine together what happened by the pond. Instead of correcting the picture, ask: “Why did you put the frog there?” or “What would change if it were hiding behind the tent?”',
'For teachers','One device per pair is enough. One pupil speaks; the other names a detail that helped them picture the scene. Then swap. To finish, invite pupils to your Word cloud by QR code: “One word for the mood by the pond?” Each browser can add one word. If answers differ, ask what pupils saw or heard.',
'What to try next','Add your own picture or PDF, draw on a page, save a project to continue later, or use Accessibility to enlarge the text and increase contrast.','Back to the board'],
 cs:[
'Vyzkoušej si tabuli (10 minut)','Kam dáš žábu?','Poskládej svůj příběh a zeptej se: „Jak to vidíš ty?“',
'Think Freely je tabule, na které můžeš ukázat, jak přemýšlíš. Obrázek ti může pomoct najít slova, změnit nápad nebo vyprávět příběh. Nejde o nejhezčí obrázek ani o jednu správnou odpověď.',
'Poskládej scénu.','V nabídce Pozadí a objekty vyber U rybníka. Přidej stan a žábu. Žábu přesuň jinam. Změnilo se tím, co by se v příběhu mohlo stát? Když chceš, dokresli stopu do trávy nebo něco připiš.',
'Napiš nebo nahraj dvě věty.','Otevři Piš nebo mluv. V první větě řekni, co vidíš. Ve druhé vymysli, co se stane dál. Klidně česky nebo v jazyce, který se učíš. Anglicky můžeš začít třeba takhle:',
'I can see a frog next to the tent. Nobody has noticed it yet.',
'Všimni si jednoho detailu.','Přečti si svoje věty nebo si poslechni nahrávku. Co pomáhá druhému představit si scénu? Chceš něco upřesnit? Zeptej se někoho: „Jak to vidíš ty? Co tě zaujalo jako první?“ Pod nahrávkou si můžeš otevřít Poznámku po poslechu.',
'Vyber, co chceš sdílet.','Obrázek si můžeš uložit a nahrávku nikomu posílat nemusíš. Pokud někdo otevřel společný Mrak slov, můžeš přidat jedno slovo pro náladu svého příběhu. Do mraku se pošle jen to slovo, ne tvůj obrázek ani hlas.',
'Pro rodiče','Zkuste si oba představit, co se u rybníka stalo. Místo opravování obrázku se zeptej: „Proč je žába zrovna tady?“ nebo „Co by se změnilo, kdyby byla schovaná za stanem?“',
'Pro učitele','Stačí jedno zařízení na dvojici. Jeden žák mluví, druhý řekne, který detail mu pomohl scénu si představit. Pak se vystřídají. Na závěr můžeš žáky pozvat přes QR kód do Mraku slov a zeptat se anglicky: „One word for the mood by the pond?“ Z jednoho prohlížeče lze přidat jedno slovo. Když se odpovědi liší, zeptej se, co děti v obrázku viděly nebo v nahrávce slyšely.',
'Co můžeš zkusit příště','Vlož vlastní obrázek nebo PDF, kresli přes stránku, ulož rozdělaný projekt nebo si v Přístupnosti zvětši písmo a zapni vyšší kontrast.','Zpět k tabuli'],
 de:[
'Probiere die Tafel aus (10 Minuten)','Wohin setzt du den Frosch?','Baue deine Geschichte und frag: „Wie siehst du das?“',
'Auf der Tafel von Think Freely kannst du zeigen, wie du denkst. Ein Bild kann dir helfen, Worte zu finden, eine Idee zu ändern oder eine Geschichte zu erzählen. Es geht weder um das schönste Bild noch um eine einzige richtige Antwort.',
'Gestalte eine Szene.','Wähle unter Hintergründe und Objekte die Szene Am Teich. Füge das Zelt und den Frosch hinzu. Verschiebe den Frosch. Ändert sich dadurch deine Geschichte? Wenn du magst, zeichne eine Spur ins Gras oder schreibe etwas dazu.',
'Schreibe oder sprich zwei Sätze.','Öffne Schreiben / Sprechen. Sage zuerst, was du siehst. Denke dir dann aus, was als Nächstes passiert. Verwende eine Sprache deiner Wahl oder die Sprache, die du lernst. Zum Beispiel:',
'Ich sehe einen Frosch neben dem Zelt. Niemand hat ihn bisher bemerkt.',
'Achte auf ein Detail.','Lies deine Sätze noch einmal oder hör dir deine Aufnahme an. Welches Detail hilft anderen, sich die Szene vorzustellen? Möchtest du etwas genauer beschreiben? Frag jemanden: „Wie siehst du das? Was ist dir zuerst aufgefallen?“ Unter der Aufnahme kannst du eine Notiz nach dem Anhören öffnen.',
'Entscheide, was du teilen möchtest.','Du kannst dein Bild speichern, ohne jemandem die Aufnahme zu schicken. Wenn deine Gruppe eine Wortwolke geöffnet hat, kannst du ein Wort zur Stimmung deiner Geschichte beitragen. Nur dieses Wort gelangt in die Wolke, nicht dein Bild oder deine Stimme.',
'Für Eltern und Bezugspersonen','Stellt euch gemeinsam vor, was am Teich passiert ist. Frage lieber nach, statt das Bild zu korrigieren: „Warum sitzt der Frosch ausgerechnet dort?“ oder „Was wäre anders, wenn er sich hinter dem Zelt verstecken würde?“',
'Für Lehrkräfte','Ein Gerät pro Zweiergruppe reicht. Ein Kind spricht, das andere nennt ein Detail, das ihm geholfen hat, sich die Szene vorzustellen. Dann wechseln sie. Lade die Klasse per QR-Code zur Wortwolke ein: „Ein Wort für die Stimmung am Teich?“ Pro Browser kann ein Wort ergänzt werden. Frage bei unterschiedlichen Antworten nach, was die Kinder gesehen oder gehört haben.',
'Was du als Nächstes ausprobieren kannst','Füge ein eigenes Bild oder eine PDF-Datei ein, zeichne auf einer Seite, speichere ein Projekt zum Weiterarbeiten oder vergrößere unter Barrierefreiheit die Schrift und erhöhe den Kontrast.','Zurück zur Tafel'],
 fr:[
'Essaie le tableau (10 minutes)','Où vas-tu mettre la grenouille ?','Compose ton histoire et demande : « Et toi, comment tu vois les choses ? »',
'Think Freely est un tableau où tu peux montrer comment tu réfléchis. Une image peut t’aider à trouver les mots, à changer d’idée ou à raconter une histoire. Pas besoin de faire le plus beau dessin ni de trouver une seule bonne réponse.',
'Compose une scène.','Dans Décors et objets, choisis Au bord de l’étang. Ajoute la tente et la grenouille, puis déplace la grenouille. Est-ce que cela change ton histoire ? Si tu veux, dessine une trace dans l’herbe ou ajoute une note.',
'Écris ou enregistre deux phrases.','Ouvre Écrire ou parler. Dans la première phrase, dis ce que tu vois. Dans la deuxième, imagine la suite. Utilise la langue de ton choix ou celle que tu apprends. Par exemple :',
'Je vois une grenouille à côté de la tente. Personne ne l’a encore remarquée.',
'Remarque un détail.','Relis tes phrases ou écoute ton enregistrement. Quel détail aide à se représenter la scène ? Veux-tu préciser quelque chose ? Demande à quelqu’un : « Et toi ? Qu’est-ce que tu as remarqué en premier ? » Tu peux ouvrir la Note après l’écoute sous l’enregistrement.',
'Choisis ce que tu veux partager.','Tu peux garder ton image sans envoyer ton enregistrement. Si ton groupe a ouvert un Nuage de mots, tu peux y ajouter un mot pour décrire l’ambiance. Seul ce mot est envoyé au nuage, pas ton image ni ta voix.',
'Pour les parents et les proches','Imaginez ensemble ce qui s’est passé près de l’étang. Au lieu de corriger l’image, demande : « Pourquoi as-tu mis la grenouille ici ? » ou « Qu’est-ce qui changerait si elle se cachait derrière la tente ? »',
'Pour les enseignants','Un appareil par binôme suffit. Un élève parle, l’autre indique un détail qui l’a aidé à imaginer la scène. Puis ils échangent les rôles. Invite la classe dans le Nuage de mots par QR code : « Un mot pour décrire l’ambiance près de l’étang ? » Chaque navigateur peut ajouter un mot. Si les réponses diffèrent, demande aux élèves ce qu’ils ont vu ou entendu.',
'À essayer ensuite','Ajoute ta propre image ou un PDF, dessine sur une page, enregistre un projet pour le reprendre plus tard ou utilise le menu Accessibilité pour agrandir les caractères et augmenter le contraste.','Retour au tableau'],
 uk:[
'Спробуй дошку (10 хвилин)','Куди ти посадиш жабу?','Склади свою історію й запитай: «А як це бачиш ти?»',
'На дошці Think Freely можна показати, як ти думаєш. Малюнок може допомогти знайти слова, змінити задум або розповісти історію. Тут не треба створювати найкращий малюнок чи шукати одну правильну відповідь.',
'Створи сцену.','У меню Тло й об’єкти вибери Біля ставка. Додай намет і жабу. Пересунь жабу. Чи змінилося те, що може статися у твоїй історії? Якщо хочеш, намалюй слід у траві або щось допиши.',
'Напиши або запиши два речення.','Відкрий Пиши або говори. У першому реченні скажи, що бачиш. У другому вигадай, що станеться далі. Використай будь-яку мову або ту, яку вивчаєш. Ось приклад англійською:',
'I can see a frog next to the tent. Nobody has noticed it yet.',
'Зверни увагу на одну деталь.','Перечитай речення або послухай свій запис. Яка деталь допоможе іншій людині уявити сцену? Хочеш щось уточнити? Запитай когось: «А як це бачиш ти? Що ти помітив чи помітила спочатку?» Під записом можна відкрити нотатку після прослуховування.',
'Обери, чим хочеш поділитися.','Можеш зберегти малюнок і нікому не надсилати запис. Якщо ваша група відкрила Хмару слів, можеш додати одне слово про настрій історії. До хмари потрапить тільки це слово, а не твій малюнок чи голос.',
'Для батьків та опікунів','Разом уявіть, що сталося біля ставка. Замість того, щоб виправляти малюнок, запитайте: «Чому ти посадив чи посадила жабу саме сюди?» або «Що змінилося б, якби вона сховалася за наметом?»',
'Для вчителів','Одного пристрою на пару достатньо. Одна дитина говорить, інша називає деталь, яка допомогла уявити сцену. Потім вони міняються ролями. Запросіть клас до Хмари слів за QR-кодом. Запитання англійською: «One word for the mood by the pond?» З одного браузера можна додати одне слово. Якщо відповіді різні, запитайте, що діти побачили чи почули.',
'Що можна спробувати далі','Додай власне зображення або PDF, малюй поверх сторінки, збережи незавершений проєкт або в меню Доступність збільш розмір шрифту й увімкни підвищену контрастність.','Назад до дошки'],
 es:[
  "Prueba la pizarra (10 minutos)",
  "¿Dónde pondrás la rana?",
  "Crea tu historia y pregunta: «¿Y tú cómo lo ves?»",
  "Think Freely es una pizarra en la que puedes mostrar cómo piensas. Una imagen puede ayudarte a encontrar palabras, cambiar una idea o contar una historia. No hace falta dibujar mejor que nadie ni dar con una única respuesta correcta.",
  "Crea una escena.",
  "En Fondos y objetos, elige Junto al estanque. Añade la tienda de campaña y la rana. Cambia la rana de sitio. ¿Cambia lo que podría pasar después? Si quieres, dibuja un rastro en la hierba o añade una nota.",
  "Escribe o graba dos frases.",
  "Abre Escribe o habla. Primero di lo que ves y luego imagina qué pasa después. Usa el idioma que prefieras o el que estés aprendiendo. Por ejemplo:",
  "Veo una rana al lado de la tienda de campaña. Todavía nadie la ha visto.",
  "Fíjate en un detalle.",
  "Lee tus frases o escucha tu grabación. ¿Qué detalle ayuda a otra persona a imaginar la escena? ¿Puedes explicar algo mejor? Pregunta a alguien: «¿Y tú cómo lo ves? ¿En qué te fijaste primero?». Debajo de la grabación puedes abrir la Nota después de escuchar.",
  "Decide qué quieres compartir.",
  "Puedes guardar la imagen sin enviar tu grabación. Si tu grupo ha abierto una Nube de palabras, puedes añadir una palabra sobre el ambiente de tu historia. Solo se envía esa palabra, no tu dibujo ni tu voz.",
  "Para familias y personas cuidadoras",
  "Imaginad qué pasó junto al estanque. En vez de corregir el dibujo, pregunta: «¿Por qué pusiste la rana ahí?» o «¿Qué cambiaría si se escondiera detrás de la tienda?».",
  "Para docentes",
  "Basta un dispositivo por pareja. Una persona habla y la otra señala un detalle que le ayudó a imaginar la escena. Después cambian de papel. Para terminar, invita al grupo a una Nube de palabras con un código QR: «¿Qué palabra describe el ambiente junto al estanque?». Cada navegador puede añadir una palabra. Si hay respuestas distintas, pregunta en qué se fijaron o qué oyeron.",
  "Qué puedes probar después",
  "Añade una imagen propia o un PDF, dibuja encima de una página, guarda tu proyecto para seguir más tarde o abre Accesibilidad para aumentar el tamaño del texto y el contraste.",
  "Volver a la pizarra"
]
};
const keys='toggle title subtitle purpose buildTitle build writeTitle write example noticeTitle notice shareTitle share parentsTitle parents teachersTitle teachers nextTitle next back'.split(' ');
const root=document.getElementById('first-lesson');
const nodes=new Map([...root.querySelectorAll('[data-lesson]')].map(el=>[el.dataset.lesson,el]));
const privacyLink=document.getElementById("dataPrivacyLink");
const privacyText={"cs":["Data a soukromí","Otevírá se v nové kartě, tvoje rozpracovaná tabule zůstane otevřená.","data-privacy.cs.html"],"en":["Data & Privacy","Opens in a new tab so your board stays open.","data-privacy.html"],"de":["Daten und Datenschutz","Öffnet einen neuen Tab. Deine Tafel bleibt geöffnet.","data-privacy.de.html"],"fr":["Données et vie privée","S’ouvre dans un nouvel onglet pour que ton tableau reste ouvert.","data-privacy.fr.html"],"uk":["Дані та приватність","Відкриється в новій вкладці, а твоя дошка залишиться відкритою.","data-privacy.uk.html"],"es":["Datos y privacidad","Se abre en otra pestaña para que tu pizarra siga abierta.","data-privacy.es.html"]};
function localize(){
 const lang=document.documentElement.lang, words=text[lang]||text.en;
 for(let i=0;i<keys.length;i++)nodes.get(keys[i]).textContent=words[i];
 nodes.get('example').lang=['fr','de','es'].includes(lang)?lang:'en';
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
 document.getElementById('createToggle').focus();
});
function openLinkedLesson(){
 if(location.hash!=='#first-lesson')return;
 root.open=true;
 requestAnimationFrame(()=>root.scrollIntoView({block:'start'}));
}
window.addEventListener('hashchange',openLinkedLesson);
localize();
openLinkedLesson();
})();
