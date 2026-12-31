// Theme 2 step-by-step walkthroughs shown under each diagram. K(id, start, change, result, draw, errors)
(function(){
const K=(id,start,change,result,draw,err)=>ECON_WALK[id]=
 '<h4>The starting picture</h4><p>'+start+'</p><h4>What changes, and why</h4><p>'+change+'</p><h4>The outcome and what decides its size</h4><p>'+result+'</p><h4>How to draw it</h4><ol>'+draw.split('|').map(s=>'<li>'+s+'</li>').join('')+'</ol><h4>Errors to avoid</h4><p>'+err+'</p>';
const AX='The price level (of the whole economy) is on the vertical axis and real national output on the horizontal. ';
const AXD='Draw and label the axes: price level and real national output.';

K('ad-curve',AX+'AD slopes down because a lower price level raises the real value of money balances, tends to lower interest rates and makes domestic output cheaper compared with foreign output.',
'A change in the price level alone moves the economy along the curve. A change in consumption, investment, government spending or net trade at a given price level shifts the whole curve: right if spending rises, left if it falls.',
'On its own the diagram shows only how much would be demanded. The effect on actual output and prices needs an aggregate supply curve. The size of a shift includes the multiplier, so it exceeds the first change in spending.',
AXD+'|Draw AD sloping down.|For a movement, mark two points on the one curve with their price levels and outputs.|For a shift, draw AD₂ and compare output at the same price level P₁.',
'Do not shift AD because the price level changed. Do not label the curve D or the axes price and quantity.');
K('ad-components',AX+'AD = C + I + G + (X − M), with SRAS drawn to show the effect of a change in demand.',
'A rise in consumption or investment, from lower interest rates, higher confidence or rising asset prices, shifts AD right. A cut in government spending, or weaker exports and stronger imports, shifts it left.',
'A rightward shift raises output and the price level; a leftward shift lowers both. The effect is larger the bigger the component, the bigger the change and the bigger the multiplier.',
AXD+'|Draw AD₁ and SRAS and mark P₁, Y₁.|Shift AD in the right direction.|Mark P₂, Y₂ and say which component moved.',
'A rise in imports reduces AD; it does not raise it. Transfer payments are not part of G.');
K('sras',AX+'SRAS shows what firms will supply when money wages and other input prices are fixed. It slopes up because unit costs rise as capacity is stretched and higher prices make more output profitable.',
'A change in the price level moves along SRAS. A change in costs at every output (energy, raw materials, the exchange rate, indirect or employment taxes, wages relative to productivity) shifts it: left for higher costs, right for lower.',
'The shift is larger when the input is a large share of costs, hard to replace and expected to stay dear.',
AXD+'|Draw SRAS₁ sloping up.|For higher costs draw SRAS₂ to the left (above it); for lower costs to the right.|Add AD if you need the effect on price level and output.',
'A “decrease in supply” is a shift left, which looks like a shift upwards. Do not move AD for a cost change unless demand also changed.');
K('lras-classical',AX+'The classical LRAS is vertical at Yfe, the output produced when resources are fully employed.',
'The first figure shows that whatever the price level, long-run output is the same, because prices and wages adjust until markets clear. The second adds AD and SRAS crossing on the LRAS line: a full long-run equilibrium.',
'Changes in AD alter the price level only in the long run. Output rises permanently only if LRAS shifts, through more or better factors of production.',
AXD+'|Draw a vertical LRAS and label Yfe.|Add AD and SRAS so that all three cross at one point.|Mark P₁ on the vertical axis.',
'Yfe does not mean zero unemployment: frictional and structural unemployment remain.');
K('lras-keynesian',AX+'The Keynesian LRAS has a flat section, a rising section and a vertical section.',
'On the flat part there are idle workers and machines, so output can rise without higher prices. On the rising part shortages of particular skills and materials appear. On the vertical part everything is in use.',
'Where AD crosses the curve decides what an increase in demand does: more output, both more output and higher prices, or only higher prices.',
AXD+'|Draw a horizontal section from the left.|Curve it upwards.|Finish vertically and label that output Yfe.',
'The flat section means prices do not fall much when demand is weak, not that output is fixed.');
K('lras-shift',AX+'The economy starts at Y₁ with price level P₁ where AD meets long-run supply.',
'More workers, better skills, more capital, new technology or better use of resources shift LRAS right. Destroyed capital, a shrinking labour force or lasting skill loss shift it left.',
'With the classical curve a rightward shift raises output and lowers the price level. With the Keynesian curve the gain in output depends on AD: near full capacity it is large, in a deep slump it may be nil.',
AXD+'|Draw AD and LRAS₁.|Draw LRAS₂ to the right (or left) with an arrow.|Mark both equilibria.|State what caused the shift.',
'Do not shift SRAS alone to show long-run growth. Potential output rising does not guarantee that actual output rises.');
K('circular-flow','Households own the factors of production and firms use them. Money flows one way as incomes and spending; factor services and goods flow the other.',
'The second figure opens the economy. Saving, taxes and imports are withdrawals that leave the flow; investment, government spending and exports are injections that enter it.',
'National income is stable when injections equal withdrawals. More injections than withdrawals raises income until the two match again; the change is magnified by the multiplier.',
'Draw two boxes, households and firms.|Join them with arrows for factor services and factor incomes, and for spending and goods.|Add withdrawals leaving and injections entering, each labelled.',
'Savings and imports are not injections. Exports are.');
K('adas-equilibrium',AX+'Equilibrium is where AD meets SRAS, giving Pe and Ye: planned spending equals planned output.',
'Each later figure shifts one curve. AD moves with spending; SRAS moves with costs.',
'Demand shifts move price level and output in the same direction. Supply shifts move them in opposite directions. The relative slopes and the amount of spare capacity decide the sizes.',
AXD+'|Draw AD and SRAS and mark the equilibrium.|Shift one curve.|Mark the new equilibrium with dotted lines to both axes.|Write the chain of reasoning.',
'Shift only the curve affected by the event described. A shift in one curve does not automatically shift the other.');
K('ad-shift-effects',AX+'The same rightward shift of AD is applied to an economy with different amounts of spare capacity, and then to the classical model.',
'Extra spending raises orders. Firms respond with more output if they have idle resources, and with higher prices if they do not. In the classical case costs later rise and shift SRAS left.',
'Much spare capacity: output rises, prices steady. Near capacity: both rise. At capacity: prices only. Classical long run: from A to B and then to C, back at Yfe with a higher price level.',
AXD+'|Draw the supply curve first.|Place AD₁ on the section that matches the situation described.|Shift to AD₂ and read off the change.',
'Say why you chose that section of the curve. Point B is temporary in the classical model.');
K('multiplier',AX+'The economy has spare capacity, with AD₁ on the flat part of the Keynesian curve.',
'An injection shifts AD to AD₂. The recipients spend part of it, their recipients spend part again, and AD moves on to AD₃.',
'Output rises by more than the injection. The total is larger when withdrawals (saving, tax, imports) are small. Near capacity the same demand shift would mostly raise prices.',
AXD+'|Draw the Keynesian curve and AD₁.|Shift to AD₂ and label it the initial injection.|Shift further to AD₃ and label it the further rounds.',
'Do not draw the multiplier as a shift of aggregate supply. The multiplier also works downwards.');
K('actual-potential','Figure one is a production possibility frontier with two groups of goods; figure two is an AD/AS diagram.',
'Using idle resources moves the economy from A towards the frontier: actual growth. More or better resources move the frontier out: potential growth.',
'Actual growth can run ahead of potential growth only while spare capacity lasts. Sustained growth needs both.',
'On the PPF mark a point inside, then one nearer the curve, then draw a second curve further out.|On AD/AS shift AD for actual output and LRAS for capacity.',
'A movement along the frontier is a reallocation, not growth.');
K('output-gap-neg',AX+'Full-capacity output is Yfe.',
'Weak demand leaves equilibrium output Y₁ below Yfe. The horizontal distance is the negative output gap.',
'Spare capacity means unemployment above its natural level and weak inflation. The classical view expects wages to adjust and close the gap; the Keynesian view holds that demand may need to be raised.',
AXD+'|Draw supply and mark Yfe.|Draw AD so that it crosses short of Yfe.|Label Y₁ and mark the gap.',
'The gap is measured along the output axis, not the price axis.');
K('output-gap-pos',AX+'Potential output is Yfe, shown by the vertical LRAS.',
'Strong demand puts short-run equilibrium to the right of Yfe: firms are using overtime and extra shifts.',
'This cannot last. Wages and costs rise, SRAS shifts left and output returns to Yfe at a higher price level.',
AXD+'|Draw LRAS at Yfe.|Draw AD and SRAS crossing to its right.|Mark the gap between Yfe and Y₁.',
'Use the classical diagram: the Keynesian curve cannot show output above full capacity.');
K('trade-cycle','Time is on the horizontal axis and real GDP on the vertical. The dashed line is trend (potential) output.',
'Actual output swings around the trend as demand and supply shocks are amplified by the multiplier, investment and credit.',
'Above the trend is a positive output gap (boom); below it a negative gap. A recession is a period of falling output, which is not the same as merely being below trend.',
'Draw an upward-sloping trend line.|Add a wave around it.|Label boom, slowdown, recession and recovery.',
'Do not label the vertical axis growth rate if the line shows the level of output.');
K('demand-pull',AX+'The economy starts in equilibrium.',
'A rise in any component of AD shifts it right: for example lower interest rates, tax cuts or an export boom.',
'The price level rises, and output may rise too. The inflationary effect is greatest when there is little spare capacity. Repeated shifts are needed for continuing inflation.',
AXD+'|Draw AD₁ and aggregate supply.|Shift to AD₂.|Show the price level rising from P₁ to P₂.',
'A rise in the price level on the diagram is one step; sustained inflation needs repeated rises.');
K('cost-push',AX+'The economy starts in equilibrium.',
'Higher costs, such as dearer energy, a weaker currency or wages outrunning productivity, shift SRAS left.',
'The price level rises and output falls. How long inflation lasts depends on whether wages and expectations respond.',
AXD+'|Draw AD and SRAS₁.|Draw SRAS₂ to the left.|Mark the higher price level and lower output.',
'Do not shift AD right for a cost shock.');
K('phillips-sr','The inflation rate is on the vertical axis and the unemployment rate on the horizontal.',
'When demand is strong, unemployment is low and competition for workers raises wages and prices. When demand is weak the reverse applies. These are movements along the curve.',
'The curve suggests a trade-off: less unemployment at the cost of more inflation. It shifts if expected inflation or costs change, so the trade-off is not permanent.',
'Label the axes inflation rate and unemployment rate.|Draw a curve falling from left to right, steeper at the left.|Mark two points to show the trade-off.',
'This is not an AD/AS diagram: do not label the axes price level and output.');
K('phillips-lr','Axes are the inflation and unemployment rates. The vertical long-run curve stands at the natural rate of unemployment.',
'If demand pushes unemployment below the natural rate, inflation rises. Once people expect the higher inflation, the short-run curve shifts up and unemployment returns to the natural rate.',
'In this view there is no lasting trade-off: persistent demand stimulus gives only higher inflation. Lowering the natural rate requires supply-side change. Keynesians dispute how quickly, or whether, the return happens.',
'Draw a vertical long-run curve at the natural rate.|Draw a short-run curve through it.|Add a second, higher short-run curve for higher expectations.|Trace the path from point to point.',
'This model goes beyond the specification’s short-run curve; use it as extension, not as a replacement.');
K('monetary-policy',AX+'The economy is in equilibrium where AD meets supply.',
'A cut in Bank Rate or an asset purchase programme lowers borrowing costs and tends to raise asset prices and lower the exchange rate, shifting AD right. A rate rise shifts it left.',
'Loosening raises output and prices; tightening lowers them. The effect depends on spare capacity, confidence, lending and time lags.',
AXD+'|Draw AD₁ and supply.|Shift AD in the direction of the policy.|Mark the new equilibrium and write the transmission chain.',
'Do not shift supply for an ordinary interest rate change in the basic analysis.');
K('fiscal-policy',AX+'The economy is in equilibrium where AD meets supply.',
'More government spending or lower taxes shift AD right; spending cuts or tax rises shift it left. The multiplier enlarges the shift.',
'Expansion raises output and jobs when there is spare capacity and mostly prices when there is not. The budget balance moves in the opposite direction to the stimulus.',
AXD+'|Draw AD₁ and supply.|Shift AD.|Mark the new equilibrium and state the instrument used.',
'Infrastructure spending may also shift LRAS in the long run; say so rather than assume it.');
K('supply-side',AX+'The economy starts where AD meets LRAS₁.',
'A policy raises productivity or the quantity of factors, for example training, infrastructure or stronger competition, shifting LRAS right.',
'Potential output rises and inflationary pressure falls. The gain in actual output depends on demand, on the size of the improvement and on long time lags.',
AXD+'|Draw AD and LRAS₁.|Shift to LRAS₂.|Mark the higher output and lower price level.|Name the policy and its link to capacity.',
'A tax cut raises AD as well as, possibly, incentives. Say which effect you are showing.');
K('laffer','Tax revenue is on the vertical axis and the tax rate, from 0% to 100%, on the horizontal.',
'As the rate rises from zero, revenue rises. Beyond some rate, people work, earn or declare less, or avoid the tax, by enough that revenue falls.',
'Below the peak a higher rate raises revenue; above it a lower rate would. The position of the peak is unknown, differs between taxes and depends on how easily behaviour can change.',
'Draw axes: tax revenue and tax rate.|Draw a hump starting at zero.|Mark the revenue-maximising rate.',
'The curve does not show that every tax cut pays for itself.');
K('unemployment-types','The real wage (or the wage) is on the vertical axis and the quantity of labour on the horizontal. Labour demand slopes down and labour supply up.',
'First, a wage held above equilibrium means more people offer work than firms want to hire. Second, in a slump labour demand shifts left while the wage is slow to fall. Third, demand for one occupation declines and its workers cannot move at once into growing ones.',
'In the first two, unemployment is the gap between supply and demand at the going wage. In the third, a falling wage in the declining occupation would cut employment there, and those who cannot or will not move add to structural unemployment. The remedies differ: wage setting or productivity, aggregate demand, or retraining and mobility.',
'Label wage and quantity of labour.|Draw labour demand and supply.|Show the wage floor or the shift in demand.|Mark the change in employment and any gap.',
'Frictional unemployment comes from the time taken to search and is not well shown by one market’s wage.');
})();
