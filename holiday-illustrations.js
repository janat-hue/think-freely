/* Holiday artwork for existing movable objects; names, audio, IDs and saved project references stay unchanged. */
(()=>{
'use strict';
const replacements={
 "christmas-tree":["Christmas tree","Christmas",[30,635,254,299],190,"winter.webp"],
 "christmas-gift":["Wrapped gift","Christmas",[636,663,293,245],77,"winter.webp"],
 "christmas-candle":["Candle","Christmas",[50,7,109,150],71,"holiday-illustrations.webp"],
 "christmas-bell":["Bell","Christmas",[278,21,108,119],74,"holiday-illustrations.webp"],
 "christmas-star":["Christmas star","Christmas",[482,13,136,129],87,"holiday-illustrations.webp"],
 "christmas-cookie":["Christmas biscuit","Christmas",[710,13,128,124],83,"holiday-illustrations.webp"],
 "christmas-sleigh":["Sleigh","Christmas",[905,27,180,129],155,"holiday-illustrations.webp"],
 "christmas-deer":["Deer","Christmas",[1127,9,157,146],145,"holiday-illustrations.webp"],
 "christmas-fish":["Fish","Christmas",[7,56,226,127],166,"freshwater-pond.webp"],
 "christmas-church":["Church","Christmas",[34,180,147,152],152,"holiday-illustrations.webp"],
 "christmas-music":["Musical score","Christmas",[257,218,146,104],133,"holiday-illustrations.webp"],
 "easter-rabbit":["Rabbit","Easter",[473,195,160,139],133,"holiday-illustrations.webp"],
 "easter-chick":["Chick","Easter",[696,197,150,135],108,"holiday-illustrations.webp"],
 "easter-hatching":["Hatching chick","Easter",[943,206,97,136],106,"holiday-illustrations.webp"],
 "easter-lamb":["Lamb","Easter",[1141,223,159,104],138,"holiday-illustrations.webp"],
 "easter-hen":["Hen","Easter",[671,326,225,283],81,"animals.webp"],
 "easter-ribbons":["Ribbons","Easter",[26,397,169,116],119,"holiday-illustrations.webp"],
 "newyear-calendar":["Calendar","New Year",[268,380,126,134],109,"holiday-illustrations.webp"],
 "newyear-sunrise":["Sunrise","New Year",[465,382,169,115],142,"holiday-illustrations.webp"],
 "newyear-notebook":["Notebook","New Year",[390,419,180,121],96,"bedroom.webp"],
 "newyear-pencil":["Pencil","New Year",[667,38,251,253],55,"school.webp"],
 "newyear-compass":["Compass","New Year",[708,369,124,144],106,"holiday-illustrations.webp"],
 "newyear-seedling":["Seedling","New Year",[936,378,111,142],117,"holiday-illustrations.webp"],
 "newyear-door":["Door","New Year",[1157,378,109,146],144,"holiday-illustrations.webp"],
 "newyear-clover":["Four-leaf clover","New Year",[54,557,115,137],90,"holiday-illustrations.webp"],
 "newyear-dove":["Dove","New Year",[268,566,157,115],146,"holiday-illustrations.webp"],
 "eve-fireworks":["Fireworks","New Year's Eve",[469,551,180,148],155,"holiday-illustrations.webp"],
 "eve-sparkler":["Sparkler","New Year's Eve",[713,548,123,153],112,"holiday-illustrations.webp"],
 "eve-party-popper":["Party popper","New Year's Eve",[1016,982,161,263],70,"holidays.webp"],
 "eve-confetti":["Confetti","New Year's Eve",[904,549,188,138],143,"holiday-illustrations.webp"],
 "eve-balloon":["Balloon","New Year's Eve",[1157,553,106,157],120,"holiday-illustrations.webp"],
 "eve-midnight":["Midnight clock","New Year's Eve",[15,636,281,288],85,"holidays.webp"],
 "eve-drink":["Party drink","New Year's Eve",[67,736,92,143],99,"holiday-illustrations.webp"],
 "eve-microphone":["Microphone","New Year's Eve",[250,748,138,142],108,"holiday-illustrations.webp"],
 "eve-disco":["Mirror ball","New Year's Eve",[483,727,129,135],124,"holiday-illustrations.webp"]
};
const current=window.ThinkFreelyGalleryCatalogue;
if(!current)return;
window.ThinkFreelyGalleryCatalogue=Object.freeze({...current,...replacements});
// Exact same-category aliases: suppress the duplicate gallery tile, not its saved-object renderer.
window.ThinkFreelyHolidayArt=Object.freeze({
 hideGalleryIds:Object.freeze(['photo-christmas-tree','photo-wrapped-red-gift','photo-midnight-clock'])
});
})();
