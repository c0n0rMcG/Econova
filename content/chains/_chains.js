// Step-by-step chains of analysis. Each one sits just under a section's opening definition (or first diagram).
// Text format: "a|Title" starts a chain for section a, each following line is a link, a line starting "=" is the evaluation.
window.CHAINS=(code,text)=>{const c=ECON_CONTENT[code];if(!c){console.error('CHAINS: no chapter '+code);return}
 const by={};let cur;for(const l of text.trim().split('\n')){const m=/^([a-z])\|(.+)/.exec(l);
  if(m)(by[m[1]]=by[m[1]]||[]).push(cur={t:m[2],s:[],e:''});else if(l[0]=='=')cur.e=l.slice(1);else if(l.trim())cur.s.push(l)}
 for(const [k,list] of Object.entries(by)){const a=c.article,i=a.indexOf('data-req="'+k+'"');if(i<0){console.error('CHAINS: no section '+code+k);continue}
  const from=a.indexOf('</h2>',i)+5,next=a.indexOf('<h2 data-req',from),sec=a.slice(from,next<0?a.length:a.lastIndexOf('<',next));
  const dg=/^[\s\S]*?(<div data-dg="[^"]*"><\/div>\s*)+/.exec(sec),p=sec.indexOf('</p>');
  let n=dg&&dg[0].length<2500&&!/<h[34]/.test(dg[0])?dg[0].length:p<0?0:p+4;
  const more=/^(\s*(<ul>[\s\S]*?<\/ul>|<div data-dg="[^"]*"><\/div>))+/.exec(sec.slice(n));if(more)n+=more[0].length;
  const html=`<aside class="chains"><p class="chains-head">Chain${list.length>1?'s':''} of analysis</p>${list.map(x=>`<p class="chain-title">${x.t}</p><ol>${x.s.map(s=>`<li>${s}</li>`).join('')}</ol>${x.e?`<p class="chain-eval"><b>But it depends:</b> ${x.e}</p>`:''}`).join('')}</aside>`;
  c.article=a.slice(0,from+n)+html+a.slice(from+n)}};
