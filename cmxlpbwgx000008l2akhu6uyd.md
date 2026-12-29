---
title: "Welcome"
seoTitle: "Welcome: Essays for Social Thinkers and Philosophers"
seoDescription: "A reading path through the essays on risav.dev for social thinkers and philosophers, starting from the records that a shared system keeps."
datePublished: 2026-12-13T10:29:22.562Z
cuid: cmxlpbwgx000008l2akhu6uyd
slug: welcome

---

## The ontology path

This page is a way into the essays on risav.dev for social thinkers and philosophers. It starts from the records a shared system keeps: what kinds of records there are, what each kind may hold, and how the records of different people come to mean the same thing. Philosophers call the study of what there is ontology, and the study of things like marriages, licenses and referrals, which exist because people keep them, social ontology. The companion page, [/intro](https://risav.dev/intro), written for engineers and builders, goes through the same essays from what machines do with records over time.

I sort the ontology side with a meta-schema I call MACER, after its five levels. A metatype is the domain a value belongs to, together with that domain's invariants, such as time, money, medicine or land. An archetype is the shape of a value, and it fixes how two copies of the value merge. A tally adds up in any order, while a request that one person approves and another rejects needs someone with standing to settle it. A concept is a named and versioned kind of record, such as a referral or a leave request. An entity is one record of a concept, and a relation is a typed link between entities, such as the approver of a request or the earlier version a correction names.

Metatypes and archetypes hold the rules, concepts and entities are what the rules describe, and relations connect them. Concepts are records too, signed and superseded when they change, so a schema grows by adding records in the same way the data does. MACER is one of the earliest terms in my notes, from around 2016, when I worked on integrating the software on cruise ships. Most of these essays use its levels without naming them, so the path below brings in each level at the essay where it first matters.

## The path

### What We Keep Or Seal

The path opens with [What We Keep Or Seal](https://risav.dev/prelude), the prelude to a paper I am writing called What Absence Costs. It asks which social facts anyone holding the right records can settle alone, and which need someone with the standing to seal them. Its examples, from a wedding nobody wrote down to a passport and a disease code, are entities whose meaning depends on the concept they belong to and on who signed them. The seal it introduces comes back at the archetype level, as the step a merge rule cannot take by itself.

### Collaborative Systems in the Age of Codes and Weights

[/socioware](https://risav.dev/socioware) follows meaning as it settles in layers and drifts through codes and model weights. Its answer is a log, an olog and an ontolog. Each party keeps a log of signed records and an olog, an ontology log in the sense of Spivak and Kent, with boxes for its own concepts and arrows for the relations between them. The ologs meet in a shared ontolog, a dictionary that grows by co-signed additions. In MACER terms a party's olog holds its concepts and relations, and the ontolog holds the concepts several parties agree to share, with the translations between their terms. The essay places these layers among the thinkers who worried about what writing, images and institutions do to meaning, from Husserl to Lacan, and among the sociologists of records. A signed entry is what Latour called an immutable mobile, and the ontolog shares the property of Star and Griesemer's boundary objects, keeping one identity across communities that use it differently. The medical metatype starts here too, with the line that a glucose value means something only because a body was there to bleed for it.

### The Matrix: Then and Now, and Language Understanding

[/matrix](https://risav.dev/matrix) publishes the grid of research questions I drew with collaborators in August 2014, Giants and Atlases, and explains why the terrain needed a map. [/matrix-language](https://risav.dev/matrix-language) walks the grid's language column, from a single word to a collective that rewrites its own core. Row 3 of the grid imagined flat dictionaries whose unknown values point into another dictionary, which is an ontolog grown one reference at a time, and the row on equivalence asks for the declared equivalences that translations between ologs carry. The columns on computation and on minds belong to the behavioural path in /intro.

### Towards A Compositional Data Architecture

[/databases](https://risav.dev/databases) follows my data work from array tiles in Bremen to category-theoretic databases. The idea to take from it on this path is that the shape of a value decides how copies of it combine. A count, a probability or a note of where a fact came from can travel with every answer to a query, so provenance survives each step. The essay settles schema change with a lens per version over records that never change, which is how MACER treats a concept that changes. Records written against different versions stand side by side, each kept in the terms it was written in.

### Specs as Laws

[/specs-as-laws](https://risav.dev/specs-as-laws) takes a Given, When and Then scenario and writes out the law hidden under it, with its quantifiers. A scenario about Asha sharing her glucose readings with her clinic in bands is a claim about every reading, every share and every clinic, and a property-based checker tests it on many of each. On this path the post shows what a concept admits. Its laws come first, the code after, and when practice teaches us something we amend the law and record when we did.

### Time III and Timescapes of CS

[/time-iii](https://risav.dev/time-iii) takes up the seal from the prelude and follows time through its quantum crisis and through Lacan's three orders. Ontology and social ontology share a gap there. Both can say how records are ordered, and neither has an agreed account of what makes a moment now, which is why time is a metatype of its own, with invariants about clocks and the windows they close. [/timescapes](https://risav.dev/timescapes) goes back to a 2021 talk on the grammar of computer science, from Turing machines to sets with operations, monoids and categories. It also takes up Philip Wadler's argument that some parts of programming are discovered, since the same system turns up independently in logic and in programming. Those structures give the archetypes their merge rules. A monoid says how tallies merge, and a category says how the states and transitions of a request compose.

### The papers

[Collaboration Is Composition: Mealy Machines over Signed Records in Poly and Org](https://doi.org/10.5281/zenodo.24026645) types claims so that only signed records can inhabit them, and an approval signed by the wrong party fails to type-check. It makes the entity and relation levels formal, with the results checked in Lean 4. [What Absence Costs](https://doi.org/10.5281/zenodo.24978085) works out the prelude's question in full: which steps depend on the absence of a record, such as no second vote or no contrary decision, and so need a seal. [Beyond the Formal Proofs](https://risav.dev/feedback) answers the feedback both papers received, on retractions and amendments, lost keys, schema changes and two clinicians who write contradictory notes about one patient.

## The other path

The behavioural path at [/intro](https://risav.dev/intro) starts from what machines do with these records: how a box receives a record, folds its log into a view and emits new records, and which of those steps can run in any order. MACER describes the records and its partner, MAVEN, describes the machines, one level for one level, so the two pages meet at the papers.
