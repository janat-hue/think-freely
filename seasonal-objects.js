/* Original vector people and optional seasonal object catalogue. */
(()=>{
'use strict';
const groups={
 "Winter": [
  [
   "snowman",
   "Snowman",
   "☃️",
   "snow snowy zima snih sněhulák"
  ],
  [
   "snowflake",
   "Snowflake",
   "❄️",
   "frost ice winter vločka"
  ],
  [
   "snow-cloud",
   "Snow cloud",
   "🌨️",
   "snowfall weather snezeni"
  ],
  [
   "snowy-mountain",
   "Snowy mountain",
   "🏔️",
   "peak winter hory"
  ],
  [
   "skis",
   "Skis",
   "🎿",
   "ski winter lyže"
  ],
  [
   "sledge",
   "Sledge",
   "🛷",
   "sled winter sáně sáňky"
  ],
  [
   "ice-skate",
   "Ice skate",
   "⛸️",
   "skating winter brusle"
  ],
  [
   "hockey",
   "Hockey stick",
   "🏒",
   "ice sport hokej"
  ],
  [
   "winter-hat",
   "Winter hat",
   "@hat",
   "woolly beanie bobble čepice"
  ],
  [
   "winter-scarf",
   "Scarf",
   "🧣",
   "warm clothes šála"
  ],
  [
   "winter-gloves",
   "Gloves",
   "🧤",
   "warm hands rukavice"
  ],
  [
   "winter-coat",
   "Winter coat",
   "🧥",
   "jacket warm kabát"
  ],
  [
   "hot-drink",
   "Hot drink",
   "☕",
   "cocoa chocolate tea winter kakao"
  ],
  [
   "evergreen",
   "Evergreen tree",
   "🌲",
   "pine fir forest jehličnan smrk"
  ],
  [
   "igloo",
   "Igloo",
   "@igloo",
   "snow house winter iglú"
  ],
  [
   "icicles",
   "Icicles",
   "@icicles",
   "frozen ice rampouchy"
  ]
 ],
 "Spring": [
  [
   "spring-tulip",
   "Tulip",
   "🌷",
   "flower spring jaro tulipán"
  ],
  [
   "spring-daffodil",
   "Daffodil",
   "@daffodil",
   "yellow flower spring narcis"
  ],
  [
   "spring-snowdrop",
   "Snowdrop",
   "@snowdrop",
   "white flower spring sněženka"
  ],
  [
   "spring-blossom",
   "Blossom",
   "🌸",
   "cherry flowers spring květ"
  ],
  [
   "spring-seedling",
   "Seedling",
   "🌱",
   "growing plant sazenice"
  ],
  [
   "spring-nest",
   "Nest with eggs",
   "🪺",
   "birds spring hnízdo"
  ],
  [
   "spring-butterfly",
   "Butterfly",
   "🦋",
   "spring insect motýl"
  ],
  [
   "spring-bee",
   "Bee",
   "🐝",
   "spring pollination včela"
  ],
  [
   "spring-ladybird",
   "Ladybird",
   "🐞",
   "ladybug spring insect beruška"
  ],
  [
   "spring-snail",
   "Snail",
   "🐌",
   "spring garden šnek"
  ],
  [
   "spring-rainbow",
   "Rainbow",
   "🌈",
   "spring rain duha"
  ],
  [
   "spring-watering-can",
   "Watering can",
   "@watering",
   "garden water spring konev"
  ],
  [
   "spring-rain-boots",
   "Rain boots",
   "@boots",
   "wellies puddles holínky"
  ]
 ],
 "Summer": [
  [
   "summer-sun",
   "Summer sun",
   "☀️",
   "sunshine heat léto slunce"
  ],
  [
   "summer-parasol",
   "Beach umbrella",
   "⛱️",
   "beach seaside summer slunečník"
  ],
  [
   "summer-bucket",
   "Bucket",
   "🪣",
   "sand beach summer kyblík"
  ],
  [
   "summer-sandcastle",
   "Sandcastle",
   "@sandcastle",
   "sand beach summer hrad písek"
  ],
  [
   "summer-ring",
   "Swim ring",
   "🛟",
   "water summer kruh plavání"
  ],
  [
   "summer-mask",
   "Diving mask",
   "🤿",
   "snorkelling summer potápění"
  ],
  [
   "summer-swimsuit",
   "Swimsuit",
   "🩱",
   "swimming summer plavky"
  ],
  [
   "summer-sunglasses",
   "Sunglasses",
   "🕶️",
   "sun summer brýle"
  ],
  [
   "summer-icecream",
   "Ice cream",
   "🍦",
   "summer dessert zmrzlina"
  ],
  [
   "summer-watermelon",
   "Watermelon",
   "🍉",
   "fruit summer meloun"
  ],
  [
   "summer-strawberry",
   "Strawberry",
   "🍓",
   "fruit summer jahoda"
  ],
  [
   "summer-sunflower",
   "Sunflower",
   "🌻",
   "summer flower slunečnice"
  ],
  [
   "summer-shell",
   "Shell",
   "🐚",
   "sea beach summer mušle"
  ],
  [
   "summer-hammock",
   "Hammock",
   "@hammock",
   "rest garden summer houpací síť"
  ]
 ],
 "Autumn": [
  [
   "autumn-leaf",
   "Fallen leaf",
   "🍂",
   "fall autumn podzim list"
  ],
  [
   "autumn-maple",
   "Maple leaf",
   "🍁",
   "fall autumn javor"
  ],
  [
   "autumn-pumpkin",
   "Pumpkin",
   "@pumpkin",
   "fall autumn harvest dýně"
  ],
  [
   "autumn-acorn",
   "Acorn",
   "@acorn",
   "oak autumn žalud"
  ],
  [
   "autumn-chestnut",
   "Chestnut",
   "🌰",
   "autumn harvest kaštan"
  ],
  [
   "autumn-mushroom",
   "Mushroom",
   "🍄",
   "forest autumn houba"
  ],
  [
   "autumn-apple",
   "Apple",
   "🍎",
   "harvest autumn jablko"
  ],
  [
   "autumn-pear",
   "Pear",
   "🍐",
   "harvest autumn hruška"
  ],
  [
   "autumn-grapes",
   "Grapes",
   "🍇",
   "harvest autumn hrozny"
  ],
  [
   "autumn-kite",
   "Kite",
   "🪁",
   "wind autumn drak"
  ],
  [
   "autumn-umbrella",
   "Umbrella",
   "☂️",
   "rain autumn deštník"
  ],
  [
   "autumn-rain",
   "Rain cloud",
   "🌧️",
   "weather autumn déšť"
  ],
  [
   "autumn-basket",
   "Harvest basket",
   "🧺",
   "collect fruit autumn košík"
  ],
  [
   "autumn-hedgehog",
   "Hedgehog",
   "🦔",
   "animal autumn ježek"
  ]
 ],
 "Christmas": [
  [
   "christmas-tree",
   "Christmas tree",
   "🎄",
   "Christmas winter Vánoce stromeček"
  ],
  [
   "christmas-gift",
   "Wrapped gift",
   "🎁",
   "Christmas present Vánoce dárek"
  ],
  [
   "christmas-ornament",
   "Tree ornament",
   "@ornament",
   "Christmas bauble Vánoce ozdoba"
  ],
  [
   "christmas-wreath",
   "Advent wreath",
   "@wreath",
   "Christmas advent candles Vánoce věnec"
  ],
  [
   "christmas-candle",
   "Candle",
   "🕯️",
   "Christmas light Vánoce svíčka"
  ],
  [
   "christmas-bell",
   "Bell",
   "🔔",
   "Christmas ringing Vánoce zvonek"
  ],
  [
   "christmas-star",
   "Christmas star",
   "🌟",
   "Christmas shining Vánoce hvězda"
  ],
  [
   "christmas-gingerbread",
   "Gingerbread figure",
   "@gingerbread",
   "Christmas biscuit cookie Vánoce perníček"
  ],
  [
   "christmas-cookie",
   "Christmas biscuit",
   "🍪",
   "cookie baking Vánoce cukroví"
  ],
  [
   "christmas-stocking",
   "Stocking",
   "@stocking",
   "Christmas gifts Vánoce punčocha"
  ],
  [
   "christmas-candy-cane",
   "Candy cane",
   "@candycane",
   "Christmas sweets Vánoce cukrové lízátko"
  ],
  [
   "christmas-sleigh",
   "Sleigh",
   "🛷",
   "Christmas winter Vánoce saně"
  ],
  [
   "christmas-deer",
   "Deer",
   "🦌",
   "Christmas forest Vánoce jelen"
  ],
  [
   "christmas-fish",
   "Fish",
   "🐟",
   "Christmas dinner Vánoce ryba kapr"
  ],
  [
   "christmas-church",
   "Church",
   "⛪",
   "Christmas carols Vánoce kostel"
  ],
  [
   "christmas-music",
   "Musical score",
   "🎼",
   "Christmas carol Vánoce koledy"
  ]
 ],
 "Easter": [
  [
   "easter-painted-egg",
   "Painted egg",
   "@egg",
   "Easter spring Velikonoce kraslice vajíčko"
  ],
  [
   "easter-eggs",
   "Decorated eggs",
   "@eggs",
   "Easter spring Velikonoce kraslice vajíčka"
  ],
  [
   "easter-basket",
   "Easter basket",
   "@easterbasket",
   "Easter eggs spring Velikonoce košík"
  ],
  [
   "easter-rabbit",
   "Rabbit",
   "🐇",
   "Easter spring bunny Velikonoce králík zajíc"
  ],
  [
   "easter-chick",
   "Chick",
   "🐥",
   "Easter spring Velikonoce kuře kuřátko"
  ],
  [
   "easter-hatching",
   "Hatching chick",
   "🐣",
   "Easter spring Velikonoce líhnutí"
  ],
  [
   "easter-lamb",
   "Lamb",
   "🐑",
   "Easter spring Velikonoce beránek jehně"
  ],
  [
   "easter-hen",
   "Hen",
   "🐔",
   "Easter spring Velikonoce slepice"
  ],
  [
   "easter-willow",
   "Pussy willow",
   "@willow",
   "Easter spring branches Velikonoce kočičky vrba"
  ],
  [
   "easter-ribbons",
   "Ribbons",
   "🎀",
   "Easter spring bow Velikonoce mašle stuhy"
  ],
  [
   "easter-whip",
   "Braided willow",
   "@braid",
   "Easter Czech tradition Velikonoce pomlázka"
  ],
  [
   "easter-bread",
   "Sweet Easter bread",
   "@bread",
   "Easter baking Velikonoce mazanec"
  ],
  [
   "easter-daffodil",
   "Daffodil",
   "@daffodil",
   "Easter spring Velikonoce narcis"
  ]
 ],
 "New Year": [
  [
   "newyear-calendar",
   "Calendar",
   "📅",
   "New Year January Nový rok leden"
  ],
  [
   "newyear-sunrise",
   "Sunrise",
   "🌅",
   "New Year morning dawn Nový rok svítání"
  ],
  [
   "newyear-notebook",
   "Notebook",
   "📓",
   "New Year plans Nový rok zápisník"
  ],
  [
   "newyear-pencil",
   "Pencil",
   "✏️",
   "New Year writing plans Nový rok tužka"
  ],
  [
   "newyear-compass",
   "Compass",
   "🧭",
   "New Year direction journey Nový rok kompas"
  ],
  [
   "newyear-seedling",
   "Seedling",
   "🌱",
   "New Year beginnings grow Nový rok růst"
  ],
  [
   "newyear-door",
   "Door",
   "🚪",
   "New Year possibilities Nový rok dveře"
  ],
  [
   "newyear-horseshoe",
   "Horseshoe",
   "@horseshoe",
   "New Year luck Nový rok podkova"
  ],
  [
   "newyear-clover",
   "Four-leaf clover",
   "🍀",
   "New Year luck Nový rok čtyřlístek"
  ],
  [
   "newyear-dove",
   "Dove",
   "🕊️",
   "New Year peace Nový rok holubice"
  ]
 ],
 "New Year's Eve": [
  [
   "eve-fireworks",
   "Fireworks",
   "🎆",
   "New Year Eve party Silvestr ohňostroj"
  ],
  [
   "eve-sparkler",
   "Sparkler",
   "🎇",
   "New Year Eve party Silvestr prskavka"
  ],
  [
   "eve-party-popper",
   "Party popper",
   "🎉",
   "New Year Eve party Silvestr konfety"
  ],
  [
   "eve-confetti",
   "Confetti",
   "🎊",
   "New Year Eve celebration Silvestr konfety"
  ],
  [
   "eve-balloon",
   "Balloon",
   "🎈",
   "New Year Eve party Silvestr balónek"
  ],
  [
   "eve-party-hat",
   "Party hat",
   "@partyhat",
   "New Year Eve celebration Silvestr čepička"
  ],
  [
   "eve-midnight",
   "Midnight clock",
   "🕛",
   "New Year Eve countdown Silvestr půlnoc"
  ],
  [
   "eve-drink",
   "Party drink",
   "🥤",
   "New Year Eve celebration Silvestr pití"
  ],
  [
   "eve-microphone",
   "Microphone",
   "🎤",
   "New Year Eve singing Silvestr mikrofon"
  ],
  [
   "eve-disco",
   "Mirror ball",
   "🪩",
   "New Year Eve dance Silvestr diskotéka"
  ]
 ]
};
const people=[["person", "Person", "", "whole body full figure person people standing postava člověk lidé celá postava"], ["child", "Child", "", "whole body full figure person people standing postava člověk lidé celá postava"], ["adult", "Adult", "", "whole body full figure person people standing postava člověk lidé celá postava"], ["older-person", "Older person", "", "whole body full figure person people cane postava člověk lidé celá postava"], ["wheelchair-user", "Wheelchair user", "", "whole body full figure person people wheelchair postava člověk lidé celá postava"], ["friends", "Friends", "", "whole body full figure person people pair postava člověk lidé celá postava"], ["family", "Family", "", "whole body full figure person people family postava člověk lidé celá postava"], ["traveller", "Traveller", "", "whole body full figure person people walking postava člověk lidé celá postava"], ["person-waving", "Waving person", "", "whole body full figure person people waving postava člověk lidé celá postava"], ["person-running", "Running person", "", "whole body full figure person people running postava člověk lidé celá postava"], ["person-sitting", "Sitting person", "", "whole body full figure person people sitting postava člověk lidé celá postava"], ["person-reading", "Reading person", "", "whole body full figure person people reading postava člověk lidé celá postava"], ["person-writing", "Writing person", "", "whole body full figure person people writing postava člověk lidé celá postava"], ["person-dancing", "Dancing person", "", "whole body full figure person people dancing postava člověk lidé celá postava"], ["person-jumping", "Jumping person", "", "whole body full figure person people jumping postava člověk lidé celá postava"], ["person-cycling", "Cyclist", "", "whole body full figure person people cycling postava člověk lidé celá postava"], ["person-skiing", "Skier", "", "whole body full figure person people skiing postava člověk lidé celá postava"], ["person-skating", "Ice skater", "", "whole body full figure person people skating postava člověk lidé celá postava"], ["person-snowboarding", "Snowboarder", "", "whole body full figure person people snowboarding postava člověk lidé celá postava"], ["person-gardening", "Gardener", "", "whole body full figure person people gardening postava člověk lidé celá postava"], ["person-umbrella", "Person with umbrella", "", "whole body full figure person people umbrella postava člověk lidé celá postava"], ["person-backpack", "Person with backpack", "", "whole body full figure person people backpack postava člověk lidé celá postava"], ["person-cooking", "Cooking person", "", "whole body full figure person people cooking postava člověk lidé celá postava"], ["person-playing", "Ball player", "", "whole body full figure person people ball postava člověk lidé celá postava"], ["person-musician", "Guitar player", "", "whole body full figure person people musician postava člověk lidé celá postava"], ["person-teacher", "Teacher", "", "whole body full figure person people teacher postava člověk lidé celá postava"], ["person-doctor", "Doctor", "", "whole body full figure person people doctor postava člověk lidé celá postava"], ["person-carrying", "Person carrying a box", "", "whole body full figure person people carrying postava člověk lidé celá postava"], ["person-cane", "Person with a white cane", "", "whole body full figure person people whitecane postava člověk lidé celá postava"], ["person-winter", "Person in winter clothes", "", "whole body full figure person people winter postava člověk lidé celá postava"], ["person-santa", "Santa Claus", "", "whole body full figure person people santa postava člověk lidé celá postava"], ["person-angel", "Angel", "", "whole body full figure person people angel postava člověk lidé celá postava"]];
const figures={"person": {"pose": "standing", "shirt": "#477ca7", "skin": "#e2af86"}, "child": {"pose": "standing", "shirt": "#397b60", "skin": "#b97852", "scale": 0.78}, "adult": {"pose": "standing", "shirt": "#a78abf", "skin": "#805239"}, "older-person": {"pose": "cane", "shirt": "#b65e44", "skin": "#f0cbb0", "hair": "#c5c6cb"}, "wheelchair-user": {"pose": "wheelchair", "shirt": "#4146a1", "skin": "#c58d66"}, "friends": {"pose": "pair", "shirt": "#b52b48", "skin": "#e2af86"}, "family": {"pose": "family", "shirt": "#477ca7", "skin": "#b97852"}, "traveller": {"pose": "walking", "shirt": "#397b60", "skin": "#805239"}, "person-waving": {"pose": "waving", "shirt": "#a78abf", "skin": "#f0cbb0"}, "person-running": {"pose": "running", "shirt": "#b65e44", "skin": "#c58d66"}, "person-sitting": {"pose": "sitting", "shirt": "#4146a1", "skin": "#e2af86"}, "person-reading": {"pose": "reading", "shirt": "#b52b48", "skin": "#b97852"}, "person-writing": {"pose": "writing", "shirt": "#477ca7", "skin": "#805239"}, "person-dancing": {"pose": "dancing", "shirt": "#397b60", "skin": "#f0cbb0"}, "person-jumping": {"pose": "jumping", "shirt": "#a78abf", "skin": "#c58d66"}, "person-cycling": {"pose": "cycling", "shirt": "#b65e44", "skin": "#e2af86"}, "person-skiing": {"pose": "skiing", "shirt": "#4146a1", "skin": "#b97852"}, "person-skating": {"pose": "skating", "shirt": "#b52b48", "skin": "#805239"}, "person-snowboarding": {"pose": "snowboarding", "shirt": "#477ca7", "skin": "#f0cbb0"}, "person-gardening": {"pose": "gardening", "shirt": "#397b60", "skin": "#c58d66"}, "person-umbrella": {"pose": "umbrella", "shirt": "#a78abf", "skin": "#e2af86"}, "person-backpack": {"pose": "backpack", "shirt": "#b65e44", "skin": "#b97852"}, "person-cooking": {"pose": "cooking", "shirt": "#4146a1", "skin": "#805239"}, "person-playing": {"pose": "ball", "shirt": "#b52b48", "skin": "#f0cbb0"}, "person-musician": {"pose": "musician", "shirt": "#477ca7", "skin": "#c58d66"}, "person-teacher": {"pose": "teacher", "shirt": "#397b60", "skin": "#e2af86"}, "person-doctor": {"pose": "doctor", "shirt": "#a78abf", "skin": "#b97852"}, "person-carrying": {"pose": "carrying", "shirt": "#b65e44", "skin": "#805239"}, "person-cane": {"pose": "whitecane", "shirt": "#4146a1", "skin": "#f0cbb0"}, "person-winter": {"pose": "winter", "shirt": "#b52b48", "skin": "#c58d66"}, "person-santa": {"pose": "santa", "shirt": "#477ca7", "skin": "#e2af86"}, "person-angel": {"pose": "angel", "shirt": "#397b60", "skin": "#b97852"}};
const peopleWords={person:'osoba postava člověk',child:'dítě školák',adult:'dospělý dospělá', 'older-person':'senior seniorka starší člověk', 'wheelchair-user':'vozík vozíčkář',friends:'přátelé kamarádi',family:'rodina rodiče děti',traveller:'cestovatel chůze', 'person-waving':'mávání zdraví', 'person-running':'běh běžec běží', 'person-sitting':'sedí sezení', 'person-reading':'čte čtenář kniha', 'person-writing':'píše psaní', 'person-dancing':'tančí tanec oslava Silvestr', 'person-jumping':'skáče skákání', 'person-cycling':'cyklista kolo', 'person-skiing':'lyžař lyžuje lyže zima winter', 'person-skating':'bruslař bruslí zima winter', 'person-snowboarding':'snowboardista zima winter', 'person-gardening':'zahradník zahrada garden spring summer', 'person-umbrella':'deštník déšť rain autumn', 'person-backpack':'batoh student škola', 'person-cooking':'vaří kuchař kuchyně', 'person-playing':'hráč míč sport', 'person-musician':'hudebník kytara hraje', 'person-teacher':'učitel učitelka výuka', 'person-doctor':'lékař lékařka doktor doktorka', 'person-carrying':'nese krabice', 'person-cane':'bílá hůl nevidomý', 'person-winter':'zimní oblečení zima winter', 'person-santa':'Christmas Vánoce Santa', 'person-angel':'Christmas Vánoce anděl'};
for(const person of people)person[3]+=' '+(peopleWords[person[0]]||'');
function helpers(c){
 return {
  line:(pts,color='#253c42',width=4)=>{c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(...pts[0]);pts.slice(1).forEach(p=>c.lineTo(...p));c.stroke()},
  oval:(x,y,rx,ry,color)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill()},
  rect:(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)},
  poly:(pts,color)=>{c.fillStyle=color;c.beginPath();c.moveTo(...pts[0]);pts.slice(1).forEach(p=>c.lineTo(...p));c.closePath();c.fill()}
 };
}
function drawPerson(c,spec,x,y,scale=1){
 c.save();c.translate(x,y);const factor=scale*(spec.scale||1);c.scale(factor,factor);
 const p=spec.pose,{line,oval,rect,poly}=helpers(c),skin=spec.skin||'#e2af86',shirt=p==='santa'?'#b52b48':p==='doctor'?'#e4edf1':spec.shirt||'#477ca7',trousers='#263e57';
 if(p==='pair'||p==='family'){
  const count=p==='pair'?2:3;for(let i=0;i<count;i++)drawPerson(c,{pose:i===2?'waving':'standing',shirt:['#397b60','#a78abf','#e8b34e'][i],skin:['#b97852','#e2af86','#c58d66'][i]},(i===2?0:i===0?-27:27),i===2?26:0,i===2?.48:.67);c.restore();return;
 }
 if(p==='angel'){oval(-28,-10,17,34,'#dcebf7');oval(28,-10,17,34,'#dcebf7');line([[-32,15],[-25,-22]],'#aebdca',2);line([[32,15],[25,-22]],'#aebdca',2);c.strokeStyle='#e8b34e';c.lineWidth=3;c.beginPath();c.ellipse(0,-68,18,4,0,0,Math.PI*2);c.stroke()}
 if(['sitting','reading','writing'].includes(p)){line([[-21,-24],[-21,22],[22,22]],'#805e45',5);line([[-20,22],[-20,58]],'#805e45',4);line([[20,22],[20,58]],'#805e45',4)}
 if(p==='wheelchair'){c.strokeStyle='#477ca7';c.lineWidth=5;c.beginPath();c.arc(-6,35,25,0,Math.PI*2);c.stroke();line([[-6,35],[-6,11]],'#a7afbb',3);line([[-27,-26],[-27,17],[16,17],[29,49]],'#253c42',5);oval(30,53,7,7,'#253c42')}
 if(p==='cycling'){for(const cx of [-33,33]){c.strokeStyle='#253c42';c.lineWidth=3;c.beginPath();c.arc(cx,40,20,0,Math.PI*2);c.stroke()}line([[-33,40],[-11,14],[7,40],[-33,40],[29,10],[33,40],[7,40]],'#b65e44',3);line([[27,10],[24,-9],[34,-9]],'#253c42',3)}
 if(p==='umbrella'){poly([[-52,-54],[-34,-74],[-10,-80],[14,-74],[32,-54]],'#a78abf');line([[-10,-79],[-10,9],[-6,14],[0,9]],'#253c42',3)}
 if(p==='backpack'||p==='walking'){rect(-24,-29,18,40,'#8a6546');line([[-19,-29],[-13,-34]],'#253c42',3)}
 // Full body, with joints and feet in every pose.
 let leftLeg=[[-8,10],[-10,51]],rightLeg=[[8,10],[11,51]];
 if(['walking','running','skating','skiing','snowboarding','dancing','jumping'].includes(p)){leftLeg=[[-8,10],[-20,30],[-31,p==='jumping'?40:53]];rightLeg=[[8,10],[22,29],[34,p==='jumping'?43:53]]}
 if(['sitting','reading','writing','wheelchair'].includes(p)){leftLeg=[[-8,10],[20,23],[21,51]];rightLeg=[[8,10],[30,21],[31,51]]}
 if(p==='cycling'){leftLeg=[[-8,10],[12,21],[3,40]];rightLeg=[[8,10],[-14,30],[2,34]]}
 line(leftLeg,trousers,10);line(rightLeg,trousers,10);const lf=leftLeg.at(-1),rf=rightLeg.at(-1);line([[lf[0]-2,lf[1]+3],[lf[0]+8,lf[1]+3]],'#253c42',7);line([[rf[0]-2,rf[1]+3],[rf[0]+8,rf[1]+3]],'#253c42',7);
 rect(-15,-29,30,p==='winter'||p==='santa'?46:41,shirt);oval(0,-27,15,7,shirt);
 let la=[[-14,-24],[-24,-4],[-23,13]],ra=[[14,-24],[25,-5],[24,13]];
 if(p==='waving'){ra=[[14,-24],[29,-44],[29,-63]]}
 if(['running','dancing','jumping','skating'].includes(p)){la=[[-14,-24],[-31,-36],[-41,-51]];ra=[[14,-24],[31,-36],[41,-51]]}
 if(['reading','writing','cooking','carrying','musician','cycling'].includes(p)){la=[[-14,-24],[-24,-6],[-8,-1]];ra=[[14,-24],[25,-7],[12,-1]]}
 if(p==='gardening'){ra=[[14,-24],[29,-2],[32,19]]}
 if(p==='teacher'){ra=[[14,-24],[30,-34],[44,-34]]}
 if(p==='ball'){ra=[[14,-24],[30,-8],[40,-8]]}
 if(['cane','whitecane'].includes(p)){la=[[-14,-24],[-27,-4],[-27,12]];line([[-27,10],[-34,57]],p==='whitecane'?'#dce3eb':'#805e45',4);if(p==='whitecane')line([[-33,48],[-34,57]],'#b52b48',4)}
 for(const a of [la,ra]){line(a,shirt,9);oval(...a.at(-1),4.5,4.5,skin)}
 rect(-5,-38,10,13,skin);oval(0,-47,12,14,skin);oval(0,-56,12,6,spec.hair||'#51433b');
 if(p==='winter'||p==='skiing'||p==='skating'||p==='snowboarding'){rect(-13,-60,26,10,shirt);oval(0,-64,12,6,shirt);oval(0,-72,5,5,'#fff8e4');rect(-14,-32,28,6,'#e8b34e');rect(4,-27,7,20,'#e8b34e')}
 if(p==='santa'){poly([[-14,-57],[9,-79],[16,-56]],'#b52b48');line([[-13,-56],[14,-56]],'#fff8e4',5);oval(10,-79,4,4,'#fff8e4');oval(0,-38,10,9,'#fff8e4');rect(-15,1,30,6,'#253c42');rect(-3,0,6,8,'#e8b34e')}
 if(p==='doctor'){line([[0,-28],[0,10]],'#b9c9d4',2);line([[-7,-23],[-7,-10],[5,-10],[5,-21]],'#253c42',2);oval(5,-9,3,3,'#253c42')}
 if(p==='reading'||p==='writing'){poly([[-19,-10],[0,-6],[19,-10],[19,10],[0,14],[-19,10]],'#fff8e4');line([[0,-6],[0,14]],'#805e45',2);if(p==='writing')line([[10,-9],[18,-20]],'#b65e44',3)}
 if(p==='teacher'){line([[44,-34],[51,-61]],'#805e45',2);rect(-20,-8,15,20,'#fff8e4')}
 if(p==='gardening'){line([[32,4],[32,58]],'#805e45',3);poly([[25,46],[39,46],[36,61],[28,61]],'#81878b')}
 if(p==='cooking'){oval(0,-64,15,6,'#fff8e4');rect(-12,-63,24,8,'#fff8e4');poly([[-9,-23],[9,-23],[12,12],[-12,12]],'#fff8e4');line([[10,0],[24,-16]],'#805e45',3)}
 if(p==='carrying'){rect(-18,-8,36,26,'#d7bd99');line([[0,-8],[0,18]],'#9b754f',2)}
 if(p==='musician'){oval(-4,8,14,19,'#b65e44');oval(-3,-8,10,11,'#d7bd99');line([[0,-8],[24,-34]],'#805e45',6);oval(-3,0,4,5,'#253c42')}
 if(p==='ball'){oval(44,-8,12,12,'#e8b34e');line([[33,-8],[55,-8]],'#805e45',1.5)}
 if(p==='skiing'){line([[-45,61],[-5,61]],'#b52b48',5);line([[17,61],[54,61]],'#b52b48',5);line([[-23,9],[-42,56]],'#81878b',2);line([[24,11],[42,56]],'#81878b',2)}
 if(p==='skating'){line([[-36,61],[-18,61]],'#81878b',3);line([[29,61],[46,61]],'#81878b',3)}
 if(p==='snowboarding'){line([[-45,61],[49,61]],'#397b60',9)}
 c.restore();
}
function drawSeasonal(c,name,x,y,scale=1){
 c.save();c.translate(x,y);c.scale(scale,scale);const {line,oval,rect,poly}=helpers(c),green='#397b60',gold='#e8b34e',red='#b52b48',ink='#253c42';
 const egg=(x,y,s=1,color='#a78abf')=>{c.save();c.translate(x,y);c.scale(s,s);oval(0,0,24,34,color);line([[-20,-12],[-10,-5],[0,-12],[10,-5],[20,-12]],'#fff8e4',4);line([[-21,12],[21,12]],gold,5);for(let n=-12;n<=12;n+=12)oval(n,23,3,3,'#fff8e4');c.restore()};
 switch(name){
 case 'hat':poly([[-33,12],[-31,-15],[-19,-36],[15,-36],[29,-15],[32,12]],'#477ca7');rect(-34,10,68,16,'#4146a1');oval(0,-43,10,10,'#fff8e4');break;
 case 'igloo':oval(0,9,47,37,'#dcebf7');rect(-48,10,96,26,'#dcebf7');line([[-43,5],[42,5]],'#9bacbd',2);line([[-46,22],[44,22]],'#9bacbd',2);for(let i=-25;i<45;i+=25)line([[i,6],[i,21]],'#9bacbd',2);oval(18,23,17,24,'#477ca7');rect(1,23,34,13,'#477ca7');break;
 case 'icicles':rect(-46,-35,92,12,'#dcebf7');for(let i=0;i<5;i++)poly([[-43+i*18,-24],[-27+i*18,-24],[-35+i*18,16+(i%3)*16]],'#86c9ee');break;
 case 'daffodil':line([[0,48],[0,-16]],green,5);poly([[0,35],[-27,5],[-5,15]],green);for(let i=0;i<6;i++){c.save();c.translate(0,-22);c.rotate(i*Math.PI/3);oval(0,-17,9,20,gold);c.restore()}oval(0,-22,13,13,'#f18b39');break;
 case 'snowdrop':line([[0,48],[0,-22],[12,-35],[22,-23]],green,4);poly([[0,35],[-19,4],[-5,18]],green);for(const n of [-1,0,1])oval(22+n*7,-10,7,18,'#dcecf4');oval(22,-26,8,5,green);break;
 case 'watering':rect(-28,-14,48,44,green);poly([[18,-2],[45,-21],[51,-13],[21,19]],green);c.strokeStyle=green;c.lineWidth=7;c.beginPath();c.ellipse(-31,5,18,20,0,0,Math.PI*2);c.stroke();line([[-15,-14],[-15,-23],[6,-23],[6,-14]],ink,3);break;
 case 'boots':for(const x of [-27,13]){rect(x,-33,22,57,'#e8b34e');rect(x,16,34,18,'#e8b34e');rect(x,30,35,6,ink);rect(x,-33,22,6,'#b65e44')}break;
 case 'sandcastle':rect(-34,-8,68,47,'#d7bd99');for(const x of [-42,22]){rect(x,-30,20,69,'#d7bd99');poly([[x-5,-30],[x+10,-51],[x+25,-30]],'#b65e44')}rect(-10,13,20,26,'#805e45');line([[0,-8],[0,-41]],ink,3);poly([[0,-41],[25,-34],[0,-26]],red);break;
 case 'hammock':line([[-46,-34],[-46,47]],'#805e45',7);line([[46,-34],[46,47]],'#805e45',7);poly([[-44,-18],[-18,15],[19,15],[44,-18],[22,33],[-21,33]],'#477ca7');line([[-44,-18],[-19,25],[20,25],[44,-18]],'#4146a1',3);break;
 case 'pumpkin':oval(0,8,40,34,'#f18b39');for(const x of [-16,0,16]){c.strokeStyle='#b65e44';c.lineWidth=2;c.beginPath();c.ellipse(x,8,11,32,0,-1.2,1.2);c.stroke()}line([[0,-23],[4,-41],[14,-43]],green,6);break;
 case 'acorn':oval(0,10,25,35,'#b65e44');oval(0,-11,31,16,'#805e45');line([[0,-24],[5,-39]],'#805e45',5);break;
 case 'ornament':oval(0,12,34,34,red);rect(-8,-27,16,9,gold);c.strokeStyle=gold;c.lineWidth=3;c.beginPath();c.arc(0,-33,8,Math.PI,0);c.stroke();line([[-28,-1],[28,-1]],'#fff8e4',5);for(const x of [-17,0,17])oval(x,20,4,4,gold);break;
 case 'wreath':oval(0,22,47,24,green);oval(0,22,26,11,'#fff8e4');for(const x of [-30,-10,10,30]){rect(x-5,-19,10,40,'#a78abf');oval(x,-25,4,8,gold)}for(const x of [-30,0,30])oval(x,33,5,5,red);break;
 case 'gingerbread':oval(0,-31,17,17,'#b65e44');line([[-29,-8],[0,3],[29,-8]],'#b65e44',16);line([[0,-15],[0,22]],'#b65e44',25);line([[0,18],[-20,45]],'#b65e44',16);line([[0,18],[20,45]],'#b65e44',16);for(const x of [-6,6])oval(x,-33,2,2,'#fff8e4');for(const y of [0,12])oval(0,y,3,3,'#fff8e4');line([[-7,-25],[0,-22],[7,-25]],'#fff8e4',2);break;
 case 'stocking':poly([[-15,-35],[21,-35],[21,21],[7,42],[-24,47],[-40,35],[-31,18],[-15,18]],red);rect(-19,-38,44,14,'#fff8e4');break;
 case 'candycane':line([[-16,44],[-16,-25],[-8,-38],[9,-38],[18,-27],[18,-12]],'#fff8e4',15);for(const y of [-20,0,20,40])line([[-21,y-4],[-12,y+4]],red,5);line([[0,-42],[8,-35]],red,5);line([[13,-31],[21,-25]],red,5);break;
 case 'egg':egg(0,0,1.2);break;
 case 'eggs':egg(-23,9,.85,'#477ca7');egg(23,9,.85,red);egg(0,-13,.8,'#397b60');break;
 case 'easterbasket':c.strokeStyle='#805e45';c.lineWidth=5;c.beginPath();c.ellipse(0,-8,36,33,0,Math.PI,0);c.stroke();egg(-18,-5,.65,'#477ca7');egg(17,-4,.65,red);poly([[-43,0],[43,0],[31,44],[-31,44]],'#d7bd99');for(const y of [10,23,36])line([[-35,y],[35,y]],'#9b754f',2);break;
 case 'willow':for(const x of [-20,0,20]){line([[x/2,50],[x,-50]],'#805e45',3);for(let j=0;j<5;j++)oval(x+(j%2?7:-7),-37+j*18,7,10,'#c8cad8')}break;
 case 'braid':for(let i=0;i<3;i++)line([[-9+i*9,45],[8-i*8,-37]],'#b2965d',5);for(const [x,color]of [[-20,red],[0,'#477ca7'],[20,gold]])line([[0,-35],[x,-20],[x+5,5]],color,6);break;
 case 'bread':oval(0,13,43,30,'#b65e44');oval(0,6,38,25,'#d7bd99');line([[-13,-3],[13,16]],'#fff8e4',4);line([[-13,16],[13,-3]],'#fff8e4',4);break;
 case 'horseshoe':c.strokeStyle='#81878b';c.lineWidth=15;c.beginPath();c.moveTo(-26,-35);c.lineTo(-29,13);c.bezierCurveTo(-30,48,30,48,29,13);c.lineTo(26,-35);c.stroke();for(const x of [-26,26])for(const y of [-20,0,19])oval(x,y,2,2,ink);break;
 case 'partyhat':poly([[-36,40],[0,-47],[36,40]],'#a78abf');for(const [x,y]of [[0,-22],[-11,4],[12,16],[-16,27]])oval(x,y,5,5,gold);line([[-36,40],[36,40]],'#477ca7',7);oval(0,-48,7,7,gold);break;
 }
 c.restore();
}
window.ThinkFreelySeasonal=Object.freeze({groups,people,figures,drawPerson,drawSeasonal});
})();
