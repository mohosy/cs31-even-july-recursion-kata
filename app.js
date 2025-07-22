const ui=document.getElementById('ui'); const out=document.getElementById('out');
ui.innerHTML='<input id="n" type="number" value="5" min="0" max="12" /><button id="fact">Factorial</button>';
function fact(n){return n<=1?1:n*fact(n-1)}
function run(){const n=Number(document.getElementById('n').value||0);out.textContent=`n! = ${fact(n)}`;}
ui.onclick=e=>{if(e.target.id==='fact')run()};run();
