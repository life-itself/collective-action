---
title: "Collective action problem: definition, types and examples"
description: "What a collective action problem is, precisely: individually rational choices that add up to an outcome worse for everyone. The payoff conditions, the main types (prisoner's dilemma, stag hunt, chicken), what makes them hard, and how groups solve them."
image: /assets/og-home.png
layout: plain
showToc: false
showEditLink: false
---
<div class="ca">
<div class="ca-hero"><div class="ca-w">
<div class="ca-t">
<h1>Collective action problem: <span class="trap">a definition</span></h1>
<p class="lede">A collective action problem is a situation where each person's best choice, made on its own, leads to an outcome that everyone would rate worse than one they could reach together.</p>
<p class="dp">also called a social dilemma. the free-rider problem and the tragedy of the commons are cases of it.</p>
<a class="btn" href="#definition">The precise version ↓</a>
</div>
<div class="ca-fig"><img src="/assets/arntz/row.svg" alt="Five identical figures standing in a row"></div>
</div></div>
<section id="definition"><div class="ca-w ca-row">
<div class="hd"><div><h2>Definition</h2><p>One line, then plain English, then the precise version.</p></div></div>
<div class="bd">
<p><b>In one line:</b> each of us doing what's best for ourselves leaves all of us worse off.</p>
<p><b>In plain English:</b> we'd all be better off if everyone did their part, but each of us does better by leaving it to the others, or loses by going first.</p>
<p><b>Precisely:</b> a collective action problem is a situation with several decision-makers in which the choices that are individually rational for each (each doing the best they can given what the others do) produce an outcome that is <i>Pareto-inferior</i>: there is another available outcome that leaves at least one of them better off and none worse off (in the classic cases, all of them better off). In game-theory terms, play settles where everyone is worse off than at some other outcome, and nobody can get there by changing their own choice alone. In the prisoner's dilemma that is the only equilibrium. In the stag hunt it is the safe equilibrium. In chicken it is the mixed equilibrium, where both sides sometimes refuse to give way and sometimes crash.</p>
<p>The short form in the social dilemmas literature is that individual rationality leads to collective irrationality (Kollock 1998). The classic statement is Mancur Olson's, from the first pages of <i>The Logic of Collective Action</i>:</p>
<blockquote class="q"><p>unless the number of individuals in a group is quite small, or unless there is coercion or some other special device to make individuals act in their common interest, rational, self-interested individuals will not act to achieve their common or group interests.</p><cite>Mancur Olson, The Logic of Collective Action (1965), p. 2</cite></blockquote>
<p>Two things follow from the definition. Nobody has to be stupid or wicked for it to go wrong: the bad outcome comes from sensible choices. And because the trouble is in the structure, the fix is usually to change the structure (the payoffs, the information, the rules) rather than the people.</p>
</div>
</div></section>
<section id="formal" class="tint"><div class="ca-w ca-row">
<div class="hd"><div><h2>The formal core</h2><p>The cleanest case is the n-person prisoner's dilemma. Two conditions define it.</p></div></div>
<div class="bd">
<p>Each of <i>n</i> players chooses to cooperate (contribute, hold back) or defect. Write <i>C(k)</i> for a cooperator's payoff and <i>D(k)</i> for a defector's payoff when <i>k</i> of the other players cooperate. The game is an n-person prisoner's dilemma when (Dawes 1980, restated with <i>k</i> counting the others):</p>
<ol class="five">
<li><span>Defecting pays more whatever the others do: <i>D(k) &gt; C(k)</i> for every <i>k</i> from 0 to <i>n</i>−1.</span></li>
<li><span>Everyone cooperating beats everyone defecting: <i>C(n−1) &gt; D(0)</i>.</span></li>
</ol>
<p>The first condition makes defection a dominant strategy, so the only equilibrium is that everyone defects. The second says that equilibrium is worse for each player than universal cooperation. Put together, that is the definition above in its sharpest form.</p>
<p>A worked example: the public goods game, a staple of laboratory experiments. Four players each hold one coin. Each can put it in a shared pot or keep it. The pot is doubled and split equally among all four, whoever paid in.</p>
<div class="cmp"><table>
<thead><tr><th>Others who put in</th><th>Your payoff if you keep your coin</th><th class="cw">Your payoff if you put it in</th></tr></thead>
<tbody>
<tr><th>0</th><td data-l="Keep">1</td><td class="cw" data-l="Put in">0.5</td></tr>
<tr><th>1</th><td data-l="Keep">1.5</td><td class="cw" data-l="Put in">1</td></tr>
<tr><th>2</th><td data-l="Keep">2</td><td class="cw" data-l="Put in">1.5</td></tr>
<tr><th>3</th><td data-l="Keep">2.5</td><td class="cw" data-l="Put in">2</td></tr>
</tbody></table></div>
<p>Whatever the others do, keeping your coin pays half a coin more: each coin you put in comes back to you as only half a coin, because the doubled coin is shared four ways. So everyone keeps, and everyone ends with 1. If all four had put in, each would have 2. In general, with a multiplier <i>m</i> and <i>n</i> players, the game is a prisoner's dilemma whenever 1 &lt; <i>m</i> &lt; <i>n</i>: contributing is worth <i>m</i> to the group and only <i>m</i>/<i>n</i> to you.</p>
<p>The two-player prisoner's dilemma is on the <a href="/Prisoner's%20Dilemma">prisoner's dilemma</a> page; the apparatus (strategies, equilibrium, dominance) is in <a href="/Game%20theory%20basics">game theory basics</a>.</p>
</div>
</div></section>
<section id="types"><div class="ca-w ca-row">
<div class="hd"><div><h2>The main types</h2><p>Collective action is not one game. Swap two payoffs in the prisoner's dilemma and you get a different problem, with a different fix.</p></div></div>
<div class="bd">
<p>Michael Taylor warned against equating collective action with the prisoner's dilemma (1987, p. 18), and Ostrom, summarizing Runge and Taylor, notes that some commons are better described as assurance games or chicken (1990, p. 46). With two players, write the payoffs as T (temptation: you defect, they cooperate), R (reward: both cooperate), P (punishment: both defect) and S (sucker: you cooperate, they defect). The order of the four decides the game.</p>
<div class="cmp"><table>
<thead><tr><th>Type</th><th>Payoff order</th><th>Equilibria</th><th>Typical failure</th><th class="cw">Typical fix</th></tr></thead>
<tbody>
<tr><th><a href="/Prisoner's%20Dilemma">Prisoner's dilemma</a><br>(free riding, commons, public goods)</th><td data-l="Order">T &gt; R &gt; P &gt; S</td><td data-l="Equilibria">One: both defect</td><td data-l="Failure">Nobody contributes; the resource is run down</td><td class="cw" data-l="Fix">Change the payoffs (sanctions, rewards) or the horizon (repeated play, monitoring)</td></tr>
<tr><th><a href="/Stag%20hunt">Stag hunt</a><br>(assurance game)</th><td data-l="Order">R &gt; T &gt; P &gt; S</td><td data-l="Equilibria">Two: both cooperate, both defect</td><td data-l="Failure">Everyone plays safe because nobody is sure of the others</td><td class="cw" data-l="Fix">Assurance: guarantees, visible commitments</td></tr>
<tr><th><a href="/Chicken%20(game)">Chicken</a>, and with many players the <a href="/Volunteer's%20dilemma">volunteer's dilemma</a></th><td data-l="Order">T &gt; R &gt; S &gt; P</td><td data-l="Equilibria">Two pure ones, each with one player giving way; a mixed one where both sometimes refuse</td><td data-l="Failure">Waiting, standoffs, the wrong person paying, sometimes nobody acting</td><td class="cw" data-l="Fix">Decide who acts: assign, rotate, take turns</td></tr>
<tr><th><a href="/Coordination%20game">Coordination game</a></th><td data-l="Order">Matching beats mismatching</td><td data-l="Equilibria">Several, one per convention</td><td data-l="Failure">Picking different conventions; getting stuck on a worse one</td><td class="cw" data-l="Fix">A focal point, a standard, a signal</td></tr>
</tbody></table></div>
<p>In the prisoner's dilemma and in chicken, everyone cooperating is not an equilibrium. In the stag hunt it is, and the problem is getting there. In chicken the equilibria have one player giving way, and the fight is over who. Pure coordination is the easy baseline: nobody gains by breaking the match, so it is a problem only of picking one. Definitions differ on where to draw the line. Russell Hardin (1982) treats collective action as an n-person prisoner's dilemma; Taylor counts chicken but leaves out the stag hunt, on the grounds that rational players pick the better equilibrium (1987, pp. 19, 39). This site uses the wider definition and treats the stag hunt and chicken as real, if different, problems of the same family.</p>
<p>The prisoner's dilemma comes in two forms with many players, depending on what cooperating means:</p>
<ul class="five">
<li><span><b>Public goods and free riding:</b> cooperating means contributing (money, work, code) to something everyone can use whether or not they paid. Each is tempted to let others pay. Olson's free-rider problem.</span></li>
<li><span><b>Commons and overuse:</b> cooperating means holding back (from fishing, grazing, emitting) on a resource anyone can draw on. Each is tempted to take more. Garrett Hardin's tragedy of the commons (1968): "Freedom in a commons brings ruin to all."</span></li>
</ul>
<p>More on the map of types: <a href="/Patterns%20of%20collective%20action">patterns of collective action</a>, <a href="/Greed%20and%20fear">greed and fear</a> and <a href="/Taking%20and%20building">taking and building</a>. The same structures go by different names in economics, biology and political science: <a href="/Names%20of%20collective%20action%20problems">names of collective action problems</a>.</p>
</div>
</div></section>
<section id="harder" class="band"><div class="ca-w ca-row">
<div class="hd"><div><h2>What makes one harder</h2><p>The type isn't the whole story. The same game can be easy in a kitchen and hopeless for the climate. Five questions decide it.</p></div></div>
<div class="bd">
<div class="cmp"><table>
<thead><tr><th>Question</th><th>In the literature</th><th>Why it matters</th></tr></thead>
<tbody>
<tr><th>How many players?</th><td data-l="Literature">Group size (Olson 1965)</td><td data-l="Why">Each contribution makes less visible difference, and it gets harder to see and deal with everyone else. In the volunteer's dilemma the chance that nobody acts rises with group size (when each volunteers at random, as in the symmetric equilibrium).</td></tr>
<tr><th>Will they meet again?</th><td data-l="Literature">Repeated games; the folk theorem</td><td data-l="Why">Indefinite repetition makes cooperation one possible equilibrium if players care enough about the future: defect today and you lose tomorrow's cooperation. A known last round undoes it.</td></tr>
<tr><th>Can they see who cheats?</th><td data-l="Literature">Monitoring (Ostrom 1990)</td><td data-l="Why">A rule nobody can check is a rule nobody has to keep. Repetition and sanctions both depend on it.</td></tr>
<tr><th>Can they punish it?</th><td data-l="Literature">Sanctions; selective incentives (Olson 1965)</td><td data-l="Why">A penalty that makes defecting cost more than it gains changes the payoffs, and the game.</td></tr>
<tr><th>Can anyone fix it alone?</th><td data-l="Literature">Privileged group (Olson 1965, pp. 49–50)</td><td data-l="Why">If one player gains enough to provide the good by itself, it gets provided, though the rest ride free.</td></tr>
</tbody></table></div>
<p>The <a href="/#now">home page</a> runs a shared kitchen and the climate through these five. The course chapter on <a href="/course/1-basics">the basics</a> uses them as a diagnostic for any case.</p>
</div>
</div></section>
<section id="solution"><div class="ca-w ca-row">
<div class="hd"><div><h2>Collective action is also the solution</h2><p>The same phrase names both the problem and its solution.</p></div></div>
<div class="bd">
<p>"Collective action" on its own just means people acting together for a shared end: a union striking, a village maintaining an irrigation canal, governments signing a treaty. The collective action <i>problem</i> is why that is hard. Solving it means building something (a rule, an institution, a habit, a technology) that makes acting together the sensible choice for each person.</p>
<p>The standard answers for the commons were private property or control by the state; Hardin's own was "mutual coercion, mutually agreed upon". Elinor Ostrom's <i>Governing the Commons</i> (1990) showed a third. Communities from Swiss alpine villages to Spanish irrigators had run shared resources for centuries with rules they made, monitored and enforced themselves. She drew out the conditions those institutions shared, her design principles; she shared the 2009 Nobel prize in economics (with Oliver Williamson) for the work.</p>
<p>Across the cases the fixes fall into a few families, and each matches a type:</p>
<ul class="five">
<li><span><b>Change the payoffs</b> for a prisoner's dilemma: sanctions, rewards, selective incentives, taxes and subsidies.</span></li>
<li><span><b>Make cheating visible</b>, so repetition and sanctions have something to work on.</span></li>
<li><span><b>Give assurance</b> for a stag hunt: guarantees, deposit insurance, conditional pledges.</span></li>
<li><span><b>Decide who acts</b> for chicken and the volunteer's dilemma: assignment, rotation, lotteries.</span></li>
<li><span><b>Make cooperating cheap</b>: a substitute or technology that turns the right thing into the easy thing.</span></li>
</ul>
<p>Most fixes have a collective action problem of their own: somebody has to pay for the monitoring and do the punishing. That is the <a href="/Second-order%20free-rider%20problem">second-order free-rider problem</a>, and it is why institutions that last tend to make enforcement cheap and local. Escapes that worked, from a village to the planet, are on the <a href="/#escapes">home page</a> and in <a href="/Governing%20the%20commons">governing the commons</a>.</p>
</div>
</div></section>
<section id="sources" class="tint"><div class="ca-w ca-row">
<div class="hd"><div><h2>Sources and further reading</h2><p>Full annotated list in the <a href="/Collective%20action%20bibliography">bibliography</a>.</p></div></div>
<div class="bd">
<ul class="five">
<li><span>Dawes, Robyn M. 1980. "Social Dilemmas." <i>Annual Review of Psychology</i> 31: 169–193. The two conditions for an n-person dilemma.</span></li>
<li><span>Hardin, Garrett. 1968. "The Tragedy of the Commons." <i>Science</i> 162: 1243–1248.</span></li>
<li><span>Hardin, Russell. 1982. <i>Collective Action</i>. Johns Hopkins University Press for Resources for the Future.</span></li>
<li><span>Kollock, Peter. 1998. "Social Dilemmas: The Anatomy of Cooperation." <i>Annual Review of Sociology</i> 24: 183–214.</span></li>
<li><span>Olson, Mancur. 1965. <i>The Logic of Collective Action: Public Goods and the Theory of Groups</i>. Harvard University Press.</span></li>
<li><span>Ostrom, Elinor. 1990. <i>Governing the Commons: The Evolution of Institutions for Collective Action</i>. Cambridge University Press.</span></li>
<li><span>Sandler, Todd. 1992. <i>Collective Action: Theory and Applications</i>. University of Michigan Press.</span></li>
<li><span>Schelling, Thomas C. 1978. <i>Micromotives and Macrobehavior</i>, ch. 7. W. W. Norton. Draws n-person dilemmas as payoff curves against the number who cooperate.</span></li>
<li><span>Taylor, Michael. 1987. <i>The Possibility of Cooperation</i>. Cambridge University Press.</span></li>
<li><span>Wikipedia, <a href="https://en.wikipedia.org/wiki/Collective_action_problem">Collective action problem</a>.</span></li>
</ul>
<p>Want the stories and cases behind all this? The free course, <a href="/course">Intro to Collective Action</a>, starts from <a href="/course/1-basics">the basics</a>.</p>
</div>
</div></section>
<section class="ca-foot"><div class="ca-w ca-row">
<div class="hd"><div><p class="aka">collectiveaction.fyi</p></div></div>
<div class="bd">
<p>Look things up in the wiki: <a href="/Names%20of%20collective%20action%20problems">the many names for the same problem</a> · <a href="/Patterns%20of%20collective%20action">patterns of collective action</a> · <a href="/Cases%20on%20the%20pattern%20map">real cases, sorted by kind of trap</a> · <a href="/wiki">all pages</a></p>
<p>By <a href="https://rufuspollock.com">Rufus Pollock</a> of <a href="https://seedsofrenaissance.org">Seeds of Renaissance Research</a> and <a href="https://lifeitself.org">Life Itself</a>.</p>
</div>
</div></section>
</div>
