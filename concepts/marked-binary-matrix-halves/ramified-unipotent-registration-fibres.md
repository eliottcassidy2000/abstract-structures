# Registered spectra at a size-dividing prime

[Proof and exhaustive replays](https://github.com/eliottcassidy2000/math/blob/25436e7d06c7a7c303b09f44d2d5f38af7b5f7a4/research/tournament_registered_spectra_ramified_unipotent_fibers.md). If p divides the board size and the total entry sum is a unit, equal registered characteristic polynomials mean exactly conjugacy by I+tJ, where J is the all-ones matrix. Modulo p this is genuinely unipotent. The first two coefficients on an integral anchor basis of 1+(n−1)² permutations suffice, including in characteristic two. Higher local precision follows by successive tangent corrections; a single calibrated row-sum read recovers the gauge parameter.

This is a different boundary from the split constant/zero-sum story. Over F₂ the odd-total binary boards occur in pairs, but the same two boards need not have equal integral spectra. The unit-total stratum is essential to this proof; no global descent is claimed.

## Zero-total strata

[Complete residue-field classification and replay](https://github.com/eliottcassidy2000/math/blob/64fec9cd84ff0d9239101f8e3ce9d8e68b854de3/research/tournament_registered_spectra_complete_size_prime_fibres.md). With both margins nonconstant, exactly the unipotent gauge remains, but the third coefficient is essential at zero total: the first two leave an extra scalar J. The classification still lifts through every local precision when both margins remain nonconstant modulo the uniformizer. With one constant margin the field fiber is a zero-sum rank-one affine family; with two constant margins the only additional discrete choice is exchanging the two scalars at the ends of the nonsplit flag. The thickened constant-margin cases remain open.

## Sharp physical marks modulo two

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/5501951dd8b99bb3963cbab5b9ca5097a7d1a1cc/research/tournament_mod2_registered_fiber_mark_budget.md): for even-order binary boards with both margins varying, n fixed marks or one adaptive bit is optimal. Over all binary boards, 2n−2 marks are necessary and sufficient even adaptively. The fixed bank criterion is a connected bipartite mark graph or precisely two odd components; the bound is attained by leaving one isolate and taking a tree on the remaining labels. This applies to the modulo-two spectral read, not exact integer spectra.

## Composition of observed frames

[Relative alignment theorem](https://github.com/eliottcassidy2000/math/blob/3f16122297f2c9d8f24028551dca28a068506a01/research/tournament_ramified_relative_frame_two_mixed_traces.md): after the individual spectral fibers are known, two independently registered mixed traces differing in one swap align a pair with residue-nonconstant margins, even when both totals vanish. A spanning tree aligns the whole bank. For lower-precision contrasts inside the gauge family, the cross-margin product ideals give each edge's usable digits; connectivity of the surviving edges is exact at each precision. These are compatible finite frames, not global descent.

## Dense-noise repair

[Exact budgets](https://github.com/eliottcassidy2000/math/blob/15ee20bdaba6b83f5a5590053e966feab8ed9c2b/research/tournament_mod2_even_cut_dense_noise_exact_budgets.md): near m full rounds of cell reads, an even distance deficit 2u saves nu reads; an odd deficit 2u+1 saves nu+u+1 in the stated range. Opposite two-label cuts and parity of row/column deficits prove necessity. Matchings, or a deleted square plus matchings on its complement, attain the bound for all even cuts. The worst-anchor mixed-trace transfer carries over the same budget; the initial modular spectra are assumed intact.
