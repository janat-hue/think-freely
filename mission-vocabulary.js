/* Original printable-style vocabulary cards for the three Gaming English missions. */
(()=>{
'use strict';
const categories={
 school:['School mission vocabulary','Školní mise · slovíčka'],
 game:['Gaming mission vocabulary','Herní mise · slovíčka'],
 day:['Time planning vocabulary','Plánování dne · slovíčka']
};
const rows=[
 [
  "school",
  "reception",
  "Reception",
  "Recepce"
 ],
 [
  "school",
  "office",
  "Headteacher’s office",
  "Ředitelna"
 ],
 [
  "school",
  "staffroom",
  "Staffroom",
  "Sborovna"
 ],
 [
  "school",
  "science",
  "Science lab",
  "Přírodovědná učebna"
 ],
 [
  "school",
  "computer",
  "Computer lab",
  "Počítačová učebna"
 ],
 [
  "school",
  "cafeteria",
  "Cafeteria",
  "Jídelna"
 ],
 [
  "school",
  "gym",
  "Gym",
  "Tělocvična"
 ],
 [
  "school",
  "changing",
  "Changing rooms",
  "Šatny"
 ],
 [
  "school",
  "library",
  "Library",
  "Knihovna"
 ],
 [
  "school",
  "chilling",
  "Chilling room",
  "Odpočinková místnost"
 ],
 [
  "school",
  "psychologist",
  "School psychologist",
  "Školní psycholog"
 ],
 [
  "school",
  "educator",
  "Special education teacher",
  "Speciální pedagog"
 ],
 [
  "school",
  "corridor",
  "Connecting corridor",
  "Spojovací chodba"
 ],
 [
  "school",
  "handrail",
  "Handrail",
  "Zábradlí"
 ],
 [
  "school",
  "lift",
  "Lift",
  "Výtah"
 ],
 [
  "school",
  "pool",
  "Swimming pool",
  "Bazén"
 ],
 [
  "game",
  "path",
  "Path",
  "Cestička"
 ],
 [
  "game",
  "bridge",
  "Bridge",
  "Most"
 ],
 [
  "game",
  "checkpoint",
  "Checkpoint",
  "Kontrolní bod"
 ],
 [
  "game",
  "flag",
  "Flag",
  "Vlajka"
 ],
 [
  "game",
  "key",
  "Key",
  "Klíč"
 ],
 [
  "game",
  "gate",
  "Gate",
  "Brána"
 ],
 [
  "game",
  "crate",
  "Crate",
  "Bedna"
 ],
 [
  "game",
  "tap",
  "Tap",
  "Krátce stisknout"
 ],
 [
  "game",
  "hold",
  "Hold",
  "Podržet"
 ],
 [
  "game",
  "follow",
  "Follow the path",
  "Drž se cestičky"
 ],
 [
  "game",
  "go-past",
  "Go past the door",
  "Projdi kolem dveří"
 ],
 [
  "game",
  "until",
  "Until you reach the bridge",
  "Dokud nedojdeš k mostu"
 ],
 [
  "day",
  "clock",
  "Clock",
  "Hodiny"
 ],
 [
  "day",
  "timeline",
  "Timeline",
  "Časová osa"
 ],
 [
  "day",
  "fixed",
  "Fixed commitment",
  "Pevně domluvená věc"
 ],
 [
  "day",
  "free",
  "Free time",
  "Volný čas"
 ],
 [
  "day",
  "buffer",
  "Time buffer",
  "Časová rezerva"
 ],
 [
  "day",
  "deadline",
  "Deadline",
  "Termín odevzdání"
 ],
 [
  "day",
  "delay",
  "Delay",
  "Zpoždění"
 ],
 [
  "day",
  "priority",
  "Priority",
  "Přednostní úkol"
 ],
 [
  "day",
  "break",
  "Take a break",
  "Dej si pauzu"
 ],
 [
  "day",
  "move",
  "Move it to later",
  "Přesuň to na později"
 ],
 [
  "day",
  "leave",
  "Leave time for a break",
  "Nech si čas na pauzu"
 ],
 [
  "day",
  "instead",
  "If it’s late, try a different plan",
  "Když se to zpozdí, zkus jiný plán"
 ]
];
const additional=Object.create(null),cs=Object.create(null);
for(const [en,label] of Object.values(categories))cs['@'+en]=label;
rows.forEach(([kind,id,label,translation],i)=>{
 const key='mission-'+kind+'-'+id;
 additional[key]=[label,categories[kind][0],[320*(i%5),168*Math.floor(i/5),320,168],220,'mission-vocabulary.webp'];
 cs[key]=translation;
});
const catalogue=window.ThinkFreelyGalleryCatalogue;
if(catalogue)window.ThinkFreelyGalleryCatalogue=Object.freeze({...catalogue,...additional});
const names=window.ThinkFreelyObjectLocales;
if(names)window.ThinkFreelyObjectLocales=Object.freeze({
 ...names,label:(key,fallback,lang=names.locale())=>lang==='cs'&&Object.hasOwn(cs,key)?cs[key]:names.label(key,fallback,lang)
});
})();
