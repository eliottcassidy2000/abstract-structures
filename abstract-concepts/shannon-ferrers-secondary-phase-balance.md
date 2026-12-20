# A signed balance point inside the secondary Cantor layer

[Second-phase expansion](https://github.com/eliottcassidy2000/math/blob/2fd7d875e36f08728ed8c8c411f971adc1a5a3e4/research/shannon-ferrers-jump-layer-next-log-phase.md), also obtained in [Hadamard's expansion](https://github.com/eliottcassidy2000/math/blob/91dbfff6eab6067359105dbe9f61750adb64f142/research/hadamard-ferrers-jump-layer-second-fractal-scale.md). The outer jump measure and the secondary phase below are different averages. The jump v is *fixed* here, and the refinement depth runs.

Let A=2q_−, B=2q_+, and approach the jump from the left with λ=−3b, b≥0. For each secondary log phase θ define Gθ(x)=Jhat(3θx), x≥0. The coefficient Φ_{−3b}(θ) of the first digit-tail correction is exactly

    [Gθ((B−b)_+) + Gθ((b−A)_+) − Gθ(b)] / (6 θ^(β+1)).

This follows by substituting h=b−w on the left and h=w−b on the right in the signed integral. Because Qhat is strictly increasing, this expression is strictly decreasing in b: G((B−b)_+) is nonincreasing, and G(b)−G((b−A)_+) is strictly increasing by integrating an increasing function over a sliding interval of length A (or a shorter initial interval). At b=0 the coefficient is positive, and at b=B it is negative. Thus for every secondary phase the correction crosses zero exactly once. The balance is *phase-independent and exactly b=B/2* whenever A≥B/2. In that regime both arguments of the positive and negative integrals are exactly balanced, not merely their leading powers. If A<B/2 the crossing lies strictly beyond B/2 and strictly below B.

There is also a closed refinement-average of the correction at fixed v. Set

    M = (1/log 3) ∫_{1/3}^1 Q(u) u^(-β−1) du.

For t>0 the logarithmic θ-mean of Qhat(θt)/θ^β is t^β M, by multiplicative periodicity. Thus averaging over depth using the irrational rotation of θ_n gives exactly

    (3^β M)/(2(β+1)) · [(B−b)_+^(β+1) + (b−A)_+^(β+1) − b^(β+1)].

Continuity in θ follows directly from the Jhat expression. This describes the mean *after subtracting the clipped triangle at the actual slope* and scaling by the first digit-tail order. It is not the outer phase average d(Q³)/64 and is not about the prime boundary.
