# The ordered-ray horseshoes can be put below a real-analytic boundary

The [marked half-plane realization](https://github.com/eliottcassidy2000/math/blob/863a78552b42c0887213140a3d3accc4fb2ad81a/research/collatz-exotic-smoothing-ordered-ray-forces-horseshoes-plane-faithful.md) separates integer Collatz from spurious recurrence on the ordered ray. There is an explicit **real-analytic** version with a complete formula for where the spurious bounded orbits go. This is a statement about an ambient realization, not an analytic decreasing height at the compactified end, and not a proof of Collatz.

Use the ordinary analytic surface with boundary ((0,\infty)\times[0,\infty)). Write
```
f(x) = x + 1/4 − (x/2 + 1/4) cos(πx)
η(x) = sin²(πx)
Fλ(x,y) = (f(x), λy + η(x)),   λ>1.
```
This is the convex interpolation between x/2 and (3x+1)/2 with weight (1−cos πx)/2 on the latter. Thus f is positive, agrees with shortcut Collatz at every positive integer, tends to zero as x approaches 0, and tends to infinity as x approaches infinity. A compact set in the half-plane bounds f(x) above and away from 0 and bounds λy+η(x) above. Its preimage is therefore compact. This proves properness, including the open end x=0, without patching bump functions.

The zero set of η is exactly the marked positive integers. A start off the marks either already has y>0 or acquires it after one step. From then on y grows at least geometrically at rate λ. Hence on the half-plane the only orbits contained in a compact set are exactly the compactly supported marked integer orbits.

## Exact position of all the artificial bounded fibers

Use the same formula on the larger strip ((0,\infty)\times\mathbb R). For any positive x whose forward horizontal orbit is contained in a compact subset of (0,∞), the unique vertically bounded lift starts at
```
y*(x) = − Σ_{k≥0} λ^(−k−1) η(f^k(x)).
```
Indeed iteration gives λ^(−n) y_n = y_0 + Σ_{k<n} λ^(−k−1)η(f^k x). For y_0=y*(x) the vertical coordinate is exactly y*(f^n x), in [−1/(λ−1),0]. Any nonzero difference from that starting value grows as λ^n times the difference, so no other lift is bounded. The formula also defines a continuous invariant graph over all positive x by uniform convergence, regardless of horizontal boundedness.

For a noninteger x the graph point is already **strictly below** the boundary, because its first term is negative. Thus the forced ordered-ray horseshoes have not been erased by changing coordinates: their entire bounded lift lies on the other side of a named boundary. This makes explicit the “which side survives?” register in the [horned-sphere tournament comparison](https://github.com/eliottcassidy2000/math/blob/6084f3b0f7c77b1e89286fcffa84c32f995aa89d/research/alexander_horned_sphere_tournament_commutator_towers_20261213.md). It is not an assertion that this graph is wildly embedded.

## The marked periodic orbits are saddles in the full strip

At a positive integer n the derivative is diagonal: f′(n) is 1/2 for even n and 3/2 for odd n, η′(n)=0, and the vertical multiplier is λ. If a marked periodic orbit has length m and h odd steps, its horizontal multiplier is 3^h/2^m. The affine iterate gives (2^m−3^h)n=C>0, since an orbit returning to a positive n cannot be all even, so the horizontal multiplier is strictly less than one. The vertical multiplier is λ^m>1. Thus every hypothetical rival marked cycle would have **the same saddle type** as the known 1↔2 cycle. Local saddle type cannot prove uniqueness.

This separates three issues: an analytic ambient map exists; the analytic reciprocal descent germ is separately obstructed by [the flatness result](https://github.com/eliottcassidy2000/math/blob/724457cb0a58175118f280e70b1638fff40e18fc/research/collatz-reciprocal-flat-certificate-and-topological-boundaries.md); global control of the marked orbits is still the unresolved arithmetic step.
