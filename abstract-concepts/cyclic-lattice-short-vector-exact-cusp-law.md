# An exact cusp formula for uniformly random cyclic lattices

Refine [Weil's uniform short-vector bound](https://github.com/eliottcassidy2000/math/blob/779b2bd73398c3b90fd0285623c42bb3db721b8f/research/weil-marked-projective-minimal-determinant-and-random-lattice-cost.md). Let L be uniform among cyclic index-N sublattices of Z², and let lambda_1 be its first Euclidean minimum. For 1<=R<sqrt(N), there is an exact formula
```
Pr(lambda_1 <= R) = (R²/N) E f(R/M),
f(x) = #{primitive nonzero Z² vectors of length <= x}/(2x²).
```
Here M is a random divisor of N with independent prime exponents. For p^k exactly dividing N the masses at 0, at 1<=s<k, and at k are, respectively,
```
(1+1/p)^(-1),
(1−1/p) p^(−s)/(1+1/p),
p^(−k)/(1+1/p).
```
These masses sum to one. In particular:
- If R²<N and log R / log log(3N) tends to infinity, then Pr(lambda_1<=R) ~ (3/pi)R²/N **uniformly** under this growth condition.
- This sharp factor is not uniform over all R tending to infinity. Let N be the primorial through y and R tend to infinity with log R=o(log y), e.g. R=(log y)^2. Then Pr(lambda_1<=R)=o(R²/N).

## Proof

Two independent vectors in L have determinant a nonzero multiple of N; they cannot both have lengths <=R when R²<N. Thus the event of a short vector can be counted exactly by primitive rational directions (say modulo sign): there is at most one qualifying direction. For a fixed primitive ambient direction v, write D_v for the least positive integer d for which dv is in L. It divides N. Weil's projective-congruence count gives
```
Pr(v_p(D_v)<=s)= [p^(k−s)(1+1/p)]^(-1)   (0<=s<k),
Pr(v_p(D_v)<=k)=1.
```
The distribution does not depend on v because integral unimodular maps act transitively on primitive ambient vectors. Subtract successive probabilities for the exact exponents, and weight their masses by p^k/p^(2s); this gives the displayed probability law of M. Counting each direction of primitive ambient length <=R/d with the exact mass Pr(D_v=d) and applying this size bias gives the formula.

By elementary Möbius inversion and the disk lattice-point estimate, f(x)=pi/(2 zeta(2))+O(log(2x)/x) for x>=1; it is zero below 1 and uniformly bounded. From the stated local distribution, E(log M)<<sum_(p|N) log p/p << log log(3N). For the last step use the classical prime sum up to log(3N) and bound the remaining terms by (sum_(p|N) log p)/log(3N). Markov now gives Pr(M>sqrt R)=o(1) under the stated scale condition, and on its complement f(R/M) tends to 3/pi uniformly. In the squarefree primorial case the selection probability of p is 1/(p+1). If M<=R, no prime in (R,y] can be selected, so Pr(M<=R)<=prod_(R<p<=y) p/(p+1)=O(log(2R)/log y) by Mertens's prime product. Since f is bounded and vanishes below 1, this proves the counterexample to unrestricted uniformity.

## Why the marked frame distinction remains

This is a law for the image lattice alone (equivalently a cusp event for its shape), not for an additional imposed basis congruence. The direction register must be primitive in the ambient Z² first; treating every short vector as primitive *in L* loses the multiplier law. Related archive mechanisms: [the rational moving-mark congruence model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/95567909101fab7596699552d7a8a4ee4d730de2/sources/split-witt-rational-ray-adelic-correction-law.md) supplies a direction-before-precision viewpoint; [the Kummer marked face](https://github.com/eliottcassidy2000/abstract-structures/blob/a8d323c1376f1e4a6c309e54cba17d6f9a7ae54d/abstract-concepts/kummer-marked-face-minimum-auxiliary-bank.md) motivates retaining a local-size-biased distribution rather than its scalar total; [the Heawood repair census](https://github.com/eliottcassidy2000/math/blob/4ad683b984bec9f05d72b25921e6b4e765be041b/research/paley-heawood-nine-read-fano-incidence-census.md) distinguishes named configurations from the quotient used in the count, here a direction modulo sign. Nothing here constructs a global shtuka.

## Critical primorial scale: an exact limiting profile

For N equal to the primorial through y and R=y^u with fixed u>0, the preceding size-biased multiplier has a precise limiting law. Write T_y=log M/log y. Its Laplace transform is the product of 1+(exp(−s log p/log y)−1)/(p+1). Taking logs, the quadratic errors tend to zero by dominated convergence against sum p^(−2), and replacing 1/(p+1) by 1/p has the same property. Partial summation from the prime Mertens estimate gives
```
E exp(−s T_y) -> exp( integral_0^1 (exp(−sx)−1) dx/x ).
```
For clarity, first use a fixed cutoff x>=eta: the prime mass in y^a<p<=y^b tends to log(b/a), so Riemann sums give the integral there. The dropped summand at x<eta is bounded by s/log y times sum_(p<=y^eta) log p/p, which is O(s eta). The limit is the Laplace transform of T, the sum of points of a Poisson process with intensity dx/x on (0,1]. The sum is almost surely finite by its finite expectation. It has no atoms: points above any eta have a continuous joint distribution conditional on at least one, while the probability of none is eta. The part below eta is independent. This is the Dickman probability law.

Sandwich the exact cusp formula at T_y<=u−delta and T_y<=u+delta, using the primitive-vector asymptotic on the first event and zero beyond the second. Letting delta tend to zero gives the full crossover:
```
Pr(lambda_1<=y^u)/(y^(2u)/N) -> (3/pi) Pr(T<=u).
```
For 0<u<=1 this is explicitly (3/pi) exp(−EulerGamma) u. Indeed T<=u requires no jumps in (u,1], an event of probability u; the smaller-jump sum divided by u has the original law. Hence the CDF is linear on [0,1]. Its slope is exp(−EulerGamma), since the Laplace transform is asymptotic to exp(−EulerGamma)/s as s tends to infinity (integrate (1−exp(−v))/v), and the contribution from T>1 is exponentially small. For larger fixed u the full law replaces the linear formula; its support is unbounded, so no fixed u restores the generic constant exactly. This comparison is for cyclic lattices with no imposed basis congruence.
