# Sharp spread threshold for a mixed Gilbreath density peak

The [mixed early-phase wheel](https://github.com/eliottcassidy2000/abstract-structures/blob/9656c13286b5ff4786711b1dbc4df7236822def6/abstract-concepts/gilbreath-mixed-phase-wheel-density-two-peaks.md) has limiting profile F(x)=x^k E exp(−xV), where k>0 is the protected-mark count and V is the scaled early hole count. Suppose 0<a≤V≤b. Then **every such mixture has a unique peak** if and only if
```
             k(b−a)² ≤ 4ab.
```
Above this threshold, a two-atom mixture at a and b already has two strict local peaks. For one protected mark the exact spread threshold is b/a=3+2√2; the construction does not need a spread of 100. This is a criterion for the limiting CRT density profile, not a statement about actual consecutive primes or exact unimodality of a finite wheel.

## Proof

Tilt the law by exp(−xV) and write m, v, μ₃, κ₄ for its mean, variance, third central moment, and fourth cumulant. With h=xm, the sign of F′ is the sign of k−h. Also
```
h′=m−xv,    h″=−2v+xμ₃,    h‴=3μ₃−xκ₄.
```
At a stationary point x=k/m. The endpoint inequality v≤(b−m)(m−a) follows directly from E[(V−a)(b−V)]≥0. Dividing by m², the maximum of the upper bound is (b−a)²/(4ab), attained only at m*=2ab/(a+b) when a<b. Thus h′>0 at every crossing h=k when the spread inequality is strict. Because h starts at zero and is at least ax, there is exactly one crossing.

At equality the only possible zero derivative at h=k requires endpoint support and m=m*. Let t=a+b−2m. For this two-atom tilt μ₃=tv and κ₄=(t²−2v)v, by direct expansion. At the exceptional crossing x=m/v and t=2v/m. Hence h″=0 and h‴=2v²/m+2mv>0, so the degenerate crossing still goes upward. Every crossing is isolated and upward; the peak is still unique. The a=b case is immediate.

For strict reversal of the inequality, take x*=k/m* and pick endpoint weights so the tilted mean at x* is m*. The tilt has odds a/b for b versus a, so the original odds are (a/b)exp(x*(b−a)). Now h(x*)=k and h′(x*)<0. Because h starts below and ends above k, there is an upward crossing on each side of x*, giving two strict local maxima. The construction is robust to small perturbations of weights and endpoints. In particular rational endpoint spreads above the cutoff, with rational approximating weights, may be realized by the two-class CRT construction at larger templates.

## Why the support matters

The mean initial hole count alone does not determine a peak. At a prospective optimum the question is whether the *tilted variance* can overcome m²/k. The sharp obstruction is attained by two endpoint populations; no intermediate phase is necessary. In the fixed finite wheel, strict comparisons among separate peak windows persist under compact-uniform approximation, while uniqueness of the limiting peak alone need not rule out microscopic finite-cutoff oscillations.
