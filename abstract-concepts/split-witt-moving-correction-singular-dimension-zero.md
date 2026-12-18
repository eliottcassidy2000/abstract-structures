# The moving-point split-Witt correction is singular continuous of dimension zero

The [moving-point distribution theorem](https://github.com/eliottcassidy2000/math/blob/a5e25202afc0eba3fe193bde574772a81d2b5f5b/research/frobenius-witt-moving-point-adelic-correction-distribution.md) identifies a limiting independent Euler product. Its distribution is **atomless but carried on a set of Hausdorff dimension zero**. On a sufficiently large prime tail its log support is the whole half-line. These claims concern the one-moving-integer-mark split correction, not the unnormalized product or general arithmetic gluing.

Use the [named local-read distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/04d107ac6bb37cc8332fc3727a5e7a3c7c680e31/abstract-concepts/split-witt-adaptive-anchor-count-uniform-exponent.md) before averaging over primes. At a good prime p, let C_p be the named collision depth. Independently across primes, C_p=0 with probability 1−m/p, and C_p=c≥1 with probability m(1−1/p)p^(−c), where m=g−2. The log correction X_p is zero at C_p=0, and X_p=p^(−1)+O_g(p^(−2)) uniformly for c≥1. Discard a fixed initial prime segment so X_p>0 at every collision, and consider S=Σ_p X_p. Its expected tail beyond Y is O_g(1/Y).

## There are no atoms

Write each collision indicator as A_p B_p with independent A_p of probability 2m/p and B_p a fair coin. Sample the positive magnitudes independently conditioned on a collision. After conditioning on the A_p, the magnitudes, and all variables outside a finite bank, a particular sum of the active fair-coin magnitudes can occur only on an antichain of subsets: all magnitudes are strictly positive. The largest relative antichain has size at most `binom(r,floor(r/2))/2^r` for r active coins, which tends to zero. Since Σ_p 2m/p diverges, r tends to infinity almost surely as the finite bank grows. This bounds each atom by zero even if distinct local products can have the same numerical value.

## Empty prime windows produce dimension-zero covers

Set X_j=exp(exp(j)) and Y_j=exp(exp(j+L_j)) with L_j=(log j)/(4m). Use the subsequence j=k², for which the windows (X_j,Y_j] are eventually disjoint. The probability of no collision in that window is comparable to exp(−m L_j)=j^(−1/4), by the reciprocal-prime sum and Σp^(−2)<∞. These window events are independent; their probabilities sum to infinity along j=k², so infinitely many occur almost surely. Also, almost surely the tail beyond Y_j is ≤Y_j^(−1/2) eventually, by Markov and summability.

Let I_j be minus the log probability of the realized full prefix of depths C_p for p≤X_j. Almost surely, for all large j,
```
I_j ≤ 5 (log j) log X_j .
```
Indeed the noncollision terms total O_g(j); the almost surely finite set of depths ≥2 contributes only a random finite extra amount, since their probabilities sum like Σp^(−2). For B_p'=1_(C_p≥1), the exponential moment of (Σ_(p≤X_j) B_p' log p)/log X_j is bounded uniformly: use e^t−1≤(e−1)t for 0≤t≤1 and Σ_(p≤x)(log p)/p=O(log x). The probability of exceeding 3 log j is O_g(j^(−3)), which is summable.

At each j there are at most exp(5(log j)log X_j) depth prefixes satisfying this information bound, simply because each has probability at least the reciprocal of this count. For each such prefix, if the window is empty and the future tail is at most Y_j^(−1/2), the full sum lies in a fixed interval of length Y_j^(−1/2) starting at that prefix sum. For every α>0 these limsup covers have summable total α-cost, because log Y_j/log X_j=e^(L_j) dominates log j. They contain almost every realized sum. This proves dimension zero, not just Lebesgue singularity.

## Support

For any target x≥0 and tolerance ε, choose a prime cutoff so all subsequent positive magnitudes are below ε. Fix a specific positive magnitude (say depth one) at each subsequent prime. Their sum diverges and the summands tend to zero, so a finite subset has sum within ε of x. Prescribe those chosen depths and no other collisions up to a finite bound beyond the chosen subset; this has positive probability. Independence and the expected future tail give positive probability that the remaining sum is smaller than ε. Thus every neighborhood of x has positive probability. A finite initial bank gives a countable mixture of translations, since the local factors are locally constant away from their finitely many anchors (a countable base of p-adic balls suffices). The full log limit is still atomless and carried by a dimension-zero set. Exponentiation preserves these claims by restricting to bounded intervals.

## Rational height boxes

The same result holds for the [rational moving-mark limit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/95567909101fab7596699552d7a8a4ee4d730de2/sources/split-witt-rational-ray-adelic-correction-law.md). The good-place collision probability there is (g−1)/(p+1)=(g−1)/p+O_g(p^(−2)); conditional depths have the same geometric tail, and the positive log increments obey the same uniform expansion. Set m=g−1 in the window argument. Every probability, prefix bound, and support argument survives this substitution. This does not require arithmetic independence at growing moduli: it describes the independent limit measure after the rational convergence theorem.
