---
title: "Mathematics' Architecture & Processes"
seoTitle: "Mathematics' Architecture: Logic, Categories and Types"
seoDescription: "How logic, type systems and categories describe the same structures, from natural deduction and lambda calculus to constraints, provenance and merges."
datePublished: 2020-01-17T15:49:23.595Z
cuid: ck5ic92qa03jzqks1l2gv7lob
slug: mathematics-architecture-and-processes
cover: https://cdn.hashnode.com/res/hashnode/image/upload/v1579276152036/n8HAK9-4H.jpeg
tags: logic, mathematics

---

This will be the 2020's web series about the foundation, architecture and deconstruction of mathematics. We will be mainly concerned with structures on top of which all of mathematics can find its foundations. However one cannot do much with just the foundations. We are going to discuss the known and the novel constructs with which we have built our mathematics.

We will start by observing an interesting shadow set of the same structure and, more interestingly, we will name the shadows but not the structure itself. Once you have shadows from all the infinite [steradians](https://en.wikipedia.org/wiki/Steradian), you have the complete silhouette. You can go further and map the details of the structure instead of just getting its topographical outline.

When you map geological points and events in a network, you will see that it helps to have topological maps aside from geologically correct maps. Maps are concerned with distances and physicality of things. However mathematical spaces and sets are concerned with other variables such as time and arbitrarily many mathematical or physical concepts.

# 1\. Logic, Categories and Types

In this section, we will talk about how the logic side and the programming side of things are equivalent in a sense. Technically we call this an [isomorphism](http://mathworld.wolfram.com/Isomorphism.html). [Hilbert style deduction systems](https://en.wikipedia.org/wiki/Hilbert_system) are based on intuitionistic logic, axiom schemes and deduction or proof systems. A model of computation called [lambda calculus](https://en.wikipedia.org/wiki/Lambda_calculus) is concerned with similar equivalent structures as well. Similar models based on [type theory](https://en.wikipedia.org/wiki/Type_theory) , [combinatory logic](https://en.wikipedia.org/wiki/Combinatory_logic) and [Gentzen's sequent calculus](https://en.wikipedia.org/wiki/Sequent_calculus) also exist. In the so-called [BHK interpretation](https://en.wikipedia.org/wiki/Brouwer%E2%80%93Heyting%E2%80%93Kolmogorov_interpretation) , intuitionistic proofs are functions and since lambda calculus proofs form a class of function, there is a correspondence between natural deduction and lambda calculus.

Going further than the Curry-Howard correspondence we have so far, there is a generalized [Curry-Howard-Lambek correspondence](https://en.wikipedia.org/wiki/Curry%E2%80%93Howard_correspondence) . It shows that proofs of [intuitionistic propositional logic](https://en.wikipedia.org/wiki/Intuitionistic_logic) and combinators of typed [combinatory logic](https://en.wikipedia.org/wiki/Combinatory_logic) share an [equational theory](https://en.wikipedia.org/wiki/Universal_algebra) and form [cartesian closed categories](https://en.wikipedia.org/wiki/Cartesian_closed_category) .

We will learn about constructions that operate on these logical propositions or abstract categories or types. We will deal with pairs such as

- [quantification](https://en.wikipedia.org/wiki/Quantifier_%28logic%29) and [generalization](https://en.wikipedia.org/wiki/Generalization) ,
- [sum](https://en.wikipedia.org/wiki/Coproduct) and [product](https://en.wikipedia.org/wiki/Product_%28category_theory%29),
- [implication](https://en.wikipedia.org/wiki/Logical_consequence) and [function](https://en.wikipedia.org/wiki/Function_%28mathematics%29)
- [conjunction](https://en.wikipedia.org/wiki/Logical_conjunction) and product
- [disjunction](https://en.wikipedia.org/wiki/Logical_disjunction) and sum
- [truth](https://en.wikipedia.org/wiki/Truth_value) and [unity](https://en.wikipedia.org/wiki/Unit_type)
- [falsehood](https://en.wikipedia.org/wiki/False_%28logic%29) and [depth](https://en.wikipedia.org/wiki/Bottom_type)
- [Hypotheses](https://en.wikipedia.org/wiki/Abductive_reasoning) and [Free Variables](https://en.wikipedia.org/wiki/Free_variables_and_bound_variables)
- [Modus Ponens](https://en.wikipedia.org/wiki/Modus_ponens) and [Application](https://en.wikipedia.org/wiki/Apply)
- [Conditionality](https://en.wikipedia.org/wiki/Conditional_proof) and [Abstraction](https://en.wikipedia.org/wiki/Abstraction)

We will also examine the following aspects of the correspondences and related concepts:

- Hilbert-style deduction and Type System for Combinatory Logic
- Natural Deduction and Type System for Lambda Calculus
- [Closed Monoidal Categories](https://en.wikipedia.org/wiki/Closed_monoidal_category)
- [Internal Language](https://en.wikipedia.org/wiki/Categorical_logic)
- [Linear Type System](https://en.wikipedia.org/wiki/Substructural_type_system) & [Linear Logic](https://en.wikipedia.org/wiki/Linear_logic)
- [Homotopic Equivalence & Equality](https://en.wikipedia.org/wiki/Homotopy#Homotopy_equivalence)

## Problems and their solutions

The K in BHK is Andrei Kolmogorov. In 1932, a year before his axioms of probability, he published "Zur Deutung der intuitionistischen Logik", which reads the propositions of intuitionistic logic as problems. To prove *A and B* is to solve both problems. To prove *A implies B* is to have a method that turns any solution of *A* into a solution of *B*. To prove *there is an x with P(x)* is to produce an x and a solution of *P(x)*. Brouwer and Heyting said the same in the language of constructions, and everything else in this section grows from it.

It is also the definition of understanding my 2014 research matrix used. Its notes hold that concepts, understanding and wisdom are meant "strictly in the context of being able to recognize and solve function problems". A proof in Kolmogorov's sense is a solved problem, and a theorem is a problem someone has solved for good. Lean, which checks every proof in this post, reads a proof of an existential as exactly that, a witness with its check:

```lean
/-- A proof of an existential is a solution: a witness with its check. -/
theorem seven : ∃ n : Nat, n * n = 49 := ⟨7, rfl⟩
```

## The pairs

Each pair in the first list is one rule seen twice, once as logic and once as a program. A proof of *p and q* is a pair of proofs, a proof of *p implies q* is a function, and checking a proof is type checking a program. Lean writes both sides in one language, so the list can be checked line by line:

```lean
-- Implication and function: a proof of p → q turns proofs of p into proofs of q.
example (p q : Prop) (h : p → q) (hp : p) : q := h hp

-- Conjunction and product: a proof of p ∧ q is a pair, and so is a value of α × β.
example (p q : Prop) : p ∧ q → q ∧ p := fun ⟨hp, hq⟩ => ⟨hq, hp⟩
example (α β : Type) : α × β → β × α := fun (a, b) => (b, a)

-- Disjunction and sum: one of two tagged cases.
example (p q : Prop) : p ∨ q → q ∨ p
  | .inl hp => .inr hp
  | .inr hq => .inl hq
example (α β : Type) : α ⊕ β → β ⊕ α
  | .inl a => .inr a
  | .inr b => .inl b

-- Truth and unity: one trivial proof, one trivial value.
example : True := trivial
example : Unit := ()

-- Falsehood and the bottom: no proof and no value, so anything follows from one.
example (p : Prop) (h : False) : p := h.elim
example (α : Type) (e : Empty) : α := nomatch e

-- Quantification as product and sum: ∀ is a function over every x, ∃ is a pair of an x and its proof.
example (P : Nat → Prop) (h : ∀ n, P n) : P 3 := h 3
example : ∃ n : Nat, n + n = 6 := ⟨3, rfl⟩
example : (n : Nat) × Fin (n + 1) := ⟨2, 1⟩

-- Hypotheses are free variables, conditional proof is abstraction, modus ponens is application.
theorem chain (p q r : Prop) (hpq : p → q) (hqr : q → r) : p → r :=
  fun hp => hqr (hpq hp)
```

The universal quantifier is a product over every x, which is why the list above pairs quantification with sums and products: *for all* is a dependent product, and *there exists* is a dependent sum. Generalization, inferring *for all x, P(x)* from a proof that never assumed anything about x, is writing a function of x.

TypeScript has the program side of these rules without the proof side:

```ts
const swap = <A, B>([a, b]: readonly [A, B]): [B, A] => [b, a];
```

The TypeScript type is a proposition too, a weak one. It says that `swap` turns a pair into a pair the other way round, and the checker holds us to that much. It cannot say that `swap` is its own inverse; Lean can, and checks the proof.

The practical lesson is about where to put the weight. Every claim the code makes in its types is checked on every build, for free. The arrows that must never exist in a system are cheapest when they are type errors, which is what [Mountains & Software: Similar Peaks](https://risav.dev/mountains-software-up-similar-peaks) meant by making illegal states impossible. A codec that can only answer `write`, `defer` or `refuse` cannot forget a fourth case, because there is no fourth case:

```ts
type Decoded =
  | { readonly outcome: 'write'; readonly subject: string; readonly rows: readonly Draft[] }
  | { readonly outcome: 'defer'; readonly reason: string }
  | { readonly outcome: 'refuse'; readonly reason: string };

function settle(d: Decoded): Settlement {
  switch (d.outcome) {
    case 'write': return 'written';
    case 'defer': return 'deferred';
    case 'refuse': return 'refused';
    default: { const never: never = d; return never; } // a new outcome is a compile error here
  }
}
```

## Hilbert-style deduction and the type system for combinatory logic

A Hilbert-style system has many axioms and one rule. Such systems exist for classical logic as well; the ones read through BHK, as here, are intuitionistic. The axioms are schemes like *K: A implies (B implies A)* and *S: (A implies B implies C) implies (A implies B) implies (A implies C)*, and the rule is modus ponens: from *A implies B* and *A*, conclude *B*. Read through Curry and Howard, the axioms are combinators and modus ponens is application.

```lean
/-- The axiom K, and the combinator K. -/
def K {α β : Sort u} : α → β → α := fun a _ => a

/-- The axiom S, and the combinator S. -/
def S {α β γ : Sort u} : (α → β → γ) → (α → β) → α → γ :=
  fun f g a => f a (g a)

/-- Modus ponens is application. -/
theorem mp {p q : Prop} (h : p → q) (hp : p) : q := h hp

/-- Identity, derived the Hilbert way: no lambda of our own, only S, K and application. -/
def I {α : Sort u} : α → α := @S α (α → α) α K K

theorem self_implies (p : Prop) : p → p := @S p (p → p) p K K
```

The textbook derivation of *p implies p* from the two axioms takes five lines of a Hilbert proof. It is the term `S K K`, and the five lines are its type checking written out by hand.

Combinatory logic matters to collaborative systems for a reason beyond history. A system built from a few combinators and application has no variables to capture and no environment to carry, so its terms can be moved, stored and compared as data. A plugin in the substrate the [Unified Computations](https://risav.dev/matrix-computation) post builds is close to this: a module with a pinned digest, given only the imports its manifest grants, computing the same function on every host. A combinator is the smallest such module.

## Natural deduction and the type system for lambda calculus

Gentzen's natural deduction has no axioms and many rules: one rule to introduce each connective and one to eliminate it. Through Curry and Howard, introducing an implication is writing a lambda, eliminating it is applying one, and simplifying a proof that introduces something only to eliminate it at once is beta reduction. Proof normalization is evaluation. Every `fun ⟨hp, hq⟩ => ⟨hq, hp⟩` above is a natural deduction proof: eliminate the conjunction, introduce it again the other way round.

[MAP IV: Mathematics as a Language](https://risav.dev/map-iv-mathematics-as-a-language-i) builds the natural numbers twice, from Peano's zero and successor and from Church's numerals, where a number is how many times it applies a function. Typed, the Church side is four lambda expressions, and the two constructions give the same numbers:

```lean
/-- A Church numeral: a number is how many times it applies a function. -/
def Church := ∀ {α : Type}, (α → α) → α → α

def Church.zero : Church := fun _ x => x
def Church.succ (n : Church) : Church := fun f x => f (n f x)
def Church.add (m n : Church) : Church := fun f x => m f (n f x)
def Church.mul (m n : Church) : Church := fun f => m (n f)

def Church.toNat (n : Church) : Nat := n (· + 1) 0
def Church.ofNat : Nat → Church
  | 0 => Church.zero
  | k + 1 => Church.succ (Church.ofNat k)

example : Church.toNat (Church.mul (Church.ofNat 2) (Church.ofNat 3)) = 6 := rfl

/-- Peano's numbers and Church's are the same numbers. -/
theorem Church.toNat_ofNat (k : Nat) : Church.toNat (Church.ofNat k) = k := by
  induction k with
  | zero => rfl
  | succ k ih => exact congrArg (· + 1) ih
```

Addition applies `f` m times after applying it n times; multiplication applies "apply `f` n times" m times. The proof at the end goes by induction on Peano's side, because that is the side with an induction principle.

## Closed monoidal categories

Lambek added the third name in the early 1970s. Types are the objects of a category and terms are its arrows. Conjunction is a product, implication is an exponential, and a category with both, a cartesian closed category, is exactly what the simply typed lambda calculus describes.

The list says "closed monoidal categories", and the word matters. A cartesian category can copy any object, through the diagonal from *A* to *A × A*, and discard any object, through the arrow from *A* to the terminal object. A monoidal closed category need not. Drop copying and discarding and the logic changes: every hypothesis must be used exactly once. That is the linear logic of the fifth item on the list.

## Internal language

An internal language is the language a structure speaks about itself. Lambek and Scott showed that the lambda calculus is the internal language of cartesian closed categories: anything you can say with lambdas, the category can say with arrows, and back again.

The same idea gives a precise reading of a team's knowledge. Chomsky's I-language is the grammar a speaker has, which nobody else can inspect. For a party in a collaborative system, the I-language is its olog, in Spivak and Kent's sense, and an olog is a category: boxes for types, arrows for aspects, and a record of which paths agree. Its internal language is the logic in which that party can state facts about its own records. Two parties with two ologs have two internal languages, and a set of declared equivalences between them, each carrying a law that going out and coming back is the identity, is a translation both have checked. The tenth section below comes back to this from the side of language.

## Linear type system & linear logic

Girard's linear logic of 1987 drops copying and discarding, and its programs are linear types, values that are consumed when used. Idris 2 builds this into its core. Its type theory is quantitative, after McBride and Atkey: every variable carries a multiplicity, 0 for what exists only while type checking, 1 for what must be used exactly once, and unrestricted otherwise. A slot that can be taken once is then a type the compiler holds to:

```idris
module Once

||| A slot that can be taken once: a seat, a payment, a key's one revocation.
data Slot : Type where
  MkSlot : (name : String) -> Slot

||| The 1 says the caller hands the slot over and this function uses it exactly once.
take : (1 _ : Slot) -> String
take (MkSlot name) = name

twice : (1 s : Slot) -> (String, String)
twice s = (take s, take s)
-- Error: While processing right hand side of twice.
-- Trying to use linear name s in non-linear context.
```

The first two definitions check; `twice` is refused with the error shown, because it spends one slot twice. Lean has no multiplicities, which is one reason I use both.

Collaboration needs both worlds and puts each where it belongs. Most of what parties exchange can be copied and discarded freely. A record delivered twice is the same record; reading it again changes nothing. That is the cartesian world, and it is why sync can be a union. A few things cannot be copied: a slot that can be taken once, a payment, a key's authority to revoke. Those are linear, and they are exactly the steps where something being absent matters. A co-signature is where a collaborative system pays for the monoidal world, at the few steps that need it.

## Polynomial functors

One more construction belongs beside this list. Poly, the category of polynomial functors, is the most practical piece of category theory I know, and my paper [Collaboration Is Composition](https://zenodo.org/records/24026645) is written in it. A polynomial has positions, what a system can show, and at each position directions, what it accepts there. A map of polynomials sends positions forward and directions back.

```lean
/-- A polynomial functor `Σ (i : pos), y^(dir i)`. -/
structure Poly where
  pos : Type
  dir : pos → Type

/-- A map of polynomials: forward on positions, backward on directions. -/
structure Poly.Hom (p q : Poly) where
  onPos : p.pos → q.pos
  onDir : (i : p.pos) → q.dir (onPos i) → p.dir i

def Poly.Hom.id (p : Poly) : Poly.Hom p p where
  onPos i := i
  onDir _ d := d

def Poly.Hom.comp {p q r : Poly} (g : Poly.Hom q r) (f : Poly.Hom p q) : Poly.Hom p r where
  onPos i := g.onPos (f.onPos i)
  onDir i d := f.onDir i (g.onDir (f.onPos i) d)

theorem Poly.Hom.id_comp {p q : Poly} (f : Poly.Hom p q) : (Poly.Hom.id q).comp f = f := rfl
theorem Poly.Hom.comp_id {p q : Poly} (f : Poly.Hom p q) : f.comp (Poly.Hom.id p) = f := rfl
theorem Poly.Hom.comp_assoc {p q r s : Poly} (h : Poly.Hom r s) (g : Poly.Hom q r)
    (f : Poly.Hom p q) : (h.comp g).comp f = h.comp (g.comp f) := rfl
```

The category laws hold by `rfl`: they are true by computation, with nothing to prove. A dynamical system with states *S* and interface *p* is a map from the monomial *S y^S* to *p*, and a Mealy machine, the box every party in a collaboration runs, is one:

```lean
/-- The monomial `A y^B`: show an `A`, accept a `B`. -/
def monomial (A B : Type) : Poly := ⟨A, fun _ => B⟩

structure Mealy (I O : Type) where
  S : Type
  δ : S → I → S
  out : S → I → O
  init : S

/-- At each state the machine shows its output function; on an input it moves. -/
def Mealy.asSystem {I O : Type} (M : Mealy I O) :
    Poly.Hom (monomial M.S M.S) (monomial (I → O) I) where
  onPos s := M.out s
  onDir s i := M.δ s i
```

Wiring boxes together is then a map of polynomials too, and changing the wiring while a collaboration runs is one more map. That is how the paper gets from one party to a network of them without leaving the category, and why "a cluster of boxes is a box" has a proof behind it.

## Homotopic equivalence & equality

The last item needs the most care. Homotopy type theory reads equality as paths. A proof that *a = b* is a path from *a* to *b*, a proof that two such proofs are equal is a path between paths, and Voevodsky's univalence axiom says that equivalent types are equal: an equivalence between two types is a path between them, and anything true of one transports along it to the other.

Lean takes the other road. Any two proofs of the same proposition are equal by definition:

```lean
example (p : Prop) (h₁ h₂ : p) : h₁ = h₂ := rfl
```

That definitional proof irrelevance is inconsistent with univalence, so homotopy type theory lives in other systems. Lean's choice suits my paper, which never needs to tell two proofs apart.

What a collaborative system wants from univalence is its effect at the level of records: when two parties declare their terms equivalent, whatever is true of a record in one vocabulary should hold of it in the other. Row 12 of the matrix, semantic equivalence, is that wish. We do not get it from an axiom. We get it one equivalence at a time, each declared between the parties, each carrying a round-trip law that is checked on every record that crosses.

Paths do appear in the paper, where they belong. Trust between parties is read over the free category on the sharing graph, whose arrows are standing pairings and whose composites are paths:

```lean
/-- Paths in the free category on a sharing graph. -/
inductive Path (shares : U → U → Prop) : U → U → Type
  | nil (u : U) : Path shares u u
  | cons {w v u : U} (p : Path shares w v) (h : shares u v) : Path shares w u

def Path.comp {shares : U → U → Prop} {w v u : U} (g : Path shares w v) :
    Path shares v u → Path shares w u
  | .nil _ => g
  | .cons f h => .cons (g.comp f) h

theorem Path.comp_assoc {shares : U → U → Prop} {x w v u : U} (k : Path shares x w)
    (g : Path shares w v) (f : Path shares v u) : (k.comp g).comp f = k.comp (g.comp f) := by
  induction f with
  | nil => rfl
  | cons f h ih => exact congrArg (Path.cons · h) ih
```

Reindexing a party's records along such a path keeps, at each step, only the records whose audience includes the next party. The paper shows this makes trust a split fibration over observers. In plainer words: what reaches you along a chain of shares is exactly what every link in the chain was allowed to pass on, and it does not matter how you bracket the chain.

Taken together, the list is a reading order. Kolmogorov's problems say what a proof is for. Curry and Howard say that types are where cheap proofs live. Hilbert's axioms, read as combinators, show how small a portable computation can be. Gentzen shows proofs as programs. Lambek turns all of it into arrows, Girard marks where copying is forbidden, and Poly lets boxes be wired without leaving the category. Homotopy type theory names what declared equivalences do by hand.

# 2\. Propositions and Constraints

Here we will talk about rule based knowledge bases and logical calculus for extracting knowledge from constraints, rules and propositions. Formalisms for these will also be introduced.

## Rule-based knowledge bases

A rule-based knowledge base is a set of facts and a set of rules that derive more facts. Datalog is its cleanest form: relations over constants, rules with a head and a body, and no function symbols, so every program has finitely many facts it can ever derive. Here is a complete evaluator.

```ts
// datalog.ts
/** An atom: a relation name, then its terms. A term that starts with an upper-case letter is a variable. */
export type Atom = readonly string[];
export interface Rule { readonly head: Atom; readonly body: readonly Atom[] }

const isVar = (term: string) => /^[A-Z]/.test(term);
const key = (atom: Atom) => JSON.stringify(atom);

/** Extends `env` so that `pattern` matches `fact`, or returns null when it cannot. */
function unify(pattern: Atom, fact: Atom, env: ReadonlyMap<string, string>): ReadonlyMap<string, string> | null {
  if (pattern[0] !== fact[0] || pattern.length !== fact.length) return null;
  return pattern.slice(1).reduce<ReadonlyMap<string, string> | null>((bound, term, i) => {
    const value = fact[i + 1]!;
    if (bound === null) return null;
    if (!isVar(term)) return term === value ? bound : null;
    const seen = bound.get(term);
    if (seen !== undefined) return seen === value ? bound : null;
    return new Map(bound).set(term, value);
  }, env);
}

/** Every way the atoms of `body` match facts, as bindings of their variables. */
function* matches(body: readonly Atom[], facts: readonly Atom[], env: ReadonlyMap<string, string> = new Map()): Generator<ReadonlyMap<string, string>> {
  if (body.length === 0) return yield env;
  const [first, ...rest] = body as [Atom, ...Atom[]];
  for (const fact of facts) {
    const next = unify(first, fact, env);
    if (next !== null) yield* matches(rest, facts, next);
  }
}

/** One round: every fact any rule derives from `known`, old and new. */
function round(known: ReadonlyMap<string, Atom>, rules: readonly Rule[]): ReadonlyMap<string, Atom> {
  const now = [...known.values()];
  const derived = rules.flatMap((rule) =>
    [...matches(rule.body, now)].map((env) => rule.head.map((term, i) => (i > 0 && isVar(term) ? env.get(term)! : term))),
  );
  return new Map([...known, ...derived.map((fact) => [key(fact), fact] as const)]);
}

/** The least fixed point: apply every rule until a round adds nothing. */
export function solve(facts: readonly Atom[], rules: readonly Rule[]): Atom[] {
  const go = (known: ReadonlyMap<string, Atom>): ReadonlyMap<string, Atom> => {
    const next = round(known, rules);
    return next.size === known.size ? known : go(next);
  };
  return [...go(new Map(facts.map((fact) => [key(fact), fact] as const))).values()];
}
```

Three rules make a small knowledge base about who can reach whom and which posts break a rule:

```ts
const rules: Rule[] = [
  { head: ['reaches', 'A', 'B'], body: [['paired', 'A', 'B']] },
  { head: ['reaches', 'A', 'C'], body: [['paired', 'A', 'B'], ['reaches', 'B', 'C']] },
  { head: ['violation', 'P'], body: [['public', 'P'], ['cites', 'P', 'R'], ['private', 'R']] },
];

solve([
  ['paired', 'asha', 'binod'], ['paired', 'binod', 'clinic'],
  ['public', 'post1'], ['cites', 'post1', 'reading7'], ['private', 'reading7'],
], rules);
// reaches asha binod, reaches binod clinic, reaches asha clinic, violation post1
```

Run it with the facts reversed and the rules reversed, and you get the same set. That is no accident of this example. Every rule here is positive: its body asks for facts to be present and never for a fact to be absent. Adding a fact can only make more bodies match, so the operator that applies all rules once is monotone, and a monotone operator on a finite lattice has a least fixed point that any fair order of application reaches. Tarski proved the lattice half in 1955, and the loop above is Kleene's iteration toward it.

My paper proves the same thing for a network of parties, and the operator it uses has the shape of `round`. Each party's log gains its own starting records and outside inputs, whatever can be delivered to it from parties paired with it, and whatever its own box emits:

```lean
/-- `F` adds to each log its initial records and outside inputs, the records that can be delivered
to it, and what its box emits. (Mathlib; the monotonicity proof is omitted here.) -/
def F (hOut : ∀ u, Monotone (N.Out u)) (hP : ∀ w u, Monotone (N.pairs w u)) :
    (ι → Set R) →o (ι → Set R) where
  toFun L u := N.base u ∪ N.deliverable L u ∪ N.Out u (L u)
  monotone' := ...
```

The least fixed point of `F` is the state every fair schedule reaches. A collective of parties exchanging signed records is a distributed Datalog program, which is how Hellerstein's group described declarative networking in the first place, and how Ameloot, Neven and Van den Bussche proved the CALM conjecture in 2011 for networks of relational transducers: monotone programs are exactly the ones that need no coordination.

## Constraints

A constraint is a rule about what must not hold. The third rule above is one, written the positive way: it derives a `violation` whenever a public post cites a private record. That way of writing it has a property worth keeping. Detecting a violation is monotone. Once the facts that make a violation are in the log, they stay there, so every party that holds them derives the same violation, in any order, without asking anyone.

Preventing a violation is a different problem. To refuse a post before it is written, a party has to know that nothing it holds makes the post a violation, and "nothing" is a negation: it can be made false by a record that has not arrived yet. So the two halves run in different places. Detection runs everywhere, as positive rules. Prevention runs where the record can still be stopped, at the author, who holds the private record the post would cite and is the only party who can be sure. The gate for public posts in [Language Understanding](https://risav.dev/matrix-language) is that kind of check, and it runs in exactly two places: when a row is written, and in the route each row passes before it is sealed for a peer.

Where prevention needs knowledge spread across parties, a slot that can be taken once or an approval that requires no open objection, the absence has to be settled by the parties together, and a co-signature does that. Written as a constraint, the step requires the co-signatures to be present, which is positive again.

## A logical calculus

The calculus in my paper is small and has one job: to say which records an observer should accept, and why.

Records are graded by who signed them. A claim kind names its parameters, how a record names them, and an authority rule, the signatures a claim needs, which may read pairing records in the log. A record of the log inhabits the claim type when its author is accountable, it has the kind, names the parameters, and its grade covers the authority rule:

```lean
/-- The claim type `Claim κ (x) L`. (Mathlib.) -/
def Claim (C : ClaimKind R Role Key K) (x : C.Param) (L : Set R) : Set R :=
  {r | r ∈ L ∧ Accountable S L (S.author r) ∧ S.kind r = C.kind ∧ C.names r x ∧
    C.auth x L ⊆ grade S L r}

/-- The grade of a record grows with the log. -/
theorem grade_mono {L L' : Set R} (h : L ⊆ L') (r : R) : grade S L r ⊆ grade S L' r
```

Claims are types and the records that make them are their inhabitants, which is the first section's correspondence again, at the level of a log.

Derived facts carry their provenance. A fact derived from several records used together depends on their conjunction; a fact with alternative derivations depends on their disjunction. The provenance is a positive Boolean expression over records, with no negation, and an observer's valuation of records, which records it accepts, extends to every derived fact. This much compiles against Lean's standard library:

```lean
/-- Positive Boolean expressions over records: no negation anywhere. -/
inductive PosExpr (X : Type) where
  | var (x : X)
  | tt
  | ff
  | or (a b : PosExpr X)
  | and (a b : PosExpr X)

/-- An observer's valuation of records, extended to every derived fact. -/
def PosExpr.eval {X : Type} (ν : X → Bool) : PosExpr X → Bool
  | .var x => ν x
  | .tt => true
  | .ff => false
  | .or a b => a.eval ν || b.eval ν
  | .and a b => a.eval ν && b.eval ν

/-- Accept more records and you accept at least the facts you accepted before. -/
theorem PosExpr.eval_mono {X : Type} {ν ν' : X → Bool} (h : ∀ x, ν x = true → ν' x = true) :
    ∀ e : PosExpr X, e.eval ν = true → e.eval ν' = true
  | .var x, hx => h x hx
  | .tt, _ => rfl
  | .ff, hf => hf
  | .or a b, hab => by
      simp only [PosExpr.eval, Bool.or_eq_true] at hab ⊢
      exact hab.elim (fun ha => Or.inl (a.eval_mono h ha)) (fun hb => Or.inr (b.eval_mono h hb))
  | .and a b, hab => by
      simp only [PosExpr.eval, Bool.and_eq_true] at hab ⊢
      exact ⟨a.eval_mono h hab.1, b.eval_mono h hab.2⟩
```

`eval_mono` is the calculus's version of everything above: positive means monotone. In the paper, these expressions taken up to equivalence form `PosBool`, and acceptance is its universal property; Green, Karvounarakis and Tannen called the general pattern provenance semirings in 2007. For a person reading a screen, it means a party can always say why it believes a derived fact, in records, and that learning more never makes it believe less.

# 3\. Operators and n-Tuples

We will mostly obsess with quaternions and n-dimensional tuples which may mutate to equivalent structures in other dimensions.

## Operators that commute

From rules to operators, and the question that matters for collaboration is which operators can be applied in any order.

A merge is a join. Merging two copies of a row in either order gives the same row, merging three in any bracketing gives the same row, and merging a row with itself changes nothing: commutative, associative, idempotent. Those three laws make the set of copies a semilattice, and on a semilattice the order and the number of times copies arrive stop mattering. Rows with ids are merged by identity, which is a union, and union is a join. Settings and reminders, which a person edits in place, carry a hybrid logical clock stamp, and the merge keeps the copy with the greater stamp:

```ts
// merge.ts
/** The later of two copies by stamp; equal stamps fall back to the copy's own bytes, so ties agree too. */
export function join<T extends { readonly stamp: string }>(a: T, b: T): T {
  if (a.stamp !== b.stamp) return a.stamp > b.stamp ? a : b;
  return canonicalJson(a) >= canonicalJson(b) ? a : b;
}
```

The stamp's text compares as its value, because its wall time and counter are written at fixed widths, and the device id inside it breaks ties between devices. The last line breaks the one tie left, two different copies under one stamp, by their canonical bytes, so the result never depends on which copy came first. [Specs as Laws](https://risav.dev/specs-as-laws) checks these laws over generated copies drawn from small sets, so that equal stamps, equal times and stamps that do not parse come up in most runs.

## Quaternions

William Rowan Hamilton found the quaternions on 16 October 1843, walking along the Royal Canal in Dublin, and cut the relations into the stone of Broom Bridge: *i² = j² = k² = ijk = −1*. They compile:

```lean
/-- Quaternions with integer parts, enough to see the order of a product matter. -/
structure Quat where
  w : Int
  x : Int
  y : Int
  z : Int
  deriving DecidableEq, Repr

instance : Mul Quat where
  mul a b :=
    ⟨a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z,
     a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y,
     a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x,
     a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w⟩

instance : Neg Quat where
  neg a := ⟨-a.w, -a.x, -a.y, -a.z⟩

def one : Quat := ⟨1, 0, 0, 0⟩
def i : Quat := ⟨0, 1, 0, 0⟩
def j : Quat := ⟨0, 0, 1, 0⟩
def k : Quat := ⟨0, 0, 0, 1⟩

example : i * i = -one ∧ j * j = -one ∧ k * k = -one ∧ i * j * k = -one := by decide
example : i * j = k := by decide
example : j * i = -k := by decide
```

Hamilton's price for a number system that rotates three-dimensional space was commutativity: *ij = k* and *ji = −k*. Rotations do not commute in the world either. Turn a book a quarter turn about one axis and then another, and it ends up facing differently than if you had made the same two turns the other way round.

Why would collaboration need that? Because it is the cleanest example of an operator that is perfectly well defined and still needs an order. Some of our operators are quaternions. Two edits to the same sentence at the same position, two withdrawals from one balance, two moves of one piece on one board: each has a meaning, and the meaning of two of them depends on which came first. The answer is to know which of our operators are which, and to build so that almost everything is a join. Where an operator does not commute, its order is a fact the parties have to agree on, and agreeing on order is coordination, which my paper buys with a co-signature at that one step and nowhere else.

There is a second lesson in Hamilton's choice. He gave up commutativity and kept associativity, and associativity is what lets a sequence of rotations be composed in any grouping, cached and replayed. A log of non-commuting operations, once its order is settled, can be folded the same way on every host. Most of what we need from order is associativity, and that is cheap.

## Tuples

Every row in a collaborative system carries a tuple, and its order is the one order a signature cannot do without. The signature over a row covers a context line followed by the canonical JSON of an array:

```ts
canonicalJson([header.id, header.kind, header.deviceId, header.occurredAt, ...parts])
```

An object's keys are sorted, so their order carries no meaning and two writers agree on it. A tuple's positions are its meaning: the first element is the row's id, the second its kind. Writing the header as an array binds each value to its position, so a valid signature cannot be moved to another row or have its fields swapped, and the context line in front binds the whole to one use, so a signature made for one kind of statement cannot be replayed as another.

The n in n-tuples is honest. A row's tuple is four header fields and as many parts as its kind needs, and it is the smallest structure in the substrate where order matters. Everything above it, the logs, the merges and the knowledge bases, is built so that order does not.

A row's tuple also mutates, in the sense of this heading, into equivalent structures in other dimensions: the object a screen reads, a line in an incidence table, the band a reading falls in, a vector a model trains on. Each of those is a mutator, and the next section names them.

# 4\. Transformers and Mutators

These mutators are called transformers if they shift the tuple towards structures in the same dimensions as before.

A mutator carries a structure into an equivalent structure somewhere else and keeps its shape on the way: a row into the object a screen reads, a log into the view a peer may see, one vocabulary into another. In category theory that is a functor. A transformer stays in the same dimensions: it moves between two mutators of the same shape, and it moves the same way at every structure it touches. That is a natural transformation, and the sequel, [Mathematics' Anarchitecture & Processes](https://risav.dev/mathematics-anarchitecture-and-processes), gives the two their proper names and their full treatment.

Over an append-only log, both laws have a plain meaning. A view is a mutator, and it keeps the log's shape when it sends a longer log to a longer view:

```lean
/-- A view keeps the log's shape: the view of a longer log is the old view, extended. -/
theorem view_append {α β : Type} (f : α → β) (log new : List α) :
    (log ++ new).map f = log.map f ++ new.map f := by simp

/-- A transformer between two views is natural: switching views commutes with appending. -/
theorem switch_append {α β γ : Type} (f : α → β) (η : β → γ) (log new : List α) :
    ((log ++ new).map f).map η = (log.map f).map η ++ (new.map f).map η := by simp
```

The first says that a peer's view of the log after a new row is its old view plus the view of that row. The second says that switching a peer from one view to a narrower one, from full readings to glucose bands, say, gives the same rows whether it happens before or after the next row arrives. The sequel builds on both: lenses that let someone edit through a view, appending as the only way a log changes, and fences on chains of features.

# 5\. Matrices and Hypergraphs

We will agree upon an intuitive encoding for matrices and various kinds of graphs.

Here is the encoding, and it is small.

A hypergraph of records is stored as its Levi graph: each row is a node, each thing a row joins is a node, and each incidence is an edge labeled with its role. Read as a matrix, that is the incidence matrix, rows against the things they relate, with the role in each cell. Spectral methods want that matrix, and a database wants it too, as one table:

```sql
CREATE TABLE entry_refs (
  entry_id TEXT NOT NULL,   -- the row: a hyperedge
  role     TEXT NOT NULL,   -- the label on the incidence
  to_id    TEXT NOT NULL,   -- what it joins
  kind     TEXT NOT NULL,   -- entry | key | blob | origin
  PRIMARY KEY (entry_id, role, to_id)
);
CREATE INDEX entry_refs_to ON entry_refs (to_id, role);
```

An `entry` is another row, a `key` is a party, a `blob` is a file named by its SHA-256, and an `origin` is the identifier of something that lives in a foreign system and came in over a bridge. A paragraph someone writes is a hyperedge joining its author, its audience and whatever it answers, so the graph has to be a hypergraph from the start, and the incidence matrix is the form every party can store and every algorithm can read.

Agreement comes from three choices, all made in [Language Understanding](https://risav.dev/matrix-language). Bodies are canonical JSON, with object keys sorted. Each row's incidences are kept in one order, by role, then target, then kind. And a signature covers a context line and the canonical JSON of the header with the body, so the bytes can be rebuilt from the parsed row on any machine. With those three, the encoding has a law any party can check without trusting anyone: drop the index, rebuild it from the rows, and compare bytes.

This table is the topological map the opening of this post asked for beside the geologically correct one. It records what touches what, which row joins which party and which file, and no distances at all. Distances belong to the network that carries the rows, for routing, and the table never needs them.

# 6\. MAMBA and COSYS

We will examine a memory arrays & meshes based architecture for a collaborative system for computational problem solving.

The memory arrays are the logs. Each device writes its own rows, each row's id is a ULID whose first ten characters are a time in milliseconds, and a device's ids only ever move forward. So each device's log is an array in id order, and the arrays from many devices sit side by side in one table. The meshes are the incidences between rows, the hypergraph of the fifth section.

Two facts fall out of the arrays and make sync almost trivial. Two rows with the same id are the same row, so there is nothing to merge; a sync is a union. And the resume point is not state anyone keeps:

```ts
// store.ts
/** The cursor for one device's log: its greatest id this store holds, or null. */
export async function cursorOf(db: Db, deviceId: string): Promise<string | null> {
  const row = await db.get(`SELECT max(id) AS last FROM entries WHERE device_id = ?`, [deviceId]);
  return row?.last ?? null;
}
```

`max(id)` per device is the cursor, exactly, at all times. There is no second source of truth to fall out of step and nothing to repair after a crash; a session that dies halfway through a batch resumes from the last row that actually landed, because that is the only thing the number could mean.

A session between two parties is then a handshake and two pumps. Each side says how far it has got, device by device, and streams what the other lacks:

```ts
// session.ts
/** Every batch of one device's rows after `after`, as this peer may see them. */
async function* batchesSince(store: Store, deviceId: string, after: string | null, view: View): AsyncGenerator<Message> {
  const rows = await store.rowsSince(deviceId, after, 200);
  if (rows.length === 0) return;
  // The view applies here, before anything is sealed, and nowhere else.
  const shown = rows.map((row) => view.project(row)).filter((row) => row !== null);
  if (shown.length > 0) yield { type: 'rows', rows: shown };
  yield* batchesSince(store, deviceId, rows[rows.length - 1]!.id, view);
}

async function* outgoing(store: Store, peer: Promise<Cursors>, view: View): AsyncGenerator<Message> {
  yield { type: 'cursors', have: await store.cursors() };
  const theirs = new Map((await peer).have.map((c) => [c.deviceId, c.lastId]));
  for (const mine of await store.cursors()) yield* batchesSince(store, mine.deviceId, theirs.get(mine.deviceId) ?? null, view);
}
```

The pumps are symmetric, so a session has no client and no server, only whoever spoke first. And the projection happens in exactly one place, before anything is sealed for the peer, so there is no path from the store to the wire that misses it. The collaborative system of the heading is then any set of parties that keep logs like these and run sessions like this one; nothing in it needs a server in the middle.

# 7\. COPLA and NEP.WORK

Based on 6, we will create a model for inter-planetary level computational collaborations and national level collaborations named here as nep.work in the examples.

Between Earth and Mars a message takes between three and twenty-two minutes one way, depending on where the two planets are; a round trip can take most of an hour, and around a solar conjunction there is no link at all for about two weeks. A collaboration that waits on a center does not work there. One that works there works anywhere.

The national examples were always the point. A village whose phones come online once a day is a planet with a long light delay. A district hospital whose connection drops every afternoon is in conjunction until evening. A family with a daughter abroad syncs across time zones the way planets sync across light minutes. And a country's clinics, labs and ministry are planets with their own records and their own clocks.

The national example here is a work exchange: providers and consumers trading service agreements, with proof that a contract was fulfilled, and a meta group in each community reviewing its roadmap. Read through the sixth section, each piece is a record. An agreement is a row both parties sign. A fulfilment is a row the consumer co-signs, which is the proof of work, with no mining involved. Reputation is the trail of those co-signed rows, each traceable to who signed it, with no score attached to anyone. Every party keeps its own log, and the exchange is the set of sessions between them.

My paper has a result that belongs to this section and that I did not expect when I drew the matrix. With finitely many units, a fair schedule brings the whole network to rest. With unboundedly many, every unit's log still settles on its part of the least fixed point, and the network as a whole may never fall quiet:

```lean
theorem no_global_quiescence :
    ∃ (N : LogNet ℕ Unit) (hbox : ∀ u, MonotoneBox (N.Out u))
      (hP : ∀ w u, Monotone (N.pairs w u)) (σ : ℕ → LogNet.Ev ℕ Unit),
      (∀ u, N.Out u (N.L0 u) = ∅) ∧ N.Fair σ ∧ ∀ n, N.logs σ n ≠ N.least hbox hP
```

That is the right shape for a civilization of planets and for a nation of villages. Every party reaches its answer; no moment exists at which everyone has. A design that needs such a moment, a global snapshot or a last write, has assumed a center the terrain does not have.

# 8\. Spoken and Written Lang

We will take a step back and examine the core constructors of our abstractions. We will study spoken and written language structures describing the aforementioned concepts and knowledge base.

The core constructors are few. A row is a flat dictionary, signed by whoever wrote it, and everything it relates to is named by an incidence: a role, a target, and the kind of thing the target is, which is one of four. An `entry` is another row, a `key` is a party, a `blob` is a file named by its content, and an `origin` is something that lives in a foreign system. Nothing nests. A reply names the post it answers; a reading names the photograph it reads. [Language Understanding](https://risav.dev/matrix-language) builds these from the first two rows of the matrix.

Speech and writing sit on either side of that constructor. Speech happens once, in a room or on a call, and whoever heard it carries it from there. Nothing in a collaborative system records speech as speech; it becomes a record only when someone writes it down, and then it is written language like any other. Written language is the signed row: it stays, it leaves home, and it can be read by people who were never in the room. Derrida's example in "Signature Event Context" is the signature, the mark that is supposed to tie a text to the one person who made it and has to be repeatable to work at all. A row carries the key of whoever wrote it and the key signs the row, so writing can travel as far as the network reaches and still find its way back to its writer.

# 9\. Shared and Heard Lang

We will continue 8 with a shifted focus towards how language is intensionally and extensionally shared and heard. Essentially we take a sharp and brief look at understanding of understanding itself.

Shared language is a row addressed to an audience, and the audience has both readings the heading asks for. Intensionally, the audience is a description: a key for "my family" or "the clinic's care team", whose membership is itself a set of signed records. Extensionally, it is the set of parties who actually hold a copy. The first is decided by whoever writes; the second grows as sessions run, and the two meet when every member has synced.

Heard language is what arrives in a reader's own copy and gets read there, and it is the side software usually gets wrong. A feed is the reader's side of sharing, and over signed rows it takes one query over the reader's own index of incidences:

```ts
// feed.ts
export interface IncidenceIndex {
  /** Every row that names `to` in one of `roles`. */
  naming(to: string, roles: readonly string[]): Promise<readonly { entryId: string; role: string }[]>;
  /** Every incidence one row has. */
  incidencesOf(entryId: string): Promise<readonly Incidence[]>;
}

/** Every row addressed to me or to a circle I am in, each once, newest first, with its author. */
export async function feedOf(index: IncidenceIndex, me: string, circles: readonly string[] = []) {
  const named = await Promise.all([me, ...circles].map((unit) => index.naming(unit, ['audience'])));
  const ids = [...new Set(named.flat().map(({ entryId }) => entryId))];
  const items = await Promise.all(
    ids.map(async (entryId) => ({ entryId, author: (await index.incidencesOf(entryId)).find((ref) => ref.role === 'author') })),
  );
  return items
    .flatMap(({ entryId, author }) => (author === undefined ? [] : [{ entryId, author: author.to }]))
    .sort((a, b) => (a.entryId < b.entryId ? 1 : a.entryId > b.entryId ? -1 : 0)); // ids carry their time
}
```

There is no table of posts here and no server that composes the feed. A row with no author in the index is left out, since a sentence with nobody behind it is noise. And the order is time; a feed that ranks has started deciding what I hear.

Understanding of understanding has a plain form here too. The matrix defines understanding as being able to solve a cluster of problems in context. A party understands its own understanding when it can say, for each derived fact, which records it rests on and who signed them, which is what the provenance calculus of the second section gives it. A reader that can answer "why do you believe this?" in records has looked at its own understanding, sharply and briefly.

# X. Internal Lang and Lang

We will continue 9 with a further shifted focus towards internal language systems and the capacity for an externally shared language. We will look unbiasedly at both Chomsky's Universal Grammar and Deutscher's Universal Relativism.

Chomsky's *Knowledge of Language* (1986) separates two objects. E-language is external: the utterances, the texts, everything that can be collected. I-language is internal, individual and intensional: the grammar a speaker has, which generates whatever the speaker can say. Chomsky took the I-language to be the real object of study, and universal grammar to be its initial state, shared by every child before any language arrives.

Guy Deutscher's *Through the Language Glass* (2010) pulls the other way, carefully. His best example is Guugu Yimithirr, whose speakers locate things by the compass, north of the cup and south of the tree, where English speakers say left and right; to speak it at all, you have to keep track of north. Deutscher builds on what he calls the Boas-Jakobson principle. Every language can say anything, and each one makes you say some things, and over a lifetime the things a language obliges you to say shape what you attend to.

A collaborative system needs both, and puts each where it belongs. Every party has an internal language: its olog, what its records mean to it, which nobody else can inspect. What travels between parties is external language: signed rows. Between the two sits a vocabulary of roles, closed in two layers. A small core is shared by every party, the universal grammar of the substrate. Each domain then registers the roles it is obliged to convey, its own relativism, and the union is closed: a role nobody registered is refused, and so is a role that two domains want to mean two things by.

```ts
// roles.ts
export const CORE_ROLES = [
  'supersedes', 'retracts', 'attachment', 'origin', 'subject',
  'signer', 'peer', 'holder', 'operator', 'reads', 'request',
] as const;

const owners = new Map<string, string>(CORE_ROLES.map((role) => [role, 'core']));

/** Adds a domain's roles. The same roles again from the same domain change nothing. */
export function registerRoles(domain: string, roles: readonly string[]): void {
  if (domain === 'core') throw new Error('the core registers its own roles');
  for (const role of roles) {
    if (!/^[a-z][a-z_]{0,39}$/.test(role)) throw new Error(`\`${role}\` is not a role name`);
    const owner = owners.get(role);
    if (owner !== undefined && owner !== domain)
      throw new Error(`the role \`${role}\` is already ${owner}'s; ${domain} cannot register it`);
  }
  for (const role of roles) owners.set(role, domain);
}

export const isRole = (role: string): boolean => owners.has(role);
```

Two meanings for one label is the drift a closed vocabulary exists to prevent. A posts domain registers `author`, `audience` and `answers`; a health domain registers its own; neither can take the other's words. Chomsky's core and Deutscher's obligations sit in one table.

The capacity for an externally shared language is the last piece. Each party's olog is its internal language, and its log is its external language, the part that leaves home. Between external languages grows an ontolog, a set of declared equivalences, each carrying its round-trip law: export a record into the other vocabulary, import it back, and the record we started with comes back unchanged. A lab's "result" and a clinic's "report" become the same thing only when both have signed that they are, one co-signed addition at a time. Chomsky's internal grammar stays inside each party where nobody else can reach it, and whatever crosses between parties can be taken back to whoever said it.

# 11\. Sink and Link

Certain nodes in our directed graphs and networks are sources or sinks or both. The edge line or n-D enclosure is known as a link and it may be directional and/or contextual.

In a network of signed records the words define each other. A source is the party that authored a row. A sink is anything that keeps rows it did not author: a relay that carries mail for many groups and belongs to none of them, a backup that holds everyone's records and sits in no one's circle, a directory that lists keys it did not make. A party is both, a source for its own rows and a sink for everyone else's. A sink receives, keeps and serves, and it never becomes a source: when what a sink holds disagrees with where it came from, the source wins. A platform that holds everyone's records and starts answering for them is a sink that has made itself a source, which is the one move this section forbids.

A link is a standing pairing between two parties, the wiring along which their mailboxes run. It is directional, because what Asha shares with her clinic and what her clinic shares with her are two different shares, and contextual, because each direction applies its own view: the clinic might receive her readings as bands while she receives its notes in full. The n-D enclosure of the heading is the hyperedge, a row that joins more than two parties at once.

Links have a law of their own, and my paper proves it as gluing. Each party holds a log inside its audience. If any two logs agree on the records both are entitled to, the logs are the restrictions of one record set, and that set is their union; a view computed from a party's log is the view of the whole, restricted to that party.

```lean
/-- The sheaf condition for record sets on the cover `A`: a family of logs, each inside its
audience, agrees on overlaps exactly when it is the family of restrictions of one record set
inside the union of the audiences. -/
theorem sheaf_condition (A L : ι → Pred R) :
    ((∀ i r, L i r → A i r) ∧ Agree A L) ↔
      ∃ X : Pred R, (∀ r, X r → ∃ i, A i r) ∧ ∀ i, restrict (A i) X = L i
```

No party ever holds the whole. The whole exists anyway, as the thing every party's part is a part of.

This is the shadow set this post opened with. Each party's log is a shadow of the whole, cast in the direction of its audience. We name the shadows, the logs and the views, and never the structure itself, which nobody holds; and with shadows from enough directions the silhouette is fixed, which is what the gluing law says.

Language has sinks too. A sink there is a word everyone uses and no one owns, the way "result" is used by every lab and clinic. The shared terms of an ontolog are sinks: they gather meanings from many parties and belong to none of them.

# 12\. Source and Course

After looking at sinks and links, we focus ourselves on sources. The rest of the courses will be about sources and actors prevailing in such a meta-platform for mathematics, politics, economics, physics and engineering.

A source is where a row starts, and an actor is the box at a source: a small program with a state, an inbox and an outbox, which on each input returns a new state and whatever should leave. A course is the route a row takes from its source, along links, through the views each link applies, into sinks and other logs.

Bridges are where courses leave the network. A bridge connects a foreign protocol, a lab's export folder or a federated network, through three parts: an inbox that yields whatever arrives as untrusted input, a codec that translates it, and an outbox that signs what the codec made. The codec is pure. It does not sign, send, remember or look anything up, and it has exactly three answers, the `Decoded` type of the first section:

```ts
// codec.ts
export interface Codec<Foreign> {
  decode(item: Received<Foreign>): Decoded; // write, defer or refuse
}
```

`defer` covers the record that arrives before what it depends on, a reply before its post or a lab result before its visit: keep it, and retry it on the next run. Every row the codec writes names its origin, `<protocol>:<foreign id>`, so a bridged row can always be taken back to where it came from, and the bridge's outbox signs under its own key, so a reader can tell a bridged row from one a person wrote.

The courses are the matrix I drew in 2014 and the posts that walk it: [The Matrix, Then and Now](https://risav.dev/matrix), then one post per column, [Language Understanding](https://risav.dev/matrix-language), [Unified Computations](https://risav.dev/matrix-computation) and [Eyes, Minds: The Big Picture](https://risav.dev/matrix-minds). The meta-platform is smaller than the word suggests: parties with keys, logs that only grow, and links between them, for mathematics and for everything else. For politics, [How P2P E-Voting fixes E-Voting](https://risav.dev/how-p2p-e-voting-fixes-e-voting-i) puts votes on the same kind of records. For economics, the work exchange of the seventh section is the example: agreements both parties sign, and fulfilments the consumer co-signs.

## Readings

- Andrei Kolmogorov, "Zur Deutung der intuitionistischen Logik", *Mathematische Zeitschrift* 35 (1932).
- William Howard, "The formulae-as-types notion of construction" (written 1969, published 1980).
- Haskell Curry and Robert Feys, *Combinatory Logic*, volume I (1958).
- Gerhard Gentzen, "Untersuchungen über das logische Schließen" (1935).
- Joachim Lambek and Philip Scott, *Introduction to Higher Order Categorical Logic* (1986).
- Jean-Yves Girard, "Linear Logic", *Theoretical Computer Science* 50 (1987).
- Philip Wadler, "Propositions as Types", *Communications of the ACM* 58 (2015).
- Conor McBride, "I Got Plenty o' Nuttin'" (2016); Robert Atkey, "Syntax and Semantics of Quantitative Type Theory" (2018); Edwin Brady, "Idris 2: Quantitative Type Theory in Practice" (2021).
- The Univalent Foundations Program, *Homotopy Type Theory: Univalent Foundations of Mathematics* (2013).
- Nelson Niu and David Spivak, *Polynomial Functors: A Mathematical Theory of Interaction* (2023).
- Alfred Tarski, "A lattice-theoretical fixpoint theorem and its applications", *Pacific Journal of Mathematics* 5 (1955).
- Serge Abiteboul, Richard Hull and Victor Vianu, *Foundations of Databases* (1995).
- Tom Ameloot, Frank Neven and Jan Van den Bussche, "Relational Transducers for Declarative Networking" (2011).
- Todd Green, Grigoris Karvounarakis and Val Tannen, "Provenance Semirings" (2007).
- William Rowan Hamilton, "On Quaternions; or on a new System of Imaginaries in Algebra", *Philosophical Magazine* (1844).
- Noam Chomsky, *Knowledge of Language: Its Nature, Origin, and Use* (1986).
- Guy Deutscher, *Through the Language Glass: Why the World Looks Different in Other Languages* (2010).
- Jacques Derrida, "Signature Event Context" (1972).
- David Spivak and Robert Kent, "Ologs: A Categorical Framework for Knowledge Representation" (2012).
- Risav Karna, [Collaboration Is Composition](https://zenodo.org/records/24026645) (2026), [MAP IV: Mathematics as a Language](https://risav.dev/map-iv-mathematics-as-a-language-i) (2020) and [Mountains & Software: Similar Peaks](https://risav.dev/mountains-software-up-similar-peaks) (2024).