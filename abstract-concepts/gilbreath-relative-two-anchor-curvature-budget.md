# Relative price anchors bound curvature without an absolute calibration

The [one-anchor moment law](https://github.com/eliottcassidy2000/math/blob/42836430757ebd20f52ecdf7ac44e400197b5616/research/gilbreath-anchor-controls-curvature-by-a-sharp-first-moment.md) requires an absolute bound on the excess at one price. A large common score offset can make that test useless, even though it carries no curvature. A two-price difference still bounds the curvature, with no bound on the absolute excess at either price.

Assume the [weak empirical Brownian block hypothesis](https://github.com/eliottcassidy2000/abstract-structures/blob/a22054c79672492323e61582578bd62aff411dce/abstract-concepts/gilbreath-one-price-anchor-no-profile-assumption.md) at every fixed horizon, with variance rate v and N/h²→∞. Write H_h(r)=h[F_h(hr)−hr+1/2] for the true inverse-price score. Fix 0<a<b, and suppose
```
E = limsup [H_h(a)−H_h(b)−(v/4)(1/a−1/b)] < ∞.
```
No absolute score bound is assumed. Above a, every subsequential scaled curvature limit is the Brownian measure v dr/(2r³) plus a positive measure ν, and
```
∫_(a,∞) min(t−a,b−a) dν(t) ≤ E.
```
Thus all curvature at or above c>a has excess at most E/min(c−a,b−a). These constants are attained in the weak model using one [square-wave seam](https://github.com/eliottcassidy2000/math/blob/54f764ab3eed6fdca911f0304ecd91073d39e1d3/research/gilbreath-periodic-slab-spoofs-same-tape-price-kink.md). If E=0, every compact band strictly above a has its exact Brownian curvature even when the entire price profile drifts upwards.

## Why it needs no absolute bound

For a finite tape, H_h is convex and nonincreasing: it is a maximum of affine responses whose slopes after subtracting hr are all nonpositive. Normalize it by subtracting H_h(b). The relative anchor gives an upper bound at a and the value at b is zero. Monotonicity bounds the normalized profile between a and b, and convexity bounds its downward continuation on any compact interval above b by the secant over [a,b]. Hence every sequence has a subsequence with locally uniform normalized convergence above a.

For the ideal sign-switching score I_h (scaled by h/(2N)), the deletion comparison gives
`H_h(r+2/h)−o(1) ≤ I_h(r) ≤ H_h(r−1/h)+o(1)`.
It follows locally uniformly on (a,∞) that I_h(r)−H_h(b) and H_h(r)−H_h(b) have the same subsequential limits. Equicontinuity here is for the normalized convex profiles, so it does not care whether H_h(b) diverges.

In the [common-cutoff proof](https://github.com/eliottcassidy2000/abstract-structures/blob/b930b2815256576c89d3befe9b398fe7167fabc8/abstract-concepts/gilbreath-weak-limit-curvature-defect-positive.md) use only the decreasing and convex inequalities, not nonnegativity. Their coefficients sum to zero, so subtracting H_h(b) cancels. Splitting into blocks, cutting off by one low-price functional, then sending the cutoff and the block horizon to infinity proves that the normalized limit K(r) minus v/(4r) is nonincreasing and convex. Call this difference D. No lower bound at infinity is required.

A finite nonincreasing convex D has increasing slopes and a limiting slope ℓ≤0. For r in (a,b), integrate the negative slope from r to b. Writing ν=D'' gives
```
D(r)−D(b) = −ℓ(b−r) + ∫_(r,∞) min(t−r,b−r) dν(t).
```
The relative anchor bounds D(r)−D(b) by E: at finite h use H_h(r)≤H_h(a); in the limit the Brownian subtraction leaves an additional (v/4)(1/a−1/r), which tends to zero as r decreases to a. Monotone convergence and ℓ≤0 now prove the budget. Local uniform convergence of the normalized convex profiles gives the corresponding vague curvature convergence. The anchor also necessarily has E≥0, by the same monotonic-defect argument as r decreases to a.

The final estimate is a relative calibration: a nuisance constant, even a growing one, has no effect. It is conditional on the weak block law and does not supply that law for actual primes or the integer Gilbreath wall.
