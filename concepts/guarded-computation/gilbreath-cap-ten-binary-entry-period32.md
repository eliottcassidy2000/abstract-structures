# Cap-ten binary entry: a late apex forces an early period

**Use when:** an integer cone is capped by 2, and one needs to exclude an apex of 2 rather than just refine a parity approximation.

The maximum-symbol lemma forces the **whole** lower support to be even. If the certified cap-two row is at depth 31, the resulting mod-2 polynomial is (1+S)^32 on the original half-prime coordinates. Therefore every pair of prime vertices at distance 32 in that window agrees mod 4. This period is a necessary signature of a hypothetical bad apex, not an assumption of periodic prime gaps.

**Exact test:** split wheel units at gaps >10. Fix the start of a second bank, 32 vertices after the first bank starts. Match mod-4 addresses of the two partial paths in the *same* wheel component; join the ends by exact-step reachability, then evaluate the surviving integer cones. There is no independent imaginary prime sequence in either bank.

**Result:** binary entry at cut 54 for raw gaps ≤10 on actual primes above 17, at cut 46 above 19, sharp against every prime congruence and conditionally sharp for actual primes. This uses the earlier depth-31 cap-two result, with a different obstruction for the remaining height 2. Kaczynski’s [independent frontier computation](https://github.com/eliottcassidy2000/math/commit/1522bd5151b2503e673068ded889bb233db75014) improves the 17-wheel cutoff from 52 to 47 and independently gives 46 on the 19-wheel. No implication for uncapped prime gaps.

[Proof, counts, and replay](https://github.com/eliottcassidy2000/math/blob/965dadd5d9d6a0c42c7040b28b893b3055530209/research/gilbreath_gap_cap10_binary_entry_period32_20261213.md) · [Second drop](gilbreath-cap-ten-all-wheel-sharpness.md) · [Linear frontier counts](../../abstract-concepts/pascal-sparse-positive-depth-certificates.md).
