# The diffusive test does fix the integrated price curvature

The [single-price spoof](https://github.com/eliottcassidy2000/math/blob/54f764ab3eed6fdca911f0304ecd91073d39e1d3/research/gilbreath-periodic-slab-spoofs-same-tape-price-kink.md) and [short-bank spoof](https://github.com/eliottcassidy2000/math/blob/6b09cdaac745780828fe6613ac0b63395618bebe/research/gilbreath-multikink-budget-sharp-contamination-frontier.md) leave a distinction: the usual diffusive hypothesis does not fix individual half-integer kinks, but it does fix the total curvature on any fixed multiplicative price band.

For a length-N residue tape let F_h(x) be its maximum inverse-price score x·retained−mismatches per site, with free incoming phase. Assume the [empirical diffusive path hypothesis with Hölder uniform integrability](https://github.com/eliottcassidy2000/abstract-structures/blob/96b4e12a5efc056111a55a280c39993fbf1290fd/abstract-concepts/gilbreath-diffusive-block-invariance-transfer.md) on its alternating-template match signs, at scale h tending to infinity, with variance rate v. Assume this on full blocks, with a final remainder negligible at the normalized switching-reward scale; alternatively use tapes tiled by full blocks on the sequence of block horizons used in the hypothesis. Let μ_h denote the curvature of the convex F_h, i.e. its positive second derivative measure. Then, for any fixed 0<a<b,
```
h² μ_h([ha,hb]) → (v/4)(a^(-2)−b^(-2)).
```
On the multiplicative price axis r=x/h the limiting measure has density v/(2r³). Thus a positive relative excess over a band containing a nonzero proportion of the nearby fair kinks must be balanced by a loss somewhere on that band, or contradict the diffusive hypothesis. Short lists of m=o(h) kinks carry a vanishing fraction of this limiting curvature.

## Transfer the true matcher at every scaled price

Use the [deterministic sign/deletion comparison](https://github.com/eliottcassidy2000/math/blob/33ad6dbce512447388c04e0b0824fcb5b17daa0b/research/gilbreath-growing-wheel-saturation-exact-coefficient.md). For inverse price x and alternating sign tape, the excess over the linear baseline x−1/2 is bounded between one half of the optimal sign-switching rewards per site with switch penalties 2x+2 and 2x−4, up to O((x+1)/N). Each deletion changes the phase, and the sole error is the bounded per-deletion charge for the lost and merged gaps. Equivalently use wall heights x+1 and x−2, rounding if useful. No stochastic properties of the deletion policy are needed.

At height x=hr, for any fixed r>0, the diffusive transfer theorem applies at scale hr: blocks of length T (hr)² are the original hypothesis with horizon Tr², and Brownian scaling gives the same variance rate v. Equivalently one can keep the original scale h and use the continuous switching functional with switch cost 2r. The ideal reward per site is v/(2hr)+o(1/h), as the absolute terminal position is negligible after taking the long-strip limit. The O(1) wall shifts can be squeezed between r±ε and ε then sent to zero. The true score therefore satisfies
```
H_h(r) := h[F_h(hr) − hr + 1/2] → v/(4r)
```
pointwise for all r>0. The seam cost at scale N is harmless since N/h²→∞.

## Convex derivatives turn pointwise information into a band law

The functions H_h are convex. For any interior r>0, their left and right derivatives are between the two secants using r±ε. Take the pointwise limit on three values and send ε to zero: both derivative limits equal −v/(4r²). The interval curvature is the difference of the right derivative at b and the left derivative at a, so it tends to (v/4)(a^(-2)−b^(-2)). The affine centering does not affect curvature, and the change of variables multiplies the pushforward of μ_h by h². This proves the stated law including closed bands (limiting endpoint atoms vanish).

This identifies a statistic constrained by an invariance principle without requiring quartic-level local control. It does not establish that prime-gap signs satisfy the empirical path hypothesis, or an integer Gilbreath wall.
