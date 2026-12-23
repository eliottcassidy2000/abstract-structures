# Andrica: three boxes and a finite logarithmic spectral bank

A three-box kernel already removes the partial-summation logarithm. It yields a fully explicit (unproved) sufficient condition on only O(log Y log log Y) **real** zero sums per prime, on one finite band. This sharpens the requirement of testing all heights, not the underlying zero estimate itself.

For each prime p≥B=1.836·10^19 set Y=p+sqrt(p), a=log(1+1/sqrt(p)), and L=log Y. Define
```
Tlo=1/(100 a L),   Thi=100 sqrt(L)/a,
T_(j+1)=min(Thi, T_j (1+1/(1000 L))), T_0=Tlo.
```
Assume RH and, only at these independent marked heights, assume
```
|Re ∑_(0<γ≤T_j) Y^(iγ)| ≤ T_j/100.
```
Then Andrica holds for every prime, including the prefix by [Visser's audit](https://www.mdpi.com/2227-7390/6/12/289). The grid has O(L log L) sites because Thi/Tlo=10,000 L^(3/2). This still requires an infinite collection of prime centers; it is not a finite verification of Andrica.

## Positive kernel and certified margins

Let the physical test weight be a times the probability density of three independent uniform variables on [−a/3,a/3], convolved and centered at log Y. It is nonnegative, supported on the exact Andrica interval in log coordinates, has integral a and supremum ≤3/2. Its Fourier kernel is F(u)=sinc³u at u=aγ/3. The [Mellin explicit formula](https://arxiv.org/pdf/1708.04122), applied to Λ(n)/sqrt(n), has a pole term ≥a sqrt(Y)>.999, by symmetry and log(1+u)≥u/(1+u). Its subtracted nontrivial-zero term under RH is 2a times the real weighted sum over positive ordinates. Trivial zero mass is at most a p^(-5/2)/(1−p^(-2)). If no prime is in the window the left side is at most (3/2)log²(2p)/(sqrt(p)log 2), since each prime-power exponent k≥2 permits at most one integer base on the open window by the derivative bound. These two costs are <.001 in total throughout the stated range.

Use the [explicit zero count](https://arxiv.org/abs/2107.06506) N(T)≤T log T on these heights, and its main term plus error to bound any count jump between adjacent grid heights. The main term grows by at most (T−T_j)L≤T/1000 (all grid heights are below Y). The two endpoint errors total <3L. Since 3L/Tlo=300aL²<.001 throughout p≥B, the grid hypothesis gives |Re S(Y,T)|≤.012T everywhere in the band. No hypothesis is needed outside it.

Below Tlo the absolute cost is at most 2aN(Tlo)≤.02. Above Thi, use |F(aγ/3)|≤27/(aγ)^3 and summation by parts on N: the cost is at most 81(log Thi+.5)/(aThi)²<.009. In the middle the endpoint charges total at most .024[a Tlo+27/(aThi)^2]<.001. The weighted variation satisfies
```
∫_0^∞ u |F′(u)|du ≤ 1/3+3+3/2 < 5.
```
For u≤1, use sinc u=∫_0^1 cos(uv)dv to get |F′|≤u; for u≥1 use |F′|≤3/u³+3/u⁴. Thus partial summation in the middle costs at most 6·.012·5=.36. Altogether the zero budget is <.39, too small to hide a prime-free interval. The usual two-box sinc² has infinite weighted absolute derivative variation, due to its oscillatory u^(-1) contribution to u|F′|. Three is the first equal-box convolution order for which this argument pays no logarithm.

## Asymptotic route and archive bridges

The same proof, with Tlo=sqrt(Y)/log²Y and Thi=sqrt(Y) log Y, shows that RH plus [Ford–Soundararajan–Zaharescu Conjecture 3](https://arxiv.org/pdf/0805.2745) implies eventual Andrica through just three boxes. The conjecture covers that entire band (one can take A=3); outside it the absolute costs are o(1). Their unsmoothed Theorem 3 has an o(sqrt(X) log X) error, so positivity here uses the smoothed test rather than discarding that logarithm. The asymptotic statement has no effective cutoff on its own.

Three mathematical connections: the [Pascal decimation constant mode](../abstract-concepts/pascal-decimation-rank-and-constant-mode.md) keeps the main signal while changing scales; the [Gilbreath finite-core certificate](./gilbreath-sharp-cap-uniform-physical-price.md) uses truncation with a separate bound on what falls outside; the [two-shore rare-score law](./rare-two-tail-tournament-extreme-score-law.md) similarly exploits one marked finite restriction without replacing it by independent marginals. Cauchy and Weil independently used four boxes; the new point here is the explicit three-box variation and grid, not that underlying conditional route.
