# Tournament refinement: a vertex obstruction that cycles can repair

**Carrier.** Substitute a named tournament fiber at each coarse vertex, keeping all cross-fiber arrows equal to the old arrow. The transitive-face complex is the independence complex of the cyclic-triple hypergraph. Its collapse onto the coarse complex preserves H1; every extra binary graph cycle is a sum of fine transitive triangle boundaries supported in at most two coarse fibers.

**Symmetry gate.** A local equivariant vertex lift needs an invariant augmentation-one chain in each marked fiber. Over F₂ this means an odd orbit of the fiber stabilizer. Honest tournament symmetry always passes (the automorphism group is odd); a converse involution can fail by swapping every vertex of a fixed even fiber. The answer can change in characteristic p.

**Repair for cycles.** At the fixed coarse vertex of a converse involution, lift paired incident edges to two exchanged fiber vertices. Their degree parities are equal; the internal edge between them corrects both without changing the coarse cycle. Averaging this corrected section over the odd automorphism subgroup preserves it and gives full marked symmetry. Thus failure of a carried degree-zero lift does not imply failure to retain the old cycle register.

**Higher detail.** The support of nontrivial fiber homology is a named coarse face; its contribution is weighted by that face's link. Contractible fibers add no homology, while directed triangle fibers can add classes in degree two and above.

**Source.** [Proof, replay and March–December hypergraph archive map](https://github.com/eliottcassidy2000/math/blob/a15a19f14e1b03eb340363a09ce10d5e30b08c61/research/tournament-transitive-face-refinement-split-and-odd-orbit-test.md). Related: [change of size](../concepts/rooted-size-change/README.md) and [marked arithmetic holonomy](https://github.com/eliottcassidy2000/math/blob/ffe7ecdc1e84a9b2a15175f643e00cde8efbd7b1/research/shtuka-hypergraph-odd-cycle-blind-integral-holonomy.md). This is an exact binary cycle construction, not a Frobenius descent map.
