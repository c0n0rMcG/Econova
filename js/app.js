(function(){
const C=ECON_CONFIG,SP=ECON_SPEC,ST=ECON_STORE,$=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const subs=SP.subtopics,byCode=Object.fromEntries(subs.map(s=>[s.code,s]));
const reqs=subs.flatMap(s=>s.items.map(i=>({...i,code:s.code,theme:s.theme,topic:s.topic,title:s.title})));
const CONTENT=window.ECON_CONTENT||{};
reqs.forEach(r=>{const c=CONTENT[r.code];if(!c||!c.sections.some(x=>x.req===r.id))return;r.status=Math.max(r.status,2);r.written=true;
 r.diagrams=ECON_DIAGRAMS.filter(d=>d.specs.includes(r.code)&&d.engine).map(d=>d.id);r.defs=ECON_GLOSSARY.filter(g=>g.specs.includes(r.code)).map(g=>g.term);
 r.questions=((window.ECON_QUESTIONS||{})[r.code]||[]).map(q=>q.source);r.eval=(c.eval||[]).map(e=>e.arg)});
const tcol=t=>`style="--c:var(--t${t})"`;
const pct=(a,b)=>b?Math.round(100*a/b):0;
const bar=(p,t)=>`<div class="bar-prog" ${t?tcol(t):''}><i style="width:${p}%"></i></div>`;
const topicsOf=t=>Object.keys(SP.topics).filter(k=>k[0]==t);
const cov=list=>{const n=list.length,c=[0,0,0,0,0];list.forEach(r=>c[r.status]++);return{n,c,written:list.filter(r=>r.status>=1).length,done:c[4]}};
const rated=list=>pct(list.filter(r=>ST.rating(r.key)>=2).length,list.length);

const AREAS={micro:{name:'Microeconomics',themes:[1,3],blurb:'How individual markets, firms and workers behave, why markets fail and what governments can do about it.'},
 macro:{name:'Macroeconomics',themes:[2,4],blurb:'How whole economies perform: growth, inflation, jobs, policy, trade, development and finance.'}};
const yr=t=>+t<3?'AS':'A2';
const areaOf=t=>AREAS.micro.themes.includes(+t)?'micro':'macro';
const TDESC={1:'How markets allocate resources through demand, supply and prices, how consumers behave, why markets fail and how governments intervene.',
 2:'The main measures of UK economic performance, aggregate demand and supply, growth, and the policies used to meet macroeconomic objectives.',
 3:'How firms grow, what they aim for, their costs and revenues, market structures, the labour market and government intervention.',
 4:'Globalisation, trade, the balance of payments, exchange rates, poverty, development, the financial sector and the role of the state.'};
const ICON={papers:'<path d="M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h6"/>',diagrams:'<path d="M4 4v16h16M7 8l10 8M7 16l10-8"/>',glossary:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11"/>',practice:'<path d="M9 11l3 3 8-8M20 12v7H4V5h11"/>',revise:'<path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5"/>',exam:'<path d="M12 3l9 4-9 4-9-4zM7 10v5c3 2 7 2 10 0v-5"/>',evaluation:'<path d="M12 4v16M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0zM19 7l-3 7a3.5 3.5 0 0 0 6 0zM8 20h8"/>',calcs:'<path d="M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>',examples:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',connections:'<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="9" r="2.5"/><circle cx="9" cy="18" r="2.5"/><path d="M8.3 7l7.4 1.5M7 8.5l1.5 7M16 11l-5.5 5.5"/>',tracker:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>'};
const icon=n=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const RES=[['papers','Past papers','Papers and mark schemes, 2017 to 2025'],['diagrams','Diagrams','Every graph, explained'],['glossary','Glossary','Definitions A to Z'],['practice','Practice questions','Questions and knowledge checks'],['revise','Revision tools','Flashcards and weak areas'],['exam','Exam preparation','Papers and technique'],['evaluation','Evaluation','Ideas for top marks'],['calcs','Calculations','Maths skills worked'],['examples','Examples','Real-world cases'],['connections','Connections','Links across themes'],['tracker','My tracker','Rate your confidence']];

const TABS=['papers','diagrams','glossary'];
function nav(a,b){$('#acct').classList.toggle('on',a=='account');$('#setl').classList.toggle('on',a=='settings');const theme=a=='theme'?+b:a=='spec'&&byCode[b]?byCode[b].theme:0,area=AREAS[a]?a:theme?areaOf(theme):'';
 const tab=a=='paper'?'papers':a=='diagram'?'diagrams':a;
 const rest=RES.filter(x=>!TABS.includes(x[0]));
 const drop=(label,on,items,wide)=>`<div class="drop"><button type="button" class="${on?'on':''}" aria-expanded="false">${label}</button><div class="menu${wide?' wide':''}">${items}</div></div>`;
 return '<label class="navsearch"><span class="sr">Search the site</span><input id="q2" type="search" placeholder="Search" aria-label="Search"></label>'+Object.entries(AREAS).map(([k,x])=>drop(x.name,area==k,x.themes.map(t=>`<a href="#/theme/${t}" class="${theme==t?'on':''}">Theme ${t} · ${yr(t)}<small>${esc(SP.themes[t])}</small></a>`).join(''))).join('')
 +TABS.map(h=>`<a href="#/${h}" class="${tab==h?'on':''}">${RES.find(x=>x[0]==h)[1]}</a>`).join('')
 +drop('Resources',rest.some(x=>x[0]==a),rest.map(([h,t,d])=>`<a href="#/${h}" class="${a==h?'on':''}">${t}<small>${d}</small></a>`).join(''),1)}

// breadcrumb trail with a button back to the parent page
function trail(a,b){if(!a)return '';let p=[['#/','Home']],here;
 const area=t=>p.push(['#/'+areaOf(t),AREAS[areaOf(t)].name]),theme=t=>{area(t);p.push(['#/theme/'+t,'Theme '+t])};
 if(AREAS[a])here=AREAS[a].name;
 else if(a=='theme'){area(b);here='Theme '+b}
 else if(a=='spec'&&byCode[b]){const s=byCode[b];theme(s.theme);p.push([`#/theme/${s.theme}/${s.topic}`,`${s.topic} ${SP.topics[s.topic]}`]);here=b}
 else if(a=='papers'&&b){p.push(['#/papers','Past papers']);here=b=='questions'?'Find a question':b.replace('-',' Paper ')}
 else if(a=='paper'){p.push(['#/papers','Past papers']);here=b.replace('-',' Paper ')}
 else if(a=='diagram'){p.push(['#/diagrams','Diagrams']);here=(ECON_DIAGRAMS.find(x=>x.id==b)||{}).title||'Diagram'}
 else here=a=='search'?'Search':a=='account'?'Account':a=='settings'?'Settings':(RES.find(x=>x[0]==a)||[0,'Page'])[1];
 const up=p[p.length-1];
 return `<nav class="trail" aria-label="Breadcrumb"><a class="back" href="${up[0]}">← Back to ${esc(up[1])}</a><ol>${p.map(([h,t])=>`<li><a href="${h}">${esc(t)}</a></li>`).join('')}<li aria-current="page">${esc(here)}</li></ol></nav>`}

const PQ=window.ECON_PAPERS||[],YEARS=[...new Set(PQ.map(q=>q.y))],PNAME={1:'Markets and business behaviour',2:'The national and global economy',3:'Microeconomics and macroeconomics'};
const pdf=(y,p,ms)=>`<a class="pill" href="#/paper/${y}-${p}${ms?'/ms':''}">${ms?'Mark scheme':'Question paper'}</a>`;
const pdfFile=(y,p,ms)=>`assets/papers/${y}-p${p}${ms?'-ms':''}.pdf`;
const pts=l=>`<ul>${l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
const pqCard=q=>`<details class="pq" data-y="${q.y}" data-p="${q.p}" data-m="${q.m}"><summary><span class="pqmeta"><span class="marks">${q.m} marks</span>${q.y} · Paper ${q.p} · Q${q.n}</span><span class="pqq">${esc(q.q)}</span></summary><div class="pqbody">${q.b.length?`<h4>${q.e.length?'Points the mark scheme credits':'Mark scheme points'}</h4>${pts(q.b)}`:''}${q.e.length?`<h4>Evaluation points</h4>${pts(q.e)}`:''}${q.b.length||q.e.length?'':'<p class="mute">This answer is a diagram or calculation: see the mark scheme.</p>'}<p class="small mute">Indicative content, not a full or model answer. Check any figure or diagram in the paper itself.</p><div class="pills">${pdf(q.y,q.p)}${pdf(q.y,q.p,1)}${q.c.map(c=>`<a class="pill code" href="#/spec/${c}">${c} ${esc(byCode[c].title)}</a>`).join('')}</div></div></details>`;
const seg=(name,label,opts)=>`<div class="seg" role="group" aria-label="${label}" data-f="${name}"><button type="button" class="on" data-v="">All ${label.toLowerCase()}</button>${opts.map(([v,t])=>`<button type="button" data-v="${v}">${t}</button>`).join('')}</div>`;
const V={};
const weakLink=k=>{const x=byCode[k];return `<div class="small"><a href="${x?'#/spec/'+k:`#/theme/${k[0]}/${k}`}">${k} ${esc(x?x.title:SP.topics[k]||'')}</a></div>`};
const PAPERS=[['p1','Paper 1','Microeconomics'],['p2','Paper 2','Macroeconomics'],['p3','Paper 3','Micro & Macro']];
const examTime=d=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(d||'');return m?new Date(+m[1],m[2]-1,+m[3],9):null};
const niceDate=d=>examTime(d).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'long',year:'numeric'});
// counts down to 9am on the chosen day
function countHtml(d,secs){const at=examTime(d),left=at-Date.now();
 if(left<=0)return `<span class="cdnow">${at.toDateString()==new Date().toDateString()?'Today. Good luck!':'This date has passed'}</span>`;
 const u=[[Math.floor(left/864e5),'days'],[Math.floor(left/36e5)%24,'hours'],[Math.floor(left/6e4)%60,'mins']];if(secs)u.push([Math.floor(left/1e3)%60,'secs']);
 return u.map(([n,t])=>`<span><b>${n}</b><small>${t}</small></span>`).join('')}
const counter=(d,secs)=>`<div class="cd" role="timer" data-count="${d}" data-secs="${secs?1:''}">${countHtml(d,secs)}</div>`;
setInterval(()=>document.querySelectorAll('[data-count]').forEach(el=>el.innerHTML=countHtml(el.dataset.count,el.dataset.secs)),1000);
const finals=()=>{const l=PAPERS.filter(([k])=>examTime(ST.get('d:'+k)));
 return l.length?`<section class="finals" aria-label="Countdown to your A-Level papers">${l.map(([k,p,n])=>`<div class="card final ${k}"><span class="kicker">${p}</span><h2>${n}</h2>${counter(ST.get('d:'+k),1)}<p class="small mute">${niceDate(ST.get('d:'+k))}</p></div>`).join('')}</section>`:'<p class="setdates"><a href="#/account">Set exam dates in Account</a></p>'};
const testCard=k=>{const d=ST.get('d:'+k),note=ST.get('n:'+k);return examTime(d)?`<div class="testcd"><b>Next ${k} test</b>${counter(d)}<span class="small mute">${niceDate(d)}</span>${note?`<span class="note">${esc(note)}</span>`:''}</div>`:''};
const dateRow=(k,label)=>`<label class="datef"><span>${label}</span><input type="date" data-key="d:${k}" value="${esc(ST.get('d:'+k))}"></label>`;
V.account=()=>{const AC=window.ECON_ACCOUNT,u=AC.user,n=tally(subs),weak=ST.weak();
 const who=u?`<h2>${esc(u.displayName||'Your account')}</h2><p class="mute">${esc(u.email)}</p><form id="nameform"><label class="datef"><span>Your name</span><input id="newname" name="newname" value="${esc(u.displayName||'')}" maxlength="40" autocomplete="name" required></label><div class="pills"><button class="pill primary">Save name</button><button type="button" class="pill" data-out>Sign out</button></div><p id="namemsg" class="small" role="status"></p></form>`
  :!AC.enabled?'<h2>Guest</h2><p class="mute">Accounts are not switched on yet. Your ratings and exam dates are saved on this device.</p>'
  :AC.failed?'<h2>Guest</h2><p class="mute">The sign-in service could not be reached. Your ratings and exam dates are saved on this device.</p>'
  :!AC.ready?'<p class="mute">Checking your account…</p>'
  :'<h2>You are browsing as a guest</h2><p class="mute">Your progress and exam dates won’t sync across devices without an account.</p><div class="pills"><button type="button" class="pill primary" data-auth="signup">Create account</button><button type="button" class="pill" data-auth="signin">Sign in</button></div>';
 return `<h1>Account</h1><div class="card">${who}${AC.status?`<p class="bad" role="status">${esc(AC.status)}</p>`:''}</div>
 <h2>Personal revision tracker</h2><div class="card">${themeBars()}<p class="small">${n[3]} sub-topics confident, ${n[2]} OK, ${n[1]} weak, ${n[0]} not rated.</p>${weak.length?`<b>Weak areas</b>${weak.slice(0,8).map(weakLink).join('')}`:''}<div class="pills"><a class="pill primary" href="#/tracker">Update my tracker</a></div></div>
 <h2>Exam dates</h2><p class="small mute">Saved as you type. Countdowns run to 9am on the day. <span id="savedmsg" role="status"></span></p>
 <div class="card"><h3>Final A-Level Economics papers</h3><div class="dates">${PAPERS.map(([k,p,t])=>dateRow(k,`${p}: ${t}`)).join('')}</div></div>
 <div class="grid">${[['micro','Microeconomics'],['macro','Macroeconomics']].map(([k,t])=>`<div class="card"><h3>${t} next test</h3>${dateRow(k,'Test date')}<label class="datef"><span>What will this test cover?</span><textarea data-key="n:${k}" rows="3" maxlength="300">${esc(ST.get('n:'+k))}</textarea></label></div>`).join('')}</div>`};
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.key;if(!k)return;ST.set(k,e.target.value);const m=$('#savedmsg');if(m)m.textContent='Saved.'});
document.addEventListener('click',e=>{const a=e.target.closest('[data-auth]');if(a)ECON_ACCOUNT.open(a.dataset.auth);if(e.target.closest('[data-out]'))ECON_ACCOUNT.signOut()});
document.addEventListener('submit',async e=>{if(e.target.id!='nameform')return;e.preventDefault();const f=e.target,m=$('#namemsg'),say=(t,ok)=>{m.textContent=t;m.className='small '+(ok?'ok':'bad')};
 if(!f.newname.value.trim())return say('Type a name.');
 say('Saving…',true);
 try{const n=await ECON_ACCOUNT.rename(f.newname.value);f.newname.value=n;f.parentNode.querySelector('h2').textContent=n;say('Name saved.',true)}catch(err){say('Could not save your name. Check your connection and try again.')}});
// redraw after data changes, without moving the page or interrupting typing
function rerender(){const el=document.activeElement;if(el&&(el.id=='newname'||el.dataset&&el.dataset.key))return;
 const [a]=location.hash.replace(/^#\/?/,'').split('/');if(!['','micro','macro','account','tracker','revise','spec'].includes(a))return;
 const y=scrollY,f=el&&el.dataset&&el.dataset.conf?`[data-conf="${el.dataset.conf}"][data-v="${el.dataset.v}"]`:'';
 if(a=='spec'){document.querySelectorAll('[data-conf]').forEach(b=>{const on=ST.conf(b.dataset.conf)==+b.dataset.v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});return}
 if(a=='revise'&&$('#io').innerHTML)return;
 route();window.scrollTo({top:y,behavior:'instant'});if(f)$(f)?.focus({preventScroll:true})}
document.addEventListener('econ:data',rerender);
const paperTabs=on=>`<nav class="pills picker" aria-label="Past paper views">${[['papers','Papers'],['papers/questions','Find a question by topic']].map(([h,t])=>`<a class="pill${on==h?' on':''}" href="#/${h}">${t}</a>`).join('')}</nav>`;
V.papers=id=>{const m=/^(\d{4})-([123])$/.exec(id||'');
 if(m){const y=+m[1],p=+m[2],qs=PQ.filter(q=>q.y==y&&q.p==p);return `<h1>${y} Paper ${p}: questions and mark points</h1><p class="lead">${PNAME[p]}. ${qs.length} written questions.</p><div class="pills">${pdf(y,p)}${pdf(y,p,1)}</div>${qs.map(pqCard).join('')}`}
 if(id=='questions')return `<h1>Past papers</h1>${paperTabs('papers/questions')}<p class="lead">${PQ.length} written questions from ${YEARS.at(-1)} to ${YEARS[0]}, filtered by paper, marks, year or words.</p>${seg('p','Papers',[1,2,3].map(p=>[p,'Paper '+p]))}${seg('m','Marks',[4,5,8,10,12,15,25].map(x=>[x,x]))}${seg('y','Years',YEARS.map(y=>[y,y]))}<div class="row"><input id="pqs" type="search" placeholder="Search questions, e.g. tariff" aria-label="Search past-paper questions" style="max-width:340px"><span class="small mute" id="pqn" aria-live="polite"></span></div><div id="pql">${PQ.map(pqCard).join('')}</div>`;
 return `<h1>Past papers</h1>${paperTabs('papers')}<p class="lead">Edexcel 9EC0, ${YEARS.at(-1)} to ${YEARS[0]}. Open any question paper or mark scheme and scroll through it here.</p>
 <div class="paperyears">${YEARS.map(y=>`<section class="card"><h2>${y}</h2>${[1,2,3].map(p=>`<div class="paperrow"><b>Paper ${p}</b>${pdf(y,p)}${pdf(y,p,1)}</div>`).join('')}</section>`).join('')}</div>`};
V.paper=(id,kind)=>{const m=/^(\d{4})-([123])$/.exec(id||'');if(!m||!YEARS.includes(+m[1]))return V.nf();const y=+m[1],p=+m[2],ms=kind=='ms',h=`#/paper/${id}`;
 return `<div class="viewhead"><h1>${y} Paper ${p}</h1><p class="small mute">${PNAME[p]} · <span id="pdfn"></span></p></div>
 <div class="docswitch" role="group" aria-label="Document"><a class="${ms?'':'on'}" href="${h}"${ms?'':' aria-current="page"'}>Question paper</a><a class="${ms?'on':''}" href="${h}/ms"${ms?' aria-current="page"':''}>Mark scheme</a></div>
 <div class="viewbar"><div class="seg" role="group" aria-label="Paper number">${[1,2,3].map(n=>`<a class="${n==p?'on':''}" href="#/paper/${y}-${n}${ms?'/ms':''}">Paper ${n}</a>`).join('')}</div>
 <select id="pyear" aria-label="Year">${YEARS.map(n=>`<option${n==y?' selected':''}>${n}</option>`).join('')}</select>
 <div class="seg" role="group" aria-label="Zoom"><button type="button" data-zoom="-1" aria-label="Zoom out">−</button><button type="button" data-zoom="1" aria-label="Zoom in">+</button></div>
 <span class="pageind" id="pgind" aria-hidden="true"></span><span class="sp"></span>
 <a class="pill" href="#/papers/${id}">Questions and mark points</a><a class="pill" href="${pdfFile(y,p,ms)}" download>Download</a><a class="pill" href="${pdfFile(y,p,ms)}" target="_blank" rel="noopener">Open in new tab</a></div>
 <div id="pdfbox" class="pdfbox" tabindex="0" aria-label="${y} Paper ${p} ${ms?'mark scheme':'question paper'}"></div>`};
let zoom=1;
function pqFilter(){const f=Object.fromEntries([...document.querySelectorAll('.seg')].map(s=>[s.dataset.f,s.querySelector('.on').dataset.v])),t=$('#pqs').value.toLowerCase().trim();let n=0;
 document.querySelectorAll('#pql>.pq').forEach(d=>{d.hidden=Object.entries(f).some(([k,v])=>v&&d.dataset[k]!=v)||!d.textContent.toLowerCase().includes(t);if(!d.hidden)n++});$('#pqn').textContent=n+' questions'}
const lvl=(t,solid)=>`<span class="level${+t>2?' a2':''}${solid?' solid':''}">${yr(t)}</span>`;
// home-page diagrams: standard textbook figures, drawn static. Micro: supply and demand with surplus areas. Macro: AD-AS with LRAS.
const FIG={
 micro:'<svg viewBox="0 0 420 236" role="img" aria-label="Supply and demand: equilibrium price P* and quantity Q*, with consumer surplus (CS) and producer surplus (PS)"><polygon class="sh1" points="48,29 220,115 48,115"/><polygon class="sh2" points="48,115 220,115 48,201"/><path class="ax" d="M48 12V206H404"/><path class="gd" d="M48 115H220V206"/><path class="cv c1" d="M48 29L372 191"/><path class="cv c2" d="M48 201L372 39"/><circle class="dot" cx="220" cy="115" r="4.5"/><text x="378" y="195" class="l1">D</text><text x="378" y="43" class="l2">S</text><text x="82" y="94" class="l1">CS</text><text x="82" y="144" class="l2">PS</text><text x="38" y="119" text-anchor="end">P*</text><text x="220" y="223" text-anchor="middle">Q*</text><text x="404" y="228" text-anchor="end">Quantity</text><text transform="translate(16 12) rotate(-90)" text-anchor="end">Price</text></svg>',
 macro:'<svg viewBox="0 0 420 236" role="img" aria-label="AD-AS model: aggregate demand, short-run aggregate supply and long-run aggregate supply meeting at full-capacity output"><path class="ax" d="M48 12V206H404"/><path class="gd" d="M48 115H216"/><path class="cv c3" d="M216 12V206"/><path class="cv c2" d="M70 188L360 43"/><path class="cv c1" d="M70 42L360 187"/><circle class="dot" cx="216" cy="115" r="4.5"/><text x="366" y="191" class="l1">AD</text><text x="366" y="47" class="l2">SRAS</text><text x="224" y="26" class="l3">LRAS</text><text x="38" y="119" text-anchor="end">PL</text><text x="216" y="223" text-anchor="middle">Yfc</text><text x="404" y="228" text-anchor="end">Real GDP</text><text transform="translate(16 12) rotate(-90)" text-anchor="end">Price level</text></svg>'};
const daysTo=d=>{const at=examTime(d);return at?Math.ceil((at-Date.now())/864e5):null};
const dayText=(n,what,d)=>n==null?'':n>0?`<div class="cdline"><strong>${n}</strong><span>${n==1?'day':'days'} until ${what} · ${niceDate(d)}</span></div>`:n==0?`<div class="cdline"><strong>Today</strong><span>${what}. Good luck!</span></div>`:`<p>${what} date has passed (${niceDate(d)}).</p>`;
// exam information that slides up inside a subject card (always visible on touch screens, which cannot hover)
function reveal(k){const x=AREAS[k],[pk,pn,pname]=PAPERS[k=='micro'?0:1],d=ST.get('d:'+pk),n=daysTo(d),td=ST.get('d:'+k),tn=daysTo(td);
 return `<div class="reveal"><div class="rh"><b>${pn}: ${PNAME[+pn.slice(-1)]}</b><span>Themes ${x.themes.join(' and ')}</span></div>
 ${n!=null?dayText(n,pn,d):`<p>No date set. <a href="#/account">Add your ${pn} date</a> for a countdown here.</p>`}
 ${tn!=null&&tn>=0?`<p class="small">Next ${x.name.toLowerCase()} test: ${niceDate(td)} (${tn} ${tn==1?'day':'days'})</p>`:''}
 <ul>${x.themes.map(t=>`<li><b>T${t}</b><span>${topicsOf(t).map(c=>esc(SP.topics[c])).join(' · ')}</span></li>`).join('')}</ul>
 <p class="small">Paper 3 assesses ${k=='micro'?'these themes alongside macroeconomics':'these themes alongside microeconomics'}.</p></div>`}
const door=k=>{const x=AREAS[k],pn=k=='micro'?1:2;
 return `<article class="door ${k}"><div class="top"><span class="kicker">Paper ${pn}</span><span class="paper">Themes ${x.themes.join(' · ')}</span></div>
 <h2><a href="#/${k}">${x.name}</a></h2><p class="blurb">${x.blurb}</p><div class="fig">${FIG[k]}</div>
 <div class="themes">${x.themes.map(t=>`<span><b>T${t}</b><em>${esc(SP.themes[t])}</em>${lvl(t)}</span>`).join('')}</div>
 <div class="go"><span>Explore ${x.name.toLowerCase()}</span><span class="arr" aria-hidden="true">→</span></div>${reveal(k)}</article>`};
V.home=()=>{const vis=ST.visited(),weak=ST.weak();
 return `<div class="home"><section class="hero"><span class="board">${esc(C.board)} Economics A · 9EC0</span><h1>${esc(C.tagline)}</h1></section>
 <div class="doors">${Object.keys(AREAS).map(door).join('')}</div>
 ${finals()}
 <section class="explore"><h2>Explore more</h2><div class="pills">${RES.map(([h,t])=>`<a class="pill" href="#/${h}">${icon(h)}${t}</a>`).join('')}</div></section>
 <section class="dash"><h2>Your progress</h2><div class="grid"><div class="card"><b>Your confidence</b>${bar(rated(reqs))}<p class="small mute">${rated(reqs)}% of the course rated OK or confident. <a href="#/revise">Review</a></p></div>
 <div class="card"><b>Recently visited</b>${vis.length?vis.map(c=>`<div><a href="#/spec/${c}">${c} ${esc(byCode[c]?.title||'')}</a></div>`).join(''):'<p class="mute small">Nothing yet.</p>'}</div>
 <div class="card"><b>Recommended revision</b>${weak.length?weak.slice(0,6).map(weakLink).join(''):'<p class="mute small">Topics you rate “Weak” appear here.</p>'}</div></div></section></div>`};

const themeRow=t=>{const ts=topicsOf(t),n=subs.filter(s=>s.theme==t).length;
 return `<section class="themerow${t>2?' a2':''}"><div class="tn"><b>${t}</b><span>Theme</span></div>
 <div><div class="levelline">${lvl(t,1)}<span>Year ${t<3?1:2} · ${ts.length} topics · ${n} sub-topics</span></div><h2><a href="#/theme/${t}">${esc(SP.themes[t])}</a></h2><p>${TDESC[t]}</p><a class="go-theme" href="#/theme/${t}">Open Theme ${t} <span class="arr" aria-hidden="true">→</span></a></div>
 <ol class="topicidx" aria-label="Topics in Theme ${t}">${ts.map(k=>`<li><a href="#/theme/${t}/${k}"><b>${k}</b><span>${esc(SP.topics[k])}</span></a></li>`).join('')}</ol></section>`};
const landing=k=>()=>{const x=AREAS[k];return `<div class="page ${k}"><header class="pagehead"><span class="kicker">Paper ${k=='micro'?1:2} · Themes ${x.themes.join(' and ')}</span><h1>${x.name}</h1><p class="lead">${x.blurb}</p></header>
 ${testCard(k)||'<p class="setdates"><a href="#/account">Set your next test date in Account</a></p>'}
 <div class="themelist">${x.themes.map(themeRow).join('')}</div></div>`};
V.micro=landing('micro');V.macro=landing('macro');

V.theme=t=>{t=+t;if(!SP.themes[t])return V.nf();const a2=t>2?' a2':'';
 return `<div class="page theme-${t}"><header class="themehead${a2}"><span class="tnum" aria-hidden="true">${t}</span><span class="kicker">${lvl(t,1)}${AREAS[areaOf(t)].name} · Year ${t<3?1:2}</span><h1><span class="sr">Theme ${t}: </span>${esc(SP.themes[t])}</h1><p class="lead">${TDESC[t]}</p></header>
 <nav class="themetabs" aria-label="Themes">${[1,2,3,4].map(n=>`<a class="${n>2?'a2 ':''}${n==t?'on':''}" href="#/theme/${n}"${n==t?' aria-current="page"':''}>Theme ${n} <small>${yr(n)}</small></a>`).join('')}</nav>
 <div class="syl${a2}">${topicsOf(t).map(k=>{const l=subs.filter(s=>s.topic==k);return `<section class="topic${a2}" id="topic-${k}"><header><b>${k}</b><h2>${esc(SP.topics[k])}</h2><span class="count">${l.length} sub-topics</span></header>
 <ol class="subl">${l.map(s=>{const r=ST.rating(s.code);return `<li><a href="#/spec/${s.code}"><b>${s.code}</b><span>${esc(s.title)}</span><span class="meta">${r?`<span class="dot r${r}" role="img" aria-label="Your confidence: ${['','Weak','OK','Confident'][r]}" title="${['','Weak','OK','Confident'][r]}"></span>`:''}<i aria-hidden="true">→</i></span></a></li>`}).join('')}</ol></section>`}).join('')}</div></div>`};

V.practice=()=>{const Q=window.ECON_QUESTIONS||{};
 return `<div class="page read"><h1>Practice questions</h1><p class="lead">Every exam-style question and knowledge check on the site, by theme. Answer before opening.</p>
 <div class="row"><label>Theme <select id="pt"><option value="">All</option>${[1,2,3,4].map(t=>`<option>${t}</option>`).join('')}</select></label><input id="pq" type="search" placeholder="Search questions" aria-label="Search questions"></div>
 <div id="pl">${subs.map(s=>{const qs=Q[s.code]||[],ch=(CONTENT[s.code]||{}).checks||[];if(!qs.length&&!ch.length)return '';return `<details class="pset theme-${s.theme}" data-t="${s.theme}"><summary>${s.code} ${esc(s.title)} <span class="tag">${qs.length+ch.length}</span></summary>${qs.length?'<h4>Exam and practice questions</h4>'+qs.map(q=>`<details><summary>${esc(q.q)}</summary><p class="small mute">${esc(q.source)}</p><p><b>Plan:</b> ${esc(q.plan)}</p></details>`).join(''):''}${ch.length?'<h4>Test yourself</h4>'+ch.map(q=>`<details><summary>${q[0]||q.q}</summary><div>${q[1]||q.a}</div></details>`).join(''):''}<p class="small"><a href="#/spec/${s.code}">Go to the lesson</a></p></details>`}).join('')}</div></div>`};

let openTopics=new Set();try{openTopics=new Set(JSON.parse(sessionStorage.getItem('econova.side')||'[]'))}catch(e){}
function side(code){const s=byCode[code],t=s.theme;openTopics.add(s.topic);
 return `<button type="button" class="navbtn" data-side aria-controls="side" aria-expanded="false"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h10M4 18h13"/></svg>Contents <span>${code} ${esc(s.title)}</span></button><div class="scrim" data-side-close></div>
 <nav class="side" id="side" data-theme="${t}" aria-label="Theme ${t} contents"><div class="side-head"><a href="#/theme/${t}">${lvl(t,1)}Theme ${t} · ${esc(SP.themes[t])}</a><button type="button" class="sclose" data-side-close aria-label="Close contents"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
 ${topicsOf(t).map(k=>`<details data-topic="${k}"${openTopics.has(k)?' open':''}${k==s.topic?' class="cur"':''}><summary><b>${k}</b><span>${esc(SP.topics[k])}</span></summary><ol>${subs.filter(x=>x.topic==k).map(x=>`<li><a href="#/spec/${x.code}" title="${x.code} ${esc(x.title)}"${x.code==code?' class="on" aria-current="page"':''}><b>${x.code}</b><span>${esc(x.title)}</span></a></li>`).join('')}</ol></details>`).join('')}</nav>`}
function setSide(o){const sd=$('#side');if(!sd)return;sd.classList.toggle('open',o);const sc=$('.scrim');if(sc)sc.classList.toggle('open',o);const b=$('.navbtn');if(b)b.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''}
document.addEventListener('click',e=>{if(!$('#side'))return;if(e.target.closest('[data-side]'))setSide(!$('#side').classList.contains('open'));else if(e.target.closest('[data-side-close]')||(e.target.closest('#side a')&&$('#side').classList.contains('open')))setSide(false)});
document.addEventListener('keydown',e=>{if(e.key=='Escape')setSide(false)});
document.addEventListener('toggle',e=>{const d=e.target;if(d.matches&&d.matches('.side details')){d.open?openTopics.add(d.dataset.topic):openTopics.delete(d.dataset.topic);try{sessionStorage.setItem('econova.side',JSON.stringify([...openTopics]))}catch(_){}}},true);

V.spec=code=>{const s=byCode[code];if(!s)return V.nf();ST.visit(code);const c=CONTENT[code],t=s.theme,i=subs.indexOf(s);
 const R=reqs.filter(x=>x.code==code),prev=subs[i-1],next=subs[i+1];
 const dia=ECON_DIAGRAMS.filter(d=>d.specs.includes(code)),gl=ECON_GLOSSARY.filter(g=>g.specs.includes(code)),cal=ECON_CALCS.filter(x=>x.specs.includes(code)),con=ECON_CONNECTIONS.filter(x=>x.specs.includes(code));
 const past=PQ.filter(q=>q.c.includes(code));
 const sk=(h,t)=>`<h2>${h}</h2><div class="skeleton">${t||'Teaching content for this section has not been written yet (see build record). Nothing here should be treated as complete.'}</div>`;
 const secTags={core:'<span class="tag core">Core specification</span>',extra:'<span class="tag extra">Additional exam-relevant</span>',adv:'<span class="tag adv">Advanced A* extension</span>'};
 let body;
 if(c&&c.article){const toc=[];let n=0;
  const art=c.article.replace('<aside class="chains">',m=>'<aside id="chains" class="chains">').replace(/<(h2|h3)([^>]*)>(.*?)<\/\1>/g,(m,tag,at,txt)=>{const id='h'+(n++),r=/data-req="(\w)"/.exec(at);toc.push(`<a class="toc-${tag}" data-jump="${r?'s-'+r[1]:id}">${txt}</a>`);return `<${tag} id="${r?'s-'+r[1]:id}">${txt}</${tag}>`});
  const qs=(window.ECON_QUESTIONS||{})[code]||[],ex=ECON_EXAMPLES.filter(x=>x.specs.includes(code));
  body=`<details class="card toc" open><summary>On this page</summary>${past.length?'<a data-jump="pastq">Past paper questions</a>':''}${toc.join('')}</details><article class="article">${art}</article>`
  +(past.length?`<h2 id="pastq">Past paper questions</h2><p>${past.length} question${past.length>1?'s':''} from ${YEARS.at(-1)} to ${YEARS[0]} drew on this topic, newest first. Open one to see what the mark scheme credits.</p>${past.map(pqCard).join('')}`:'')
  +(qs.length?`<h2>Exam and practice questions</h2>${qs.map(q=>`<details><summary>${esc(q.q)}</summary><p class="small mute">${esc(q.source)}</p><p><b>Plan:</b> ${esc(q.plan)}</p></details>`).join('')}`:'')
  +(ex.length?`<h2>Case studies with sources</h2>${ex.map(exCard).join('')}`:'')
  +(c.checks.length?`<h2>Test yourself</h2>${c.checks.map(q=>`<details><summary>${q[0]}</summary><div>${q[1]}</div></details>`).join('')}`:'')}
 else if(c){const qs=(window.ECON_QUESTIONS||{})[code]||[],ex=ECON_EXAMPLES.filter(x=>x.specs.includes(code));
  body=`<h2>A. Introduction</h2>${c.intro||''}`
  +(gl.length?`<h2>B. Definitions</h2>${gl.map(defPanel).join('')}`:'')
  +'<h2>C–E. Teaching content</h2>'+c.sections.map(x=>`<h3 id="s-${x.req}">${x.req}) ${esc(x.h)} ${secTags[x.tag]||''}</h3>${x.html}`).join('')
  +(c.more||[]).map(x=>`<h3>${esc(x.h)} ${x.tag?secTags[x.tag]:''}</h3>${x.html}`).join('')
  +(c.eval&&c.eval.length?`<h2>Evaluation</h2>${c.eval.map(e=>`<div class="eval"><b>${esc(e.arg)}</b> ${secTags[e.level||'core']||''}<p>${e.explain}</p>${e.mechanism?`<p><b>Mechanism:</b> ${e.mechanism}</p>`:''}${e.counter?`<p><b>Counterargument:</b> ${e.counter}</p>`:''}${e.conditions?`<p><b>Depends on:</b> ${e.conditions}</p>`:''}${e.judgement?`<p><b>Judgement:</b> ${e.judgement}</p>`:''}</div>`).join('')}`:'')
  +(ex.length?`<h2>Real-world applications</h2>${ex.map(exCard).join('')}`:'')
  +(qs.length?`<h2>Exam questions</h2>${qs.map(q=>`<details><summary>${esc(q.q)}</summary><p class="small mute">${esc(q.source)}</p><p><b>Plan:</b> ${esc(q.plan)}</p></details>`).join('')}`:'')
  +(c.summary?`<h2>Revision summary</h2><ul>${c.summary.map(x=>`<li>${x}</li>`).join('')}</ul>`:'')
  +(c.checks?`<h2>Knowledge check</h2>${c.checks.map(q=>`<details><summary>${q.q}</summary><div>${q.a}</div></details>`).join('')}`:'')}
 else body=sk('A. Introduction')+sk('B. Definitions')+sk('C. Detailed explanations (what, why, how, theory, assumptions, mechanism, consequences, limitations, applications, connections)')+sk('D. Economic consequences (who gains and loses; short and long run)')+sk('E. Advantages, disadvantages and efficiency')+sk('Evaluation (argument, mechanism, diagram, counter, conditions, judgement)')+sk('Real-world applications')+sk('Exam questions and technique');
 return `<div class="layout${t>2?' a2':''}">${side(code)}<div class="lesson"><header class="lesson-head"><span class="kicker">${lvl(t,1)}Topic ${s.topic} · ${esc(SP.topics[s.topic])}</span><h1><b>${s.code}</b><span>${esc(s.title)}</span></h1>
 <div class="pills">${c&&c.article&&c.article.includes('class="chains"')?'<button type="button" class="pill" data-jump="chains">Chains of analysis</button>':''}${past.length?`<button type="button" class="pill" data-jump="pastq">${past.length} past-paper question${past.length>1?'s':''}</button>`:''}</div></header>
 <div class="myconf"><span>How confident are you in ${code}?</span>${conf(code,code)}</div>
 <details class="reqs"><summary>Specification requirements</summary>${R.map(r=>reqRow(r)).join('')}</details>
 ${body}
 <h2>Linked resources</h2><div class="grid">
 <div class="card"><b>Diagrams</b>${dia.length?dia.map(d=>`<div><a href="#/diagram/${d.id}">${esc(d.title)}</a></div>`).join(''):'<p class="small mute">None linked</p>'}</div>
 <div class="card"><b>Glossary</b>${gl.length?gl.map(g=>`<div><a href="#/glossary/${encodeURIComponent(g.term)}">${esc(g.term)}</a></div>`).join(''):'<p class="small mute">Terms to be added</p>'}</div>
 <div class="card"><b>Calculations</b>${cal.length?cal.map(g=>`<div><a href="#/calcs">${esc(g.title)}</a></div>`).join(''):'<p class="small mute">None</p>'}</div>
 <div class="card"><b>Connections</b>${con.length?con.map(g=>`<div><a href="#/connections/${g.id}">${esc(g.title)}</a></div>`).join(''):'<p class="small mute">To be added</p>'}</div></div>
 <nav class="pager" aria-label="Previous and next lesson">${prev?`<a href="#/spec/${prev.code}"><small>← Previous</small>${prev.code} ${esc(prev.title)}</a>`:''}${next?`<a class="next" href="#/spec/${next.code}"><small>Next →</small>${next.code} ${esc(next.title)}</a>`:''}</nav></div></div>`};

const deeper=(g,open)=>{const d=(window.ECON_GLOSS_DEEP||{})[g.term];return d?`<details class="deeper"${open?' open':''}><summary>Explain it from the ground up</summary>${[['How it works',d[0]],['Worked illustration',d[1]],['Why it matters',d[2]]].map(([h,t])=>`<p><b>${h}:</b> ${esc(t)}</p>`).join('')}</details>`:''};
const defPanel=g=>`<details class="def"><summary>${esc(g.term)}: <span style="font-weight:400">${esc(g.def)}</span></summary><p>${esc(g.explain)}</p><p><b>Example:</b> ${esc(g.example)}</p><p><b>Distinguish:</b> ${esc(g.vs)}</p><p><b>Exam tip:</b> ${esc(g.exam)}</p>${deeper(g)}</details>`;
const exCard=e=>`<details><summary>${esc(e.title)} <span class="tag">${esc(e.country)}</span><span class="tag">${esc(e.type)}</span></summary>${[['What happened',e.what],['Context',e.context],['Mechanism',e.mechanism],['Consequences',e.consequences],['Exam use',e.exam],['Limitations',e.limits]].map(([h,t])=>`<p><b>${h}:</b> ${esc(t)}</p>`).join('')}${e.stats.map(x=>`<p class="small">${esc(x.label)}: <b>${esc(x.value)}</b> (${esc(x.source)}, ${esc(x.date)})</p>`).join('')}<p class="small">${e.specs.map(c=>`<a href="#/spec/${c}">${c}</a>`).join(' ')}</p></details>`;
document.addEventListener('click',e=>{const j=e.target.closest('[data-jump]');if(j)document.getElementById(j.dataset.jump)?.scrollIntoView()});
function mount(){document.querySelectorAll('[data-dg]').forEach(el=>{const d=ECON_DIAGRAMS.find(x=>x.id==el.dataset.dg);if(d&&d.engine){el.className='dgbox card';const h=document.createElement('div');el.innerHTML=`<h3><a href="#/diagram/${d.id}">${esc(d.title)}</a></h3>`;el.appendChild(h);ECON_ENGINES[d.engine](h,d);const w=(window.ECON_WALK||{})[d.id],y=(window.ECON_WHY||{})[d.id];if(el.closest('.article')){el.insertAdjacentHTML('beforeend',`<div class="walk">${ECON_LINES(d.id)}</div>`);if(y)el.insertAdjacentHTML('beforeend',`<details class="walk" open><summary>Why it looks like this: ${esc(d.title)}</summary>${y}</details>`);if(w)el.insertAdjacentHTML('beforeend',`<details class="walk" open><summary>Step by step: ${esc(d.title)}</summary>${w}</details>`)}}})}
// presentation only: group each evaluation argument into its own panel and mark worked examples
function dress(){const art=document.querySelector('.article');if(!art)return;
 art.querySelectorAll('h4.ev').forEach(h=>{const box=document.createElement('div');box.className='evblock';h.before(box);let n=h;
  do{const next=n.nextElementSibling;box.appendChild(n);n=next}while(n&&!n.matches('h1,h2,h3,h4,.exam,.ext,.dgbox,[data-dg],table,.eq'))});
 art.querySelectorAll('p>b:first-child').forEach(b=>{if(/example|calculation|worked/i.test(b.textContent)&&!b.parentElement.closest('.exam,.ext,.evblock'))b.parentElement.classList.add('worked')})}
function reqRow(r){return `<div class="req" id="r-${r.key}"><b>${r.id})</b><div>${esc(r.text)}${r.bullets.length?`<ul>${r.bullets.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>`:''}</div></div>`}
const LEVELS=[[1,'Weak'],[2,'OK'],[3,'Confident']];
const conf=(k,label)=>`<div class="conf" role="group" aria-label="Confidence in ${esc(label)}">${LEVELS.map(([v,t])=>`<button type="button" data-conf="${k}" data-v="${v}" class="${ST.conf(k)==v?'on':''}" aria-pressed="${ST.conf(k)==v}">${t}</button>`).join('')}</div>`;
const tally=list=>{const n=[0,0,0,0];list.forEach(x=>n[ST.rating(x.code)]++);return n};
const themeBars=()=>[1,2,3,4].map(t=>{const l=subs.filter(x=>x.theme==t),n=tally(l);return `<div class="themeprog" ${tcol(t)}><div><b>Theme ${t}</b> <span class="small mute">${n[3]} confident · ${n[2]} OK · ${n[1]} weak · ${n[0]} not rated</span></div>${bar(pct(n[2]+n[3],l.length),t)}</div>`}).join('');
let trackTheme=1;
V.tracker=()=>`<h1>My revision tracker</h1><p class="lead">Rate how confident you feel about a whole topic or a single sub-topic. A sub-topic you have not rated takes its topic’s rating. Click a rating again to clear it.</p>
 <div class="card">${themeBars()}</div>
 <nav class="seg" aria-label="Theme">${[1,2,3,4].map(t=>`<button type="button" data-track="${t}" class="${t==trackTheme?'on':''}">Theme ${t} · ${yr(t)}</button>`).join('')}</nav>
 ${topicsOf(trackTheme).map(k=>`<section class="card track" ${tcol(trackTheme)}><div class="trow head"><h2>${k} ${esc(SP.topics[k])}</h2>${conf(k,k)}</div>${subs.filter(x=>x.topic==k).map(x=>`<div class="trow"><a href="#/spec/${x.code}">${x.code} ${esc(x.title)}</a>${ST.conf(x.code)||!ST.conf(k)?'':`<small class="mute">from topic: ${LEVELS[ST.conf(k)-1][1]}</small>`}${conf(x.code,x.code)}</div>`).join('')}</section>`).join('')}`;
V.glossary=term=>{const topics=[...new Set(ECON_GLOSSARY.flatMap(g=>g.specs.map(x=>x.slice(0,3))))].sort();return `<h1>Glossary</h1><p class="lead">${ECON_GLOSSARY.length} terms, listed A to Z. Search, or pick a topic. “Core” terms are used by the specification; “Additional” terms are useful extra vocabulary. Terms from all four themes are included.</p><div class="row"><input id="gq" placeholder="Search terms" aria-label="Search glossary" style="max-width:320px"><label>Topic <select id="gt"><option value="">All</option>${topics.map(t=>`<option value="${t}">${t} ${esc(SP.topics[t]||'')}</option>`).join('')}</select></label></div><div id="gl" style="margin-top:14px"></div>`};
function glFill(sel){sel=sel?decodeURIComponent(sel):'';const q=$('#gq').value.toLowerCase(),t=$('#gt').value;let last='';
 $('#gl').innerHTML=ECON_GLOSSARY.filter(g=>(!t||g.specs.some(x=>x.startsWith(t)))&&(q?(g.term+g.def+g.explain).toLowerCase().includes(q):!sel||g.term==sel)).sort((a,b)=>a.term.localeCompare(b.term)).map(g=>{const L=g.term[0].toUpperCase(),h=L!=last?`<h2>${L}</h2>`:'';last=L;
 return h+`<div class="def theme-${g.theme}"><b>${esc(g.term)}</b> <span class="tag">${g.specs.join(', ')}</span><span class="tag ${g.extra?'extra':'core'}">${g.extra?'Additional':'Core'}</span><p>${esc(g.def)}</p>${g.formula?`<p><b>Formula:</b> ${esc(g.formula)}</p>`:''}<p><b>In plain English:</b> ${esc(g.explain)}</p>${deeper(g,sel==g.term)}<p><b>Example:</b> ${esc(g.example)}</p>${g.vs&&g.vs!='—'?`<p><b>Do not confuse:</b> ${esc(g.vs)}</p>`:''}<p class="small">${g.exam&&g.exam!='—'?`<b>Exam tip:</b> ${esc(g.exam)} · `:''}${g.pages.map(p=>`<a href="#/spec/${p}">Go to ${p}</a>`).join(' ')}</p></div>`}).join('')+(sel&&!q?'<p><a href="#/glossary">Show all terms</a></p>':'')||'<p class="mute">No terms match.</p>'}

V.diagrams=()=>`<h1>Diagrams</h1><p class="lead">${ECON_DIAGRAMS.length} diagrams, each fully drawn with every line explained. Pick a theme or search.</p>
 <div class="seg" id="dt" role="group" aria-label="Theme"><button type="button" class="on" data-v="">All themes</button>${[1,2,3,4].map(t=>`<button type="button" data-v="${t}">Theme ${t} · ${yr(t)}</button>`).join('')}</div>
 <div class="row"><input id="dq" type="search" placeholder="Search diagrams, e.g. tariff" aria-label="Search diagrams" style="max-width:340px"><span class="small mute" id="dn" aria-live="polite"></span></div><div id="dl"></div>`;
function dlFill(){const t=$('#dt .on').dataset.v,q=$('#dq').value.toLowerCase().trim();let n=0;
 $('#dl').innerHTML=Object.keys(SP.topics).filter(k=>!t||k[0]==t).map(k=>{const l=ECON_DIAGRAMS.filter(d=>(d.specs[0]||'').startsWith(k+'.')&&(!q||d.title.toLowerCase().includes(q)));n+=l.length;return l.length?`<section ${tcol(k[0])}><div class="topic-head"><span>${k}</span><h2>${esc(SP.topics[k])}</h2></div><div class="dpills">${l.map(d=>`<a class="dpill" href="#/diagram/${d.id}">${esc(d.title)}</a>`).join('')}</div></section>`:''}).join('')||'<p class="mute">No diagrams match.</p>';
 $('#dn').textContent=n+' shown'}
const DSEC=['Purpose','Construction','Curve explanations','Shifts and movements','Economic mechanism','Consequences','Assumptions','Limitations','Examination application','Evaluation','Common mistakes'];
V.diagram=id=>{const d=ECON_DIAGRAMS.find(x=>x.id==id);if(!d)return V.nf();const c=(window.ECON_DIAGRAM_TEXT||{})[id]||{};
 return `<div class="theme-${d.theme}"><h1>${esc(d.title)}</h1><p class="small mute">Specification: ${d.specs.map(s=>`<a href="#/spec/${s}">${s}</a>`).join(', ')}</p>
 ${d.engine?'<div id="dg"></div>':'<div class="skeleton">Diagram not yet drawn. It will be added in the stage for Theme '+d.theme+'.</div>'}
 ${ECON_LINES(d.id)}
 ${(window.ECON_WHY||{})[d.id]?'<h2>Why the diagram looks like this</h2>'+ECON_WHY[d.id]:''}
 ${!(window.ECON_DIAGRAM_TEXT||{})[d.id]&&(window.ECON_WALK||{})[d.id]?ECON_WALK[d.id]:DSEC.map((h,i)=>`<h2>${i+1}. ${h}</h2>${c[h]?`<div>${c[h]}</div>`:'<div class="skeleton">Not yet written.</div>'}`).join('')}</div>`};

V.examples=()=>`<h1>Real-world examples bank</h1><p class="lead">Each example records what happened, context, mechanism, consequences, linked spec points, exam use and limitations. Every statistic carries a source and date, and examples are marked historical or current.</p>${ECON_EXAMPLES.length?'<input id="xq" placeholder="Search examples" aria-label="Search examples"><div id="xl">'+ECON_EXAMPLES.map(exCard).join('')+'</div>':'<div class="skeleton">No examples added yet. Examples are written alongside each theme and verified against official sources (ONS, Bank of England, IMF, World Bank, OECD).</div>'}`;

V.calcs=()=>`<h1>Calculations</h1><p class="lead">Every quantitative skill in the specification (Appendix 3). Worked examples, step-by-step solutions, interpretation and common errors are given below.</p><div style="overflow:auto"><table><thead><tr><th>Skill</th><th>Formula</th><th>Spec</th></tr></thead><tbody>${ECON_CALCS.map(c=>`<tr><td>${esc(c.title)}${c.worked?`<details><summary>Worked example</summary><p>${esc(c.worked[0])}</p><p><b>Steps:</b> ${esc(c.worked[1])}</p><p><b>Meaning:</b> ${esc(c.worked[2])}</p><p><b>Common error:</b> ${esc(c.worked[3])}</p></details>`:''}</td><td>${esc(c.formula)}</td><td>${c.specs.map(s=>`<a href="#/spec/${s}">${s}</a>`).join(' ')}</td></tr>`).join('')}</tbody></table></div>`;

V.evaluation=()=>{const gs=[...new Set(ECON_EVAL.map(e=>e.group))];return `<h1>Evaluation</h1><p class="lead">${ECON_EVAL.length} ideas for top-band evaluation, each built from first principles. “Core” ideas are used by the specification or arise directly from it; “A* extension” ideas go beyond it and are optional.</p>
<div class="callout"><b>How to use any of them.</b> Do not name-drop. Write: the point you made → the condition or idea that limits it → the mechanism, step by step → which case applies to this question, using the extract → your judgement. Two or three developed evaluations beat a list. See also <a href="#/exam">exam technique</a>.</div>
<div class="row"><input id="eq" type="search" placeholder="Search, e.g. multiplier or tariff" aria-label="Search evaluation ideas" style="max-width:340px"><span class="small mute" id="ec" aria-live="polite"></span></div>
<div id="evlist">${gs.map(g=>`<section><h2>${esc(g)}</h2>${ECON_EVAL.filter(e=>e.group===g).map(e=>`<details class="walk" id="ev-${e.id}"><summary>${esc(e.title)} <span class="small mute">· ${e.level}</span></summary><h4>The idea</h4>${e.idea}${(window.ECON_EVAL_DEEP||{})[e.id]?`<h4>From the ground up</h4>${ECON_EVAL_DEEP[e.id]}`:''}<h4>When to use it</h4><p>${e.use}</p><h4>How to write it</h4><blockquote>${e.write}</blockquote><h4>Its limits</h4><p>${e.limit}</p>${e.worked?`<h4>Worked use</h4><p class="small mute">Practice question: ${e.worked.q}</p><p><b>Weak:</b> ${e.worked.weak}</p><p><b>Developed:</b> ${e.worked.strong}</p><p><b>Common mistake:</b> ${e.worked.mistake}</p>`:''}</details>`).join('')}</section>`).join('')}</div>`};
V.exam=()=>{const E=ECON_EXAM;return `<h1>Examination technique</h1><p class="lead">Edexcel Economics A: three 2-hour papers, 100 marks each.</p>
 <table><thead><tr><th>Paper</th><th>Title</th><th>Themes</th><th>Weight</th></tr></thead><tbody>${E.papers.map(p=>`<tr><td>${p.code}</td><td>${p.name}</td><td>${p.themes.join(', ')}</td><td>${p.weight}</td></tr>`).join('')}</tbody></table>
 <h2>Assessment objectives</h2><table><tbody>${E.ao.map(a=>`<tr><td>${a.ao}</td><td>${a.name}</td><td>${a.pct}</td></tr>`).join('')}</tbody></table>
 <h2>Every question by marks</h2><p>From 2017 to 2025 each mark tariff used the same command word, so the number of marks tells you the job. Times allow 1.2 minutes a mark.</p>
 <div class="tariffs">${E.tariffs.map(t=>{const n=PQ.filter(q=>q.m==t.m);return `<details class="pq"><summary><span class="pqmeta"><span class="marks">${t.m} marks</span>about ${t.min} minutes · ${n.length} past questions</span><span class="pqq"><b>${t.word}</b>: ${t.split}</span></summary><div class="pqbody">${pts(t.how)}<p class="small mute">Recent examples: ${n.slice(0,3).map(q=>`<a href="#/papers/${q.y}-${q.p}">${q.y} Paper ${q.p} Q${q.n}</a>`).join(', ')}</p></div></details>`}).join('')}</div>
 <h2>Evaluation that mark schemes come back to</h2><div class="grid">${E.angles.map(([h,t])=>`<div class="card"><b>${h}</b><p class="small">${t}</p></div>`).join('')}</div>
 <div class="pills"><a class="pill primary" href="#/papers">Practise on the past papers <span class="arr" aria-hidden="true">→</span></a></div>
 <h2>Question types</h2><div class="grid">${E.questionTypes.map(q=>`<div class="card"><b>${q}</b><p class="small">${esc(E.guides[q]||'')}</p></div>`).join('')}</div>
 <h2>Model answers</h2>${E.models.map(m=>`<details><summary>${esc(m.title)}</summary><p class="small mute">${esc(m.source)}</p>${m.answer}<p><b>Why it works:</b> ${esc(m.why)}</p></details>`).join('')||'<div class="skeleton">None yet.</div>'}`};

V.connections=id=>`<h1>Cross-theme connections</h1><div class="grid">${ECON_CONNECTIONS.map(c=>`<div class="card" id="c-${c.id}" style="${c.id==id?'border-color:var(--ink)':''}"><b>${esc(c.title)}</b><p>${c.chain.map(esc).join(' → ')}</p><p class="small">${c.specs.map(s=>`<a href="#/spec/${s}">${s}</a>`).join(' ')}</p><p>${esc(c.text)}</p></div>`).join('')}</div>`;

V.revise=()=>{const w=ST.weak(),r=subs.filter(x=>ST.rating(x.code)>0);return `<h1>Revise</h1><div class="grid"><div class="card"><b>Weak areas</b>${w.length?w.map(weakLink).join(''):'<span class="small mute">None flagged. Mark topics “Weak” in your tracker.</span>'}</div>
 <div class="card"><b>Progress</b><p>${r.length}/${subs.length} sub-topics rated · ${rated(reqs)}% OK or confident</p>${[1,2,3,4].map(t=>`<div class="small">Theme ${t}</div>${bar(rated(reqs.filter(x=>x.theme==t)),t)}`).join('')}</div></div>
 <h2>Tools</h2><div class="row"><label>Theme <select id="rt"><option value="">All</option><option>1</option><option>2</option><option>3</option><option>4</option></select></label><button id="fc">New flashcard</button><button id="kc">New knowledge check</button></div><div id="card" class="card" aria-live="polite">Choose a theme, then draw a glossary flashcard or a knowledge check.</div>
 <div class="row"><button id="exp">Export progress</button><button id="rst">Reset progress</button></div><div id="io"></div>`};

V.search=q=>{q=decodeURIComponent(q||'').toLowerCase();const hit=reqs.filter(r=>(r.key+r.text+r.bullets.join(' ')+r.title).toLowerCase().includes(q)).slice(0,60),g=ECON_GLOSSARY.filter(x=>x.term.toLowerCase().includes(q)),d=ECON_DIAGRAMS.filter(x=>x.title.toLowerCase().includes(q));
 return `<h1>Search: ${esc(q)}</h1><h2>Specification</h2>${hit.map(r=>`<div><a href="#/spec/${r.code}">${r.key}</a> ${esc(r.text)}</div>`).join('')||'<p class="mute">None</p>'}<h2>Glossary</h2>${g.map(x=>`<div><a href="#/glossary/${encodeURIComponent(x.term)}">${esc(x.term)}</a></div>`).join('')||'<p class="mute">None</p>'}<h2>Diagrams</h2>${d.map(x=>`<div><a href="#/diagram/${x.id}">${esc(x.title)}</a></div>`).join('')||'<p class="mute">None</p>'}`};
V.nf=()=>'<h1>Not found</h1><p><a href="#/">Home</a></p>';

function closeNav(){$('#nav').classList.remove('open');$('#menubtn').setAttribute('aria-expanded',false);document.querySelectorAll('.drop>button').forEach(x=>x.setAttribute('aria-expanded',false))}
function route(){ECON_VIEWER.stop();const sd0=$('#side'),keep=sd0?{t:sd0.dataset.theme,top:sd0.scrollTop}:null;const h=location.hash.replace(/^#\/?/,''),[a,b,c]=h.split('/').map(decodeURIComponent);
 $('#nav').innerHTML=nav(a,b);closeNav();let html;
 const f={'':V.home,micro:V.micro,macro:V.macro,practice:V.practice,theme:()=>V.theme(b),spec:()=>V.spec(b),tracker:V.tracker,glossary:()=>V.glossary(b),diagrams:V.diagrams,diagram:()=>V.diagram(b),examples:V.examples,calcs:V.calcs,exam:V.exam,evaluation:V.evaluation,connections:()=>V.connections(b),revise:V.revise,account:V.account,papers:()=>V.papers(b),paper:()=>V.paper(b,c),settings:()=>ECON_SETTINGS.html(),search:()=>V.search(h.slice(7))}[a||''];
 html=(f||V.nf)();if(!['','micro','macro','theme','spec','practice'].includes(a||''))html=`<div class="page${['exam','account','tracker','connections','evaluation','glossary','examples','diagram','search'].includes(a)?' read':''}">${html}</div>`;
 const app=$('#app');app.dataset.view=a||'home';app.innerHTML=trail(a,b)+html;window.scrollTo({top:0,behavior:'instant'});mount();dress();
 app.classList.remove('enter');if(!document.startViewTransition&&a!='diagram'&&!app.querySelector('[data-dg]')){void app.offsetWidth;app.classList.add('enter')}
 if(a=='theme'&&c)document.getElementById('topic-'+c)?.scrollIntoView({behavior:'instant'});
 if(a=='settings')ECON_SETTINGS.init();
 {const sd=$('#side');if(sd){if(keep&&keep.t==sd.dataset.theme)sd.scrollTop=keep.top;const on=sd.querySelector('a.on');if(on){const r=on.getBoundingClientRect(),q=sd.getBoundingClientRect();if(r.top<q.top+50||r.bottom>q.bottom-50)sd.scrollTop+=r.top-q.top-q.height/2+r.height/2}}}
 if(a=='paper'&&$('#pdfbox')){const url=pdfFile(...b.split('-'),c=='ms'),show=()=>ECON_VIEWER.open($('#pdfbox'),url,zoom,{key:b+(c=='ms'?'-ms':'-qp'),group:b});show();$('#pyear').onchange=e=>location.hash=`#/paper/${e.target.value}-${b.split('-')[1]}${c=='ms'?'/ms':''}`;document.querySelectorAll('[data-zoom]').forEach(x=>x.onclick=()=>{zoom=Math.min(2,Math.max(.5,zoom+.25*x.dataset.zoom));show()})}
 if(a=='papers'&&b=='questions'){$('#pqs').oninput=pqFilter;document.querySelectorAll('.seg button').forEach(x=>x.onclick=()=>{x.parentElement.querySelector('.on').classList.remove('on');x.classList.add('on');pqFilter()});pqFilter()}
 if(a=='practice'){const g=()=>{const t=$('#pt').value,q=$('#pq').value.toLowerCase();document.querySelectorAll('.pset').forEach(d=>d.hidden=!!(t&&d.dataset.t!=t)||!d.textContent.toLowerCase().includes(q))};$('#pt').onchange=$('#pq').oninput=g}
 if(a=='examples'&&$('#xq'))$('#xq').oninput=()=>{const q=$('#xq').value.toLowerCase();document.querySelectorAll('#xl>details').forEach(d=>d.hidden=!d.textContent.toLowerCase().includes(q))};document.title=a?C.name+' – '+(document.querySelector('#app h1')?.textContent||a):C.name;
 if(a=='glossary'){$('#gq').oninput=$('#gt').onchange=()=>glFill();glFill(b);}
 if(a=='evaluation'){const f=()=>{const q=$('#eq').value.toLowerCase().trim();let n=0;document.querySelectorAll('#evlist>section').forEach(s=>{let m=0;s.querySelectorAll('details').forEach(d=>{d.hidden=!d.textContent.toLowerCase().includes(q);if(!d.hidden)m++});s.hidden=!m;n+=m});$('#ec').textContent=n+' shown'};$('#eq').oninput=f;f()}
 if(a=='diagrams'){$('#dq').oninput=dlFill;document.querySelectorAll('#dt button').forEach(x=>x.onclick=()=>{$('#dt .on').classList.remove('on');x.classList.add('on');dlFill()});dlFill()}
 if(a=='diagram'){const d=ECON_DIAGRAMS.find(x=>x.id==b);if(d&&d.engine&&ECON_ENGINES[d.engine])ECON_ENGINES[d.engine]($('#dg'),d)}
 if(a=='revise'){const pick=x=>x[Math.floor(Math.random()*x.length)],ok=t=>!$('#rt').value||t==$('#rt').value,show=(q,ans,code)=>{$('#card').innerHTML=`<p><b>${esc(q)}</b></p><details><summary>Show answer</summary><p>${esc(ans)}</p><a href="#/spec/${code}">${code}</a></details>`};$('#fc').onclick=()=>{const g=pick(ECON_GLOSSARY.filter(g=>ok(g.theme)));show(g.term,g.def,g.specs[0])};$('#kc').onclick=()=>{const q=pick(Object.entries(CONTENT).filter(([k])=>ok(k[0])).flatMap(([k,c])=>c.checks.map(x=>[...x,k])));show(q[0],q[1],q[2])};$('#exp').onclick=()=>{$('#io').innerHTML='<textarea style="width:100%;height:90px" id="ta" aria-label="Progress data"></textarea><div class="row"><button id="imp">Import pasted data</button></div>';$('#ta').value=ST.export();$('#imp').onclick=()=>{try{ST.import($('#ta').value);route()}catch(e){$('#ta').value='Invalid data'}}};let armed=0;$('#rst').onclick=e=>{if(!armed){armed=1;e.target.textContent='Click again to confirm reset'}else{ST.reset();route()}}}
 if(a=='spec'&&b&&location.hash.includes('#r-')){}
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-conf]');if(b){const k=b.dataset.conf;ST.set('c:'+k,ST.conf(k)==+b.dataset.v?0:+b.dataset.v);return}
 const t=e.target.closest('[data-track]');if(t){trackTheme=+t.dataset.track;rerender()}});
// page changes cross-fade where the browser supports it; the header and lesson sidebar stay put
function go(){if(!document.startViewTransition||matchMedia('(prefers-reduced-motion:reduce)').matches)return route();document.startViewTransition(route).ready.catch(()=>{})}
document.addEventListener('DOMContentLoaded',()=>{document.title=C.name;$('#foot').innerHTML=`<nav aria-label="Footer">${[['','Home'],['micro','Microeconomics'],['macro','Macroeconomics'],...RES,['settings','Settings']].map(([h,t])=>`<a href="#/${h}">${t}</a>`).join('')}</nav>${esc(C.name)} · ${esc(C.board)} Economics A (9EC0) · Independent study resource, not affiliated with or endorsed by Pearson.`;
 const nv=$('#nav'),mb=$('#menubtn');mb.onclick=()=>{const o=nv.classList.toggle('open');mb.setAttribute('aria-expanded',o)};
 document.addEventListener('click',e=>{const d=e.target.closest('.drop>button'),open=d&&d.getAttribute('aria-expanded')=='true';
  document.querySelectorAll('.drop>button').forEach(x=>x.setAttribute('aria-expanded',x==d&&!open));
  if(!e.target.closest('header.top'))closeNav();else if(e.target.closest('#nav a')&&e.target.closest('a').getAttribute('href')==location.hash)closeNav()});
 document.addEventListener('keydown',e=>{if(e.key=='Escape')closeNav()});
 document.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.matches&&e.target.matches('#q,#q2')&&e.target.value.trim()){location.hash='#/search/'+encodeURIComponent(e.target.value.trim());e.target.value='';closeNav()}});
 window.addEventListener('hashchange',go);route()});
})();

/* reading aids: collapse contents on small screens, back-to-top */
(()=>{const mq=matchMedia('(min-width:1180px)');
const fix=()=>document.querySelectorAll('details.toc').forEach(d=>{if(mq.matches)d.open=true});
new MutationObserver(()=>{document.querySelectorAll('details.toc:not([data-init])').forEach(d=>{d.dataset.init=1;d.open=mq.matches})}).observe(document.body,{childList:true,subtree:true});
mq.addEventListener('change',fix);
document.addEventListener('click',e=>{const a=e.target.closest('details.toc a[data-jump]');if(a&&!mq.matches)a.closest('details').open=false});
document.addEventListener('click',e=>{if(e.target.closest('summary')&&mq.matches&&e.target.closest('details.toc'))e.preventDefault()});
const b=document.createElement('button');b.type='button';b.className='totop';b.setAttribute('aria-label','Back to top');b.textContent='\u2191';b.hidden=true;
b.addEventListener('click',()=>scrollTo({top:0}));document.body.append(b);
addEventListener('scroll',()=>{b.hidden=scrollY<900},{passive:true});})();
