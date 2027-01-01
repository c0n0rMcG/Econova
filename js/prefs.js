// Appearance preferences: light/dark/system plus the main and accent colours.
// Loaded in <head> so the saved look is applied before first paint. Every page reads the same CSS variables
// (--main, --accent and the values derived from them in css/style.css), so there is one implementation.
(function(){
const K='econova.prefs',DEF={mode:'system',main:'#0a855c',accent:'#7c3aed'},root=document.documentElement,mq=matchMedia('(prefers-color-scheme:dark)');
const hex=v=>/^#[0-9a-f]{6}$/i.test(v);
let p=Object.assign({},DEF),subs=[];
try{const s=JSON.parse(localStorage.getItem(K)||'null');
 if(s){if(['light','dark','system'].includes(s.mode))p.mode=s.mode;if(hex(s.main))p.main=s.main;if(hex(s.accent))p.accent=s.accent}
 else{const old=localStorage.getItem('econA.theme');if(old=='light'||old=='dark')p.mode=old}}catch(e){}
// text colour that stays readable on a given fill
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const on=h=>lum(h)>.36?'#08140f':'#ffffff';
const resolved=()=>p.mode=='system'?(mq.matches?'dark':'light'):p.mode;
function apply(){root.dataset.theme=resolved();root.dataset.mode=p.mode;
 const s=root.style;s.setProperty('--main',p.main);s.setProperty('--accent',p.accent);s.setProperty('--on-main',on(p.main));s.setProperty('--on-accent',on(p.accent));
 const m=document.querySelector('meta[name=theme-color]');if(m)m.content=resolved()=='dark'?'#101412':'#fbfbf9';
 subs.forEach(f=>f(get()))}
const get=()=>Object.assign({resolved:resolved()},p);
function save(){try{localStorage.setItem(K,JSON.stringify(p))}catch(e){}}
window.ECON_PREFS={get,
 set(o){if(o.mode&&['light','dark','system'].includes(o.mode))p.mode=o.mode;if(hex(o.main))p.main=o.main.toLowerCase();if(hex(o.accent))p.accent=o.accent.toLowerCase();save();apply()},
 reset(){p=Object.assign({},DEF);save();apply()},
 defaults:DEF,on:f=>subs.push(f),luminance:lum};
mq.addEventListener('change',()=>{if(p.mode=='system')apply()});
apply();
})();
