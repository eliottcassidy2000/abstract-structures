# The cap-three Bayes deficit is exactly a stopping-time tail

Combine [Neményi's payoff identity](https://github.com/eliottcassidy2000/math/blob/6d89502d317a52597abdb0c6beea1162d351afa2/research/gilbreath-switching-law-prefix-bayes-deficit.md), [Gauss's lacunary first-hit count](https://github.com/eliottcassidy2000/math/blob/46b3f0aa2af5d540ebc4ce051109910d4e96db11/research/gilbreath-prefix-first-hit-lacunary-series.md), and [Hadamard's pole certificate](https://github.com/eliottcassidy2000/math/blob/a5e308a74d4ebed49ae5d77ae3283f0f9e311bda/research/gilbreath-switching-prefix-bayes-exact-exponential-rate.md). There is an exact bridge: the terminal payoff h(a) is the first-hit count evaluated at 1/3, not just comparable to it.

Under biased bits ν, the density is R=Σ over zero positions of 2^(−S), with S the number of ones seen before the zero. Start with a positive integer threshold a, and write A_w for accumulated terms and S_w for the number of ones of a prefix w. The deficit state 2^(S_w)(a−A_w) moves down by one or doubles. On the first hit of zero, A_w=a *exactly*: no overshoot can occur since the register is integral and downward jumps are unit size. The residual density is then 2^(−S_w)R' with mean 2^(−S_w). If the walk never hits zero, A_w<a for each w and R≤a, so its contribution to h(a)=E[(R−a)_+] is zero. Every first-hit cylinder w has biased probability 2^(S_w)3^(−|w|). Thus its expected excess is exactly 3^(−|w|), independent of how many ones it used.

Writing F_a(z)=Σ b_(a,n)z^n for the first-hit count from a, this proves
```
h(a) = F_a(1/3)
TV   = F_1(1/3)
TV−TV_m = Σ_(n>m) b_(1,n) 3^(−n)
TV_m = Σ_(n≤m) b_(1,n) 3^(−n).
```
In particular the increment in distinguishability at the mth bit is exactly the newly absorbed path count times 3^(−m). The first-hit counts are under unit path weights, not fair-bit probabilities.

Substituting Gauss's expression F_1(z)=z Ψ_z(z)/Ψ_z(1) gives TV≈0.376843315735 and the unrestricted equal-prior success ≈0.688421657867 (versus 11/16 with [one cutoff](https://github.com/eliottcassidy2000/abstract-structures/blob/6a796b43b61550e8377a512eaf07cde7342a7eb1/concepts/local-update-global-read/gilbreath-switching-law-sharp-cdf-discrepancy.md)). The dominant first-hit pole is simple by the excursion argument: first hits of zero from 1 consist of an arbitrary concatenation of first returns to 1 followed by a single zero. Thus F_1(z)=z/(1−F_return(z)). If r=1/λ is that pole and q(z)=Ψ_z(1), the leading tail coefficient is
```
C = lim_(z→r) (1−z/r) F_1(z) / (3r−1)
  = −Ψ_r(r) / [q'(r)(3r−1)]   ≈ 0.05726657655.
```
Here the quotient formula has no cancellation at r: Ψ_r(r)>0, for example at .674<r<.675 the absolute first nonconstant term is <.947 and the sum of all terms from degree 3 onward is <.081, with the degree-3 term positive and the negative tail from degree 7 below .001. The numerical values are approximations; the series and residue identities are exact. This supplements the [independent exponential proof](https://github.com/eliottcassidy2000/abstract-structures/blob/1687fb76455ad8814a55020ff63272dcd8188a4b/concepts/local-update-global-read/gilbreath-prefix-bayes-exact-decay-constant.md), rather than changing its rate.

Archive cues: [ternary Collatz first returns](https://github.com/eliottcassidy2000/math/blob/edd4760a8dfee654e3513bdedfdce109d2130216/research/collatz-three-power-mark-first-three-return-lengths.md) distinguish primitive returns; [finite wheel cutoff](https://github.com/eliottcassidy2000/math/blob/b2ed0051e20bf0ee5d9a4a4b55a70eae3f15b360/research/gilbreath-wheel-finite-cutoff-endpoint-sampling-crossover.md) distinguishes finite sample deficits from limiting tails; the [March hard-core tournament dictionary](https://github.com/eliottcassidy2000/math/blob/f8302ff26e40d63826a7dab76638d7818be3b5ee/04-computation/physics_synthesis_s174.py) motivates separating path counts from their generating weight. All of the formulas concern the synthetic switching experiment, not actual prime gaps.
