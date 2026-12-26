/* Local, optional phrase bank. One row = the same communicative intent in all eight languages.
   Order: Czech, English, German, French, Spanish, Slovak, Italian, Ukrainian. */
(()=>{
'use strict';
const languages=['cs','en','de','fr','es','sk','it','uk'];
const raw={
 doctor:[
  'U lékaře|At the doctor’s|Beim Arzt|Chez le médecin|En la consulta médica|U lekára|Dal medico|У лікаря',
  'Dobrý den, co vás trápí?|Hello, what’s the matter?|Guten Tag, was fehlt Ihnen?|Bonjour, qu’est-ce qui vous amène ?|Buenos días, ¿qué le pasa?|Dobrý deň, čo vás trápi?|Buongiorno, che cosa la disturba?|Добрий день, що вас турбує?',
  'Necítím se dobře.|I don’t feel well.|Ich fühle mich nicht wohl.|Je ne me sens pas bien.|No me encuentro bien.|Necítim sa dobre.|Non mi sento bene.|Я погано почуваюся.',
  'Bolí mě hlava.|I have a headache.|Ich habe Kopfschmerzen.|J’ai mal à la tête.|Me duele la cabeza.|Bolí ma hlava.|Ho mal di testa.|У мене болить голова.',
  'Bolí mě břicho.|My stomach hurts.|Ich habe Bauchschmerzen.|J’ai mal au ventre.|Me duele la barriga.|Bolí ma brucho.|Ho mal di pancia.|У мене болить живіт.',
  'Kde vás to bolí?|Where does it hurt?|Wo tut es Ihnen weh?|Où avez-vous mal ?|¿Dónde le duele?|Kde vás to bolí?|Dove le fa male?|Де у вас болить?',
  'Jak dlouho už to trvá?|How long has it been like this?|Wie lange geht das schon so?|Depuis combien de temps ?|¿Desde cuándo está así?|Ako dlho to už trvá?|Da quanto tempo va avanti così?|Як давно це триває?',
  'Od včerejška.|Since yesterday.|Seit gestern.|Depuis hier.|Desde ayer.|Od včera.|Da ieri.|З учорашнього дня.',
  'Mám horečku.|I have a fever.|Ich habe Fieber.|J’ai de la fièvre.|Tengo fiebre.|Mám horúčku.|Ho la febbre.|У мене температура.',
  'Posaďte se, prosím.|Please sit down.|Setzen Sie sich bitte.|Asseyez-vous, s’il vous plaît.|Siéntese, por favor.|Posaďte sa, prosím.|Si sieda, per favore.|Сідайте, будь ласка.',
  'Můžete mi to vysvětlit?|Could you explain that to me?|Können Sie mir das erklären?|Vous pouvez m’expliquer ?|¿Puede explicármelo?|Môžete mi to vysvetliť?|Potrebbe spiegarmelo?|Можете мені це пояснити?',
  'Nerozumím všemu.|I don’t understand everything.|Ich verstehe nicht alles.|Je ne comprends pas tout.|No lo entiendo todo.|Nerozumiem všetkému.|Non capisco tutto.|Я не все розумію.',
  'Děkuji za pomoc.|Thank you for your help.|Danke für Ihre Hilfe.|Merci pour votre aide.|Gracias por su ayuda.|Ďakujem za pomoc.|Grazie per il suo aiuto.|Дякую за допомогу.'
 ],
 school:[
  'Ve škole|At school|In der Schule|À l’école|En la escuela|V škole|A scuola|У школі',
  'Co máme dnes za úkol?|What are we doing today?|Was ist heute unsere Aufgabe?|Qu’est-ce qu’on doit faire aujourd’hui ?|¿Qué tenemos que hacer hoy?|Čo máme dnes za úlohu?|Che cosa dobbiamo fare oggi?|Що нам сьогодні треба зробити?',
  'Otevřete si sešity.|Open your notebooks.|Öffnet eure Hefte.|Ouvrez vos cahiers.|Abrid los cuadernos.|Otvorte si zošity.|Aprite i quaderni.|Відкрийте зошити.',
  'Můžu se na něco zeptat?|Can I ask a question?|Kann ich etwas fragen?|Je peux poser une question ?|¿Puedo hacer una pregunta?|Môžem sa niečo opýtať?|Posso fare una domanda?|Можна поставити запитання?',
  'Nevím, jak začít.|I don’t know how to start.|Ich weiß nicht, wie ich anfangen soll.|Je ne sais pas comment commencer.|No sé cómo empezar.|Neviem, ako začať.|Non so come cominciare.|Я не знаю, з чого почати.',
  'Ukážu ti to.|I’ll show you.|Ich zeige es dir.|Je vais te montrer.|Te lo enseño.|Ukážem ti to.|Te lo faccio vedere.|Я тобі покажу.',
  'Pracujeme ve dvojici.|We’re working in pairs.|Wir arbeiten zu zweit.|On travaille par deux.|Trabajamos en parejas.|Pracujeme vo dvojici.|Lavoriamo in coppia.|Ми працюємо в парах.',
  'Co si o tom myslíš?|What do you think about it?|Was denkst du darüber?|Qu’est-ce que tu en penses ?|¿Qué piensas de esto?|Čo si o tom myslíš?|Che ne pensi?|Що ти про це думаєш?',
  'Mám jiný nápad.|I have a different idea.|Ich habe eine andere Idee.|J’ai une autre idée.|Tengo otra idea.|Mám iný nápad.|Ho un’altra idea.|У мене інша ідея.',
  'Můžeš mi půjčit tužku?|Can I borrow a pencil?|Kannst du mir einen Bleistift leihen?|Tu peux me prêter un crayon ?|¿Me prestas un lápiz?|Môžeš mi požičať ceruzku?|Mi presti una matita?|Можеш позичити мені олівець?',
  'Ještě nejsem hotový/á.|I haven’t finished yet.|Ich bin noch nicht fertig.|Je n’ai pas encore fini.|Todavía no he terminado.|Ešte som neskončil/a.|Non ho ancora finito.|Я ще не закінчив/ла.',
  'Můžu to zkusit znovu?|Can I try again?|Kann ich es noch einmal versuchen?|Je peux réessayer ?|¿Puedo intentarlo otra vez?|Môžem to skúsiť znova?|Posso riprovare?|Можна спробувати ще раз?',
  'Teď už tomu rozumím.|Now I understand.|Jetzt verstehe ich es.|Maintenant, je comprends.|Ahora lo entiendo.|Teraz tomu rozumiem.|Ora ho capito.|Тепер я розумію.'
 ],
 market:[
  'Na trhu a v obchodě|At the market and in a shop|Auf dem Markt und im Geschäft|Au marché et au magasin|En el mercado y en una tienda|Na trhu a v obchode|Al mercato e in negozio|На ринку та в магазині',
  'Dobrý den, co si přejete?|Hello, what would you like?|Guten Tag, was möchten Sie?|Bonjour, que désirez-vous ?|Buenos días, ¿qué desea?|Dobrý deň, čo si želáte?|Buongiorno, che cosa desidera?|Добрий день, що бажаєте?',
  'Kolik to stojí?|How much is it?|Wie viel kostet das?|Ça coûte combien ?|¿Cuánto cuesta?|Koľko to stojí?|Quanto costa?|Скільки це коштує?',
  'Stojí to …|It costs …|Es kostet …|Ça coûte …|Cuesta …|Stojí to …|Costa …|Це коштує …',
  'Prosím kilo jablek.|A kilo of apples, please.|Ein Kilo Äpfel, bitte.|Un kilo de pommes, s’il vous plaît.|Un kilo de manzanas, por favor.|Prosím kilo jabĺk.|Un chilo di mele, per favore.|Кілограм яблук, будь ласка.',
  'Máte také …?|Do you have … as well?|Haben Sie auch …?|Vous avez aussi … ?|¿Tiene también …?|Máte aj …?|Ha anche …?|У вас також є …?',
  'Ano, tady jsou.|Yes, here they are.|Ja, hier sind sie.|Oui, les voilà.|Sí, aquí están.|Áno, tu sú.|Sì, ecco qui.|Так, ось вони.',
  'Ne, bohužel nemáme.|No, I’m afraid we don’t.|Nein, leider nicht.|Non, malheureusement.|No, lo siento, no tenemos.|Nie, bohužiaľ nemáme.|No, purtroppo non ne abbiamo.|Ні, на жаль, немає.',
  'Můžu se podívat?|May I have a look?|Darf ich mal schauen?|Je peux regarder ?|¿Puedo mirar?|Môžem sa pozrieť?|Posso dare un’occhiata?|Можна подивитися?',
  'Je to čerstvé?|Is it fresh?|Ist das frisch?|C’est frais ?|¿Es fresco?|Je to čerstvé?|È fresco?|Це свіже?',
  'Vezmu si tohle.|I’ll take this.|Ich nehme das hier.|Je prends ça.|Me llevo esto.|Vezmem si toto.|Prendo questo.|Я візьму це.',
  'Ještě něco?|Anything else?|Sonst noch etwas?|Autre chose ?|¿Algo más?|Ešte niečo?|Altro?|Ще щось?',
  'To je všechno, děkuji.|That’s all, thank you.|Das ist alles, danke.|C’est tout, merci.|Eso es todo, gracias.|To je všetko, ďakujem.|È tutto, grazie.|Це все, дякую.'
 ],
 pond:[
  'U rybníka a u vody|By the pond and water|Am Teich und Wasser|Au bord de l’étang et de l’eau|Junto al estanque y al agua|Pri rybníku a pri vode|Vicino allo stagno e all’acqua|Біля ставка та води',
  'Podívej, kachny!|Look, ducks!|Schau, Enten!|Regarde, des canards !|¡Mira, patos!|Pozri, kačice!|Guarda, le anatre!|Дивись, качки!',
  'Co vidíš ve vodě?|What can you see in the water?|Was siehst du im Wasser?|Qu’est-ce que tu vois dans l’eau ?|¿Qué ves en el agua?|Čo vidíš vo vode?|Che cosa vedi nell’acqua?|Що ти бачиш у воді?',
  'Vidím rybu.|I can see a fish.|Ich sehe einen Fisch.|Je vois un poisson.|Veo un pez.|Vidím rybu.|Vedo un pesce.|Я бачу рибу.',
  'Kde je žába?|Where is the frog?|Wo ist der Frosch?|Où est la grenouille ?|¿Dónde está la rana?|Kde je žaba?|Dov’è la rana?|Де жаба?',
  'Schovává se mezi rostlinami.|It’s hiding among the plants.|Er versteckt sich zwischen den Pflanzen.|Elle se cache parmi les plantes.|Se esconde entre las plantas.|Schováva sa medzi rastlinami.|Si nasconde tra le piante.|Вона ховається серед рослин.',
  'Slyšíš ty ptáky?|Can you hear the birds?|Hörst du die Vögel?|Tu entends les oiseaux ?|¿Oyes los pájaros?|Počuješ tie vtáky?|Senti gli uccelli?|Чуєш птахів?',
  'Voda je klidná.|The water is calm.|Das Wasser ist ruhig.|L’eau est calme.|El agua está tranquila.|Voda je pokojná.|L’acqua è calma.|Вода спокійна.',
  'Co tam plave?|What’s swimming over there?|Was schwimmt da drüben?|Qu’est-ce qui nage là-bas ?|¿Qué nada por allí?|Čo tam pláva?|Che cosa nuota laggiù?|Що там плаває?',
  'Nechme zvířata v klidu.|Let’s leave the animals alone.|Lassen wir die Tiere in Ruhe.|Laissons les animaux tranquilles.|Dejemos tranquilos a los animales.|Nechajme zvieratá na pokoji.|Lasciamo in pace gli animali.|Не будемо турбувати тварин.',
  'Posadíme se na břeh?|Shall we sit by the water?|Setzen wir uns ans Ufer?|On s’assoit au bord de l’eau ?|¿Nos sentamos en la orilla?|Sadneme si na breh?|Ci sediamo sulla riva?|Сядемо біля берега?',
  'Tady je krásně.|It’s lovely here.|Es ist schön hier.|C’est beau ici.|Qué bonito es este lugar.|Tu je krásne.|È bello qui.|Тут гарно.',
  'Co se tu změnilo?|What has changed here?|Was hat sich hier verändert?|Qu’est-ce qui a changé ici ?|¿Qué ha cambiado aquí?|Čo sa tu zmenilo?|Che cosa è cambiato qui?|Що тут змінилося?'
 ],
 city:[
  'Ve městě a na cestě|In town and on the way|In der Stadt und unterwegs|En ville et en chemin|En la ciudad y de camino|V meste a na ceste|In città e in viaggio|У місті та в дорозі',
  'Promiňte, kde je nádraží?|Excuse me, where is the station?|Entschuldigung, wo ist der Bahnhof?|Excusez-moi, où est la gare ?|Perdone, ¿dónde está la estación?|Prepáčte, kde je stanica?|Mi scusi, dov’è la stazione?|Перепрошую, де вокзал?',
  'Jděte rovně.|Go straight ahead.|Gehen Sie geradeaus.|Allez tout droit.|Siga recto.|Choďte rovno.|Vada dritto.|Ідіть прямо.',
  'Zahněte doleva.|Turn left.|Biegen Sie links ab.|Tournez à gauche.|Gire a la izquierda.|Odbočte doľava.|Giri a sinistra.|Поверніть ліворуч.',
  'Zahněte doprava.|Turn right.|Biegen Sie rechts ab.|Tournez à droite.|Gire a la derecha.|Odbočte doprava.|Giri a destra.|Поверніть праворуч.',
  'Je to daleko?|Is it far?|Ist es weit?|C’est loin ?|¿Está lejos?|Je to ďaleko?|È lontano?|Це далеко?',
  'Je to kousek odsud.|It’s not far from here.|Es ist nicht weit von hier.|Ce n’est pas loin d’ici.|Está cerca de aquí.|Je to kúsok odtiaľto.|È qui vicino.|Це недалеко звідси.',
  'Kdy jede další autobus?|When is the next bus?|Wann fährt der nächste Bus?|À quelle heure passe le prochain bus ?|¿Cuándo sale el próximo autobús?|Kedy ide ďalší autobus?|Quando parte il prossimo autobus?|Коли наступний автобус?',
  'Potřebuji jízdenku.|I need a ticket.|Ich brauche eine Fahrkarte.|J’ai besoin d’un billet.|Necesito un billete.|Potrebujem lístok.|Mi serve un biglietto.|Мені потрібен квиток.',
  'Kde máme přejít silnici?|Where should we cross the road?|Wo sollen wir die Straße überqueren?|Où doit-on traverser la rue ?|¿Por dónde cruzamos la calle?|Kde máme prejsť cez cestu?|Dove attraversiamo la strada?|Де нам перейти дорогу?',
  'Uvidíme se před obchodem.|Let’s meet outside the shop.|Treffen wir uns vor dem Laden.|On se retrouve devant le magasin.|Nos vemos delante de la tienda.|Stretneme sa pred obchodom.|Ci vediamo davanti al negozio.|Зустрінемося перед магазином.',
  'Nevím, kde jsem.|I don’t know where I am.|Ich weiß nicht, wo ich bin.|Je ne sais pas où je suis.|No sé dónde estoy.|Neviem, kde som.|Non so dove sono.|Я не знаю, де перебуваю.',
  'Děkuji, už vím, kam jít.|Thanks, now I know where to go.|Danke, jetzt weiß ich, wohin ich gehen muss.|Merci, je sais maintenant où aller.|Gracias, ahora sé adónde ir.|Ďakujem, už viem, kam ísť.|Grazie, ora so dove andare.|Дякую, тепер я знаю, куди йти.'
 ],
 home:[
  'Doma a v kuchyni|At home and in the kitchen|Zu Hause und in der Küche|À la maison et dans la cuisine|En casa y en la cocina|Doma a v kuchyni|A casa e in cucina|Удома та на кухні',
  'Vítej u nás!|Welcome to our home!|Willkommen bei uns!|Bienvenue chez nous !|¡Bienvenido/a a casa!|Vitaj u nás!|Benvenuto/a a casa nostra!|Ласкаво просимо до нас!',
  'Co děláš?|What are you doing?|Was machst du?|Qu’est-ce que tu fais ?|¿Qué haces?|Čo robíš?|Che cosa fai?|Що ти робиш?',
  'Připravuji večeři.|I’m making dinner.|Ich bereite das Abendessen vor.|Je prépare le dîner.|Estoy preparando la cena.|Pripravujem večeru.|Sto preparando la cena.|Я готую вечерю.',
  'Máš hlad?|Are you hungry?|Hast du Hunger?|Tu as faim ?|¿Tienes hambre?|Máš hlad?|Hai fame?|Ти хочеш їсти?',
  'Ano, trochu.|Yes, a little.|Ja, ein bisschen.|Oui, un peu.|Sí, un poco.|Áno, trochu.|Sì, un po’.|Так, трохи.',
  'Dáš si něco k pití?|Would you like something to drink?|Möchtest du etwas trinken?|Tu veux quelque chose à boire ?|¿Quieres algo de beber?|Dáš si niečo na pitie?|Vuoi qualcosa da bere?|Хочеш щось випити?',
  'Prosím sklenici vody.|A glass of water, please.|Ein Glas Wasser, bitte.|Un verre d’eau, s’il te plaît.|Un vaso de agua, por favor.|Prosím pohár vody.|Un bicchiere d’acqua, per favore.|Склянку води, будь ласка.',
  'Kde jsou klíče?|Where are the keys?|Wo sind die Schlüssel?|Où sont les clés ?|¿Dónde están las llaves?|Kde sú kľúče?|Dove sono le chiavi?|Де ключі?',
  'Jsou na stole.|They’re on the table.|Sie liegen auf dem Tisch.|Elles sont sur la table.|Están en la mesa.|Sú na stole.|Sono sul tavolo.|Вони на столі.',
  'Můžeš otevřít okno?|Can you open the window?|Kannst du das Fenster öffnen?|Tu peux ouvrir la fenêtre ?|¿Puedes abrir la ventana?|Môžeš otvoriť okno?|Puoi aprire la finestra?|Можеш відчинити вікно?',
  'Teď si odpočinu.|I’ll take a break now.|Ich ruhe mich jetzt aus.|Je vais me reposer maintenant.|Ahora voy a descansar.|Teraz si oddýchnem.|Adesso mi riposo.|Зараз я відпочину.',
  'Dobrou noc!|Good night!|Gute Nacht!|Bonne nuit !|¡Buenas noches!|Dobrú noc!|Buonanotte!|На добраніч!'
 ],
 garden:[
  'V zahradě a v lese|In the garden and forest|Im Garten und Wald|Au jardin et en forêt|En el jardín y el bosque|V záhrade a v lese|In giardino e nel bosco|У саду та в лісі',
  'Co tady roste?|What’s growing here?|Was wächst hier?|Qu’est-ce qui pousse ici ?|¿Qué crece aquí?|Čo tu rastie?|Che cosa cresce qui?|Що тут росте?',
  'Tady rostou květiny.|Flowers are growing here.|Hier wachsen Blumen.|Des fleurs poussent ici.|Aquí crecen flores.|Tu rastú kvety.|Qui crescono dei fiori.|Тут ростуть квіти.',
  'Podívej na toho motýla!|Look at that butterfly!|Schau dir den Schmetterling an!|Regarde ce papillon !|¡Mira esa mariposa!|Pozri na toho motýľa!|Guarda quella farfalla!|Подивись на того метелика!',
  'Jakou má barvu?|What colour is it?|Welche Farbe hat er?|De quelle couleur est-il ?|¿De qué color es?|Akú má farbu?|Di che colore è?|Якого він кольору?',
  'Je žlutý.|It’s yellow.|Er ist gelb.|Il est jaune.|Es amarilla.|Je žltý.|È gialla.|Він жовтий.',
  'Co potřebují rostliny?|What do plants need?|Was brauchen Pflanzen?|De quoi les plantes ont-elles besoin ?|¿Qué necesitan las plantas?|Čo potrebujú rastliny?|Di che cosa hanno bisogno le piante?|Що потрібно рослинам?',
  'Vodu a světlo.|Water and light.|Wasser und Licht.|De l’eau et de la lumière.|Agua y luz.|Vodu a svetlo.|Acqua e luce.|Вода і світло.',
  'Můžeme zasadit strom.|We can plant a tree.|Wir können einen Baum pflanzen.|On peut planter un arbre.|Podemos plantar un árbol.|Môžeme zasadiť strom.|Possiamo piantare un albero.|Можемо посадити дерево.',
  'Kudy půjdeme?|Which way shall we go?|Welchen Weg nehmen wir?|Par où va-t-on ?|¿Por dónde vamos?|Kadiaľ pôjdeme?|Da che parte andiamo?|Куди підемо?',
  'Zůstaňme na cestě.|Let’s stay on the path.|Bleiben wir auf dem Weg.|Restons sur le chemin.|Sigamos por el sendero.|Zostaňme na chodníku.|Restiamo sul sentiero.|Залишаймося на стежці.',
  'Poslouchej, něco šustí.|Listen, something is rustling.|Hör mal, da raschelt etwas.|Écoute, quelque chose bruisse.|Escucha, algo hace ruido.|Počúvaj, niečo šuchoce.|Ascolta, qualcosa fruscia.|Послухай, щось шарудить.',
  'Co bys tady chtěl/a objevit?|What would you like to discover here?|Was möchtest du hier entdecken?|Qu’aimerais-tu découvrir ici ?|¿Qué te gustaría descubrir aquí?|Čo by si tu chcel/a objaviť?|Che cosa vorresti scoprire qui?|Що ти хочеш тут відкрити?'
 ],
 beach:[
  'Na pláži a u moře|At the beach and seaside|Am Strand und am Meer|À la plage et au bord de la mer|En la playa y junto al mar|Na pláži a pri mori|In spiaggia e al mare|На пляжі та біля моря',
  'Dnes je teplo.|It’s warm today.|Heute ist es warm.|Il fait chaud aujourd’hui.|Hoy hace calor.|Dnes je teplo.|Oggi fa caldo.|Сьогодні тепло.',
  'Kde je náš ručník?|Where is our towel?|Wo ist unser Handtuch?|Où est notre serviette ?|¿Dónde está nuestra toalla?|Kde je náš uterák?|Dov’è il nostro asciugamano?|Де наш рушник?',
  'Tady na písku.|Here, on the sand.|Hier im Sand.|Ici, sur le sable.|Aquí, en la arena.|Tu na piesku.|Qui, sulla sabbia.|Ось, на піску.',
  'Půjdeme k vodě?|Shall we go to the water?|Gehen wir ans Wasser?|On va au bord de l’eau ?|¿Vamos al agua?|Pôjdeme k vode?|Andiamo verso l’acqua?|Підемо до води?',
  'Vlny jsou dnes velké.|The waves are big today.|Die Wellen sind heute groß.|Les vagues sont grandes aujourd’hui.|Hoy hay olas grandes.|Vlny sú dnes veľké.|Oggi le onde sono alte.|Сьогодні великі хвилі.',
  'Raději zůstanu na břehu.|I’d rather stay on the shore.|Ich bleibe lieber am Ufer.|Je préfère rester sur le rivage.|Prefiero quedarme en la orilla.|Radšej zostanem na brehu.|Preferisco restare a riva.|Я краще залишуся на березі.',
  'Našel/a jsem mušličku!|I found a shell!|Ich habe eine Muschel gefunden!|J’ai trouvé un coquillage !|¡He encontrado una concha!|Našiel/našla som mušličku!|Ho trovato una conchiglia!|Я знайшов/знайшла мушлю!',
  'Postavíme hrad z písku?|Shall we build a sandcastle?|Bauen wir eine Sandburg?|On construit un château de sable ?|¿Hacemos un castillo de arena?|Postavíme hrad z piesku?|Facciamo un castello di sabbia?|Збудуємо замок із піску?',
  'Mám žízeň.|I’m thirsty.|Ich habe Durst.|J’ai soif.|Tengo sed.|Som smädný/á.|Ho sete.|Я хочу пити.',
  'Sedneme si do stínu.|Let’s sit in the shade.|Setzen wir uns in den Schatten.|On s’assoit à l’ombre.|Sentémonos a la sombra.|Sadnime si do tieňa.|Sediamoci all’ombra.|Сядьмо в тіні.',
  'Co plave v moři?|What swims in the sea?|Was schwimmt im Meer?|Qu’est-ce qui nage dans la mer ?|¿Qué nada en el mar?|Čo pláva v mori?|Che cosa nuota nel mare?|Що плаває в морі?',
  'Podívej na západ slunce.|Look at the sunset.|Schau dir den Sonnenuntergang an.|Regarde le coucher du soleil.|Mira la puesta de sol.|Pozri na západ slnka.|Guarda il tramonto.|Подивись на захід сонця.'
 ],
 winter:[
  'V zimě|In winter|Im Winter|En hiver|En invierno|V zime|In inverno|Узимку',
  'Venku sněží!|It’s snowing outside!|Draußen schneit es!|Il neige dehors !|¡Está nevando fuera!|Vonku sneží!|Fuori nevica!|Надворі йде сніг!',
  'Je ti zima?|Are you cold?|Ist dir kalt?|Tu as froid ?|¿Tienes frío?|Je ti zima?|Hai freddo?|Тобі холодно?',
  'Potřebuji rukavice.|I need gloves.|Ich brauche Handschuhe.|J’ai besoin de gants.|Necesito guantes.|Potrebujem rukavice.|Mi servono i guanti.|Мені потрібні рукавички.',
  'Kde je moje čepice?|Where is my hat?|Wo ist meine Mütze?|Où est mon bonnet ?|¿Dónde está mi gorro?|Kde je moja čiapka?|Dov’è il mio berretto?|Де моя шапка?',
  'Tady je.|Here it is.|Hier ist sie.|Le voilà.|Aquí está.|Tu je.|Eccolo.|Ось вона.',
  'Postavíme sněhuláka?|Shall we build a snowman?|Bauen wir einen Schneemann?|On fait un bonhomme de neige ?|¿Hacemos un muñeco de nieve?|Postavíme snehuliaka?|Facciamo un pupazzo di neve?|Зліпимо сніговика?',
  'To je dobrý nápad!|That’s a good idea!|Das ist eine gute Idee!|C’est une bonne idée !|¡Es una buena idea!|To je dobrý nápad!|È una buona idea!|Це гарна ідея!',
  'Pozor, klouže to.|Careful, it’s slippery.|Vorsicht, es ist glatt.|Attention, ça glisse.|Cuidado, resbala.|Pozor, šmýka sa to.|Attenzione, si scivola.|Обережно, слизько.',
  'Vidíš stopy ve sněhu?|Can you see the footprints in the snow?|Siehst du die Spuren im Schnee?|Tu vois les traces dans la neige ?|¿Ves las huellas en la nieve?|Vidíš stopy v snehu?|Vedi le impronte nella neve?|Бачиш сліди на снігу?',
  'Komu asi patří?|Who do you think they belong to?|Von wem könnten sie sein?|À qui peuvent-elles bien appartenir ?|¿De quién serán?|Komu asi patria?|Di chi saranno?|Як гадаєш, чиї вони?',
  'Dáme si teplý čaj.|Let’s have some hot tea.|Trinken wir einen warmen Tee.|On prend un thé chaud.|Tomemos un té caliente.|Dáme si teplý čaj.|Prendiamo un tè caldo.|Вип’ємо теплого чаю.',
  'Už se těším domů.|I’m looking forward to going home.|Ich freue mich schon darauf, nach Hause zu gehen.|J’ai hâte de rentrer.|Tengo ganas de volver a casa.|Už sa teším domov.|Non vedo l’ora di tornare a casa.|Вже хочеться додому.'
 ],
 sport:[
  'Při sportu|Playing sports|Beim Sport|En faisant du sport|Haciendo deporte|Pri športe|Facendo sport|На спортивному майданчику',
  'Zahrajeme si?|Shall we play?|Spielen wir?|On joue ?|¿Jugamos?|Zahráme si?|Giochiamo?|Пограємо?',
  'Jasně, jaká jsou pravidla?|Sure, what are the rules?|Klar, was sind die Regeln?|Bien sûr, quelles sont les règles ?|Claro, ¿cuáles son las reglas?|Jasné, aké sú pravidlá?|Certo, quali sono le regole?|Звісно, які правила?',
  'Potřebujeme míč.|We need a ball.|Wir brauchen einen Ball.|On a besoin d’un ballon.|Necesitamos un balón.|Potrebujeme loptu.|Ci serve una palla.|Нам потрібен м’яч.',
  'Přihrávka sem!|Pass it here!|Spiel mir den Ball zu!|Passe-moi le ballon !|¡Pásamela!|Prihraj sem!|Passami la palla!|Передай сюди!',
  'Jsi na řadě.|It’s your turn.|Du bist dran.|C’est ton tour.|Te toca.|Si na rade.|Tocca a te.|Твоя черга.',
  'Dobrá práce!|Well done!|Gut gemacht!|Bien joué !|¡Bien hecho!|Dobrá práca!|Ottimo lavoro!|Молодець!',
  'Povedlo se nám to.|We did it.|Wir haben es geschafft.|On a réussi.|Lo hemos conseguido.|Podarilo sa nám to.|Ce l’abbiamo fatta.|У нас вийшло.',
  'Zkusíme to ještě jednou.|Let’s try one more time.|Versuchen wir es noch einmal.|On essaie encore une fois.|Intentémoslo una vez más.|Skúsme to ešte raz.|Proviamo ancora una volta.|Спробуймо ще раз.',
  'Počkej, potřebuji pauzu.|Wait, I need a break.|Warte, ich brauche eine Pause.|Attends, j’ai besoin d’une pause.|Espera, necesito descansar.|Počkaj, potrebujem prestávku.|Aspetta, ho bisogno di una pausa.|Зачекай, мені потрібна перерва.',
  'Samozřejmě, nespěcháme.|Of course, there’s no rush.|Natürlich, wir haben Zeit.|Bien sûr, on n’est pas pressés.|Claro, no hay prisa.|Samozrejme, neponáhľame sa.|Certo, non c’è fretta.|Звичайно, ми не поспішаємо.',
  'Hrajme fér.|Let’s play fair.|Spielen wir fair.|Jouons fair-play.|Juguemos limpio.|Hrajme fér.|Giochiamo lealmente.|Граймо чесно.',
  'Bavilo mě to.|That was fun.|Das hat Spaß gemacht.|C’était amusant.|Ha sido divertido.|Bavilo ma to.|È stato divertente.|Було весело.'
 ],
 science:[
  'Pozorujeme a zkoumáme|Observing and exploring|Beobachten und forschen|Observer et explorer|Observar y explorar|Pozorujeme a skúmame|Osservare ed esplorare|Спостерігаємо й досліджуємо',
  'Co pozoruješ?|What do you notice?|Was beobachtest du?|Qu’est-ce que tu observes ?|¿Qué observas?|Čo pozoruješ?|Che cosa osservi?|Що ти помічаєш?',
  'Všiml/a jsem si …|I noticed …|Mir ist aufgefallen …|J’ai remarqué …|Me he dado cuenta de que …|Všimol/všimla som si …|Ho notato …|Я помітив/помітила …',
  'Co myslíš, že se stane?|What do you think will happen?|Was glaubst du, was passieren wird?|Que penses-tu qu’il va se passer ?|¿Qué crees que va a pasar?|Čo myslíš, že sa stane?|Che cosa pensi che succederà?|Як думаєш, що станеться?',
  'Zkusme to ověřit.|Let’s check.|Überprüfen wir das.|Vérifions.|Comprobémoslo.|Skúsme to overiť.|Verifichiamo.|Перевірмо це.',
  'Co k tomu potřebujeme?|What do we need for this?|Was brauchen wir dafür?|De quoi a-t-on besoin pour ça ?|¿Qué necesitamos para esto?|Čo na to potrebujeme?|Di che cosa abbiamo bisogno?|Що нам для цього потрібно?',
  'Kde to můžeme zjistit?|Where can we find out?|Wo können wir das herausfinden?|Où peut-on trouver la réponse ?|¿Dónde podemos averiguarlo?|Kde to môžeme zistiť?|Dove possiamo scoprirlo?|Де ми можемо про це дізнатися?',
  'Proč se to změnilo?|Why did it change?|Warum hat sich das verändert?|Pourquoi ça a changé ?|¿Por qué ha cambiado?|Prečo sa to zmenilo?|Perché è cambiato?|Чому це змінилося?',
  'Zajímavé!|Interesting!|Interessant!|Intéressant !|¡Interesante!|Zaujímavé!|Interessante!|Цікаво!',
  'Nevíme to ještě jistě.|We’re not sure yet.|Wir wissen es noch nicht sicher.|On n’en est pas encore sûrs.|Aún no lo sabemos con certeza.|Ešte to nevieme naisto.|Non ne siamo ancora sicuri.|Ми ще не знаємо напевно.',
  'Mám jinou možnost.|I have another possibility.|Ich habe eine andere Möglichkeit.|J’ai une autre possibilité.|Tengo otra posibilidad.|Mám inú možnosť.|Ho un’altra possibilità.|У мене є інший варіант.',
  'Jak to můžeme dokázat?|How can we show that it’s true?|Wie können wir zeigen, dass das stimmt?|Comment peut-on montrer que c’est vrai ?|¿Cómo podemos demostrar que es verdad?|Ako môžeme ukázať, že je to pravda?|Come possiamo dimostrare che è vero?|Як ми можемо довести, що це правда?',
  'Co jsme se dozvěděli?|What have we learned?|Was haben wir herausgefunden?|Qu’est-ce qu’on a appris ?|¿Qué hemos aprendido?|Čo sme sa dozvedeli?|Che cosa abbiamo imparato?|Що ми дізналися?'
 ],
 camping:[
  'Na výletě a při táboření|On a trip and camping|Beim Ausflug und Camping|En excursion et au camping|De excursión y de acampada|Na výlete a pri táborení|In gita e in campeggio|У поході та в таборі',
  'Kam dnes půjdeme?|Where shall we go today?|Wohin gehen wir heute?|Où va-t-on aujourd’hui ?|¿Adónde vamos hoy?|Kam dnes pôjdeme?|Dove andiamo oggi?|Куди підемо сьогодні?',
  'Půjdeme k rybníku.|Let’s go to the pond.|Gehen wir zum Teich.|Allons à l’étang.|Vamos al estanque.|Pôjdeme k rybníku.|Andiamo allo stagno.|Ходімо до ставка.',
  'Máš mapu?|Do you have a map?|Hast du eine Karte?|Tu as une carte ?|¿Tienes un mapa?|Máš mapu?|Hai una mappa?|У тебе є карта?',
  'Ano, tady je.|Yes, here it is.|Ja, hier ist sie.|Oui, la voilà.|Sí, aquí está.|Áno, tu je.|Sì, eccola.|Так, ось вона.',
  'Kde postavíme stan?|Where shall we put up the tent?|Wo schlagen wir das Zelt auf?|Où monte-t-on la tente ?|¿Dónde montamos la tienda?|Kde postavíme stan?|Dove montiamo la tenda?|Де поставимо намет?',
  'Tady je rovná plocha.|Here is a flat spot.|Hier ist eine ebene Stelle.|Ici, le terrain est plat.|Aquí hay un sitio llano.|Tu je rovná plocha.|Qui il terreno è pianeggiante.|Тут рівна ділянка.',
  'Co máme v batohu?|What’s in our backpack?|Was haben wir im Rucksack?|Qu’est-ce qu’on a dans le sac à dos ?|¿Qué tenemos en la mochila?|Čo máme v batohu?|Che cosa abbiamo nello zaino?|Що у нас у рюкзаку?',
  'Máme vodu a svačinu.|We have water and a snack.|Wir haben Wasser und einen Snack.|On a de l’eau et un goûter.|Tenemos agua y algo para comer.|Máme vodu a desiatu.|Abbiamo acqua e uno spuntino.|У нас є вода й перекус.',
  'Potřebujeme si odpočinout.|We need to rest.|Wir müssen uns ausruhen.|On a besoin de se reposer.|Necesitamos descansar.|Potrebujeme si oddýchnuť.|Abbiamo bisogno di riposare.|Нам потрібно відпочити.',
  'Počasí se mění.|The weather is changing.|Das Wetter ändert sich.|Le temps change.|El tiempo está cambiando.|Počasie sa mení.|Il tempo sta cambiando.|Погода змінюється.',
  'Vrátíme se stejnou cestou.|Let’s go back the same way.|Gehen wir auf demselben Weg zurück.|On revient par le même chemin.|Volvamos por el mismo camino.|Vrátime sa tou istou cestou.|Torniamo per lo stesso sentiero.|Повернімося тим самим шляхом.',
  'Zanecháme tu jen stopy.|Let’s leave only footprints.|Hinterlassen wir nur Fußspuren.|Ne laissons que nos empreintes.|Dejemos solo nuestras huellas.|Zanecháme tu len stopy.|Lasciamo solo le nostre impronte.|Залишмо лише сліди.'
 ]
};
const topics=Object.fromEntries(Object.entries(raw).map(([id,rows])=>{
 const [title,...phrases]=rows.map(row=>row.split('|'));
 if(title.length!==languages.length||phrases.some(row=>row.length!==languages.length))throw new Error('Invalid local scene phrase bank: '+id);
 return [id,{labels:Object.fromEntries(languages.map((lang,i)=>[lang,title[i]])),phrases:Object.fromEntries(languages.map((lang,i)=>[lang,phrases.map(row=>row[i])]))}];
}));
const sceneTopics={
 'photo-doctor-office':'doctor',
 schoolyard:'school',classroom:'school',hallway:'school','photo-classroom':'school','photo-classroom-1925':'school',
 'photo-medieval-market':'market',
 pond:'pond','photo-freshwater-river':'pond','photo-reservoir':'pond','photo-mountain-stream':'pond',
 city:'city','photo-town':'city','photo-street-1900':'city',
 room:'home',home:'home',living:'home',kitchen:'home','photo-home':'home','photo-kitchen':'home','photo-bedroom':'home','photo-bathroom':'home',
 garden:'garden','photo-garden':'garden',courtyard:'garden',park:'garden',forest:'garden','photo-clearing':'garden',meadow:'garden',
 beach:'beach',coast:'beach','photo-sea-coast':'beach',
 winter:'winter','photo-winter-scene':'winter',
 'photo-school-gym':'sport',
 'photo-geometry-coordinates':'science','photo-physics-classroom':'science','photo-chemistry-lab':'science',space:'science','photo-deep-space':'science',ocean:'science','photo-open-ocean':'science','map-czechia':'science','map-europe-now':'science','map-europe-1914':'science','map-world-outline':'science','map-world-now':'science','map-world-1914':'science',night:'science',
 mountain:'camping',desert:'camping'
};
window.ThinkFreelyScenePhrases={topics,sceneTopics};
})();
