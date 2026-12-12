# Polynomial hierarchy: where the alternation is hiding

2026-12-12 · **Research target, not a resolution.** The polynomial hierarchy PH uses a constant number of alternating polynomial-size witness blocks over a polynomial-time predicate. A finite-level equality can collapse all higher levels by substituting the lower-level normal form; proving a separation for even one restricted computational model does not decide unconditional noncollapse.

## Read the proofs at their operating level

- **Quantifier-preserving reductions:** [Stockmeyer, 1976](https://doi.org/10.1016/0304-3975(76)90061-X) gives the foundational hierarchy framework. In [Stockmeyer–Meyer, §§4–5](https://people.csail.mit.edu/meyer/meyer-stockmeyer-word-probs.pdf), the integer-expression examples use one radix digit per clause, existential choices of summands, and per-digit slack without carries. This is the same literal encoding move as a positional trace read; it packs the validity tests but does not discharge the quantified search. Their one-copy reachability recursion selects a midpoint, then uses a universally guarded selector to reuse a single smaller reachability formula for both halves. This reduces duplication, not alternation.
- **Restricted separation → oracle separation:** [Rossman–Servedio–Tan's original result](https://eccc.weizmann.ac.il/report/2015/065/) and [their proof overview](https://www.cs.columbia.edu/~rocco/papers/sigact15.html) prove that PH is infinite relative to a random oracle almost surely. After freezing other oracle lengths, a bounded-alternation oracle computation becomes a small fixed-depth circuit on the live slice. Their random projections both keep the deeper Sipser target balanced and simplify a shallower competitor. The frozen input-oracle model matters; this is not an unrelativized lower bound.
- **Simulation is not separation:** [Toda](https://doi.org/10.1137/0220053) proves PH ⊆ P^#P; [Fortnow's proof](https://theoryofcomputing.org/articles/v005a007/) gives the moves in a compact form: XOR-hash isolation and parity, relativized lifting of the randomized parity simulation, then exact counting of its accepted seeds. The residue normalization in that last step is a real connection to positional readers, not a collapse inside PH.

## A fully explicit tournament-oracle negative control

The rooted phase-header basis from the [binary quartic decoder](https://github.com/eliottcassidy2000/math/commit/169b4b90039f4c5967d125212745ac1e0837a818) works for countably many labels. Fix anchors 0,1 and a leaf center. Retain both cycle signs for each pair touching the center, and one cycle sign for each other leaf pair. In a gauge with all edges out of 0, fix the center's sign toward 1 by the residual global reversal. A header pair's two signs give the relative phase of its other leaf and its arc sign. Each other retained sign then determines one new arc independently. Thus an arbitrary bit oracle can be encoded exactly into this marked tournament.

Choose a polynomial-time bijection between finite bit strings and basis slots, using binary vertex labels and ordering the slots by largest leaf. Each basis bit is a four-cycle query. Conversely any marked four-cycle sign is a product of four gauge arc signs, and each needs at most three basis bits, so general queries reduce to at most twelve original oracle bits. This establishes equivalence of the two oracle interfaces under polynomial-time oracle reductions.

Two instantiations break a tempting inference:
1. Independent fair basis bits encode a random oracle. Rossman–Servedio–Tan gives strict PH at every level relative to that oracle.
2. Basis bits equal to TQBF encode a PSPACE-complete oracle. Then P^TQBF=PSPACE=PH^TQBF, by polynomial-space simulation of the oracle and of any fixed number of polynomially bounded quantifier blocks.

The same reconstruction rule and visible invariant family therefore support both behaviors. Neither instantiation settles unrelativized PH. The missing input is a restriction on, or lower bound for, the actual uniform language represented by the marks.

**Next test:** Write the quantifiers of a finite-reader game before calling it a complexity model. For example, a polynomial-size query bank that must distinguish all pairs is an existential bank choice followed by a universal disagreement test, not automatically an alternating-depth lower bound.
