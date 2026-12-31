// Long-form chapters. A(code, html, checks): headings carrying data-req="x" mark where specification requirement x is taught;
// <h4 class="ev"> headings are evaluation arguments (listed in the tracker); <div data-dg="id"> places a diagram.
window.ECON_CONTENT=window.ECON_CONTENT||{};
window.A=(code,html,checks)=>{ECON_CONTENT[code]={article:html,checks:checks||[],
 sections:[...html.matchAll(/data-req="(\w)"/g)].map(m=>({req:m[1]})),
 eval:[...html.matchAll(/<h4 class="ev">(.*?)<\/h4>/g)].map(m=>({arg:m[1]}))}};
