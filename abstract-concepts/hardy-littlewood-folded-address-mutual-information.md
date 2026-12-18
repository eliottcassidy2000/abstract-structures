# Folded twin carry addresses have bounded mutual information at positive mass

This develops [sparse folded-graph deletion](https://github.com/eliottcassidy2000/abstract-structures/blob/13c778ad19bb8bca47e4313ced4004a7390a7b8e/abstract-concepts/hardy-littlewood-folded-address-sparse-graph-deletion.md) and [weighted row deletion](https://github.com/eliottcassidy2000/math/blob/7e97633dc4fc7528694bc6997f607849a9823766/research/hardy-littlewood-folded-exceptions-weighted-row-entropy.md). Fix a switch sector and use the same actual twin-prime measure w(a,b), with total mass m and L=log X. Let s_b=0 if the second coordinate is a prime mark, 1 if it is a switched integer cofactor. For `m≥m_0>0`, with P=w/m,

    I_P(a;b)=O_(m_0)(1),
    H_P(b|a)=E_P log b + s_b log L + O_(m_0)(1).

Logs and entropies are natural. More generally the estimates may be written for arbitrary positive m with error O(1/m + |log m|). Neither statement asserts a positive lower bound for m or independence. The entropy does not come from a uniform distribution on integers: a switch changes the second-order information by log log X.

## Product comparison across the seam

On a prime-address coordinate put A(a)=G(a)log a and allow only primes; on an integer coordinate put A(a)=G(a), where G(t)=∏_(p|t,p≥5)(1−4/p)^−1. Define Q_A(a) proportional to A(a)/a on its allowed support up to sqrt X, and analogously Q_B. Both normalizers are comparable to L. This uses the prime harmonic sum and the convergent squarefree expansion of G for the upper bounds, and G≥1 for the lower bounds. Write Q=Q_A⊗Q_B.

Let ρ=max(1/2−log(a)/L,1/2−log(b)/L), always nonnegative after folding. The [sparse-set sieve](https://github.com/eliottcassidy2000/math/blob/e2531254b98dc9d6fe10ba2a9bc2025357ea21af/research/hardy-littlewood-finite-x-sparse-set-deletion.md) gives individually w(a,b)/Q(a,b)≪ρ^(−(2+j)) when ρ≥C/L, using log(X/lcm(a,b))≥ρL and testing j switched quotients along with both original primes. Folding changes the distance from the original seam by at most O(1/L) because n is in the fixed dyadic window. Thus w{ρ≤r}≪r+1/L by the one-coordinate prime sieve. At ρ<C/L the literal CRT count gives w≪L²/(ab), so w/Q≪L⁴; its contribution to ∑w log_+(w/Q) is O(log L/L). On the remaining dyadic shells, log_+(w/Q)≪1+|log ρ|, so summing O((k+1)(2^(−k)+1/L)) up to k≈log₂ L gives O(1). Hence D(P||Q) ≤ C/m + log(1/m). The product-reference chain rule decomposes D into I_P(a;b)+D(P_A||Q_A)+D(P_B||Q_B), all nonnegative.

## From comparison to conditional entropy

Writing B(b) for the weight on the second coordinate and Z_B for its harmonic normalizer, the cross-entropy is E log b+log Z_B−E log B(b). The single-address sieve gives w_B(b)≪Q_B(b) even at the seam (the untouched coordinate logs sum to at most L and the single progression has length ≫sqrt X). Consequently E log G(b)=O(1/m): in the integer case use G log G≤G² and the convergent squarefree expansion of G², and in the prime case G(p) is bounded. If unswitched, E log log b = log L+O(1/m): the harmonic sum restricted to log(b)/L≤t is O(t+1/L) after normalization, and the log distance from 1 is at most O(log L) at b=2. If switched there is no log-log contribution inside B. Since log Z_B=log L+O(1), subtract D(P_B||Q_B) and I_P(a;b) from the cross-entropy to obtain the stated conditional entropy.

For example, on a positive-mass sector where log b is of order L on average, no deterministic reconstruction from a plus o(L) extra bits can recover b on that sector with certainty. Equally importantly, constant information is not vanishing information: this estimate leaves order-one structured dependence and the Hardy–Littlewood main term open.
