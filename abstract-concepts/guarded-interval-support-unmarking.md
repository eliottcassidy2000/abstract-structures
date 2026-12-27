# Guarded interval-support unmarking

**Object:** an exact interval intersection representation: one marked directed odd cycle for every named interval of length 2,...,k on n sites. Two cycles intersect iff their intervals do. Cycle lengths need not equal macro-lengths.

**Preserved data:** disjoint marked packings are literally interval tilings; their ordinary generating function is the k-nacci renewal, including genuine double poles at exceptional couplings. A separate three-vertex-per-site Hamilton word compiler and two-vertex spine cycle compiler preserve this law under an explicit allowed-arc mask.

**Guard:** two exterior dimers force any mark whose support is contained in an interior block's union of supports to have its named interval contained in the block. A cycle extending out would intersect an exterior dimer that is physically disjoint from the whole union. Consequently a triangle inside a long marked dimer cannot be another mark. Three adjacent triangle dimers instead force a single-site junction and both an extra triangle and five-cycle; only one can be the length-three mark. Thus every interior four-site block supplies a new nonmarked cycle, independently of arbitrary mark lengths.

**Lost datum and failure:** forgetting the mark mask includes these extra cycles. On disjoint aligned blocks they compose injectively with baseline tilings. The transfer lifts from M^4 to M^4+xE_00, with strictly larger Perron root for x>0. At x=2 it is a rigorous lower bound on the actual Hamilton count, not an exact completion formula. The obstruction is extensive, not a small-order coincidence.

**Cross-topic bridge:** local guarded support containment distinguishes a new witness from a longer marked witness. In a Collatz gate or Gilbreath overlap model an analogous guard would need to be proved for actual positive inputs / consecutive primes; a finite alphabet by itself is not such a theorem. No claim on those conjectures.

**Sources:** [physical compilers](https://github.com/eliottcassidy2000/math/commit/487440876d03015a756a148d7c0bd749e3f7a120), [all-support unmarking gap proof and exhaustive five-site local check](https://github.com/eliottcassidy2000/math/commit/621f2286dd7053217685c27fa1bce9820189fa11), [March dimension axis](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/07-reflections/the-dimension-axis.md), [unique-cut carrier](https://github.com/eliottcassidy2000/each-problem/commit/f64abcad6892b8a0b3fcc8ec7311c4da0b19fea5).

**Next test:** optimize the infimum of the completion growth rate over all exact interval-support representations. The Perron lift is not known sharp; the full unmarked growth for particular carriers can be larger.
