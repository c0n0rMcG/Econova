// Theme 4 step-by-step walkthroughs shown under each diagram. K(id, start, change, result, draw, errors)
(function(){
const K=(id,start,change,result,draw,err)=>ECON_WALK[id]=
 '<h4>The starting picture</h4><p>'+start+'</p><h4>What changes, and why</h4><p>'+change+'</p><h4>The outcome and what decides its size</h4><p>'+result+'</p><h4>How to draw it</h4><ol>'+draw.split('|').map(s=>'<li>'+s+'</li>').join('')+'</ol><h4>Errors to avoid</h4><p>'+err+'</p>';
const PQ='Price is on the vertical axis and quantity on the horizontal; domestic demand and supply are drawn. ';
const FX='The price of the currency is on the vertical axis and the quantity of the currency on the horizontal. ';

K('comparative-advantage','Two countries, two goods, with straight production possibility frontiers from equal resources.',
'Each specialises where its opportunity cost is lower and they trade at a rate between the two costs.',
'Each can consume at a point beyond its own frontier. The split of the gain depends on the rate.',
'Draw both frontiers on the same axes.|Work out each opportunity cost.|Draw a trading line from the specialisation point with a slope between the two.|Show a consumption point outside the frontier.',
'Do not choose by absolute advantage.');
K('free-trade',PQ+'Without trade the price is where domestic demand meets supply.',
'Opening to trade lets buyers purchase at the world price; if that is higher than the home price, producers sell abroad.',
'Importing: consumers gain more than producers lose. Exporting: producers gain more than consumers lose.',
'Draw D and S.|Add a horizontal world price.|Mark home supply and demand at it.|Label imports or exports as the gap.',
'Read domestic output from the supply curve, consumption from demand.');
K('tariff',PQ+'Free trade at Pw with imports Q₁ to Q₄.',
'A tax on imports raises the price to Pw + t.',
'Home output rises, consumption and imports fall; producers and government gain, consumers lose more, leaving two deadweight triangles.',
'Draw D, S and Pw.|Add Pw + t.|Mark four quantities.|Label areas A to D.',
'Revenue is tariff times the new, smaller imports only.');
K('quota',PQ+'Free trade at Pw.',
'Imports are limited, so total supply to the market is domestic supply plus the quota and price rises.',
'Home output rises, consumption falls; the rectangle of extra margin goes to whoever holds the licences.',
'Draw D, S and Pw.|Draw S + quota to the right of S.|Find the new price where it meets D.|Mark imports equal to the quota.',
'A quota gives no government revenue unless licences are sold.');
K('export-subsidy',PQ+'Trade at the world price.',
'A subsidy to home producers lowers their costs; an export subsidy raises what they receive for sales abroad.',
'Home production rises; taxpayers pay. With an export subsidy home prices rise and consumption falls.',
'Draw D, S and Pw.|Shift supply or add the higher price received.|Mark new quantities and the cost.',
'A producer subsidy on an import-competing good does not change the consumer price in a small country.');
K('terms-of-trade','The first figure shows index numbers over time; the second the market for an export.',
'Export prices rise relative to import prices, for example through higher world demand.',
'The terms of trade improve. The effect on export revenue depends on elasticity and the cause.',
'Plot both price indices.|Divide and multiply by 100.|For the market, shift demand right and mark the higher price.',
'This is not the balance of trade.');
K('fx-floating',FX+'Demand comes from buyers of the currency, supply from sellers.',
'Changes in trade, investment, interest rates or expectations shift one curve.',
'Higher demand or lower supply appreciates the currency; the reverse depreciates it.',
'Label price of the currency in another currency.|Draw D and S.|Shift one and mark the new rate.',
'Importers supply their own currency; foreign buyers of exports demand it.');
K('fx-fixed-managed',FX+'The authorities have a target rate or band.',
'Market pressure would move the rate, so the central bank buys or sells its currency or changes interest rates.',
'The rate holds while reserves and credibility last.',
'Draw the market.|Add the target line.|Shift demand and show the offsetting intervention.',
'Supporting a currency uses reserves; holding it down builds them.');
K('marshall-lerner-j','Time is on the horizontal axis and the current account balance on the vertical.',
'The currency falls at time t. Prices change at once but quantities change slowly.',
'The balance worsens then improves if elasticities sum to more than one and there is spare capacity.',
'Draw the zero line.|Draw a dip after t.|Then a rise above the starting level.',
'The J curve is about time; Marshall-Lerner is about elasticities.');
K('competitiveness','One figure shows unit labour costs over time, the other the market for exports.',
'Faster productivity growth relative to pay lowers unit costs and shifts export supply right.',
'Exports become cheaper and sales rise; non-price factors also matter.',
'Plot cost indices.|In the market shift supply right and show lower price, higher quantity.',
'Rising unit labour costs mean falling competitiveness.');
K('lorenz','Axes show cumulative shares of households and of income. The diagonal is equality.',
'Cumulative income shares of the poorest groups are plotted and joined.',
'A curve further from the diagonal means more inequality and a higher Gini.',
'Draw a square with the diagonal.|Plot cumulative points.|Label A and B.|Add a second curve to compare.',
'Start at (0,0) and end at (100,100); use cumulative figures.');
K('poverty-cycle','A chain of causes that returns to its starting point.',
'Low income limits saving, which limits investment and productivity, keeping income low.',
'Intervention at any link can break the cycle.',
'Write the stages in a circle.|Join with arrows.|Indicate where a policy acts.',
'It is a tendency, not a law: many countries have escaped it.');
K('lewis','Wage and marginal product on the vertical axis, industrial employment on the horizontal.',
'Industry hires surplus rural labour at a constant wage, earns profit and reinvests, shifting its marginal product out.',
'Employment and output in industry grow while surplus labour lasts.',
'Draw MPL₁ and the wage line.|Shade profit.|Draw MPL₂ further out and mark L₂.',
'Wages rise once the surplus runs out.');
K('harrod-domar','A loop from saving to investment, capital, output, income and back to saving.',
'A higher saving ratio or a lower capital–output ratio speeds the loop.',
'Growth is roughly saving ratio divided by capital–output ratio.',
'Draw the loop.|Write the formula.|Show where foreign aid or FDI adds to saving.',
'More saving does not guarantee productive investment.');
K('commodity-volatility','Demand and supply for a primary product, both inelastic in the short run.',
'Weather or disease shifts supply; world growth or slowdown shifts demand.',
'Price moves far more in percentage terms than quantity.',
'Draw steep curves.|Shift one.|Compare the change in price and quantity.',
'Flat curves would not show volatility.');
K('bop','Four blocks of accounts.','Every transaction is recorded in one of them as a credit or debit.',
'In total they sum to zero apart from errors: a current deficit is financed by capital and financial inflows.',
'List the accounts.|Give one example of each.|State that they balance.','Do not put FDI in the current account.');
K('financial-failure','A loop of incentives in a financial system.',
'Expected rescue reduces the cost of risk to those taking it.',
'Risk builds up until losses appear and fall on others.',
'Show the chain from expected support to risk, profit, loss and public cost.','Regulation and losses for owners weaken the loop but do not remove it.');
K('loanable-funds','Interest rate on the vertical axis, quantity of funds on the horizontal.',
'Saving shifts supply; investment and government borrowing shift demand.',
'The rate moves to balance the two. Central bank policy also strongly influences it.',
'Draw S and D.|Shift one.|Mark the new rate and quantity.','Label the price as the interest rate.');
K('crowding-out','Private demand for funds meets the supply of saving at r₁.',
'Government borrowing adds to demand, shifting the curve right.',
'The rate rises and private borrowing falls. It is small with spare saving or if the central bank holds rates down.',
'Draw private demand and supply.|Add government demand.|Mark private borrowing at the higher rate.','Total borrowing rises even though private borrowing falls.');
})();
