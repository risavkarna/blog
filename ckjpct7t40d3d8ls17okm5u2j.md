---
title: "Time - III"
seoTitle: "Time - III: The Crisis in Infinite Quantum Futures"
seoDescription: "Quantum mechanics has no observable for time, and gravity erases it. Records keep the past, from Heraclitus and the Vedas to logs, cuts & quaternions"
datePublished: 2021-01-09T06:55:19.171Z
cuid: ckjpct7t40d3d8ls17okm5u2j
slug: time-iii
cover: https://cdn.hashnode.com/res/hashnode/image/upload/v1610177131325/l8LBFMTIf.jpeg
ogImage: https://cdn.hashnode.com/res/hashnode/image/upload/v1610174734449/1_dV6GTkR.jpeg
tags: physics, distributed-systems, time, ontology, quaternions, philosophy-of-science, social-ontology

---

# The Crisis in Infinite Quantum Futures

Time is also in a quantum crisis. Quantum mechanics, the most precisely tested theory in physics, needs time in every equation and has no observable for it: time enters as a parameter read off a clock outside the system. General relativity makes every clock part of a spacetime geometry that bends and evolves, and when the two theories are joined, the equation for the whole universe has no time in it at all. Astrophysics adds an expanding universe with no single time against which its energy could be conserved.

The crisis continues the earlier ones. In [the first part](https://risav.dev/time-i) of this series, physics and metaphysics turned out to share no rigorous definition of time, a century after Einstein took the absolute timeline apart. [The second part](https://risav.dev/time-ii) followed McTaggart's A, B and C series to the possibility that time is less a feature of the symbolic and syntactic universe than a feature of our ways of understanding it. Ontology and social ontology share the gap: both can say how events and records are ordered, and neither has an agreed account of what makes a moment now. Mathematics and physics measure time, calculate with it and represent it, and none of their formalisms claims to define it.

Those formalisms are made of shared symbols and rules, which places them in what Lacan called the Symbolic order. In the Lacanian terms the first part promised, the open question is whether time exists in the Imaginary order, as the present we feel moving, in the Symbolic, as the clocks, calendars and equations we share, or in the Real, as whatever keeps resisting all of them. Lacan's Imaginary, capitalized here, is the order of images and identifications. The imaginary numbers later in this post share the word with it: Descartes called square roots of negative numbers imaginary in 1637, and the name stayed.

Most of the measuring of time happens inside the classical and quantum pictures of the universe. In the classical picture, the present follows from the past by fixed laws, and a mind large enough could read the future off the present as easily as the past. In the quantum picture, a wave function evolves just as deterministically between measurements, and chance enters only when something is measured and a single result is recorded. The pictures disagree most sharply about time itself, and together they carry ugly mutual contradictions, transfinite regressions and some outdated metaphysical arguments.

Both pictures keep the record. A line written in a ledger stays where it was written. Its distance from the newest line grows every day, and its place among the other lines never changes. McTaggart noticed the same thing about events in 1908, and quantum physicists keep arriving at it from the other side whenever they ask what it means for a past to exist at all. The thread starts with Greek fragments and Vedic hymns that already gave time a body: an ever-living fire for Heraclitus, a horse carrying all beings for the Atharvaveda. From there it runs through classical and quantum physics, where the past survives as what has been recorded, and through the ordering of events in distributed systems, where a log gets its arrow of time. Its last stop is the number systems in which time becomes imaginary, shrinks to a single point for light, or sits at the center of a quaternion.

## The Being and The Becoming

Aristotle tells of Cratylus, a follower of Heraclitus who outdid his teacher. Heraclitus had said that you cannot step into the same river twice. Cratylus said you cannot step into it even once, and in the end he would not speak at all and only moved his finger (*Metaphysics* Γ.5, 1010a).

The doctrine attached to Heraclitus ever since, *panta rhei*, "everything flows", appears in none of his surviving fragments. Plato reports him as saying that "all things give way and nothing stays" (*Cratylus* 402a), with the verb *chōrei*, and the two-word form turns up some nine centuries later in Simplicius's commentary on Aristotle's *Physics*. The river fragment that does survive says something gentler: "on those who step into the same rivers, other and other waters flow" (DK 22B12). The rivers stay the same rivers, and what passes through them is new water.

A bank passbook keeps its identity the way the fragment's rivers do. It stays the same passbook for decades, and each visit to the counter adds a line that was never there before. Nothing in it flows backward and nothing is washed out. A mistake is fixed by a new line that reverses it.

Heraclitus also left a sentence about fire, preserved by Clement of Alexandria:

> This world, which is the same for all, no one of gods or men has made; but it was ever, is now, and ever shall be an ever-living Fire, with measures of it kindling, and measures going out. (DK 22B30, trans. Burnet)

"Was ever, is now, and ever shall be" gives one thing a past, a present and a future in a single clause, the three positions that McTaggart's A series assigns to every event. The fire itself never runs out, and it is only ever met in measures. Aristotle gave this kind of infinity its name. In the *Physics* he allows the infinite only a potential existence, in which "one thing is always being taken after another, and each thing that is taken is always finite, but always different" (III.6, 206a27-29).

Programmers build on that potential infinity every day. A stream of events, a feed or a log has no last element, and a program that reads it takes one finite measure at a time. Type theory sets data, which is finite by construction like a list that has to end, apart from codata, which may go on forever as long as each next measure can be produced, like a stream. The models I use for parties that keep their own records, in [Collaboration Is Composition](https://zenodo.org/records/24026645), are Mealy machines, and each state of a Mealy machine defines a causal stream function: its output up to any step depends only on its input up to that step. That behaviour has the fire's properties: it is unbounded as a whole and produced one finite record at a time. Infinite streams and the types of infinity get a slower treatment in the [Mathematics' (An)architecture series](https://risav.dev/mathematics-anarchitecture-and-processes).

Parmenides, a younger contemporary of Heraclitus, refused becoming altogether. What is, he argued in verse, cannot have come from what is not, since what is not can be neither said nor thought:

> Nor was it ever, nor will it be; for now it is, all at once, a continuous one. (DK 28B8.5, trans. Burnet)

That line has a *now* in it and no past or future to measure the now against. A few lines later Parmenides asks what need could have stirred being to grow "later or sooner", B-series relations put to work showing that neither applies. The Latin tag I hung on Parmenides in the last part, *ex nihilo nihil fit*, is younger than all of this. His follower Melissus argued that nothing could come to be out of nothing. Lucretius wrote "nil posse creari / de nilo" (*De rerum natura* I.155-156), Persius wrote "de nihilo nihilum", and the four words of the familiar tag appear only in later Latin, with no author anyone can name.

I argued in Time II that Heraclitus and Parmenides speak to two different but linked contexts, becoming and being, so their claims need not collide. McTaggart found both contexts inside every event. His example was the death of Queen Anne:

> That it is a death, that it is the death of Anne Stuart, that it has such causes, that it has such effects—every characteristic of this sort never changes. [...] But in one respect it does change. It began by being a future event. It became every moment an event in the nearer future. At last it was present. Then it became past, and will always remain past, though every moment it becomes further and further past. ("The Unreality of Time", *Mind* 17, 1908, p. 460)

The characteristic that changes is the event's place in the A series, its being future, present or past. Everything else about it stays fixed, in the way Parmenides required of being. McTaggart put the rule plainly two pages earlier: "If M is ever earlier than N, it is always earlier" (p. 458). And on the next page: "An event can never cease to be an event. It can never get out of any time series in which it once is" (p. 459).

An append-only log and the passbook are defined by the same properties: an entry, once in, never leaves, and its order among the other entries never changes. The only thing about an entry that changes is its A-character, the latest line today and an older line tomorrow. Facts that rest only on what the log contains share the property McTaggart gave B-series relations: once they hold, they always hold. "The clinic signed this reading" was true the moment the signed record arrived, and it stays true however many records arrive after it. Computer scientists call such facts monotone. The matrix I drew in 2014 had a cell for this, *Time vs Space*, whose note described sinks that move chaotically with respect to time and deterministically with respect to a time-invariant space. Twelve years on, the cell's note [fits a log](https://risav.dev/matrix-computation) that spends space keeping every entry so that the order of arrival stops mattering.

Facts that rest on what the log does not yet contain are tensed. "No one has objected", "this is the newest version" and "the slot is still free" are true now and may be false tomorrow, the way "Queen Anne's death is in the future" stopped being true in 1714. Social ontology is full of facts like these. A result is final, a licence valid and a marriage in force only as long as no appeal, revocation or annulment has arrived.

A tensed fact needs a now to be judged against, and a log has no now of its own. Someone has to declare one: a clerk who closes the books at the end of the day, a chair who asks for objections and then brings down the gavel, a group of parties who sign together that a set of records is complete. I call that declaration a seal, and the [prelude](https://risav.dev/prelude) to the paper I am writing on it, *What Absence Costs*, tells the longer story.

## Vedic Hymns of Time and Fullness

McTaggart opened his paper by observing that in "the philosophy and religion of the East" the unreality of time is a doctrine "of cardinal importance" (p. 457). Some of the oldest texts in that tradition are older than Heraclitus by many centuries. The tenth book of the Rigveda, its latest layer, is usually dated to around 1200 to 1000 BCE. Its creation hymn, the Nāsadīya (10.129), begins:

> Then was not non-existent nor existent: there was no realm of air, no sky beyond it. (trans. Griffith, 1896)

The hymn denies what Parmenides would deny and also what he would assert. Neither being nor non-being was there. To say so, it needs the word *tadānīm*, "then", "at that time", a time word for a state before any time was measured. The second verse takes the measure away: "Death was not then, nor was there aught immortal: no sign was there, the day's and night's divider." Without day and night there is nothing to count, and in Aristotle's later definition time is what is counted in change, "number of motion in respect of 'before' and 'after'" (*Physics* IV.11, 219b1-2).

The hymn ends with a witness who may have no record:

> Whose eye controls this world in highest heaven, he verily knows it, or perhaps he knows not. (10.129.7, trans. Griffith)

The first moment left no trace anyone can point to, and the hymn declines to invent one.

The core of the Atharvaveda is dated to around 1200 to 1000 BCE, and its nineteenth book is a later supplement. That book holds the hymns to Kāla, time (19.53-54), which give time a body:

> Time drives [as] a horse with seven reins, thousand-eyed, unaging, possessing much seed; him the inspired poets mount; his wheels are all beings. (19.53.1, trans. Whitney, 1905)

The hymns make time the first cause, the power that "begot yonder heaven", and everything else rides on it. Bloomfield's translation of the fifth verse uses the A series' past and future again: "That which was, and that which shall be, urged forth by Time, spreads out." The third verse sets a vessel on the horse: "A full vessel is set upon time."

The fullness returns in a verse that opens the fifth chapter of the Bṛhadāraṇyaka Upaniṣad (5.1.1), probably composed in the seventh or sixth century BCE and recited in later tradition as the invocation of the Īśā Upaniṣad:

> pūrṇam adaḥ pūrṇam idaṃ pūrṇāt pūrṇam udacyate
>
> pūrṇasya pūrṇam ādāya pūrṇam evāvaśiṣyate

That is full, this is full. From the full the full is drawn. Take the full from the full, and the full remains.

The verse goes on to say that brahman is space, *khaṃ brahma*, and its traditional readings concern brahman and the world, with no numbers in view. Heard today, it rhymes with the arithmetic Georg Cantor worked out in the 1870s. Take the even numbers away from the counting numbers and the odd numbers remain, exactly as many as there were counting numbers to begin with. Take the counting numbers away from themselves and nothing remains. Take every number above ten and ten remain. Subtracting one infinity from another has no single answer, and the verse names the case where fullness survives the taking. A log that never ends matches the verse in one exact respect: a reader who copies every entry leaves the log as full as it was. Its infinity is potential in Aristotle's sense, since every entry sits at a finite position and there are as many entries as counting numbers.

## Quantum Physics and Quantum Field Theories

The overseer at the end of the Nāsadīya may not know how the world began. In 1814 Pierre-Simon Laplace imagined a witness without that doubt: an intelligence that knew every force in nature and the position of every particle at one instant. For it, he wrote, "nothing would be uncertain and the future, as the past, would be present to its eyes" (*Essai philosophique sur les probabilités*, trans. Truscott and Emory). That intelligence would hold every event in its order of earlier and later, with no moment marked as now, so in McTaggart's terms it would have the B series and no A series. Laplace never called it a demon; the name came later. He added straight away that the human mind is only a feeble sketch of such an intelligence, which is why the passage opens a book on probability.

Quantum mechanics kept more of Laplace than its reputation suggests. Between measurements, a quantum state evolves by the Schrödinger equation, and the evolution is deterministic and reversible. Given the state now, the state at every earlier and later time follows.

$$
i\hbar \frac{\partial \psi}{\partial t} = H \psi
$$

Chance enters at measurement. Max Born's 1926 paper on collisions first said that the wave function gives a probability, and the correction that made the probability the *square* of the amplitude was added as a footnote in proof. Born received the Nobel Prize for that statistical interpretation in 1954.

Time itself sits awkwardly in the theory. Wolfgang Pauli showed in 1933 that there can be no self-adjoint time operator conjugate to energy, because the energy of a physical system is bounded below and such an operator would shift it without limit. Position is an observable, and time stays a parameter, read off a classical clock that sits outside the system being described. The familiar energy-time uncertainty relation has to be read accordingly. In Mandelstam and Tamm's version from 1945, the Δt in ΔE·Δt ≥ ħ/2 is how long it takes some observable to change by about one standard deviation.

Energy and time are tied in another way. Heraclitus had already written an exchange rate into his fire: "All things are an exchange for Fire, and Fire for all things, even as wares for gold and gold for wares" (DK 22B90, trans. Burnet). The exchange assumes that something is conserved, and in 1918 Emmy Noether proved what conservation depends on. Every continuous symmetry of a physical law comes with a conserved quantity, and the symmetry behind the conservation of energy is invariance under translation in time: the law works the same today as tomorrow. The matrix's row 8 named this kind of law *ST Invariance*, the invariance of space and time, and its next row asked for computations with the same property, which give the same result wherever and whenever they run.

Where that symmetry fails, the conservation fails with it, and astrophysics meets the failure at the largest scale. An expanding universe has no global time translation, and as Sean Carroll has put it, energy is not conserved there. Light from distant galaxies loses energy as it stretches, and the energy of empty space grows with its volume. In any small region, energy is still conserved.

Quantum field theory keeps time as a background parameter of Minkowski spacetime, and the trouble sharpens when gravity joins. Bryce DeWitt's canonical quantization of gravity in 1967 produced an equation for the wave function of the whole universe in which time does not appear:

$$
\hat{H} \Psi = 0
$$

Described from outside, the universe does not change. Physicists call this the problem of time, and it gives the quantum crisis its sharpest form: quantum mechanics needs a clock outside the system, general relativity puts every clock inside the geometry it describes, and the equation that joins them leaves no time to tick. Don Page and William Wootters showed in 1983 how evolution could still appear from inside. If the universe is in an entangled stationary state, and one part of it serves as a clock, the rest evolves relative to the readings of that clock. They called the paper "Evolution without evolution". In 2014 a group in Turin staged the idea with two entangled photons. An observer who used one photon's polarization as a clock saw the other photon's polarization evolve, and a "super-observer" who looked at both saw a state that did not change at all. The super-observer's account matches Parmenides, a whole that does not change; the inside observer's matches Heraclitus, a world in change; and both accounts hold for the same pair of photons.

Julian Barbour took the static picture further in *The End of Time* (1999). In his account the universe is a timeless collection of configurations, and our sense of history comes from what he calls time capsules, configurations that contain records consistent with one another. Alain Connes and Carlo Rovelli proposed in 1994 that the flow of time itself is set by a system's statistical state.

The infinite quantum futures of this post's title come from Hugh Everett. In 1957 he proposed that the universal wave function never collapses. When an observer measures a system, the observer's records become correlated with each possible result, and each correlated pair is a relative state. The name "many worlds" came later, from DeWitt in 1970, by which time Everett had left physics for defence analysis. Every measurement branches the future, and the branches multiply without end.

Aristotle had asked whether tomorrow's sea battle is already settled (*De Interpretatione* 9). It is necessary, he argued, that there will be a sea battle tomorrow or there will not, and neither one is necessary by itself. Arthur Prior built logics of branching time in *Past, Present and Future* (1967) partly to formalize that chapter. In one of them, "it will be that p" holds only if p comes true on every branch. In another, it is judged against one course of history among the many. Borges had already imagined that branching in fiction. In "The Garden of Forking Paths" (1941), the novelist Ts'ui Pên believes in an infinite, growing network of times that diverge, converge and run parallel.

The past, in all of these, looks like a single trunk, and John Archibald Wheeler asked how firmly it is fixed. In his delayed-choice thought experiment from 1978, a photon passes a beam splitter, and only afterwards does the experimenter decide whether to measure which path it took or to let the two paths interfere. In 2007 a group around Alain Aspect and Philippe Grangier ran it with single photons from a defect in diamond, a 48-metre interferometer and a second beam splitter switched by a quantum random number generator after the photon had entered. The results matched ordinary quantum mechanics. Wheeler had anticipated the question they invite, whether a present choice reaches back and changes past dynamics, and he answered that it does neither. His lesson was about records:

> The past has no existence except as it is recorded in the present.

In "Law without Law" (1983) he added that our choice of what to measure now decides what we have the right to say about the past. Wojciech Zurek built a theory of objectivity on records of that kind. Quantum Darwinism, in Zurek's 2009 paper, describes the spread of "multiple records" of a system's states through its environment. A state becomes objective when many observers can read it independently from separate fragments of the environment, the way many people learn the time from different photons bouncing off the same clock tower. With Jess Riedel and Michael Zwolak he extended the argument in 2016 to the objective past of a quantum universe, made of redundant records of consistent histories.

On a far smaller scale, a signed record held in many parties' own copies is objective in Zurek's sense of redundancy: many parties can confirm it independently, each from its own copy. Nobody has to trust one archive, and the fact is as public as the number of independent copies makes it.

## Categorical Dual Theories of Time

Leslie Lamport wrote "Time, Clocks, and the Ordering of Events in a Distributed System" in 1978 after reading a note on keeping duplicate databases in step. He has said that he happened to have a visceral understanding of special relativity, and the paper starts where relativity does. Observers can disagree about which of two distant events came first, so there is no single order of events that everyone must accept. What survives is a partial order he called *happened before*. One event happened before another if they occurred in that order in the same process, or if the first sent a message that the second received, or through a chain of such links. Jim Gray once told Lamport that he had heard two opinions of the paper: that it was trivial and that it was brilliant.

I wrote in the second part that saying time flows is just as ridiculous as saying space flows, and that our existence marches across time. Lamport's order agrees: it is made of events and the arrows between them, and nothing in it flows.

Category theory has a name for a collection of things with arrows between them, when arrows compose and every thing has an identity arrow: a category. A partial order is the simplest kind, with at most one arrow from any thing to another. McTaggart's C series meets that definition, since it has members and an ordering among them and nothing more. He described it as a series of "the permanent relations to one another of those realities which in time are events", and said it "is not temporal, for it involves no change, but only an order" (pp. 461-462). The C series, he went on, determines the order without determining the direction, and "the A series, together with the C series, is sufficient to give us time" (p. 463).

Every category C has an opposite, Cᵒᵖ, with the same things and every arrow reversed. An order without a direction is one for which C and Cᵒᵖ are equally good descriptions, like beads on a string with neither end marked as the beginning. Choosing a direction turns the C series into a B series, earlier and later. Choosing a now as well turns it into an A series, and category theory supplies the past and the future of that now ready-made. The slice category over an event x, written C/x, collects everything with an arrow into x, which is its past. The coslice x/C collects everything with an arrow out of x, which is its future. Reversing every arrow turns the slice into the coslice, so on an order of events, reversing time and passing to the opposite category do the same thing: past and future swap and nothing else changes.

```
C series    a - b - c - d          an order, no direction
B series    a → b → c → d          earlier and later
A series    a → b → (c) → d        earlier, later and a now at c

            past of c   = C/c
            future of c = c/C
```

Physics mostly respects that duality. The laws of motion, classical and quantum, run equally well backward, and quantum theory implements time reversal with an operator that Eugene Wigner described in 1932. Bob Coecke and his collaborators build quantum processes in categories with a dagger, an operation that reverses every process, and Coecke and Raymond Lal described causal structure itself in categorical terms in 2013.

An append-only log breaks the duality. Arrows can be added only at the newest end, and nothing can be written into the past. A log that never ends has the order of the counting numbers, with a first entry and no last one, and reversing its arrows gives an order with a last entry and no first, so the category it builds is not equivalent to its opposite. A finite stretch of the log, read alone, could be reversed without loss; its direction comes from the rule that appends at one end. That rule gives the log a direction that the log itself fixes, which is all an arrow of time amounts to for a log. The passbook has the same one.

Distributed systems have their own version of the now. In 1985 K. Mani Chandy and Lamport showed how to take a consistent snapshot of a system whose processes never stop: a cut through all of their histories that is closed under happened-before, so that every message received before the cut was also sent before it. A consistent cut does in a distributed system what a hypersurface of simultaneity does in relativity: it divides every event into before and after without contradicting the causal order, and many different cuts do so equally well, none of them privileged. In these terms, a seal is a cut that the parties sign. Monotone facts never need one, because every fair order of delivery reaches the same result. The CALM theorem says so for distributed programs in general, and *Collaboration Is Composition* proves it for parties that keep their own logs. Tensed facts, the ones that rest on something not having arrived yet, need a cut, and someone accountable has to sign it.

## Time on 1, 2, 3, or More Planes

The second part put time on axes, as a line, a circle and one coordinate among four, and used Minkowski's imaginary time to make the geometry of spacetime look Euclidean. That trick lives in the complex numbers, and the split-complex and dual numbers give a single time and a single space other planes to share.

The complex numbers have a unit i with i² = −1. Multiplying by cos θ + i sin θ rotates the plane through the angle θ and keeps x² + y² the same.

$$
i^2 = -1, \qquad e^{i\theta} = \cos\theta + i \sin\theta
$$

The split-complex numbers have a unit j with j² = +1. Multiplying by cosh φ + j sinh φ is a hyperbolic rotation, and it keeps t² − x² the same instead. In units where c = 1, that multiplication is exactly a Lorentz boost, with φ as the rapidity, which adds up over successive boosts the way velocities never quite do.

$$
j^2 = +1, \qquad e^{j\varphi} = \cosh\varphi + j \sinh\varphi
$$

The dual numbers have a unit ε with ε² = 0. Multiplying t + εx by 1 + εv gives t + ε(x + vt), which is a Galilean boost: every clock agrees, and a moving observer's positions shift by v times t.

$$
\varepsilon^2 = 0, \qquad (1 + \varepsilon v)(t + \varepsilon x) = t + \varepsilon (x + v t)
$$

Isaak Yaglom wrote a whole book on the dual plane, *A Simple Non-Euclidean Geometry and Its Physical Basis* (1979), because the geometry of Galilean relativity is non-Euclidean too, in the most degenerate way. In the dual plane the length of t + εx is t, whatever x is. Time is one line shared by everyone, and distances in space are measured only between simultaneous events. Newton's absolute time and Laplace's intelligence both assume this plane's geometry.

The split-complex plane has lines that the complex and dual planes lack. The numbers 1 + j and 1 − j multiply to 1 − j², which is zero, so the plane has zero divisors, and they lie on the lines t = x and t = −x, the paths of light. Along those lines the proper time, the time a clock carried along the path would show, is zero:

$$
d\tau^2 = dt^2 - \frac{dx^2}{c^2} = 0
$$

A photon that crosses the visible universe does so in no time of its own: every event on its path has the same proper time. So in the dual plane every observer measures time along the same line, in the complex plane time enters as an imaginary coordinate, and along the null lines of the split-complex plane proper time does not advance at all. Geometers call the complex, split-complex and dual planes the elliptic, hyperbolic and parabolic cases of the Cayley-Klein geometries.

Time II also left imaginary time open to the charge of being only an abstraction. Imaginary here means the i of the complex numbers, and whatever its name suggests, Lacan's terms would place imaginary time with the other formalisms, in the Symbolic order. Gian-Carlo Wick's rotation of 1954 replaces t by −iτ, and under it the quantum evolution turns into the Boltzmann factor of statistical mechanics:

$$
e^{-iHt/\hbar} \to e^{-H\tau/\hbar} = e^{-\beta H} \quad \text{when} \quad \tau = \hbar \beta, \quad \beta = \frac{1}{k_{B} T}
$$

For a system in thermal equilibrium at temperature T, correlations in imaginary time repeat with period ħβ, as if imaginary time were a circle of that circumference. In 1977 Gary Gibbons and Stephen Hawking used this to compute the temperature of a black hole. The Euclidean form of the Schwarzschild solution is smooth only if its imaginary time has one particular period, and that period gives the Hawking temperature:

$$
T_{H} = \frac{\hbar c^{3}}{8 \pi G M k_{B}}
$$

An abstraction that hands back a temperature has a fair claim to physical meaning. The circle from the second part's polar coordinates returns here with a measurable property: its circumference in imaginary time fixes a temperature.

## The Higher Dimensions of Time and The n-Onions

On 16 October 1843, William Rowan Hamilton was walking with his wife along the Royal Canal in Dublin, on his way to a meeting of the Royal Irish Academy, when the rule for multiplying in four dimensions came to him. Twenty-two years later he wrote to his son that he could not "resist the impulse—unphilosophical as it may have been—to cut with a knife on a stone of Brougham Bridge, as we passed it, the fundamental formula" (in Graves, *Life of Sir William Rowan Hamilton*, vol. 2):

$$
i^2 = j^2 = k^2 = ijk = -1
$$

The carving is long gone. A plaque has marked the spot since 1958, and every 16 October mathematicians walk from Dunsink Observatory to the bridge.

Hamilton had time in mind from the start. In the 1830s he described algebra itself as "the science of pure time". A quaternion has a scalar part beside three vector parts, and he read them accordingly: "Time is said to have only one dimension, and space to have three dimensions", and the quaternion "partakes of both these elements; in technical language it may be said to be 'time plus space', or 'space plus time'." He put it in verse as well: "And how the One of Time, of Space the Three, / Might in the Chain of Symbols girdled be."

Time II ended by asking whether quaternionic or octonionic time means anything. The numbers themselves come in layers. Doubling the real numbers gives the complex numbers, and doubling again gives Hamilton's quaternions, then the octonions, which John Graves found two months after the walk and Arthur Cayley published in 1845, then the sedenions. The doubling, known as the Cayley-Dickson construction, goes on forever, and each layer costs a property. The complex numbers can no longer be put in order, the quaternions no longer commute, the octonions are no longer associative, and the sedenions have zero divisors, so division fails. Adolf Hurwitz proved in 1898 that the layers with a well-behaved norm and division stop at dimension eight. I think of the tower as the n-onions. Each algebra contains the one before it as a subalgebra, and the innermost layer is always the real line, which Hamilton took as his one dimension of time.

The physics of more than one time dimension is less forgiving than the algebra. Jon Dorling argued in 1970 that a second time dimension would make particles that are stable for us unstable. Max Tegmark showed in 1997 that with more than one time dimension the equations of physics become ultrahyperbolic: the present no longer determines the future, and no observer could predict anything. Itzhak Bars has spent decades on a two-time physics in four space and two time dimensions, with extra gauge symmetries that remove the ghosts and the causality problems and leave our ordinary one-time world as a shadow of a larger one. So far, extra time dimensions appear in consistent mathematics, and in physics only through their projections onto our one time.

Time can also close on itself without gaining dimensions. In 1949, for Einstein's seventieth birthday, Kurt Gödel published a solution of Einstein's equations describing a rotating universe in which a traveller can return to their own past along a closed timelike curve. Einstein told Oskar Morgenstern that by then his own work no longer meant much, and that he came to the Institute mainly for the privilege of walking home with Gödel. Decades later David Deutsch showed how quantum mechanics could stay consistent around such a loop, and Scott Aaronson and John Watrous showed that a computer with one at its disposal could solve exactly the problems that polynomial space solves. The matrix had a cell for that too, *C&C, CTC of CS*, computability and complexity seen as the [closed timelike curves of computer science](https://risav.dev/matrix-minds), where a loop in time gives a computer the power of polynomial space.

Half a century before Princeton, Einstein had walked home in Bern with his friend Michele Besso. Besso died on 15 March 1955. Six days later Einstein wrote to the family that Besso had departed this strange world a little ahead of him, that this meant nothing, and that for believing physicists like the two of them the distinction between past, present and future has "die Bedeutung einer, wenn auch hartnäckigen, Illusion", the significance of an illusion, albeit a stubborn one. Einstein died a month later, on 18 April. The family kept the letter, and in 1972 Pierre Speziali published it with the rest of the two friends' correspondence. The walks in Bern are past by any measure physics can offer, and they exist now as they are recorded in letters like this one.

Across this series, time keeps the same thin definition in every field that uses it. Ontology, from Parmenides to McTaggart, can state which relations among events are permanent and has no agreed account of what makes a moment now. Social ontology inherits the gap wherever a status rests on nothing having arrived yet, so the now has to be declared and signed. Quantum mechanics keeps time as a parameter read off an outside clock and loses it altogether when gravity joins, and astrophysics finds no global time against which to conserve energy. What each field keeps intact is the record: McTaggart's permanent order of earlier and later, Zurek's redundant copies in the environment, and the signed entries a log never gives up.

---

*As in the first two parts, corrections are welcome. I am not shy about invoking [Cunningham's law](https://meta.wikimedia.org/wiki/Cunningham%27s_Law) to this end.*

## Sources

**Greek, Latin and McTaggart**

- Aristotle, *Physics* III.6 and IV.11; *Metaphysics* Γ.5; *De Interpretatione* 9. Trans. R. P. Hardie and R. K. Gaye (Oxford, 1930), in J. Barnes (ed.), *The Complete Works of Aristotle* (Princeton, 1984).
- John Burnet, *Early Greek Philosophy*, 3rd ed. (London, 1920), for Heraclitus DK 22B30 and B90 and Parmenides DK 28B8.
- Heraclitus DK 22B12; Plato, *Cratylus* 402a; Simplicius, *In Aristotelis Physica* 1313.11.
- Lucretius, *De rerum natura* I.150-156; Persius, *Satires* 3.83-84.
- J. M. E. McTaggart, "The Unreality of Time", *Mind* 17 (1908), pp. 457-474.

**Vedic**

- *The Hymns of the Rigveda*, trans. Ralph T. H. Griffith (1896), 10.129.
- *Atharva-Veda Saṃhitā*, trans. W. D. Whitney, rev. C. R. Lanman, Harvard Oriental Series 7-8 (1905), [19.53](https://en.wikisource.org/wiki/Atharva-Veda_Samhita/Book_XIX/Hymn_53); *Hymns of the Atharva-Veda*, trans. Maurice Bloomfield, Sacred Books of the East 42 (1897).
- Bṛhadāraṇyaka Upaniṣad 5.1.1; Patrick Olivelle, *The Early Upaniṣads* (Oxford, 1998), for dating.

**Physics**

- Pierre-Simon Laplace, *Essai philosophique sur les probabilités* (1814), trans. F. W. Truscott and F. L. Emory (1902).
- Max Born, "Zur Quantenmechanik der Stoßvorgänge", *Zeitschrift für Physik* 37 (1926), 863.
- Wolfgang Pauli, "Die allgemeinen Prinzipien der Wellenmechanik", *Handbuch der Physik* 24/1 (1933).
- L. Mandelstam and I. Tamm, "The uncertainty relation between energy and time in non-relativistic quantum mechanics", *Journal of Physics USSR* 9 (1945), 249.
- Emmy Noether, "Invariante Variationsprobleme", *Nachrichten der Gesellschaft der Wissenschaften zu Göttingen* (1918), 235-257.
- Sean Carroll, "Energy Is Not Conserved", *Preposterous Universe* (2010).
- Bryce S. DeWitt, "Quantum Theory of Gravity. I. The Canonical Theory", *Physical Review* 160 (1967), 1113.
- Don N. Page and William K. Wootters, "Evolution without evolution: Dynamics described by stationary observables", *Physical Review D* 27 (1983), 2885.
- E. Moreva et al., "Time from quantum entanglement: an experimental illustration", *Physical Review A* 89 (2014), 052122.
- Julian Barbour, *The End of Time* (1999).
- A. Connes and C. Rovelli, "Von Neumann algebra automorphisms and time-thermodynamics relation in generally covariant quantum theories", *Classical and Quantum Gravity* 11 (1994), 2899.
- Hugh Everett III, "'Relative State' Formulation of Quantum Mechanics", *Reviews of Modern Physics* 29 (1957), 454.
- A. N. Prior, *Past, Present and Future* (Oxford, 1967).
- Jorge Luis Borges, "El jardín de senderos que se bifurcan" (1941).
- J. A. Wheeler, "The 'Past' and the 'Delayed-Choice' Double-Slit Experiment", in A. R. Marlow (ed.), *Mathematical Foundations of Quantum Theory* (1978), 9-48; "Law without Law", in J. A. Wheeler and W. H. Zurek (eds.), *Quantum Theory and Measurement* (1983).
- V. Jacques et al., "Experimental realization of Wheeler's delayed-choice gedanken experiment", *Science* 315 (2007), 966.
- W. H. Zurek, "Quantum Darwinism", *Nature Physics* 5 (2009), 181, [arXiv:0903.5082](https://arxiv.org/abs/0903.5082).
- C. J. Riedel, W. H. Zurek and M. Zwolak, "The objective past of a quantum universe: Redundant records of consistent histories", *Physical Review A* 93 (2016), 032126, [arXiv:1312.0331](https://arxiv.org/abs/1312.0331).
- G. C. Wick, "Properties of Bethe-Salpeter wave functions", *Physical Review* 96 (1954), 1124.
- G. W. Gibbons and S. W. Hawking, "Action integrals and partition functions in quantum gravity", *Physical Review D* 15 (1977), 2752.
- J. Dorling, "The dimensionality of time", *American Journal of Physics* 38 (1970), 539.
- Max Tegmark, "On the dimensionality of spacetime", *Classical and Quantum Gravity* 14 (1997), L69.
- I. Bars, "Two-time physics", *Physical Review D* 58 (1998), 066004.
- Kurt Gödel, "An Example of a New Type of Cosmological Solutions of Einstein's Field Equations of Gravitation", *Reviews of Modern Physics* 21 (1949), 447.
- David Deutsch, "Quantum mechanics near closed timelike lines", *Physical Review D* 44 (1991), 3197.
- Scott Aaronson and John Watrous, "Closed timelike curves make quantum and classical computing equivalent", *Proceedings of the Royal Society A* 465 (2009), 631.
- *Albert Einstein, Michele Besso: Correspondance 1903-1955*, ed. Pierre Speziali (Paris, 1972).

**Order, categories and numbers**

- Leslie Lamport, "Time, Clocks, and the Ordering of Events in a Distributed System", *Communications of the ACM* 21(7) (1978), 558-565, and his notes on it in [My Writings](https://lamport.azurewebsites.net/pubs/pubs.html).
- K. M. Chandy and L. Lamport, "Distributed Snapshots: Determining Global States of Distributed Systems", *ACM Transactions on Computer Systems* 3(1) (1985), 63-75.
- J. M. Hellerstein and P. Alvaro, "Keeping CALM: When Distributed Consistency Is Easy", *Communications of the ACM* 63(9) (2020), [arXiv:1901.01930](https://arxiv.org/abs/1901.01930).
- B. Coecke and R. Lal, "Causal categories: relativistically interacting processes", *Foundations of Physics* 43 (2013), 458-501; B. Coecke and A. Kissinger, *Picturing Quantum Processes* (Cambridge, 2017).
- Saunders Mac Lane, *Categories for the Working Mathematician*, 2nd ed. (1998).
- I. M. Yaglom, *A Simple Non-Euclidean Geometry and Its Physical Basis* (Springer, 1979).
- R. P. Graves, *Life of Sir William Rowan Hamilton*, 3 vols. (Dublin, 1882-1889).
- A. Hurwitz, "Über die Composition der quadratischen Formen von beliebig vielen Variablen", *Nachrichten der Gesellschaft der Wissenschaften zu Göttingen* (1898), 309-316.
- John C. Baez, "The Octonions", *Bulletin of the American Mathematical Society* 39 (2002), 145-205.
- Risav Karna, [Collaboration Is Composition](https://zenodo.org/records/24026645) (2026).
