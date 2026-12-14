# Growing actual prime corridors with bounded changes and sparse arbitrary spikes

This extends the [near-logarithmic uniform Bonferroni sieve for exact step two](https://github.com/eliottcassidy2000/math/blob/5e6264d6c2e431a4697a263da5cc6b9a4a6d5fd6/research/weil_gilbreath_near_logarithmic_cold_run_uniform_tail_20261214.md). The target is now a low second-difference corridor even when it has occasional unbounded integer spikes, not a congruence shadow.

**Theorem.** Write L=log X, fix 0<θ<1, σ≥0 with θ+σ<1, and fix ε in (0,1−θ−σ). Let k=floor(L^θ) and integer s=s(X)=o(k). At least k−2−s of the k−2 signed full-gap changes in the next k consecutive prime labels must belong to a specified integer alphabet A_X of size O(L^σ). The other at most s changes can be arbitrary. The number of such actual starts in [X,2X] is at most

    X exp(−(1−θ−σ−ε−o(1)) k log L/(s+2)).

The o(1) can depend on the fixed parameters and tends to zero for every s=o(k). A fixed finite alphabet corresponds to σ=0, so this covers low integer heights (including zero) rather than only exact magnitude two. No cap on actual gaps is an assumption. When s=0 and A={−2,2}, it recovers the original fixed-θ exponent (taking ε arbitrarily small).

**Proof.** Temporarily cap *every* one of the k−1 gaps by G, where

    log G=(1−θ−σ−ε) k log L/(s+2).

Apart from the last k launches that can cross 2X, consecutive gaps with size >G are disjoint intervals in [X,2X]; there are at most X/G. Each such interval can invalidate at most k launch positions. The discarded contribution is ≤kX/G+k, and log k=o(log G) because s=o(k).

In the capped part, the first gap has O(G) choices. Choose the exceptional positions (at most 2^k possible masks); at each exception use O(G) choices for its signed increment, at ordinary positions use the given alphabet. Uniformly the number of marked offset tuples is at most

    exp[(s+1)log G + σ k log L + O(k)],

and all retained offsets are strictly increasing and have span ≤kG. In particular their pair product D satisfies log D=O(k² log(kG))=O(k³ log L).

For each tuple use the pinned [even Bonferroni bound](https://github.com/eliottcassidy2000/math/blob/5e6264d6c2e431a4697a263da5cc6b9a4a6d5fd6/research/weil_gilbreath_near_logarithmic_cold_run_uniform_tail_20261214.md#short-even-bonferroni-truncation) with z=L³, even r≈40k log L, y=exp(L/(10r)). Its reciprocal-prime mass is (1−θ)log L−O(log log L). The loss from collapsed offset classes is ≤log D/(z log z)=o(k), by charging actual pairs. Thus the survival main bound per tuple is X exp[−((1−θ)−o(1))k log L]. The size-r Bonferroni tail is smaller than that bound, and each tuple's counting error is X^(1/10+o(1)). The number of tuples remains X^o(1). The exponent left after the tuple union is at least log G+ε k log L−o(k log L), which is at least log G for large X. Adding the discarded contribution proves the theorem.

**Near-logarithmic fixed-alphabet variant.** For a fixed finite alphabet and fixed s, the same proof applies to k=floor(L/(C log L)) for a sufficiently large constant C, giving O(X exp(−c k/(s+2))) with some c>0. Set y=L^B, z=L², choose B fixed so log(B/2)>log |A|+2, and let r be an even constant multiple of k large enough that the Bonferroni tail is smaller than the survival main bound. The counting error is X^(O(1)/C) and collision loss is o(k); choose C after B and r/k. Use log G=c' k/(s+2) and charges as above. The mask overhead is o(k) for fixed s.

**What is lost.** A residue constraint alone can leave an arbitrarily large number of legal increment values per position and does not give this tuple entropy bound. Sparse real integer spikes cost one freely chosen relative gap each. The theorem gives rarity, not a maximum, a bound at other depths of the triangle, or a solution at the prime-2 wall.
