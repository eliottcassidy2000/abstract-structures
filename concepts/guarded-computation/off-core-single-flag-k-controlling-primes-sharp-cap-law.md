# The sharp one-flag amplification grows linearly for every k

Extend the [two-prime exact bias](https://github.com/eliottcassidy2000/math/blob/14abdf54620a4f0fbfb6c251b795ec6502317cc0/research/fermat-gilbreath-single-off-core-flag-sharp-two-prime-bias.md). In this model k≥2 retained flags are controlled by k distinct primes, one legal capture bucket each. One outside flag can clear at one legal bucket on **each** controlling prime, and there are no auxiliary primes. Every prime has at least two legal choices and at most B. Condition on the outside flag clearing. For fixed k, the sharp asymptotic maximum of

    P(all k retained sites clear | flag) / (average posterior marginal)^k

is **(k/(2k−1))^k B + o(B)** as B grows. The lower construction uses actual CRT addresses, with one protected endpoint, and the prime 3 plus k−1 large primes near B.

## Reduction to one coincident bucket

Write p_i=1/a_i, R=1−∏(1−p_i), and R_{−i}=1−∏_{l≠i}(1−p_l). If the retained bucket coincides with the outside bucket at prime i, its posterior marginal is p_i/R; otherwise it is p_i R_{−i}/R. If no buckets coincide, complete retained clearance cannot coexist with the observed outside clearance. If at least one coincides, the numerator is ∏p_i/R regardless of which matching buckets are chosen. Adding a second coincidence only increases the mean, so an optimum has exactly one coincident index j. For any fixed rates choose one with smallest p_i: changing the i-th bucket from distinct to coincident adds p_i(1−R_{−i})/R to the mean numerator, proportional to p_i/(1−p_i).

## Upper constant and attainment

Let P=max p_i. If the dominant index is coincident the ratio is bounded by a constant depending on k, since all distinct-bucket marginals have R_{−i}≥P and R≤kP. Otherwise the same argument for every nondominant index, and R_{−dominant}≥1/B, gives ratio ≤k^(k−1)PB. Hence if P→0 the normalized ratio divided by B goes to zero. If two rates are bounded away from zero, every R_{−i} is bounded away from zero and the ratio again is O(1).

It remains to take a single dominant rate P bounded away from zero, and write the remaining k−1 rates as λ_i/B, λ_i≥1. If the sum of the λ_i diverges, the normalized ratio tends to zero: the sum of posterior marginal numerators is bounded below by a constant times that sum divided by B, while the product of the k−1 λ_i is at most their average to the (k−1)-st power. Along the only remaining case, pass to limits of P and the λ_i. Put Λ=∑λ_i, j the coincident small index. The dominant posterior marginal multiplied by B tends to Λ, the small distinct marginals to λ_i, and the coincident one to λ_j/P. The full-clearance numerator multiplied by B^(k−1) tends to ∏λ_i. Thus the normalized ratio tends to

    k^k ∏λ_i / (2Λ + (1/P−1)λ_j)^k.

This is maximized by taking P=1/2 (the largest allowed). For fixed λ_j, AM-GM on the other λ_i reduces their optimization to a common x≥1. The unconstrained maximum in x is 3λ_j/4, so for λ_j≤4/3 choose x=1; then the resulting expression is decreasing for λ_j≥1 (its stationary point would be at 2(k−2)/(3(k−1)), below 2/3). For λ_j≥4/3 choose x=3λ_j/4; the optimized expression is proportional to 1/λ_j, so again cannot improve at λ_j=1. For k=2 there are no other small rates and the expression is directly decreasing in λ_j. This proves the stated constant, attained at P=1/2 and all λ_i=1.

For actual primes take the one marked endpoint at residue 0, p=3 for the dominant prime, and k−1 distinct primes with p/B→1, which exist by the prime number theorem with fixed relative intervals and diagonal choice. At each prime use residue 1 for the outside flag; use residue 2 for the retained capture except at exactly one small-rate prime, where use 1. Set each retained site to residue 0 at the other primes and realize the resulting distinct addresses by CRT. This verifies all physical-bucket assumptions.

This optimizes an amplification ratio, not the absolute chance of complete clearance (which tends to zero in the extremizing family). It does not apply to auxiliary primes, multiple outside flags, or retained flags governed by several primes. See the [signed covariance law](https://github.com/eliottcassidy2000/abstract-structures/blob/2d7b296890256025c6ce421eb621c48a54881975/concepts/guarded-computation/one-off-core-crt-flag-signed-covariance-law.md) for the simultaneous pairwise interpretation.
