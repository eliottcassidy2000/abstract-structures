# Sharp rare tails for the Armstrong third-shift wheel

Start with [Cauchy's independent Euler law](https://github.com/eliottcassidy2000/math/blob/568b9cb65602d88d74a83d6aa2a77902ab63487c/research/armstrong-fixed-shift-wheel-random-euler-law.md), Z=c₀+Σ g_p(J_p), c₀=log(4/5), with uniform independent residues for p≥5. For a sign s∈{+1,−1}, set
```
m_p(s)=max_j s g_p(j),     B_s(y)=s c₀+Σ_(5≤p≤y) m_p(s),
y_s(x)=inf{y:B_s(y)≥x}.
```
Then
```
−log P(s Z > x) ~ y_s(x)                 (x→∞).
```
In particular, if C_s=s c₀+B_1−1/2−1/3+Σ_(p≥5)(m_p(s)−1/p) with B_1 the prime Mertens constant, then log log[−log P(sZ>x)]=x−C_s+o(1). The inverse-cutoff statement is stronger and does not need a remainder estimate in Mertens' theorem. The classical prime number theorem with its usual zero-free-region error also gives y_s(x)∼exp(exp(x−C_s)), since the partial-sum error in B_s(y) is o(1/log y). This is a tail of ordered local-product limits, not a uniform-in-height result for prime triples.

## Cost of the maximizing collisions

Suppress s. For every sufficiently large p the maximum m_p=1/p+O(p^-2) is achieved at the unique corresponding collision residue with probability 1/p. The next largest value is O(p^-2). The opposite collision has magnitude O(1/p) and probability 1/p. The finitely many initial primes can be kept exactly: their maximizing events have fixed positive probabilities.

Put y=y_s(x), taken for large x, so 0≤B(y)−x=O(1/y). Force every maximizing residue up through (1+η)y for a fixed η>0. By the prime number theorem their log cost is (1+η)y+o(y) and their excess over x is ≫_η 1/log y. The independent remaining tail has mean absolute value O(1/y), hence contributes less than half that excess with probability tending to one. Taking η down to zero proves limsup (−log P)/y ≤1.

## No cheaper way to reach the same tail

Set t=y log y. The tilted moment satisfies
```
 log E exp(t sZ) = t B(y) − θ(y) + o(y),
```
where θ(y)=Σ_(p≤y)log p. Here are details. For sufficiently large p≤(1−η)y, the maximizing term in the single-prime moment dominates. Its log contribution is t m_p−log p, and its relative error is bounded by p exp(−t[1/p+O(p^-2)]). The gap has the same asymptotic 1/p for all such p, and its product with t is at least (1+c_η)log y after increasing the fixed small-prime cutoff. Hence the sum of log errors is o(y). Each fixed small prime contributes its exact maximum times t plus a bounded error, which absorbs its possibly nonunique maximizing event.

In the band (1−η)y≤p≤(1+η)y each log contribution and each proposed main term is O(log y), and by the prime number theorem the band has O(η y/log y) primes, giving O(η y). For (1+η)y<p≤t, remove the noncollision contribution O(t/p²), then bound the remaining log contribution in absolute value by O((exp(t m_p)+1)/p). In this interval exp(t m_p)≤O(y^(1/(1+η))) and the reciprocal-prime sum is O(log log t); the aggregate is o(y) for fixed η, and Σ t/p²=O(log y). For p>t use bounded |t g_p| and E|g_p|≪p^-2 to bound the sum of log contributions by O(t Σ_(p>t)p^-2)=O(1). Finally let η go to zero. Exponential Markov at this tilt gives −log P≥θ(y)+t(x−B(y))−o(y)=y−o(y). This verifies the sharp constant in the inverse-cutoff scale.

The arithmetic point is that the relevant tilt switches near the prime where the maximal mark's payoff t/p first costs its entropy log p. The two signs have different constants because they keep different local maxima, even though both have the same one-over-p leading weight.
