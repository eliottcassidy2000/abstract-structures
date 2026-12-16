# Mixed wheels: odd escape, dyadic diffusion

Combine the [pure odd-wheel escape bound](https://github.com/eliottcassidy2000/math/blob/4b716c66c3786aebb8bdbd7537448b2cd854dca7/research/gilbreath-doubling-collar-odd-wheel-fourier-mixing.md) with the [exact-height three-point formula](https://github.com/eliottcassidy2000/abstract-structures/blob/9b90c973bd47eff532be248da59521373dc4267e/concepts/residue-tree-precision/doubling-collar-height-wheel-equidistribution.md). The latter works on the M classes compatible with the output parity: M=m/gcd(m,2). Write M=2^a q, q odd, and let n=w−k−2 be the number of free bits at height k.

For the normalized center weights u_j=2^(k+1+j)−1, split the Fourier sum by the reduced denominator of t/M. The characters of pure dyadic denominator are exactly those with q dividing t. By the adjacent-pair bound their total is at most

    2 sum_{t≥1} exp(−(π²/10) floor(n/2) t² / 2^(2a)),

and this contribution is zero when a=0.

For every other character α=t/M, the doubling orbit y_j=2^(k+1+j)α never reaches zero because the reduced denominator has an odd divisor greater than 1. Suppose L=2+ceil(log₂ M) consecutive factors all had ∥y_j−α∥≤1/16. Since y_(j+1)=2y_j, then ∥α∥≤3/16, so every y_j in the block lies at distance ≤1/4 from zero. Within that small arc distance doubles exactly, whereas the initial distance is at least 1/M. This is impossible for L consecutive sites. Each complete block therefore contracts that character by at least the factor cos(π/16). The non-dyadic characters contribute at most M cos(π/16)^floor(n/L) to the pointwise relative Fourier error.

Both bounds pass to the exact-height three-point mixture, since averaging translates does not amplify Fourier coefficients. The deleted rightmost point adds O(M 2^(−n)). Thus the relative masses are uniform on all compatible classes when **2^a=o(sqrt(n)) and log M=o(sqrt(n))**. In a pure odd wheel only the logarithmic condition remains. In a pure dyadic wheel only the first condition is needed, and for all heights uniformly it cannot be improved at the diffusive boundary: if k≥a and n/2^(2a) tends to a positive constant, the exact-height mixture retains a nonzero first Fourier coefficient. These are model-input counts; they neither sample consecutive primes nor admit replacing a truncated wheel by the unrestricted wheel.
