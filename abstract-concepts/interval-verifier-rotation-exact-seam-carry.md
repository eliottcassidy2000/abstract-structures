# The integer seam at a resonant interval-verifier cadence

Take exact levels E=<q,…,q+D>, 1≤D<q, and a=ceil((q−1)/D), so the conductor is qa. Sample levels k_n=b+mn, 0≤b<m. The [cadence rotation limit](https://github.com/eliottcassidy2000/math/blob/ac988efdc26e1f09da32e61c7fd5f68a4e0694a7/research/singleton-verifier-cadence-rotation-limits.md) for D=1 leaves profiles that coincide with the gap boundary to an integer carry. This formula gives the carry for any width D.

Choose positive integers A,B (typically a rational approximation A/B to m/q), put e=Bm−Aq, and write n=Bj+s with 0≤s<B. Set b_s=b+ms. Then
```
H= floor((b_s+e j)/q),
k_n is a gap  iff  b_s+(e−DA)j − (q+D)H > 0.
```
Indeed k_n=Aqj+(b_s+e j); its q-quotient is Aj+H and its remainder is b_s+e j−qH. A level is a gap precisely when the latter exceeds D times the former. This is an exact integer rule even for negative e. On each branch H=ℓ it is a single affine inequality, so the visible indices are an explicit integer interval, obtained by intersecting the two floor bounds, that inequality, and the preconductor index bounds. In particular the matched slope e=DA reads only b_s−(q+D)ℓ on that branch, not the fact that the two limiting slopes agree.

**Example, every width.** At m=q+D, b=0 samples no gaps. At the same stride b=1 samples only gaps before the conductor: for j=0,…,a−1 the residue is Dj+1≤q−1 while the quotient is j. The two phases can have the same scaled limit, including fixed D as q grows. A single marked unit changes everything, and the first-hit law for uniform initial gaps does not say otherwise.

**Macroscopic scale.** Suppose a→∞ and m/q→α>0. If α is irrational, or if α=A/B is rational and a|m/q−α|→∞, any nonzero fixed residue frequency sums to o(a) on a macroscopic index interval by the geometric progression formula. For rational α, frequencies divisible by B have denominator asymptotic to a nonzero constant times |m/q−α|. This gives joint equidistribution of x=k_n/(qa) and y=(k_n mod q)/q. The gap boundary differs from y=x by O(1/a), since Da/q=1+O(1/a). The gap-prefix law, normalized by all preconductor samples, is x−x²/2.

If instead α=A/B and a(m/q−α)→η finite, on n≡s mod B the limiting residue is {β+As/B+(η/α)x}, with β=lim b/q if that limit exists. For branches that spend zero measure on the threshold or wrap seams, average their gap indicators with weight 1/B. On a coincident threshold use the displayed carry formula; the first-order phase need not determine even the limiting gap fraction. The rule and the usual representability dynamic program agreed on 312,462 sampled levels in a finite replay (3≤q≤28).

This is a statement about a verifier's exact-level monoid, not a rotation model for consecutive primes. It complements both the [phase-uniform small-stride profile](https://github.com/eliottcassidy2000/abstract-structures/blob/a93d516fb00c1b81f2d47036255cc71303ff90c8/abstract-concepts/interval-verifier-sampled-gap-density-and-residue-aliasing.md) and the [global first-hit invariance theorem](https://github.com/eliottcassidy2000/math/blob/640b06620b2ddd58ba5b33821659bab2ac978feb/research/numerical-semigroup-global-first-hit-word-invariance.md); the latter changes steps on a uniform set of possible starts, while here the sampled phase is deliberately fixed.
