# The near-diagonal twin pool only needs to hold on almost all blocks

**Conditional reduction with an unconditional anti-concentration estimate.** Use the [near-diagonal pool](https://github.com/eliottcassidy2000/math/blob/10e0493228510af4852f2552e20665a35696b263/research/weil-hardy-littlewood-polylogarithmic-near-diagonal-blocks.md), but do not require every row. For each dyadic interval (X,2X], partition it into consecutive equal blocks of integer size H, ignoring the final partial block. Assume log² X ≪ H ≪ (log X)^C for fixed C, where the lower comparison may be by any fixed positive constant. Let M be the block count, A_j the number of twin starts in block j, b=(2C₂)H/log² X, and x_j=A_j/b.

It suffices to prove that x_j(x_(j+1)+x_(j+2)) tends to 2 in probability when j is uniform on the full blocks with two successors. In particular, no estimate is needed on a density-zero set of blocks, without a rate. On the retained blocks the condition asks for one pooled four-prime statistic, with separation at most 3H. No claim that this hypothesis holds for primes is made.

## 1. The sieve stops rare blocks from carrying most twin starts

The exact second-moment expansion is the sum of the one-start diagonal and twice the number of pairs in the same block. Dropping the same-block check on the latter gives an upper bound from all positive separations at most H. Above 3 a twin start is 5 mod 6, so the actual shifts are multiples of 6. The four forms are distinct at all these shifts. The [uniform Selberg sieve used in the parallel-quadruple reduction](https://github.com/eliottcassidy2000/math/blob/18b975f1572787ac7538ddfabfc41dc9b765d951/research/hardy-littlewood-triangle-deficit-from-almost-all-parallel-quadruples.md) and its bounded first singular-series moment give
     
    Σ_j A_j² ≪ X/log² X + XH/log⁴ X.
     
An additive O(H) in the sieve is absorbed. The same sieve with two forms bounds the diagonal. Consequently M^(-1)Σ_j x_j² ≪ 1+log² X/H = O(1). The fraction of twin mass in any exceptional collection of relative size δ, measured on the predicted scale Mb, is O(√δ) by Cauchy–Schwarz. This places no upper bound on individual x_j and does not assume the twin asymptotic.

## 2. Every stationary limit of the good recurrence is identically one

Sample a block uniformly and take the translated two-sided array of x-values, padding with zeros outside the interval. On each fixed finite range the second-moment bound implies tightness. A diagonal subsequence gives a law on sequences, and the uniform sample differs from its shift in total variation by O(1/M), so the limit is stationary. The assumed in-probability estimate, coordinate continuity and a countable intersection give the exact equations Y_j(Y_(j+1)+Y_(j+2))=2 simultaneously almost surely.

Any Y_j≥5 forces Y_(j+3)≥(3/2)Y_j by the [three-step growth calculation](https://github.com/eliottcassidy2000/math/blob/10e0493228510af4852f2552e20665a35696b263/research/weil-hardy-littlewood-polylogarithmic-near-diagonal-blocks.md#spikes-have-to-grow). Iterating and using stationarity bounds Pr(Y_0≥5) by Pr(Y_0≥5(3/2)^k), which tends to zero. The support therefore lies in [1/5,5]^Z (the lower bound follows from the recurrence). If m,M' are the minimum and maximum of coordinate zero on this compact support, the equations at the two extremes give mM'=1. At a support point with Y_0=M', its next two coordinates both equal m. The equation at coordinate one forces its own two successors to equal M', so Y_2 equals both. Hence m=M'=1. This works for all stationary subsequential limits.

Thus x_j→1 in probability under uniform block sampling. The unconditional L² bound gives uniform integrability, hence the mean of x_j tends to one. The discarded end contributes negligibly (trivially ≤H). This gives the twin count on (X,2X], and dyadic summation with the upper sieve gives the cumulative twin asymptotic and the triangle-deficit bound.

At H∼c log² X with 0<c<∞, the hypothesis itself is impossible unless (2C₂)c is an integer: the conclusion x_j→1 in probability forces integer A_j to be near that constant. So this argument permits tuning at the natural spacing scale, but the log log factor can be avoided only at this isolated family of spacings in this specific test. It neither proves feasibility at tuned spacing nor rules out other tests at untuned spacing.
