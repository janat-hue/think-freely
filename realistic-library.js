/* Optional photo-style scenes and individually editable objects. Stable original IDs are unchanged. */
(()=>{
'use strict';
const base='assets/realistic/';
const scenes={
 "photo-doctor-office":["Doctor’s office","A doctor’s office with an examination couch, a desk and space to arrange your own figures.","#e6efee","#cdd9d7","doctor-office-bg.webp"],
 "map-czechia":["Czechia · rivers","Outline of Czechia with four rivers, without labels. The Vltava joins the Elbe; the Morava and Oder are in the east.","#ecf5f8","#fbf7ea","map-czechia.webp"],
 "map-europe-now":["Europe · today","Present-day European borders without names, at the same scale as Europe in 1914.","#ecf5f8","#fbf7ea","map-europe-now.webp"],
 "map-europe-1914":["Europe · 1914","Europe at the start of 1914. Austria-Hungary is shaded ochre. It included the Czech lands and what is now Slovakia.","#ecf5f8","#fbf7ea","map-europe-1914.webp"],
 "map-world-outline":["World · continents","Outline world map with continents and oceans, without names or state borders.","#ecf5f8","#fbf7ea","map-world-outline.webp"],
 "map-world-now":["World · today","Present-day world borders without names, at the same scale as the 1914 world map.","#ecf5f8","#fbf7ea","map-world-now.webp"],
 "map-world-1914":["World · 1914","World at the start of 1914. The map shows borders of states and dependent territories, including colonial territories.","#ecf5f8","#fbf7ea","map-world-1914.webp"],
 "photo-sea-coast":["Sea coast","Rocky coastline above the surface and sunlit shallow seawater below.","#e6e9e9","#d5dfe0","water-sea-coast.webp"],
 "photo-open-ocean":["Open ocean","Open blue water below the ocean surface, with light filtering down from above.","#e6e9e9","#d5dfe0","water-open-ocean.webp"],
 "photo-freshwater-river":["Freshwater river","A lowland river seen above and below the surface, with plants and stones on its bed.","#e6e9e9","#d5dfe0","water-river.webp"],
 "photo-reservoir":["Freshwater reservoir","A calm freshwater reservoir with wooded banks and open water below the surface.","#e6e9e9","#d5dfe0","water-reservoir.webp"],
 "photo-mountain-stream":["Mountain stream","A shallow mountain stream with clear water and rounded pebbles.","#e6e9e9","#d5dfe0","water-mountain-stream.webp"],
 "photo-geometry-coordinates":["Coordinate grid","A square grid with numbered x and y axes crossing at zero.","#e6e9e9","#d5dfe0","geometry-coordinates.webp"],
 "photo-deep-space":["Starry space","A dark star field with room to arrange planets and other objects.","#101729","#172139","space-star-field.webp"],
 "photo-school-gym":["School gym","A school gym with an open floor for your own games.","#e6efee","#dcc7a9","sport-school-gym.webp"],
 "photo-physics-classroom":["Physics classroom","A physics classroom with an empty workbench for arranging your equipment.","#e6e9e9","#d5dfe0","physics-classroom-bg.webp"],
 "photo-medieval-market":["Medieval marketplace (reconstruction)","A recreated Central European market square around 1450 with cobbles and stalls along the sides.","#e6e9e9","#d5dfe0","history-market-bg.webp"],
 "photo-street-1900":["Street around 1900 (reconstruction)","A recreated Central European street around 1900 with cobblestones, street lamps and shopfronts.","#e6e9e9","#d5dfe0","history-street-bg.webp"],
 "photo-classroom-1925":["Classroom around 1925 (reconstruction)","A recreated Central European classroom around 1925 with wooden school desks and an empty chalkboard.","#e6e9e9","#d5dfe0","history-classroom-bg.webp"],
 "photo-chemistry-lab":["Chemistry lab","A school chemistry lab with an empty workbench for arranging your equipment.","#e8e9e9","#cbd3d2","chemistry-lab-bg.webp"],
 "photo-kitchen":["Kitchen (realistic)", "A kitchen with a fridge, a dishwasher, a sink and room to arrange things.", "#ece8df", "#c4b197", "kitchen-bg.webp"],
 "photo-garden":["Garden (realistic)", "A garden with flower beds, trees and an open lawn.", "#d7e5cd", "#788d56", "garden-bg.webp"],
 "photo-winter-scene":["Winter landscape (realistic)", "A snowy landscape with trees and open space in the foreground.", "#dce6f1", "#eff4f9", "winter-scene-bg.webp"],
 "photo-bedroom":["My room (realistic)", "A bedroom with a bed, a desk and room for your own things.", "#e0d9cd", "#b49a7c", "bedroom-bg.webp"],
 "photo-bathroom":["Bathroom (realistic)", "A bathroom with a washbasin and room to add your own things.", "#e1e9e9", "#bfc9cc", "bathroom-bg.webp"],
 'photo-classroom':['Classroom (realistic)','A classroom with side windows, a chalkboard and open floor space.','#beb29e','#c3aa89'],
 'photo-home':['Living room (realistic)','A room with windows and an open wooden floor.','#ded3c0','#bd9770'],
 'photo-town':['Town street (realistic)','A quiet town street with buildings, a pavement and an open road.','#becfdb','#a4a8a2'],
 'photo-clearing':['Forest clearing (realistic)','A grassy clearing in a wooded area.','#c2d0ad','#78875f']
};
const photos={
 'photo-desk':['School desk','School & making',[42,15,263,296],130],
 'photo-board':['Freestanding chalkboard','School & making',[325,44,292,264],174],
 'photo-notebook':['Open notebook','School & making',[629,62,307,211],85],
 'photo-backpack':['School backpack','School & making',[964,10,269,302],105],
 'photo-sofa':['Two-seat sofa','Home & furniture',[0,392,356,214],174],
 'photo-lamp':['Floor lamp','Home & furniture',[419,318,117,293],152],
 'photo-table':['Dining table','Home & furniture',[613,394,349,219],156],
 'photo-mug':['Ceramic mug','Home & furniture',[980,367,265,233],60],
 'photo-bus':['City bus','Places & transport',[0,692,326,188],186],
 'photo-bike':['City bicycle','Places & transport',[328,684,325,214],140],
 'photo-bench':['Town bench','Places & transport',[658,706,320,198],150],
 'photo-crossing':['Pedestrian crossing sign','Places & transport',[1049,635,119,300],133],
 'photo-fox':['Whole fox','Animals',[0,953,321,291],119],
 'photo-dog':['Whole dog','Animals',[334,949,285,295],135],
 'photo-rabbit':['Whole rabbit','Animals',[645,953,283,282],96],
 'photo-duck':['Mallard duck','Animals',[949,952,302,284],94],
 ...window.ThinkFreelyGalleryCatalogue
};
const catalogue={};
for(const [id,[label,category]] of Object.entries(photos)){(catalogue[category]??=[]).push([id,label,'','']);}
const sourceIndex=Object.fromEntries(Object.keys(scenes).filter(id=>!scenes[id][4]).map((id,i)=>[id,i]));
const assets=new Map();
const fileFor=id=>photos[id]?.[4]||'object.webp';
const sceneFile=id=>scenes[id]?.[4]||'scene.webp';
const alphaFloor={'garden.webp':125,'holidays.webp':80,'history-people.webp':100,'history-people-a.webp':112,'history-people-b.webp':112,'series-cast-1.webp':183,'series-cast-2.webp':145,'series-cast-3.webp':86,'series-cast-4.webp':145};
function renderedImage(img,file){
 const floor=alphaFloor[file];
 if(!floor)return img;
 // Neutralize faint alpha halos in these atlases while retaining antialiasing.
 const out=document.createElement('canvas');
 out.width=img.naturalWidth;out.height=img.naturalHeight;
 const ctx=out.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0);
 const d=ctx.getImageData(0,0,out.width,out.height);
 for(let i=3;i<d.data.length;i+=4)d.data[i]=Math.max(0,Math.min(255,(d.data[i]-floor)*255/(226-floor)));
 ctx.putImageData(d,0,0);return out;
}
const previewObserver=typeof IntersectionObserver==='function'
 ?new IntersectionObserver(entries=>{
   for(const {isIntersecting,target} of entries)if(isIntersecting){previewObserver.unobserve(target);target.dataset.photoActive='yes';paintPreview(target);}
  },{rootMargin:'90px'})
 :null;
function releasePreviews(){previewObserver?.disconnect();}

function request(file){
 if(assets.has(file))return assets.get(file);
 const img=new Image(),entry={img,display:img,ready:false,promise:null};assets.set(file,entry);
 entry.promise=new Promise(resolve=>{
  img.onload=()=>{
   try{entry.display=renderedImage(img,file);}catch{/* Same-origin image still works without the cleanup pass. */}
   entry.ready=true;resolve();
   if(file!=='scene.webp')for(const el of document.querySelectorAll('canvas[data-photo-active="yes"]')){
    if(fileFor(el.dataset.photoPreview)===file)paintPreview(el);
   }
   if(relevant(state))draw();
  };
  img.onerror=()=>resolve();
  img.src=base+file;
 });
 return entry;
}
const has=id=>Object.hasOwn(photos,id);
const hasScene=id=>Object.hasOwn(scenes,id);
const relevant=s=>hasScene(s.scene)||s.objects.some(o=>has(o.kind));
function thumbnail(id,el){
 if(!hasScene(id))return false;
 const file=sceneFile(id);
 if(file!=='scene.webp'){
  el.style.backgroundImage="url('"+base+file+"')";
  el.style.backgroundSize='cover';
  el.style.backgroundPosition='center';
  return true;
 }
 const i=sourceIndex[id];
 el.style.backgroundImage="url('"+base+"scene.webp')";
 el.style.backgroundSize='200% 200%';
 el.style.backgroundPosition=(i%2?'100%':'0%')+' '+(i>=2?'100%':'0%');
 return true;
}
function background(c,id,w,h){
 if(!hasScene(id))return false;
 const file=sceneFile(id),item=request(file);
 if(item.ready){
  if(file!=='scene.webp')c.drawImage(item.img,0,0,w,h);
  else{
   const i=sourceIndex[id],sw=item.img.naturalWidth/2,sh=item.img.naturalHeight/2;
   c.drawImage(item.img,(i%2)*sw,Math.floor(i/2)*sh,sw,sh,0,0,w,h);
  }
 }
 return true;
}
function size(id){const [,,[, ,w,h],max]=photos[id];return [max*w/Math.max(w,h),max*h/Math.max(w,h)];}
function bounds(id,x,y,scale){const [w,h]=size(id).map(v=>v*scale);return {x:x-w/2,y:y-h/2,w,h};}
function stamp(c,id,x,y,scale){
 const image=request(fileFor(id));if(!image.ready)return;
 const b=bounds(id,x,y,scale);
 c.drawImage(image.display,...photos[id][2],b.x,b.y,b.w,b.h);
}
function paintPreview(el){
 const ctx=el.getContext('2d');ctx.clearRect(0,0,el.width,el.height);
 const id=el.dataset.photoPreview,[w,h]=size(id);
 stamp(ctx,id,el.width/2,el.height/2,Math.min(86/w,88/h));
}
function preview(id){
 const el=document.createElement('canvas');el.dataset.photoPreview=id;
 el.className='objectFigure';el.width=96;el.height=102;el.style.width='54px';el.style.height='58px';
 el.setAttribute('aria-hidden','true');
 if(previewObserver)previewObserver.observe(el);else{el.dataset.photoActive='yes';paintPreview(el);}
 return el;
}
async function readyFor(s){
 const pending=[];
 if(hasScene(s.scene))pending.push(request(sceneFile(s.scene)).promise);
 for(const file of new Set(s.objects.filter(o=>has(o.kind)).map(o=>fileFor(o.kind))))pending.push(request(file).promise);
 if(pending.length){await Promise.all(pending);draw();}
}
window.ThinkFreelyRealistic=Object.freeze({scenes,catalogue,has,hasScene,thumbnail,background,bounds,stamp,preview,releasePreviews,readyFor});
})();
