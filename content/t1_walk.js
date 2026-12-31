// Step-by-step walkthroughs shown under each diagram in the teaching pages.
// K(id, start, change, result, draw, errors)
window.ECON_WALK={};
(function(){
const K=(id,start,change,result,draw,err)=>ECON_WALK[id]=
 '<h4>The starting picture</h4><p>'+start+'</p><h4>What changes, and why</h4><p>'+change+'</p><h4>The outcome and what decides its size</h4><p>'+result+'</p><h4>How to draw it</h4><ol>'+draw.split('|').map(s=>'<li>'+s+'</li>').join('')+'</ol><h4>Errors to avoid</h4><p>'+err+'</p>';
const AX='Price is on the vertical axis and quantity per period on the horizontal. ';
const D='The demand curve slopes down because of the substitution effect, the income effect and diminishing marginal utility; the conditions of demand set its position. ';
const S='The supply curve slopes up because extra units tend to cost more to make; costs, technology, taxes, subsidies and the number of firms set its position. ';
const EXT='The horizontal axis shows output or quantity and the vertical axis costs and benefits';

K('sd-equilibrium',AX+D+S+'Where they cross, the amount buyers plan to buy equals the amount sellers plan to sell, at Pe and Qe.',
'Each later figure changes one condition (the last changes two). An increase in demand means more is wanted at every price, so D moves right; at P₁ buyers now want more than is offered, so the shortage pushes price up. A decrease moves D left and leaves unsold stock at P₁, so sellers cut price. An increase in supply (lower cost, better technology, more firms) moves S right and creates a surplus at P₁; a decrease moves S left and creates a shortage. As price adjusts, there is a movement along the curve that did not shift.',
'Demand shifts move price and quantity in the same direction; supply shifts move them in opposite directions. The more price inelastic the curve that did not shift, the more of the effect falls on price. When both curves shift, only one of price or quantity is certain unless the sizes are known.',
'Draw and label both axes.|Draw D₁ and S₁ and mark P₁ and Q₁ with dotted lines.|Decide which condition changed and draw the new curve, D₂ or S₂.|Mark the new intersection, P₂ and Q₂.|Add arrows for the shift and for the changes in price and quantity.',
'Shifting both curves when only one condition changed; shifting a curve because of the good’s own price; leaving off dotted lines to the axes.');

K('demand-increase',AX+D+S+'The market starts in equilibrium at P₁ and Q₁.',
'A condition of demand, such as higher real income for a normal good, raises the amount wanted at every price, so D₁ moves right to D₂. Supply does not shift, because nothing has changed producers’ costs. At P₁ there is now excess demand. Stocks run down, buyers compete and sellers find they can charge more. The rising price signals scarcity, gives firms a profit incentive to extend supply along S, and rations: some buyers reduce their purchases, moving up along D₂.',
'Price rises to P₂ and quantity to Q₂. Quantity rises by less than the horizontal shift in demand because the higher price chokes off some of it. With elastic supply the result is mainly more output; with inelastic supply mainly a higher price.',
'Draw D₁, S, P₁ and Q₁.|Draw D₂ parallel to the right.|Show the shortage at P₁ if the question asks for the adjustment.|Mark P₂ and Q₂ where D₂ meets S.',
'Saying supply “increases”: it extends along S, it does not shift.');

K('shift-cases',AX+D+S+'Each figure starts from the same equilibrium, P₁ and Q₁.',
'A fall in demand (for example a dearer complement) leaves unsold stock at P₁, so price falls and supply contracts. A rise in supply (lower costs) leaves a surplus at P₁, so price falls and demand extends. A fall in supply (higher costs or a bad harvest) creates a shortage at P₁, so price rises and demand contracts. When demand rises while supply falls, both changes push price upwards.',
'The first three give a definite direction for both price and quantity. The fourth gives a definite rise in price, while quantity depends on whether the demand shift or the supply shift is larger. Elasticity of the curve that stays still decides how the effect splits between price and quantity.',
'Start with one demand and one supply curve.|Move only the curve named in the event.|Mark the old and new equilibrium.|For two shifts, state which result is uncertain and why.',
'Drawing one size of double shift and claiming the quantity result is certain.');

K('demand-movement',AX+D,
'In the first figure only the price of the good changes, so buyers move along the existing curve: a lower price gives an extension in demand. In the other two a condition of demand changes, such as income or a substitute’s price, so the amount wanted at an unchanged price P₁ is different and the whole curve moves: right for an increase, left for a decrease.',
'A movement changes quantity demanded because price has changed. A shift changes demand at every price; what then happens to price depends on supply, which these figures leave out so that the distinction stands alone.',
'Draw one demand curve and mark two points on it for a price change.|For a change in a condition, draw a second curve and compare quantities at the same price.|Name the cause beside the diagram.',
'Writing “demand increases” when price falls. The correct wording is “quantity demanded extends”.');

K('supply-movement',AX+S,
'A change in the good’s own price moves producers along S: a higher price makes more units profitable, so supply extends. A change in costs or another condition alters how much is profitable at each price, so the curve shifts: right (downwards) for an increase in supply and left (upwards) for a decrease.',
'The size of a movement depends on price elasticity of supply. The size of a shift depends on how much costs or capacity change.',
'Draw S₁ and two points for a price change.|For a change in conditions draw S₂ and compare quantities at one price.|For a tax or cost rise, show the vertical rise as the extra cost per unit.',
'Reading a leftward shift as an increase because the line looks higher.');

K('excess-demand-supply',AX+D+S+'The equilibrium is Pe and Qe.',
'A horizontal line shows a price other than Pe. Below Pe, read across to S for the quantity offered (Qs) and to D for the quantity wanted (Qd): buyers want more than sellers offer, so there is excess demand and price is bid up. Above Pe the positions reverse: sellers hold unsold stock and cut price. In both cases the change in price causes movements along both curves until they meet.',
'The gap is wider the further the price is from equilibrium and the more elastic both curves are. If the price is held by law or contract, the gap persists.',
'Draw D, S, Pe and Qe.|Draw the price line below or above Pe.|Drop lines from both intersections and label Qs and Qd.|Label the horizontal gap and add an arrow for the price pressure.',
'Measuring the gap vertically, or shifting a curve to remove it.');

K('dmu','The horizontal axis counts units consumed in a period; the vertical axis measures the extra satisfaction from each unit, valued in money. The line falls because each further unit satisfies a less urgent want than the one before.',
'A rational consumer buys a unit only if its marginal utility is at least the price. At a high price only the first unit passes that test. When price falls, further units, each worth less, now pass it, so more is bought.',
'The marginal utility curve therefore becomes the individual demand curve. It is steep where satisfaction drops quickly, giving inelastic demand, and flat where extra units remain nearly as useful.',
'Label units consumed and marginal utility or price.|Draw a downward-sloping MU = D line.|Mark two or three units and the price the consumer would pay for each.',
'Saying total utility must fall as consumption rises. It keeps rising while marginal utility is positive.');

K('ped-types',AX+'Each figure shows a demand curve over one range of prices. Compare the percentage change in quantity with the percentage change in price.',
'A price change moves buyers along the curve. Where there are close substitutes, many switch (elastic, drawn flatter). Where there are few, most keep buying (inelastic, drawn steeper). On the unitary curve the two percentages are equal, so total spending is unchanged. A vertical line means quantity does not respond at all; a horizontal line means any price above P loses every sale.',
'The value depends on substitutes, time, share of income, necessity and how the market is defined. On any straight sloping demand curve, elasticity changes from point to point: high at high prices, low at low prices.',
'Label axes.|Draw the curve for the case, shallow or steep, or vertical or horizontal.|Mark two prices and quantities.|Compare the proportional changes in words.',
'Treating slope and elasticity as the same thing.');

K('ped-revenue',AX+'Total revenue at any point is the rectangle price × quantity under that point on the demand curve.',
'A price cut has two effects. Revenue is lost on the units that would have been sold anyway, because each now brings in less (the amber rectangle). Revenue is gained on the extra units bought (the green rectangle).',
'If demand is price elastic the green area exceeds the amber and revenue rises; if inelastic the amber is larger and revenue falls. A price rise reverses both. Profit also depends on what the extra units cost to make.',
'Draw the demand curve with the elasticity in the question.|Mark P₁Q₁ and P₂Q₂.|Shade lost and gained rectangles.|State which is larger and what happens to revenue.',
'Calling revenue “profit”, or comparing the wrong rectangles.');

K('yed-xed',AX+D+S+'The market starts at P₁, Q₁.',
'Income and other goods’ prices are conditions of demand, so they shift D. Higher income raises demand for a normal good and lowers it for an inferior one. A dearer substitute pushes buyers towards this good, moving D right. A dearer complement makes using the pair more expensive, moving D left. The old price then no longer clears the market and price adjusts, with supply extending or contracting.',
'The size of the demand shift depends on the size of YED or XED and of the change that triggered it. How much of it appears as price rather than output depends on PES.',
'Draw D, S and the first equilibrium.|Decide the sign of YED or XED.|Shift D in that direction.|Mark the new price and quantity.',
'Moving along D when the cause is income or another price; forgetting that a negative XED means complements.');

K('pes-types',AX+'Each line shows how much firms offer at each price.',
'When price rises firms move along S. With spare capacity, stocks and mobile factors the quantity response is large (elastic). With full capacity or long production periods it is small (inelastic). Output fixed in the momentary period gives a vertical line; supply of any amount at one price gives a horizontal one.',
'For straight lines the intercept tells you the range: a line starting on the price axis is elastic, one starting on the quantity axis inelastic, and any line through the origin has PES of 1.',
'Label axes.|Start the line from the correct axis.|Mark two prices and quantities.|Compare percentage changes.',
'Judging PES by steepness alone.');

K('pes-sr-lr',AX+'Demand D meets supply at P and Q. Three supply curves pass through that point, one for each time period.',
'Demand rises to D₁. In the momentary period output cannot change, so the whole effect is a jump in price. In the short run firms use existing capacity harder, adding variable inputs, so output rises and price eases. In the long run they build capacity and new firms enter, so output rises further and price falls back again.',
'Price is highest and quantity unchanged at first; the long-run price is lowest and quantity largest. How long each stage lasts differs by industry: days for some services, many years for housing or mining.',
'Draw D and the three supply curves through one equilibrium.|Draw D₁.|Mark the three new intersections.|Explain the order in words.',
'Defining the long run as a fixed number of years.');

K('cs-ps',AX+D+S+'The demand curve also shows the most buyers would pay for each unit, and the supply curve the least sellers would accept.',
'At Pe every unit up to Qe trades at one price. Units before the last are worth more to buyers than Pe, and could have been supplied for less than Pe. Those differences are the gains from trade.',
'Consumer surplus is the triangle below D and above Pe; producer surplus is the triangle above S and below Pe. Inelastic demand enlarges consumer surplus and inelastic supply enlarges producer surplus.',
'Draw D, S, Pe and Qe.|Label the points on the price axis.|Shade and name the two triangles.',
'Calling producer surplus profit, or shading past Qe.');

K('cs-ps-changes',AX+D+S+'Before the change the two surpluses are the triangles above and below the original price.',
'A rise in demand lifts both price and quantity: buyers value the good more, sellers receive more on more units. A rise in supply lowers price and raises quantity: buyers pay less on what they already bought and add new purchases, while sellers trade more at a lower price but with lower costs.',
'Consumer surplus is redrawn below the new demand curve and above the new price; producer surplus above the new supply curve and below the new price. With the straight parallel shifts shown, both grow. How much each side gains depends on the elasticities.',
'Draw the original equilibrium.|Shift one curve.|Mark the new price and quantity.|Name the old and new areas by letters.',
'Comparing only the price: the areas depend on quantity and the position of the curves too.');

K('cs-ps-falls',AX+D+S+'Start with the full surplus triangles at P₁, Q₁.',
'If demand falls, buyers value the good less; price and quantity drop. If supply falls, for instance because costs rise, price rises and quantity drops, so some mutually beneficial trades no longer happen.',
'In both figures the new areas are smaller than the original ones. The more inelastic demand is when supply falls, the more of the loss appears as a higher price paid by consumers.',
'Draw the original areas.|Shift the curve left.|Shade the new areas and state the change.',
'Assuming a higher price must raise producer surplus. Costs and quantity have also changed.');

K('tax-specific',AX+D+S+'Before the tax the market is at P₁, Q₁.',
'The seller must now pay a fixed sum on every unit, so to supply any quantity the firm needs a price higher by that sum. S moves up by the same vertical distance everywhere. At P₁ there is excess demand, so price rises and quantity demanded contracts until D meets S + tax.',
'Consumers pay P₂; producers keep P₃, the price less the tax. The vertical distance P₂ − P₃ is the tax per unit. Consumer burden is (P₂ − P₁) × Q₂, producer burden (P₁ − P₃) × Q₂, and revenue their sum. The red triangle is surplus lost on trades that stop. The less elastic side bears more. Where there is an external cost, losing those trades can raise welfare.',
'Draw D, S, P₁, Q₁.|Draw S + tax parallel and above.|Mark Q₂ and P₂ on D.|Go down to the original S for P₃.|Shade the two burdens.',
'Using Q₁ for revenue; taking P₂ − P₁ as the whole tax.');

K('tax-advalorem',AX+D+S+'The market starts at P₁, Q₁.',
'The tax is a percentage of price, so the amount added is small at low prices and larger at high prices. The new supply curve therefore pivots away from S. The adjustment is as for a specific tax: shortage at P₁, price rises, quantity falls.',
'The tax per unit is the vertical gap at Q₂, P₂ − P₃. Burden and revenue are read in the same way and depend on elasticity.',
'Draw D and S.|Draw S + tax starting close to S and diverging.|Mark Q₂, P₂ and, on S, P₃.',
'Drawing the two supply curves parallel.');

K('tax-elasticity',AX+'Both figures apply the same tax to the same supply curve. Only the steepness of demand differs.',
'The tax lifts supply. Where demand is inelastic, buyers keep purchasing as price rises, so sellers can pass most of the tax on. Where demand is elastic, a small price rise drives buyers away, so sellers absorb most of it.',
'Compare the two rectangles. Inelastic demand: large consumer share, small fall in quantity, more revenue. Elastic demand: large producer share, big fall in quantity, less revenue. The same reasoning applies to supply elasticity: the side that can respond less bears more.',
'Draw a steep demand curve in one diagram and a flat one in the other.|Apply the same vertical shift of S.|Mark P₁, P₂ and P₃.|Shade both shares.',
'Saying the firm pays the tax because it sends the money to government.');

K('tax-extremes',AX+'These are limiting cases used to show the logic of incidence.',
'Vertical demand: buyers purchase the same amount at any price, so the price rises by the whole tax. Horizontal demand: buyers will not pay a penny more, so the price is unchanged and producers keep less. Vertical supply: output is fixed, so producers cannot pass the tax on. Horizontal supply: firms need the full price including tax, so consumers pay it all.',
'Real markets lie between these. The closer a market is to one of the cases, the more completely one side bears the tax.',
'Draw the vertical or horizontal curve.|Shift supply by the tax (a vertical supply curve does not move).|Label who pays.',
'Forgetting that with perfectly inelastic demand the tax does not reduce consumption at all.');

K('subsidy',AX+D+S+'The market starts at P₁, Q₁.',
'A payment per unit lowers the cost firms must recover from buyers, so S moves down by the subsidy. At P₁ there is now excess supply; price falls and quantity demanded extends.',
'Consumers pay P₂. Producers receive P₃, the market price plus the subsidy. The consumer share is (P₁ − P₂) × Q₂, the producer share (P₃ − P₁) × Q₂, and government spending (P₃ − P₂) × Q₂. The less elastic side gains more. Spending has an opportunity cost.',
'Draw D, S, P₁, Q₁.|Draw S + subsidy below and to the right.|Mark Q₂ and P₂ on D.|Go up to the original S for P₃.|Shade the two shares.',
'Calculating cost on Q₁, or shifting supply upwards.');

K('ppf','Each axis measures output of one good or group of goods. The curve joins the maximum combinations possible with existing resources and technology. It bows outwards because resources are not equally suited to both goods.',
'Moving along the curve shifts resources from one use to the other. The first resources moved are those best suited to the new use; later ones are less suited, so each further step gives up more of the other good.',
'Points on the curve use resources fully; points inside waste some; points outside are unattainable at present. The curve does not say which point on it society prefers.',
'Label both axes with goods.|Draw a concave curve touching both axes.|Mark points on, inside and outside.|Use dotted lines to read quantities and state the trade-off.',
'Labelling the axes price and quantity.');

K('ppf-shift','PPF₁ is the present productive potential.',
'A change in the quantity or quality of factors, or in technology, changes what can be produced. More capital or better skills push the frontier out; war, disaster or depletion pull it in. If only one industry improves, only that axis intercept moves.',
'The size of the shift depends on how large the change in resources is and whether they can be used. Unemployment does not move the frontier; it puts the economy inside it.',
'Draw PPF₁.|Draw PPF₂ outside, inside, or pivoted from one intercept.|Add an arrow and name the cause.',
'Shifting the frontier for a temporary recession.');

K('ppf-capital-consumer','Consumer goods are on one axis and capital goods on the other. Both figures start from the same present frontier.',
'Choosing a point high on the capital axis gives up consumption now but adds to the capital stock, so next period’s frontier is further out. Choosing mainly consumer goods raises living standards now and adds less capacity.',
'The future shift depends on how much investment exceeds depreciation and how productive it is. The gain in capacity is paid for with present consumption, which is hardest for low-income economies.',
'Draw the present frontier and the chosen point.|Draw the future frontier further out for more investment.|State what is given up and gained.',
'Assuming all investment pays off equally.');

K('neg-prod-ext',EXT+'. MPB = MSB slopes down (benefit to buyers, with no external effect assumed). MPC is the firm’s own cost; MSC lies above it by the external cost per unit.',
'The firm compares only its private cost with what buyers will pay, so the market settles at Qm where MPB = MPC. For society the right output is Q*, where MSB = MSC. Every unit between them costs society more than it is worth.',
'The market over-produces and under-prices. The welfare loss is the triangle between MSC and MSB from Q* to Qm. It is larger when external cost per unit is high and when demand and private cost respond strongly to price.',
'Label the axes Output, and Costs and benefits.|Draw MPB = MSB, MPC and MSC.|Mark Qm, Pm and Q*, P*.|Shade the triangle from Q* to Qm.',
'Shading to the left of Q*, or saying the best level of pollution is zero.');

K('neg-cons-ext',EXT+'. MPB is the value to the consumer; MSB lies below it because consuming harms others. MPC = MSC.',
'Consumers weigh their own benefit against price, so they consume Qm. The harm to third parties is not counted. Society would choose Q*, where MSB = MSC.',
'There is over-consumption, and the triangle between MSC and MSB from Q* to Qm is the welfare loss. Its size depends on the external cost per unit and on how price sensitive consumption is.',
'Draw MPC = MSC.|Draw MPB and, below it, MSB.|Mark Qm and Q*.|Shade from Q* to Qm.',
'Moving the cost curve for a consumption externality.');

K('pos-cons-ext',EXT+'. MPB is the benefit to the consumer; MSB lies above it by the benefit to others. MPC = MSC.',
'The consumer buys up to Qm, ignoring what others gain. Units between Qm and Q* are worth more to society than they cost but are not bought.',
'The market under-consumes. The triangle between MSB and MSC from Qm to Q* is the welfare that could be gained. A subsidy equal to the external benefit, information or compulsion can move output towards Q*.',
'Draw MPC = MSC.|Draw MPB and MSB above it.|Mark Qm and Q*.|Shade from Qm to Q*.',
'Drawing MSB below MPB, or calling the triangle a loss caused by consuming too much.');

K('pos-prod-ext',EXT+'. MPB = MSB. MSC lies below MPC because production gives others a benefit, which offsets part of the private cost.',
'Firms produce where MPB = MPC, at Qm. Because the true cost to society is lower, further units up to Q* are worthwhile.',
'Output is below the optimum; the triangle from Qm to Q* is the welfare gain available.',
'Draw MPB = MSB.|Draw MPC and MSC below it.|Mark Qm and Q* and shade between them.',
'Placing MSC above MPC.');

K('public-goods','This is a grid, not a market diagram. One question is whether non-payers can be excluded; the other is whether one person’s use reduces what is left.',
'Moving from the private-good box to the public-good box removes both the ability to charge and the cost of an extra user, so private firms lose the reason to supply.',
'Only goods that are both non-rival and non-excludable are pure public goods. Common resources tend to be over-used; club goods can be sold but exclude people who would cost nothing to serve. Technology and congestion can move a good between boxes.',
'Draw a two-by-two grid.|Label excludability and rivalry.|Place an example in each box.|Explain the box relevant to the question.',
'Classifying by who provides the good.');

K('info-gaps',AX+'One demand curve shows what consumers buy on their beliefs; a second shows what they would choose with full information.',
'If benefits are underrated, the full-information curve lies to the right and too little is bought at Q₁. If harm is underrated, it lies to the left and too much is bought. Better information moves actual demand towards the informed curve.',
'The triangle shows welfare missed or lost. It is larger the bigger the misjudgement and the more quantity responds. Habit can stop information from changing behaviour.',
'Draw supply and perceived demand.|Draw informed demand on the correct side.|Mark actual and informed quantities.|Shade the triangle.',
'Shifting supply for a consumer information gap.');

K('max-price',AX+D+S+'Without intervention price would be Pe.',
'The legal ceiling Pmax is set below Pe. At that price buyers want Qd but sellers offer only Qs. Price cannot rise, so the shortage does not clear.',
'Only Qs is traded. The shortage Qd − Qs grows with the elasticity of both curves and usually with time. Allocation passes to queues, waiting lists or seller choice.',
'Draw D, S and Pe.|Draw a horizontal line below Pe.|Label Qs and Qd and the gap.',
'Drawing the ceiling above equilibrium.');

K('min-price',AX+D+S+'Without intervention price would be Pe.',
'The legal floor Pmin is set above Pe. Buyers cut back to Qd while sellers want to supply Qs. Price cannot fall to remove the surplus.',
'Without purchases by government only Qd is sold. If government buys the surplus, it spends Pmin × (Qs − Qd) and must store or dispose of it. The surplus is larger when the curves are elastic.',
'Draw D, S and Pe.|Draw a horizontal line above Pe.|Label Qd and Qs.|Shade government spending if it buys.',
'Saying government receives revenue from a minimum price.');

K('price-control-welfare',AX+D+S+'At the free market equilibrium total surplus is at its largest, assuming no externalities.',
'A binding control reduces the quantity traded to the smaller of the two amounts: supply under a ceiling, demand under a floor.',
'Part of one side’s surplus passes to the other and the triangle for the lost trades disappears from both. Who gains depends on whether they can still buy or sell.',
'Draw the control.|Mark the quantity actually traded.|Shade consumer surplus, producer surplus and deadweight loss up to that quantity.',
'Shading up to Qe after the control.');

K('buffer-stock',AX+'Demand meets normal supply between a ceiling and a floor.',
'A good harvest shifts supply right and would push price below the floor, so the agency buys the excess at the floor and stores it. A poor harvest shifts supply left and would push price above the ceiling, so it sells from store.',
'Price stays within the band only while the agency has money, storage space and stock. Repeated gluts exhaust funds; repeated failures empty the store.',
'Draw D and vertical supply.|Draw the floor and ceiling.|Shift supply for each harvest.|Show the quantity bought or sold.',
'Drawing a band that never binds, or having the agency buy after a poor harvest.');

K('permits','Permit price is on the vertical axis and the number of permits on the horizontal. Supply is vertical because government fixes the cap. Demand slopes down: when permits are cheap, firms prefer buying them to cutting emissions.',
'Tightening the cap shifts supply left. At the old price more permits are wanted than exist, so the price is bid up and more firms find it cheaper to cut emissions.',
'Emissions equal the cap. The price rise is larger when demand is inelastic, meaning abatement is difficult. A recession shifts demand left and can collapse the price.',
'Draw vertical supply at the cap and downward demand.|Shift supply left for a tighter cap.|Mark both prices.',
'Saying the government sets the permit price.');

K('property-rights',EXT+'. Initially the polluter pays only its own cost, MPC.',
'When those harmed hold an enforceable right, the polluter must compensate them for each unit, which adds the external cost to its private cost.',
'Output falls towards Q*. It works only if rights are clear, damage can be measured and attributed, and bargaining or legal action is affordable.',
'Draw MPB, MPC and MSC.|Show private cost plus compensation moving to MSC.|Mark Qm and Q*.',
'Assuming it works for dispersed pollution affecting millions.');

K('gov-failure',EXT+'. The market fails at Qm; the best output is Q*.',
'In the first figure the tax is far larger than the external cost, so output falls well below Q*. In the second the subsidy is larger than the external benefit, so output passes Q*.',
'Compare the welfare loss after intervention with the loss before. If it is larger, there is government failure. The usual reason is that the government lacked the information to set the right rate.',
'Draw the original market failure.|Add the over-sized tax or subsidy.|Mark Q₂.|Shade the new loss and compare.',
'Calling any policy with a cost a failure.');

K('tax-externality',EXT+'. The market starts at Qm, where MPB = MPC, above the optimum Q*.',
'A tax per unit equal to the marginal external cost raises the firm’s private cost until MPC + tax coincides with MSC. At the old output the firm no longer finds the last units worth making, so output falls and price rises.',
'Output reaches Q* and the welfare loss is removed, if the rate is right. Buyers pay P*; the firm keeps P* minus the tax. A rate that is too low leaves over-production and one that is too high cuts output below Q*.',
'Draw the externality diagram.|Label the upper cost curve MSC = MPC + tax.|Mark Qm moving to Q* and the tax per unit as the vertical gap.',
'Drawing the tax as a movement of demand.');
K('subsidy-externality',EXT+'. The market starts at Qm, below the optimum Q*.',
'A subsidy per unit equal to the marginal external benefit lowers private cost, so MPC shifts down. The price paid falls and quantity demanded extends along MPB.',
'Consumption reaches Q*, where MSB = MSC, although consumers still decide using MPB. The government pays the subsidy on every unit, not only the extra ones.',
'Draw MPB, MSB and MPC = MSC.|Draw MPC − subsidy so that it meets MPB at Q*.|Mark the price paid and the price received.',
'Shifting MPB up: a subsidy to suppliers lowers cost.');
K('subsidy-elasticity',AX+'Both figures give the same subsidy with the same supply curve; only demand differs.',
'The subsidy shifts supply down. With inelastic demand, quantity barely responds, so the price has to fall a long way. With elastic demand, a small fall in price draws many more buyers, so price falls little.',
'Inelastic demand: consumers gain most and quantity rises little. Elastic demand: producers keep most and quantity rises a lot, so government spending is higher.',
'Draw steep and flat demand curves.|Apply the same downward shift of supply.|Mark P₁, P₂ and P₃ and shade both shares.',
'Assuming the recipient of the payment keeps all of the benefit.');
})();
