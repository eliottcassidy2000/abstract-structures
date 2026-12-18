# Supercritical faults in the chord-layer square reader

Fix an odd prime p, let m=p^e tend to infinity, and put L=log m, U=L/log L. The unknown integer j is in [0,(m−3)/2]; the target is gcd(m,j). A separately corruptible report is j² mod a and costs a; repetitions are permitted. With t erroneous and s erased reports put b=2t+s.

**Theorem.** If b/U→∞, the minimum cost is (4+o(1)) b L. No upper growth restriction on b is needed. An asymptotically optimal design takes about b/(2U) copies of each prime through about 4L. The result does not apply to shared faults that corrupt an entire repeated-modulus group at once.

This extends the [finite-α replication phases](https://github.com/eliottcassidy2000/math/blob/36799f9dbda41c3d0853af17dcf0f1b0921f931d/research/chord-layer-square-reader-linear-fault-sharp-replication.md); taking α→∞ in that theorem alone does not justify the two-parameter limit.

## Upper bound

For any fixed ε>0 take k=ceil(b/(2U)) copies of each prime through Y=(4+ε)L. Deleting at most b reports destroys at most floor(b/k)≤2U complete groups. The surviving prime product has logarithm at least θ(Y)−2U log Y=(2+ε+o(1))L, so it reconstructs the exact square. The cost by the prime number theorem and partial summation is (4+2ε+ε²/4+o(1))bL. Take ε down to zero. In particular we may restrict the lower bound to banks with S=O(bL).

## Lower bound

Fix small ε>0 and spend at most S/L^(1+ε)=o(b) deletions discarding all moduli above T=L^(1+ε); call the remaining allowance b′. The [balanced-factor collision proof](https://github.com/eliottcassidy2000/math/blob/36799f9dbda41c3d0853af17dcf0f1b0921f931d/research/chord-layer-deep-square-read-bank-sharp-landau-constant.md) works with a cap on the individual prime powers in the surviving LCM M, not with a cap on the total bank cost. Indeed, the factors coprime to p can be divided into coprime products A≤B with B/A≤T, by assigning each whole prime power to the currently smaller product. If p^a is the p-part, scale the two reduced inputs by p^ceil(a/2); their reduced values (p+1)B±vA with suitable 1≤v≤p agree in squared value modulo AB and have different divisibility by p. The original inputs are positive and at most (2p+1)√(pMT). Since T is polylogarithmic, if log M≤(2−δ)L for fixed δ>0 these two inputs fit the window. Therefore every allowed deletion must leave log M>(2−δ)L.

As in the finite-α result, primes ≤L^(1−ε) contribute o(L) to log M, uniformly, and for ε<1/3 any remaining physical modulus contains at most one larger prime q, to exponent one. Group those reports by this q. Every allowed deletion now leaves at least h=floor((2−2δ)U/(1+ε)) large-prime groups for large m. With d groups of multiplicity r_q, the sum of the d−h+1 smallest multiplicities exceeds b′. The exact order-statistic formula in the preceding note produces an integer k≥1 with Σ_q min(k,r_q)>b′+k(h−1). This k may diverge.

To buy that many slots with k slots per prime, fill the cheapest primes first. With n=floor(b′/k+h−1), this costs at least k Σ_(i≤n) p_i. Uniformly for n≥h−1→∞, the sum is at least (1−o(1)) n² log(h−1)/2 by the prime number theorem. Since n≥b′/k+h−2, the arithmetic–geometric mean inequality gives

    S ≥ (1−o(1)) · 2 b′ (h−2) log(h−1).

Divide by bL, let m grow, and then let ε and δ tend to zero to get the matching lower bound 4. No estimate in this argument depends on log b: the cap T is imposed by spending only o(b) faults, even for superpolynomial b.

## Archive connections

- [March hypergraph Burnside enumerator](https://github.com/eliottcassidy2000/math/blob/dc29df04e3e5993ca0493e041e1c65d89a67c530/04-computation/k_uniform_hypergraph_enum.py): intact cycle groups there, intact named prime groups here; atom-by-atom deletion is not the appropriate quotient.
- [July blocker-word handoff](https://github.com/eliottcassidy2000/math/blob/85a30e68a5fa7f5f91990ac1d2e05de1492ff5bf/01-canon/theorems/THM-2305-canonical-blocker-word-handoff-hypergraph.md): a quotient can lose the relevant shared address. The balanced split restores a literal pair in the physical offset window rather than merely an LCM inequality.
- [October Kac-class Galois table](https://github.com/eliottcassidy2000/math/blob/cb4357f5d35b4f94700953a6e1d5e5b6d3fcf631/04-computation/experiments/deep_holes_theta_20261022/kac_galois_classes.out): several named units report the same carrier class. Likewise report multiplicity and distinct prime support must be priced separately, without identifying the two settings.
