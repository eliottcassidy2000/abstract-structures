# Attaching words as a coordinate of marked tournament refinement

**Carrier.** At depth n place a named directed triangle for every binary word of length n, using an ordered sum so that there are no mixed cyclic triples. Add a marked root and one spoke per triangle. Read only those arrows as a based graph; keep the larger tournament separately.

**Move.** A scale change agrees with the graph and the finite tournament, but may change the *attaching word*: either kill the marked loop, or replace it by the commutator of its two child loops. Mapping cylinders make these based graph maps into an ordinary topological telescope.

**Invariants and example.** Both choices have the same finite carrier spectra and zero maps on first homology. Cancellation and free-product normal form show that the second maps are injective. At depth two the marked word is a commutator of two commutators: invisible in all nilpotent groups of class at most three, but detected by the top-right entry in the five-dimensional upper unitriangular representation. The general sharp class at depth d is 2^d.

**What transfers.** Acyclicity need not rule out a nontrivial fundamental group; stagewise equality, even of named tournaments, does not identify their limit if it forgets the attaching words. The finite carrier can be placed at any limiting cyclic-triangle density in [0,1/4] by identical padding of the two towers.

**What fails.** This is an analogue of the intrinsic-versus-ambient distinction in [Alexander's horned sphere](https://pmc.ncbi.nlm.nih.gov/articles/PMC1085500/), not an embedding in three-space. A commutator word is extra data, not a complement line or an invariant of the finite reachability topology.

**Test.** Look for two compatible marked boundary fillings in the actual tournament metagraph that canonically produce different attaching words. Keep the boundary, port registration, and underlying named carriers fixed before comparing the words.

[Proof and exact nilpotent threshold](https://github.com/eliottcassidy2000/math/blob/0412643749664a8a9d49134d7a4bc6e17bbc90da/research/tournament-spectrum-alexander-horned-refinement-towers.md).
