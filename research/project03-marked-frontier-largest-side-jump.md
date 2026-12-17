# The extreme frontier jump lives in a shrinking root neighborhood

In the [limiting spine process](https://github.com/eliottcassidy2000/abstract-structures/blob/b4a9ae6e91983c4e310438ba11e16c2ab6db0bcb/research/project03-marked-frontier-immigration-and-independent-gaussian.md), condition on mark depth t>0. Let M_t be the largest jump by t. Write λ_h=π²(2h+1)². The exact expression is
```
P(M_t≤x)=exp(−A_t(x)),   A_t(x)=4∑_(h≥0) ∫_(1−t)^1 exp(−λ_h x/c²) dc/c.
```
At the two ends this gives
```
−log P(M_t≤x) ∼ t/√(πx)         (x↓0);
P(M_t>x) ∼ 2exp(−π²x)/(π²x)    (x→∞).
```
Given a jump larger than x as x→∞, it is asymptotically unique. If r_x is its position, x r_x converges to the exponential law with rate 2π², independently of the fixed t>0.

Indeed the linked local Lévy density in the jump size y at r=1−c is 4c^(−3)∑ λ_h exp(−λ_h y/c²). The independent-increment law is realized by its Poisson points (the summed sizes of the small points have finite expectation). Integrating y>x gives the displayed intensity. For small x, √x times the local intensity tends to 1/√π at each fixed c>0, by the Riemann sum over positive odd indices in a Gaussian. The bound by an integral over consecutive positive integers is uniform in c, allowing dominated convergence even for t=1.

For large x only h=0 matters: all others have λ_h≥9π². With v=x(c^(−2)−1), the first term becomes
```
2exp(−π²x) ∫_0^[x((1−t)^(-2)−1)] exp(−π²v) dv/(x+v).
```
The upper endpoint tends to infinity (it is infinite for t=1), giving the stated equivalent. The same integral, restricted to v above a fixed threshold, shows that the conditional v converges to Exp(π²); on this scale v=2xr_x+o(1). The mean exceedance count tends to zero, so more than one such point has vanishing conditional probability. The small jumps see the whole spine, but the largest jumps forget its positive macroscopic length.

These statements take the bank-process limit first. They concern optimal physical read banks, not an arithmetic rotation.
