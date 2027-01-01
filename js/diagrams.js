// Diagram engine. STATIC ONLY (permanent rule): every diagram renders fully constructed, all curves visible,
// no animation, no transitions, no controls. Several scenarios = several separate figures.
window.ECON_ENGINES={};
// Generic data-driven diagram engine. def.draw(scenarioIndex) -> {x,y,c:[curves],a:[areas],p:[points],t:[texts]}
window.ECON_DG=(function(){
 const B='#1d4ed8',R='#b91c1c',K='#222',G='#0f766e',A='#b45309',P='#7e22ce';
 const L=(x1,y1,x2,y2,l,c,o)=>Object.assign({d:[[x1,y1],[x2,y2]],l,c:c||K},o);
 const C=(d,l,c,o)=>Object.assign({d,l,c:c||K},o);
 const F=(fn,a,b,l,c,o)=>{const d=[];for(let i=0;i<=30;i++){const x=a+(b-a)*i/30;d.push([x,fn(x)])}return C(d,l,c,o)};
 const Ar=(p,f,l,o)=>Object.assign({p,f,l},o);
 const Pt=(x,y,xl,yl,o)=>Object.assign({x,y,xl,yl},o);
 const T=(x,y,t,o)=>Object.assign({x,y,t},o);
 return{L,C,F,Ar,Pt,T,B,R,K,G,A,P,defs:{}};
})();
ECON_ENGINES.plot=function(el,def){
 const d=ECON_DG.defs[def.id],W=620,H=400,m={l:62,r:132,t:24,b:52};
 const X=x=>m.l+x/100*(W-m.l-m.r),Y=y=>H-m.b-y/100*(H-m.t-m.b);
 const txt=(x,y,t,o)=>`<text x="${x}" y="${y}" font-size="${o&&o.sz||14}" ${o&&o.b?'font-weight="700"':''} fill="${o&&o.c||'#222'}" text-anchor="${o&&o.a||'start'}">${t}</text>`;
 function svg(i,name){const g=d.draw(i);
  let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${(def.title+(name?': '+name:'')).replace(/"/g,'')} diagram">`+(g.noaxes?'':`<path d="M${m.l} ${m.t}V${H-m.b}H${W-m.r}" fill="none" stroke="#222" stroke-width="2.6"/>`+(g.y.length>13?txt(6,m.t-8,g.y,{b:1}):txt(m.l,m.t-8,g.y,{a:'middle',b:1}))+txt(W-m.r,H-m.b+38,g.x,{a:'end',b:1}));
  (g.a||[]).forEach(a=>{s+=`<polygon points="${a.p.map(q=>X(q[0])+','+Y(q[1])).join(' ')}" fill="${a.f}" opacity=".28"/>`;if(a.l){const cx=a.p.reduce((n,q)=>n+q[0],0)/a.p.length,cy=a.p.reduce((n,q)=>n+q[1],0)/a.p.length;s+=txt(X(a.lx??cx),Y(a.ly??cy)+4,a.l,{a:'middle',sz:12,b:1})}});
  (g.c||[]).forEach(c=>{s+=`<polyline fill="none" stroke="${c.c}" stroke-width="${c.w||3}" ${c.dash?'stroke-dasharray="6 5"':''} points="${c.d.map(q=>X(q[0])+','+Y(q[1])).join(' ')}"/>`;
   if(c.l){const q=c.lp||c.d[c.d.length-1];s+=txt(X(q[0])+4,Y(q[1])-4,c.l,{c:c.c,b:1})}});
  (g.p||[]).forEach(p=>{const x=X(p.x),y=Y(p.y);if(p.yl!=null)s+=`<path d="M${m.l} ${y}H${x}" stroke="#555" stroke-width="1.4" stroke-dasharray="5 4" fill="none"/>`;if(p.xl!=null)s+=`<path d="M${x} ${y}V${H-m.b}" stroke="#555" stroke-width="1.4" stroke-dasharray="5 4" fill="none"/>`;
   if(!p.nodot)s+=`<circle cx="${x}" cy="${y}" r="4.5" fill="#111"/>`;if(p.yl)s+=txt(m.l-7,y+4,p.yl,{a:'end'});if(p.xl)s+=txt(x,H-m.b+17,p.xl,{a:'middle'});if(p.l)s+=txt(x+7,y-7,p.l,{b:1})});
  (g.t||[]).forEach(t=>s+=txt(X(t.x),Y(t.y),t.t,{a:t.a||'middle',c:t.c,b:t.b,sz:t.sz}));
  return s+'</svg>'}
 el.innerHTML=(d.scen||['']).map((name,i)=>{const n=Array.isArray(d.note)?d.note[i]:(i?'':d.note);
  return `<figure class="diagram">${name?`<figcaption><b>${name}</b></figcaption>`:''}${svg(i,name)}${n?`<p class="small mute">${n}</p>`:''}</figure>`}).join('');
};
