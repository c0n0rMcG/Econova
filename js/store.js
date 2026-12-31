// Progress and exam dates. Kept in localStorage; js/account.js copies `data` to the signed-in account.
// data[key] = [value, time changed]. Keys: c:3.4 or c:3.4.1 (confidence 0-3), d:p1|p2|p3|micro|macro (date), n:micro|macro (test note).
(function(){const K='econA.v1';let s,listener=()=>{};
const blank=()=>({data:{},owner:'',visited:[],rating:{},flash:{},plans:{}});
const load=o=>Object.assign(blank(),o);
try{s=load(JSON.parse(localStorage.getItem(K)))}catch(e){s=blank()}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}};
const get=k=>s.data[k]?s.data[k][0]:'';
const set=(k,v,t=Date.now())=>{s.data[k]=[v,t];save();listener({[k]:s.data[k]})};
// ratings used to be kept per specification requirement (3.4.1.a): average them into the sub-topic once
const sum={};for(const [k,v] of Object.entries(s.rating)){if(!v)continue;const c=k.split('.').slice(0,3).join('.');(sum[c]=sum[c]||[]).push(v)}
for(const [c,l] of Object.entries(sum))if(!s.data['c:'+c])s.data['c:'+c]=[Math.round(l.reduce((a,b)=>a+b)/l.length),1];
if(Object.keys(sum).length){s.rating={};save()}
window.ECON_STORE={get,set,
 conf:k=>+get('c:'+k)||0,
 // a sub-topic with no rating of its own takes its topic's rating
 rating(k){const p=k.split('.');return this.conf(p.slice(0,3).join('.'))||this.conf(p.slice(0,2).join('.'))},
 weak:()=>Object.keys(s.data).filter(k=>k[0]=='c'&&s.data[k][0]==1).map(k=>k.slice(2)).sort(),
 visit(code){s.visited=[code].concat(s.visited.filter(x=>x!==code)).slice(0,8);save()},visited:()=>s.visited,
 reset(){const t=Date.now(),ch={};for(const k in s.data)if(k[0]=='c')ch[k]=s.data[k]=[0,t];s.visited=[];s.rating={};save();listener(ch)},
 export:()=>JSON.stringify(s),
 import(t){const o=load(JSON.parse(t)),now=Date.now();for(const k in o.data)o.data[k]=[o.data[k][0],now];o.owner=s.owner;s=o;save();listener(s.data)},
 // syncing
 onChange:f=>listener=f,owner:()=>s.owner,
 claim(uid){if(s.owner&&s.owner!==uid)s=blank();s.owner=uid;save()},
 // takes the newer of each entry; returns what this device has that the account lacks
 merge(remote){const ahead={};for(const k in remote)if(!s.data[k]||remote[k][1]>=s.data[k][1])s.data[k]=remote[k];
  for(const k in s.data)if(!remote[k]||s.data[k][1]>remote[k][1])ahead[k]=s.data[k];save();return ahead},
 clear(){s=blank();save()}};})();
