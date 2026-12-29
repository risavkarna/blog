---
title: "Intro"
seoTitle: "Intro: Essays for Engineers and Builders"
seoDescription: "A reading path through the essays on risav.dev for engineers and builders, starting from what machines do with the records they receive."
datePublished: 2026-12-13T10:30:19.927Z
cuid: cmxlpd4pw000002n01ravamsp
slug: intro

---

## The behavioural path

This page is a way into the essays on risav.dev for engineers and builders. It starts from what happens to records once they exist: which machine receives them, what it remembers and sends on, and which of those steps can run in any order on any device. Computer scientists call an account of what a program does its behavioural semantics. The companion page, [/welcome](https://risav.dev/welcome), written for social thinkers and philosophers, goes through the same essays from the kinds of records a shared system keeps.

I sort the behavioural side with MAVEN, after its five levels. A model is a box, a Mealy machine whose state is a fold of its own log of signed records. An action is one record arriving at a box. A view is a fold over the log, and the kind of record decides the fold: a sum for tallies, path composition for states and transitions, the latest value for a presence that expires. An effect is an operation together with the equations it obeys, in the sense of algebraic effects, and a model handles the operations it receives. A natural transformation is a map that keeps structure, from one log into another or from one handler into another, while every view stays the same. Each level maps onto a type a program can check, and the laws attached to it can be tested with generated inputs or proved in Lean.

MAVEN pairs with MACER, the meta-schema on /welcome, one level for one level. MACER is an algebra of how records are built and combined, and MAVEN is a coalgebra of how machines unfold over them. Their equations decide where coordination is needed. An operation that commutes with the others and changes nothing when applied twice can run anywhere in any order. An operation whose meaning asks for an absence, such as no second vote or no later version, waits for a seal. That rule is the CALM theorem from distributed systems, stated for effects.

## The path

### Timescapes of CS

The path opens with [/timescapes](https://risav.dev/timescapes), which goes back to a talk I gave OneQuantum Nepal in July 2021 on the grammar of computer science. Turing built his machine in 1936 by analysing what a person who computed for a living does with pencil and paper, and he fixed it by a table of moves over states and symbols. A Mealy machine keeps that table and adds an output to every move, which is the model on this path. The talk then went from Turing's universal machine to sets with operations, monoids and categories, the structures whose equations later decide which effects commute.

### Collaborative Systems in the Age of Codes and Weights

[/socioware](https://risav.dev/socioware) follows meaning as it drifts through codes and model weights, and answers the drift with collaborations that grow only by adding records. Each party writes only to its own log and reads its own olog from it. A collaboration that only adds is monotone, and monotone collaborations can organise themselves across many parties without a conductor in the middle, which is the behaviour every later post on this path relies on.

### The Matrix: Then and Now, and Unified Computations

[/matrix](https://risav.dev/matrix) publishes the research grid I drew with collaborators in August 2014. [/matrix-computation](https://risav.dev/matrix-computation) walks its computation column: boxes, logs and merges that agree in any order. It sets out why one global order is the dearest thing a distributed system can buy, and why a home for every object goes dark when its provider's region does, as several did in 2025 and 2026. Its boxes correspond to MAVEN's models, and the records that reach them to its actions.

### Towards A Compositional Data Architecture

[/databases](https://risav.dev/databases) follows my data work from array tiles in Bremen to category-theoretic databases, and on this path it is the post about views. A query over tuples annotated from a semiring multiplies the annotations in a join and adds them in a sum, so a count or a provenance comes out with every answer. A lens is a view with a rule for writing back through it, and lenses compose with their laws intact. A natural transformation between logs is checked the same way, by the views it keeps.

### Specs as Laws

[/specs-as-laws](https://risav.dev/specs-as-laws) starts from a 2020 behaviour spec in Given, When and Then form and writes out the law under each scenario, with its quantifiers. Given names a log, When an action and Then a view, and the spec says a module does what it states, nothing more and nothing less. The post spends its most care on once and never, the two connectives that speak about time, and it checks every law with a property-based tester written from scratch in TypeScript.

### What We Keep Or Seal and Time III

[What We Keep Or Seal](https://risav.dev/prelude) asks which social facts anyone holding the right records can settle alone, and which need someone with the standing to seal them. On this path those are the effects that ask for an absence. [/time-iii](https://risav.dev/time-iii) takes up the seal and follows time into its quantum crisis, where every equation needs time and none can observe it, so time enters as a parameter read off a clock outside the system. A seal that closes a window depends on such a clock, and on whoever witnessed the reading.

### The Matrix: Eyes, Minds, and Pontyfication

[/matrix-minds](https://risav.dev/matrix-minds) walks the mind column and then puts the three columns together into the platform they add up to.

### The papers

[Collaboration Is Composition: Mealy Machines over Signed Records in Poly and Org](https://doi.org/10.5281/zenodo.24026645) states the model in full. Each party runs a Mealy machine over an append-only log of signed records, and a collaboration wires machines together through mailboxes into a larger machine that can itself be wired into another. Bisimilar machines give bisimilar collaborations, and monotone machines converge under any fair delivery order, with the results checked in Lean 4. [What Absence Costs](https://doi.org/10.5281/zenodo.24978085) works out what the steps that depend on an absence cost, and which seal each one needs. [Beyond the Formal Proofs](https://risav.dev/feedback) answers the feedback both papers received, including the gap between the Lean abstractions and the way the machines behave at run time, with revocation windows, key rotation and retractions that arrive late.

## The other path

The ontology path at [/welcome](https://risav.dev/welcome) goes through the same essays from the records themselves: their domains, their shapes and merge rules, the concepts they belong to and the links between them. Each MAVEN level has its MACER partner there, so the two pages meet at the papers.
