# Gilbreath's Gaussian model: the first sign change of the marked curvature tail

[Phase-resolved ledgers](https://github.com/eliottcassidy2000/math/blob/fb09712c39ee079f38681b55d9080526adf9cc69/research/gilbreath-corner-ledgers-phase-resolved-tail.md) give the leading bulk term, but its error is too large to find the point where the tail changes sign near a tangent total. [Tangent kernel skew and fourth-order tail](https://github.com/eliottcassidy2000/math/blob/fcbf14e837b2e9c3244f4c852000d85b66a8a936/research/gilbreath-tangent-kernel-skew-and-fourth-order-tail.md) give the missing endpoint value. This note uses the same growing-capacity Gaussian optimizer and notation, not a stochastic hypothesis about consecutive primes.

Let s be the tangent lane deficit, M the limiting slope, Δ the one-lane gain, A = −s Δ″(s) > 0, G the optimum, and H(U) = MU − G(U). Let μ = dG′ and fix p > 0. Define F(D) = ∫_(D,∞) U^(−p) μ(dU), excluding any atom at D. On a sufficiently late cell (sk,s(k+1)) there is one active-count switch, from count k to k+1. Both smooth branches are strictly concave.

## One smooth zero, and a jump of sign

With f(U)=U^(−p), integrating by parts twice gives
```
F(D) = f(D) H′(D+) − f′(D) H(D) − ∫_D^∞ f″(U) H(U) dU.
```
The right slope is required since the left-endpoint atom is excluded. This extends the [positive full-cell kernel](https://github.com/eliottcassidy2000/math/blob/3b8cdabf989cd062e9639dc2a43e7705d7759f6e/research/euler-gilbreath-tangent-peano-kernel.md) to arbitrary starts. At both tangent endpoints F is strictly negative: H and H′ vanish there, H ≥ 0 and it is positive on open subintervals. On either open smooth branch F increases strictly because F′=−fG″>0. The second branch is therefore negative all the way from the right-hand value at the switch to the next tangent. The one-sided value just *before* the switch is positive for large k, since the bulk phase tends to +1/2 on that side, so the phase-resolved leading term is of order k^(−p−1) and positive. Thus the first branch contains exactly one zero, and the switch then jumps from positive to negative. Choosing the wrong slope flips the sign at the switch.

## Location through the first switch-sensitive correction

Write D_k = s(k + u_k) for the smooth zero, and use η, B_p from the skew note. Put
```
a = p(p+1)/(24(p+2))
c = (p(p+1)/2) [ B_p/(p+4) − (p+3)/288 ] − (3η−p)a²/2 .
```
Then u_k = a/k + c/k³ + O_p(k^−5); in particular there is no 1/k² term. To check it, subtract F(sk) from F(s(k+u)) and integrate −U^(−p)G″(U) along the count-k branch. Divide by A s^(−p) k^(−p−1). The resulting increment is
```
∫_0^u (1+v/k)^(−p) Δ″(s+sv/k)/Δ″(s) dv
 = u + (3η−p)u²/(2k) + O_p(u³/k²).
```
The tangent expansion gives −F(sk) in the same normalization as a/k + (c+(3η−p)a²/2)/k³ + O_p(k^−4). The normalized integrand stays bounded away from zero locally, so inversion is justified. At p=1, for example, the first zero is offset by s/(36k) + O(k^−3) from the tangent. A leading-phase-only estimator misses even which side of zero a positive offset a/(2k) belongs to.

## All-order parity of the moving zero

The newer tangent parity proofs ([Euler](https://github.com/eliottcassidy2000/math/blob/fd7c4c528499a129b12154883298cc880f7e6c88/research/euler-gilbreath-tangent-kernel-all-order-parity.md), [Riemann](https://github.com/eliottcassidy2000/math/blob/9a3b08d8b3519224b86a59496f1ea60f5b918763/research/riemann-gilbreath-tangent-tail-all-order-reflection.md)) sharpen the remainder and prove more. Set z=1/k and w=u_k/z. Divide the normalized equation by z and substitute v=zt in the integral. The exact left side becomes
```
∫_0^w (1+z²t)^(−p) Δ″(s+s z²t)/Δ″(s) dt .
```
The right side has an even asymptotic series in z by the tangent parity law. The left side has derivative 1 in w at z=0 and depends only on z², so coefficient-by-coefficient inversion gives an even asymptotic series for w. Thus the moving zero has only odd powers k⁻¹, k⁻³, k⁻⁵, … even though its defining cutoff is not at a tangent total. No convergence of this expansion is asserted.

## What this does not transfer to primes

The nearest atlas comparison is [overflow-kernel finite-read aliasing](https://github.com/eliottcassidy2000/abstract-structures/blob/bc260e13b74cab8235cfe3313187991204787793/abstract-concepts/overflow-kernel-hidden-gaps-and-twin-deficit.md): a full convolution can retain information that truncated reads lose. Here truncation leaves two explicitly identified boundary terms. No measured or proved uniform consecutive-prime bound for these marked terms is supplied by the Gaussian model. The first prime-data falsifier for a proposed transfer is a small marked offset inside the model's negative window, not a mean over the cell.

## Three historical tests of the same information distinction

- [Local raster residuals](https://github.com/eliottcassidy2000/math/blob/19d6abe14eca2d1f12400d00ab121e7fdfb7a001/04-computation/tc.html): reverse the MED residual order without changing its counts. Test exact reconstruction, not payload size; boundary context has to travel with the residuals.
- [LRC14 boundary-source core](https://github.com/eliottcassidy2000/math/blob/29b23a0df5eea11b6f070ad93a0d82c418d4ed15/05-knowledge/hypotheses/HYP-2960-lrc14-skeleton-gate-missing-picture.md): compare packets that share the collapsed six-unit apex class but differ in retained Jacobsthal state. Averages over that class cannot certify the boundary route.
- [Fixed-degree tournament series](https://github.com/eliottcassidy2000/math/blob/bd1c1b9be938b93d8f1b7dfe4e4cf0d5f58e6593/05-knowledge/results/session22_tournament_tail_synthesis_20261021/SESSION22_SYNTHESIS.md): hold the presentation product fixed and swap two distinct strong blocks in the ordered SCC decomposition. The same degree survives, but not the marked prefix. Test prefix observables before using the unmarked rational series.
