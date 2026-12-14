# Prune a phase staircase by tiling strata before gluing

Use this when a shared CRT phase raises the strip depth. First apply the [cubic-transversal test](odd-doubling-schur-cubic-character-packing.md) by support. A complete stratum need not share its phase with the adjacent levels, so ignore it in the maximum of the retained depths. Good primes disappear from the test box entirely. Among the remaining odd-order primes, pairs both 1 mod 3 also disappear from that maximum; they already make a cubic-packable mixed support.

At 7 and 337 the mixed orbit count really jumps from 96 to 672, but the entire mixed strip tiles and the verification box shrinks from 21 pairs to nine. The nine static certificates give sharp packing for all powers of the two primes.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/1c22401c61ed81bd52e4930dbc9d29bf206cf98d/research/schur_cubic_pruned_finite_box_and_7_337_exact_erdos_20261214.md) · [Original phase-preserving strip criterion](https://github.com/eliottcassidy2000/math/commit/65338dc8fb711e5d4be4e2e502106f2bf8d331ec)

[Pruning and adjacent strips combine](https://github.com/eliottcassidy2000/math/blob/2c708a4f9384fbb06a1ba4886df745f12868d270/research/schur_cubic_pruned_finite_box_and_7_337_exact_erdos_20261214.md#combine-pruning-with-the-adjacent-strip-improvement) to give exponent cap T*_p+1; for this family adjacency alone leaves twelve tests, not nine.
