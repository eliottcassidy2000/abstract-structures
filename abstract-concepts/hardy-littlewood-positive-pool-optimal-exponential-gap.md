# Conditioning positive four-prime pools: optimal exponential approach to 3/2

[Ramanujan’s parity law and inverse norm](https://github.com/eliottcassidy2000/math/blob/0dd84f8f342402fa89d39e96ef4e84198eb74300/research/hardy-littlewood-positive-block-pools-parity-rigidity-and-sharp-noise.md) reduce the optimal first-order amplification of a detectable positive pool to ||1/(1+P)||₁, the sum of absolute Taylor coefficients. Here P(z)=sum_{s=1}^K a_s z^s has nonnegative coefficients with sum one, no lag zero, and maximum forward lag at most K. Let C_K be the infimum of that amplification over detectable P. Then for every K≥2,
`3/2+2^(-(K+1)) ≤ C_K ≤ 3/2+3·2^(-K)/(1−2^(1−K))`.
In particular **the optimal excess is Θ(2^(-K))**. No finite pool attains 3/2. An infinite dyadic geometric pool attains it exactly; finite truncations need just K=log₂(1/η)+O(1) forward lags to approach it within η. If geometric blocks have expected counts proportional to 2^s, the actual pooled counts receive multipliers proportional to a_s/2^s. No weighted prime asymptotic is proved here.

## Lower bound: the missing renewal tail

Put H=1/(1+P) and Q=1−H, formal series with Q(0)=0 and sum of coefficients Q(1)=1/2. Write Q=A−B for coefficientwise positive/negative parts, and let b=B(1). Then H has norm 3/2+2b. We may assume b<1/2 since otherwise the conclusion is immediate. Let s=A(1)=1/2+b<1. The positive renewal series R=A/(1−A) satisfies
`R−P=B(1+P)/(1−A)`.
Its coefficients are nonnegative. Its full mass is 2b/(1−s), so this also bounds its mass past K (where P vanishes). But the terms A^j in R for j>K have no coefficient before K+1, because A has no constant coefficient. They supply at least s^(K+1)/(1−s) to the tail. Thus 2b≥s^(K+1)≥2^(-(K+1)). In particular b=0 requires infinitely many lags.

## Upper bound: truncate the geometric pool, putting the tail on its last lag

The infinite choice P∞(z)=z/(2−z) has H∞=1−z/2 and exactly norm 3/2. For a finite pool take coefficients a_j=2^(-j) for 1≤j<K and put the remaining mass 2^(1−K) at j=K. Then
`(1−z/2)(1+P_K)=1+2^(-K) z^K(1−z)`.
The correction on the right has coefficient norm 2^(1−K)<1; its Neumann inverse gives
`||H_K−(1−z/2)||₁ ≤ 3·2^(-K)/(1−2^(1−K))`.
The two first lags of P_K have opposite parity, so the associated nonlinear recovery theorem applies. At K≥3 the linear-in-2^(-K) correction puts its sole new positive coefficient at lag K+1, giving the more precise amplification 3/2+3·2^(-K)+O(4^(-K)) for this construction. The constants in the lower and upper bounds need not be equal; the exponent in K is sharp.

Connections: [compact log windows](https://github.com/eliottcassidy2000/math/blob/24fb159656657d33d8388a5269fd2e18e8e5b2d4/research/hardy-littlewood-triangle-deficit-causal-finite-window.md) also use a geometric inverse, but here the unrecoverable tail quantifies the cost of **designing** a finite pool; [taper gain per edge](https://github.com/eliottcassidy2000/abstract-structures/blob/fefd17eb6651ec5bebf703ee899b736d18684151/abstract-concepts/four-mark-taper-optimal-small-span-conditioning.md) gives a different setting where the absence of a blind mode is weaker than optimal conditioning; [mixed even-color optimal banks](https://github.com/eliottcassidy2000/abstract-structures/blob/6dbc5d2e72aeadd1c14a38e3ef205be6b0a5b3b5/abstract-concepts/even-zero-sum-color-exact-mixed-bound-equality.md) separate a relaxed optimum from finite exact attainment. None supplies cancellation on actual twin primes.
