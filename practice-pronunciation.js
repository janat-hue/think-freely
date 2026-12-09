/* Speak only with a matching voice marked local by the browser. Never send text to a speech service. */
(()=>{
'use strict';
const tags={cs:'cs-CZ',uk:'uk-UA',en:'en-GB',de:'de-DE',fr:'fr-FR',es:'es-ES',sk:'sk-SK',it:'it-IT'};
const voiceEngine=window.speechSynthesis;
let utterance=null;
function stop(){
 if(!utterance)return;
 utterance.onend=utterance.onerror=null;
 utterance=null;
 voiceEngine.cancel();
}
function findVoice(code){
 const lang=tags[code];
 const voices=(voiceEngine?.getVoices()||[]).filter(v=>v.localService&&v.lang.toLowerCase().split(/[-_]/)[0]===code);
 return voices.find(v=>v.lang.toLowerCase().replace('_','-')===lang?.toLowerCase())||voices[0];
}
function speak(text,code,status){
 window.ThinkFreelyWordClips?.stop();
 stop();
 const lang=tags[code];
 if(!document.getElementById('stopRecord')?.disabled){status('Stop recording before listening.');return;}
 if(!voiceEngine||typeof SpeechSynthesisUtterance!=='function'||!lang){status('Pronunciation audio is not available on this device.');return;}
 const voice=findVoice(code);
 if(!voice){status('There is no local voice for this language on this device.');return;}
 const spoken=new SpeechSynthesisUtterance(text);
 spoken.lang=voice.lang;spoken.voice=voice;spoken.rate=.85;
 spoken.onend=()=>{if(utterance===spoken)utterance=null;};
 spoken.onerror=()=>{if(utterance===spoken){utterance=null;status('Pronunciation audio could not be played.');}};
 status('');
 utterance=spoken;
 try{voiceEngine.speak(spoken);}catch{utterance=null;status('Pronunciation audio could not be played.');}
}
window.ThinkFreelyPracticePronunciation=Object.freeze({speak,stop,hasVoice:code=>Boolean(tags[code]&&typeof SpeechSynthesisUtterance==='function'&&findVoice(code))});
document.getElementById('record')?.addEventListener('click',stop,true);
document.getElementById('supportDetails')?.addEventListener('toggle',e=>{if(!e.currentTarget.open)stop();});
window.addEventListener('pagehide',stop);
})();
