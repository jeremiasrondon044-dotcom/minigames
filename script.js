let coins=+localStorage.getItem('coins')||0;
let ach=+localStorage.getItem('ach')||0;
function save(){localStorage.setItem('coins',coins);localStorage.setItem('ach',ach);render();}
function render(){coinsEl.textContent=coins;achEl.textContent=ach;}
const coinsEl=document.getElementById('coins');
const achEl=document.getElementById('ach');
const log=document.getElementById('log');

function reward(n){coins+=n;if(coins>=100&&ach===0)ach=1;save();}
function guessGame(){let s=Math.floor(Math.random()*10)+1;let g=prompt('Número 1-10'); if(+g===s){reward(10);log.innerHTML='🎉 Correcto';}else log.innerHTML='❌ Era '+s;}
function rps(){let o=['piedra','papel','tijera'];let c=o[Math.floor(Math.random()*3)];let p=prompt('piedra/papel/tijera'); if(p===c){reward(2);log.innerHTML='Empate';} else reward(5),log.innerHTML='CPU: '+c;}
function coinFlip(){let r=Math.random()<0.5?'cara':'cruz';reward(1);log.innerHTML=r;}
function dice(){let r=Math.floor(Math.random()*6)+1;reward(r);log.innerHTML='🎲 '+r;}
function mathGame(){let a=Math.floor(Math.random()*20),b=Math.floor(Math.random()*20);let r=prompt(a+'+'+b); if(+r===a+b){reward(8);log.innerHTML='✅';}}
function dailyReward(){reward(25);log.innerHTML='🎁 +25 monedas';}
render();