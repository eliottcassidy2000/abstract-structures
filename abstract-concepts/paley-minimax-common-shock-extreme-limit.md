# Phase locking survives in the extreme-radius variance

In the ordinary split Paley setting, a field contributes one cosine or the two signs of one cosine, by [the full-two-torsion constraint](https://github.com/eliottcassidy2000/abstract-structures/blob/7c81b4ad7a5b0cb7cc4843238caa3971a57884c0/abstract-concepts/paley-full-two-torsion-one-harmonic-frobenius-decoder.md). Consider the conditional phase model with m independent sign pairs and s independent singleton fields after taking the odd-extension limit. Write L=2m+s and suppose L→∞ with 2m/L→ρ in [0,1]. This is a comparison of possible phase families, not an existence claim for larger Paley fibers.

Let M and m₀ be the maximum and minimum of the cosine options and R=(M−m₀)/2 the normalized minimax radius. Put A=arccos M, B=arccos(−m₀). For nonnegative x,y with x,y≤L/2, independently testing each field gives the **finite exact** survival formula
```
P(LA/π > x, LB/π > y)
 = (1−(x+y)/L)^s (1−2 max(x,y)/L)^m.
```
A singleton avoids two disjoint endpoint intervals, whose lengths add. A sign pair avoids the longer distance threshold at *both* ends, because that pair contributes its absolute cosine once to each extreme. Consequently the two rescaled angle minima converge to a common-shock pair (X,Y) with
```
P(X>x,Y>y)=exp(−(1−ρ)(x+y)−ρ max(x,y)).
```
Equivalently X=min(E₊,E₀), Y=min(E₋,E₀), where E₊,E₋ are independent exponentials of rate 1−ρ and E₀ is independent of rate ρ. Rate zero means +∞. The two marginals are Exp(1) for every ρ.

Since R=(cos A+cos B)/2, we get
```
(4 L²/π²)(1−R)  ⇒  X²+Y².
```
This convergence holds for all fixed moments. Each finite rescaled angle has survival at most e^(−x); for x>L/2 this is immediate if there is a sign pair, and otherwise it follows from the singleton formula. Also 2(1−cos a)≤a². These uniform exponential bounds give the needed uniform integrability.

The mean of the limit is **4 for every ρ**, so the leading mean radius deficit is always π²/L². But its variance is
```
32 + 16/(2−ρ)² + 32/(2−ρ)³,
```
strictly rising from **40** for all independent options to **80** for all sign pairs. Indeed E[X²Y²]=4∬xy·P(X>x,Y>y)dxdy; splitting at x=y gives 8∫ y(y+1)e^(−(2−ρ)y)dy. Thus a leading-mean approximation completely loses the phase-lock information that remains in the fluctuation.

A single additional fixed zero option does not change these limits. If there is a sign pair, zero is already inside the range. Otherwise it changes the radius only when the s singletons all have the same sign, an event of probability 2^(1−s).

**Related.** This is a large-option limit, whereas [the mixed-family endpoint tails](https://github.com/eliottcassidy2000/math/blob/ad1b2e7c0be5bedf66daa8c5558b772e0290ffb8/research/shannon-paley-mixed-pair-single-minimax-radius-tails.md) fix the number of options. The [fixed-start Gilbreath erasure ledger](https://github.com/eliottcassidy2000/math/blob/3848e779aa2b324808df774bb2dab6b3b27d36da/research/lagrange-gilbreath-fixed-window-exact-erasure-laws-and-cutoffs.md) provides a separate example of why a shared source must be marked before factoring a distribution. Here the dependence survives exactly as one common exponential arrival, not as a prime-frequency estimate.
