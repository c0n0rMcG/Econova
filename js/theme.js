// Light/dark toggle. The saved choice is applied before first paint by the inline script in index.html.
(function(){const b=document.getElementById('theme'),r=document.documentElement,mq=matchMedia('(prefers-color-scheme:dark)');
let saved;try{saved=localStorage.getItem('econA.theme')}catch(e){}
const set=t=>{r.dataset.theme=t;b.setAttribute('aria-label',t=='dark'?'Light mode':'Dark mode');b.setAttribute('aria-pressed',t=='dark')};
set(r.dataset.theme||'light');
b.onclick=()=>{saved=r.dataset.theme=='dark'?'light':'dark';r.classList.add('switching');set(saved);setTimeout(()=>r.classList.remove('switching'),300);try{localStorage.setItem('econA.theme',saved)}catch(e){}};
mq.addEventListener('change',e=>{if(!saved)set(e.matches?'dark':'light')});})();
