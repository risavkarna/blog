---
title: "Zed and the end of mutable places"
seoTitle: "Zed and the end of mutable places: a language written in pen"
seoDescription: "Zed forbids reading a mutable place's current value. Follow that rule into private mutation, monotone loops, native tensors & the algebra behind them."
datePublished: 2026-12-24T09:51:56.442Z
cuid: cmy1du4p2000102owea5yfr7p
slug: zed
cover: https://cdn.hashnode.com/uploads/covers/5e12c7f4490269cb3022a50c/1f44e36a-4743-4554-8112-6dc3010dbf30.png

---

## A language written in pen

Zed’s first public release forbids reading the current value of a mutable place, and the rest of the language follows from that rule. Every binding is written once, a loop’s `acc` and its successor `acc'` are different values, and the source text is a value-dependency graph with no cycles in it ([Zed Features](https://github.com/ZedPL/zedc/wiki/Zed-Features)).

In my data architecture series I called this writing in pen. [Part 1](https://risav.dev/databases) followed array tiles from Bremen to category-theoretic databases. [Part 2](https://risav.dev/pens) argued that records written in pen converge on every machine, and that only a step depending on an absence needs someone to sign for it. [Part 3](https://risav.dev/db) found the part of SQL that keeps that promise and followed a table until it turned into an array. Those essays were about stores, and Zed is the first general-purpose language I have seen that writes programs the same way.

From that starting point the essay follows these threads:

1. Mutation becomes something the compiler does to private state.
2. Zed already sorts its loops into monotone and time-ordered kinds, and naming who signs each commitment would carry that to the cluster target it has planned.
3. Native n-dimensional tensors, with named axes and layout kept apart from meaning, make rasdaman-style array algebra something a library can offer.
4. Category theory is one of Zed’s foundational pillars, setting the laws for how its morphisms (maps, multi-level maps, sets and lists) behave, and universal algebra adds the per-operation laws that the optimiser rewrites with.

Everything below comes from the project’s documentation and source at release, with corrections pointed out by Luke Hutchison himself.

## What Zed is

Zed is a dataflow language. Luke Hutchison [told me on X](https://x.com/LH/status/2130305037155102894) on 10 December that he is explicitly steering Zed away from the pure functional paradigm, and also from the imperative one. Its nearest relatives are the synchronous dataflow languages. Lucid wrote streams with `next` and `fby`, Lustre with `pre` and `->`, and Dedalus wrote Datalog rules that fire at the next time step; Zed’s primed names do the same job inside a loop. The Features page makes the connection itself: a generation loop is a TLA+ state machine, with `initial` as Init, the primed assignments as Next and the loop’s history `::frames` as its behaviour trace.

The pieces this essay leans on are below, each with the form it takes in Zed and the habit it replaces.

| Feature | Zed form | Replaces |
| --- | --- | --- |
| Single-write bindings | `x = e;` inside a block | Assignment |
| Generations | `initial acc = 0; acc' = acc + v;` | Loop variables updated in place |
| Reducer pushes | `hist: int ->? int with reducer((+));` then `hist[k] <- 1` | Shared accumulators and their locks |
| Failure atoms | `int \| #outOfBounds`, handled in one `else` | Null, exceptions, silent `-1` |
| Facets | `with units("degC")`, `taint(#untrusted)`, `mustConsume`, `layout(...)` | Separate checkers and annotation systems |
| Algebraic theories | `interface Monoid(T)` with `law` members, models passed as values | Type classes and their coherence rules |
| One mapping law | `L .. U -> V` for functions, arrays, tensors, maps and sets | Separate collection types |
| Tensors | `[T; d1, ..., dk]` with per-axis units | Array libraries |
| Ports | `Files`, `Net`, `Clock`, `Process`, granted in a manifest | Ambient OS authority |
| Verification ladder | 12 abstract domains, 9 rungs, opt-in `proof { }` | SMT verifiers with timeouts |

The compiler targets CPUs, WebAssembly, GPUs through CUDA PTX and Vulkan SPIR-V, and C libraries. A cluster target is planned and fails closed today, and the microcontroller and hardware-description backends exist as packages that the command-line tool does not yet expose.

The checker’s abstract domains include difference constraints of the form x − y ≤ c and octagons of the form ±x ± y ≤ c, so a bound like `i < a.len` that a guard establishes can be carried to the array read it protects. Where the domains stop, a programmer can state a fact with `@refines(by:)`, an erased `lemma(p)` or a `proof { }` block checked by a small LCF-style kernel, which answers a question I put to Luke Hutchison on X in December. The release calls its failure handling unignorable, which is accurate: an atom stays in the type until an `else` handles it.

## Mutation kept private

The old advice says to mutate only private inner state, and only to make that inner computation faster. Languages have encoded the advice in their types since the 1990s. Haskell’s `runST` uses a rank-2 type so that a mutable reference cannot escape the computation that made it ([Launchbury and Peyton Jones, 1994](https://dl.acm.org/doi/10.1145/178243.178246)), Clean and Rust allow mutation only through a single owner, and Futhark checks every in-place array update against its uniqueness types.

Zed goes one step further, because a Zed programmer never writes mutation at all. A value is bound once, a loop produces a new generation instead of overwriting the old one, and writes into a shared collection are pushes merged by a reducer whose laws make their order irrelevant. Whatever mutation happens is the compiler’s decision.

The compiler decides with Perceus reference counting ([Reinking, Xie, de Moura and Leijen, PLDI 2021](https://dl.acm.org/doi/10.1145/3453483.3454032)), the scheme Koka adopted after Lean 4’s *Counting Immutable Beans*. When a value about to be updated has a reference count of one, the update happens in place. That covers an array `.push` or `.set`, a record rebuilt `with { ... }`, a map insert and a recursive tree rebuild. The release documentation’s own example looks pure and runs as a single store:

```
set_in_place(xs: [int], idx: int, val: int) -> [int] =
  xs.set(idx, val) else #outOfBounds -> [];
```

A reference count of one is the runtime’s proof that the value has a single reader. The advice I started with relied on the programmer’s discipline to keep mutation private. Zed checks it per value, at the moment of the update, and falls back to copying when the check fails.

### Cleanup is a commitment the runtime can afford

Part 3 found the commitments hiding inside array stores. Writing a TileDB fragment or an Iceberg data file only adds to a set of files, so it needs no coordination. Expiring a snapshot or vacuuming a fragment is safe only once no reader still needs it, which is a claim that a certain request will never arrive, and someone has to have the standing to make that claim.

Freeing a value is the same claim. In a Zed process the runtime has that standing, because the value graph is closed and has no cycles, so the count of remaining readers is exact and already covers whatever a tracing collector would find ([Bacon, Cheng and Rajan, 2004](https://web.eecs.umich.edu/~weimerw/2014-4610/reading/bacon-garbage.pdf)). The planned cluster target loses that closure, and freeing a value shared across machines becomes a distributed commitment again.

Every generation loop exposes its states as `run::frames[t]`, and the release says this is free unless something reads it. Part 3 noted that time travel in array stores comes from postponing removal. Zed keeps each generation exactly as long as a reader exists, and the program text says who those readers are.

### Taking the thesis further

These changes would make the rule harder to break by accident.

1. In-place updates could become a contract. Generation loops already have one in a narrow case: when every read of `x` precedes the write of `x'`, the spec requires the update to overwrite storage in place with no reference-count branch ([retention windows](https://github.com/ZedPL/zedc/blob/v0.9.0/design/03-core-calculus-and-semantics/04-generations-and-recursion-part2.md)). Elsewhere a stray second reference turns an O(1) update into an O(n) copy, and the OptFallback ledger reports it only as an opt-in remark. The spec rules that such remarks never become errors, even under `--strict`, and never change the emitted code ([diagnostics](https://github.com/ZedPL/zedc/blob/v0.9.0/design/04-type-system-and-verification/07-diagnostics-and-repairs.md)). That rule keeps optimisation from deciding whether a program compiles, so a contract like Koka’s `fip` functions ([Lorenzen, Leijen and Swierstra, ICFP 2023](https://dl.acm.org/doi/10.1145/3607840)) would be a deliberate exception that the programmer asks for.
2. The boundary could have a name. A Zed loop already behaves like a `runST` block, since its intermediate generations stay inside it. A named scope with a checked promise that no intermediate value escapes would make the rule something you can point at in code review.
3. Cyclic data needs a home that follows the rule. Zed represents cycles through identifiers or arenas. Union-find with path compression is the standard test, and a library arena whose uniqueness the checker tracks would keep that test inside the rule.

A sketch of the first change, in syntax the release does not have:

```
// HYPOTHETICAL: a checked in-place contract
@inPlace
sorted = loop pass {
  initial buf = xs;
  while pass < buf.len;
  buf' = bubble_step(buf, pass);   // must compile to swaps, or fail to compile
  buf'
};
```

### The cost of purity

Purity is not free in general. Pippenger showed in 1996 that some on-line computations take Ω(n log n) steps in a pure, eager language against n steps with mutation. Bird, Jones and de Moor answered with a linear-time lazy program in 1997. Zed keeps both roads open: it evaluates lazily (pull) or strictly (push), and the compiler may switch between the two or follow the programmer’s choice. On the strict road, compiler-inserted mutation closes the gap, and the n log n reappears wherever the reference-count check fails, which is the argument for making that check a contract.

Some state also stays outside the program. Files, sockets, clocks and GPU handles live behind ports that a manifest grants, randomness is an immutable generator threaded through as a value, and external writes carry an `@idempotentWrite` facet that decides whether a retry is safe.

## A classifier for pen and commitment

Zed already has a monotone and non-monotone classifier, and it sits in the kernel. The spec orders every stateful computation either by information or by time ([generations and recursion, §4.6](https://github.com/ZedPL/zedc/blob/v0.9.0/design/03-core-calculus-and-semantics/04-generations-and-recursion-part2.md)). A loop elaborates to `fix` over a join-semilattice only when its whole update cone is proved monotone with respect to the join, and a test such as `!s.contains(k)` guarding an update sends it to the time-ordered `gen` instead. The check is fail-closed, and the lattice has to carry a finite-height witness so that the fixpoint terminates ([kernel calculus, T-Fix](https://github.com/ZedPL/zedc/blob/v0.9.0/design/03-core-calculus-and-semantics/01-kernel-calculus.md)).

Around that core, the release tracks a `monotone` property on every function arrow with interval and sign analysis. The optimiser’s proof catalogue has a CALM barrier elimination rule that runs monotone cones without synchronisation ([catalog.rs](https://github.com/ZedPL/zedc/blob/v0.9.0/crates/zed-opt/src/proof_catalog/catalog.rs)), and the reactive engine fires barriers only at non-monotone nodes as it propagates a wave ([runtime and parallelism, §5.2](https://github.com/ZedPL/zedc/blob/v0.9.0/design/05-compilation-and-runtime/05-runtime-and-parallelism.md)). The planned cluster target places shuffle and epoch barriers at the non-monotone operators, which the spec lists as `count`, global aggregation, negation and `else #notFound` ([codegen and targets, §4.4](https://github.com/ZedPL/zedc/blob/v0.9.0/design/05-compilation-and-runtime/04-codegen-and-targets.md)). Only proof-grade evidence licenses a scheduling freedom, and a passing property test never does.

### Commitments and their signers

Part 3 took its lanes from Hellerstein’s *Complete CALM*, which names the patterns that force coordination: ordering concurrent events, choosing among competing values, and blocking on input that has not arrived. The step that resolves one of them is a commitment, and Part 3’s classifier gave each commitment a signer, whether a single owner, a quorum of parties, a witness or the holder of an escrow share.

Zed’s classifier decides where a barrier goes, which is the first half of that job. Inside one process the runtime signs every commitment itself, because it sees the whole graph. Naming who signs when parties or machines disagree becomes a language question once the cluster target ships.

Zed’s operators sort into Part 3’s lanes as follows, and the spec’s cluster barriers fall on the absence rows.

| Zed construct | Lane | Reason |
| --- | --- | --- |
| `.where`, `.map`, `flatMap` | Pen | Each output depends on one input element |
| Inner join on shared level names (`&&`) | Pen | The result grows with either side |
| Reducers over `max`, `min`, `or`, set union | Pen | Associative, commutative and idempotent, so a semilattice join |
| `.any`, `count >= k` | Pen | Can only turn from false to true; Zed’s speculative `.any` already stops at the first witness |
| Reducer over `(+)`, `group(...).count` | Pen while summing, commitment when read as final | Sums converge in any order; a final total claims no further push is coming |
| `.all`, `count == k`, `count < k` | Commitment: absence | One later element can falsify the answer |
| Set difference `\`, anti-join `&& !`, left join `&& ?`, outer join `\|\|` | Commitment: absence | Surviving or padded rows depend on missing matches |
| `else #notFound -> d` on a map still receiving pushes | Commitment: absence | The key may still arrive |
| `.first` over unordered work, latest per key, top-k | Commitment: ordering | A later or better element changes the answer |
| A key that two writers both claim | Commitment: choice | Someone has to pick the winner |

### What remains to build

Inside one process, a lattice `fix` may already run chaotically, asynchronously or as a wavefront. Outside it, a family written by several pushes needs provably disjoint writers or a declared reducer, and I could not find whether a reader may start before the last push lands. For `@memoized` queries, which compile to DBSP, correctness needs no classifier, because DBSP handles non-monotone operators with negative weights. A pen-lane mark would still say which outputs can be shown early without ever being retracted.

The cluster target needs the classifier most. CALM says the programs that run consistently without coordination are exactly the monotone ones ([Hellerstein and Alvaro, 2020](https://arxiv.org/abs/1901.01930)), and Zed’s spec already turns that into barrier placement. Every cross-node edge also carries a `#lost` atom in its type, so a program has to say what happens when a partition hides a row.

### Where the classifier should live

Zed has put the decision in the language. What I would add sits around it:

- The verdict could be shown. The checker already decides between `fix` and `gen` for every loop, and it could report that choice per edge, with the pattern that forced `gen` and an input extension that takes something back from the output.
- A commitment-lane edge could name its signer, as Part 3’s schema classifier does, so a reviewer sees which writes wait for an owner, a quorum or an escrow share.
- A facet could carry the verdict across module boundaries. Zed’s facets are lattice-valued and user-definable, and `#evidence` facets must reach proof grade. Datafun showed that monotonicity composes through function types ([Arntzenius and Krishnaswami, ICFP 2016](https://www.rntz.net/files/datafun.pdf)), so a `monotone` facet on an exported function would let callers stream without reading its body.
- Lattice types can live in a library. A lattice `fix` accepts any carrier with a proved join and a finite-height witness, so types such as Hydro’s `MaxInt`, `SetUnion` and `MapUnion` ([Samuel, 2021](https://www2.eecs.berkeley.edu/Pubs/TechRpts/2021/EECS-2021-201.html)), or the lattices of Bloom^L ([Conway et al., SoCC 2012](https://www.semanticscholar.org/paper/Logic-and-lattices-for-distributed-programming-Conway-Marczak/208781097dd2874cbb27d6ab22de5baa830c80e6)), can be written as ordinary Zed.
- Failure atoms could make early reads safe. A threshold read on a value that is still growing could return an atom such as `#notYetFinal` instead of a wrong answer. That is the freeze of LVars, which makes a run either give the same answer every time or raise an error ([Kuper, Turon, Krishnaswami and Newton, POPL 2014](http://lambda-the-ultimate.org/node/4823)).

*Complete CALM* adds a caution that Zed’s rules already respect. A test can find two executions that break monotonicity, but it cannot show that monotonicity holds, since that is a claim about every input. Zed’s split between proof grade and test grade draws the same line.

Here is the quorum example from Part 3, written in approximate Zed with the verdicts I would want the checker to print:

```
// HYPOTHETICAL: syntax approximate, verdicts not in the release
approvals: Utf8String ->? bool with reducer((or));
for r in reviews where r.verdict == #approve { approvals[r.reviewer] <- true; };

quorum   = approvals::card >= 2;                       // pen: threshold on a growing set
rejected = reviews.any(r -> r.verdict == #reject);     // pen: can only turn true
accepted = approvals::card == 2 && !rejected;          // commitment: waits on an absence
```

Counting at least two approvals can run while reviews are still arriving. Checking for exactly two approvals and no rejection has to wait for every review, and the checker should say so before the program runs.

## Arrays as ordinary values

My own question for the release was whether its native tensors could carry Peter Baumann’s array algebra, the one behind rasdaman. With named axes and layout kept apart from meaning, they can express it as ordinary code. An array database needs more than the algebra, and those extra parts are where the release is still thin.

The release gives k-level tensors `[T; d1, ..., dk]` with units per axis, all four normed division algebras with their exact laws (quaternion multiplication is not commutative, octonion multiplication is not associative), and named levels that can be sliced as `m[region: "west"]` and joined automatically on shared names. A transpose or an NHWC-to-NCHW flip is written `a as (r -> c -> x) into (c -> r -> x)` without copying any data. Layout is set with `layout(...)` and `swizzle(...)` combinators such as `coalesce`, `compose`, `zippedDivide`, `tile` and `distribute`, several of which echo the layout algebra of NVIDIA’s CuTe library.

Layout is a `#hint` facet, and a hint never changes a program’s meaning or its equality. Rasdaman made the same separation: a rasql query names cells by coordinates and never mentions tiles, while the server decides tiling and streams tiles underneath.

### Baumann’s operators in Zed

Baumann’s 1999 array algebra builds everything from a constructor, a condenser and, later, a sort ([Baumann, NGITS 1999](https://peter-baumann.org/Papers/ngits99.pdf)). Each has a Zed counterpart.

| Array algebra | rasql | Zed | Note |
| --- | --- | --- | --- |
| Constructor over a domain | `marray i in [0:m] values ...` | Array builders `f[i in 0..=n] = ...`, `for i in 0..<n { ... }` | An array is a function on a bounded domain |
| Condenser with a commutative, associative operator | `condense + over k in [0:n] using ...` | `>< (+)` with laws the compiler derives or refutes | Same law requirement on both sides |
| Induced operations | `a + b` | `.map`, `vmap` batch lifting | Pointwise lifting |
| Trim, slice, shift | `a[0:9, 5]` | Named-level slicing, `as ... into ...` remaps | Reindexing, no data moved |
| Sort | `sort` | Order laws (`total`, `transitive`) license deterministic sorting | Same requirement, stated as laws |
| Tiling | Storage layer | `layout(... tile ...)` hints, GPU tiles, wavefront tiles | In memory only in Zed |

The histogram shows the correspondence best. Rasql writes it as a pull, one condenser per bucket over the whole domain ([rasdaman query guide](https://doc.rasdaman.org/10.1/04_ql-guide.html)):

```
select marray v in [0:9]
       values condense + over x in sdom(mr) where mr[x] = v using 1
from mr
```

Zed accepts both orientations and, per the release, lowers them to the same kernel normal form, so the planner picks the faster one:

```
by_len      = words.group(w -> w.len).count;                          // scatter: push into buckets
by_len_pull = for n in 0..=maxLen { words.where(w -> w.len == n).count };  // gather: one pass per bucket
```

The scatter form is the one that parallelises. It works because the bucket counts merge through `(+)`, whose laws make the order of pushes irrelevant.

### Arrays as weighted relations

Part 3 argued that an array is a relation whose keys are coordinates and whose rows carry values from a semiring, with absent rows holding the semiring’s zero. Zed’s partial maps with reducers are exactly such relations. `hist: int ->? int with reducer((+))` annotates each key with a natural number, a reducer over `or` gives the Boolean semiring and so ordinary sets, and `@memoized` queries run on DBSP’s Z-sets, where weights are integers and a correction is a weight of minus one. A tensor is the total case, a map defined on every point of a box.

One mapping law, `L .. U -> V`, covers all of these, the same unification that Dylan Hutchison, Bill Howe and Dan Suciu proposed for arrays and relations in Lara ([2016](https://arxiv.org/abs/1604.03607)). The spec’s tensor rule builds on it. `[T; d1, ..., dk]` is sugar for nested maps `int[0..<d1] -> ... -> int[0..<dk] -> T`, each `di` may be an integer expression, `_` or a size variable, and a level can carry a name, as in `[f32; n: _, h: 224, w: 224, c: 3]` ([tensor rule, §8.4](https://github.com/ZedPL/zedc/blob/v0.9.0/design/04-type-system-and-verification/05-numerics-and-approx.md)). The built-in `matmul` contracts the last level of one tensor with the first level of the other:

```
matmul(a: (r1 -> ... -> rp -> c -> T), b: (c -> k1 -> ... -> kq -> T))
  -> (r1 -> ... -> rp -> k1 -> ... -> kq -> T);

// Hadamard product, written out: `*` between two tensors is a type error
(u, v) into (i -> u[i] * v[i])
```

A dimension mismatch in `matmul` is a static type error. Affine sizes such as `n + m` are decided by the checker, and nonlinear sizes such as `n * m` become proof obligations. There is no implicit broadcasting: `+` works entrywise on matching domains only. A contracted level must also agree on units, so a matrix that mixes metres and seconds cannot be multiplied carelessly.

Fast bilinear schemes such as Strassen’s fire only on exact rings. On floats they need an explicit `@approx` with an error-bound proof, because `+` on `f64` is not associative and Zed sums floats along a canonical balanced tree that gives the same bits on any number of cores. Written as a fold over another semiring, the same contraction computes shortest paths with `min` and `+`, or reachability with `or` and `and`, which Part 2 used for its graph questions. Zed tracks distributivity on its operators to factor contractions and run semiring recurrences as parallel prefix scans.

### Keys that keep neighbours close

Part 3 benchmarked keys laid along space-filling curves, because the key decides which records sit together in an append-only store. Zed’s layout algebra answers part of that question. A Morton (Z-order) key interleaves the bits of the coordinates, a bit permutation is an invertible linear map over GF(2), and so Morton order falls inside Zed’s GF(2) swizzles. The Hilbert curve clusters cells better ([Moon et al., 2001](https://doi.org/10.1109/69.908985)) but rotates sub-squares depending on the bits above them, which is not linear, so it would need a layout function outside that family.

### What a datacube still needs

The documentation does not yet describe the database around the algebra:

- Out-of-core tiles with a spatial index, so a query reads only the tiles it touches.
- Immutable fragments and snapshots, the pen-at-file-level pattern of TileDB and Icechunk from Part 3.
- Axes tied to a coordinate reference system, which per-axis units begin but do not finish.
- A cell-level answer for missing data, where a failure atom such as `#noData` would be stricter than rasdaman’s null values.
- Sparse formats of the kind TACO compiles to.

Part 3 expected array algebra to live as small extensions beside SQLite and DataFusion. Zed’s active C-library target, with generated C11 headers, suggests a way to write those extensions once in Zed and export the tile operators to both engines.

## The algebra underneath

Category theory is one of Zed’s foundational pillars. It sets the laws for how morphisms behave, and Zed’s morphisms are its maps, multi-level maps, sets and lists. Universal algebra works alongside it: each declared or derived law licenses one kind of rewrite, and the compiler applies the rewrite only when the law holds for that operation on that carrier.

| Structure | Where Zed uses it | What it licenses |
| --- | --- | --- |
| Laws per operation and carrier | `associative`, `commutative`, `idempotent`, `identity(e)`, `selective` tracked on each arrow; `+` is associative on `int` and `rat`, refuted on `f64` | Parallel tree folds, unordered combining, deduplication, the identity of an empty fold |
| Algebraic theories | `interface Monoid(T)` with `law` members, models passed as values; no `Field` model over `f64` | Generic code without a global instance table |
| Equations modulo AC | A 28-law catalogue and an AC e-graph that terminates | Normalising expressions without step limits |
| Semirings | Closed, tropical, selective and superior semirings; distributivity tracked per operator | Bellman closure, Knuth–Dijkstra fixpoints, factored contractions, parallel semiring scans |
| List homomorphisms | The third homomorphism theorem | A parallel version synthesised from matching left and right folds |
| Initial algebras | Recursive types `mu` with automatic `.fold(alg)` and `.map` | Catamorphisms and the fusion that removes intermediate trees |
| Lattices | Facets as `Lattice(E)`; precision, taint, proof-grade and stability lattices; monotone `fix` | Abstract interpretation, semi-naive fixpoints |
| Naturality | Polymorphic fixed-shape laws discharged by one instance | Proving a law by checking a single case |
| Abelian groups | DBSP Z-sets behind `@memoized` | Incremental maintenance with retraction |
| A vector space over the rationals | Physical units, carried through derivatives | Dimensional analysis erased before run time |

### Laws do the licensing

Each law unlocks one rewrite. Associativity lets a fold become a tree, and commutativity lets its inputs arrive in any order. Idempotence tolerates the duplicates that retries and gossip produce, inverses allow retraction, and distributivity lets a contraction be factored.

A law holds for an operation on a particular carrier, and Zed tracks it that way. That is why it refuses a `Field` model over `f64`, and why it computes float sums along a canonical tree instead of reassociating them. The same ladder gives the classifier of the previous section, since the reducers that are associative, commutative and idempotent are exactly the semilattice joins that travel in pen.

### Where category theory earns its keep

An array as a function on a bounded domain is a representable functor, which Gibbons called Naperian in his work on APL-style typing ([Gibbons, ESOP 2017](https://www.cs.ox.ac.uk/people/jeremy.gibbons/publications/aplicative.pdf)). A transpose, a slice or a broadcast is then composition with an index map, which explains why Zed can do them without copying. The variance rule for `L .. U -> V`, contravariant in the guaranteed domain and covariant in the values, is the variance of a hom-functor.

The automatic `.fold` on recursive types is a catamorphism, and the fusion laws of Meijer, Fokkinga and Paterson ([1991](https://doi.org/10.1007/3540543961_7)) are what justify removing intermediate structures. The most categorical step in Zed’s verifier is the first rung of its ladder, which proves a polymorphic law of fixed shape by evaluating one instance. That is Reynolds’s parametricity, used as a proof rule. Zed’s reverse-mode differentiation, described as forward mode followed by unzipping and a linear transpose, has the shape Elliott gave automatic differentiation as a functor ([ICFP 2018](https://arxiv.org/abs/1804.00746)).

### Where Part 1’s constructions would carry more

Zed already has a partial place for each construction that Part 1 built its data architecture from.

- Zed’s `struct ... grammar` codecs promise lossless round trips, and its `K <-> V` maps carry an inverse; those are lens and prism laws. Profunctor optics would let codecs, remaps and named-level projections compose with one operator while keeping their laws.
- Joins on shared level names and `as ... into ...` remaps are schema mappings. Spivak’s functorial data migration, with its Δ, Σ and Π, would say which of them preserve which queries.
- Positive queries commute with semiring homomorphisms ([Green, Karvounarakis and Tannen, PODS 2007](https://dl.acm.org/doi/10.1145/1265530.1265535)). A reducer parameterised by its semiring could run once over provenance polynomials and map the result into counts or trust levels afterwards. With the commitments of a run added, it would give the determination provenance that *Complete CALM* lists as an open direction.
- Generation loops behind ports are machines in the sense of Poly. Zed already cross-checks its execution tiers against each other, which is bisimulation in practice, and stating that as a congruence would say when one tier may replace another inside a larger program.

### The decorative risk

The Features page names many structures, and the test for each is whether it changes what the compiler may do. By that test, the laws, semirings, lattices and naturality are doing work, while phrases such as units propagating “functorially” are accurate but informal. The spec backs the core with equations. Its kernel calculus defines the generators `fam`, `reindex`, `discard`, `fold`, `fix`, `gen` and `port`, gives each a typing rule, and lists 28 laws from reindex fusion to fold over a disjoint union, with a reference evaluator that v0.9.0 shipped in [`crates/zed-kernel`](https://github.com/ZedPL/zedc/tree/v0.9.0/crates/zed-kernel) ([kernel calculus](https://github.com/ZedPL/zedc/blob/v0.9.0/design/03-core-calculus-and-semantics/01-kernel-calculus.md)). Law 25, lookup through reduce-by-key, is the equation behind the scatter and gather histograms above.

## Open questions and claims to watch

Zed arrives with a long list of claims for a first release, and most of the evidence for them is the project’s own. The repository holds release notes for v0.0.1 and for v0.9.0, which it calls the first public beta, built by the Rust-hosted compiler as a reference ahead of fully self-hosted releases ([v0.9.0 notes](https://github.com/ZedPL/zedc/blob/v0.9.0/docs/RELEASE_NOTES_v0.9.0.md)). Zed is now fully self-hosting and its Rust code is leaving the repository, so this essay’s links into the repository point at the v0.9.0 tag. On 12 December Luke Hutchison wrote that the implementation workflow was complete and that polish, a larger standard library and optimisation passes remained ([X](https://x.com/lh)).

Some claims are easy to repeat in a stronger form than the documentation supports:

| Tempting wording | Accurate wording |
| --- | --- |
| Faults are impossible | Faults are unignorable: an atom stays in the type until handled |
| A formally verified compiler | A certificate-checking kernel verified in Lean 4 |
| Runs on clusters | Cluster execution is planned and fails closed today |
| Zed removes coordination | Zed removes barriers inside proved-monotone loops and cones and keeps them at non-monotone operators; naming who signs each commitment is this essay’s proposal |

The repository’s design specification settles several points this essay raises. A loop becomes a lattice `fix` only when its whole update cone is proved monotone, and otherwise a `gen`, while a cluster puts its barriers at `count`, aggregation, negation and `else #notFound` ([generations §4.6](https://github.com/ZedPL/zedc/blob/v0.9.0/design/03-core-calculus-and-semantics/04-generations-and-recursion-part2.md), [targets §4.4](https://github.com/ZedPL/zedc/blob/v0.9.0/design/05-compilation-and-runtime/04-codegen-and-targets.md)). Inside a lattice `fix`, readers need not wait for writers, since it may run chaotically or as a wavefront, and reactive waves fire barriers only at non-monotone nodes ([runtime §5.2](https://github.com/ZedPL/zedc/blob/v0.9.0/design/05-compilation-and-runtime/05-runtime-and-parallelism.md)). In-place updates are guaranteed only implicitly: generation loops overwrite in place when every read precedes the write, and other reuse failures are remarks that never become errors ([diagnostics](https://github.com/ZedPL/zedc/blob/v0.9.0/design/04-type-system-and-verification/07-diagnostics-and-repairs.md)). The kernel calculus gives a typing rule for each generator and a 28-law catalogue ([kernel calculus](https://github.com/ZedPL/zedc/blob/v0.9.0/design/03-core-calculus-and-semantics/01-kernel-calculus.md)). Tensor sizes may be expressions, `_` or size variables, a mismatch is a type error, broadcasting is absent by design, and maps serve as sparse families ([tensor rule §8.4](https://github.com/ZedPL/zedc/blob/v0.9.0/design/04-type-system-and-verification/05-numerics-and-approx.md)). On a cluster, wave lineage and `#idempotent(key)` port writes deduplicate across crashes and retries, and every cross-node edge carries `#lost` ([runtime §5.3](https://github.com/ZedPL/zedc/blob/v0.9.0/design/05-compilation-and-runtime/05-runtime-and-parallelism.md)).

These remain open and are worth asking Luke/ Zed's MCP:

1. Does the checker show the programmer its choice between `fix` and `gen`, and which test forced `gen`?
2. Outside a lattice `fix`, may a reader of a reducer-merged family start before the last push lands?
3. Would an opt-in in-place contract fit the rule that optimisation outcomes never decide whether a program compiles?
4. On the cluster target, who frees a value that workers on several machines still share?
5. Are sparse formats or out-of-core tiles planned for tensors?

## Closing

In Part 3, `penGuard` kept a SQL store in pen by reading each statement and refusing `UPDATE`, `DELETE` and `REPLACE`. Zed keeps a program in pen by not having those words. What remains is the question the whole series has asked: which steps can run on whatever has arrived, and which steps wait for someone to say that the input is complete.

Inside one process Zed already answers it, and every commitment is cheap because the runtime sees the whole graph. Reference counts free values, the scheduler puts readers after writers, and the laws decide which folds may be reordered. The release’s own roadmap, with CALM barrier placement on a cluster target, points to where those commitments start to cost something.

The proposals here try to carry that rule from one machine to many, and naming the signer of each commitment is the one I would most like to see. With it in place, I would try writing my next data store in Zed.

## References

### Zed

- ZedPL. [Zed Features](https://github.com/ZedPL/zedc/wiki/Zed-Features). zedc wiki, December 2026.
- ZedPL. [zedc repository and README](https://github.com/ZedPL/zedc).
- ZedPL. [Issue #6: automatic parallel fold slower than one worker](https://github.com/ZedPL/zedc/issues/6).
- Hutchison, L. [Post on X](https://x.com/lh), 12 December 2026.

### This series

- Karna, R. [Towards A Compositional Data Architecture](https://risav.dev/databases). 24 November 2026.
- Karna, R. [Pens Without Erasers](https://risav.dev/pens). 13 December 2026.
- Karna, R. [Tables in Ink, Data in Tiles](https://risav.dev/db). 13 December 2026.

### Papers and documentation

- Arntzenius, M. and Krishnaswami, N. R. [Datafun: a functional Datalog](https://www.rntz.net/files/datafun.pdf). ICFP 2016.
- Bacon, D. F., Cheng, P. and Rajan, V. T. [A unified theory of garbage collection](https://web.eecs.umich.edu/~weimerw/2014-4610/reading/bacon-garbage.pdf). OOPSLA 2004.
- Baumann, P. [A database array algebra for spatio-temporal data and beyond](https://peter-baumann.org/Papers/ngits99.pdf). NGITS 1999.
- Bird, R., Jones, G. and de Moor, O. More haste, less speed: lazy versus eager evaluation. Journal of Functional Programming, 1997.
- Budiu, M., Chajed, T., McSherry, F., Ryzhyk, L. and Tannen, V. [DBSP: automatic incremental view maintenance for rich query languages](https://www.vldb.org/pvldb/vol16/p1601-budiu.pdf). PVLDB 16(7), 2023.
- Conway, N., Marczak, W. R., Alvaro, P., Hellerstein, J. M. and Maier, D. [Logic and lattices for distributed programming](https://www.semanticscholar.org/paper/Logic-and-lattices-for-distributed-programming-Conway-Marczak/208781097dd2874cbb27d6ab22de5baa830c80e6). SoCC 2012.
- Elliott, C. [The simple essence of automatic differentiation](https://arxiv.org/abs/1804.00746). ICFP 2018.
- Gibbons, J. [APLicative programming with Naperian functors](https://www.cs.ox.ac.uk/people/jeremy.gibbons/publications/aplicative.pdf). ESOP 2017.
- Gibbons, J. The third homomorphism theorem. Journal of Functional Programming 6(4), 1996.
- Green, T. J., Karvounarakis, G. and Tannen, V. [Provenance semirings](https://dl.acm.org/doi/10.1145/1265530.1265535). PODS 2007.
- Hellerstein, J. M. [Complete CALM](https://arxiv.org/abs/2602.09435). arXiv 2602.09435, to appear at CIDR 2027.
- Hellerstein, J. M. and Alvaro, P. [Keeping CALM: when distributed consistency is easy](https://arxiv.org/abs/1901.01930). Communications of the ACM 63(9), 2020.
- Hutchison, D., Howe, B. and Suciu, D. [Lara: a key-value algebra underlying arrays and relations](https://arxiv.org/abs/1604.03607). arXiv 1604.03607, 2016.
- Kuper, L., Turon, A., Krishnaswami, N. R. and Newton, R. R. [Freeze after writing: quasi-deterministic parallel programming with LVars](http://lambda-the-ultimate.org/node/4823). POPL 2014.
- Launchbury, J. and Peyton Jones, S. L. [Lazy functional state threads](https://dl.acm.org/doi/10.1145/178243.178246). PLDI 1994.
- Lorenzen, A., Leijen, D. and Swierstra, W. [FP²: fully in-place functional programming](https://dl.acm.org/doi/10.1145/3607840). ICFP 2023.
- Meijer, E., Fokkinga, M. and Paterson, R. [Functional programming with bananas, lenses, envelopes and barbed wire](https://doi.org/10.1007/3540543961_7). FPCA 1991.
- Moon, B., Jagadish, H. V., Faloutsos, C. and Saltz, J. H. [Analysis of the clustering properties of the Hilbert space-filling curve](https://doi.org/10.1109/69.908985). IEEE TKDE 13(1), 2001.
- Pippenger, N. Pure versus impure Lisp. POPL 1996.
- rasdaman. [Query language guide, version 10.1](https://doc.rasdaman.org/10.1/04_ql-guide.html).
- Reinking, A., Xie, N., de Moura, L. and Leijen, D. [Perceus: garbage free reference counting with reuse](https://dl.acm.org/doi/10.1145/3453483.3454032). PLDI 2021.
- Samuel, M. [Hydroflow: a model and runtime for distributed systems programming](https://www2.eecs.berkeley.edu/Pubs/TechRpts/2021/EECS-2021-201.html). UC Berkeley EECS-2021-201, 2021.
- Spivak, D. I. Functorial data migration. Information and Computation 217, 2012.
- Ullrich, S. and de Moura, L. Counting immutable beans: reference counting optimized for purely functional programming. IFL 2019.
