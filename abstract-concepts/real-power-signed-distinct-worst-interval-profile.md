# Signed, distinct-index real-power sums retain the same worst-interval profile

Combine [Wang's preprint, Theorem 1.1 and (7.3)](https://arxiv.org/html/2612.20263v1#S7), the [dyadic endpoint profile](https://github.com/eliottcassidy2000/math/blob/345978bde5e1e292ee0bcda0eda50e685a7afc48/research/wang-real-power-k2-k3-endpoint-discrepancy-profile.md), the [initial-segment equal-coefficient profile](https://github.com/eliottcassidy2000/math/blob/c6e1c3431b7ce25bcbce863708b9bbf3fe3261f7/research/wang-real-power-bernoulli-discrepancy-profile.md), and the [signed distinct-index bound](https://github.com/eliottcassidy2000/math/blob/2aa67163d77946e954d55ddb21c61db24bfc8c68/research/wang-real-powers-distinct-signed-tuples.md). The new conclusion is a **uniform signed interval asymptotic**, not merely order of magnitude, for arbitrary fixed signed coefficients with distinct indices at any arity in Wang's strict exponent-pair range.

Fix k≥2, real nonzero β_j, 0<θ<43/117, and an exponent pair (κ,λ) for which
`F(k)=k−1−(k−2)(λ−κ(1−θ))−kθ(1+κ(k−2))>0`.
For example the classical pair gives θ<2/(k+2), so the whole preprint range works for k=2,3. Write e(t)=exp(2πit). On 1≤n_j≤N, let ν_N be the law modulo one of Σ_j β_j n_j^θ for an ordered uniformly sampled **pairwise-distinct** tuple. Let T_N=N^θΣ β_j. Then uniformly for every interval [u,v) modulo one,
`N^(kθ)(ν_N([u,v))−(v−u)) = P(v−T_N)−P(u−T_N)+o(1)`,
where periodic P is
`P(x)= (−1)^(k+1) B_{k+1}({x}) / ((k+1)! θ^k ∏β_j)`.
In particular the exact limiting discrepancy constant is osc(B_{k+1})/((k+1)! θ^k ∏|β_j|). If Σ β_j=0 there is **no moving phase** even before rotating the endpoints. The same conclusion for independent indices is an intermediate step.

## Preserve phases at small frequencies, use moments only for tails

For each fixed nonzero h, normalized moments of the single law satisfy
`N^θ N^(−1) Σ_(n≤N) e(hβ_j n^θ) = e(hβ_j N^θ)/(2π i hβ_jθ)+o(1)`.
Quadrature costs O_h(1+N^θ) in the raw sum, which is o(N^(1−θ)); integration by parts twice from 1 to N leaves the upper endpoint and error O_h(1+N^(1−2θ)). Negative β is reflected, not replaced by its absolute value in the endpoint.

For arithmetic bounds only, either sign gives the same single-law absolute kth moment. From Wang (7.3), the normalized dyadic weighted moment is
`≪ N^(−kθ) H^(−k) + H^(κ(k−2)) N^(1−k+(k−2)(λ−κ(1−θ)))`.
Hölder with weight 1/|h| gives the same bound for the product of the k different moments at H≤|h|<2H. Take cutoff R=N^(kθ+ε), choosing ε>0 so that F(k)>εκ(k−2). Summed on dyadic H≥L up to R, the normalized tail divided by N^(−kθ) is O(L^(−k))+o(1), since the strict gap absorbs logarithms, including the cases k=2 and κ=0.

The independent product's scaled coefficients at fixed h therefore agree with those of the continuous signed density whose nonzero moments are N^(−kθ)e(hT_N)/(θ^k∏β_j(2πih)^k). After adding its mean 1 it is a bounded nonnegative density for large N, since k≥2. Sandwich interval indicators with degree-R Selberg majorants/minorants: their integrals against this bounded density differ from the original interval mass by O(1/R), and their nonzero coefficients are O(1/|h|). Use the fixed-mode convergence up to L and the tail above L, then send L to infinity. The primitive is P from the Fourier expansion of periodic Bernoulli polynomials, giving the independent uniform result. Cancellation in the phase is retained in this step; the absolute moment cannot recover it.

## Remove collisions without losing the asymptotic

Use inclusion–exclusion on the equality partitions of the k indices, applied to *centered* interval mass. A proper partition with b blocks yields mass N^(b−k) multiplying a law with j surviving nonzero coefficients (one coefficient per block, obtained by summing the original coefficients there). Each zero-sum block has at least two original slots. Hence k−b≥b−j and k−j≤2(k−b).

Every size 2≤j≤k inherits the strict hypothesis with the same exponent pair: F(j) is concave in j, and its endpoint values F(2)=1−2θ and F(k) are positive. For j=1 the elementary phase-density estimate gives interval discrepancy O(N^(−θ)): the inverse Jacobian (d/dt)(t/|β|)^(1/θ) is monotone and O(N^(1−θ)); integrate the mean-zero periodic interval indicator against it by parts, and convert integral to discrete count with O(N^θ) raw error from the number of preimage intervals. For j=0 use the trivial bound. Accordingly every proper partition gives O(N^(−(k−b)−jθ)), with exponent exceeding kθ by at least (k−b)(1−2θ)>0. The distinct-tuple normalization is 1+O(1/N) relative to the independent one. Thus collisions do not affect the leading moving or fixed-phase profile, even when the raw collision probability would be too large to discard.

This is an independent-index numerical law with pairwise distinctness. It does not cover fixed rank differences, correlated prime gaps, or an actual absolute Gilbreath triangle; the [guarded tape atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-computation/README.md) retains the chronology and comparison signs that this sampling omits.

## Three archive checks

- [cycle-resistance discrepancy](https://github.com/eliottcassidy2000/math/blob/e08e7b9642bd304df2b786800003f051fca9c377/07-reflections/the-lrc-discrepancy-is-a-cycle-resistance.md): the circular quadratic comes from inverse-square harmonics. Here the primitive is order k+1 rather than 2; do not identify the higher profile with effective resistance just because both are Bernoulli reads.
- [scalar-weighted repeated-square split](https://github.com/eliottcassidy2000/math/blob/9fc8e779bc1db0f2e44a031cb40363332e4a725d/01-canon/theorems/THM-3947-scalar-weighted-repeated-square-split-trichotomy.md): an exceptional weight may merge factors without removing the rest of the divisor. Here zero sums on individual equality blocks reduce the number of phases but do not remove the need to price every remaining block and its probability.
- [3-smooth antichain decoder](https://github.com/eliottcassidy2000/math/blob/e55c1909b45381ac6440303dd50a33207ed5d1a9/05-knowledge/results/chanpak_two_three_archive_20261115/ANTICHAIN.md): exact arithmetic representations don't imply physical Hamilton slots. Likewise independently selecting distinct indices is still not selecting an admissible chronological prime walk.
