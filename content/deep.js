// Extends a chapter section: the added text goes before that section's first evaluation argument (and any heading
// introducing it), or at the end of the section, never past the next section or exam box.
window.DEEP=(code,parts)=>{const c=ECON_CONTENT[code];if(!c){console.error('DEEP: no chapter '+code);return}
 for(const [k,html] of Object.entries(parts)){const a=c.article,i=a.indexOf('data-req="'+k+'"');if(i<0){console.error('DEEP: no section '+code+k);continue}
  const ends=['<h2 data-req','<div class="exam"'].map(m=>a.indexOf(m,i+10)).filter(x=>x>0);
  let j=ends.length?Math.min(...ends.map(x=>a.lastIndexOf('<',x))):a.length;
  const e=a.indexOf('<h4 class="ev">',i);
  if(e>0&&e<j){const h=a.slice(0,e).match(/<h3>[^<]*<\/h3>\s*$/);j=h?h.index:e}
  c.article=a.slice(0,j)+html+'\n'+a.slice(j);
  c.eval=[...c.article.matchAll(/<h4 class="ev">(.*?)<\/h4>/g)].map(m=>({arg:m[1]}))}};
