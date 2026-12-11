/* Four seasons: same IDs and word clips, with original illustration tiles and exact-photo aliases. */
(()=>{
'use strict';
const base=window.ThinkFreelyGalleryCatalogue;
const groups=window.ThinkFreelySeasonal?.groups;
if(!base||!groups)return;
const artwork={
 "snowflake":[57,28,106,124,74],
 "snow-cloud":[253,22,159,137,178],
 "snowy-mountain":[451,21,199,135,196],
 "hockey":[683,26,148,144,130],
 "evergreen":[925,16,127,153,193],
 "spring-tulip":[1149,16,117,149,105],
 "spring-blossom":[20,192,185,142,149],
 "spring-seedling":[260,202,142,143,105],
 "spring-nest":[459,239,182,103,116],
 "spring-rainbow":[668,223,205,103,190],
 "summer-sun":[913,189,154,154,153],
 "summer-parasol":[1122,200,180,141,158],
 "summer-bucket":[46,376,127,141,98],
 "summer-ring":[254,419,154,92,120],
 "summer-mask":[475,381,164,111,95],
 "summer-swimsuit":[712,387,114,133,94],
 "summer-sunglasses":[897,403,186,86,105],
 "summer-icecream":[1156,372,114,156,93],
 "summer-watermelon":[20,600,183,94,124],
 "summer-strawberry":[261,560,140,140,75],
 "summer-shell":[459,554,177,146,89],
 "autumn-leaf":[679,562,173,133,77],
 "autumn-maple":[907,558,165,145,82],
 "autumn-chestnut":[1128,573,165,126,75],
 "autumn-grapes":[45,739,129,150,94],
 "autumn-kite":[263,735,131,158,147],
 "autumn-umbrella":[463,745,174,133,152],
 "autumn-rain":[689,739,168,127,182],
 "autumn-basket":[913,736,155,142,119]
};
const aliases={
 snowman:'photo-snowman',
 skis:'photo-winter2-skis',
 sledge:'photo-winter2-sled',
 'ice-skate':'photo-ice-skates',
 'winter-scarf':'photo-winter2-scarf',
 'winter-gloves':'photo-winter2-mittens',
 'winter-coat':'photo-winter2-jacket',
 'hot-drink':'photo-winter2-hot-cocoa',
 'spring-butterfly':'photo-garden-butterfly',
 'spring-bee':'photo-honeybee',
 'spring-ladybird':'photo-bio-ladybird',
 'spring-snail':'photo-garden-snail',
 'summer-sunflower':'photo-garden-sunflowers',
 'autumn-mushroom':'photo-bio-mushroom',
 'autumn-apple':'photo-food-red-apple',
 'autumn-pear':'photo-food-green-pear',
 'autumn-hedgehog':'photo-hedgehog',
};
const overlays={};
const hide=new Set();
for(const category of ['Winter','Spring','Summer','Autumn']){
 for(const [id,label] of groups[category]||[]){
  if(Object.hasOwn(base,id))continue;
  if(Object.hasOwn(artwork,id)){
   const [x,y,w,h,size]=artwork[id];
   overlays[id]=[label,category,[x,y,w,h],size,'season-illustrations.webp'];
  }else if(Object.hasOwn(aliases,id)&&Object.hasOwn(base,aliases[id])){
   const [,srcCategory,rect,size,file]=base[aliases[id]];
   overlays[id]=[label,category,rect,size,file];
   if(category===srcCategory)hide.add(id);
  }
 }
}
window.ThinkFreelySeasonIllustrations=Object.freeze({
 shouldHideFromGallery:id=>hide.has(id)
});
window.ThinkFreelyGalleryCatalogue=Object.freeze({...base,...overlays});
})();
