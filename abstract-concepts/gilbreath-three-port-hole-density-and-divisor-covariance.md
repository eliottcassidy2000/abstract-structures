# Typical three-port Gilbreath menus: Gaussian density and divisor covariance

Fix 3t≤D. Choose uniformly from the nonempty hole sets H⊆[1,t] whose two-difference full square can be witnessed by exactly three old middle values. This is an independent-menu ensemble, not a model of prime gaps. The [three-port difference criterion](https://github.com/eliottcassidy2000/math/blob/273891ccbbf492fded61f356ff63dcfc3b119b73/research/weil-gilbreath-one-sided-hole-exact-three-port-difference-test.md) and [count and unique-marker limit](https://github.com/eliottcassidy2000/math/blob/f655006ac4584bcb151adeb030b545e0eb27cd63/research/nemenyi-gilbreath-three-middle-hole-menu-asymptotics.md) allow a sharper statistical description.

Write φ=(1+√5)/2, ρ=φ/√5, μ=(1−1/√5)/2, and σ²=1/(5√5).

1. The hole count H_t=|H| satisfies (H_t−tμ)/√t → Normal(0,σ²). In particular the typical density is about 27.64%, quite different from the chance that there is *some* adjacent pair of holes. The limit is independent of the first-hole and missing-distance marks, in the sense of joint weak convergence to the product law.
2. For 0<α<1, put i=⌊αt⌋ and X_j=1[j∈H]. For each fixed positive lag ℓ the bulk covariance has the limit
```
μ(1−μ) (1−ρ) sum_{u | ℓ} ρ^(u−1) (−φ^(-2))^(ℓ/u).
```
For example, adjacent bulk sites have negative covariance. At lag 2 the u=1 channel contributes a positive term and u=2 contributes a larger negative term. These are correlations *within* the qualifying ensemble, not statements about unconditioned random holes.

## Proof

By the marked count, a typical qualifying menu has exactly one missing difference u at most its first hole r. The pair (r,u) is tight, and u has limiting law (1−ρ)ρ^(u−1). Replacing the unmarked ensemble by the marked one has total-variation error tending to zero: under uniform marked sampling the proportion of menus with a repeated marker tends to zero by the overlap estimate in the count proof, and on unique-marker menus the maps are bijective. Condition on fixed (r,u). Apart from the compulsory first hole and at most one additional forbidden site, the remaining positions split as u independent ordinary paths on residues modulo u. One chooses a uniform independent set on each path.

For a path of length L the occupancy generating polynomial satisfies I_L(z)=I_(L−1)(z)+z I_(L−2)(z), with I_0=1 and I_1=1+z. Its dominant root near z=1 is λ(z)=(1+√(1+4z))/2. The other root has strictly smaller absolute value uniformly in a small complex neighborhood of 1. Thus I_L(z)=c(z)λ(z)^L times an exponentially small relative correction, with c analytic and nonvanishing there. For fixed marks, the lengths sum to t−O(1). Taking z=exp(s/√t) and centering, the log-moment-generating function tends to σ² s²/2. Indeed z(d/dz) log λ(z)=(1−(1+4z)^(-1/2))/2 and the next logarithmic derivative is z/(1+4z)^(3/2). Truncate the tight mark distribution to a finite set, pass to the limit for each mark, then let the truncation grow. This proves the joint Gaussian assertion.

For bulk coordinates on a fixed residue path, the Perron eigenvector of the two-state Fibonacci transfer matrix gives transition probabilities P(0,0)=1/φ, P(0,1)=1/φ², P(1,0)=1, and P(1,1)=0. The stationary hole probability is μ. The other eigenvalue is −φ^(-2), so at separation h on that path the covariance is μ(1−μ)(−φ^(-2))^h. If u does not divide ℓ the coordinates lie on different, independent paths. For fixed marks all individual bulk expectations tend to the same μ, so mixture does not add a covariance of conditional means. Average over the tight limiting u law. For ℓ=2 the sign follows from ρ>φ^(-2).

## Transfers

- [Nonadjacent-hole port bank](https://github.com/eliottcassidy2000/abstract-structures/blob/ee276d627d856745266ece7b8ce50bf305b88986/abstract-concepts/gilbreath-one-sided-holes-named-port-budget.md): the Zeckendorf-style path count becomes a transfer matrix with a physical occupancy variable, rather than only a count of legal registers.
- [Fixed-wheel dyadic copy](https://github.com/eliottcassidy2000/math/blob/dc3e849d94cb8972e0067191180ccd946aef8d82/research/euclid-gilbreath-dyadic-copy-seam-width-with-fixed-wheel-marks.md): both contexts retain correlations under a simple marginal shadow. Here correlation appears only on the residue rail selected by the missing distance; there is no identity-copy assertion.
- [Arithmetic tensor face spectra](https://github.com/eliottcassidy2000/abstract-structures/blob/d6f1a83058f09e3bd75e20e1eaf2928e94186c4e/abstract-concepts/gilbreath-integral-face-tensor-spectrum-and-prime-alias.md): multiply independent rail matrices first, then project out the named rail. Averaging first would erase the divisor rule and incorrectly suggest a single geometric decay in ℓ.
