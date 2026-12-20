# Moment-to-moment transport has an optimal flat extension across the gaps

The [cross-order comparison](https://github.com/eliottcassidy2000/math/blob/d6ff0ecd35e77681359cb7613d0f6ab523f3c5aa/research/shannon-gilbreath-crt-sharp-cross-order-holder-dictionary.md) on small fixed-mass cube-separated prime tails yields an exact smoothness statement on the real readout axis. For orders 2≤k<l let E be the closure of the order-k read set and let f send an order-k read to the order-l read of the same tail. The map extends uniquely to E and satisfies
```
|f(x)−f(y)| ≤ A |x−y|^s,     s=(l+1/3)/(k+1/3)>1.
```
The exponent is attained along pairs in the actual-prime annulus tree with both first differing choices at separated ends. On that perfect subset it is sharp even up to a positive multiplicative constant, not just at the exponent level: the two read distances there are comparable to the corresponding powers s_mass^(k+1/3), s_mass^(l+1/3) of the same fork mass.

Let m=ceil(s)−1 and γ=s−m, so 0<γ≤1. Then f extends to a real C^(m,γ) function, with every derivative of orders 1,…,m equal to zero on E. For 2→4, s=13/7, so this gives a continuously differentiable extension with derivative Hölder-6/7. It is not continuously twice differentiable even along the annulus subset. This says how a nonconstant map between two thin sets can have derivative zero at every point of those sets.

For the construction, on every bounded gap (a,b) of E interpolate by
```
f(a)+(f(b)−f(a)) η((x−a)/(b−a)),
```
where η is a fixed smooth increasing step on [0,1], flat to all orders at both endpoints. Extend constantly beyond the extreme endpoints. A j-th derivative on a gap of length L is O(L^(s−j)). Flatness of the step gives in addition |F^(j)(x)|≤C dist(x,E)^(s−j) for 1≤j≤m, using the nearer endpoint. Define these derivatives to be zero on E. The gap estimates and the original s-bound prove inductively that these are the actual derivatives on E: difference quotients of positive order controlled by dist(x,E)^(s−j) vanish, and for the first one compare f(x) to the nearer endpoint before using the s-bound along E. On a single gap the m-th derivative is uniformly γ-Hölder by rescaling; for points in distinct gaps use the bound by their distance to the intervening E.

For optimality already restrict to the perfect annulus subset. The derivative of any differentiable extension vanishes there by the s-bound and accumulation. Inductively each higher continuous derivative, if it exists, also vanishes there (differentiate along the same accumulating subset). An extension smoother than order s would therefore give smaller pair differences by Taylor's theorem, contradicting the sharp separated-sibling pairs. At integer s the same argument excludes C^s itself: its Taylor remainder is o(|x−y|^s) at a fixed typical base point, using the pointwise separated-sibling law and continuity of the s-th derivative. The attainable class at integer s is C^(s−1,1).

This is an exact discrete-to-continuous interpolation result for the readouts before imposing zero score. The extension is not claimed to describe prime gaps or transport an integral arithmetic object.
