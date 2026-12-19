# Erdős 367/935: the first loss between the tail ratio and the pointwise maximum

Let P_k(n) be the product of the powerful parts of k consecutive integers, and Q_k(n) the powerful part of their product. Write M_k=max_n Q_k(n)/P_k(n). Let A_P(k), A_Q(k) denote their leading natural-density tail constants, in the normalization T^(−1/2)(log T)^(k−1) with **k fixed** while T tends to infinity. Then, as k tends to infinity,

    log(A_Q(k)/A_P(k)) = (1/2)log M_k − (J+o(1)) k/log k,

where J is the absolute constant

    J = ∫₀¹ log((1+1/x)/{1/x}) dx
      = 2 log 2 + Σⱼ≥1 (log(1+1/j))/j
      ≈ 2.64404.

The values at the countably many jump points in the integral are ignored. Thus the square root of the pointwise maximum gives the tail ratio through the entire term linear in k in its logarithm, but overstates it by a factor exponential in k/log k. This is a sequential natural-density statement, not a uniform finite-box bound or a solution of either Erdős problem.

## Local mechanism

The [fixed-window Euler product](https://github.com/eliottcassidy2000/math/blob/c084f957609fcdbd94b2e890af51d12e2e04eff3/research/riemann-erdos367-935-natural-density-powerful-window-tail.md) and [congruence tilt](https://github.com/eliottcassidy2000/math/blob/2a3700f7cae4986822c03fd1bee91fa49eb2f339/research/riemann-erdos367-935-extreme-window-congruence-tilt.md) give the local factor of A_Q/A_P as F_Q(p)/F_P(p), with F=E[p^(E_p/2)]. If c and b count multiples of p and p² in the window, the exponent difference is Δ=c−b for c≥2 and 0 otherwise. The [marked CRT maximum](https://github.com/eliottcassidy2000/math/blob/3745a4f807bfd7901434f02cb23442be339b5d8d/research/erdos-powerful-block-growing-width-sharp-conversion.md) gives M_k=∏_{p<k} p^maxΔ. Since F_Q/F_P is a P-tilted expectation of p^(Δ/2), the local log loss

    L_p = (maxΔ)(log p)/2 − log(F_Q(p)/F_P(p))

is nonnegative and bounded by half the range of Δ times log p. Primes p≥k contribute zero.

Set x=p/k and ρ={k/p} unless p divides k, in which case set ρ=1. For p>√k with p<k, the maximum m=ceil(k/p) is at least 2 and is attained when c=m and b=0. The c=m residue classes mod p have Haar mass ρ. Within any mod-p class of marked count c, either no site is divisible by p² or exactly one is, the latter with conditional probability c/p. For a hit at p² the conditional half moment of its valuation is H_p=p+√p. This gives

    F_P(p) = 1 + (k/p²)(H_p−1).

For c≥2 the conditional Q half moment is exactly

    p^(c/2) [1−c/p+(c/p)H_p/√p].

For c=1 the conditional moment is instead 1+(H_p−1)/p. On any compact range x≥ε away from ρ=0, the contribution from c=m, b=0 dominates the normalized Q moment; the other terms are O_ε(p^(-1/2)). Also F_P(p)=1+1/x+O_ε(p^(-1/2)). Thus uniformly there,

    L_p = log((1+1/x)/ρ) + o(1).

The two terms have different origins: ρ is the fraction of phases realizing the maximum c, and 1+1/x is the size of the sitewise half-moment tilt. The latter term is not produced by uniformly weighting the CRT phases.

## Uniform integrability at the resonances

Put X=k/(log k)². For p≤X and large k, c≥2 always, and the two counts c and b each vary by at most one, so L_p≤log p. Their sum is O(X) by the Chebyshev prime bound, negligible against k/log k.

For p>X we have p²>k. Keeping just c=m, b=0 in F_Q gives

    0 ≤ L_p ≤ −log ρ + log(1+2k/p) + O(k/p²).

The last term sums to o(k/log k). The middle term on X<p≤εk has sum O(ε(1+log(1/ε)) k/log k) by splitting into dyadic intervals and using the prime counting upper bound.

For the first term, when k^(-1/4)≤δ≤1 and p>X, the constraint 0<{k/p}<δ puts p in the intervals (k/(j+δ), k/j), with 1≤j≤(log k)². Their total length is O(kδ) and each full interval has length ≫k^(3/4)/(log k)^4. Apply the interval prime bound O(Y/log Y) from [Montgomery–Vaughan, The Large Sieve, Theorem 2](https://doi.org/10.1112/S0025579300004708) to these full intervals. The number of qualifying primes is O(kδ/log k). For 0<ρ<k^(-1/4) use the integer count O(k^(3/4)+(log k)²) instead; all nonzero ρ are at least 1/k. Summing −log ρ by layer cake therefore bounds its contribution on 0<ρ<η by

    O(η(1+log(1/η)) k/log k) + o(k/log k).

Primes exactly dividing k have ρ=1 under our convention and contribute negligibly (at most log₂k such primes). To handle −log ρ on x≤ε, first truncate at fixed η; the bounded part there costs O(ε log(1/η) k/log k), and the discarded part has the preceding bound. These estimates justify removing both cutoffs after applying the prime number theorem on compact subintervals away from the jumps. Thus (log k/k)Σ L_p→J.

Finally substitute t=1/x−j on the interval x∈(1/(j+1),1/j) and integrate −log t against (j+t)^(-2); the integral equals log(1+1/j)/j. The other term integrates to 2 log 2.

## Scope and neighboring mechanisms

This follows the [sharp growing-width conversion](https://github.com/eliottcassidy2000/math/blob/3745a4f807bfd7901434f02cb23442be339b5d8d/research/erdos-powerful-block-growing-width-sharp-conversion.md) and complements the [uniform-phase large deviations](https://github.com/eliottcassidy2000/math/blob/3745a4f807bfd7901434f02cb23442be339b5d8d/research/gauss-erdos-powerful-conversion-large-deviations.md). It selects the extremal phases under a half-moment tilt, not the Gaussian bulk. The pointwise conversion source gives log M_k=k log k−c k+o(k); the new J term is stated relative to the **exact** M_k, not as a remainder estimate for that two-term expansion. No interchange of the k and T limits is used.
