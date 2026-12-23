# Named square-margin volume obstructions
At side n=2p−3 and modulus p≥3, [incompatible total ranges](./modular-square-margins-seven-and-volume-obstructions.md) have uniquely oriented high and low shores. All named high deficits and low excesses are arbitrary weak compositions of M=p−3 in K=2n boxes. Every deviation is smaller than the residue alphabet cap. Hence the labeled count is 2 binom(5p−10,p−3), the factor two choosing which shore is high. At modulus seven there are 25,300 named pairs, compared with 20 histogram pairs.

The high deficit D has mass binom(n+d−1,d) binom(n+M−d−1,M−d) / binom(2n+M−1,M) at d, by composing separately on each shore. This is beta-binomial (integrate a binomial against a beta(n,n) density), with mean M/2 and variance M(2n+M)/(4(2n+1)) ~ 5p/16. This is the named square-margin volume model, not the unlabeled tournament Landau-failure model.

For threshold h≥1, let X_h count coordinates of deviation ≥h. Prescribing r such coordinates subtracts rh from the free mass, so
```
E[(X_h)_r] = (K)_r binom(K+M−rh−1,M−rh) / binom(K+M−1,M)
```
with falling factorials and the numerator zero for rh>M. Inclusion–exclusion gives the finite maximum law. For h=log₅K+O(1) each fixed-r ratio is 5^(−rh)(1+o(1)), by multiplying the rh factors (M−i)/(K+M−1−i). Along subsequences with K5^(−h)→λ, X_h converges by factorial moments to Poisson(λ), and the chance of no deviation ≥h tends to exp(−λ).

Archive analogues: [Cayley–Delannoy signed budgets](https://github.com/eliottcassidy2000/math/blob/1786196304e980e9b3a54ea8e2ddfb3f3b659aae/04-computation/README_cayley_delannoy.md) permit both signs, unlike these oriented boxes; [fixed-mass color Gaussian](https://github.com/eliottcassidy2000/math/blob/1786196304e980e9b3a54ea8e2ddfb3f3b659aae/research/hardy-jordan-robust-bank-fixed-mass-joint-length-color-gaussian.md) also retains a shore split; [largest-block saddle control](https://github.com/eliottcassidy2000/math/blob/1786196304e980e9b3a54ea8e2ddfb3f3b659aae/research/cauchy-jordan-two-read-full-sparse-saddle-largest-block-law.md) distinguishes total mass from extreme size in another model.
