// In-site paper viewer: renders the PDF pages into a scrolling pane with PDF.js (assets/pdfjs), loaded only when a paper is opened.
// It tracks the real scroll position (page number plus how far down that page) for every document, so switching between a
// question paper and its mark scheme, changing zoom, or coming back later restores the reader's place.
window.ECON_VIEWER=(function(){
let lib,run=0,doc,seen,cur,last,raf,timer;
const base=new URL('assets/pdfjs/',document.baseURI).href,SK='econova.pdfpos';
let pos={};try{pos=JSON.parse(sessionStorage.getItem(SK)||'{}')}catch(e){}
const persist=()=>{clearTimeout(timer);timer=setTimeout(()=>{try{sessionStorage.setItem(SK,JSON.stringify(pos))}catch(e){}},300)};
const load=()=>lib||(lib=import(base+'pdf.min.mjs').then(m=>{m.GlobalWorkerOptions.workerSrc=base+'pdf.worker.min.mjs';return m}));
// page under the top edge of the pane and the fraction of that page already scrolled past
function locate(box){const pg=box.children,y=box.scrollTop+6;if(!pg.length)return null;let i=0;while(i<pg.length-1&&pg[i+1].offsetTop<=y)i++;
 const el=pg[i];return{page:i+1,frac:Math.min(1,Math.max(0,(y-el.offsetTop)/(el.offsetHeight||1)))}}
function track(){if(!cur||!cur.ready||!cur.box.isConnected)return;const p=locate(cur.box);if(!p)return;pos[cur.key]=p;persist();
 const n=document.getElementById('pgind');if(n)n.textContent='Page '+p.page+' of '+cur.box.children.length}
function stop(){run++;if(cur&&cur.ready){track();last={group:cur.group,key:cur.key};clearTimeout(timer);try{sessionStorage.setItem(SK,JSON.stringify(pos))}catch(e){}}
 if(cur)cur.box.removeEventListener('scroll',cur.onscroll);cur=null;if(seen)seen.disconnect();if(doc)doc.destroy();doc=seen=null}
// opt.key identifies this document, opt.group ties a question paper to its mark scheme
async function open(box,url,zoom,opt){
 stop();const me=run;opt=opt||{};const key=opt.key||url,group=opt.group||key;box.textContent='Loading the paper…';
 try{
  const pdfjs=await load(),task=pdfjs.getDocument({url,standardFontDataUrl:base+'standard_fonts/',wasmUrl:base+'wasm/'});
  const d=await task.promise;if(me!=run){task.destroy();return}
  doc=task;const first=await d.getPage(1),v=first.getViewport({scale:1});if(me!=run)return;
  box.textContent='';
  const count=document.getElementById('pdfn');if(count)count.textContent=d.numPages+' pages';
  seen=new IntersectionObserver(es=>es.forEach(async e=>{const el=e.target;try{
   if(!e.isIntersecting){el.textContent='';el.dataset.on='';return}
   if(el.dataset.on)return;el.dataset.on='1';
   const page=await d.getPage(+el.dataset.n),vp=page.getViewport({scale:1}),dpr=Math.min(devicePixelRatio||1,2),s=el.clientWidth/vp.width*dpr,view=page.getViewport({scale:s});
   const c=document.createElement('canvas');c.width=view.width;c.height=view.height;c.setAttribute('role','img');c.setAttribute('aria-label','Page '+el.dataset.n);
   await page.render({canvasContext:c.getContext('2d'),canvas:c,viewport:view}).promise;
   if(me==run&&el.dataset.on){el.textContent='';el.appendChild(c)}
   }catch(err){if(me==run)throw err}}),{root:box,rootMargin:'900px 0px'});
  const els=[];
  for(let n=1;n<=d.numPages;n++){const el=document.createElement('div');el.className='pdfpage';el.dataset.n=n;el.style.aspectRatio=v.width+'/'+v.height;el.style.width='calc(min(100%, 900px) * '+zoom+')';box.appendChild(el);els.push(el)}
  // where to start: this document's own saved place; otherwise the place the reader just left in its partner document
  const from=pos[key]||(last&&last.group==group&&last.key!=key?pos[last.key]:null);
  cur={box,key,group,ready:false,onscroll:()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;track()})}};
  if(from){const el=els[Math.min(Math.max(from.page,1),els.length)-1];box.scrollTop=Math.max(0,el.offsetTop+from.frac*el.offsetHeight-6)}
  cur.ready=true;box.addEventListener('scroll',cur.onscroll,{passive:true});track();
  els.forEach(el=>seen.observe(el));
 }catch(e){if(me!=run)return;box.innerHTML='';const p=document.createElement('p');p.textContent='The viewer could not open this paper here. ';const a=document.createElement('a');a.href=url;a.textContent='Open the PDF directly';p.appendChild(a);box.appendChild(p)}
}
addEventListener('pagehide',()=>{if(cur)stop()});
return{open,stop,positions:()=>pos};
})();
