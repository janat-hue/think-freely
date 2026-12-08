/* Speak only with a matching voice marked local by the browser. Never send text to a speech service. */
(()=>{
'use strict';
const tags={en:'en-GB',de:'de-DE',fr:'fr-FR',es:'es-ES',sk:'sk-SK',it:'it-IT'};
const voiceEngine=window.speechSynthesis;
let utterance=null;
function stop(){
 if(!utterance)return;
 utterance.onend=utterance.onerror=null;
 utterance=null;
 voiceEngine.cancel();
}
function speak(text,code,status){
 stop();
 const lang=tags[code];
 if(!document.getElementById('stopRecord')?.disabled){status('Stop recording before listening.');return;}
 if(!voiceEngine||typeof SpeechSynthesisUtterance!=='function'||!lang){status('Pronunciation audio is not available on this device.');return;}
 const voices=voiceEngine.getVoices().filter(v=>v.localService&&v.lang.toLowerCase().split(/[-_]/)[0]===code);
 const voice=voices.find(v=>v.lang.toLowerCase().replace('_','-')===lang.toLowerCase())||voices[0];
 if(!voice){status('There is no local voice for this language on this device.');return;}
 const spoken=new SpeechSynthesisUtterance(text);
 spoken.lang=voice.lang;spoken.voice=voice;spoken.rate=.85;
 spoken.onend=()=>{if(utterance===spoken)utterance=null;};
 spoken.onerror=()=>{if(utterance===spoken){utterance=null;status('Pronunciation audio could not be played.');}};
 status('');
 utterance=spoken;
 try{voiceEngine.speak(spoken);}catch{utterance=null;status('Pronunciation audio could not be played.');}
}
window.ThinkFreelyPracticePronunciation=Object.freeze({speak,stop});
document.getElementById('record')?.addEventListener('click',stop,true);
document.getElementById('supportDetails')?.addEventListener('toggle',e=>{if(!e.currentTarget.open)stop();});
window.addEventListener('pagehide',stop);
})();
