/* One local MP3 player for fixed learning material. No calls to speech services. */
(()=>{
'use strict';
let current=null;
function stop(owner){
 if(!current||(owner!==undefined&&current.owner!==owner))return;
 const {audio}=current;current=null;audio.pause();
}
function play(owner,source,onError){
 stop();
 if(!document.getElementById('stopRecord')?.disabled){onError('recording');return;}
 window.ThinkFreelyPracticePronunciation?.stop();
 const audio=new Audio(source),entry={owner,audio};
 current=entry;
 const fail=()=>{if(current===entry){current=null;onError('playback');}};
 audio.addEventListener('error',fail,{once:true});
 audio.addEventListener('ended',()=>{if(current===entry)current=null;},{once:true});
 try{audio.play()?.catch(fail);}catch{fail();}
}
window.ThinkFreelyWordClips=Object.freeze({play,stop});
document.getElementById('record')?.addEventListener('click',()=>stop(),true);
document.addEventListener('thinkfreely:interface-language',()=>stop());
document.addEventListener('thinkfreely:practice-language',()=>stop());
window.addEventListener('pagehide',()=>stop());
})();
