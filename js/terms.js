// Glossary terms inside the teaching: the first mention of each term on a topic page opens its definition in place.
(function(){
let anchor;const pop=document.createElement('div');pop.id='pop';pop.popover='auto';document.body.appendChild(pop);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rx=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const forms=[];ECON_GLOSSARY.forEach(g=>{const m=g.term.match(/^(.*?)(?: \((\w+)\))?$/);[m[1],m[2]].filter(Boolean).forEach(n=>forms.push({g,n}))});
forms.sort((a,b)=>b.n.length-a.n.length);
const find=new RegExp('\\b('+forms.map(f=>rx(f.n)).join('|')+')(s|es)?\\b','i');
function link(){const art=document.querySelector('.article');if(!art||art.dataset.terms)return;art.dataset.terms=1;const used=new Set;
 const walk=document.createTreeWalker(art,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('a,button,h1,h2,h3,h4,summary,svg,figure,.dgbox')||!n.parentElement.closest('p,li,td')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
 const nodes=[];while(walk.nextNode())nodes.push(walk.currentNode);
 for(let node of nodes){let m,from=0;
  while(node&&(m=find.exec(node.data.slice(from)))){const f=forms.find(f=>f.n.toLowerCase()==m[1].toLowerCase()),at=from+m.index;
   if(!f||used.has(f.g)){from=at+m[0].length;continue}
   used.add(f.g);const hit=node.splitText(at),rest=hit.splitText(m[0].length),b=document.createElement('button');b.type='button';b.className='term';b.textContent=hit.data;
   b.onclick=()=>{const g=f.g;pop.innerHTML=`<div class="gl-head"><span>Glossary</span><button type="button" popovertarget="pop" popovertargetaction="hide" aria-label="Close definition"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><h3 class="gl-term">${esc(g.term)}</h3><p class="gl-def">${esc(g.def)}</p>${g.formula?`<div class="gl-sec formula"><h4>Formula</h4><p>${esc(g.formula)}</p></div>`:''}<div class="gl-sec"><h4>In plain English</h4><p>${esc(g.explain)}</p></div><div class="gl-sec"><h4>Example</h4><p>${esc(g.example)}</p></div><p class="gl-foot"><a href="#/glossary/${encodeURIComponent(g.term)}">Open the full glossary entry →</a></p>`;anchor=b;pop.showPopover();place()};
   hit.replaceWith(b);node=rest;from=0}
 }}
// sits just below the term (above it when there is no room); on phones the CSS turns it into a bottom sheet
function place(){if(!anchor||!anchor.isConnected||innerWidth<=600){pop.style.left=pop.style.top='';return}
 const r=anchor.getClientRects()[0]||anchor.getBoundingClientRect(),w=pop.offsetWidth,h=pop.offsetHeight;
 let top=r.bottom+8;if(top+h>innerHeight-12)top=r.top-h-8>12?r.top-h-8:Math.max(12,innerHeight-h-12);
 pop.style.left=Math.min(Math.max(12,r.left),innerWidth-w-12)+'px';pop.style.top=top+'px'}
addEventListener('scroll',()=>{if(pop.matches(':popover-open'))place()},{passive:true});addEventListener('resize',()=>{if(pop.matches(':popover-open'))place()});
addEventListener('hashchange',()=>{if(pop.matches(':popover-open'))pop.hidePopover()});
new MutationObserver(link).observe(document.getElementById('app'),{childList:true});link();
})();
