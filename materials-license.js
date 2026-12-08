/* Render only the selected locale, not six repeated notices. */
(()=>{
'use strict';
const copy={
 "cs": [
  "Licence výukových materiálů",
  "© 2026 Jana Tabaskova · Autorské texty, výukové aktivity a vlastní ilustrace jsou dostupné pod licencí ",
  "https://creativecommons.org/licenses/by-nc/4.0/deed.cs",
  ", není-li uvedeno jinak. Část ilustrací vznikla s pomocí ChatGPT. U nich se licence vztahuje pouze na případné autorskoprávně chráněné příspěvky autorky. Licence nezahrnuje kód aplikace, tvorbu uživatelů ani materiály třetích stran. Na fotografie se vztahuje jen tam, kde je to výslovně uvedeno."
 ],
 "en": [
  "Educational materials licence",
  "© 2026 Jana Tabaskova · Original texts, learning activities and the author’s own illustrations are available under ",
  "https://creativecommons.org/licenses/by-nc/4.0/",
  ", unless otherwise stated. Some illustrations were made with the help of ChatGPT. For those illustrations, the licence covers only any contributions by the author that are protected by copyright. It does not cover the application code, user creations or third-party materials. Photographs are covered only where explicitly indicated."
 ],
 "de": [
  "Lizenz für Lernmaterialien",
  "© 2026 Jana Tabaskova · Eigene Texte, Lernaktivitäten und Illustrationen der Autorin stehen, sofern nicht anders angegeben, unter der Lizenz ",
  "https://creativecommons.org/licenses/by-nc/4.0/deed.de",
  ". Einige Illustrationen entstanden mithilfe von ChatGPT. Bei diesen Illustrationen gilt die Lizenz nur für etwaige urheberrechtlich geschützte Beiträge der Autorin. Sie gilt nicht für den Programmcode, Inhalte von Nutzerinnen und Nutzern oder Materialien Dritter. Fotos sind nur erfasst, wenn dies ausdrücklich angegeben ist."
 ],
 "fr": [
  "Licence des ressources pédagogiques",
  "© 2026 Jana Tabaskova · Les textes originaux, les activités pédagogiques et les illustrations propres à l’autrice sont disponibles sous licence ",
  "https://creativecommons.org/licenses/by-nc/4.0/deed.fr",
  ", sauf indication contraire. Certaines illustrations ont été réalisées avec l’aide de ChatGPT. Pour celles-ci, la licence ne couvre que les éventuelles contributions de l’autrice protégées par le droit d’auteur. Elle ne s’applique ni au code de l’application, ni aux créations des utilisateurs, ni aux ressources de tiers. Les photographies ne sont incluses que si cela est indiqué explicitement."
 ],
 "es": [
  "Licencia de los materiales didácticos",
  "© 2026 Jana Tabaskova · Los textos originales, las actividades didácticas y las ilustraciones propias de la autora están disponibles bajo la licencia ",
  "https://creativecommons.org/licenses/by-nc/4.0/deed.es",
  ", salvo indicación contraria. Algunas ilustraciones se crearon con ayuda de ChatGPT. En esos casos, la licencia solo cubre las aportaciones de la autora que estén protegidas por derechos de autor. No abarca el código de la aplicación, las creaciones de los usuarios ni los materiales de terceros. Solo se aplica a las fotografías cuando se indica expresamente."
 ],
 "sk": [
  "Licencia na výučbové materiály",
  "© 2026 Jana Tabaskova · Autorské texty, výučbové aktivity a vlastné ilustrácie sú dostupné pod licenciou ",
  "https://creativecommons.org/licenses/by-nc/4.0/",
  ", ak nie je uvedené inak. Niektoré ilustrácie vznikli s pomocou ChatGPT. Pri nich sa licencia vzťahuje len na prípadné príspevky autorky chránené autorským právom. Nezahŕňa kód aplikácie, tvorbu používateľov ani materiály tretích strán. Na fotografie sa vzťahuje len vtedy, ak je to výslovne uvedené."
 ],
 "it": [
  "Licenza dei materiali didattici",
  "© 2026 Jana Tabaskova · I testi originali, le attività didattiche e le illustrazioni dell’autrice sono disponibili con licenza ",
  "https://creativecommons.org/licenses/by-nc/4.0/",
  ", salvo diversa indicazione. Alcune illustrazioni sono state realizzate con l’aiuto di ChatGPT. Per queste illustrazioni la licenza riguarda solo gli eventuali contributi dell’autrice tutelati dal diritto d’autore. Non riguarda il codice dell’applicazione, le creazioni degli utenti o i materiali di terzi. Le fotografie sono incluse solo dove è indicato espressamente."
 ],
 "uk": [
  "Ліцензія на навчальні матеріали",
  "© 2026 Jana Tabaskova · Авторські тексти, навчальні завдання та власні ілюстрації авторки доступні за ліцензією ",
  "https://creativecommons.org/licenses/by-nc/4.0/deed.uk",
  ", якщо не зазначено інше. Деякі ілюстрації створено за допомогою ChatGPT. Для них ліцензія поширюється лише на внески авторки, якщо вони захищені авторським правом. Ліцензія не поширюється на код застосунку, роботи користувачів чи матеріали третіх осіб. Фотографії охоплено лише там, де це прямо зазначено."
 ]
};
const section=document.getElementById('materials-license');
const title=document.getElementById('materialsLicenseTitle');
const prefix=document.getElementById('materialsLicenseBefore');
const link=document.getElementById('materialsLicenseLink');
const suffix=document.getElementById('materialsLicenseAfter');
function render(){
 const lang=document.documentElement.lang;
 const locale=Object.hasOwn(copy,lang)?lang:'en';
 const [heading,before,href,after]=copy[locale];
 section.lang=locale;title.textContent=heading;prefix.textContent=before;
 link.href=href;suffix.textContent=after;
}
document.addEventListener('thinkfreely:interface-language',render);
render();
})();
