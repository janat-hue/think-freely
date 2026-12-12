/* A single optional control for the selected gallery object. English is the first audio collection. */
(()=>{
'use strict';
const en={
 'photo-food-whole-carrot':'carrot',carrot:'carrot','photo-produce-potato':'potato',
 'photo-produce-onion':'yellow-onion','photo-produce-garlic':'garlic-bulb','photo-produce-chives':'chives',
 'photo-food-table-salt':'table-salt','photo-food-black-pepper':'black-pepper','photo-food-soup-noodles':'soup-noodles',
 'photo-food-stock-cube':'stock-cube','photo-food-liver-dumplings':'liver-dumplings',
 'photo-desk':'school-desk','photo-notebook':'open-notebook',
 'photo-bus':'city-bus','photo-bike':'city-bicycle','photo-music-guitar':'classical-guitar',
 'photo-music-piano':'upright-piano','photo-bio-bumblebee':'bumblebee',
 "photo-music-ukulele":"ukulele","photo-music-violin":"violin","photo-music-cello":"cello",
 "photo-music-harp":"concert-harp","photo-music-flute":"concert-flute","photo-music-recorder":"recorder",
 "photo-music-clarinet":"clarinet","photo-music-saxophone":"alto-saxophone","photo-music-bassoon":"bassoon",
 "photo-music-trumpet":"trumpet","photo-music-trombone":"trombone","photo-music-french-horn":"french-horn",
 "photo-music-accordion":"accordion","photo-music-drum-kit":"drum-kit","photo-music-xylophone":"xylophone",
 "photo-music-tambourine":"tambourine","photo-music-triangle":"triangle","photo-music-maracas":"maracas",
 "photo-produce-celeriac":"celeriac","photo-produce-parsley":"parsley-leaves","photo-produce-celery":"celery-stalks",
 "photo-produce-mango":"mango","photo-produce-pineapple":"pineapple","photo-produce-papaya":"papaya",
 "photo-produce-pitahaya":"dragon-fruit","photo-produce-lychee":"lychee","photo-produce-aubergine":"aubergine",
 "photo-produce-bok-choy":"bok-choy","photo-produce-cassava":"cassava-root","photo-produce-okra":"okra",
 "photo-produce-chayote":"chayote","photo-produce-mangosteen":"mangosteen","photo-produce-passion-fruit":"passion-fruit",
 "photo-produce-kumquat":"kumquat","photo-produce-guava":"guava","photo-produce-starfruit":"starfruit",
 "photo-space-sun":"sun","photo-space-mercury":"mercury","photo-space-venus":"venus",
 "photo-space-earth":"earth","photo-space-mars":"mars","photo-space-jupiter":"jupiter",
 "photo-space-saturn":"saturn","photo-space-uranus":"uranus","photo-space-neptune":"neptune",
 "photo-space-moon":"moon","photo-space-astronaut":"astronaut","photo-space-space-rocket":"space-rocket",
 "photo-space-satellite":"satellite","photo-space-rover":"mars-rover","photo-space-telescope":"telescope-on-a-tripod",
 "photo-space-asteroid":"asteroid","photo-space-comet":"comet","photo-space-lander":"lunar-lander",
 "photo-space-station":"space-station","photo-space-capsule":"space-capsule",
 "photo-board":"freestanding-chalkboard","photo-backpack":"school-backpack","photo-school-chair":"school-chair",
 "photo-pencil-case":"pencil-case","photo-pencil":"pencil","photo-ruler":"ruler",
 "photo-eraser":"eraser","photo-scissors":"school-scissors","photo-glue-stick":"glue-stick",
 "photo-textbooks":"stack-of-textbooks","photo-ring-binder":"ring-binder","photo-calculator":"calculator",
 "photo-globe":"globe","photo-school-clock":"classroom-wall-clock","photo-paintbrush":"paintbrush",
 "photo-paint-palette":"paint-palette","photo-felt-tip-pen":"felt-tip-pen","photo-water-bottle":"water-bottle",
 "pencil":"pencil","pen-object":"pen","ruler":"ruler",
 "scissors":"scissors","notebook-object":"notebook","paintbrush":"paintbrush",
 "palette-object":"paint-palette","computer":"computer","paperclip":"paper-clip",
 "magnifier":"magnifying-glass",
 "photo-bench":"town-bench","photo-crossing":"pedestrian-crossing-sign","photo-compact-car":"compact-car",
 "photo-delivery-van":"delivery-van","photo-lorry":"lorry","photo-tram":"tram",
 "photo-kick-scooter":"kick-scooter","photo-street-bin":"street-bin","photo-bus-shelter":"bus-shelter",
 "photo-streetlamp":"streetlamp","photo-traffic-light":"traffic-light","photo-street-clock":"street-clock",
 "photo-post-box":"post-box","photo-bike-rack":"bicycle-rack","photo-flower-planter":"flower-planter",
 "photo-road-cone":"traffic-cone","photo-news-kiosk":"news-kiosk","photo-zebra-crossing":"zebra-crossing",
 "door":"door","boat":"boat","house":"house",
 "school":"school","castle":"castle","bridge":"bridge",
 "tent":"tent","car":"car","bicycle":"bicycle",
 "train":"train","plane":"aeroplane","rocket":"rocket",
 "photo-food-czech-roll":"czech-bread-roll","photo-food-vegetable-soup":"vegetable-soup","photo-food-breakfast-plate":"breakfast",
 "photo-food-lunch-plate":"lunch","photo-food-dinner-plate":"dinner","photo-food-snack-plate":"snack",
 "photo-food-bread-slice":"slice-of-bread","photo-food-butter-dish":"butter","photo-food-cheese-wedge":"cheese",
 "photo-food-bowl-yogurt":"plain-yoghurt","photo-food-red-apple":"apple","photo-food-yellow-banana":"banana",
 "photo-food-whole-orange":"orange","photo-food-green-pear":"pear","photo-food-strawberries":"strawberries",
 "photo-food-whole-cucumber":"cucumber","photo-food-red-tomato":"tomato","photo-food-green-salad":"green-salad",
 "photo-food-bowl-rice":"rice","photo-food-spaghetti-plate":"spaghetti","photo-food-fish-fillet":"fish-fillet",
 "photo-food-chicken-drumsticks":"chicken-drumsticks","photo-food-chicken-breast":"chicken-breast","photo-food-beef-steak":"beef-steak",
 "photo-food-sliced-ham":"sliced-ham","photo-food-grilled-sausage":"grilled-sausage","photo-food-rabbit-leg":"rabbit-leg",
 "photo-food-turkey-breast":"turkey-breast","photo-food-venison-steak":"venison-steak","photo-food-fish-fingers":"fish-fingers",
 "photo-food-grilled-salmon":"grilled-salmon","photo-food-pork-cutlets":"pork-cutlets-for-schnitzel","photo-food-pork-schnitzel":"breaded-pork-schnitzel",
 "photo-food-pork-chop":"pork-chop","photo-food-glass-water":"glass-of-water","apple":"apple",
 "banana":"banana","bread":"bread","cheese":"cheese",
 "tomato":"tomato","sandwich":"sandwich","water":"glass",
 "teapot":"teapot","bowl":"bowl",
 "cast-yellow-sponge":"yellow-spongy","cast-grumpy-cuttlefish":"grumpy-cuttlefish","cast-pink-starfish":"pink-star-gazer",
 "cast-sax-girl":"saxophone-player","cast-sax-girl-yellow-hair":"yellow-haired-saxophone-player","cast-star-baby":"baby-with-a-pacifier-and-yellow-star-hair",
 "cast-greedy-egg":"greedy-egg","cast-skate-boy":"skateboard-prankster","cast-umbrella-detective":"umbrella-detective",
 "cast-honey-cub":"honey-bear-cub","cast-rescue-pup":"rescue-pup","cast-sprout-robot":"sprout-robot",
 "cast-rocket-alien":"rocket-alien","cast-mouse-baker":"mouse-baker","cast-map-explorer":"map-explorer",
 "cast-apprentice-wizard":"apprentice-wizard","cast-ice-skater":"ice-magician","cast-trail-dragon":"hiking-dragon",
 "cast-fox-cartographer":"mapmaking-fox","cast-scooter-inventor":"scooter-inventor","cast-plumber":"plumber-with-a-wrench",
 "cast-mail-rabbit":"mail-rabbit","cast-dog-detective":"dog-detective","cast-shield-turtle":"turtle-with-a-shield",
 "cast-library-ghost":"library-ghost","cast-lantern-bat":"lantern-bat","cast-magic-cat":"cat-magician",
 "cast-pirate-girl":"pirate-with-a-treasure-map","cast-smiling-snowman":"smiling-snowman",
 "photo-fox":"whole-fox","photo-dog":"whole-dog","photo-rabbit":"whole-rabbit",
 "photo-duck":"mallard-duck","photo-domestic-cat":"cat","photo-white-horse":"horse",
 "photo-brown-cow":"cow","photo-white-sheep":"sheep","photo-goat":"goat",
 "photo-pig":"pig","photo-hen":"hen","photo-goose":"goose",
 "photo-red-squirrel":"squirrel","photo-hedgehog":"hedgehog","photo-roe-deer":"roe-deer",
 "photo-badger":"badger","photo-blackbird":"blackbird","photo-barn-owl":"barn-owl",
 "photo-otter":"otter","photo-wild-boar":"wild-boar","bird":"bird",
 "dog":"dog","cat":"cat","fox":"fox",
 "duck":"duck","owl":"owl","horse":"horse",
 "rabbit":"rabbit","butterfly":"butterfly","fish":"fish",
 "whale":"whale","turtle":"turtle",
 "photo-kitchen-fridge":"refrigerator","photo-kitchen-dishwasher":"dishwasher","photo-kitchen-oven":"oven",
 "photo-kitchen-microwave":"microwave","photo-kitchen-sink":"kitchen-sink","photo-kitchen-kettle":"electric-kettle",
 "photo-kitchen-frying-pan":"frying-pan","photo-kitchen-saucepan":"saucepan","photo-kitchen-cooking-pot":"cooking-pot",
 "photo-kitchen-wooden-spoon":"wooden-spoon","photo-kitchen-rolling-pin":"rolling-pin","photo-kitchen-chopping-board":"chopping-board",
 "photo-kitchen-grater":"grater","photo-kitchen-colander":"colander","photo-kitchen-whisk":"whisk",
 "photo-kitchen-spatula":"spatula","photo-kitchen-ladle":"ladle","photo-kitchen-measuring-jug":"measuring-jug",
 "photo-kitchen-red-mug":"red-mug","photo-kitchen-plate":"dinner-plate","photo-kitchen-bowl":"bowl",
 "photo-kitchen-fork":"fork","photo-kitchen-table-knife":"table-knife","photo-kitchen-teaspoon":"teaspoon",
 "photo-produce-open-pot":"open-cooking-pot",
 "photo-bedroom-bed":"single-bed","photo-bedroom-pillow":"pillow","photo-bedroom-duvet":"folded-duvet",
 "photo-bedroom-nightstand":"bedside-table","photo-bedroom-lamp":"desk-lamp","photo-bedroom-desk":"study-desk",
 "photo-bedroom-desk-chair":"desk-chair","photo-bedroom-wardrobe":"wardrobe","photo-bedroom-drawers":"chest-of-drawers",
 "photo-bedroom-bookcase":"bookcase","photo-bedroom-alarm":"alarm-clock","photo-bedroom-slippers":"pair-of-slippers",
 "photo-bedroom-backpack":"backpack","photo-bedroom-book":"hardcover-book","photo-bedroom-notebook":"open-notebook",
 "photo-bedroom-pencil-case":"pencil-case","photo-bedroom-teddy":"teddy-bear","photo-bedroom-plant":"potted-plant",
 "photo-bedroom-basket":"laundry-basket","photo-bedroom-headphones":"headphones","photo-bedroom-guitar":"acoustic-guitar",
 "photo-bedroom-ball":"football","photo-bedroom-poster":"mountain-poster","photo-bedroom-mirror":"full-length-mirror",
 "photo-child-girl-walking":"girl-walking","photo-child-boy-walking":"boy-walking","photo-child-girl-book":"girl-with-a-book",
 "photo-child-boy-backpack":"boy-with-a-backpack","photo-child-seated-reading":"child-sitting-and-reading","photo-child-waving":"child-waving",
 "photo-child-running":"child-running","photo-child-wheelchair":"child-in-a-wheelchair","photo-child-crouching":"child-crouching",
 "photo-child-girl-glasses":"girl-with-glasses","photo-child-boy-ball":"boy-with-a-ball","photo-child-seated-floor":"child-sitting-on-the-floor",
 "photo-teen-girl-standing":"teenage-girl","photo-teen-boy-glasses":"teenage-boy-with-glasses","photo-teen-girl-reading":"teenage-girl-reading",
 "photo-teen-boy-backpack":"teenage-boy-with-a-backpack","photo-teacher-woman":"woman-teacher","photo-teacher-man":"man-teacher",
 "photo-older-woman-bag":"older-woman-with-a-bag","photo-older-man-cane":"older-man-with-a-walking-stick","person":"person",
 "child":"child","adult":"adult","older-person":"older-person",
 "wheelchair-user":"wheelchair-user","friends":"friends","family":"family",
 "traveller":"traveller","person-waving":"waving-person","person-running":"running-person",
 "person-sitting":"sitting-person","person-reading":"reading-person","person-writing":"writing-person",
 "person-dancing":"dancing-person","person-jumping":"jumping-person","person-cycling":"cyclist",
 "person-skiing":"skier","person-skating":"ice-skater","person-snowboarding":"snowboarder",
 "person-gardening":"gardener","person-umbrella":"person-with-umbrella","person-backpack":"person-with-backpack",
 "person-cooking":"cooking-person","person-playing":"ball-player","person-musician":"guitar-player",
 "person-teacher":"teacher","person-doctor":"doctor","person-carrying":"person-carrying-a-box",
 "person-cane":"person-with-a-white-cane","person-winter":"person-in-winter-clothes","person-santa":"santa-claus",
 "person-angel":"angel","dress-boy":"boy","dress-girl":"girl",
 "dress-adult":"adult","dress-wheelchair":"person-using-a-wheelchair","dress-bald":"person-without-hair",
 "dress-tired":"tired-person","dress-stripe-shirt":"striped-t-shirt","dress-flower-shirt":"floral-t-shirt",
 "dress-tshirt":"yellow-t-shirt","dress-sweater":"knitted-jumper","dress-hoodie":"hoodie",
 "dress-denim":"denim-jacket","dress-raincoat":"raincoat","dress-winter-coat":"winter-coat",
 "dress-vest":"vest","dress-beanie":"woolly-hat","dress-cap":"baseball-cap",
 "dress-scarf":"scarf","dress-glasses":"glasses","dress-headphones":"ear-defenders",
 "dress-headband":"headband","dress-bag":"shoulder-bag","dress-jeans":"jeans-standing-pose",
 "dress-jeans-seated":"jeans-seated-pose","dress-shorts":"shorts","dress-skirt":"skirt",
 "dress-trainers":"trainers","dress-cane":"walking-cane","dress-walker":"walking-frame",
 "dress-blanket":"soft-blanket","photo-sport-football":"football","photo-sport-basketball":"basketball",
 "photo-sport-volleyball":"volleyball","photo-sport-handball":"handball","photo-sport-tennis-ball":"tennis-ball",
 "photo-sport-goal":"football-goal","photo-sport-hoop":"basketball-hoop","photo-sport-net":"volleyball-net",
 "photo-sport-cones":"training-cones","photo-sport-relay":"relay-batons","photo-sport-tennis-racket":"tennis-racket",
 "photo-sport-badminton-racket":"badminton-racket","photo-sport-shuttlecock":"shuttlecock","photo-sport-table-tennis":"table-tennis-paddle",
 "photo-sport-floorball":"floorball-stick-and-ball","photo-sport-mat":"gym-mat","photo-sport-hula-hoops":"hula-hoops",
 "photo-sport-hurdle":"training-hurdle","photo-sport-helmet":"cycling-helmet","photo-sport-skate":"ice-skate",
 "photo-job-firefighter":"firefighter","photo-job-nurse":"nurse","photo-job-doctor":"doctor",
 "photo-job-teacher":"primary-school-teacher","photo-job-railway-dispatcher":"railway-dispatcher","photo-job-baker":"baker",
 "photo-job-chef":"cook","photo-job-postal-worker":"postal-worker","photo-job-plumber":"plumber",
 "photo-job-librarian":"librarian","photo-job-photographer":"photographer","photo-job-gardener":"gardener",
 "photo-job-cycle-mechanic":"bicycle-mechanic","photo-job-hairdresser":"hairdresser","photo-job-electrician":"electrician",
 "photo-job-bus-driver":"bus-driver","photo-job-shop-assistant":"shop-assistant","photo-job-vet":"vet",
 "photo-job-builder":"construction-worker","photo-job-musician":"musician","photo-job-auto-mechanic":"auto-mechanic",
 "photo-job-scientist":"scientist","photo-job-hospital-nurse":"hospital-nurse","photo-bath-bathtub":"bathtub",
 "photo-bath-shower":"shower-enclosure","photo-bath-toilet":"toilet","photo-bath-sink":"bathroom-sink",
 "photo-bath-tap":"tap","photo-bath-mirror":"bathroom-mirror","photo-bath-towel":"bath-towel",
 "photo-bath-bathrobe":"bathrobe","photo-bath-laundry-hamper":"laundry-hamper","photo-bath-washing-machine":"washing-machine",
 "photo-bath-scale":"bathroom-scale","photo-bath-bathmat":"bath-mat","photo-bath-toothbrush":"toothbrush",
 "photo-bath-toothpaste":"toothpaste","photo-bath-bar-soap":"bar-of-soap","photo-bath-liquid-soap":"liquid-soap",
 "photo-bath-shampoo":"shampoo","photo-bath-hairdryer":"hair-dryer","photo-bath-comb":"comb",
 "photo-bath-toilet-paper":"toilet-paper","photo-bath-tissues":"box-of-tissues","photo-bath-sponge":"bath-sponge",
 "photo-bath-bucket":"bucket","photo-bath-showerhead":"hand-held-shower-head","photo-lab-beaker":"beaker",
 "photo-lab-flask":"conical-flask","photo-lab-cylinder":"graduated-cylinder","photo-lab-rack":"test-tube-rack",
 "photo-lab-test-tube":"test-tube","photo-lab-pipette":"dropper-pipette","photo-lab-funnel":"funnel",
 "photo-lab-stirring-rod":"glass-stirring-rod","photo-lab-petri-dish":"petri-dish","photo-lab-wash-bottle":"wash-bottle",
 "photo-lab-balance":"lab-balance","photo-lab-goggles":"safety-goggles","photo-lab-gloves":"protective-gloves",
 "photo-lab-coat":"lab-coat","photo-lab-clamp":"test-tube-holder","photo-lab-stand":"lab-stand",
 "photo-lab-mortar":"mortar-and-pestle","photo-lab-evaporating-dish":"evaporating-dish","photo-lab-tripod":"laboratory-tripod",
 "photo-lab-spatula":"lab-spatula","photo-geo-point":"point","photo-geo-segment":"line-segment",
 "photo-geo-ray":"ray","photo-geo-line":"line","photo-geo-parallel":"parallel-lines",
 "photo-geo-perpendicular":"perpendicular-lines","photo-geo-acute":"acute-angle","photo-geo-right":"right-angle",
 "photo-geo-obtuse":"obtuse-angle","photo-geo-straight":"straight-angle","photo-geo-square":"square",
 "photo-geo-rectangle":"rectangle","photo-geo-equilateral":"equilateral-triangle","photo-geo-isosceles":"isosceles-triangle",
 "photo-geo-right-triangle":"right-triangle","photo-geo-parallelogram":"parallelogram","photo-geo-trapezoid":"trapezoid",
 "photo-geo-hexagon":"regular-hexagon","photo-geo-circle":"circle-with-centre","photo-geo-symmetry":"axis-of-symmetry",
 "photo-geo-half-disk":"one-half-of-a-circle","photo-geo-quarter-disk":"one-quarter-of-a-circle","photo-geo-fraction-strip":"fraction-strip-divided-into-fourths",
 "photo-geo-number-line":"number-line","photo-physics-bar-magnet":"bar-magnet","photo-physics-spring":"coil-spring",
 "photo-physics-force-meter":"force-meter","photo-physics-wooden-block":"wooden-block","photo-physics-pulley":"pulley",
 "photo-physics-glass-prism":"glass-prism","photo-physics-mirror":"flat-mirror","photo-physics-flashlight":"flashlight",
 "photo-physics-small-bulb":"small-light-bulb","photo-physics-battery":"battery","photo-physics-test-lead":"test-lead-with-clips",
 "photo-physics-switch":"electrical-switch","photo-physics-lens":"magnifying-glass","photo-physics-ball":"rubber-ball",
 "photo-physics-hooked-mass":"hooked-mass","photo-physics-ramp":"inclined-plane","photo-physics-cart":"dynamics-cart",
 "photo-physics-tuning-fork":"tuning-fork","photo-physics-stopwatch":"stopwatch","photo-physics-ruler":"ruler",
 "photo-history-person-market-seller":"market-seller-c-1450","photo-history-person-potter":"potter-c-1450","photo-history-person-market-girl":"girl-at-the-market-c-1450",
 "photo-history-person-market-baker":"baker-c-1450","photo-history-person-market-seamstress":"seamstress-c-1450","photo-history-person-market-apprentice":"apprentice-c-1450",
 "photo-history-person-market-musician":"lute-player-c-1450","photo-history-person-street-woman":"woman-with-a-basket-c-1900","photo-history-person-newspaper-seller":"newspaper-seller-c-1900",
 "photo-history-person-street-sweeper":"street-sweeper-c-1900","photo-history-person-street-conductor":"tram-conductor-c-1900","photo-history-person-street-porter":"luggage-porter-c-1900",
 "photo-history-person-street-photographer":"photographer-c-1900","photo-history-person-street-shopkeeper":"shopkeeper-with-a-parcel-c-1900","photo-history-person-classroom-teacher":"schoolteacher-c-1925",
 "photo-history-person-classroom-girl":"pupil-with-a-satchel-c-1925","photo-history-person-classroom-boy":"pupil-with-a-slate-c-1925","photo-history-person-classroom-teacher-man":"teacher-with-a-notebook-c-1925",
 "photo-history-person-classroom-caretaker":"school-caretaker-c-1925","photo-history-person-classroom-girl-reading":"schoolgirl-reading-c-1925","photo-history-person-classroom-boy-books":"schoolboy-with-books-c-1925",
 "photo-history-bucket":"wooden-bucket","photo-history-wicker-basket":"wicker-basket","photo-history-wagon-wheel":"wooden-wagon-wheel",
 "photo-history-jug":"earthenware-jug","photo-history-book":"book-with-clasps","photo-history-canvas":"folded-cloth",
 "photo-history-scale":"balance-scales","photo-history-grain-scoop":"wooden-scoop","photo-history-chest":"wooden-chest",
 "photo-history-bowl":"wooden-bowl","photo-history-cap":"flat-cap","photo-history-street-lantern":"old-street-lantern",
 "photo-history-pram":"old-pram","photo-history-suitcase":"leather-suitcase","photo-history-telephone":"antique-telephone",
 "photo-history-slate":"school-slate","photo-history-ink":"nib-pen-and-ink","photo-history-abacus":"school-abacus",
 "photo-history-desk":"old-school-desk-and-bench","photo-history-satchel":"leather-school-satchel","photo-bio-water-lily":"water-lily",
 "photo-bio-cattails":"cattails","photo-bio-duckweed":"duckweed","photo-bio-pond-snail":"pond-snail",
 "photo-bio-dragonfly":"dragonfly","photo-bio-tadpole":"tadpole","photo-bio-freshwater-fish":"freshwater-fish",
 "photo-bio-crayfish":"freshwater-crayfish","photo-bio-oak-leaf":"oak-leaf","photo-bio-acorn":"acorn",
 "photo-bio-pine-cone":"pine-cone","photo-bio-moss":"moss","photo-bio-fern":"fern-frond",
 "photo-bio-mushroom":"bolete-mushroom","photo-bio-earthworm":"earthworm","photo-bio-germinating-seed":"germinating-seed",
 "photo-bio-dandelion":"dandelion","photo-bio-ladybird":"ladybird","photo-bio-daisy":"daisy",
 "photo-cell-human":"human-cell-eukaryotic","photo-cell-plant":"plant-cell-eukaryotic","photo-cell-bacterium":"bacterial-cell-prokaryotic",
 "photo-cell-virus":"enveloped-virus-diagram","photo-cell-phage":"bacteriophage-virus-of-bacteria","photo-cell-dna":"dna-double-helix",
 "photo-cell-rna":"rna-single-stranded-example","photo-cell-nucleus":"cell-nucleus","photo-cell-mito":"mitochondrion",
 "photo-cell-chloro":"chloroplast","photo-cell-ribosome":"ribosome","photo-cell-membrane":"cell-membrane-detail",
 "photo-anatomy-body":"human-body-front-view","photo-anatomy-skeleton":"human-skeleton-diagram","photo-anatomy-skull":"human-skull-front-view",
 "photo-anatomy-heart":"heart","photo-anatomy-lungs":"lungs","photo-anatomy-brain":"brain",
 "photo-anatomy-stomach":"stomach","photo-anatomy-intestines":"intestines","photo-anatomy-liver":"liver",
 "photo-anatomy-kidneys":"kidneys","photo-anatomy-eye":"eye","photo-anatomy-ear":"outer-ear",
 "photo-anatomy-hand-bones":"hand-bones","photo-anatomy-spine":"spine","photo-anatomy-ribcage":"rib-cage",
 "photo-anatomy-pelvis":"pelvis","photo-anatomy-femur":"femur","photo-anatomy-tooth":"tooth",
 "photo-anatomy-tongue":"tongue","photo-anatomy-muscle":"skeletal-muscle-diagram","photo-fish-common-carp":"common-carp",
 "photo-fish-northern-pike":"northern-pike","photo-fish-wels-catfish":"wels-catfish","photo-fish-european-perch":"european-perch",
 "photo-fish-zander":"zander","photo-fish-tench":"tench","photo-fish-european-eel":"european-eel",
 "photo-fish-common-bream":"common-bream","photo-fish-common-roach":"common-roach","photo-fish-common-rudd":"common-rudd",
 "photo-fish-brown-trout":"brown-trout","photo-fish-rainbow-trout":"rainbow-trout","photo-fish-grayling":"european-grayling",
 "photo-fish-barbel":"common-barbel","photo-fish-chub":"european-chub","photo-fish-bullhead":"european-bullhead",
 "photo-fish-burbot":"burbot","photo-fish-crucian-carp":"crucian-carp","photo-fish-bitterling":"european-bitterling",
 "photo-fish-stickleback":"three-spined-stickleback","photo-sea-shark":"shark","photo-sea-ray":"stingray",
 "photo-sea-cod":"cod","photo-sea-clownfish":"clownfish","photo-sea-seahorse":"seahorse",
 "photo-sea-tuna":"tuna","photo-sea-blue-tang":"blue-tang","photo-sea-moray":"moray-eel",
 "photo-sea-mackerel":"mackerel","photo-sea-lionfish":"lionfish","photo-sea-dolphin":"dolphin",
 "photo-sea-humpback-whale":"humpback-whale","photo-sea-seal":"seal","photo-sea-turtle":"sea-turtle",
 "photo-sea-octopus":"octopus","photo-sea-squid":"squid","photo-sea-crab":"crab",
 "photo-sea-lobster":"lobster","photo-sea-jellyfish":"jellyfish","photo-sea-starfish":"sea-star",
 "photo-wellbeing-water-bottle":"water-bottle","photo-wellbeing-pillow":"pillow","photo-wellbeing-alarm-clock":"alarm-clock",
 "photo-wellbeing-blanket":"folded-blanket","photo-wellbeing-sleep-mask":"sleep-mask","photo-wellbeing-soap":"bar-of-soap",
 "photo-wellbeing-toothbrush-set":"toothbrush-and-toothpaste","photo-wellbeing-hand-towel":"hand-towel","photo-wellbeing-tissues":"box-of-tissues",
 "photo-wellbeing-liquid-soap":"liquid-soap-in-a-dispenser","photo-wellbeing-trainers":"running-shoes","photo-wellbeing-exercise-mat":"exercise-mat",
 "photo-wellbeing-jump-rope":"jump-rope","photo-wellbeing-american-football":"american-football","photo-wellbeing-helmet":"cycling-helmet",
 "photo-wellbeing-book":"open-book","photo-wellbeing-board-game":"board-game","photo-wellbeing-ear-defenders":"noise-reducing-earmuffs",
 "photo-wellbeing-phone":"smartphone","photo-wellbeing-wheelchair":"manual-wheelchair","photo-clinic-stethoscope":"stethoscope",
 "photo-clinic-thermometer":"digital-thermometer","photo-clinic-blood-pressure":"blood-pressure-monitor","photo-clinic-oximeter":"fingertip-pulse-oximeter",
 "photo-clinic-otoscope":"otoscope","photo-clinic-tongue-depressor":"tongue-depressor","photo-clinic-reflex-hammer":"reflex-hammer",
 "photo-clinic-tape":"measuring-tape","photo-clinic-scales":"medical-scale","photo-clinic-clipboard":"clipboard",
 "photo-clinic-mask":"face-mask","photo-clinic-gloves":"medical-gloves","photo-clinic-gauze":"gauze-bandage",
 "photo-clinic-plaster":"adhesive-bandage","photo-clinic-kit":"first-aid-kit","photo-clinic-sanitizer":"hand-sanitiser",
 "photo-clinic-person-doctor":"doctor","photo-clinic-person-nurse":"nurse","photo-clinic-person-child":"child-patient",
 "photo-clinic-person-parent":"accompanying-parent","photo-birds-sparrow":"sparrow","photo-birds-robin":"robin",
 "photo-birds-great-tit":"great-tit","photo-birds-blue-tit":"blue-tit","photo-birds-goldfinch":"goldfinch",
 "photo-birds-chaffinch":"chaffinch","photo-birds-magpie":"magpie","photo-birds-jay":"jay",
 "photo-birds-pigeon":"pigeon","photo-birds-woodpecker":"green-woodpecker","photo-birds-stork":"white-stork",
 "photo-birds-heron":"grey-heron","photo-birds-swan":"swan","photo-birds-gull":"gull",
 "photo-birds-kingfisher":"kingfisher","photo-birds-starling":"starling","photo-birds-swallow":"swallow",
 "photo-birds-swift":"swift","photo-birds-eagle":"eagle","photo-birds-eagle-owl":"eagle-owl",
 "photo-transit-hatchback":"car","photo-transit-taxi":"taxi","photo-transit-van":"delivery-van",
 "photo-transit-articulated-bus":"articulated-bus","photo-transit-school-bus":"school-bus","photo-transit-tram":"tram",
 "photo-transit-passenger-train":"passenger-train","photo-transit-steam-locomotive":"steam-locomotive","photo-transit-metro":"metro-train",
 "photo-transit-trolleybus":"trolleybus","photo-transit-motor-scooter":"motor-scooter","photo-transit-electric-scooter":"electric-scooter",
 "photo-transit-motorcycle":"motorcycle","photo-transit-mobility-scooter":"mobility-scooter","photo-transit-cargo-bike":"cargo-bike",
 "photo-transit-ambulance":"ambulance","photo-transit-fire-engine":"fire-engine","photo-transit-recycling-truck":"recycling-truck",
 "photo-transit-airplane":"passenger-plane","photo-transit-ferry":"ferry","photo-appliances-landline":"landline-phone",
 "photo-appliances-smartphone":"mobile-phone","photo-appliances-canister-vacuum":"vacuum-cleaner-with-hose","photo-appliances-robot-vacuum":"robot-vacuum",
 "photo-appliances-stick-vacuum":"cordless-vacuum","photo-appliances-dryer":"clothes-dryer","photo-appliances-iron":"iron",
 "photo-appliances-toaster":"toaster","photo-appliances-blender":"blender","photo-appliances-stand-mixer":"stand-mixer",
 "photo-appliances-coffee-machine":"coffee-machine","photo-appliances-air-fryer":"air-fryer","photo-appliances-rice-cooker":"rice-cooker",
 "photo-appliances-food-processor":"food-processor","photo-appliances-sandwich-press":"sandwich-press","photo-appliances-hairdryer":"hair-dryer",
 "photo-appliances-electric-toothbrush":"electric-toothbrush","photo-appliances-fan":"fan","photo-appliances-air-purifier":"air-purifier",
 "photo-appliances-tv":"television","photo-services-post-office":"post-office","photo-services-hospital":"hospital",
 "photo-services-pharmacy":"pharmacy","photo-services-library":"library","photo-services-fire-station":"fire-station",
 "photo-services-police-station":"police-station","photo-services-train-station":"train-station","photo-services-town-hall":"town-hall",
 "photo-services-bakery":"bakery","photo-services-grocery":"grocery-shop","photo-services-hardware-shop":"hardware-shop",
 "photo-services-bike-repair":"bike-repair-shop","photo-services-hairdresser":"hair-salon","photo-services-vet":"vet-clinic",
 "photo-services-dentist":"dentist-s-office","photo-services-cinema":"cinema","photo-services-pool":"swimming-pool",
 "photo-services-recycling":"recycling-point","photo-services-petrol-station":"petrol-station","photo-services-cafe":"caf",
 "photo-oak-tree":"oak-tree","photo-apple-tree":"apple-tree-with-apples","photo-birch-tree":"birch-tree",
 "photo-clipped-shrub":"clipped-shrub","photo-rose-bush":"rose-bush","photo-garden-pool":"garden-swimming-pool",
 "photo-garden-pond":"garden-pond","photo-garden-fountain":"garden-fountain","photo-garden-sunflowers":"sunflowers",
 "photo-lavender-clump":"clump-of-lavender","photo-tulip-clump":"clump-of-tulips","photo-daisy-clump":"clump-of-daisies",
 "photo-watering-can":"watering-can","photo-garden-trowel":"garden-trowel","photo-garden-wheelbarrow":"garden-wheelbarrow",
 "photo-raised-vegetable-bed":"raised-vegetable-bed","photo-glass-greenhouse":"glass-greenhouse","photo-wooden-tool-shed":"wooden-garden-shed",
 "photo-picket-fence":"short-picket-fence","photo-garden-birdhouse":"birdhouse-on-a-pole","photo-honeybee":"honeybee",
 "photo-garden-butterfly":"butterfly","photo-garden-snail":"snail","rose":"rose",
 "sunflower":"sunflower","cactus":"cactus","palm":"palm-tree",
 "seedling":"seedling","rock":"rock","shell":"shell",
 "bucket":"bucket","beach-umbrella":"beach-umbrella","kite":"kite",
 "photo-wooden-sled":"wooden-sledge","photo-downhill-skis":"downhill-skis-and-poles","photo-winter-boots":"winter-boots",
 "photo-snow-shovel":"snow-shovel","photo-snowman":"snowman","photo-ice-skates":"ice-skates",
 "photo-wool-hat":"woolly-hat","photo-knitted-mittens":"knitted-mittens","photo-winter2-ice-skates":"ice-skates",
 "photo-winter2-skis":"skis","photo-winter2-mittens":"blue-mittens","photo-winter2-boots":"winter-boots",
 "photo-winter2-shovel":"snow-shovel","photo-winter2-sled":"wooden-sled","photo-winter2-hat":"woolly-hat",
 "photo-winter2-thermos":"thermos-flask","photo-winter2-snowman":"snowman-with-a-scarf","photo-winter2-snowball":"snowball",
 "photo-winter2-scarf":"knitted-scarf","photo-winter2-jacket":"winter-jacket","photo-winter2-earmuffs":"earmuffs",
 "photo-winter2-goggles":"ski-goggles","photo-winter2-snowboard":"snowboard","photo-winter2-ski-helmet":"ski-helmet",
 "photo-winter2-ski-poles":"ski-poles","photo-winter2-puck":"ice-hockey-puck","photo-winter2-grit-bucket":"bucket-of-road-salt",
 "photo-winter2-ice-scraper":"ice-scraper","photo-winter2-pine-branch":"snowy-pine-branch","photo-winter2-lantern":"lantern",
 "photo-winter2-hot-cocoa":"mug-of-hot-cocoa","photo-winter2-blanket":"wool-blanket","snowman":"snowman",
 "snowflake":"snowflake","snow-cloud":"snow-cloud","snowy-mountain":"snowy-mountain",
 "skis":"skis","sledge":"sledge","ice-skate":"ice-skate",
 "hockey":"hockey-stick","winter-hat":"winter-hat","winter-scarf":"scarf",
 "winter-gloves":"gloves","winter-coat":"winter-coat","hot-drink":"hot-drink",
 "evergreen":"evergreen-tree","igloo":"igloo","icicles":"icicles",
 "frog":"frog","fisher":"fisher","pond-tent":"camping-tent",
 "fishing-rod":"fishing-rod","landing-net":"landing-net","moon":"moon",
 "tree":"tree","star":"star","sun":"sun",
 "cloud":"cloud","rain":"rain-cloud","snow":"snowflake",
 "flower":"flower","mushroom":"mushroom","leaf":"leaf",
 "mountain":"mountain","wave":"wave","fire":"fire",
 "rainbow":"rainbow","book":"book","letter":"letter",
 "key":"key","umbrella":"umbrella","bag":"bag",
 "cup":"cup","chair":"chair","clock":"clock",
 "camera":"camera","guitar":"guitar","ball":"ball",
 "gift":"gift","lantern":"lantern","compass":"compass",
 "telescope":"telescope","bottle":"bottle","heart":"heart",
 "question":"question","idea":"idea","peace":"peace",
 "music-note":"music-note","spiral":"spiral","puzzle":"puzzle-piece",
 "hourglass":"hourglass","balance":"balance","infinity":"infinity",
 "photo-sofa":"two-seat-sofa","photo-lamp":"floor-lamp","photo-table":"dining-table",
 "photo-mug":"ceramic-mug","photo-single-bed":"single-bed","photo-dining-chair":"dining-chair",
 "photo-bookshelf":"bookshelf","photo-bedside-cabinet":"bedside-cabinet","photo-bedside-lamp":"bedside-lamp",
 "photo-houseplant":"houseplant","photo-laundry-basket":"laundry-basket","photo-vacuum":"vacuum-cleaner",
 "photo-fridge":"fridge","photo-kettle":"kettle","photo-toaster":"toaster",
 "photo-dinner-plate":"dinner-plate","photo-cooking-pot":"cooking-pot","photo-wall-mirror":"wall-mirror",
 "photo-footstool":"footstool","photo-woven-rug":"woven-rug","table":"table",
 "sofa":"sofa","bed":"bed","lamp":"lamp",
 "window":"window","mirror":"mirror","basket":"basket",
 "plant":"potted-plant","bath":"bathtub","broom":"broom",
 "coat":"coat","shirt":"t-shirt","jeans":"jeans",
 "dress":"dress","shoe":"shoe","hat":"hat",
 "cap":"cap","scarf":"scarf","gloves":"gloves",
 "glasses":"glasses","spring-tulip":"tulip","spring-daffodil":"daffodil",
 "spring-snowdrop":"snowdrop","spring-blossom":"blossom","spring-seedling":"seedling",
 "spring-nest":"nest-with-eggs","spring-butterfly":"butterfly","spring-bee":"bee",
 "spring-ladybird":"ladybird","spring-snail":"snail","spring-rainbow":"rainbow",
 "spring-watering-can":"watering-can","spring-rain-boots":"rain-boots","summer-sun":"summer-sun",
 "summer-parasol":"beach-umbrella","summer-bucket":"bucket","summer-sandcastle":"sandcastle",
 "summer-ring":"swim-ring","summer-mask":"diving-mask","summer-swimsuit":"swimsuit",
 "summer-sunglasses":"sunglasses","summer-icecream":"ice-cream","summer-watermelon":"watermelon",
 "summer-strawberry":"strawberry","summer-sunflower":"sunflower","summer-shell":"shell",
 "summer-hammock":"hammock","autumn-leaf":"fallen-leaf","autumn-maple":"maple-leaf",
 "autumn-pumpkin":"pumpkin","autumn-acorn":"acorn","autumn-chestnut":"chestnut",
 "autumn-mushroom":"mushroom","autumn-apple":"apple","autumn-pear":"pear",
 "autumn-grapes":"grapes","autumn-kite":"kite","autumn-umbrella":"umbrella",
 "autumn-rain":"rain-cloud","autumn-basket":"harvest-basket","autumn-hedgehog":"hedgehog",
 "photo-christmas-tree":"christmas-tree","photo-pine-wreath":"christmas-door-wreath","photo-wrapped-red-gift":"wrapped-red-gift",
 "photo-glass-bauble":"glass-bauble","photo-christmas-cookies":"plate-of-christmas-cookies","photo-brass-candle-lantern":"brass-candle-lantern",
 "photo-christmas-stocking":"christmas-stocking","photo-gingerbread-house":"gingerbread-house","christmas-tree":"christmas-tree",
 "christmas-gift":"wrapped-gift","christmas-ornament":"tree-ornament","christmas-wreath":"advent-wreath",
 "christmas-candle":"candle","christmas-bell":"bell","christmas-star":"christmas-star",
 "christmas-gingerbread":"gingerbread-figure","christmas-cookie":"christmas-biscuit","christmas-stocking":"stocking",
 "christmas-candy-cane":"candy-cane","christmas-sleigh":"sleigh","christmas-deer":"deer",
 "christmas-fish":"fish","christmas-church":"church","christmas-music":"musical-score",
 "photo-easter-egg-basket":"basket-of-easter-eggs","photo-painted-easter-egg":"hand-painted-easter-egg","photo-knitted-easter-chick":"knitted-easter-chick",
 "photo-easter-willow-braid":"braided-easter-willow-twigs","photo-bunch-of-daffodils":"bunch-of-daffodils","photo-pussy-willow-vase":"vase-with-pussy-willow-branches",
 "photo-easter-sweet-bread":"czech-easter-sweet-bread","photo-woven-spring-wreath":"woven-spring-wreath","easter-painted-egg":"painted-egg",
 "easter-eggs":"decorated-eggs","easter-basket":"easter-basket","easter-rabbit":"rabbit",
 "easter-chick":"chick","easter-hatching":"hatching-chick","easter-lamb":"lamb",
 "easter-hen":"hen","easter-willow":"pussy-willow","easter-ribbons":"ribbons",
 "easter-whip":"braided-willow","easter-bread":"sweet-easter-bread","easter-daffodil":"daffodil",
 "photo-juice-glasses-tray":"tray-with-glasses-of-apple-juice","photo-gold-star-centerpiece":"gold-star-table-decoration","photo-paper-streamers":"paper-streamers",
 "photo-confetti-popper":"confetti-popper","newyear-calendar":"calendar","newyear-sunrise":"sunrise",
 "newyear-notebook":"notebook","newyear-pencil":"pencil","newyear-compass":"compass",
 "newyear-seedling":"seedling","newyear-door":"door","newyear-horseshoe":"horseshoe",
 "newyear-clover":"four-leaf-clover","newyear-dove":"dove","photo-midnight-clock":"midnight-clock",
 "photo-balloon-cluster":"balloon-cluster","photo-party-hat":"party-hat","photo-party-blower":"party-blower",
 "eve-fireworks":"fireworks","eve-sparkler":"sparkler","eve-party-popper":"party-popper",
 "eve-confetti":"confetti","eve-balloon":"balloon","eve-party-hat":"party-hat",
 "eve-midnight":"midnight-clock","eve-drink":"party-drink","eve-microphone":"microphone",
 "eve-disco":"mirror-ball",
 "photo-housing-cabin":"housing-cabin",
 "photo-housing-country-cottage":"housing-country-cottage",
 "photo-housing-log-cabin":"housing-log-cabin",
 "photo-housing-treehouse":"housing-treehouse",
 "photo-housing-houseboat":"housing-houseboat",
 "photo-housing-lighthouse":"housing-lighthouse",
 "photo-housing-camper-van":"housing-camper-van",
 "photo-housing-caravan":"housing-caravan",
 "photo-housing-tent":"housing-tent",
 "photo-housing-yurt":"housing-yurt",
 "photo-housing-a-frame":"housing-a-frame",
 "photo-housing-chalet":"housing-chalet",
 "photo-housing-beach-house":"housing-beach-house",
 "photo-housing-stilt-house":"housing-stilt-house",
 "photo-housing-tiny-house":"housing-tiny-house",
 "photo-housing-bungalow":"housing-bungalow",
 "photo-housing-villa":"housing-villa",
 "photo-housing-terraced-house":"housing-terraced-house",
 "photo-housing-block-of-flats":"housing-block-of-flats",
 "photo-housing-castle":"housing-castle",
 "photo-housing-skyscraper":"housing-skyscraper",
};
const fromSoup={
 'photo-produce-leek':'leek','photo-produce-root-parsley':'parsley-root',
 'photo-produce-dill':'dill','photo-produce-lovage':'lovage'
};
const copy={
 en:['Listen in English','Audio could not be played. Try again.','Stop recording before listening.'],
 cs:['Poslechnout anglicky','Zvuk se nepodařilo přehrát. Zkus to znovu.','Nejdřív ukonči nahrávání.'],
 uk:['Послухати англійською','Не вдалося відтворити звук. Спробуй ще раз.','Спочатку зупини запис.'],
 de:['Auf Englisch anhören','Audio konnte nicht abgespielt werden. Versuch es noch einmal.','Beende zuerst die Aufnahme.'],
 fr:['Écouter en anglais','Impossible de lire le son. Réessaie.','Arrête d’abord l’enregistrement.'],
 es:['Escuchar en inglés','No se ha podido reproducir el audio. Inténtalo de nuevo.','Detén primero la grabación.'],
 sk:['Vypočuť si po anglicky','Zvuk sa nepodarilo prehrať. Skús to znova.','Najprv ukonči nahrávanie.'],
 it:['Ascolta in inglese','Impossibile riprodurre l’audio. Riprova.','Prima interrompi la registrazione.']
};
const select=document.getElementById('object'),add=document.getElementById('addObject'),panel=document.getElementById('createPanel'),drawer=document.getElementById('drawer');
if(!select||!add||!panel||!drawer)return;
const tools=document.createElement('div');tools.className='galleryListenTools';tools.setAttribute('data-ui-preserve','');
const languages={cs:'Čeština',en:'English',de:'Deutsch',fr:'Français',es:'Español',sk:'Slovenčina',it:'Italiano',uk:'Українська'};
function languageControl(id,initial){
 const field=document.createElement('label');field.className='galleryListenLanguageField';
 const caption=document.createElement('span');
 const picker=document.createElement('select');picker.id=id;
 const first=new Option('',initial);picker.append(first);
 for(const [code,name] of Object.entries(languages)){
  const option=new Option(name,code);option.lang=code;picker.append(option);
 }
 picker.value=initial;field.append(caption,picker);
 return {field,caption,picker,first};
}
const study=languageControl('galleryListenLanguage','auto'),help=languageControl('gallerySupportLanguage','none');
const language=study.picker,support=help.picker;
const pickers=document.createElement('div');pickers.className='galleryLanguagePickers';pickers.append(study.field,help.field);
const actions=document.createElement('div');actions.className='galleryLanguageActions';
const button=document.createElement('button');button.type='button';button.id='galleryPronunciation';button.hidden=true;
const reveal=document.createElement('button');reveal.type='button';reveal.id='galleryTranslationToggle';reveal.hidden=true;
reveal.setAttribute('aria-controls','galleryTranslation');reveal.setAttribute('aria-expanded','false');
const translation=document.createElement('p');translation.id='galleryTranslation';translation.className='galleryTranslation';translation.hidden=true;
const translatedWord=document.createElement('strong');
translation.append(translatedWord);
const status=document.createElement('span');status.className='muted';status.setAttribute('role','status');status.hidden=true;
actions.append(button,reveal);
tools.append(pickers,actions,translation,status);
const gallery=select.closest('.field')?.querySelector('.objectGalleryDetails');
if(gallery)gallery.before(tools);else add.after(tools);
const chooserCopy={
 cs:['Co si chci procvičit?','Automaticky','Jazyk nápovědy','Bez překladu','Ukázat překlad','Skrýt překlad','Překlad není k dispozici.'],
 en:['What do I want to practise?','Automatic','Help language','No translation','Show translation','Hide translation','Translation not available.'],
 uk:['Яку мову я хочу практикувати?','Автоматично','Мова підказки','Без перекладу','Показати переклад','Приховати переклад','Перекладу немає.'],
 de:['Was möchte ich üben?','Automatisch','Sprache der Hilfe','Keine Übersetzung','Übersetzung anzeigen','Übersetzung ausblenden','Keine Übersetzung verfügbar.'],
 fr:['Quelle langue pratiquer ?','Automatique','Langue de l’aide','Sans traduction','Afficher la traduction','Masquer la traduction','Traduction indisponible.'],
 es:['¿Qué idioma quiero practicar?','Automático','Idioma de ayuda','Sin traducción','Mostrar traducción','Ocultar traducción','Traducción no disponible.'],
 sk:['Čo si chcem precvičiť?','Automaticky','Jazyk nápovedy','Bez prekladu','Ukázať preklad','Skryť preklad','Preklad nie je k dispozícii.'],
 it:['Che lingua voglio praticare?','Automatico','Lingua di supporto','Senza traduzione','Mostra la traduzione','Nascondi la traduzione','Traduzione non disponibile.']
};
let translationKey='',translationOpen=false;
function renderTranslation(locale,id){
 const [practiceLabel,autoLabel,supportLabel,noneLabel,show,hide,missing]=chooserCopy[locale]||chooserCopy.en;
 study.caption.textContent=practiceLabel;study.first.textContent=autoLabel;
 help.caption.textContent=supportLabel;help.first.textContent=noneLabel;
 const helpLang=support.value, key=helpLang+':'+id;
 if(translationKey!==key){translationOpen=false;translationKey=key;}
 const displayLang=language.value==='auto'?locale:language.value;
 const usable=Boolean(id&&helpLang!=='none'&&helpLang!==displayLang);
 if(!usable)translationOpen=false;
 reveal.hidden=!usable;
 reveal.textContent=translationOpen?hide:show;
 reveal.setAttribute('aria-expanded',String(translationOpen));
 translation.hidden=!translationOpen;
 if(translationOpen){
  const gloss=helpLang==='en'?window.ThinkFreelyEnglishObjectLabel?.(id):window.ThinkFreelyObjectLocales?.label(id,'',helpLang);
  translatedWord.lang=gloss?helpLang:locale;
  translatedWord.textContent=gloss||missing;
 }else translatedWord.textContent='';
}
window.ThinkFreelyGalleryDisplayLanguage=()=>language.value==='auto'?null:language.value;
const player=window.ThinkFreelyWordClips;
const ui=()=>copy[document.documentElement.lang]||copy.en;
const clips=window.ThinkFreelyGalleryPracticeClips;
const languageNames={
 cs:{de:'německy',fr:'francouzsky',es:'španělsky',sk:'slovensky',it:'italsky',cs:'česky',uk:'ukrajinsky'},
 en:{de:'in German',fr:'in French',es:'in Spanish',sk:'in Slovak',it:'in Italian',cs:'in Czech',uk:'in Ukrainian'},
 uk:{de:'німецькою',fr:'французькою',es:'іспанською',sk:'словацькою',it:'італійською',cs:'чеською',uk:'українською'},
 de:{de:'auf Deutsch',fr:'auf Französisch',es:'auf Spanisch',sk:'auf Slowakisch',it:'auf Italienisch',cs:'auf Tschechisch',uk:'auf Ukrainisch'},
 fr:{de:'en allemand',fr:'en français',es:'en espagnol',sk:'en slovaque',it:'en italien',cs:'en tchèque',uk:'en ukrainien'},
 es:{de:'en alemán',fr:'en francés',es:'en español',sk:'en eslovaco',it:'en italiano',cs:'en checo',uk:'en ucraniano'},
 sk:{de:'po nemecky',fr:'po francúzsky',es:'po španielsky',sk:'po slovensky',it:'po taliansky',cs:'po česky',uk:'po ukrajinsky'},
 it:{de:'in tedesco',fr:'in francese',es:'in spagnolo',sk:'in slovacco',it:'in italiano',cs:'in ceco',uk:'in ucraino'}
};
const listen={
 cs:'Poslechnout',en:'Listen',uk:'Послухати',de:'Anhören',fr:'Écouter',
 es:'Escuchar',sk:'Vypočuť si',it:'Ascolta'
};
let active=null,source='',pending=null,failed=null;
function clearMessage(){status.textContent='';status.hidden=true;}
function ready(value){
 source=value;
 if(value){button.removeAttribute('aria-busy');button.removeAttribute('aria-disabled');}
}
function setError(reason){
 status.hidden=false;status.textContent=ui()[reason==='recording'?2:1];
}
function loadPack(){
 if(!active?.packed||source||pending===active||drawer.hidden||panel.hidden)return;
 const choice=active;
 failed=null;pending=choice;
 button.setAttribute('aria-busy','true');button.setAttribute('aria-disabled','true');
 clips.prepare(choice.lang,choice.id).then(()=>{
  if(active!==choice||pending!==choice)return;
  pending=null;
  const file=clips.clip(choice.lang,choice.id,choice.name);
  if(file)ready(file);
  else{failed=choice;button.removeAttribute('aria-busy');button.removeAttribute('aria-disabled');setError('playback');}
 }).catch(()=>{
  if(active!==choice||pending!==choice)return;
  pending=null;failed=choice;
  button.removeAttribute('aria-busy');button.removeAttribute('aria-disabled');setError('playback');
 });
}
function render(){
 const locale=document.documentElement.lang;
 renderTranslation(locale,select.value);
 const currentPractice=window.ThinkFreelyGalleryLanguage?.()??window.ThinkFreelyPracticeLanguage?.()??'en';
 const id=select.value,lang=language.value==='auto'?currentPractice:language.value;
 const isEn=lang==='en',packed=!!clips?.supported(lang,id);
 const enSource=isEn&&(
  (Object.hasOwn(fromSoup,id)&&'assets/pronunciation/soup/en/'+fromSoup[id]+'.mp3')||
  (Object.hasOwn(en,id)&&'assets/pronunciation/gallery/en/'+en[id]+'.mp3')
 );
 const name=isEn?window.ThinkFreelyEnglishObjectLabel(id):
  (packed?window.ThinkFreelyObjectLocales?.label(id,'',lang):'');
 const k=(isEn&&enSource||packed&&name)?lang+':'+id:'';
 if(k!==(active?.key||'')){
  player.stop(button);clearMessage();pending=null;failed=null;
  active=k?{key:k,id,lang,name,packed}:null;source=enSource||'';
  button.removeAttribute('aria-busy');button.removeAttribute('aria-disabled');
 }
 button.hidden=!active;if(!active)return;
 const qualifier=(languageNames[locale]||languageNames.en)[lang];
 let label=isEn?ui()[0]:((listen[locale]||listen.en)+' '+qualifier);
 if(locale==='de'&&!isEn)label=qualifier.charAt(0).toUpperCase()+qualifier.slice(1)+' anhören';
 button.textContent='🔊 '+label;
 button.setAttribute('aria-label',label+': '+name);
 if(active.packed&&!source){
  const cached=clips.clip(lang,id,name);
  if(cached)ready(cached);
  else if(failed!==active)loadPack();
 }
}
button.addEventListener('click',()=>{
 if(!active)return;
 if(!source){
  if(failed===active){clearMessage();loadPack();}
  return;
 }
 clearMessage();player.play(button,source,setError);
});
reveal.addEventListener('click',()=>{translationOpen=!translationOpen;renderTranslation(document.documentElement.lang,select.value);});
support.addEventListener('change',()=>renderTranslation(document.documentElement.lang,select.value));
language.addEventListener('change',()=>{
 translationOpen=false;
 document.dispatchEvent(new Event('thinkfreely:gallery-language'));
 render();
});
document.addEventListener('thinkfreely:gallery-selection',render);
document.addEventListener('thinkfreely:practice-language',render);
document.addEventListener('thinkfreely:interface-language',render);
const visibility=new MutationObserver(()=>{if(drawer.hidden||panel.hidden){player.stop(button);status.hidden=true;}else render();});
for(const el of [drawer,panel])visibility.observe(el,{attributes:true,attributeFilter:['hidden']});
render();
})();
