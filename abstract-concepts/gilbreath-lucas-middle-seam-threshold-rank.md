# A named middle seam in Gilbreath’s Lucas band

Read the [Lucas interval restriction and cold certificate](gilbreath-lucas-band-marked-start-sweep.md) and the [rooted-cycle observations](../concepts/rooted-cycle-observations/README.md): retaining a cut matters even when a final scalar is unchanged.

**Carrier:** cap-three apex expressed as XOR of marked equal-length interval products. **Operation:** join two sides of a cut before forgetting the absolute start labels. **Exact interface:** with k crossing intervals each side has k+1 distinct threshold profiles, and the crossing contribution is parity of max(0,u+v−k), where u and v count the demands hit by a run of ones at the cut. Full binary rank equals k plus one for each side with a nonzero interior contribution. The matrix rank, the bits to encode a threshold profile, and the size of a particular cold certificate are different quantities.

**Controls:** at depth 63,645 the named 42-site middle cut has four crossing products but the known mark at slot 6 kills them all. Zero-spaced Zeckendorf digits carry the same protocol on aligned marks, whereas products on adjacent unmarked physical digits vanish. In width two the exact fair-swap success can favor different coordinate swaps above and below bias one-half. None of these statements asserts a uniform prime cap bound or the AMM stopping deadline.

[Proof and finite examples](https://github.com/eliottcassidy2000/math/blob/2fadb155210ea19b95a322798dd16a367da429b2/research/fermat_gilbreath_middle_seam_rank_and_fair_path_swaps_20261213.md).

**Revealed marks.** After dropping zero-hit terms and removing fixed-one factors, cancel identical pairs of free prefix lengths. The residual support is a monotone bipartite forest. The exact crossing rank is its maximum matching size. [Proof and a rank-four to rank-two cancellation witness](https://github.com/eliottcassidy2000/math/blob/f64d3d31bfe6e5f86ff6ba973af7c800e9ef3f32/research/fermat_gilbreath_middle_seam_rank_and_fair_path_swaps_20261213.md#after-revealing-marks-exact-residual-crossing-rank-by-matching).
