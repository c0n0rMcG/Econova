// In-site paper viewer: renders the PDF pages into a scrolling pane with PDF.js (assets/pdfjs), loaded only when a paper is opened.
window.ECON_VIEWER=(function(){
let lib,run=0,doc,seen;
const base=new URL('assets/pdfjs/',document.baseURI).href;
const load=()=>lib||(lib=import(base+'pdf.min.mjs').then(m=>{m.GlobalWorkerOptions.workerSrc=base+'pdf.worker.min.mjs';return m}));
function stop(){run++;if(seen)seen.disconnect();if(doc)doc.destroy();doc=seen=null}
async function open(box,url,zoom){
 stop();const me=run;box.textContent='Loading the paper…';
 try{
  const pdfjs=await load(),task=pdfjs.getDocument({url,standardFontDataUrl:base+'standard_fonts/',wasmUrl:base+'wasm/'});
  const d=await task.promise;if(me!=run){task.destroy();return}
  doc=task;const first=await d.getPage(1),v=first.getViewport({scale:1});
  box.textContent='';
  const count=document.getElementById('pdfn');if(count)count.textContent=d.numPages+' pages';
  // draw a page only when it is near the screen, and free it again when it is far away
  seen=new IntersectionObserver(es=>es.forEach(async e=>{const el=e.target;
   if(!e.isIntersecting){el.textContent='';el.dataset.on='';return}
   if(el.dataset.on)return;el.dataset.on='1';
   const page=await d.getPage(+el.dataset.n),vp=page.getViewport({scale:1}),dpr=Math.min(devicePixelRatio||1,2),s=el.clientWidth/vp.width*dpr,view=page.getViewport({scale:s});
   const c=document.createElement('canvas');c.width=view.width;c.height=view.height;c.setAttribute('role','img');c.setAttribute('aria-label','Page '+el.dataset.n);
   el.style.aspectRatio=vp.width+'/'+vp.height;
   await page.render({canvasContext:c.getContext('2d'),canvas:c,viewport:view}).promise;
   if(me==run&&el.dataset.on){el.textContent='';el.appendChild(c)}}),{root:box,rootMargin:'900px 0px'});
  for(let n=1;n<=d.numPages;n++){const el=document.createElement('div');el.className='pdfpage';el.dataset.n=n;el.style.aspectRatio=v.width+'/'+v.height;el.style.width='calc(min(100%, 900px) * '+zoom+')';box.appendChild(el);seen.observe(el)}
 }catch(e){if(me!=run)return;box.innerHTML='';const p=document.createElement('p');p.textContent='The viewer could not open this paper here. ';const a=document.createElement('a');a.href=url;a.textContent='Open the PDF directly';p.appendChild(a);box.appendChild(p)}
}
return{open,stop};
})();
