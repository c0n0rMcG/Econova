// Theme 3 step-by-step walkthroughs shown under each diagram. K(id, start, change, result, draw, errors)
(function(){
const K=(id,start,change,result,draw,err)=>ECON_WALK[id]=
 '<h4>The starting picture</h4><p>'+start+'</p><h4>What changes, and why</h4><p>'+change+'</p><h4>The outcome and what decides its size</h4><p>'+result+'</p><h4>How to draw it</h4><ol>'+draw.split('|').map(s=>'<li>'+s+'</li>').join('')+'</ol><h4>Errors to avoid</h4><p>'+err+'</p>';
const CR='Output is on the horizontal axis; cost, revenue and price per unit on the vertical. ';
const LW='The wage rate is on the vertical axis and the quantity of labour on the horizontal. ';

K('objectives','Output is horizontal; price, cost and revenue vertical. A firm with market power has downward-sloping AR, with MR below it.','The firm changes what it is trying to maximise.','Moving from profit to revenue to sales maximisation raises output and lowers price, and profit falls until only normal profit remains.','Draw AR and MR.|Add MC and AC, with MC through the minimum of AC.|Mark MC = MR.|Mark where MR meets the output axis.|Mark where AC cuts AR furthest to the right.|Read each price from AR.','Reading a price from MR or MC instead of AR.');
K('max-wage','Quantity of labour is horizontal and the wage rate vertical.','A legal ceiling is set below the equilibrium wage.','Quantity supplied falls, quantity demanded rises and there is a labour shortage.','Draw DL and SL.|Mark We and Qe.|Draw Wmax below We.|Read QS from supply and QD from demand.|Label the shortage.','Drawing the ceiling above equilibrium, where it has no effect.');
K('sr-costs','Output is horizontal and cost per unit vertical. At least one factor is fixed.',
'As variable factors are added, marginal product first rises and then falls. Marginal cost therefore first falls and then rises, and the averages follow it.',
'MC cuts AVC and AC at their minimum points. AC and AVC get closer as AFC shrinks. The position of the curves depends on factor prices and productivity.',
'Draw MC as a tick shape.|Draw AVC as a shallow U with MC crossing its lowest point.|Draw AC above AVC, with its minimum further right, also crossed by MC.',
'MC must pass through the bottom of both curves. A fixed cost change does not move MC.');
K('lr-costs','Output is horizontal and long-run average cost vertical. All factors can be varied.',
'Growth of the firm brings economies of scale, then a range of constant returns, then diseconomies. Growth of the industry can move the whole curve.',
'The minimum efficient scale is where LRAC first reaches its lowest level. How large it is compared with demand decides how many efficient firms the market can hold.',
'Draw a U or flat-bottomed curve.|Label the falling, flat and rising parts and mark MES.|For external effects draw a second curve below or above.',
'Internal economies are movements along the curve; external economies are shifts.');
K('revenue','Quantity is horizontal and revenue vertical.',
'A price taker sells every unit at the same price. A price maker must cut price on all units to sell more, so marginal revenue falls twice as fast as average revenue.',
'Total revenue peaks where MR is zero, where demand is unit elastic.',
'For a price taker draw one horizontal line labelled D = AR = MR.|For a price maker draw AR sloping down and MR from the same point, meeting the axis at half the distance.|Draw TR as a hump peaking above that point.',
'MR can be negative. TR is highest where MR is zero, not where AR is highest.');
K('profit-types',CR+'The firm takes the market price, so AR = MR is horizontal.',
'The market price changes. The firm chooses output where MC = MR at each price.',
'Comparing price with average cost at that output shows supernormal profit, normal profit or loss. The rectangle’s area is profit per unit times output.',
'Draw AC and MC with MC through minimum AC.|Draw the price line.|Mark output where MC meets it, then read AC at that output.|Shade the rectangle.',
'Read AC at the chosen output, not at its minimum.');
K('shutdown',CR+'AC, AVC and MC are drawn.',
'As price falls, the firm moves down its MC curve. Two price levels matter: minimum AC and minimum AVC.',
'Below minimum AC the firm makes a loss; it still produces in the short run while price covers AVC. Below minimum AVC it shuts at once.',
'Draw the three curves.|Draw a horizontal line at each minimum.|Label break-even and shut-down points.',
'The short-run test is AVC and the long-run test is AC.');
K('pc-sr',CR+'Price comes from the industry’s demand and supply.',
'The firm cannot influence price, so it only chooses output, where MC = MR.',
'A high price gives supernormal profit; a low one a loss. Neither lasts once firms can enter or leave.',
'Draw the industry panel to fix price.|Carry the price across to the firm as D = AR = MR.|Mark output at MC = MR and shade profit or loss.',
'The firm’s demand curve is horizontal.');
K('pc-lr','Start from short-run profit or loss in a competitive industry.',
'Profit attracts entry, shifting industry supply right. Loss causes exit, shifting it left.',
'Price moves until it equals minimum average cost. Then P = MR = MC = AC, which is allocatively and productively efficient.',
'Draw industry and firm side by side.|Shift industry supply with an arrow.|Draw the new price line touching the bottom of AC.',
'Entry shifts the industry supply curve, not the firm’s cost curves (unless external economies are involved).');
K('mc-sr',CR+'Each firm has its own downward-sloping, fairly elastic demand.',
'The firm produces where MC = MR and charges the price on AR.',
'It may earn supernormal profit or a loss in the short run.',
'Draw AR and MR.|Add MC and AC.|Drop a line from MC = MR, go up to AR for price and across at AC.|Shade the difference.',
'Price is taken from AR, not from the MC = MR crossing.');
K('mc-lr',CR+'Entry has been taking customers from a profitable firm.',
'Demand shifts left and becomes more elastic until the AR curve only touches AC.',
'Normal profit, with price above MC and output below the minimum of AC (excess capacity).',
'Draw AC first.|Draw AR tangent to its falling part.|Draw MR; MC must cross MR directly below the tangency.',
'The tangency is not at the minimum of AC.');
K('kinked','An oligopolist sells at price P₁ and output Q₁.',
'It assumes rivals ignore a price rise but match a price cut, so demand is elastic above the price and inelastic below.',
'MR has a vertical gap at Q₁. Cost changes within the gap leave price and output unchanged.',
'Draw a flatter demand segment above P₁ and a steeper one below.|Draw each MR segment and join them with a dashed vertical line.|Show two MC curves passing through the gap.',
'The model explains price stickiness, not how P₁ was chosen.');
K('game-theory','Two firms choose a high or a low price without agreeing. Each cell shows Firm A’s profit then Firm B’s.',
'Each firm asks what is best for it given each possible choice of the other.',
'Low price is a dominant strategy for both, giving a worse joint result than high–high. Collusion or repeated play can change the outcome.',
'Draw a two-by-two grid.|Label each firm’s strategies.|Enter payoffs in a consistent order.|Identify best responses and the equilibrium.',
'Explain the choice from one firm’s point of view at a time.');
K('monopoly',CR+'One firm faces market demand.',
'It restricts output to where MC = MR and charges what buyers will pay for that quantity. The second figure compares this with competition at constant cost.',
'Supernormal profit, price above marginal cost and a deadweight loss. The size depends on how inelastic demand is and on costs.',
'Draw AR and MR.|Add MC (and AC).|Find MC = MR, go up to AR.|Shade profit; for welfare loss shade the triangle between the monopoly and competitive outputs.',
'A monopolist does not charge “the highest possible price”; it charges the profit-maximising one.');
K('price-discrimination','Two groups have demand curves of different elasticity and the same marginal cost.',
'The firm sets MR = MC separately in each market and prevents resale.',
'The less elastic group pays more. Total profit is higher than with one price.',
'Draw the two markets side by side with one MC line.|Find MR = MC in each and read price from AR.|Shade profit; compare with the single-price figure.',
'Different prices due to different costs are not price discrimination.');
K('natural-monopoly',CR+'Fixed costs are very large, so LRAC falls across the range of demand.',
'A regulator can leave the firm alone, or set price equal to average or marginal cost.',
'Monopoly price is highest; average cost pricing gives normal profit; marginal cost pricing is allocatively efficient but loses money.',
'Draw LRAC falling and LRMC below it.|Add AR and MR.|Mark the three price and output pairs.',
'Do not draw AC as a U-shape that turns up before demand.');
K('monopoly-vs-pc',CR+'Demand is the same for both structures.',
'With equal costs monopoly restricts output. With much lower costs from scale it may produce more.',
'The verdict depends on how far costs fall and whether savings reach consumers.',
'Draw demand and MR.|Draw the competitive MC line.|Add a lower monopoly MC in the second figure and compare prices.',
'Do not assume scale economies always outweigh the loss.');
K('efficiency','Cost and demand curves of a firm or industry.',
'Each figure isolates one idea: minimum AC, P = MC, costs above the attainable curve, and costs falling over time.',
'A structure can meet one test and fail another.',
'Mark minimum AC for productive efficiency.|Mark where AR crosses MC for allocative efficiency.|Show actual cost above AC for X-inefficiency.|Shift AC down for dynamic gains.',
'Productive and allocative efficiency are different points unless demand passes through minimum AC.');
K('monopsony',LW+'A single employer faces the whole supply of labour.',
'To hire one more it must raise the wage for all, so MCL lies above the supply curve. It hires where MCL = MRPL.',
'Employment and the wage are below competitive levels; the gap between MRP and wage is the extent of exploitation in the textbook sense.',
'Draw S = ACL sloping up and MCL above and steeper.|Draw MRPL = D.|Find MCL = MRPL, drop to get Q and read the wage from ACL.',
'The wage is read from the supply curve, not from MRP.');
K('contestable',CR+'A single incumbent could charge the monopoly price.',
'With free entry and exit, supernormal profit attracts hit-and-run entrants.',
'The incumbent prices towards average cost, giving more output at a lower price.',
'Draw a monopoly diagram with AC.|Mark monopoly price.|Mark the price where AR meets AC.',
'The effect comes from the threat of entry; it disappears if sunk costs are high.');
K('labour-demand',LW+'The firm’s demand is its marginal revenue product curve.',
'A higher product price or productivity shifts it; a wage change moves along it.',
'The employment response to a wage change depends on elasticity.',
'Draw MRPL sloping down.|Show the wage and the quantity hired.|Shift for productivity or price changes.',
'Demand for labour is derived: always link to the product market.');
K('labour-supply',LW+'Supply to an occupation slopes up.',
'Pay changes move along it; qualifications, migration and non-wage factors shift it. An individual’s hours can bend backwards.',
'Elasticity depends on training, skills and mobility.',
'Draw SL sloping up.|Shift right or left for non-wage factors.|For the individual, bend the curve back at high wages.',
'The backward bend describes an individual, not usually a whole occupation.');
K('labour-eq',LW+'Demand and supply set the wage and employment.',
'A shift in demand or supply creates a shortage or surplus that the wage removes.',
'Which of wage or employment changes most depends on elasticity.',
'Draw DL and SL.|Shift one.|Mark new wage and employment.',
'Shift only the side affected by the event.');
K('trade-unions',LW+'Either a competitive market or a single employer.',
'The union negotiates a wage above the existing one, which becomes the cost of each extra worker up to the supply at that wage.',
'Competitive: fewer jobs. Monopsony: jobs can rise if the wage is not above the competitive level by too much. Productivity deals and elasticity matter.',
'Draw the market.|Add a horizontal union wage.|Read quantity demanded and supplied, or the monopsonist’s new employment.',
'Do not assume unions always cost jobs.');
K('min-wage',LW+'A competitive market at We and Qe.',
'The law sets a floor. If above We it binds.',
'Quantity demanded falls and supplied rises. The job loss is smaller when demand is inelastic.',
'Draw DL and SL.|Draw the floor above We.|Label QD and QS.',
'A floor below equilibrium changes nothing.');
K('monopsony-min-wage',LW+'A monopsonist paying Wm.',
'A minimum wage removes the need to raise pay for others when hiring one more, up to the supply at that wage.',
'A moderate floor raises pay and employment; too high a floor reduces employment.',
'Draw the monopsony diagram.|Add the floor.|Employment is the smaller of the supply at the floor and the point where MRPL equals it.',
'The result depends on where the floor is set.');
K('labour-immobility',LW+'Two labour markets, one declining and one expanding.',
'Demand falls in one and rises in the other, but workers cannot move easily.',
'Lower pay or unemployment in the first and shortages with high pay in the second.',
'Draw both markets.|Shift demand in opposite directions.|Show inelastic supply in the expanding one.',
'Name whether the barrier is geographical or occupational.');
K('price-regulation',CR+'An unregulated monopoly charges Pm.',
'A cap makes marginal revenue equal to the cap up to the quantity demanded at that price.',
'Output rises and price falls, provided the cap still covers cost.',
'Draw the monopoly diagram.|Add the cap as a horizontal line.|Mark the new output where the firm supplies.',
'Too low a cap can reduce output or force exit.');
K('gov-int-monopoly',CR+'The monopoly starts at MC = MR.',
'A profit tax leaves marginal cost unchanged; a per-unit tax raises it; a per-unit subsidy lowers it.',
'Only measures that change MC or MR change price and output.',
'Draw the monopoly diagram.|Shift AC only for a lump-sum tax.|Shift MC and AC for per-unit taxes or subsidies.',
'Do not move MC for a lump-sum tax.');
})();
