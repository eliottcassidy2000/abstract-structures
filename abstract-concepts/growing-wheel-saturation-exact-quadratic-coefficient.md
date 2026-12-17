# The exact quadratic coefficient at full wheel retention

The [small-price switching law](https://github.com/eliottcassidy2000/math/blob/d1d6d8e084f6465a508986e4bceb9443a0e8b274/research/gilbreath-growing-wheel-small-price-quadratic-law.md) gives support F(λ)=1−λ/2+λ²/4+O(λ³). Let R(δ) be the best retained density at defect budget δ. The attainable limiting region is convex by time sharing: concatenate optimal blocks with a bounded boundary cost, taking the long-run limit before growing the wheel. Equivalently, close the convex limiting region determined by its support function (fixed-wheel tradeoffs allow arbitrary mixing of long blocks). Thus R(δ)=inf_(λ≥0)[F(λ)+λδ].

Put δ=1/2−ε. Convexity of F(λ)+λ/2, together with its strictly positive quadratic growth near zero, forces any minimizing λ to be O(ε): at small λ the function is at least 1+λ²/8, and beyond a fixed small λ its secant slope is bounded below by a positive constant. Substituting the uniform expansion and minimizing −ελ+λ²/4 gives

    R(1/2−ε) = 1 − ε² + O(ε³).

The upper estimate can be checked at λ=2ε, and the same quadratic minimum plus the uniform cubic error gives the lower estimate. This identifies the leading coefficient in the [quadratic saturation bounds](https://github.com/eliottcassidy2000/math/blob/3c25b40fdc2bf71f754a1a9236f9d53896682766/research/gilbreath-growing-wheel-quadratic-saturation-frontier.md), rather than just the order. It concerns wheel subsequences and the specified order of limits, not consecutive-prime sampling.
