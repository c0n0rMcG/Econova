// Theme 3 diagram definitions (static). Coordinates 0-100. Equilibria are solved from the curves, not placed by eye.
(function(){
const {L,C,F,Ar,Pt,T,B,R,K,G,A,P,defs}=ECON_DG;
const g=(c,p,t,a,x,y)=>({x:x||'Quantity',y:y||'Price, cost and revenue',c,p:p||[],t:t||[],a:a||[]});
const root=(f,lo,hi)=>{let a=lo,b=hi,s=Math.sign(f(lo));for(let i=0;i<50;i++){const m=(a+b)/2;Math.sign(f(m))==s?a=m:b=m}return (a+b)/2};
const rect=(x,y1,y2,c,l,o)=>Ar([[0,y1],[x,y1],[x,y2],[0,y2]],c,l,o);
const cap=(fn,a,b,l,c,o)=>{while(fn(a)>97&&a<b)a+=.5;while(fn(b)>97&&b>a)b-=.5;return F(fn,a,b,l,c,o)};
// cost curves: AVC minimum at q=40; AC = AVC + fixed cost / q; MC cuts both at their minima
const avc=q=>20+.012*(q-40)**2, mc=q=>avc(q)+.024*q*(q-40), ac=q=>avc(q)+800/q;
const qAC=root(q=>mc(q)-ac(q),41,70);
const MC=(l)=>cap(mc,6,74,l||'MC',R), AC=(l)=>cap(ac,13,88,l||'AC',P), AVC=()=>cap(avc,6,82,'AVC',A);
const line=(a,b,l,c,q1)=>{const end=Math.min(q1||95,a/b);return L(0,a,end,a-b*end,l,c)};
const H=(y,l,c)=>L(0,y,88,y,l,c||B);
const firm=(price)=>{const q=root(x=>mc(x)-price,40,90);return{q,c:ac(q)}};
const pcFig=(price,label)=>{const {q,c}=firm(price);const hi=price>c+.5,lo=price<c-.5;
 return g([MC(),AC(),H(price,'AR = MR = D')],[Pt(q,price,'Q₁','P₁'),...(hi||lo?[Pt(q,c,null,'C₁')]:[])],[],hi||lo?[rect(q,Math.min(price,c),Math.max(price,c),hi?G:R,label,{lx:q*.35})]:[])};
const imperfect=(a,b,label)=>{const q=root(x=>a-2*b*x-mc(x),10,80),p=a-b*q,c=ac(q),hi=p>c+.5,lo=p<c-.5;
 return g([MC(),AC(),line(a,b,'AR = D',B),line(a,2*b,'MR',G,a/(2*b))],[Pt(q,p,'Q₁','P₁'),...(hi||lo?[Pt(q,c,null,'C₁')]:[]),Pt(q,mc(q),null,null,{l:'MR = MC'})],[],hi||lo?[rect(q,Math.min(p,c),Math.max(p,c),hi?G:R,label,{lx:q*.4})]:[])};

defs['sr-costs']={scen:['Marginal, average variable and average total cost','Average fixed cost','Diminishing marginal productivity behind the cost curves'],
 note:['MC cuts AVC and AC at their lowest points. The gap between AC and AVC is average fixed cost, which narrows as output rises.','AFC falls continuously because the same fixed cost is spread over more units.','Marginal product rises, then falls as more workers share the same fixed capital; MP cuts AP at the peak of AP. Falling MP means rising MC.'],
 draw:i=>i==0?g([MC(),AC(),AVC()],[],[],[],'Output','Cost'):i==1?g([cap(q=>800/q,9,90,'AFC',B)],[],[],[],'Output','Cost'):g([F(x=>20+2.4*x-.033*x*x,0,79,'MP',B),F(x=>20+1.2*x-.011*x*x,0,92,'AP',G)],[Pt(54.5,53,'L₁',null,{l:'MP = AP'})],[],[],'Number of workers (capital fixed)','Output per worker')};
const lrac=q=>q<35?30+.05*(q-35)**2:q>60?30+.035*(q-60)**2:30;
const srac=m=>F(q=>lrac(m)+(m<35?.1*(m-35):m>60?.07*(m-60):0)*(q-m)+.11*(q-m)**2,m-14,m+14,'',P,{w:1.8});
defs['lr-costs']={scen:['Long-run average cost and minimum efficient scale','Short-run curves and the long-run curve','External economies and diseconomies of scale'],
 note:['Economies of scale lower LRAC up to the minimum efficient scale; constant returns follow; then diseconomies raise it.','Each SRAC shows one size of plant. LRAC is the envelope that touches each: it shows the lowest average cost of any output when all factors can vary.','External economies shift the whole LRAC down for every firm in an industry; external diseconomies shift it up.'],
 draw:i=>i==0?g([cap(lrac,4,98,'LRAC',B)],[Pt(35,30,'MES',null)],[T(16,20,'economies of scale'),T(48,22,'constant returns'),T(80,20,'diseconomies')],[],'Output','Cost per unit'):i==1?g([cap(lrac,6,95,'LRAC',B),srac(18),srac(35),srac(48),srac(60),srac(78)],[],[T(20,85,'SRAC curves',{c:P})],[],'Output','Cost per unit'):g([cap(lrac,8,95,'LRAC',B),cap(q=>lrac(q)-14,4,98,'LRAC with external economies',G,{lp:[55,11]}),cap(q=>lrac(q)+18,14,90,'LRAC with external diseconomies',R,{lp:[24,60]})],[],[],[],'Output','Cost per unit')};
defs['revenue']={scen:['Price taker: AR = MR = demand','Price maker: AR and MR','Total revenue of a price maker'],
 note:['Every unit sells at the market price, so average and marginal revenue equal price.','To sell more, price must fall on all units, so MR lies below AR and falls twice as steeply for a straight demand curve. MR is zero where demand is unit elastic.','TR rises while MR is positive (elastic demand), peaks where MR = 0 and falls when MR is negative (inelastic demand).'],
 draw:i=>i==0?g([H(45,'D = AR = MR')],[Pt(0,45,null,'P')],[],[],'Quantity','Price and revenue'):i==1?g([line(90,1,'AR = D',B,90),line(90,2,'MR',G,45)],[Pt(45,45,'Q',null,{l:'PED = 1'})],[T(20,85,'elastic',{a:'start'}),T(68,35,'inelastic',{a:'start'})],[],'Quantity','Price and revenue'):g([F(q=>q*(90-q)/22,0,90,'TR',P,{lp:[72,62]})],[Pt(45,92,'Q',null,{l:'TR maximum (MR = 0)'})],[],[],'Quantity','Total revenue')};
defs['profit-types']={scen:['Supernormal profit (AR > AC)','Normal profit (AR = AC)','Loss (AR < AC)'],
 note:['At the profit-maximising output, price exceeds average cost. The shaded rectangle is supernormal profit.','Price equals average cost, which includes the opportunity cost of the owners’ resources.','Price is below average cost. The shaded rectangle is the loss.'],
 draw:i=>pcFig([60,ac(qAC),28][i],['supernormal profit','','loss'][i])};
defs['shutdown']={note:'Above P₂ the firm covers all costs. Between P₁ and P₂ it makes a loss but covers variable cost, so it produces in the short run. Below P₁ it shuts down at once. In the long run it leaves if price stays below P₂.',
 draw:()=>g([MC(),AC(),AVC(),H(ac(qAC),'',K),H(20,'',K)],[Pt(qAC,ac(qAC),'Q₂','P₂',{l:'break-even'}),Pt(40,20,'Q₁','P₁',{l:'shut-down'})],[],[],'Output','Price and cost')};
const market=(shift)=>g([line(90,1,'D',B,82),L(5,15,85,95,'S₁',R),L(5+shift,15,Math.min(92,85+shift),95-(shift>7?shift-7:0),'S₂',R,{dash:1})],[Pt(40,50,'Q₁','P₁'),Pt(40+shift/2,50-shift/2,'Q₂','P₂')],[],[],'Industry quantity','Price');
defs['pc-sr']={scen:['Firm making supernormal profit','Firm making a loss'],note:['The firm takes the market price and produces where MC = MR.','At a low market price the best output still makes a loss; the firm continues only if price is at least AVC.'],draw:i=>two(i==0,true)};
defs['pc-lr']={scen:['From supernormal profit to normal profit: industry and firm','From loss to normal profit: industry and firm','Firm: long-run equilibrium'],
 note:['Profit at P₁ attracts entry. Industry supply shifts right to S₂, price falls to P₂, the firm cuts output from q₁ to q₂ and supernormal profit disappears, while industry output rises to Q₂.','Losses at P₁ cause firms to leave. Supply shifts left to S₂, price rises to P₂, each surviving firm raises output to q₂ and makes normal profit, while industry output falls to Q₂.','P = MC (allocative efficiency) at the minimum of AC (productive efficiency).'],
 draw:i=>i<2?two(i==0):pcFig(ac(qAC),'')};
defs['mc-sr']={scen:['Short run: supernormal profit','Short run: loss'],note:['Differentiation gives a downward-sloping, fairly elastic demand curve. The firm produces where MC = MR and charges what demand allows.','Weak demand leaves price below average cost.'],
 draw:i=>i==0?imperfect(75,.5,'supernormal profit'):imperfect(50,.5,'loss')};
defs['mc-lr']={note:'Entry shifts each firm’s demand left until AR just touches AC: normal profit. Output is below minimum AC (excess capacity) and price exceeds MC.',
 draw:()=>imperfect(60,.5,'')};
defs['kinked']={scen:['The kinked demand curve','Price rigidity when costs change'],
 note:['Rivals do not follow a price rise (elastic demand above P₁) but match a price cut (inelastic demand below). The kink produces a gap in MR.','Marginal cost can move anywhere within the gap without changing the profit-maximising price or output.'],
 draw:i=>g([L(0,67,40,55,'',B),L(40,55,75,13,'D = AR',B),L(0,67,40,43,'',G),L(40,7,42.9,0,'MR',G),L(40,43,40,7,'',G,{dash:1}),...(i?[L(10,8,55,26,'MC₁',R),L(10,22,55,40,'MC₂',R)]:[])],[Pt(40,55,'Q₁','P₁')],[],[],'Quantity','Price, cost and revenue')};
const cell=(x,y)=>C([[x,y],[x+32,y],[x+32,y+30],[x,y+30],[x,y]],'',K,{w:2});
defs['game-theory']={note:'Figures are illustrative profits (£m): Firm A, then Firm B. Whatever the other does, each gains by choosing a low price, so both end up at (£4m, £4m), although (£7m, £7m) was available.',
 draw:()=>({noaxes:1,x:'',y:'',c:[cell(30,45),cell(62,45),cell(30,15),cell(62,15)],p:[],a:[Ar([[62,15],[94,15],[94,45],[62,45]],A,'')],
  t:[T(62,95,'Firm B',{b:1,sz:15}),T(46,81,'High price'),T(78,81,'Low price'),T(2,45,'Firm A',{a:'start',b:1,sz:15}),T(27,59,'High price',{a:'end'}),T(27,29,'Low price',{a:'end'}),T(46,59,'£7m , £7m',{sz:15}),T(78,59,'£2m , £10m',{sz:15}),T(46,29,'£10m , £2m',{sz:15}),T(78,29,'£4m , £4m',{sz:15,b:1}),T(78,21,'dominant strategy outcome',{sz:11})]})};
const AR=()=>line(90,.8,'AR = D',B), MR=()=>line(90,1.6,'MR',G,56);
defs['monopoly']={scen:['Profit maximisation','Welfare loss compared with a competitive outcome'],
 note:['Output is where MC = MR; price is read from the demand curve above. Barriers to entry allow supernormal profit to persist.','Taking constant marginal cost for comparison: competition would give Pc and Qc. Monopoly restricts output to Qm, transfers consumer surplus to profit and loses the triangle of welfare.'],
 draw:i=>i==0?imperfect(90,.8,'supernormal profit'):g([AR(),MR(),H(30,'MC = AC',R)],[Pt(37.5,60,'Qm','Pm'),Pt(75,30,'Qc','Pc')],[],[rect(37.5,30,60,A,'profit'),Ar([[37.5,60],[75,30],[37.5,30]],R,'welfare loss',{lx:49,ly:38})])};
defs['objectives']={note:'Profit maximisation: MC = MR (Qπ, Pπ). Revenue maximisation: MR = 0 (Qr, Pr). Sales maximisation: AR = AC, normal profit (Qs, Ps). Output rises and price falls from the first to the third.',
 draw:()=>{const q1=root(x=>82-1.6*x-mc(x),10,80),q2=82/1.6,q3=root(x=>82-.8*x-ac(x),45,95);
  return g([MC(),AC(),line(82,.8,'AR = D',B),line(82,1.6,'MR',G,51.25)],[Pt(q1,82-.8*q1,'Qπ','Pπ'),Pt(q2,82-.8*q2,'Qr','Pr'),Pt(q3,82-.8*q3,'Qs','Ps'),Pt(q1,mc(q1),null,null,{l:'MC = MR'})])}};
// two panels on one price scale: industry (left) fixes the price the firm (right) takes
const two=(profit,sr)=>{const p1=profit?60:28,p2=ac(qAC),Dx=p=>8+(90-p)*32/70,x1=Dx(p1),x2=Dx(p2),X=q=>55+q*.45;
 const S=(x,p,l,o)=>C([[Math.max(6,x-18),p-18*1.5],[Math.min(46,x+16),p+16*1.5]].map(([a,b])=>[a,Math.min(95,Math.max(7,b))]),l,R,o);
 const firmC=(fn,a,b,l,c)=>C(Array.from({length:41},(_,i)=>a+i*(b-a)/40).map(q=>[X(q),fn(q)]).filter(([,y])=>y<=95),l,c);
 const q1=firm(p1).q,c1=ac(q1),dash={dash:1,w:1.2};
 return{noaxes:1,x:'',y:'',p:[],
  a:[Ar([[55,Math.min(p1,c1)],[X(q1),Math.min(p1,c1)],[X(q1),Math.max(p1,c1)],[55,Math.max(p1,c1)]],profit?G:R,profit?'profit':'loss',{lx:63})],
  c:[C([[6,97],[6,5],[48,5]],'',K),C([[55,97],[55,5],[100,5]],'',K),C([[8,90],[40,20]],'D',B),S(x1,p1,'S₁'),...(sr?[]:[S(x2,p2,'S₂',{dash:1})]),
   firmC(mc,10,74,'MC',R),firmC(ac,16,88,'AC',P),C([[55,p1],[96,p1]],sr?'AR = MR = D':'AR₁ = MR₁',B),...(sr?[]:[C([[55,p2],[96,p2]],'AR₂ = MR₂',G)]),
   C([[6,p1],[55,p1]],'',K,dash),...(sr?[]:[C([[6,p2],[55,p2]],'',K,dash)]),C([[x1,5],[x1,p1]],'',K,dash),...(sr?[]:[C([[x2,5],[x2,p2]],'',K,dash)]),C([[X(q1),5],[X(q1),p1]],'',K,dash),...(sr?[]:[C([[X(qAC),5],[X(qAC),p2]],'',K,dash)])],
  t:sr?[T(27,101,'Industry',{b:1}),T(77,101,'Firm',{b:1}),T(2.5,p1,'P₁'),T(x1,1,'Q₁'),T(X(q1),1,'q₁')]:[T(27,101,'Industry',{b:1}),T(77,101,'Firm',{b:1}),T(2.5,p1,'P₁'),T(2.5,p2,'P₂'),T(x1,1,'Q₁'),T(x2,1,'Q₂'),T(X(q1)+(profit?1.5:-1.5),1,'q₁'),T(X(qAC)+(profit?-1.5:1.5),1,'q₂')]};
};
const pd=(a,b,name,xl,pl)=>{const q=(a-20)/(2*b),p=a-b*q;return g([line(a,b,'AR',B),line(a,2*b,'MR',G,a/(2*b)),H(20,'MC = AC',R)],[Pt(q,p,xl,pl),Pt(q,20,null,'C')],[T(55,90,name,{b:1})],[rect(q,20,p,G,'profit',{lx:q/2})])};
defs['price-discrimination']={scen:['Market A: less elastic demand (for example peak travel)','Market B: more elastic demand (for example off-peak travel)','Single price for both markets together'],
 note:['MR = MC gives a high price.','MR = MC gives a lower price to a more price-sensitive group.','For comparison: one price for the combined demand lies between the two. Discrimination raises total profit above the single-price profit; some consumers pay more and some less.'],
 draw:i=>{if(i==0)return pd(90,1,'Market A','Qa','Pa');if(i==1)return pd(60,.5,'Market B','Qb','Pb');
  // horizontal sum of q=90-p and q=120-2p
  return g([C([[0,90],[30,60],[95,38.3]],'AR (combined)',B),C([[0,90],[30,30]],'',G),L(30,30,30,50,'',G,{dash:1}),L(30,50,90,10,'MR',G),H(20,'MC = AC',R)],[Pt(75,45,'Q','P'),Pt(75,20,null,'C')],[],[rect(75,20,45,G,'profit',{lx:25})])}};
const nac=q=>15+1200/q;
defs['natural-monopoly']={note:'Average cost is still falling where it meets demand, so one firm can supply the market more cheaply than several. Unregulated: Qm, Pm. Average cost pricing: Q₂, P₂ (normal profit). Marginal cost pricing: Q₃, P₃, which is allocatively efficient but leaves a loss needing a subsidy.',
 draw:()=>{const qm=65/1.6,q2=(65+Math.sqrt(4225-3840))/1.6,q3=65/.8;return g([line(80,.8,'AR = D',B),line(80,1.6,'MR',G,50),cap(nac,14,95,'LRAC',P),H(15,'LRMC',R)],[Pt(qm,80-.8*qm,'Qm','Pm'),Pt(q2,80-.8*q2,'Q₂','P₂'),Pt(q3,15,'Q₃','P₃'),Pt(q3,nac(q3))],[],[rect(qm,nac(qm),80-.8*qm,G,'profit',{lx:qm/2}),rect(q3,15,nac(q3),R,'loss = subsidy',{lx:q3*.7})])}};
defs['monopoly-vs-pc']={scen:['Same costs','Monopoly gains large economies of scale'],
 note:['With identical costs, monopoly charges more and produces less than a competitive industry.','If monopoly lowers marginal cost enough, it can produce more and charge less than a competitive industry, though price still exceeds its own marginal cost.'],
 draw:i=>g([line(50,.4,'AR = D',B),line(50,.8,'MR',G,62),H(30,i?'MC competitive':'MC = AC',R),...(i?[H(2,'MC monopoly',P)]:[])],i?[Pt(60,26,'Qm','Pm'),Pt(50,30,'Qc','Pc')]:[Pt(25,40,'Qm','Pm'),Pt(50,30,'Qc','Pc')],[],i?[]:[Ar([[25,40],[50,30],[25,30]],R,'welfare loss',{lx:33,ly:33})],'Quantity','Price and cost')};
defs['efficiency']={scen:['Productive and allocative efficiency','X-inefficiency','Dynamic efficiency'],
 note:['Productive efficiency is output at minimum AC (A). Allocative efficiency is where price equals marginal cost (B). The two coincide only if demand passes through A.','Without competitive pressure, actual cost (point Y) is above the lowest attainable cost for that output (point X).','Investment in better methods and products lowers average cost, or raises demand, over time.'],
 draw:i=>i==0?g([MC(),AC(),line(100,.9,'D = AR',B,90)],[Pt(qAC,ac(qAC),'Qp',null,{l:'A'}),(()=>{const q=root(x=>100-.9*x-mc(x),40,80);return Pt(q,mc(q),'Qa','Pa',{l:'B'})})()]):i==1?g([AC('lowest attainable AC'),cap(q=>ac(q)+18,18,82,'actual AC',R)],[Pt(45,ac(45),'Q₁','C₁',{l:'X'}),Pt(45,ac(45)+18,null,'C₂',{l:'Y'})],[],[],'Output','Cost'):g([cap(ac,13,88,'AC₁',P),cap(q=>ac(q)-13,13,95,'AC₂ after innovation',G)],[Pt(qAC,ac(qAC),null,'C₁'),Pt(qAC,ac(qAC)-13,'Q','C₂')],[],[],'Output','Cost')};
const acl=q=>10+.5*q, mcl=q=>10+q, mrp=q=>80-.8*q;
const lab=(c,p,t,a)=>g(c,p,t,a,'Quantity of labour','Wage rate');
const MRP=()=>L(0,80,95,4,'MRPL = D',B), ACL=()=>L(0,10,95,57.5,'ACL = S',R), MCL=()=>L(0,10,82,92,'MCL',P);
const qm=70/1.8, qc=70/1.3;
defs['monopsony']={scen:['Monopsony wage and employment','Compared with a competitive labour market'],
 note:['The monopsonist hires where MCL = MRPL and pays only the wage needed to attract that many workers, read from the supply curve.','A competitive market would give Wc and Qc. Monopsony pays less and employs fewer.'],
 draw:i=>lab([MRP(),ACL(),MCL()],[Pt(qm,acl(qm),'Qm','Wm'),Pt(qm,mrp(qm),null,'MRP'),...(i?[Pt(qc,acl(qc),'Qc','Wc')]:[])])};
defs['monopsony-min-wage']={scen:['Minimum wage set at the competitive level','Modest minimum wage','Minimum wage set very high'],
 note:['The floor becomes the marginal cost of each extra worker up to Qc: pay and employment both rise.','Pay and employment still rise, but less.','Above the level where employment can gain: firms cut back to where MRPL equals the wage, and some who want work cannot find it.'],
 draw:i=>{const w=[acl(qc),33,55][i],qs=(w-10)/.5,qd=(80-w)/.8,q=Math.min(qs,qd);return lab([MRP(),ACL(),MCL(),L(0,w,Math.min(92,qs),w,'',A,{dash:1}),C(qs<82?[[0,w],[qs,w],[qs,10+qs],[82,92]]:[[0,w],[qs,w]],'MC of labour with floor',K,{w:3.5,lp:[qs+2,Math.min(88,14+qs)]})],[Pt(qm,acl(qm),'Qm','Wm'),Pt(q,w,i==0?'Qc':'Q₁',i==0?'Wc':'Wmin'),...(i==2?[Pt(qs,w,'Qs',null)]:[])])}};
defs['contestable']={note:'A lone firm protected by barriers would choose Qm and Pm. If entry and exit are costless, any profit invites hit-and-run entry, so the incumbent is pushed towards P₂ = AC, where only normal profit is earned.',
 draw:()=>{const q1=root(x=>75-x-mc(x),10,80),q2=root(x=>75-.5*x-ac(x),45,90);return g([MC(),AC(),line(75,.5,'AR = D',B),line(75,1,'MR',G,75)],[Pt(q1,75-.5*q1,'Qm','Pm'),Pt(q1,ac(q1),null,null),Pt(q2,ac(q2),'Q₂','P₂')],[],[rect(q1,ac(q1),75-.5*q1,G,'profit that invites entry',{lx:q1/2})])}};
const D=(d,l)=>L(Math.max(4,d+4),90+d-Math.max(4,d+4),Math.min(92,80+d),90+d-Math.min(92,80+d),l,B), S=(d,l)=>L(Math.max(4,8-d),Math.max(4,8-d)+d,Math.min(92,88-d),Math.min(92,88-d)+d,l,R);
defs['labour-demand']={scen:['Demand for labour is the MRP curve','Increase in demand for labour','More elastic and less elastic demand'],
 note:['MRPL = marginal physical product × marginal revenue. It falls as more are hired, mainly because of diminishing marginal productivity. At wage W₁ the firm hires Q₁.','A higher product price or higher productivity raises MRPL at every level of employment.','The same wage rise cuts employment by more where demand is elastic.'],
 draw:i=>i==0?lab([D(0,'MRPL = DL')],[Pt(30,60,'Q₂','W₂'),Pt(50,40,'Q₁','W₁')]):i==1?lab([D(0,'DL₁'),D(16,'DL₂')],[Pt(40,50,'Q₁','W₁'),Pt(56,50,'Q₂',null)]):lab([L(5,58,95,31,'elastic DL',G),L(30,90,65,10,'inelastic DL',B)],[Pt(50,44.5,'Q','W₁'),Pt(20,53.5,'Qe',null),Pt(46.1,53.5,'Qi','W₂')])};
defs['labour-supply']={scen:['Supply to an occupation','Supply shifts right','Individual backward-bending supply (extension)'],
 note:['A higher wage attracts more workers from other jobs and from inactivity.','More qualified people, immigration or better non-wage benefits raise supply at every wage.','Beyond some wage the income effect (taking more leisure) may outweigh the substitution effect.'],
 draw:i=>i==0?lab([S(0,'SL')],[Pt(30,30,'Q₁','W₁'),Pt(60,60,'Q₂','W₂')]):i==1?lab([S(0,'SL₁'),S(-16,'SL₂')],[Pt(40,40,'Q₁','W₁'),Pt(56,40,'Q₂',null)]):g([C(Array.from({length:42},(_,k)=>10+k*2).map(w=>[58-(w-65)**2*.018,w]),'SL',R)],[Pt(58,65,'H*','W*')],[],[],'Hours worked','Wage rate')};
defs['labour-eq']={scen:['Competitive equilibrium','Demand for labour rises','Supply of labour rises','Elastic supply: a demand rise mainly raises employment'],
 note:['The wage clears the market.','Wage and employment both rise.','Wage falls and employment rises.','When supply is elastic the wage rises little.'],
 draw:i=>i==0?lab([D(0,'DL'),S(0,'SL')],[Pt(45,45,'Qe','We')]):i==1?lab([D(0,'DL₁'),D(16,'DL₂'),S(0,'SL')],[Pt(45,45,'Q₁','W₁'),Pt(53,53,'Q₂','W₂')]):i==2?lab([D(0,'DL'),S(0,'SL₁'),S(-16,'SL₂')],[Pt(45,45,'Q₁','W₁'),Pt(53,37,'Q₂','W₂')]):lab([D(0,'DL₁'),D(16,'DL₂'),L(5,37,92,54,'SL',R)],[Pt(45.1,44.9,'Q₁','W₁'),Pt(58.5,47.5,'Q₂','W₂')])};
const floor=(w,l)=>L(0,w,90,w,l,A,{dash:1});
defs['trade-unions']={scen:['Union in a competitive labour market','Union facing a monopsonist'],
 note:['A negotiated wage above We cuts the quantity demanded and raises the quantity supplied, leaving unemployment of QS − QD.','A negotiated wage up to the competitive level can raise both pay and employment.'],
 draw:i=>i==0?lab([D(0,'DL'),S(0,'SL'),floor(62,'union wage Wu')],[Pt(45,45,'Qe','We'),Pt(28,62,'QD','Wu'),Pt(62,62,'QS',null)]):lab([MRP(),ACL(),MCL(),floor(acl(qc),'union wage Wu'),C([[0,acl(qc)],[qc,acl(qc)],[qc,10+qc],[82,92]],'MC with union wage',K,{w:3.5,lp:[56,62]})],[Pt(qm,acl(qm),'Qm','Wm'),Pt(qc,acl(qc),'Qu','Wu')])};
defs['min-wage']={scen:['Binding minimum wage','Inelastic demand and supply: small employment effect','Minimum wage below equilibrium'],
 note:['Employment falls from Qe to QD; QS − QD want work but cannot find it.','With steep curves the same floor has a small effect on employment.','A floor below the market wage has no effect.'],
 draw:i=>i==0?lab([D(0,'DL'),S(0,'SL'),floor(62,'Wmin')],[Pt(45,45,'Qe','We'),Pt(28,62,'QD','Wmin'),Pt(62,62,'QS',null)]):i==1?lab([L(30,82,58,12,'DL',B),L(32,12,60,82,'SL',R),floor(62,'Wmin')],[Pt(45.5,45,'Qe','We'),Pt(38,62,'QD','Wmin'),Pt(52,62,'QS',null)]):lab([D(0,'DL'),S(0,'SL'),floor(28,'Wmin')],[Pt(45,45,'Qe','We')])};
defs['max-wage']={scen:['Maximum wage below equilibrium','Inelastic supply: small shortage'],
 note:['The ceiling cuts the quantity supplied to QS and raises the quantity demanded to QD, so there is a shortage of QD − QS.','With inelastic supply the shortage is small and the main effect is a transfer from workers to employers.'],
 draw:i=>i==0?lab([D(0,'DL'),S(0,'SL'),floor(30,'Wmax')],[Pt(45,45,'Qe','We'),Pt(30,30,'QS','Wmax'),Pt(60,30,'QD',null)]):lab([D(0,'DL'),L(33,8,57,88,'SL',R),floor(30,'Wmax')],[Pt(44.3,45.7,'Qe','We'),Pt(39.6,30,'QS','Wmax'),Pt(60,30,'QD',null)])};
defs['labour-immobility']={scen:['Declining occupation or region','Expanding occupation or region'],
 note:['Demand falls. Workers who cannot move or retrain stay, so wages fall or, if wages are sticky, unemployment rises.','Demand rises but supply is inelastic because workers cannot easily enter, so the wage rises sharply and employment rises little. While pay is still at W₁, the gap up to QD appears as vacancies.'],
 draw:i=>i==0?lab([D(0,'DL₁'),D(-18,'DL₂'),L(22,5,68,92,'SL',R)],[Pt(43.8,46.2,'Q₁','W₁'),Pt(37.6,34.4,'Q₂','W₂')]):lab([D(0,'DL₁'),D(18,'DL₂'),L(22,5,68,92,'SL',R)],[Pt(43.8,46.2,'Q₁','W₁'),Pt(50,58,'Q₂','W₂'),Pt(61.8,46.2,'QD',null)])};
defs['price-regulation']={scen:['Price cap between the monopoly price and average cost','Price cap at marginal cost'],
 note:['With cap Pr the firm’s MR equals Pr up to Qr, so it expands output and charges less.','P = MC is allocatively efficient. With the costs shown the firm still covers average cost; where average cost is above marginal cost it would need a subsidy.'],
 draw:i=>{const q1=root(x=>90-1.6*x-mc(x),10,80),qa=root(x=>90-.8*x-mc(x),40,80),pr=i?mc(qa):(90-.8*q1+mc(qa))/2,qr=(90-pr)/.8;return g([MC(),AC(),AR(),MR(),L(0,pr,qr,pr,'',A,{dash:1})],[Pt(q1,90-.8*q1,'Qm','Pm'),Pt(i?qa:Math.min(qr,qa),pr,'Qr','Pr')])}};
defs['gov-int-monopoly']={scen:['Lump-sum tax on profit','Specific (per unit) tax','Subsidy per unit'],
 note:['A lump-sum or percentage profit tax does not change MC or MR, so price and output are unchanged; only average cost rises and profit falls.','A per-unit tax raises MC: output falls and price rises, so consumers bear part of it.','A per-unit subsidy lowers MC: output rises and price falls, at a cost to taxpayers.'],
 draw:i=>{const q1=root(x=>90-1.6*x-mc(x),10,80);if(i==0)return g([MC(),cap(ac,13,80,'AC₁',P),cap(q=>ac(q)+500/q,18,80,'AC₂',A),AR(),MR()],[Pt(q1,90-.8*q1,'Q₁','P₁'),Pt(q1,ac(q1),null,'C₁'),Pt(q1,ac(q1)+500/q1,null,'C₂')]);
  const t=i==1?14:-12,q2=root(x=>90-1.6*x-mc(x)-t,10,85);return g([MC('MC₁'),cap(q=>mc(q)+t,i==1?6:10,i==1?60:80,'MC₂',A),AR(),MR()],[Pt(q1,90-.8*q1,'Q₁','P₁'),Pt(q2,90-.8*q2,'Q₂','P₂')])}};
})();
