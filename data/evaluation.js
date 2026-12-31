// Evaluation library. EV(group, title, level, idea, when to use, model sentence(s), its limit)
window.ECON_EVAL=[];window.EV=(group,title,level,idea,use,write,limit)=>ECON_EVAL.push({group,title,level,idea,use,write,limit,id:title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')});

(()=>{const G='Core moves for any question';
EV(G,'Depends on: naming the condition','Core',
`<p>Almost no economic claim is true in all circumstances. A tax cuts consumption <em>if</em> demand responds to price; lower interest rates raise spending <em>if</em> people want to borrow. Evaluation is the act of finding that <em>if</em>, explaining the mechanism in both states of it, and saying which state is more likely in the case in front of you.</p><p>The phrase “it depends on elasticity” earns little on its own. What earns credit is the full chain: <b>condition → why it changes the mechanism → which case applies here → what follows for the conclusion</b>.</p>`,
`Every evaluative answer. The usual conditions are elasticities, the size of the change, the cause of the problem, the state of the economy (spare capacity, confidence), the time period and the type of country or market.`,
`“The tax will cut consumption sharply only if demand is price elastic. For cigarettes, addiction and few close substitutes suggest it is inelastic, so the likelier result in the short run is higher revenue with a small fall in quantity, which weakens the case for the tax as a health measure but strengthens it as a revenue source.”`,
`A list of five “depends on” lines is weaker than one or two developed ones. Pick the condition that would actually change your answer.`);
EV(G,'Magnitude: how big is it?','Core',
`<p>Direction is analysis; size is evaluation. A policy can work and still barely matter. To judge size, compare the change with the thing it acts on: a £2bn programme against an economy producing well over £2,000bn a year is less than one tenth of one per cent of GDP. A 0.25 point change in interest rates is small on its own but may be one of a series.</p>`,
`Whenever the question or extract gives a figure. Scale it: as a share of GDP, income, cost or the market.`,
`“The tariff is 10%, but if imported steel is only a small part of a car’s total cost, the rise in car prices will be a fraction of 10%, so the damage to downstream industry is real but limited.”`,
`Small direct effects can still be large through confidence or retaliation. Say when that applies.`);
EV(G,'Short run against long run','Core',
`<p>Time changes elasticities, capacity and behaviour. In the short run contracts, habits and fixed capital lock people in. Later they find substitutes, invest, move or leave the market. So the same policy can look ineffective this year and powerful in five, or the reverse: a boost to demand may raise output now and mainly prices later once wages adjust.</p>`,
`Policies with investment or training; taxes on goods with habits; exchange rate changes; anything where supply must be built.`,
`“In the short run a carbon tax mostly raises bills, because households cannot replace boilers overnight. Over a decade the higher price makes heat pumps and insulation pay back, so demand for gas becomes more elastic and the environmental effect grows while revenue falls.”`,
`Say how long, and why that long. “In the long run things change” explains nothing.`);
EV(G,'Ceteris paribus breaks down','Core',
`<p>A diagram shifts one curve and holds everything else still. Real economies do not wait. While a central bank raises rates, world oil prices may fall, the government may cut taxes and confidence may collapse. The observed outcome is the sum of all of these.</p>`,
`When extract data seem to contradict theory, or when predicting an outcome in a changing economy.`,
`“A depreciation should raise net exports, but if the main trading partners are entering recession at the same time, foreign demand may fall by more than the price advantage adds.”`,
`Name the specific other change. A general warning that “other things may happen” is worthless.`);
EV(G,'Counterfactual: compared with what?','A* extension',
`<p>The right test of a policy is not “did things improve afterwards?” but “are they better than they would have been without it?” Unemployment can rise after a stimulus and the stimulus can still have worked, if unemployment would otherwise have risen much more. Because that other world is never observed, estimates of policy effects are always uncertain.</p>`,
`Judging past policies, especially those introduced during crises.`,
`“Inflation remained above target after rates rose, but that does not show the rise failed: without it, spending and pay demands would probably have been higher still.”`,
`It can excuse anything. Support it with a mechanism and, where possible, comparison with a similar economy.`);
EV(G,'Opportunity cost and alternatives','Core',
`<p>Money, time and political attention used one way cannot be used another. A policy is only good if it beats the best alternative. That turns “does it work?” into “does it work better than the other thing we could do with the same resources?”</p>`,
`Any government spending, subsidy, tax relief or regulation question. Strong in judgements.`,
`“A rail subsidy would cut road congestion, but the same sum spent on bus services would reach lower-income areas faster. Unless the congestion is concentrated on rail corridors, buses may give the larger social return per pound.”`,
`Compare a specific alternative and say why it would do better on a stated aim.`);
EV(G,'Stakeholders and distribution','Core',
`<p>Most changes create winners and losers, so “good for the economy” hides the question of for whom. Trace consumers, workers, firms (including suppliers and rivals), government, and third parties. Check whether the burden falls more heavily, as a share of income, on poorer households (<b>regressive</b>) or richer ones (<b>progressive</b>).</p>`,
`Taxes, tariffs, mergers, minimum wages, exchange rate changes, privatisation.`,
`“The tariff protects a few thousand steel jobs, but the cost is spread across every buyer of goods containing steel. The gain per winner is large and visible while the loss per loser is small, which explains why such policies survive despite a net welfare loss.”`,
`Listing groups is not enough. Explain how each is affected and whose gain you weight most, and why.`);
EV(G,'Transfer or true welfare loss?','A* extension',
`<p>When a price rises, much of what buyers lose is received by someone else: the seller or the government. That is a <b>transfer</b>. Only the trades that no longer happen, or resources wasted, are a loss to society as a whole (<b>deadweight loss</b>).</p>`,
`Monopoly, tariffs, taxes, price controls. It separates fairness arguments from efficiency arguments.`,
`“Consumers lose far more than the deadweight triangle suggests, but most of that goes to shareholders. Whether that matters is a question about distribution, not about lost output, unless the profit is wasted on protecting the monopoly.”`,
`Transfers abroad (foreign owners, foreign quota holders) are a loss to the home country.`);
EV(G,'Cause of the problem','Core',
`<p>A remedy works when it attacks the cause. Inflation from excess demand responds to higher rates; inflation from an oil shock does not fall at source. Structural unemployment barely responds to a demand boost. A market failure from missing information is not cured by a tax as well as by information.</p>`,
`Any policy essay. Open the evaluation by asking what is causing the problem in this case.`,
`“Raising Bank Rate cannot lower world gas prices. It can only stop the first price rise turning into a wage-price spiral, so its success should be judged on second-round inflation, and its cost in lost output may be high.”`,
`Causes are often mixed. Judge the main one from the evidence given.`);
EV(G,'Unintended consequences','Core',
`<p>People respond to a policy in ways its designers did not plan. A cap on rents can shrink the supply of rented homes; a high duty can encourage smuggling; a target can be met by neglecting what is not measured.</p>`,
`Price controls, bans, targets, subsidies, high tax rates.`,
`“A maximum price helps tenants who already have homes, but landlords may sell or reduce maintenance, so later renters face fewer and worse properties.”`,
`Say how likely and how large; otherwise any policy can be dismissed.`);
EV(G,'Government failure','Core',
`<p>Markets fail, but so can governments. Intervention makes things worse when it creates a greater net welfare loss than it removes. Causes: <b>information gaps</b> (the official does not know the size of the externality), <b>unintended consequences</b>, <b>administrative costs</b> and distorted price signals, and decisions bent by elections or lobbying.</p>`,
`The counter-argument to almost any intervention.`,
`“A subsidy is justified only if the external benefit can be estimated. If the government overstates it, output is pushed past the social optimum and taxpayers fund units worth less than they cost.”`,
`Imperfect intervention can still beat no intervention. Compare the two, do not assume.`);
EV(G,'Judgement: how to finish','Core',
`<p>A judgement answers the question asked, takes a side and states the condition on which it rests. A strong one has three parts: <b>decision</b>, <b>the reason that outweighs the others</b>, and <b>what would change your mind</b>. It may also rank: which policy first, and what to pair it with.</p>`,
`The end of every 12, 15, 20 and 25 mark answer, and as interim judgements after major points.`,
`“On balance the minimum wage rise is likely to raise low-paid incomes with limited job losses, mainly because many employers of low-paid workers have some wage-setting power. That judgement would reverse if the rise took the wage far above the level others in the region pay, or if firms could cheaply automate.”`,
`“There are advantages and disadvantages” is not a judgement.`);
})();

(()=>{const G='Markets, firms and labour';
EV(G,'Elasticity as the master condition','Core',
`<p>Elasticity measures how strongly one thing responds to another. It decides who pays a tax, whether a price rise raises revenue, how far a tariff cuts imports, whether a minimum wage costs jobs and whether a depreciation improves the trade balance. Demand is more elastic with close substitutes, a large share of income and more time. Supply is more elastic with spare capacity, stocks and quick production.</p>`,
`Any question with a price change. Say which elasticity, which side and why.`,
`“Because supply of housing is very inelastic in the short run, a subsidy to buyers is likely to raise prices more than the number of homes, so much of the benefit passes to sellers.”`,
`Elasticity estimates vary along a curve and over time, and are often not known precisely.`);
EV(G,'Theory of second best','A* extension',
`<p>Removing one market imperfection helps only if the rest of the economy is otherwise undistorted. If two distortions offset each other, fixing one can make things worse. A polluting monopolist restricts output, which happens to reduce pollution. Forcing it to act competitively raises output <em>and</em> pollution.</p>`,
`Where a market has more than one failure at once.`,
`“Breaking up the firm would lower price, but since its output imposes external costs, the extra production could reduce welfare unless competition policy is paired with a pollution tax.”`,
`It does not say “do nothing”; it says treat the failures together.`);
EV(G,'Coase theorem and its limits','A* extension',
`<p>If property rights are clear and bargaining is costless, affected parties can negotiate to the efficient outcome without a tax. The polluter pays the victim, or the victim pays the polluter to stop, depending on who holds the right. The level of pollution can be efficient either way; who is richer differs.</p>`,
`Externality questions about rights, permits or small numbers of parties.`,
`“Negotiation might settle a dispute between one factory and one fish farm, but not climate change, where victims number billions, include people not yet born and cannot trace harm to one emitter.”`,
`Transaction costs, unclear causation and unequal power usually defeat it.`);
EV(G,'Behavioural economics and nudges','Core',
`<p>Standard theory assumes people calculate and maximise. In practice they use rules of thumb, stick with defaults, copy others, overweight the present and are swayed by how a choice is framed. A <b>nudge</b> changes the choice setting without removing options or much changing prices, for example enrolling workers into pensions unless they opt out.</p>`,
`Demerit and merit goods, saving, energy use, consumer protection; also as a challenge to the assumption of rationality.`,
`“A tax may do little where purchases are habitual. Changing the default or the placing of products acts on the behaviour directly and costs less, though its effect may be modest and fade.”`,
`Effects found in one setting may not scale; nudges cannot replace price signals for large externalities.`);
EV(G,'Moral hazard and adverse selection','Core',
`<p>Both come from <b>asymmetric information</b>. <b>Adverse selection</b> happens before a deal: those most likely to claim are keenest to buy insurance, so premiums rise and careful people leave. <b>Moral hazard</b> happens after: once protected, a party takes more risk because someone else bears the cost.</p>`,
`Banking rescues, insurance, healthcare, managers and shareholders.`,
`“A bank rescue protects depositors and stops a crisis spreading, but the expectation of rescue encourages riskier lending, so it should be paired with higher capital requirements and losses for shareholders.”`,
`Refusing all rescues to avoid moral hazard can cause the larger harm.`);
EV(G,'Principal–agent problem','Core',
`<p>Owners (principals) hire managers (agents) who have their own aims and know more. Managers may prefer growth, size or a quiet life to profit. Share-based pay and takeover threats try to align them.</p>`,
`Why firms may not profit-maximise; divorce of ownership from control.`,
`“The model predicts a price at MC = MR, but if managers are rewarded for market share they may price lower and sell more, which helps consumers until shareholders object.”`,
`Aims may converge: growth today can be the route to long-run profit.`);
EV(G,'Contestability over concentration','Core',
`<p>Market share shows who is there now. <b>Contestability</b> asks who could arrive. If entry and exit are cheap, especially with few <b>sunk costs</b>, the threat of hit-and-run entry disciplines even a single seller.</p>`,
`Monopoly, mergers, deregulation, digital markets.`,
`“A 70% share need not mean high prices if a rival could enter within months. But where entry needs a large brand or network spending that cannot be recovered, the threat is weak and regulation has more work to do.”`,
`Incumbents can create barriers in response: limit pricing, loyalty schemes, buying entrants.`);
EV(G,'Dynamic efficiency and creative destruction','Core',
`<p>Static analysis compares price and cost today. Dynamic efficiency asks how products and costs improve over time. Supernormal profit can fund research and reward risk; Schumpeter argued that new products destroy old monopolies. But a protected firm may also have little reason to innovate.</p>`,
`Balancing a monopoly or patent essay.`,
`“The welfare loss today may be a price worth paying if profits are reinvested in research, as in pharmaceuticals. It is not if they are mainly returned to shareholders and the market shows little innovation.”`,
`Evidence matters: profit is a means to invest, not proof of investment.`);
EV(G,'Regulatory capture','Core',
`<p>A regulator may come to serve the industry it oversees, because the industry holds the information, lobbies steadily and hires former officials. Price limits end up too generous.</p>`,
`Utilities, finance, any regulation essay.`,
`“The cap is only as good as the cost information behind it. A regulator relying on the firm’s own figures may set it too high, leaving profit protected under the appearance of control.”`,
`Publication, comparison across firms (yardstick competition) and independent appointments reduce the risk.`);
EV(G,'Monopsony and the minimum wage','Core',
`<p>In a competitive labour market a wage floor above equilibrium cuts employment. Where an employer has wage-setting power, a moderate floor can raise both pay and jobs, because it removes the extra cost of raising everyone’s wage to hire one more.</p>`,
`Minimum wage and union questions. It turns a one-sided answer into a balanced one.`,
`“Job losses are less likely than the competitive model suggests if local employers have monopsony power, as may happen in a town with one large employer. The effect depends on how far above the current wage the floor is set.”`,
`Above the competitive level the job losses return; a single national rate bites harder in low-wage regions.`);
EV(G,'Efficiency wages','A* extension',
`<p>Higher pay can raise productivity: better workers apply, fewer leave, and effort rises because losing the job costs more. So a wage rise may partly pay for itself.</p>`,
`Minimum wage, pay and productivity, turnover.`,
`“The rise in unit labour cost may be smaller than the rise in wages if lower staff turnover cuts recruitment and training costs.”`,
`The gain is limited; very large wage rises will not be matched by productivity.`);
EV(G,'Rebound effect','A* extension',
`<p>Making something more efficient lowers the cost of using it, so people may use more. A more efficient car makes each mile cheaper, which encourages driving and eats part of the fuel saving.</p>`,
`Environmental and technology policies.`,
`“Efficiency standards will cut emissions by less than the engineering estimate unless paired with a carbon price that stops the cost of use falling.”`,
`The rebound is usually partial, so efficiency still helps.`);
})();
