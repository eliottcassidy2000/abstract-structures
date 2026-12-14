# A golden-ratio law for the cap of a random mixed strip

This extends [Gauss’s exact worst-case strip envelope](https://github.com/eliottcassidy2000/math/blob/d3ee5ee9aa8b72ffe2c8b2da04bba8ff5ad5246f/research/gilbreath_mixed_mod3_prescribed_binary_tape_sharp_gap_budget_20261214.md). It prices the cap in a specified random tape model. It is not a law for actual prime gaps.

Sample the stationary maximum-entropy binary label-residue shift forbidding 000 and 111. Independently give each odd label a fair mod-4 bit. Let C_n be the exact minimum full-gap cap of the first n labels in fixed mixed mode c. Then almost surely

    C_n / log n → 1/λ_c,
    (exp(λ_c d_c) + exp(λ_c(d_c+6)))/2 = φ,
    d_(+1)=4, d_(−1)=2, φ=(1+sqrt(5))/2.

The two constants are 15.159490738… and 11.214538182…. The Gaussian or independent-prime interpretation is not used.

## Deterministic reduction to marked runs

In the gap comparison path, long directed paths are exactly subruns of a constant orientation, forward or backward. For a maximal run all edge weights are positive. Hence Gauss’s longest-path envelope lies between the maximum weighted run sum and that sum plus 12, the largest possible starting gap. This is an all-tape bound. The run sign is c times the majority on three neighboring label residues. Constant majority across L successive windows forces the labels to be period three with two majority labels and one minority: subtract the fixed counts in adjacent windows. There are exactly six possible words for L+2 labels (three rotations in each of two colors).

## Two independent coordinates, one coupled scale

The pair-state shift on 00,01,10,11 has adjacency Perron root φ: by symmetry its positive eigenvector has entry a on the equal pairs and b on the unequal pairs, with φa=b and φb=a+b. Use its Parry transition P_ab=M_ab v_b/(φ v_a). The telescoping v-ratios put the probability of any given allowed length-(L+2) word between two fixed positive multiples of φ^(−L). Thus the probability that the majority stays fixed for L steps has exactly that exponential rate.

Write the mod-4 label bits as b_i. The half-gap parities b_i XOR b_(i+1) are independent fair bits on any consecutive interval (the preimage has the free initial bit). Apply the same fact once more to adjacent half-gap parity differences. Conditional on the entire ternary tape, an edge increment is the least positive even number in its prescribed mod-3 class and prescribed mod-4 class: it is d_c or d_c+6, each with probability 1/2, independently for all edges. Reversing a comparison does not change this parity. The four-vertex XOR chart gives the right reading discipline: the two physical parent comparisons need not agree just because their XOR outputs agree. Here the retained integer edge weight is a literal function of that parity and the marked ternary class.

## Sharp logarithmic extreme

Let S_L be the sum of L iid edge weights, and M(λ) their one-step moment generating function. For any λ<λ_c, a union bound over starts and lengths gives
    Pr(max weighted run ≥u) ≤ const· n exp(−λu) Σ_(L≥1)(M(λ)/φ)^L.
Use dyadic n and then monotonicity (or a geometric mesh with ratio tending to 1) to obtain limsup ≤1/λ_c almost surely.

For the lower bound, use the λ_c exponential tilt on an L-edge block. Its mean increment is μ=M'(λ_c)/M(λ_c)>0. Choose L so that μL=u+O(√u) and the tilted sum lies in [u,u+O(√u)] with probability bounded below (the ordinary binomial CLT suffices). Undoing the tilt and paying φ^(−L) for the constant-majority block gives probability ≥const·exp(−λ_c u−O(√u)). The same bound holds conditional on the past of a block with a fixed-length buffer: the finite pair-state chain is primitive, so after a fixed number of steps one can enter any needed pair with probability bounded below; the fresh bit segment is independent. Try Ω(n/log n) disjoint blocks for u=(1−ε)log(n)/λ_c. Iterated conditional failure is exp(−n^(ε−o(1))), summable on the dyadic mesh. Then let ε decrease to zero and interpolate. The additive 12 in the deterministic envelope disappears after normalization.

This is a weighted counterpart of [Erdős–Révész longest runs](https://www.renyi.hu/~p_erdos/1977-21.pdf), not an assertion that this process models consecutive primes quantitatively. In particular neither its golden stopping scale nor independence of the binary driver can be transferred to the actual Gilbreath wall merely by a CRT realization of the two tapes.
