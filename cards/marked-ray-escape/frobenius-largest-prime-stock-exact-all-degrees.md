# Exact Frobenius size support over every field: sort the cycles by their largest prime

The [large-field numerical semigroup test](https://github.com/eliottcassidy2000/math/blob/a908a4162ca9cf5abd678e72a126de6f13ebf56a/research/projective_frobenius_near_saturation_exact_semigroup_support_20261214.md) and [two-primary stock formula](./frobenius-two-primary-finite-stock.md) are both instances of a bounded-stock description valid for every base prime power q and every extension degree D. In the normalized chart at least three ordered rational sites are marked. Let h rational sites be free. Factor D with increasing distinct primes p_1<⋯<p_s, and put d_0=1 and d_j=∏_{i≤j}p_i^(a_i).

**Exact support.** The allowed sizes of the unmarked portion are the integer set

    [0,h] + sum_(j=1)^s p_j [0,(q^(d_j)−q^(d_(j−1)))/p_j].

Here the sum is a Minkowski sum of finite sets. Thus one bounded coordinate per prime, not per cycle length, is enough. The theorem concerns charts stable under the specified field Frobenius, not the repair field of a projectively stable class without a chart.

**Sharp saturation threshold.** The least h that eliminates all holes, when that many rational sites may be freed, is

    max_j (p_j−1 − (q^(d_(j−1))−q)).

This maximum is at least p_1−1 and can be larger. If it exceeds q−2 there is no way to remove all holes while keeping three ordered marks. For q=3 and D=22 it is four, and one free site still leaves size eight impossible.

## Why every prime stratum is a whole interval

Fix its largest prime p and the smaller-primary part d. The stratum consists of cycles in the degree-d p^a subfield outside the degree-d subfield, so all lengths are divisible by p. At each stage scale lengths by p. Start with degree p and no smaller factors. The length-one stock is (q^p−q)/p≥p−1. We use the inequality for all integers t≥1

    (q^(pt)−q^t)/p ≥ pt−1.

For t=1 it follows from 2^p−2≥p(p−1). For t≥2, q^(pt)−q^t≥t q^(t−1)(q^p−q), so the left side is at least 2t(p−1)≥pt. The elementary 2^v−2≥v(v−1) for integers v≥2 follows by induction.

First insert the smaller prime factors into d one at a time (with repetition up to their required exponents), while the exponent of p stays at one. At current smaller part t, the entire stratum has scaled size (q^(pt)−q^t)/p. The next step inserts a smaller prime r<p, adding only coins of scaled length at most tr. Since the existing full interval has width at least pt−1≥tr−1, adding each new coin preserves a full interval from zero to its new total. This uses actual nested subfields: the stratum at smaller part t divides into the enlarged degree-t r p subfield, and none of its cycles merge with the smaller-factor-only subfield. When all smaller primes are inserted, raise the exponent of p. At degree d p^e, take t=d p^(e−1). The current scaled total is (q^(pt)−q^d)/p≥(q^(pt)−q^t)/p≥pt−1. Raising the exponent by one adds scaled lengths at most pt. Again the intervals join. This proves the full indexed interval for every largest-prime stratum. The strata are disjoint and their unions give the support formula.

For hole-freeness, add the prime stocks in increasing order. Immediately before stock j the accumulated total is h+q^(d_(j−1))−q. A full interval joins its shift by p_j exactly when that total is at least p_j−1. If it is not, the next size (one plus that total) is too small to use p_j or any later stock, and too large for all earlier stocks combined. This proves both directions of the sharp threshold. In particular a large-field bound is not needed to compute the exact holes as a finite bounded sum, and the finite budget can differ from the unrestricted semigroup even at gcd one.