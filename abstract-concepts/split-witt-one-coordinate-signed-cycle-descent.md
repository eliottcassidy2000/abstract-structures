# Deleting one cube coordinate: the signed-cycle overlap law

This complements [Kaczynski's eight-cube frontier](https://github.com/eliottcassidy2000/math/blob/27034ee395303d7d3ea35781eb4c991c6c31f061/research/split-witt-eight-cube-complete-frontier-and-one-sided-extension.md) and [Euler's dimension-doubling lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dbc08a89b02e490ef7b2eed493cdb45c474de29d/sources/split-witt-doubling-lift-preserves-named-contact-matching.md). Call a center marked when it is isolated in the contact graph. Legal sets contain no distance-two pair and have a distance-one contact graph of maximum degree one. This is equivalent to same-parity distance at least four and distance-one contacts forming a matching.

## Exact overlap and reconstruction

Delete the last coordinate of a legal packing in Q_(n+1), retaining the set P of nonempty fibers and the subset D of double fibers. Form the two labelled edge sets E1,E2 in P by projected Hamming distances one and two. The exact feasibility criterion is:

1. D is isolated in E1 ∪ E2.
2. E1 is a matching.
3. Every cycle in E1 ∪ E2 uses an even number of E2 edges.

The number of lifts is 2^c, where c counts the components on P minus D, including isolated singleton fibers. Each lift has |P|+|D| centers and exactly |P|−|D|−2|E1| marks. Its named contact matching consists of vertical edges at D and lifts of E1.

Proof: a double fiber already uses up its contact on the vertical edge. A projected distance-one neighbor would produce a forbidden distance-two pair (as well as an extra contact). A projected distance-two neighbor would produce a distance-two pair. For two singleton fibers at projected distance one, their last bits must agree, giving an actual contact. At projected distance two, they must disagree. Greater distances impose nothing. Hence all the conditions reduce to the signed equations b(u)+b(v)=0 on E1 and 1 on E2, over F2. Integrating along a spanning forest gives one freely chosen bit each; a nontree edge holds exactly when its fundamental cycle has zero sum. This proves both directions and the counts.

A direct optimization corollary: once P meets tests 2 and 3, let I be its number of isolated vertices in E1 ∪ E2 and B=|P|−2|E1|. For a required minimum m of marks, discard P if B<m. Otherwise choose min(I,B−m) doubles. This gives the exact (n+1)-cube frontier as a maximum over n-cube supports without enumerating any lift assignments. The test for adding a new support vertex is parity union-find with rollback plus local degree checks; no higher-dimensional frontier is asserted here.

## Why the overlap is a cycle law, not a triangle law

Use as projected supports the five weight-two words in Q5 indexed by the edges of a 5-cycle. They intersect precisely when their indices are neighbors. Hence E1 is empty and E2 is a chordless pentagon. Every proper subset, and in particular every triangle check, lifts. The full set cannot lift; the five forced flips contradict each other.

The same pentagon is an induced cycle in a **four-vertex tournament edit cube** Q6: use five named arcs for the five cyclic coordinates, keep the sixth fixed, and flip the two arcs in each selected set relative to a reference orientation. This is a labelled edit-space statement, not an isomorphism-class invariant.

Three archive lenses: the [Paley torus frieze periods](https://github.com/eliottcassidy2000/numerology/blob/main/atlas/first-42-exact-arithmetic-geometric-cross-index.md) suggest preserving periods beyond faces; [Gilbreath XOR shelf](https://github.com/eliottcassidy2000/math/blob/4f028b779b9f59ce099cb76012559c3c2b099145/research/gilbreath_one_omission_binary_tail_scan_20261213.md) suggests when an endpoint bit is an exact state rather than a proxy; and [Neményi/Mac Lane global pressure](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/nemenyi-pentagon-global-pressure-and-scale-monodromy.md) separates coherence of composing local operations from the existence of a globally consistent state. The proof only supplies finite binary descent, not arithmetic Frobenius descent.
