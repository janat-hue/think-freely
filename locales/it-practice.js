/* Italian practice, separate from the language of the controls. */
window.ThinkFreelyExtraPracticeBanks ??= {};
window.ThinkFreelyExtraPracticeBanks.it = {
  a1: {
    describe: 'grande|piccolo|chiaro|scuro|rosso|verde|vicino a|accanto a|sopra|sotto|dietro|davanti a',
    actions: 'camminare|correre|sedersi|guardare|ascoltare|aspettare|aiutare|contento|triste|stanco|solo',
    starters: 'Vedo …|Nell’immagine c’è …|A destra c’è …|Vicino a … vedo …|Forse …|Che cosa vedi?|Dov’è …?|E poi?',
    examples: ['Accanto alla casa c’è un albero.', 'Il cane dorme sotto il tavolo.', 'La bambina ha paura.', 'Dov’è la bicicletta?']
  },
  a2: {
    describe: 'il sentiero|l’ombra|il paesaggio|affollato|vuoto|tranquillo|colorato|familiare|tra|di fronte a|in lontananza',
    actions: 'esplorare|scoprire|notare|ricordare|scegliere|decidere|continuare|sollevato|preoccupato|curioso|sorpreso',
    starters: 'Sembra che …|Mi chiedo se …|E se …?|Mi fa pensare a …|Secondo te …?|Sono d’accordo perché …|Poco dopo, …',
    examples: ['Un bambino cammina lungo il sentiero.', 'La ragazza sembra sollevata: ha trovato le chiavi.', 'L’immagine mi fa pensare a una passeggiata nel bosco.', 'Che cosa è successo poco prima?']
  },
  b1: {
    describe: 'in primo piano|sullo sfondo|ai margini di|circondato da|isolato|abbandonato|sparso|coperto di erbacce|al di là di|lungo',
    actions: 'esitare|avvicinarsi|intravedere|imbattersi in|consolare|ripensarci|essere inquieto|sentirsi sopraffatto|essere fiducioso|essere deciso',
    starters: 'Dal mio punto di vista …|Potrebbe darsi che …|Un dettaglio che me lo fa pensare è …|Che cosa te lo fa pensare?|Un’altra possibilità è che …|A differenza di …',
    examples: ['Sul ciglio del sentiero c’è una figura circondata da alberi alti.', 'Forse aspetta qualcuno: continua a guardare verso la porta.', 'Quale dettaglio ti ha fatto pensare che stesse aspettando?', 'Invece di andarsene, il personaggio decide di restare.']
  },
  b2: {
    describe: 'appartato|desolato|segnato dal tempo|avvolto nella nebbia|in penombra|appariscente|nascosto|dalle tinte vivaci|in netto contrasto|all’apparenza immobile',
    actions: 'lasciar intendere|origliare|far emergere|reggere la tensione|riconciliarsi|rivedere la propria posizione|farsi prendere dallo sconforto|essere combattuto|avere un presentimento|lasciarsi incuriosire',
    starters: 'Da una parte …, dall’altra …|Questo potrebbe suggerire che …|A patto che …|La tua lettura mi convince nella misura in cui …|Un dettaglio che va in senso contrario è …|Come cambierebbe la scena se …?',
    examples: ['Quello che a prima vista sembrava un ingresso potrebbe essere uno specchio.', 'Il fatto che il personaggio resti in ombra cambia il modo in cui lo percepiamo.', 'La tua osservazione mi spinge a rivedere la mia prima interpretazione.', 'Era esausta, eppure rimase: la curiosità ebbe la meglio.']
  },
  c1: {
    describe: 'effimero|ambiguo|evocativo|sinistro|rarefatto|stratificato|appena percettibile|in bilico|sulla soglia|accostato per contrasto',
    actions: 'mettere in discussione un presupposto|cogliere una sfumatura|incarnare un conflitto|sovvertire un’aspettativa|districare più piani narrativi|fare i conti con|nutrire un desiderio|oscillare fra due letture|essere disincantato|provare un’inquietudine sottile',
    starters: 'A uno sguardo più attento …|Una lettura plausibile presuppone che …|Rimane sottinteso che …|Se invece si parte dal presupposto che …|Questa lettura solleva la questione di …|Che cosa resta volutamente in sospeso?',
    examples: ['L’accostamento tra la figura minuscola e il paesaggio smisurato rende la scena insieme intima e straniante.', 'Che la figura si distingua appena non implica che abbia un ruolo marginale.', 'La tua lettura mette in primo piano lo spazio; la mia partiva invece dallo sguardo del personaggio.', 'La tensione resta palpabile senza che si imponga un’unica chiave di lettura.']
  }
};

window.ThinkFreelyExtraPicturePrompts ??= {};
window.ThinkFreelyExtraPicturePrompts.it = {
  a1: {
    describe: ['Che cosa vedi? Nomina tre cose.', 'Che colori vedi?', 'Dov’è un oggetto? Usa «sopra», «sotto» o «vicino a».'],
    story: ['Chi c’è nella tua immagine?', 'Che cosa fa il personaggio?', 'Aggiungi una cosa. Che cos’è?'],
    respond: ['Che cosa vedi nell’immagine dell’altra persona?', 'Fai una domanda: «Che cos’è?» oppure «Dov’è?»', 'Indica una cosa che ti piace.']
  },
  a2: {
    describe: ['Descrivi il luogo in due frasi.', 'Che cosa fanno le persone o gli animali?', 'Come si sente un personaggio, secondo te? Perché?'],
    story: ['Che cosa è successo poco prima?', 'Che cosa potrebbe succedere dopo?', 'Aggiungi un oggetto insolito. Come cambia la storia?'],
    respond: ['Quale dettaglio ti incuriosisce? Fai una domanda.', 'A che cosa ti fa pensare questa immagine?', 'Proponi un altro finale e chiedi all’altra persona che cosa ne pensa.']
  },
  b1: {
    describe: ['Descrivi il primo piano e lo sfondo. C’è qualcosa che li collega?', 'Che cosa potrebbe stare succedendo? Quali dettagli te lo fanno pensare?', 'Che cosa non possiamo capire dalla sola immagine?'],
    story: ['Che cosa potrebbe essere successo prima di questa scena?', 'Metti un personaggio davanti a una scelta. Che cosa succederebbe nei due casi?', 'Racconta la stessa scena dal punto di vista di un altro personaggio.'],
    respond: ['Quale dettaglio sostiene la tua interpretazione?', 'Proponi un’altra spiegazione per un dettaglio.', 'Che cosa ha notato l’altra persona che a te era sfuggito?']
  },
  b2: {
    describe: ['Quali dettagli sostengono la tua lettura? Che cos’altro potrebbero suggerire?', 'In che modo i colori e la disposizione degli elementi cambiano l’atmosfera?', 'Distingui ciò che osservi da ciò che deduci.'],
    story: ['Costruisci due storie plausibili a partire dalla stessa scena.', 'Quale dilemma potrebbe nascondersi in questa immagine?', 'Cambia un solo dettaglio. Come cambia il senso della scena?'],
    respond: ['Confrontate le vostre letture: quali indizi vi hanno guidato?', 'Fai una domanda che apra una possibilità ancora inesplorata.', 'Sviluppa l’idea dell’altra persona senza perderne il punto centrale.']
  },
  c1: {
    describe: ['Quale punto di vista manca? Come cambierebbe la tua lettura se lo includessi?', 'Quali presupposti orientano la tua interpretazione?', 'Che effetto produce l’accostamento tra elementi che sembrano non avere nulla in comune?'],
    story: ['Riscrivi la scena da una prospettiva che metta in crisi la tua prima lettura.', 'Esplora una tensione senza ridurla a una morale.', 'Che cosa lasceresti volutamente implicito, e con quale effetto?'],
    respond: ['Quale parte della lettura dell’altra persona mette in discussione un tuo presupposto?', 'Proponi una lettura alternativa fondata su dettagli visivi precisi.', 'Le vostre letture possono convivere? Potrebbero farne emergere una terza?']
  }
};
