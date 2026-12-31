// Theme 2 diagram definitions (static). Coordinates 0-100.
(function(){
const {L,C,F,Ar,Pt,T,B,R,K,G,A,P,defs}=ECON_DG;
const PL='Price level', Y='Real national output';
const g=(c,p,t,a,x,y)=>({x:x||Y,y:y||PL,c,p:p||[],t:t||[],a:a||[]});

const ad=(d,l)=>{const a=Math.max(8,d+4),b=Math.min(92,100+d-6);return L(a,100+d-a,b,100+d-b,l||'AD',B)};
const as=(d,l)=>{const a=Math.max(8,6-d),b=Math.min(92,92-d);return L(a,a+d,b,b+d,l||'SRAS',R)};
const V=(x,l,c)=>L(x,0,x,95,l,c||P);
const eq=(x,y,xl,yl)=>Pt(x,y,xl||'Y₁',yl||'P₁');
const K1=(dx,l,c)=>C([[5,28],[35+dx,28],[50+dx,31],[60+dx,39],[67+dx,52],[70+dx,68],[70+dx,95]],l||'LRAS',c||P);

// 2.2 aggregate demand
defs['ad-curve']={scen:['Movement along AD','Increase in AD (shift right)','Decrease in AD (shift left)'],
 note:['A change in the price level alone moves the economy along AD.','A rise in C, I, G or X − M at every price level shifts AD right.','A fall in C, I, G or X − M at every price level shifts AD left.'],
 draw:i=>i==0?g([ad(0)],[Pt(30,70,'Y₁','P₁'),Pt(70,30,'Y₂','P₂')]):i==1?g([ad(0,'AD₁'),ad(16,'AD₂')],[eq(50,50),Pt(66,50,'Y₂',null)]):g([ad(0,'AD₁'),ad(-16,'AD₂')],[eq(50,50),Pt(34,50,'Y₂',null)])};
defs['ad-components']={scen:['Consumption or investment rises','Government spending falls or net trade worsens'],
 note:['Lower interest rates, higher confidence or rising wealth raise C and I: AD shifts right.','Spending cuts, or falling exports and rising imports, reduce the total: AD shifts left.'],
 draw:i=>g([ad(0,'AD₁'),ad(i?-16:16,'AD₂'),as(0)],[eq(50,50),Pt(i?42:58,i?42:58,'Y₂','P₂')])};
// 2.3 aggregate supply
defs['sras']={scen:['Movement along SRAS','SRAS shifts left (costs rise)','SRAS shifts right (costs fall)'],
 note:['A change in the price level, with costs per unit of input unchanged, moves along SRAS.','Dearer energy or raw materials, a weaker pound or higher indirect taxes raise costs: less is supplied at each price level.','Cheaper energy or imports, or lower indirect taxes, reduce costs.'],
 draw:i=>i==0?g([as(0)],[Pt(30,30,'Y₁','P₁'),Pt(70,70,'Y₂','P₂')]):g([as(0,'SRAS₁'),as(i==1?16:-16,'SRAS₂')],[eq(50,50),Pt(i==1?34:66,50,'Y₂',null)])};
defs['lras-classical']={scen:['Classical LRAS','Short run and long run together'],
 note:['In the classical view output in the long run is set by productive capacity (Yfe), whatever the price level.','Long-run equilibrium: AD, SRAS and LRAS meet at the same point.'],
 draw:i=>i==0?g([V(50,'LRAS')],[Pt(50,0,'Yfe',null,{nodot:1})]):g([ad(0),as(0),V(50,'LRAS')],[eq(50,50,'Yfe')])};
defs['lras-keynesian']={note:'Flat: much spare capacity, output can rise without higher prices. Rising: bottlenecks appear. Vertical: full capacity, extra demand only raises prices.',
 draw:()=>g([K1(0)],[Pt(70,0,'Yfe',null,{nodot:1})],[T(20,22,'spare capacity'),T(52,48,'bottlenecks',{a:'end'}),T(73,80,'full capacity',{a:'start'})])};
defs['lras-shift']={scen:['Classical LRAS shifts right','Keynesian LRAS shifts right','Classical LRAS shifts left'],
 note:['More or better factors of production raise capacity from Y₁ to Y₂ and the price level falls.','Capacity rises. With the economy near full capacity, output rises and the price level falls; in deep recession there would be little effect.','Lost capacity (for example destroyed capital or a smaller labour force) reduces output and raises the price level.'],
 draw:i=>i==1?g([ad(12),K1(-6,'LRAS₁'),K1(10,'LRAS₂',G)],[Pt(60.5,51.5,'Y₁','P₁'),Pt(73,39,'Y₂','P₂')]):g([ad(0),V(i?60:40,'LRAS₁'),V(i?40:60,'LRAS₂',G)],[Pt(i?60:40,i?40:60,'Y₁','P₁'),Pt(i?40:60,i?60:40,'Y₂','P₂')])};
// 2.4 national income
const box=(x,y,w,h,l,c)=>C([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],'',c||K,{w:2});
const arrow=(pts,c)=>{const [a,b]=pts.slice(-2),dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy),ux=dx/n,uy=dy/n;return[C(pts,'',c,{w:2.5}),C([[b[0]-3*ux-2*uy,b[1]-3*uy+2*ux],b,[b[0]-3*ux+2*uy,b[1]-3*uy-2*ux]],'',c,{w:2.5})]};
const flow=(open)=>({noaxes:1,x:'',y:'',c:[box(0,40,22,22),box(78,40,22,22),...arrow([[89,62],[89,82],[11,82],[11,62]],R),...arrow([[22,57],[78,57]],B),...arrow([[78,45],[22,45]],A),...arrow([[11,40],[11,20],[89,20],[89,40]],G),
 ...(open?[...arrow([[30,20],[30,5]],P),...arrow([[70,5],[70,20]],P)]:[])],
 p:[],a:[],t:[T(11,50,'Households',{b:1}),T(89,50,'Firms',{b:1}),T(50,86,'factor incomes: rent, wages, interest, profit',{c:R}),T(50,61,'factor services',{c:B}),T(50,49,'goods and services',{c:A}),T(50,24,'spending on goods and services',{c:G}),
  ...(open?[T(30,-1,'withdrawals: S + T + M',{c:P,b:1}),T(70,-1,'injections: I + G + X',{c:P,b:1})]:[])]});
defs['circular-flow']={scen:['Simple two-sector flow','Open economy with injections and withdrawals'],
 note:['With no saving, taxes or trade, all income is spent and returns to firms.','Withdrawals leak out of the flow; injections add to it. National income is stable when planned injections equal planned withdrawals.'],
 draw:i=>flow(i==1)};
defs['adas-equilibrium']={scen:['Equilibrium','AD increases','AD decreases','SRAS decreases','SRAS increases'],
 note:['Planned spending equals planned output at P₁ and Y₁.','Price level and real output both rise.','Price level and real output both fall.','Price level rises while output falls (stagflation).','Price level falls while output rises.'],
 draw:i=>i==0?g([ad(0),as(0)],[eq(50,50,'Yₑ','Pₑ')]):i<3?g([ad(0,'AD₁'),ad(i==1?16:-16,'AD₂'),as(0)],[eq(50,50),Pt(i==1?58:42,i==1?58:42,'Y₂','P₂')]):g([ad(0),as(0,'SRAS₁'),as(i==3?16:-16,'SRAS₂')],[eq(50,50),Pt(i==3?42:58,i==3?58:42,'Y₂','P₂')])};
defs['ad-shift-effects']={scen:['Keynesian: with much spare capacity','Keynesian: near full capacity','Keynesian: at full capacity','Classical: long-run adjustment'],
 note:['Output rises, price level unchanged.','Both output and the price level rise.','Only the price level rises.','AD rises: in the short run output rises to Y₂ (B). Costs then adjust, SRAS shifts left, and output returns to Yfe at a higher price level (C).'],
 draw:i=>i==0?g([K1(0),ad(-42,'AD₁'),ad(-22,'AD₂')],[Pt(30,28,'Y₁','P₁'),Pt(50,31,'Y₂',null)]):i==1?g([K1(0),ad(0,'AD₁'),ad(14,'AD₂')],[Pt(58,37,'Y₁','P₁'),Pt(65.5,48.5,'Y₂','P₂')]):i==2?g([K1(0),ad(46,'AD₁'),ad(62,'AD₂')],[Pt(70,76,'Yfe','P₁'),Pt(70,92,null,'P₂')]):g([V(50,'LRAS'),ad(0,'AD₁'),ad(20,'AD₂'),as(0,'SRAS₁'),as(20,'SRAS₂')],[Pt(50,50,'Yfe','P₁',{l:'A'}),Pt(60,60,'Y₂','P₂',{l:'B'}),Pt(50,70,null,'P₃',{l:'C'})])};
defs['multiplier']={note:'The injection first shifts AD from AD₁ to AD₂. Successive rounds of spending carry it on to AD₃, so output rises by more than the injection.',
 draw:()=>g([K1(8),ad(-36,'AD₁'),ad(-24,'AD₂'),ad(-6,'AD₃')],[Pt(36,28,'Y₁','P₁'),Pt(47.5,28.5,'Y₂',null),Pt(63,31,'Y₃',null)],[T(28,86,'AD₁→AD₂: initial injection',{a:'start'}),T(28,78,'AD₂→AD₃: further rounds',{a:'start'})])};
// 2.5 growth
const ppf=(r,l,c)=>C(Array.from({length:31},(_,i)=>[r*Math.sin(i*Math.PI/60),r*Math.cos(i*Math.PI/60)]),l,c||K,{lp:[r*.42,r*.9]});
defs['actual-potential']={scen:['On a production possibility frontier','On AD/AS'],
 note:['A to B: actual growth (idle resources brought into use). PPF₁ to PPF₂: potential growth.','AD shifting right raises actual output; LRAS shifting right raises potential output.'],
 draw:i=>i==0?g([ppf(65,'PPF₁'),ppf(88,'PPF₂',G)],[Pt(30,30,null,null,{l:'A'}),Pt(46,46,null,null,{l:'B'})],[],[],'Consumer goods','Capital goods'):g([ad(0,'AD₁'),ad(20,'AD₂'),V(55,'LRAS₁'),V(70,'LRAS₂',G),as(0)],[eq(50,50),Pt(60,60,'Y₂','P₂')])};
defs['output-gap-neg']={scen:['Classical view','Keynesian view'],note:['Actual output Y₁ is below potential Yfe: there is spare capacity.','In the Keynesian view the economy can remain at Y₁ without returning to Yfe by itself.'],
 draw:i=>i==0?g([ad(-20),as(0),V(55,'LRAS')],[eq(40,40),Pt(55,0,'Yfe',null,{nodot:1})],[T(47.5,6,'gap',{c:R,b:1})],[Ar([[40,0],[55,0],[55,3],[40,3]],R,'')]):g([K1(0),ad(-22)],[Pt(50,31,'Y₁','P₁'),Pt(70,0,'Yfe',null,{nodot:1})],[T(52,10,'negative output gap',{c:R,b:1})],[Ar([[50,0],[70,0],[70,3],[50,3]],R,'')])};
defs['output-gap-pos']={note:'Demand pushes actual output beyond the sustainable level for a time: overtime, shortages and rising prices.',
 draw:()=>g([ad(20),as(0),V(50,'LRAS')],[eq(60,60),Pt(50,0,'Yfe',null,{nodot:1})],[T(55,6,'gap',{c:R,b:1})],[Ar([[50,0],[60,0],[60,3],[50,3]],R,'')])};
const trend=x=>18+0.6*x, cyc=x=>trend(x)+13*Math.sin((x-5)/100*4.2*Math.PI);
defs['trade-cycle']={note:'Actual output fluctuates around its long-term trend. Above trend is a positive output gap; below trend a negative one.',
 draw:()=>g([F(trend,0,95,'trend output',P,{dash:1}),F(cyc,0,95,'actual output',B)],[],[T(17,cyc(17)+8,'boom',{b:1}),T(29,trend(29)+9,'slowdown'),T(41,cyc(41)-8,'recession / trough',{b:1}),T(53,trend(53)-12,'recovery'),T(65,cyc(65)+8,'boom',{b:1})],[],'Time','Real GDP')};
// 2.1 / 2.6 inflation
defs['demand-pull']={scen:['AD/AS','Keynesian AS'],note:['AD rises faster than capacity: the price level is pulled up.','The inflationary effect is larger the closer the economy is to full capacity.'],
 draw:i=>i==0?g([ad(0,'AD₁'),ad(20,'AD₂'),as(0)],[eq(50,50),Pt(60,60,'Y₂','P₂')]):g([K1(0),ad(10,'AD₁'),ad(34,'AD₂')],[Pt(63.5,45,'Y₁','P₁'),Pt(70,64,'Y₂','P₂')])};
defs['cost-push']={note:'Higher costs shift SRAS left: the price level rises and real output falls.',
 draw:()=>g([ad(0),as(0,'SRAS₁'),as(20,'SRAS₂')],[eq(50,50),Pt(40,60,'Y₂','P₂')])};
defs['unemployment-types']={scen:['Real wage inflexibility','Demand deficiency with a sticky wage','Structural: demand falls in a declining occupation'],
 note:['The wage W₁ is held above the equilibrium: more people want work (QS) than firms want to hire (QD).','Demand for labour falls; if the wage does not fall, employment drops from Q₁ to Q₂.','Demand for one skill falls, lowering the wage to W₂ and employment to Q₂. Workers who will not work at W₂ but cannot move to growing occupations, for lack of skills or location, are structurally unemployed. This single diagram does not show the growing occupation.'],
 draw:i=>i==0?g([L(10,90,90,10,'DL',B),L(10,10,90,90,'SL',R),L(0,68,95,68,'W₁',A,{dash:1})],[eq(50,50,'Qe','We'),Pt(32,68,'QD',null),Pt(68,68,'QS',null)],[T(50,74,'unemployment',{c:A,b:1})],[],'Quantity of labour','Real wage'):i==1?g([L(10,90,90,10,'DL₁',B),L(8,62,62,8,'DL₂',B),L(10,10,90,90,'SL',R)],[eq(50,50,'Q₁','W₁'),Pt(20,50,'Q₂',null)],[T(35,54,'unemployment',{c:A,b:1})],[],'Quantity of labour','Real wage'):g([L(10,90,90,10,'DL₁',B),L(8,62,62,8,'DL₂',B),L(10,10,90,90,'SL',R)],[eq(50,50,'Q₁','W₁'),Pt(35,35,'Q₂','W₂')],[],[],'Labour in the declining occupation','Wage')};
// 2.6 policies
defs['monetary-policy']={scen:['Looser: lower Bank Rate or QE','Tighter: higher Bank Rate or QT'],note:['AD shifts right: output and the price level rise.','AD shifts left: inflation pressure falls, at some cost in output.'],
 draw:i=>g([ad(0,'AD₁'),ad(i?-16:16,'AD₂'),K1(0)],i?[Pt(61,39,'Y₁','P₁'),Pt(52,32,'Y₂','P₂')]:[Pt(61,39,'Y₁','P₁'),Pt(66.5,50,'Y₂','P₂')])};
defs['fiscal-policy']={scen:['Expansionary: higher G or lower taxes','Contractionary: lower G or higher taxes'],note:['AD shifts right, by more than the initial change if the multiplier exceeds 1.','AD shifts left.'],
 draw:i=>g([ad(0,'AD₁'),ad(i?-16:18,'AD₂'),as(0)],[eq(50,50),Pt(i?42:59,i?42:59,'Y₂','P₂')])};
defs['supply-side']={scen:['Classical LRAS','Keynesian LRAS'],note:['Capacity rises from Y₁ to Y₂ and the price level falls, other things equal.','The gain is large when the economy is near capacity and small in a deep recession.'],
 draw:i=>i==0?g([ad(0),V(45,'LRAS₁'),V(62,'LRAS₂',G)],[Pt(45,55,'Y₁','P₁'),Pt(62,38,'Y₂','P₂')]):g([ad(12),K1(-6,'LRAS₁'),K1(10,'LRAS₂',G)],[Pt(60.5,51.5,'Y₁','P₁'),Pt(73,39,'Y₂','P₂')])};
defs['laffer']={note:'Revenue is zero at tax rates of 0% and 100% and reaches a maximum somewhere between. The revenue-maximising rate (t*) is uncertain.',
 draw:()=>g([F(x=>80*Math.sin(Math.PI*x/95),0,95,'',B)],[Pt(47.5,80,'t*','R max'),Pt(75,80*Math.sin(Math.PI*75/95),'t₁','R₁')],[T(0,-5,'0%'),T(95,-5,'100%')],[],'Tax rate (%)','Tax revenue')};
const ph=(k,l)=>F(x=>k/x-8,k/100,Math.min(95,k/12),l,B);
defs['phillips-sr']={scen:['Movement along the short-run Phillips curve','Shift of the curve (cost shock or higher expectations)'],note:['Lower unemployment (A to B) comes with higher inflation.','Every unemployment rate now comes with higher inflation: the trade-off has worsened.'],
 draw:i=>i==0?g([ph(1500,'SRPC')],[Pt(50,22,'U₁','π₁',{l:'A'}),Pt(25,52,'U₂','π₂',{l:'B'})],[],[],'Unemployment rate','Inflation rate'):g([ph(1500,'SRPC₁'),ph(2600,'SRPC₂')],[Pt(50,22,'U₁','π₁'),Pt(50,44,null,'π₂')],[],[],'Unemployment rate','Inflation rate')};
defs['phillips-lr']={note:'Beyond the specification. In the expectations-augmented view, lower unemployment raises inflation only until expectations catch up (B to C): in the long run unemployment returns to its natural rate.',
 draw:()=>g([V(50,'LRPC'),ph(1500,'SRPC₁'),ph(3000,'SRPC₂')],[Pt(50,22,'U*','π₁',{l:'A'}),Pt(25,52,'U₂','π₂',{l:'B'}),Pt(50,52,null,'π₂',{l:'C'})],[],[],'Unemployment rate','Inflation rate')};
})();
