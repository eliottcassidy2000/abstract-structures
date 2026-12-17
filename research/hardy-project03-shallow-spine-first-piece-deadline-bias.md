# A finite shallow deadline biases the first piece toward small masses

In the [shallow marked partition](https://github.com/eliottcassidy2000/abstract-structures/blob/ac62a3dffb4e24b20913eaa1a03c24c640706495/research/project03-shallow-mark-finite-mass-partition-crossover.md), first arrival is **not** size-biased at finite dimensionless deadline d. For every given mass vector its winning mass is smaller than a size-biased pick in monotone-likelihood-ratio order, strictly if there are unequal masses. The [chronological sampler](https://github.com/eliottcassidy2000/abstract-structures/blob/4b342977d7b21e333b18f598e9f1aebef92a5cfd/research/project03-shallow-spine-exact-chronological-deletion-bridge.md) gives the transition; retaining its atom and integrating also gives the exact difference in means.

## Conditional order

Given fractions a_i, the independent position clocks are Exp(a_i) conditioned to arrive by d. Let S(u) be the probability none has arrived by time u. The hazard for piece i is a_i/(1−exp(−a_i(d−u))). The ratio of its first-arrival probability to its size-biased probability a_i is therefore
```
∫_0^d S(u)/(1−exp(−a_i(d−u))) du .
```
For each 0<u<d the integrand is decreasing in a_i, strictly wherever S(u)>0. Hence the ratio decreases along the ordered masses, which proves the claim (and stochastic domination).

## Exact unconditional gap

Put H=d²+2d and I_j=∫_0^d exp(−u)(d−u)^j du. The first fraction has an atom of mass 2I_0/H at 1 and density
```
[4 I_1 + 2 I_2(1−a)]/H,  0<a<1.
```
Indeed insertion at position u with fraction a contributes 2 exp(−u a). The shifted later points supply exp(−u(1−a)) times the normalizer 2(d−u)+(d−u)²(1−a), or the unit atom when no mass is left. Divide by H and integrate u. Thus the first fraction is precisely a mixture of the terminal atom, a uniform component, and Beta(1,2). Since I_0=1−exp(−d), I_1=d−1+exp(−d), and I_2=d²−2d+2−2exp(−d), its mean is (d²+4d+2−2exp(−d))/(3H).

The [Ewens mixture](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e96bcb264632d930b9a2be352549b99730831719/sources/project03-shallow-spine-poissonized-ewens-and-quantitative-pd.md) gives mean 1/3+4/[3(d+2)] for the size-biased fraction. Subtracting the first-arrival mean, the deadline penalty is exactly
```
2(d−1+exp(−d))/(3d(d+2)) ~ 2/(3d).
```
It is positive for every finite d>0. The exact size-biased law of the untruncated race is recovered as d→∞. This is a conditional position calculation within the spine limit, not a finite-bank or arithmetic inference.
