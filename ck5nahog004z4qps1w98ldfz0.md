---
title: "Mathematics' Anarchitecture & Processes"
seoTitle: "Mathematics' Anarchitecture: Functors, Logs and Streams"
seoDescription: "Mutators as functors, transformers as natural transformations, and append as the only write: how systems compose, compete and share one ring of records."
datePublished: 2020-01-21T02:58:56.638Z
cuid: ck5nahog004z4qps1w98ldfz0
slug: mathematics-anarchitecture-and-processes
cover: https://cdn.hashnode.com/res/hashnode/image/upload/v1579575473813/1J1NLCOnx.jpeg
tags: poem, anarchy, an-architecture, anarchitekt, lord-of-the-rings

---

In the [previous post](https://risav.dev/mathematics-architecture-and-processes) in this series, we made an outline of mathematical areas of programmer interests that we will explore together in 2020.

A major portion of the post was about how first-order and/or propositional logic is isomorphic with categories and types. Since [propositions are types](https://youtu.be/IOiZatlZtGU), you can have such constructs as constraint types or process types and perhaps a protocol for interacting with other types. A simple way forward would be to simply use the commonly held notion of mathematical operators and the fact that these operators will always be 'operating' on n - tuples, with elements of various types. It is more fun to work on the operators themselves rather than with numbers.

Operators that preserve the structure or map to a specific one are more interesting than the stochastic ones for now. At this point, we are in the realm of what we call [transformers](https://en.wikipedia.org/wiki/Natural_transformation) and [mutators](https://en.wikipedia.org/wiki/Functor_category). You will see that these are actually generalized nicknames for natural transformations and functors. We will be using these to build our basic data structures like multi-dimensional matrices, preferably in [rasdaman](http://www.rasdaman.org/) on [PostgreSQL](https://www.postgresql.org/). These matrices encode graphs and hypergraphs which we will be using in our collaborative system ([CoSys](https://github.com/risavkarna/cosys/blob/master/README.md)).

## Mutators keep a structure's shape

The stochastic operators that paragraph sets aside for now are the models of the language and mind columns, and [Eyes, Minds: The Big Picture](https://risav.dev/matrix-minds) keeps them inside a discrete shell, where they propose and signed records decide. The constraint types of the paragraph before it have a precise form. A claim in [Mathematics' Architecture & Processes](https://risav.dev/mathematics-architecture-and-processes) is a type whose inhabitants are the signed records that make it, and a party's interface, what it shows and what it accepts, is a polynomial, which is as close to a process type as I need. This post is about the operators between them.

A mutator, in category theory a functor, sends each structure to a structure somewhere else and each arrow to an arrow, and keeps identities and composition. Over a log, the structures are logs and the arrows are appends: a log becomes a longer log by appending rows, and that is the only way it changes. A view is a mutator from logs to what a peer may see. It sends a log to its rows as that peer sees them, and an append to an append:

```lean
/-- A view of a log keeps identities and composition: it is a functor. -/
example {α : Type} (log : List α) : log.map id = log := by simp
example {α β γ : Type} (f : α → β) (g : β → γ) (log : List α) :
    log.map (g ∘ f) = (log.map f).map g := by simp
```

Mutators in a collaborative system come in three shapes, and each shape has its own law.

A projection forgets on purpose. A glucose reading becomes the band it falls in; a row becomes the narrower row a particular peer may see, or nothing. It runs one way, and its law is that it reads nothing but its input and what the view was made with, so it gives the same answer on every host.

```ts
// views.ts
export interface View {
  readonly name: string;
  /** The row as this peer may see it, or null to send nothing. */
  project(row: Row): Row | null;
}

export const FULL: View = { name: 'full', project: (row) => row };

/** The readings view: glucose rows in full, everything else unseen. */
export const readings: View = { name: 'readings', project: (row) => (row.kind === 'glucose' ? row : null) };
```

A translation carries a record into another vocabulary and back. Its law is the round trip: out and back gives the record we started with. Bridges are translations between a foreign protocol and signed rows, and their codecs are pure for the same reason projections are.

A lens lets someone edit through a view. It sees a part of a whole and puts a changed part back. Foster, Greenwald, Moore, Pierce and Schmitt gave lenses their laws in 2007, and the two that matter are short: putting back what you saw changes nothing, and you see what you put.

```lean
/-- A lens: see a part of a whole, and put a changed part back. -/
structure Lens (S V : Type) where
  get : S → V
  put : V → S → S

/-- The two round-trip laws of a well-behaved lens. -/
structure Lens.Lawful {S V : Type} (l : Lens S V) : Prop where
  /-- Putting back what you saw changes nothing. -/
  getPut : ∀ s, l.put (l.get s) s = s
  /-- You see what you put. -/
  putGet : ∀ v s, l.get (l.put v s) = v

/-- Lenses compose: look through the outer one, then the inner. -/
def Lens.comp {S V W : Type} (outer : Lens S V) (inner : Lens V W) : Lens S W where
  get s := inner.get (outer.get s)
  put w s := outer.put (inner.put w (outer.get s)) s

theorem Lens.comp_lawful {S V W : Type} {outer : Lens S V} {inner : Lens V W}
    (ho : outer.Lawful) (hi : inner.Lawful) : (outer.comp inner).Lawful where
  getPut s := by simp only [Lens.comp, hi.getPut, ho.getPut]
  putGet w s := by simp only [Lens.comp, ho.putGet, hi.putGet]
```

That compiles against Lean's standard library, and so does a concrete pair: a visit's reading, and that reading's note, composed into one lens that is lawful because both parts are.

```lean
structure Reading where
  mgdl : Nat
  note : String

structure Visit where
  reading : Reading
  clinic : String

def readingOf : Lens Visit Reading := ⟨Visit.reading, fun r v => { v with reading := r }⟩
def noteOf : Lens Reading String := ⟨Reading.note, fun n r => { r with note := n }⟩

theorem visitNote_lawful : (readingOf.comp noteOf).Lawful :=
  Lens.comp_lawful ⟨fun _ => rfl, fun _ _ => rfl⟩ ⟨fun _ => rfl, fun _ _ => rfl⟩
```

Over a log, a lens's `put` is never a write in place. Putting a changed note back produces a new row that supersedes the old one, signed by whoever edited it. The lens laws then say something useful about the log: an edit that changes nothing is recognizable as one and need not be written, and the current view after an edit shows exactly the edit.

## Transformers stay in the same dimensions

A transformer, in category theory a natural transformation, moves between two mutators that have the same source and the same target. It shifts a structure toward another structure in the same dimensions as before, and it does so the same way everywhere, at every log and every row, which is what natural means.

Take two views of one log: the readings view above, and a view that shows each reading only as its band. Between them sits a transformer, banding, which turns a reading row into a band row and leaves the row a row, with its id, its device and its time in the same places:

```ts
// band.ts
export type Bands = readonly { readonly name: string; readonly below: number }[];

/** A transformer from readings to bands: the same change at every reading, and the row stays a row. */
export const toBand = (bands: Bands) => (row: Row): Row => {
  const { mgdl } = JSON.parse(row.payload) as { mgdl: number };
  const band = bands.find((b) => mgdl < b.below)?.name ?? 'above';
  return { ...row, kind: 'view:glucose_band', payload: canonicalJson({ band }) };
};

/** The band view is the readings view followed by the transformer. */
export const bandView = (bands: Bands): View => ({
  name: 'glucose_band',
  project: (row) => {
    const shown = readings.project(row);
    return shown === null ? null : toBand(bands)(shown);
  },
});
```

Banding a reading does not depend on which log the reading sits in or when it arrived, so the transformer is natural, and naturality over a log has a plain meaning: switching a peer from readings to bands commutes with appending. The two theorems at the end of the fourth section of [Mathematics' Architecture & Processes](https://risav.dev/mathematics-architecture-and-processes) say exactly that. A clinic that moves Asha from readings to bands gets the same rows whether the move happens before her next reading or after it, and nobody has to coordinate the switch.

## Appending is the only write

If the transformers and mutators only read, something has to write, and in a collaborative system the only way state changes is by appending a signed record. An edit is a record that supersedes another; a deletion is a tombstone that retracts its target; a vote is a record, and so is the vote that replaces it. Nothing is ever rewritten in place. My paper [Collaboration Is Composition](https://zenodo.org/records/24026645) states the condition on a party's box exactly: each step adds the input and the outputs to the log, and nothing else changes it.

```lean
/-- A box is append-only with log `lg` when each step adds the input and the outputs to the log.
(Mathlib.) -/
def AppendOnly (B : Box R) (lg : B.S → Set R) : Prop :=
  ∀ s r, lg (B.δ s r) = lg s ∪ {r} ∪ {o | o ∈ B.out s r}

/-- A box is log-determined when every state it reaches is a function of its log. -/
def LogDetermined (B : Box R) (lg : B.S → Set R) : Prop :=
  ∃ Φ : Set R → B.S, ∀ s, Reachable B s → s = Φ (lg s)
```

The second definition is what lets the two kinds of operator meet. If a party's state is a function of its log, every piece of state is a mutator applied to the log, and the only write left is append. A screen, an index, a feed, a count: each is a mutator over the same log. [Suggestions from Papa](https://risav.dev/suggestions-from-papa) builds a screen on exactly that split.

That every write is an append can live in a type. In Idris 2 a log can carry its length as an index that exists only for the type checker, and then the only way to make a longer log is the one the type allows:

```idris
||| A log whose length exists only for the type checker: the 0 erases it at run time.
data Log : (0 n : Nat) -> Type where
  Nil  : Log Z
  (::) : (row : String) -> Log n -> Log (S n)

||| Appending is the only way to make a longer log, and the type says so.
append : String -> Log n -> Log (S n)
append row log = row :: log
```

A function that claims to write and returns a log of the same or smaller length does not type check. Who signs and what a row may name need the registry and the fences below.

## Features are arrows, and some arrows must not exist

A useful way to see a whole system is as a set of features, each read as an arrow between kinds of records: a feature reads one kind of row and writes another, signed in some role. A photograph becomes a reading the patient confirms. A reading becomes a plan suggestion an agent drafts. A draft becomes a plan a clinician approves. A plan becomes a dose reminder. Features compose the way Unix pipes do, by matching what one writes to what the next reads, and composition is where things go wrong: two harmless features can chain into an arrow nobody would have drawn on purpose.

The arrows that must not exist are statements about composites. A reading must not turn into a dose without a clinician in between, whatever chain of features gets it there. That is a reachability question over the graph of features, and it fits in twenty lines:

```ts
// features.ts
/** A feature, read as an arrow: it reads one kind of row and writes another, signed in one role. */
export interface Feature {
  readonly name: string;
  readonly from: string;
  readonly to: string;
  readonly signedAs: string;
}

/** An arrow that must not exist: no way from `from` to `to` unless someone in the role `through` signs on the way. */
export interface Fence {
  readonly from: string;
  readonly to: string;
  readonly through: string;
}

/** Every chain of features that crosses the fence, as feature names; empty when it holds. */
export function breaches(features: readonly Feature[], fence: Fence): string[][] {
  const walk = (kind: string, path: readonly string[]): string[][] =>
    kind === fence.to && path.length > 0
      ? [[...path]]
      : features
          .filter((f) => f.from === kind && f.signedAs !== fence.through && !path.includes(f.name))
          .flatMap((f) => walk(f.to, [...path, f.name]));
  return walk(fence.from, []);
}
```

With the four features above, `breaches(features, { from: 'glucose', to: 'dose_reminder', through: 'clinician' })` returns nothing, because every way from a reading to a dose reminder passes the clinician's approval. Add a fifth feature, a "quick correction" in which an agent writes a dose reminder straight from a reading, and it returns `[['quick correction']]`. The check runs in CI, against the registry of features the code actually declares, so a new feature that completes a forbidden chain fails the build the day it is written.

The registry is the other law. A kind of record exists only if some domain registered it, a role only if some domain registered it, and a view only if it reads and writes registered kinds. The registry refuses a role that two domains want to mean two things by, and a view registered twice differently. Writes can only append rows the registry can name, so the set of arrows is closed, and a closed set of arrows is one you can check.

## Composition

Mutators compose as functors do, transformers as natural transformations do, and lenses as lenses do, with their laws carried through. Parties compose as boxes do, by wiring, and the paper's congruence theorem says what that buys:

```lean
/-- **Congruence.** If each unit's box is bisimilar to another, the collaborations built from the
two families are bisimilar. (Mathlib.) -/
theorem congruence (N : Wiring ι R) (B B' : ι → Box R) (h : ∀ i, Mealy.Bisimilar (B i) (B' i)) :
    Mealy.Bisimilar (N.collab B) (N.collab B')
```

A party can be replaced by any party that behaves the same, and the collaboration cannot tell. That is the license for every refactor, every new client, every agent standing in for a person's routine work: if the replacement is bisimilar, nothing downstream moves. [Specs as Laws](https://risav.dev/specs-as-laws) turns this theorem into a test, by driving two implementations of one party with the same random actions and comparing their state after every step.

Wiring can change while the collaboration runs, too. Two parties pair, a family forms a circle, a clinic joins a patient's care. The paper treats a change of wiring as a map of polynomials, with identity and nesting laws, so a collaboration that rewires itself is still one composed system.

[Mountains & Software: Similar Peaks](https://risav.dev/mountains-software-up-similar-peaks) put the same structure in a builder's vocabulary: builders direct, generators act, effects that write files compose as morphisms, and illegal states are made impossible. In this post's terms, a builder is a mutator that produces a plan as data, a generator carries the plan out by appending, effects compose because each is an arrow with a declared source and target, and illegal states are the arrows that must not exist, refused by the type checker where possible and by the fence check where not.

## Competing and cooperating systems

The research matrix I drew in 2014 used the same two words. Its tenth row "provides transforms and mutators for competing or cooperating systems to become collaborative systems focused around teams and partners". Here is how the pieces add up to that.

Two systems that compete do not share a database and will not. Each keeps its own log. Between them sits a bridge whose codec is a pure translation, an inbox that treats whatever arrives as untrusted, and an outbox that signs what the codec made, under the bridge's own key, naming the origin of every row. A lab and a clinic that use different software and different vocabularies can then collaborate on one patient's results without either adopting the other's system: the lab's export arrives, the codec translates it into rows that say where they came from, and the clinic's log gains them. A declared equivalence records that the lab's "result" and the clinic's "report" are the same thing, with its round trip checked.

Two systems that cooperate already share some purpose. For them a transform adds a shared log to work over: a circle, a team, a project, whose members each append to their own logs and see each other's through views. Neither case asks anyone to give up their own records, and neither needs a party in the middle.

Operators that only read and writes that only add are a small enough vocabulary that every change in a collaboration can be named, checked and taken back to whoever made it.

We have introduced the co-planetary platform and [nep.work in a separate post](https://risav.dev/introducing-nepwork). We end the series on a more abstract note by talking about our [internal and external language](https://risav.dev/mathematics-architecture-and-processes) and about the [sinks, links & sources](https://risav.dev/mathematics-architecture-and-processes).

The whole point is to make a map. And then to make a smaller map to navigate the previous map, ad infinitum. This structure is 12 tiered, 6 tiered, 4 tiered, 3 tiered, 2 tiered and 1 tiered in a 1D plane. In 2D, it is 12x7/8/9/1/2/3/4 and nxn. In 3D, it is 3x3x3 and 3n+-1 x 3n+-2 x 3n dimensional. All kinds of data can be mapped on to this single monolithic immutable structure. The projection of such data, however, requires specialized DBMS and algorithms. For example, we will be using [Druid](https://druid.apache.org/) for time series and stream data. For document storage, we will be using [MongoDB or Mongo-like DB APIs](https://www.mongodb.com/collateral/mongodb-architecture-guide). For key:value stores, we will lean towards [memcached](https://memcached.org/) or [redis](https://redis.io/). This is not to be confused with the [Apache Ignite](https://ignite.apache.org/) API, which is a strictly read-only layer of our persistence model for mathematics, and anything else for that matter.

## The map, and its tiers

The single immutable structure is one per party: each keeps a signed, append-only log of what it wrote and what others chose to share with it, and nothing on it is ever rewritten. The monolith of the paragraph is the join of all those logs, a structure that exists and that no party holds. The tiers stand on it. At the bottom are the rows, signed and final. Over them is the incidence index, the matrix of rows against the things they relate. Over that are the views each party is allowed to see, and at the top is the current state, the rows nothing has superseded or retracted. Every tier above the first can be rebuilt from the first, so every tier above the first is a read-only projection, the role this paragraph gave Ignite. Druid's time series, MongoDB's documents and the key-value caches of memcached and redis all become indexes over the rows, which a party can drop and rebuild at will.

The numbers in this paragraph describe the matrix's own shape. Twelve, six, four, three, two and one are the ways its twelve rows divide evenly into tiers. Its first seven rows are the fundamentals and rows 7 through 12 are derived from them, which is the split the next paragraph's steps 7 through 12 refer to, and [Eyes, Minds: The Big Picture](https://risav.dev/matrix-minds) reads the rows in five bands.

The map to navigate the previous map is the same move. An index is a map of shortcuts through the rows, and an index over indexes is a map of maps, the third and fourth rows of the matrix. Each is derived, and none is a source.

## Ad infinitum: infinite streams and the types of infinity

A log has no last row. Each party holds a finite prefix of it, and the prefix grows for as long as anyone writes. Programming languages have a type for such things: codata, structures defined by what you can take from them next, with no promise that taking ever ends. Idris 2 checks that a definition of an infinite stream is productive, that every step yields a row, and accepts it as total:

```idris
module Rows

%default total

||| An endless log of numbered rows: each tail is built only when someone reads that far.
rowsFrom : Nat -> Stream String
rowsFrom n = ("row " ++ show n) :: rowsFrom (S n)

||| Any finite prefix can be read, and that is all any party ever holds.
firstThree : List String
firstThree = take 3 (rowsFrom 0)
```

A stream that never yields anything is refused, because no prefix of it could ever be read:

```idris
stuck : Stream String
stuck = stuck
-- Error: stuck is not total, possibly not terminating due to recursive path Stuck.stuck
```

Heraclitus's ever-living fire, which [Time - II](https://risav.dev/time-ii) set beside Parmenides, is a stream in this sense: always kindling, never finished, and known at any moment only by what has burned so far.

Infinity has types too, and Cantor's is the one a collaborative system feels. There are more infinite bit streams than any list of them can hold:

```lean
/-- Cantor: no sequence of bit streams lists every bit stream. -/
theorem cantor (f : Nat → (Nat → Bool)) : ∃ s : Nat → Bool, ∀ n, f n ≠ s :=
  ⟨fun n => !f n n, fun n h => by
    have := congrFun h n
    simp at this⟩
```

The possible histories of a collaboration are like that: uncountably many, and nobody could list them. Each party only ever needs a finite prefix of one, named by a finite cursor, `max(id)` per device. That is why a party can join late, go dark for a month and catch up in one session, and it is the pseudo-infinite space of the matrix's sixth row: a space too large to hold, used through the finite parts anyone needs. [Unified Computations](https://risav.dev/matrix-computation) walks that row.

Yes, we are still strictly only talking about mathematics and applied mathematics. We will shift focus towards 'pure' mathematics and forget the engineering concerns later when we define types and categories. We still have the responsibility to build the matrices and hypergraphs promised before. For our purpose of finding mathematical foundations and mathematical structures and founding a mathematical software based on those findings, we will need [steps 7 through 12](https://drive.google.com/file/d/0B16MjWvnV5UtUHpjbHpoNVVjMGM/view).

The matrices and hypergraphs are built in the fifth and sixth sections of [Mathematics' Architecture & Processes](https://risav.dev/mathematics-architecture-and-processes): an incidence matrix every party can store as one ordinary table, which needs no array database, and logs that are memory arrays. Steps 7 through 12 are the derived rows of the research matrix, the rows its notes build from the fundamentals: modeling and simulation, real-world implementation, transforms and mutators, a framework for business entities, and semantic and pragmatic equivalence. [The Matrix, Then and Now](https://risav.dev/matrix) publishes the matrix, and the three posts after it walk it one column at a time.

That leaves the origin of all of these ideas, and the [one ring](https://lotr.fandom.com/wiki/One_Ring) to rule them all.

> Three Rings for the Elven-kings under the sky,

> Seven for the Dwarf-lords in their halls of stone,

> Nine for Mortal Men doomed to die,

> One for the Dark Lord on his dark throne

> In the Land of Mordor where the Shadows lie.

> One Ring to rule them all, One Ring to find them,

> One Ring to bring them all and in the darkness bind them

> In the Land of Mordor where the Shadows lie

> Are the rings, dear dev, that form our API

![E35F1ED4-6957-43BA-B216-B7E8A71ED5F6.jpeg](https://cdn.hashnode.com/res/hashnode/image/upload/v1579580392909/1zJXuCnDC.jpeg align="center")

## The one ring

The origin of these ideas is the matrix I drew in August 2014: twelve rows of concepts across language, computation and minds, written as a map for a collective of thinkers and students to build from.

The one ring is the signed append-only log. Every tier of the map rests on it. The language column's records are rows in it, the computation column's merges are unions of it, and the mind column's beliefs are assertions in it, graded by the signatures it holds. The poem's ring binds everyone in darkness, and that ring is the platform in the middle, one ring for all of them. A collaborative system has one ring per party and no ring for all of them. Each party's ring holds what that party signed and what others chose to share with it, and the rings agree wherever they overlap, which is the gluing law of the eleventh section of [Mathematics' Architecture & Processes](https://risav.dev/mathematics-architecture-and-processes).

The poem's last line has the rest: the rings form the API. A log's API is short, and [Anarchitecture & Skunkworks](https://risav.dev/anarchitecture-and-skunkworks) ends on it: GET, PUT, POST and OPTIONS, and nothing else. Read, append, put a row at its own id, which changes nothing the second time, and ask what is allowed. There is no DELETE and no PATCH, because nothing on a ring is rewritten.

The rings can be read literally as well. Annotate each record on a ring with a variable of its own, and every fact derived from the records carries a polynomial over those variables: a sum where facts have alternative derivations, a product where records are used together. The polynomials form a commutative semiring, Green, Karvounarakis and Tannen's provenance semiring, and the positive calculus in the second section of [Mathematics' Architecture & Processes](https://risav.dev/mathematics-architecture-and-processes) is one of its readings. Merging rings is addition, deriving is multiplication, and an observer's choice of which records to accept turns every polynomial into a yes or a no. Those are the rings that form our API.

## Readings

- Saunders Mac Lane, *Categories for the Working Mathematician* (1971), on functors and natural transformations.
- J. Nathan Foster, Michael Greenwald, Jonathan Moore, Benjamin Pierce and Alan Schmitt, "Combinators for Bidirectional Tree Transformations: A Linguistic Approach to the View-Update Problem" (2007).
- François Bancilhon and Nicolas Spyratos, "Update Semantics of Relational Views" (1981).
- Robin Milner, *Communication and Concurrency* (1989).
- Edwin Brady, "Idris 2: Quantitative Type Theory in Practice" (2021).
- Georg Cantor, "Über eine elementare Frage der Mannigfaltigkeitslehre" (1891).
- Nelson Niu and David Spivak, *Polynomial Functors: A Mathematical Theory of Interaction* (2023).
- Risav Karna, [Collaboration Is Composition](https://zenodo.org/records/24026645) (2026), [Mountains & Software: Similar Peaks](https://risav.dev/mountains-software-up-similar-peaks) (2024) and [Time - II](https://risav.dev/time-ii) (2020).
