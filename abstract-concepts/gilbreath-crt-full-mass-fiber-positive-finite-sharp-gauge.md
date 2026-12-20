# Positive finite measure at the second critical gauge

At the exact log-power threshold of [Shannon's gauge theorem](https://github.com/eliottcassidy2000/math/blob/f08349cddc1cb42e48813383ac3c73d6ba2b0338/research/shannon-gilbreath-crt-critical-log-power-sharp-transition.md), the full small fixed-mass analytic moment fiber has **positive finite Hausdorff measure**. The cutoff exponent is κ*=−log(β√α C³/3)/log α, with α=4/3, β=k+1/3, and C the coefficient in x_next≤C x^α. Write
```
g(r)=r^(2/β) exp((log log(1/r))²/(2 log α)) (log(1/r))^κ*.
```

## A summable normalization error
At remaining mass s put t=log(1/s), s'=u s^α. For t⁻¹≤u≤2C, the exact ratio is
```
g((s')^β)/g(s^β)
 = α^κ* β√α · t · u² s^(2/3) [1+O((log t)²/t)].
```
This follows by substituting t'=αt−log u in the gauge, uniformly in that range. The quantitative short-interval PNT, e.g. [Heath-Brown's short-interval theorem with logarithmic error](https://www.researchgate.net/profile/Roger-Heath-Brown/publication/265368886_Prime_Numbers_in_Short_Intervals_and_a_Generalized_Vaughan_Identity/links/6026659292851c4ed5672323/Prime-Numbers-in-Short-Intervals-and-a-Generalized-Vaughan-Identity.pdf), gives the weighted u density s^(−2/3)/t with relative O(1/t) error for the intervals used here. More explicitly apply it to denominator intervals of length at least s^(−2/3)/t³, which are above s^(-7/12−ε), then partition into u intervals of length comparable to t⁻² and use upper/lower Riemann sums. Jacobian and log changes across the band are O(s^(1/3)). Thus integrating u² gives the child-gauge ratio sum up to O((log t)²/t).

For the upper cover, every legal child satisfies s'≤Cs^α+O(s^(α²)): after its first weight y≤C x^α, the residual is O(y^α). Enlarge the child list to all prime weights with 0<u≤C+O(s^(α²−α)). The contribution from u<t⁻¹ is O(t⁻³) in the normalized sum, by monotonicity of g and Brun–Titchmarsh on that whole interval. A zero residual is a finite tail, hence countable. For the lower tree restrict to t⁻¹≤u≤C−t⁻¹ at every split. This ensures s'≤C x^α for all sufficiently small s, so any next weight is legal. Both bands have weighted integral C³/3+O(1/t). By the definition of κ*, their normalized sums are therefore 1+O((log t)²/t). Along every path t grows at least geometrically, so the errors are uniformly summable by depth.

## Finite upper and positive lower measure
Repeated covers of the full tree thus have bounded total g cost by the summable upper factor, and all diameters tend uniformly to zero. Replacing the scale s^β by a constant multiple to cover actual diameters only changes costs by a bounded factor. This proves finiteness.

For positivity choose child probabilities proportional to g((s')^β) on the restricted tree. Multiplying the summable lower factors bounds the measure of a cylinder of remaining mass s by O(g(s^β)). At intermediate radii repeat the [endpoint interval argument](gilbreath-crt-full-mass-fiber-endpoint-gauge-infinite.md): radius r is between the named child's scale and parent scale. If r is much smaller than the sibling separation ≍s^(k+1), it hits only the named child whose gauge is O(g(r)). If r is comparable to that separation, only O(1) children are seen and even the largest child scale O(s^(αβ)) is smaller. For larger radii use Brun–Titchmarsh on the implied denominator interval of length O(r/s^(k+1)). The largest child gauge is bounded by a constant times t s^(2/3) times the parent gauge. This yields the same bounded ratio as in the endpoint proof, up to constants: the slowly varying factor exp((log log(1/r))²/(2 log α))(log(1/r))^κ* is monotone as r decreases once r is small enough. A ball therefore has mass O(g(r)), giving positive g Hausdorff measure.

This is a fixed-mass readout result for analytic additive moments. There is no optimizer or prime-adjacency assertion.
