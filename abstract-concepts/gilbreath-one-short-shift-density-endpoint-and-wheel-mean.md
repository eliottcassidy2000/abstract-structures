# The one-short shift density has an endpoint correction and an exact wheel mean

In the [single-short-gap affine shift model](https://github.com/eliottcassidy2000/math/blob/15121752ce1c5792fc5a16577a557975a1fec19a/research/erdos-gilbreath-one-short-gap-exact-affine-shift-classes.md), take L gaps, one short gap z−Δ and the rest z. Put a=i+1, b=L−i, Q=L+1=a+b, and w=max(a,b). Take Δ fixed, positive and even, and vary even z>Δ. All claims are about local residue avoidance or averages of local weights, not actual consecutive-prime frequencies.

## The missing boundary class

For odd p≤Q, if p≤w or p divides Δ, just z=0 modulo p is legal. Otherwise:
- If p<Q, there are exactly 2p−Q legal classes, including zero, as in the original rule.
- If p=Q, **all p classes are legal**. Besides the ordinary representatives 2 through p−1, the short-to-long ratio r=(z−Δ)/z may be 0. Then the short step is zero modulo p and two consecutive offsets coincide, so Q offsets cannot fill p classes. This is the class z=Δ modulo p.
- If p>Q, all classes are trivially legal.

Thus the seven-gap example in the source is unchanged because Q=8, but the density at prime boundaries is corrected.

## Sharp second term for the density of common shifts

Let ρ_L be the natural density **among even starts z** of the admissible shifts, and suppose w/L tends to θ∈[1/2,1]. Write ϑ_odd(w)=Σ_{3≤p≤w} log p. Then
```
log ρ_L = −ϑ_odd(w) + (L/log L)[θ log θ − (θ−1/2) log(2θ−1)] + o(L/log L).
```
Use 0 log 0=0. At perfect asymptotic balance, the extra density loss beyond the forced primorial is exp[−(log 2/2+o(1))L/log L].

Proof. All divisors of fixed Δ are in the forced range for large L. CRT gives the exact product for the density, including the neutral p=Q factor. The optional primes p≤L contribute log(2−(L+1)/p). On compact subintervals of (1/2,1], the [prime number theorem](https://people.math.harvard.edu/archive/113_fall_01/113pnt.pdf) turns the rescaled weighted sums into the integral of log(2−1/x). The endpoint is uniformly integrable: for primes in (v,v+h] with v comparable to L and h≤L/4, each such prime divides binomial(v+h,h), so their count is O(h log(eL/h)/log L). Dyadically splitting a δL neighborhood of L/2 yields an O(δ(1+|log δ|)^2) normalized bound on those logarithmic terms; the interval of width √L contributes O(√L log L) even by trivial counting. The same argument handles w/L approaching 1/2. The integral from θ to 1 has the stated value by evaluating (x−1/2)log(2x−1)−x log x. The asymptotic concerns density, not the least positive repair.

## Exact average of any finite wheel score

For odd p let ν_p(z) be the number of occupied residue classes and set H_p=Σ_{z mod p}(p−ν_p(z)). Then
```
p divides Δ:                    H_p = (p−1)(1+max(p−Q,0))
p does not divide Δ, p≤w:       H_p = p−2
p does not divide Δ, p>w:       H_p = (p−a)(p−b)−max(p−Q,0)+p−2 .
```
To see the last identity, when z≠0 the progression on each side is a consecutive interval after dividing by z. Summing over every relative translation of the second interval, each of the p−a holes of the first side stays empty in exactly p−b translations. The missing translation is r=1, whose complement size is max(p−Q,0); z=0 adds p−2 holes. If p divides Δ, every nonzero z instead gives the same interval and z=0 gives a singleton.

For any finite odd-prime wheel W, the average over even shift classes of the product of normalized local factors is exactly
```
∏_{p∈W} [ H_p / (p² (1−1/p)^Q) ] .
```
This is just CRT, with inadmissible shifts contributing zero. At p=2 the local factor is the common constant 2^(Q−1). For p>w the only placement-dependent term is ab; for fixed a+b it is largest at balance. Shrinking w also never worsens any local score: the two-interval summation gives the common baseline plus additional nonnegative contributions. Thus the most balanced allowed short mark maximizes every truncated mean, not just the score for a fixed shift. No interchange of an unbounded singular-series product with a density limit is being assumed.

A direct small replay checked the occupancy count and H_p identities on 42,336 cases: p=3,5,7,11,13,17,19, 1≤L≤27, all positions, and even Δ from 2 to 32.

## Three archive transfers
- [Bernoulli boundary defect](https://github.com/eliottcassidy2000/math/blob/b687ab7a55ea2f1e9f82177b9987ca0b609e159b/05-knowledge/results/bernoulli_boundary_20260925.md): keep the exceptional endpoint category separate; here a zero short step must not be included in the ordinary nonzero ratio interval.
- [Logarithmically shifted tournament crossover](https://github.com/eliottcassidy2000/math/blob/b687ab7a55ea2f1e9f82177b9987ca0b609e159b/05-knowledge/results/gauss_silent_tournament_carrier_crossover_log_shift_20261212.md): a leading rate misses a real next-scale effect. Here the forced primorial misses the optional-prime loss at scale L/log L.
- [Stride-eight certificate density](https://github.com/eliottcassidy2000/math/blob/b687ab7a55ea2f1e9f82177b9987ca0b609e159b/research/gilbreath-stride-eight-exact-crt-certificate-density.md): a density of certifiable classes and a local weight are different observables. The H_p formula counts pairs of shift and surviving start classes, not merely admissible shifts.
