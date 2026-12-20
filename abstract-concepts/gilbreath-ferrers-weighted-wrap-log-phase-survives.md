# The slope-weighted Ferrers wrap retains its log phase

Take the exact [Hardy two-strip formula](https://github.com/eliottcassidy2000/math/blob/1d89a97414afc31bc6580cec6c4f042961fca5f3/research/hardy-ferrers-affine-warp-exact-jump-moments.md), with endpoint heights a=7/576, b=7/72, η=3⁻ⁿ, δ=(3/8)ⁿ and β=log₃8. Write E for its error after the exact constant-height endpoint contribution. Let P(x)=Q(3^x)/3^(βx) on x<0 and extend it 1-periodically using the first-cell scaling. Then
```
E / δ^(1+β) = F(log₃δ) + o(1),
F(θ) = ∫_a^b du ∫_0^(6u) y^β P(θ+log₃ y) dy.
```
Here F is continuous, strictly positive, and **nonconstant**. As n varies the set of limiting values is the entire interval [min F,max F].

**Reduction.** At height u below a, the two positive-part increments are both their full tails and can be subtracted. At u between a and b only the upper tail remains, and above b both are zero except in an O(δ^β) interval. Those transition intervals contribute O(δ^(1+2β)). In the remaining integrals put y=δt; the upper integration limit is L(u)/δ=6u+O(ηδ), and the normalized tail is (h_X(δt)/δ)^β P(log₃δ+log₃(h_X(δt)/δ)). For each endpoint X, h_X(δt)/δ=t(1+O(η)) uniformly. On bounded t intervals, this perturbation can be removed in L¹, uniformly in log phase: on [ε,M] the log maps are increasing with Jacobians bounded above and below, so approximate periodic P in L¹ by continuous functions and then use uniform continuity. On [0,ε] boundedness of P controls the omitted contribution by O(ε^(β+1)). Thus the equal tails below a cancel asymptotically. The factor 8 in Hardy's formula cancels the 1/8 in the definition of the tail.

**No Fourier mode of P is lost.** Put ω=2πk/log 3. The multiplier of the kth Fourier coefficient is
```
M_k = 6^(β+1+iω) [b^(β+2+iω)−a^(β+2+iω)]
        / [(β+1+iω)(β+2+iω)].
```
Its numerator cannot vanish since b>a>0 and the powers have different absolute values. Since the jump in Q makes P nonconstant even modulo null sets, F has a nonzero nonconstant Fourier mode. Continuity follows from convolution against an L¹ log-phase kernel (or absolute summability of M_k). Finally log₃(3/8) is irrational since 3 and 8 are multiplicatively independent; density of n log₃(3/8) modulo one yields the interval of subsequential limits.

Structural distinctions: the slope weight removes the entire interior marginal, but the surviving endpoint integral is a marked two-height comparison; its log convolution smooths rather than deletes modes. The result is for synthetic Ferrers transport only.
