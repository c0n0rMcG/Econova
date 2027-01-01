// Header light/dark button and the Settings > Appearance controls. The stored values and the CSS variables
// are handled by js/prefs.js (ECON_PREFS); this file is only the interface to them.
(function(){
const P=window.ECON_PREFS,$=(s,r=document)=>r.querySelector(s);
const btn=document.getElementById('theme');
function syncBtn(){const d=P.get().resolved=='dark';btn.setAttribute('aria-label',d?'Light mode':'Dark mode');btn.setAttribute('aria-pressed',d)}
btn.onclick=()=>{document.documentElement.classList.add('switching');P.set({mode:P.get().resolved=='dark'?'light':'dark'});setTimeout(()=>document.documentElement.classList.remove('switching'),300)};
P.on(syncBtn);syncBtn();

/* colour maths */
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function hsl2hex(h,s,l){s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));
 return '#'+[f(0),f(8),f(4)].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('')}
function hex2hsl(x){const r=parseInt(x.slice(1,3),16)/255,g=parseInt(x.slice(3,5),16)/255,b=parseInt(x.slice(5,7),16)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn,l=(mx+mn)/2;
 let h=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));h=mx==r?((g-b)/d)%6:mx==g?(b-r)/d+2:(r-g)/d+4;h=(h*60+360)%360}return{h,s:s*100,l:l*100}}

const NAMES={main:['Main colour','Buttons, active navigation, progress bars, selected options and highlights.'],accent:['Accent colour','Secondary highlights, A2 labels, evaluation panels and some selected states.']};

function picker(key){return `<div class="setrow"><div><h3>${NAMES[key][0]}</h3><p>${NAMES[key][1]}</p></div>
 <div class="picker-wrap" data-pick="${key}"><div class="wheel" tabindex="0" role="application" aria-label="${NAMES[key][0]} wheel. Arrow keys change hue and saturation." ><canvas width="400" height="400"></canvas><i></i></div>
 <div class="pfields"><div class="hexrow"><span class="sw"></span><label class="sr" for="hex-${key}">${NAMES[key][0]} hex value</label><input id="hex-${key}" data-hex maxlength="7" spellcheck="false" autocomplete="off"><button type="button" class="dflt" data-default>Default</button></div>
 <label>Lightness<input type="range" min="15" max="85" step="1" data-l aria-label="${NAMES[key][0]} lightness"></label>
 <p class="small" data-contrast></p></div></div></div>`}

window.ECON_SETTINGS={
 html(){const p=P.get();
  return `<div class="page"><div class="pagehead"><span class="kicker">Settings</span><h1>Settings</h1><p class="lead">Preferences are saved on this device and apply to every page straight away.</p></div>
  <div class="set"><h2 style="margin:0 0 4px">Appearance</h2>
  <div class="setrow mode"><div><h3>Mode</h3><p>System follows your device setting.</p></div><div><div class="seg" role="group" aria-label="Mode">${[['light','Light'],['dark','Dark'],['system','System']].map(([v,t])=>`<button type="button" data-mode="${v}" class="${p.mode==v?'on':''}" aria-pressed="${p.mode==v}">${t}</button>`).join('')}</div></div></div>
  ${picker('main')}${picker('accent')}
  <div class="setrow"><div><h3>Preview</h3><p>How the current combination looks on the site.</p><div style="margin-top:14px"><button type="button" data-reset>Reset to default</button></div></div>
  <div class="preview" aria-label="Preview of the selected colours"><div class="pv-nav"><span>Microeconomics</span><span class="on">Macroeconomics</span><span>Past papers</span></div>
  <div class="pv-body"><div class="kk"><span class="level solid">AS</span><span class="level a2">A2</span><span class="kicker">Theme 2</span></div><h4>2.3 Aggregate demand and supply</h4>
  <div class="pv-row"><span class="pv-btn p">Continue studying</span><span class="pv-btn s">Evaluation</span><span class="pv-btn o">Mark scheme</span></div>
  <div class="bar-prog pv-prog"><i style="width:62%"></i></div><span class="pv-link">Aggregate demand</span></div></div></div></div></div>`},
 init(){const root=$('.set');if(!root)return;
  const syncMode=()=>root.querySelectorAll('[data-mode]').forEach(x=>{const on=x.dataset.mode==P.get().mode;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
  root.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>P.set({mode:b.dataset.mode}));P.on(syncMode);
  $('[data-reset]',root).onclick=()=>P.reset();
  root.querySelectorAll('[data-pick]').forEach(box=>{const key=box.dataset.pick,wheel=$('.wheel',box),cv=$('canvas',wheel),dot=$('i',wheel),hexIn=$('[data-hex]',box),L=$('[data-l]',box),sw=$('.sw',box),note=$('[data-contrast]',box);
   let st=hex2hsl(P.get()[key]),drawnL=-1;const ctx=cv.getContext('2d');
   function drawWheel(){const l=Math.round(st.l);if(l==drawnL)return;drawnL=l;const n=cv.width,img=ctx.createImageData(n,n),R=n/2;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){const dx=x-R+.5,dy=y-R+.5,r=Math.hypot(dx,dy),i=(y*n+x)*4;if(r>R){img.data[i+3]=0;continue}
     const h=(Math.atan2(dy,dx)*180/Math.PI+360)%360,c=hsl2hex(h,r/R*100,l);img.data[i]=parseInt(c.slice(1,3),16);img.data[i+1]=parseInt(c.slice(3,5),16);img.data[i+2]=parseInt(c.slice(5,7),16);img.data[i+3]=255}
    ctx.putImageData(img,0,0)}
   function show(fromInput){const x=hsl2hex(st.h,st.s,st.l);drawWheel();
    const a=st.h*Math.PI/180,r=st.s/100*50;dot.style.left=50+r*Math.cos(a)+'%';dot.style.top=50+r*Math.sin(a)+'%';dot.style.background=x;
    L.value=Math.round(st.l);L.style.setProperty('--cur',x);sw.style.background=x;if(!fromInput)hexIn.value=x;
    const lu=P.luminance(x),cw=1.05/(lu+.05),cd=(lu+.05)/.056;note.textContent=`Text on this colour: ${cw>=cd||lu<=.36?'white':'dark'}, contrast ${(lu>.36?cd:cw).toFixed(1)}:1`;
    return x}
   let mine=0;const set=o=>{mine=1;P.set(o);mine=0};const push=fromInput=>set({[key]:show(fromInput)});
   const at=e=>{const b=wheel.getBoundingClientRect(),dx=e.clientX-b.left-b.width/2,dy=e.clientY-b.top-b.height/2;st.h=(Math.atan2(dy,dx)*180/Math.PI+360)%360;st.s=clamp(Math.hypot(dx,dy)/(b.width/2)*100,0,100);push()};
   wheel.addEventListener('pointerdown',e=>{wheel.setPointerCapture(e.pointerId);at(e)});
   wheel.addEventListener('pointermove',e=>{if(wheel.hasPointerCapture(e.pointerId))at(e)});
   wheel.addEventListener('keydown',e=>{const k=e.key,step=e.shiftKey?10:2;let ok=1;
    if(k=='ArrowLeft')st.h=(st.h-step+360)%360;else if(k=='ArrowRight')st.h=(st.h+step)%360;else if(k=='ArrowUp')st.s=clamp(st.s+step,0,100);else if(k=='ArrowDown')st.s=clamp(st.s-step,0,100);else ok=0;
    if(ok){e.preventDefault();push()}});
   L.oninput=()=>{st.l=+L.value;push()};
   hexIn.oninput=()=>{let v=hexIn.value.trim();if(v[0]!='#')v='#'+v;if(/^#[0-9a-f]{6}$/i.test(v)){st=hex2hsl(v);set({[key]:v});show(true)}};
   $('[data-default]',box).onclick=()=>{set({[key]:P.defaults[key]});st=hex2hsl(P.defaults[key]);show()};
   P.on(()=>{if(mine)return;const cur=P.get()[key];if(cur!=hsl2hex(st.h,st.s,st.l)){st=hex2hsl(cur);if(document.body.contains(wheel))show()}});
   show()})}};
})();
