# Factorization-free greedy repair between easy verification and NP-hard optimization

The [gcd/lcm closure and Vertex Cover reduction](https://github.com/eliottcassidy2000/math/blob/e5ceb8eb2d5f59686ce45b3245802ccf2d6ea332/research/satake_phase_pair_bank_verification_and_hypergraph_transversal_20261214.md) separate verification from exact optimization. There is also a polynomial approximation that never factors the anchor, and its gain for each candidate edge is an exact integer ratio.

Let g_ij=gcd(d_i,d_j), and R_ij be the gcd-along-path/lcm-across-path closure of the chosen edges. Let G be the residual finite phase group after the anchor star and those edges. Adding ij reduces its order by the **exact factor g_ij/R_ij**. To prove this, work separately at each prime and depth as in the [filtered graph test](https://github.com/eliottcassidy2000/math/blob/8204d92cd260d75928f031fc82a3a774abaa8723/research/satake_phase_star_repair_prime_filtration_and_mixed_read_gap_20261214.md). At that layer an edge reduces the number of components by one precisely if the layer divides g_ij but not R_ij. Multiplying the corresponding prime factors gives the formula. Both the initial order H=(∏d_i)/lcm(d_i) and all later orders can therefore be computed with no factorization.

Greedily add an edge maximizing the **integer** g_ij/R_ij, recomputing the closure each time. The output is valid: if G is nontrivial some edge still has gain above one, since the complete graph repairs all phases. For H>1, if OPT is the optimum number of extra pair reads, the greedy output has at most
```
OPT · (1 + log₂(log₂ H))  rounded up,
```
where it is simpler to use the slightly sharper bound ⌈OPT · ln(log₂ H)⌉+1 (natural logarithm). If H=1 no extra reads are needed. The bound uses binary input and no floating-point choice of greedy edge. One can also stop by direct closure verification.

For the estimate, the gain in log-order units is log₂(g_ij/R_ij). Closure can only grow as more edges are included, so gains have diminishing returns. If current remaining log order is B, adding the whole optimal bank reduces it to zero, so some edge of that bank has present gain at least B/OPT. Greedy therefore shrinks B by the factor 1−1/OPT or better per step. Once B<1 the remaining order, being an integer, is one. This gives the second bound; for OPT=1 greedy is exact. The first weaker bound follows from ln u≤log₂ u for u≥1. This is an approximation in the phase-equation model, not an exact polynomial algorithm or a Satake realization theorem.
