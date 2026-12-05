import {languages} from './word-cloud-languages.mjs?v=es-1';
const link=document.getElementById('openWordCloud');
const select=document.getElementById('interfaceLanguage');
function update(){
  const lang=select.value;
  link.href='word-cloud.html?lang='+encodeURIComponent(lang);
  link.textContent=(languages[lang]||languages.en).title;
}
select.addEventListener('change',update);
update();
