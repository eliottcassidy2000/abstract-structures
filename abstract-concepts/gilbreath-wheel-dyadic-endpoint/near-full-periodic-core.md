# The near-full deletion crossover keeps the wheel's first Fourier mark

This transfers the [near-full deletion crossover](https://github.com/eliottcassidy2000/math/commit/14497d110b91cefdd5789a4144370da398d718b9) from the unmasked lattice to any fixed periodic leftover wheel. Let W be the period in lattice slots, K the number of eligible positions E per period, a the physical spacing, and e the independent deletion probability on those eligible sites. Put b=aW/K (the mean spacing of eligible sites), and let
```
c_k = (1/K) Σ_(j in E) exp(2πikj/W).
```
Let m be the smallest positive k with c_k nonzero, and w=|c_m|exp(−2π²m²/(aW)²). For a squarefree CRT unit core this is m=1 and |c_1|=1/K. The thresholds as a,e→0 are w and b, not w and the raw spacing a:

* If e/w→c finite, TV/w tends to (c+∫₀¹|c+2 cos(2πu)|du)/2. This includes zero and the kink at c=2.
* If w≪e≪b, TV~e.
* If e/b→t in (0,∞), TV/b→t F(t), with F the Poisson-weighted Gaussian TV profile.
* If e/b→∞, TV~√(be)/(2π^(3/4)).

These are statements about the limiting partially marked likelihood, not a bound for finite-rank endpoints or the prime tape.

For proof choose the spatial shift uniformly on one full period aW. Before deletions the normalized Gaussian sum G=bΣ_eligible φ has mean one. Poisson summation gives G−1=2w cos(2πmU+arg c_m)+o(w) uniformly in U, with smaller harmonics bounded exponentially. This cosine has the same law as cos(2πU). If Y=bΣ_deleted φ, then (1−e)(X−1)=G−1+e−Y, with E Y=e. For the first two regimes, rewrite |x−Y|=|x|+Y−2min(x_+,Y), taking x=G−1+e. On any bounded physical interval deletion probability is O(e/b), uniformly in the phase by periodicity. Outside it the omitted mean of Y is exactly e times the Gaussian tail. Thus the clipping contribution is little-oh of max(e,w); taking expectations gives the first two formulas.

In the third regime the [equal-cell lattice coupling](https://github.com/eliottcassidy2000/abstract-structures/commit/b960343f9f0765d21d6c55ee3c2d6d5d95079690) applies to the deleted sites, not the survivors, at matching intensity e/b. It couples Y/e to the Poisson normalized sum with expected absolute error O(e+aW). The periodic term is o(b), so TV/e tends to F(t). In the last regime, bΣ_eligible φ²→∫φ² uniformly in phase by periodic Riemann sums. The centered deletion variance is asymptotic to be∫φ²; the maximum summand O(b) is little-oh of its standard deviation. Conditional Lindeberg and bounded second moments give the mean absolute Gaussian fluctuation. The exponential wrapped term is negligible. This gives a practical dictionary: the first lost comparison is set by the first surviving Fourier harmonic, while the second threshold is set by the density of eligible sites, not the grid cell width.
