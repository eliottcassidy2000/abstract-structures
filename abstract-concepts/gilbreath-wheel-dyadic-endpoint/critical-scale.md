# The wheel moves the endpoint transition to sqrt(rank) times log(rank)/loglog(rank)

**Growing-sieve random model only.** Let M be a power of two, S=√n log n, and let A be the sieve cut-off in a block near the endpoint's mean location. In the model of [Perez Ibarra–Flores Rodriguez, §9](https://arxiv.org/html/2612.17568v1), the endpoint modulo M has TV distance from uniform odd residues tending to zero if M log A/S→0, and tending to one if M log A/S→∞. In this model log A~log log n, so the scale is √n log n / log log n. This narrows the [previous logarithmic window](https://github.com/eliottcassidy2000/math/commit/642cc18b717d85bee44b998c46f389b6587c5a51). No limiting profile at a fixed nonzero M log A/S and no result about actual prime endpoints are claimed.

## Endpoint envelope

Let x be the mean crossing. By (F4), over any bounded window m=x+uS the mean count is n+u√n+o(√n), uniformly on compact u intervals: the logs are log n+O(log log n), and there are O(1) nearby sieve blocks with moduli n^o(1). The variance is n(1+o(1)) because the late retention probabilities tend to zero. Fourier inversion of the count gives the uniform Bernoulli local CLT: with centered, variance-scaled frequency v, the characteristic function tends to exp(−v²/2) with an integrable Gaussian domination from exp(−2V sin²(t/2)). Hence the endpoint measure on a fixed compact u window, up to o(1) in total mass of absolute error, is
```
(1/S) φ(u) (Q/φ(Q)) 1_(gcd(m,Q)=1).
```
Here φ is the standard normal density (and φ(Q) in the ratio is Euler's totient). This follows by multiplying the count's local CLT by the retention probability. Compact-window tails are O(A0^-2) for window radius A0 by the two count-boundary Chebyshev estimates. The same derivation is uniform for conditioning on a preceding exposed success of comparable expected rank, with n counting the fresh successes.

## Upper bound: variance across residues instead of one worst residue

First handle M below n^0.1 using the earlier periodic smoothing bound. Otherwise M is much larger than each Q. Subdivide the compact u window into finitely many intervals on which the Gaussian density changes by at most a given tolerance; also split at sieve block boundaries. On one integer interval, with constant Gaussian multiplier, each odd residue r contributes a sum of L or L+1 consecutive values of F(r+jM), where F=(Q'/φ(Q'))1_(coprime to Q'), Q'=Q/2. The index set of j is constant on at most three residue intervals. The extra at most one term per residue changes the total scaled L1 by O(M/S), since the mean of F over every complete Q' odd-residue addresses is one and the partial-period cost is O(Q'/φ(Q') times Q')=n^o(1).

For any fixed j interval of length L, average the squared centered sum over r modulo Q'. Since M is invertible there, the Ramanujan expansion of F over squarefree divisors d of Q' gives
```
Var <= Σ_(d|Q', d>1) φ(d)^(-2) Σ_(a mod d, (a,d)=1)
          |Σ_(j=1)^L exp(2πiaj/d)|²
    <= C L Σ_(d|Q') d/φ(d)^2
    = O(L log A).
```
The middle bound sums min(L²,Cd²/min(a,d−a)²), which is O(Ld) for all L,d. The divisor sum is the Euler product of 1+p/(p−1)^2, bounded by a constant times the Mertens product. The squared-bound averaging also bounds the sum of absolute deviations on any of the residue subintervals: partition into complete Q' periods and one partial period, and overbound the partial by a full period of this nonnegative deviation. Thus total TV for the compact piece is O((M/S)√(L log A)) with L≤O(S/M)+1. For M log A/S→0 it vanishes. Approximate the Gaussian by steps and then increase the compact radius. The factor 2 from Q/φ(Q) versus Q'/φ(Q') gives uniform mass over odd residues, not over all residues.

## Lower bound: the surviving support

In a fixed compact u window there are O(S φ(Q)/Q + Q) candidate sites per touched block, by periodicity. The Mertens product gives φ(Q)/Q=O(1/log A). Hence the uniform law on odd residues assigns the image of the whole compact window only O(S/(M log A)+n^o(1)/M), tending to zero in the stated regime. The endpoint puts mass at least 1−O(A0^-2) there; send A0 to infinity. The coarse endpoint still has a Gaussian envelope: it is the sparse wheel support inside that envelope that moves the TV scale.
