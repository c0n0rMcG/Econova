// Worked use for the major ideas. The questions are this site's own practice questions, not past-paper questions.
(()=>{
const W=(id,q,weak,strong,mistake)=>{const e=ECON_EVAL.find(x=>x.id===id);if(!e){console.error('EVAL: no idea '+id);return}e.worked={q,weak,strong,mistake}};

W('depends-on-naming-the-condition','Evaluate the use of a tax to reduce sugar consumption.',
'“It depends on the elasticity of demand.”',
'“The tax will cut consumption by much only if demand is price elastic. For a particular sugary drink there are many substitutes, including untaxed versions, so switching is easy and the fall could be large. For sugar as a whole, habit makes demand less elastic. So a tax targeted at drinks with close low-sugar substitutes is likely to work better than a general tax on sugar, and may also push firms to change their recipes.”',
'Naming elasticity without saying whether it is high or low here and why.');
W('magnitude-how-big-is-it','Evaluate the effect of a rise in government infrastructure spending on economic growth.',
'“The spending will increase aggregate demand and growth.”',
'“The direction is clear but the size may not be. A programme of £5bn a year in an economy producing well over £2,000bn is under a quarter of one per cent of GDP. Even with a multiplier above one, growth would rise by a fraction of a point. The larger gain is likely to be on the supply side, and only if the projects remove real bottlenecks.”',
'Calling an effect “significant” with no comparison.');
W('judgement-how-to-finish','Evaluate whether monopoly power is always against the interests of consumers.',
'“In conclusion, monopoly has both advantages and disadvantages.”',
'“Monopoly is not always against consumers’ interests. It usually raises price and restricts output where economies of scale are small and entry is blocked. The balance changes in industries with very high fixed or research costs, where one large firm can produce more cheaply and fund innovation. The judgement therefore rests mainly on the size of scale economies and on whether a regulator or potential entrants stop the firm keeping the gains.”',
'Introducing a new argument in the conclusion, or refusing to choose.');
W('cause-of-the-problem','Evaluate the use of higher interest rates to reduce inflation.',
'“Higher rates reduce AD, so inflation falls.”',
'“Whether rates are the right tool depends on the source of the inflation. If it is demand-pull, with low unemployment and rising spending, higher rates act on the cause. If it is mainly imported energy costs, they cannot shift SRAS back and will lower output to offset it. The case for acting is then about preventing wage demands from making a temporary shock persistent.”',
'Treating all inflation as demand-pull.');
W('quantitative-easing-qe','Evaluate quantitative easing as a way to raise economic growth in a recession.',
'“QE increases the money supply so people spend more.”',
'“QE works indirectly: buying bonds raises their price, lowers long-term yields and pushes investors into other assets. That can raise AD through cheaper finance, higher wealth and a weaker currency. The weak link is borrowers’ willingness to spend. After a financial crisis, households repaying debt and banks repairing balance sheets may respond little, so QE may stop a deeper slump without producing a strong recovery. Fiscal support, which spends directly, would complement it.”',
'Saying the central bank prints money and gives it to people or to government spending. It buys existing assets from investors.');
W('marshall-lerner-condition','Evaluate the likely effect of a fall in the exchange rate on the current account.',
'“A weaker pound makes exports cheaper, so the deficit falls.”',
'“The deficit falls only if export and import demand elasticities together exceed one. Many imports, such as energy, food and components, have few home substitutes, and exports that rely on imported parts gain less in price. In the first months the deficit is likely to widen. Over two years it may narrow if exporters have spare capacity, but if the weaker currency raises inflation and wages the price advantage will fade.”',
'Applying the condition to supply elasticity, or forgetting that it concerns both exports and imports.');
W('ricardian-equivalence','Evaluate the use of an income tax cut financed by borrowing to raise growth.',
'“Ricardian equivalence means tax cuts do not work.”',
'“Households that expect the borrowing to be repaid through later taxes may save part of the cut, weakening the multiplier. Full offset requires people to plan far ahead and borrow freely, which many cannot. Households short of cash are likely to spend most of it. So the size of the effect depends on who receives the cut.”',
'Stating it as fact, not as a theory resting on strong assumptions.');
W('the-fiscal-multiplier-what-sets-its-size','Evaluate the effect of cutting government spending to reduce a budget deficit.',
'“Cutting spending reduces the deficit.”',
'“The saving is smaller than the cut if the multiplier is large. Lower spending reduces incomes, so tax receipts fall and benefit payments rise. With spare capacity and interest rates unable to fall further, the multiplier may be high enough to raise the debt-to-GDP ratio in the short run. In a strong economy with room to cut rates, the same cut would do much less damage.”',
'Forgetting that GDP, the bottom of the debt ratio, also changes.');
W('crowding-out-and-crowding-in','Evaluate the impact of increased government borrowing on private sector investment.',
'“Government borrowing causes crowding out.”',
'“It can, if saving is limited and the economy is near capacity, because the state competes for funds and workers. In a recession with idle savings, rates need hardly rise, and spending on transport or broadband may raise the return on private projects. Crowding in is then more likely than crowding out.”',
'Drawing the loanable funds shift and stopping, without saying whether conditions make it large.');
W('monopsony-and-the-minimum-wage','Evaluate the effect of a rise in the national minimum wage on employment.',
'“A minimum wage causes unemployment.”',
'“In a competitive market a floor above equilibrium cuts employment. Many low-paid labour markets have employers with some wage-setting power, where a moderate rise can leave employment unchanged or raise it. The effect therefore depends on the size of the rise relative to local pay, and on whether higher costs can be passed to customers or offset by productivity.”',
'Using only the competitive diagram.');
W('contestability-over-concentration','Evaluate whether a merger that creates a firm with a large market share should be blocked.',
'“It will have monopoly power so should be blocked.”',
'“A high share matters less if entry is easy. Where rivals can set up with low sunk costs, the merged firm must keep prices near cost. Where it controls a network, data or brands that entrants cannot match, the threat is weak and the merger is likely to harm consumers unless cost savings are large and passed on.”',
'Equating market share with market power.');
W('government-failure','Evaluate government intervention to correct an externality.',
'“Government failure may occur.”',
'“A pollution tax needs an estimate of the damage, which for carbon is highly uncertain. A tax set too high would cut output below the social optimum and move production abroad, with a smaller fall, or none, in world emissions. That argues for adjusting the rate as evidence arrives and for coordinating with trading partners, not for leaving the externality uncorrected.”',
'Using the phrase with no named cause and no mechanism.');
W('short-run-against-long-run','Evaluate supply-side policies to raise the trend rate of growth.',
'“It takes a long time.”',
'“Education spending raises AD at once but raises LRAS only when better-trained people enter work, often a decade later. Governments with short electoral cycles may underfund it or cancel it before it pays off. If the economy needs growth now, it should be paired with faster-acting measures.”',
'Not saying what happens in each period.');
W('stakeholders-and-distribution','Evaluate the introduction of a tariff on imported cars.',
'“Consumers lose and producers gain.”',
'“Domestic car makers and their workers gain from a higher price and more sales; government collects revenue. Buyers pay more, with the burden heavier for households needing a cheap car for work. Parts suppliers may gain, but exporters face retaliation. Because the consumer and deadweight losses exceed the producer gain and revenue, the policy needs a case beyond static welfare.”',
'A list of groups with no direction, size or weighting.');
W('conflicts-between-objectives','Evaluate a policy of reducing inflation to target as quickly as possible.',
'“This may increase unemployment.”',
'“A rapid return requires a sharper fall in demand, so more lost output and jobs, and hysteresis could make part of that permanent. A slower path costs less output but risks expectations drifting upward, which would make the eventual cost higher. The faster approach is more justified when expectations are already rising.”',
'Naming the trade-off without saying what would tilt it.');
W('current-account-deficit-does-it-matter','Evaluate the significance of a persistent current account deficit.',
'“A deficit is bad because money leaves the country.”',
'“Its significance depends on size relative to GDP and how it is financed. A country attracting long-term direct investment can run one for years. One relying on short-term borrowing in a foreign currency is exposed: if confidence falls, the currency drops and the debt burden rises at once.”',
'Treating any deficit as a crisis.');
W('debt-sustainability-interest-against-growth','Evaluate whether a rising national debt is a cause for concern.',
'“High debt is bad for future generations.”',
'“The concern depends on the interest rate relative to growth and on what was bought. Debt that financed productive assets leaves future generations income as well as liabilities. Where interest payments rise faster than the tax base, they crowd out other spending, and lenders may demand higher rates still.”',
'Quoting the cash size of the debt instead of its ratio to GDP and its cost.');
W('aid-fdi-debt-relief-and-microfinance-conditions','Evaluate the role of foreign direct investment in promoting development.',
'“FDI creates jobs.”',
'“FDI can fill savings and skills gaps, and the gain is larger where firms buy locally, train staff and pay tax. Where they import inputs, shift profits abroad or extract resources with few links, GDP rises more than national income, and living standards may change little.”',
'Ignoring the difference between output produced in a country and income kept there.');
W('counterfactual-compared-with-what','Evaluate the success of a fiscal stimulus introduced during a recession.',
'“Unemployment still rose, so it failed.”',
'“The relevant comparison is what unemployment would have been without it. A rise from 5% to 8% could be a success if the forecast without support was 11%. Such forecasts are uncertain, so comparison with similar countries that did less is useful, though no two economies are alike.”',
'Judging a policy only by before and after.');
W('unintended-consequences','Evaluate the use of maximum rents to make housing affordable.',
'“There may be unintended consequences.”',
'“Sitting tenants gain from lower rents. Over time, some landlords sell or convert property and fewer new homes are built to let, so the shortage grows. People may stay in unsuitable homes to keep a low rent, reducing labour mobility. A cap paired with more building avoids much of this.”',
'Asserting a consequence without the chain of incentives behind it.');
})();
