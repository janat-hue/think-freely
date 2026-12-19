/* Fictional classroom models. Rates below are not exchange rates or price estimates. */
(()=>{
'use strict';
const base=[110,550,50000,46000,4000,16500,4300,12000,800,2200,1500,1200,1000,2500,7000];
const models={
 CZK:base,
 EUR:[4,20,2000,1840,160,660,172,480,32,88,60,48,40,100,280],
 UAH:[220,1100,100000,92000,8000,33000,8600,24000,1600,4400,3000,2400,2000,5000,14000]
};
const symbols={CZK:'Kč',EUR:'€',UAH:'₴'};
const code=value=>Object.hasOwn(models,value)?value:'CZK';
const mapping=base.map(x=>String(x)).sort((a,b)=>b.length-a.length).map(x=>x.length>3?x.slice(0,-3)+'[ ,\\u00a0\\u202f]?'+x.slice(-3):x).join('|');
const pattern=new RegExp('(^|[^\\d])(?:CZK\\s*)?('+mapping+')(?:\\s*(?:Kč|чеських крон))?(?![\\d])','gu');
function number(value,currency){
 const index=base.indexOf(value);
 return index<0?value:models[code(currency)][index];
}
function format(value,currency,locale){
 return new Intl.NumberFormat(locale).format(value)+' '+symbols[code(currency)];
}
function text(value,currency,locale){
 if(code(currency)==='CZK')return value;
 return value.replace(pattern,(_,lead,value)=>lead+format(number(Number(value.replace(/[^0-9]/g,'')),currency),currency,locale));
}
const art=currency=>'assets/examples/household-budget-board'+(code(currency)==='CZK'?'':'-'+code(currency).toLowerCase())+'.svg';
window.ThinkFreelyBudget=Object.freeze({code,number,format,text,art});
})();
