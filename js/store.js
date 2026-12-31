// Progress store (localStorage). rating: 0 unrated,1 weak,2 developing,3 confident
(function(){const K='econA.v1';let s;try{s=JSON.parse(localStorage.getItem(K))||{}}catch(e){s={}}
s.rating=s.rating||{};s.visited=s.visited||[];s.flash=s.flash||{};s.plans=s.plans||{};
const save=()=>{try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}};
window.ECON_STORE={
 rating:k=>s.rating[k]||0,setRating(k,v){s.rating[k]=v;save()},
 visit(code){s.visited=[code].concat(s.visited.filter(x=>x!==code)).slice(0,8);save()},visited:()=>s.visited,
 plan:k=>s.plans[k]||'',setPlan(k,v){s.plans[k]=v;save()},
 weak(){return Object.keys(s.rating).filter(k=>s.rating[k]===1)},
 reset(){s={rating:{},visited:[],flash:{},plans:{}};save()},
 export:()=>JSON.stringify(s),import(t){s=JSON.parse(t);save()}};})();
