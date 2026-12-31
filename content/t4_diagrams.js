// Theme 4 diagram definitions (static). Coordinates 0-100.
(function(){
const {L,C,F,Ar,Pt,T,B,R,K,G,A,P,defs}=ECON_DG;
const g=(c,p,t,a,x,y)=>({x:x||'Quantity',y:y||'Price',c,p:p||[],t:t||[],a:a||[]});
// domestic demand P = 90 - 0.8Q and supply P = 10 + 0.8Q
const D=()=>L(0,90,95,14,'Sd'.replace('Sd','D'),B), S=()=>L(0,10,95,86,'S domestic',R);
const qd=p=>(90-p)/.8, qs=p=>(p-10)/.8;
const H=(y,l,c)=>L(0,y,95,y,l,c||G,{dash:1});
const poly=(pts,c,l,o)=>Ar(pts,c,l,o);
const box=(x,y,w,h,c)=>C([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],'',c||K,{w:2});

defs['comparative-advantage']={scen:['Production possibilities of two countries','Gains from trade for Country B','Gains from trade for Country A'],
 note:['A can make up to 80 units of wheat or 40 of cloth; B up to 30 wheat or 30 cloth. A has an absolute advantage in both. The opportunity cost of 1 cloth is 2 wheat in A and 1 wheat in B, so B has the comparative advantage in cloth and A in wheat.','B specialises in cloth and trades at 1 cloth = 1.5 wheat: it can consume beyond its own frontier (point outside PPF).','A specialises in wheat and trades at the same rate: it too can consume beyond its own frontier.'],
 draw:i=>{const a=L(0,80,40,0,'PPF A',B,{lp:[5,70]}),b=L(0,30,30,0,'PPF B',R,{lp:[21,11]});return i==0?g([a,b],[],[],[],'Cloth','Wheat'):i==1?g([b,L(0,45,30,0,'trading line',G,{dash:1,lp:[2,45]})],[Pt(15,15,null,null,{l:'without trade'}),Pt(15,22.5,null,null,{l:'with trade'})],[],[],'Cloth','Wheat'):g([a,L(0,80,53.3,0,'trading line',G,{dash:1,lp:[46,10]})],[Pt(15,50,null,null,{l:'without trade'}),Pt(15,57.5,null,null,{l:'with trade'})],[],[],'Cloth','Wheat')}};
const Pw=34;
defs['free-trade']={scen:['No trade','Free trade at the world price (importing)','Free trade: exporting'],
 note:['The market clears at home at Pd.','At the world price Pw domestic firms supply Q₁ and consumers buy Q₂; the difference is imported. Consumers gain more than producers lose.','Where the world price is above the home price, the country exports Q₂ − Q₁. Producers gain more than consumers lose.'],
 draw:i=>i==0?g([D(),S()],[Pt(50,50,'Qd','Pd')]):i==1?g([D(),S(),H(Pw,'world supply Sw')],[Pt(qs(Pw),Pw,'Q₁','Pw'),Pt(qd(Pw),Pw,'Q₂',null)],[T(50,Pw-7,'imports',{c:G,b:1})],[poly([[0,50],[50,50],[qd(Pw),Pw],[0,Pw]],G,'gain in CS',{lx:40,ly:42})]):g([D(),S(),H(66,'world price Pw')],[Pt(qd(66),66,'Q₁','Pw'),Pt(qs(66),66,'Q₂',null)],[T(50,71,'exports',{c:G,b:1})])};
const Pt_=46;
defs['tariff']={note:'The tariff raises the price from Pw to Pw + t. Imports fall from Q₁Q₄ to Q₂Q₃. Area A goes to domestic producers, C is government revenue and B and D are the welfare losses.',
 draw:()=>{const q1=qs(Pw),q2=qs(Pt_),q3=qd(Pt_),q4=qd(Pw);return g([D(),S(),H(Pw,'Sw'),H(Pt_,'Sw + t',A)],[Pt(q1,Pw,'Q₁','Pw'),Pt(q2,Pt_,'Q₂','Pw+t'),Pt(q3,Pt_,'Q₃',null),Pt(q4,Pw,'Q₄',null)],[],
  [poly([[0,Pw],[q1,Pw],[q2,Pt_],[0,Pt_]],B,'A',{lx:14}),poly([[q1,Pw],[q2,Pw],[q2,Pt_]],R,'B'),poly([[q2,Pw],[q3,Pw],[q3,Pt_],[q2,Pt_]],G,'C revenue'),poly([[q3,Pw],[q4,Pw],[q3,Pt_]],R,'D')])}};
defs['quota']={note:'A quota limits imports to a fixed amount. Supply to the home market becomes domestic supply plus the quota, and the price rises from Pw to Pq. The shaded rectangle is the quota rent, which goes to whoever holds the import rights rather than to government (unless licences are sold).',
 draw:()=>{const Pq=46,q=qd(Pq)-qs(Pq),x2=qs(Pq),x3=qd(Pq);return g([D(),S(),H(Pw,'Sw'),L(qs(Pw)+q,Pw,95,10+.8*(95-q),'S + quota',A)],[Pt(qs(Pw),Pw,'Q₁','Pw'),Pt(x2,Pq,'Q₂','Pq'),Pt(x3,Pq,'Q₃',null),Pt(qd(Pw),Pw,'Q₄',null)],[],[poly([[x2,Pw],[x3,Pw],[x3,Pq],[x2,Pq]],G,'quota rent')])}};
defs['export-subsidy']={scen:['Subsidy to domestic producers (import-competing)','Export subsidy'],
 note:['The subsidy shifts domestic supply down. Price stays at Pw, so consumers buy the same amount, but home output rises and imports fall. Taxpayers pay the subsidy per unit times Q₃.','With a guaranteed Pw + s on exports, firms sell at home only at that higher price: home consumption falls, output rises and exports grow.'],
 draw:i=>{if(i==0){const s=14,q1=qs(Pw),q3=qs(Pw+s),q4=qd(Pw);return g([D(),S(),L(17.5,10,95,10+.8*95-s,'S + subsidy',A),H(Pw,'Sw')],[Pt(q1,Pw,'Q₁','Pw'),Pt(q3,Pw,'Q₃',null),Pt(q4,Pw,'Q₄',null),Pt(q3,Pw+s,null,null,{l:''})],[],[poly([[0,Pw],[q3,Pw],[q3,Pw+s],[0,Pw+s]],A,'subsidy cost',{lx:18}),poly([[q1,Pw],[q3,Pw],[q3,Pw+s]],R,'DWL')])}
  const w=58,s=14;return g([D(),S(),H(w,'Pw'),H(w+s,'Pw + s',A)],[Pt(qd(w),w,'C₁','Pw'),Pt(qs(w),w,'Q₁',null),Pt(qd(w+s),w+s,'C₂','Pw+s'),Pt(qs(w+s),w+s,'Q₂',null)],[],[poly([[qd(w+s),w],[qs(w+s),w],[qs(w+s),w+s],[qd(w+s),w+s]],A,'subsidy cost')])}};
defs['terms-of-trade']={scen:['Index of export and import prices','Demand for exports rises'],note:['Terms of trade = (export price index ÷ import price index) × 100. A rise is an “improvement”: each unit of exports buys more imports.','Higher demand for the exported good raises its price. If import prices are unchanged, the terms of trade improve.'],
 draw:i=>i==0?g([L(0,50,95,72,'export prices',B),L(0,50,95,58,'import prices',R),L(0,50,95,63,'terms of trade',G,{dash:1})],[],[],[],'Time','Index (both price series start at 100)'):g([L(0,80,85,12,'D₁',B),L(15,88,95,24,'D₂',B),L(0,15,90,87,'S',R)],[Pt(36.1,43.9,'Q₁','P₁'),Pt(54.1,58.3,'Q₂','P₂')],[],[],'Quantity of exports','Export price')};
const fxD=(d,l)=>L(Math.max(5,d+5),90+d-Math.max(5,d+5),Math.min(92,80+d),90+d-Math.min(92,80+d),l,B), fxS=(d,l)=>L(Math.max(5,8-d),Math.max(5,8-d)+d,Math.min(92,88-d),Math.min(92,88-d)+d,l,R);
const fx=(c,p,t,a)=>g(c,p,t,a,'Quantity of pounds','Price of £ (in $)');
defs['fx-floating']={scen:['Appreciation: demand for the currency rises','Depreciation: demand falls','Depreciation: supply of the currency rises'],
 note:['More exports, inward investment or higher interest rates raise demand for pounds.','Weaker demand for exports or lower interest rates reduce demand.','More imports or investment abroad mean more pounds are sold.'],
 draw:i=>i<2?fx([fxD(0,'D₁'),fxD(i?-16:16,'D₂'),fxS(0,'S')],[Pt(45,45,'Q₁','e₁'),Pt(i?37:53,i?37:53,'Q₂','e₂')]):fx([fxD(0,'D'),fxS(0,'S₁'),fxS(-16,'S₂')],[Pt(45,45,'Q₁','e₁'),Pt(53,37,'Q₂','e₂')])};
defs['fx-fixed-managed']={scen:['Fixed rate: central bank buys its currency','Fixed rate: central bank sells its currency','Managed float within a band'],
 note:['Demand falls and the rate would drop. The central bank buys its currency with foreign reserves, restoring demand (or raises interest rates).','Demand rises and the rate would climb. The central bank sells its currency and builds reserves.','The rate floats between limits; the authorities act only when it approaches them.'],
 draw:i=>i<2?fx([fxD(i?16:-16,'D₂ market'),fxD(0,'D₁ / after intervention'),fxS(0,'S'),L(0,45,95,45,'fixed rate',G,{dash:1})],[Pt(45,45,'Q₁',null),Pt(i?53:37,i?53:37,'Q₂','e₂')]):g([L(0,70,95,70,'upper limit',R,{dash:1}),L(0,30,95,30,'lower limit',R,{dash:1}),C([[0,50],[10,60],[18,68],[24,62],[35,52],[45,36],[52,32],[60,44],[72,55],[80,66],[95,58]],'exchange rate',B)],[],[],[],'Time','Exchange rate')};
defs['marshall-lerner-j']={note:'After a depreciation at time t the current account first worsens, because volumes are slow to change while imports cost more. It improves later if the sum of the price elasticities of demand for exports and imports exceeds 1 (Marshall–Lerner condition).',
 draw:()=>g([L(0,45,95,45,'',K,{w:1.5}),C([[0,35],[15,35],[22,28],[30,23],[40,26],[50,38],[58,48],[68,58],[80,65],[95,68]],'current account',B)],[Pt(15,35,'t',null)],[T(3,49,'balance = 0',{a:'start',sz:11}),T(32,16,'short run: worsens'),T(75,75,'long run: improves')],[],'Time','Current account balance')};
defs['competitiveness']={scen:['Unit labour costs','Effect on export demand'],note:['Unit labour cost = labour cost per worker ÷ output per worker. It rises when pay grows faster than productivity.','Lower relative unit costs shift export supply down, raising the quantity sold abroad at a lower price.'],
 draw:i=>i==0?g([L(0,40,95,80,'Country X',R),L(0,40,95,52,'Country Y',G)],[],[],[],'Time','Unit labour cost index'):g([L(0,85,90,13,'D for exports',B),L(0,30,80,94,'S₁',R),L(0,14,95,90,'S₂ (higher productivity)',A)],[Pt(34.4,57.5,'Q₁','P₁'),Pt(44.4,49.5,'Q₂','P₂')],[],[],'Quantity of exports','Price')};
const lz=(k)=>Array.from({length:21},(_,i)=>[i*5,100*Math.pow(i/20,k)*.92]);
const scale=d=>d.map(([x,y])=>[x*.92,y]);
defs['lorenz']={scen:['The Lorenz curve and Gini coefficient','Comparing two distributions'],note:['The further the curve bows from the line of equality, the greater the inequality. Gini = A ÷ (A + B): 0 is perfect equality, 1 is perfect inequality.','Country Y’s curve lies further from equality than X’s: income is more unequal. If curves cross, ranking is ambiguous.'],
 draw:i=>{const eqL=L(0,0,92,92,'line of equality',K),c=scale(lz(2.2));return i==0?g([eqL,C(c,'Lorenz curve',B,{lp:[60,20]})],[],[T(55,44,'A',{b:1,sz:16}),T(74,12,'B',{b:1,sz:16}),T(92,-5,'100'),T(-4,91,'100'),T(-3,-5,'0')],[poly([...c,[0,0]],A,'')],'Cumulative % of households','Cumulative % of income'):g([eqL,C(scale(lz(1.6)),'Country X',G,{lp:[62,50]}),C(scale(lz(3.2)),'Country Y',R,{lp:[72,22]})],[],[],[],'Cumulative % of households','Cumulative % of income')}};
const node=(x,y,t)=>[box(x-16,y-6,32,12),T(x,y-2,t,{sz:12})];
const cycle=(labels,extra)=>{const pos=[[50,90],[83,55],[76,12],[24,12],[17,55]];const c=[],t=[];pos.forEach(([x,y],i)=>{const n=node(x,y,labels[i]);c.push(n[0]);t.push(n[1]);const [nx,ny]=pos[(i+1)%5],dx=nx-x,dy=ny-y,m=Math.hypot(dx,dy),ux=dx/m,uy=dy/m,s=[x+ux*18,y+uy*12],e=[nx-ux*18,ny-uy*12];c.push(C([s,e],'',B,{w:2.5}),C([[e[0]-3*ux-2*uy,e[1]-3*uy+2*ux],e,[e[0]-3*ux+2*uy,e[1]-3*uy-2*ux]],'',B,{w:2.5}))});return{noaxes:1,x:'',y:'',c,p:[],a:[],t:[...t,...(extra||[])]}};
defs['poverty-cycle']={note:'Each stage causes the next, so low income can reproduce itself. Aid, investment, education or credit can break the circle at different points.',
 draw:()=>cycle(['Low income','Low saving','Low investment','Low capital','Low productivity'])};
defs['lewis']={note:'Surplus labour in agriculture can move to industry at a wage (W) just above subsistence. Industrial profits are reinvested, shifting labour demand (MPL) out and drawing in more workers.',
 draw:()=>g([L(0,80,60,8,'MPL₁',B),L(10,95,85,12,'MPL₂',B),H(30,'wage W',A)],[Pt(41.7,30,'L₁','W'),Pt(68.7,30,'L₂',null)],[],[poly([[0,30],[0,80],[41.7,30]],G,'profit',{lx:13,ly:45})],'Industrial employment','Wage / marginal product')};
defs['harrod-domar']={note:'Growth ≈ savings ratio ÷ capital–output ratio. A low savings ratio means little investment and slow growth: the savings gap.',
 draw:()=>cycle(['Saving','Investment','Larger capital stock','Higher output','Higher income'])};
defs['commodity-volatility']={scen:['Supply shock with inelastic demand','Demand fall with inelastic supply'],note:['A poor harvest shifts supply left: price rises sharply because demand is inelastic.','A world slowdown shifts demand left: price falls sharply because supply cannot adjust quickly.'],
 draw:i=>i==0?g([L(30,90,62,10,'D',B),L(35,15,65,87,'S₁',R),L(25,25,55,97,'S₂',R)],[Pt(47.76,45.6,'Q₁','P₁'),Pt(40.8,63,'Q₂','P₂')]):g([L(20,90,75,20,'D₁',B),L(5,75,60,5,'D₂',B),L(35,10,62,90,'S',R)],[Pt(50,54.4,'Q₁','P₁'),Pt(41.8,28.2,'Q₂','P₂')])};
const table=(cells)=>({noaxes:1,x:'',y:'',c:cells.map(([y])=>box(5,y,90,18)),p:[],a:[],t:cells.flatMap(([y,h,s])=>[T(50,y+11,h,{b:1,sz:14}),T(50,y+4,s,{sz:12})])});
defs['bop']={note:'The accounts sum to zero apart from errors and omissions: a current account deficit is matched by net inflows on the capital and financial accounts.',
 draw:()=>table([[78,'Current account','goods + services + primary income + secondary income'],[55,'Capital account','transfers of capital assets (usually small)'],[32,'Financial account','FDI, portfolio investment, loans and deposits, reserves'],[9,'Net errors and omissions','balancing item']])};
defs['financial-failure']={note:'When decision makers expect to keep gains but pass losses to others, they take more risk than is socially desirable.',
 draw:()=>cycle(['Expect rescue','Take more risk','Profits in good times','Large losses in crisis','Taxpayers bear cost'])};
defs['loanable-funds']={scen:['Equilibrium interest rate','Higher saving lowers the rate','More demand for borrowing raises the rate'],
 note:['The supply of loanable funds comes from savers; demand from borrowers. The interest rate balances them.','More saving shifts supply right.','More investment or government borrowing shifts demand right.'],
 draw:i=>{const x=['Quantity of loanable funds','Interest rate'];return i==0?g([fxD(0,'D'),fxS(0,'S')],[Pt(45,45,'Q','r')],[],[],...x):i==1?g([fxD(0,'D'),fxS(0,'S₁'),fxS(-16,'S₂')],[Pt(45,45,'Q₁','r₁'),Pt(53,37,'Q₂','r₂')],[],[],...x):g([fxD(0,'D₁'),fxD(16,'D₂'),fxS(0,'S')],[Pt(45,45,'Q₁','r₁'),Pt(53,53,'Q₂','r₂')],[],[],...x)}};
defs['crowding-out']={note:'Extra government borrowing raises demand for funds and the interest rate from r₁ to r₂. Private borrowing falls from Q₁ to Qp: this is crowding out. It is weak when there is spare saving or the central bank holds rates down.',
 draw:()=>g([fxD(0,'D private'),fxD(20,'D private + government'),fxS(0,'S')],[Pt(45,45,'Q₁','r₁'),Pt(55,55,'Q₂','r₂'),Pt(35,55,'Qp',null)],[],[],'Quantity of loanable funds','Interest rate')};
})();
