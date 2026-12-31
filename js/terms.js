// Glossary terms inside the teaching: the first mention of each term on a topic page opens its definition in place.
(function(){
const pop=document.createElement('div');pop.id='pop';pop.popover='auto';document.body.appendChild(pop);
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
   b.onclick=()=>{const g=f.g;pop.innerHTML=`<b>${esc(g.term)}</b><p>${esc(g.def)}</p>${g.formula?`<p><b>Formula:</b> ${esc(g.formula)}</p>`:''}<p class="small">${esc(g.explain)} <i>Example:</i> ${esc(g.example)}</p><p class="small"><a href="#/glossary/${encodeURIComponent(g.term)}">Full glossary entry</a></p><button type="button" popovertarget="pop" popovertargetaction="hide">Close</button>`;pop.showPopover()};
   hit.replaceWith(b);node=rest;from=0}
 }}
addEventListener('hashchange',()=>{if(pop.matches(':popover-open'))pop.hidePopover()});
new MutationObserver(link).observe(document.getElementById('app'),{childList:true});link();
})();
