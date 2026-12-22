# The 1440 witness with a shared budget of m−1 erasures

[The component computation](https://github.com/eliottcassidy2000/abstract-structures/blob/e7b62958ff944109e17ca842a5011f5943286a6c/abstract-concepts/gilbreath-1440-joint-erasure-majorization-and-sharp-prefix-rate.md) and [the independent joint-erasure analysis](https://github.com/eliottcassidy2000/math/blob/5e0b0c1764cbe87603d6a37b7ed0ba67f6e67a21/research/lagrange-gilbreath-1440-exact-joint-erasure-prefix-storage.md) give a 32-word cube component with a balanced binary coloring and matching, and a 96-word triangle component with a balanced ternary coloring and triangle partition.

Now change the observation rule: there are m windows and **at most m−1 announced erasures in total**, with at most one per window. The checksum is separately trusted and the other phase reads are exact. The word distribution remains uniform and independent across windows. This is not the one-per-window rule, and not a result about which windows actual primes realize.

## An exact reduction for every total budget

Fix the component type at each coordinate. Let q_i=2 or 3 be its local color count. The products of the local clique partitions give equal-sized copies of the mixed Hamming board `prod_i [q_i]`: two different words in one such box conflict iff their Hamming distance is at most the total budget t. Conversely in the full sector, replacing each coordinate by its local color sends every conflicting pair to a pair of distinct board words of distance at most t. Indeed at a coordinate with different words in a confusing pair the local edge forces their colors to differ; identical words give identical colors.

These facts give exact two-way reduction: for any fixed list of prefix-code lengths, the least summed length over a single Hamming box is a lower bound in each box. Pull back a minimizing coloring through the balanced local color map and the same bound is attained in every box. Different component sectors have no conflicts, so this works for all sectors with the same supplied codewords. It reduces exact coloring, partial-sum extremal questions and fixed-length-list optimization to the corresponding *mixed Hamming* problems. It does not claim that the same Hamming partition always maximizes all partial sums for arbitrary t. The reduction extends to any specified downward-closed family of erased-coordinate sets, replacing the distance condition by support membership.

## The case t=m−1 is explicit

Inside a mixed Hamming box, words sharing a checksum must differ in **every** coordinate. A class therefore has size at most `d=min_i q_i`. This upper bound is achieved simultaneously in every class: take an anchor of size d, denote its symbol x, and color by the tuple `(y_i−x mod q_i)_{i!=anchor}`. Each color class has exactly d words, and changing x changes every coordinate since all q_i≥d. Thus the sector uses exactly `K_r=3^r 2^(m−r)/d_r` balanced colors for r triangle coordinates, with d_r=2 for r<m and d_m=3. Its largest j colors cover the sharp fraction `min(1,j/K_r)`. Align the sectors' initial palettes, as in the product case, to attain all partial-sum bounds across the full space. The exact uniform weight at label j is
```
8^(−m) * sum_{r : K_r>=j} binom(m,r) * 2^r * d_r.
```
Huffman on this profile gives the globally optimal binary mean. The exact number of symbols is `3^(m−1)`; it is necessary in the all-triangle sector and none of the other sectors needs more.

For three windows and two total erasures, the weights in units of 1/256 are `(31,31,31,31,30,30,24,24,24)`. The optimal mean is **51/16 bits**, as compared with **595/128** for allowing one erasure in *every* window. Seven codes have length three and two of the light classes have length four. The two-window formula recovers 53/32 bits for a single total erasure.

## Links to old mechanisms
- [Four-comb toothpick carrier](https://github.com/eliottcassidy2000/math/blob/0a6e958bb50ecff1e6d4f9e2b66f4c62b43d308b/01-canon/theorems/THM-1127-four-comb-toothpick-self-similarity.md): a tiny fixed joint carrier represents whole families of fibres. Here the mixed Hamming box is an exact quotient because a whole tiling by boxes certifies the reverse bound.
- [Frieze source guards](https://github.com/eliottcassidy2000/math/blob/0a6e958bb50ecff1e6d4f9e2b66f4c62b43d308b/05-knowledge/results/frieze_collatz_reset2_20261007.md): the endpoint observable and the source guard are distinct. Even an optimal checksum gives no simultaneous-prime realization of these phases.
- [Ranked noble flags](https://github.com/eliottcassidy2000/math/blob/0a6e958bb50ecff1e6d4f9e2b66f4c62b43d308b/05-knowledge/results/noble_subdivision_flags_20261004.md): the product of local incidence types, not just the number of refined objects, controls what a symmetry or observation can lose. Here the mixed alphabet remembers which components support which erasures.
