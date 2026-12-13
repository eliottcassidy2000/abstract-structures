# A dual-large-sieve bound closes the unconditional likelihood wheel

This closes the *lower* band left by the [odd-phase tail bound above k](https://github.com/eliottcassidy2000/abstract-structures/blob/1949da246652c348da60bcbb03657f888da7e42f/abstract-concepts/gilbreath-artin-nonartin-tail-above-linear.md). It uses the [dual additive large sieve of Montgomery–Vaughan, Theorem 1](https://personal.science.psu.edu/rcv4/personal/Publications/large_sieve.pdf#page=1), rather than assuming residue independence when the product of two primes exceeds the penultimate coordinate range.

**Result.** On uniform unscreened two-tail shapes, the full non-Artin log-likelihood converges in distribution to the independent fixed-wheel law. More precisely for B≥5 its centered-band error below k satisfies
```
|| sum_(B<p≤k, non-Artin) log R_p ||_2
    ≪ 1/sqrt(B log B) + 1/sqrt(log k)
```
whenever B≤k. The already proved upper tail p>k tends to zero in L^1. If the Artin Euler product is positive, the same growing-wheel law holds on the admissible shapes. In the vanishing-product regime the statement under the known counting asymptotic is narrower: the entire conditional non-Artin contribution from p>log k tends to zero in mean, but we do not identify the conditional limit of the remaining small wheel.

## Marks and centered Fourier bands

Let S_p be the unchanged prefix residues, s_p=|S_p|, and m_p=p−s_p. For non-Artin p, m_p≥p/2. With U,V the two shifted offsets, write I_p(x)=1[x lies in S_p]. Let E_p be the flag that the two offsets are equal modulo p and outside S_p, so the number of new classes is 2−I_p(U)−I_p(V)−E_p. Taylor expansion of the exact local likelihood gives
```
log R_p = (I_p(U)−s_p/p)/m_p
        + (I_p(V)−s_p/p)/m_p + E_p/m_p + O(p^(-2)).
```
The error is uniform. Given the penultimate parameter u, V ranges along a progression of step 4 and length L(u)≥k; hence Pr(E_p)≤1/p+1/k. The L^2 triangle inequality bounds the sum of E_p/m_p above B by ∑(1/p)(1/p+1/k)^(1/2), which is at most O(1/(sqrt B log B) + loglog k/sqrt k), using elementary dyadic prime counts. The deterministic p^(-2) terms are smaller.

For either centered term, pass to the integer parameter of the affine progression (step 8 for U and step 4 for V). Each prime's function has frequencies a/p with a≠0 and squared Fourier coefficient sum at most 1/m_p² by Parseval. For primes Q<p≤2Q these reduced frequencies are distinct and separated by at least 1/(4Q²) on the circle. On an interval of length L≥c k the dual large sieve therefore gives mean square
```
≪ (1+Q²/L) Σ_(Q<p≤2Q) 1/p²
≪ (1+Q²/k)/(Q log Q).
```
For U the marginal weights of the u values are at most C/k, so the unweighted interval estimate controls them as well. For V the bound holds conditional on every u and is unchanged by the starting phase of its interval. Sum the square roots over dyadic Q between B and k. The terms growing as sqrt(Q/(k log Q)) are geometrically dominated by the band near k, with total O(1/sqrt(log k)); the decaying terms give O(1/sqrt(B log B)). Also loglog k/sqrt k is O(1/sqrt(log k)). This proves the estimate without any Artin hypothesis.

## Limits and what remains under conditioning

For each fixed finite wheel, CRT yields independent pairs of uniform residues in the growing shape family, so finite log-likelihoods have the exact fixed-wheel law. In that independent model the log factors have summable mean and variance: the centered terms vanish in expectation, the equality mark costs O(p^(-2)) in expectation, and each log factor is O(1/p). Therefore the fixed-wheel limit exists. The low-band bound and the unconditional upper-tail estimate then give convergence in distribution of the full finite-cap non-Artin log-likelihood to that limit. No moment convergence of the exponentiated full product is asserted here.

If the [Artin Euler product](https://github.com/eliottcassidy2000/math/commit/decef8192de09c509dd44a1a58da1e80970358f7) is positive, the full passing event has a limiting positive mass. Truncating the Artin condition to a fixed bank changes that event by asymptotically arbitrarily small probability as the bank grows; the fixed Artin and non-Artin banks are independent by CRT. Together with the unconditional tail estimate this establishes the same limit conditioned on full passing in this positive-mass case.

More generally assume the [two-tail admissible counting bound](https://github.com/eliottcassidy2000/math/commit/570e1c10b8e2c866aa09acb7e0e1a9623540221d) under the cited Hooley hypothesis, giving admissible fraction ≫(log k)^(-2δ), 2δ<1. Use B=log k. By Cauchy–Schwarz, dividing the low-band L^2 bound by the square root of this fraction gives conditional mean error O((log k)^(δ−1/2)); the upper band dies by the earlier L^1 bound divided by the fraction. This removes p>log k but not the range of growing small primes under vanishing-mass conditioning. Nothing here asserts occurrence on consecutive primes.
