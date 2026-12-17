# Irrational far-edge rectangles: near parity costs a cube root or worse

The [irrational delay rigidity theorem](https://github.com/eliottcassidy2000/math/blob/e740565c52535e6d74717568baac5c7344eccd42/research/hardy-twin-far-edge-rectangle-incommensurable-delay-rigidity.md) proves exact recovery in the zero-error limit. Unlike the [locked rational rectangles](https://github.com/eliottcassidy2000/math/blob/94af09e21c4943f0441854bf21603db6a5193cec/research/hardy-littlewood-far-edge-locked-rectangle-sharp-conditioning.md), **no irrational rectangle has a uniform noise bound O(ε^γ) with γ>1/3** on the bounded monotone integer count class. For suitable irrational ratios no positive Hölder exponent is available. This is only a lower bound on inverse stability, not a matching upper bound or a failure of the actual prime estimate.

Fix H=−log β, K=−log α, with K/H irrational, and write x(t) for the normalized count at X=e^t. Ignoring normalization corrections tending to zero at fixed H,K, the relative far-edge error is
`e(t)=x(t−K)[x(t)−β x(t−H)]/(1−β)−1.`
Let Δ_n=distance(nK/H, Z+1/2). For arbitrarily large n there are monotone integer count models with count discrepancy of order 1/n and limsup rectangle error
`O(Δ_n²/n)`.
In particular there are infinitely many n with Δ_n=O(1/n). More generally if Δ_n≤n^(−τ) along an infinite sequence, this excludes every exponent greater than 1/(1+2τ).

## Why the defect is quadratic in the phase miss

Start with frequency ω₀=2πn/H. The near-delay phase is a multiple of 2π and the far-delay phase misses an odd multiple of π by a signed φ₀ of magnitude 2πΔ_n. Adjust the frequency to
`ω=ω₀−(1−β)φ₀/[βH+(1−β)K]`.
The adjusted phase deviations θ and φ satisfy βθ+(1−β)φ=0 exactly and both are O(Δ_n). The linear multiplier
`1−β exp(−iθ)−(1−β)exp(−iφ)`
is therefore O(Δ_n²) by Taylor's formula. This frequency alignment removes the linear phase miss before estimating the noisy count.

Set u(t)=c cos(ωt)/ω, x=exp(u), with small fixed c>0. Both A=u(t−K)+u(t) and B=u(t−K)+u(t−H) are O(Δ_n/ω) because the far shift is almost a sign reversal while the near shift is almost the identity. The actual nonlinear product is `(exp(A)−β exp(B))/(1−β)−1`. Its first-order part has size O(Δ_n²/ω) by the multiplier calculation; the remaining terms are O(Δ_n²/ω²). So the nonlinear product really has the same quadratic phase defect; there is no ambient O(ω⁻²) error masking it.

Use the real count 2C₂ X exp(u(log X))/log²X and floor at integers, keeping it constant between integers and patching a finite prefix. Since |u'|≤c its derivative is eventually positive and less than one. Rounding and the fixed-delay log normalization change the relative errors by o(1) on each model, without affecting its arbitrarily late peaks near c/ω. With ω comparable to n this proves the claim.

## Finding odd-half approximants

Take coprime rational convergents p/q to K/H with error ≤1/q². Choose n between 1 and q−1 so n p mod q is a residue nearest q/2 (for q even use q/2 itself). Then Δ_n≤1/(2q)+n/q²≤3/(2q)≤3/(2n). These n are unbounded because the irrational has no exact odd-half multiple. Ratios with arbitrarily strong odd-half approximation can be constructed by choosing nested intervals around odd-over-even rationals, of error less than each successive denominator to a progressively larger power, while avoiding the first finitely many rationals at each stage. This gives examples with no uniform positive Hölder exponent.

Archive comparisons: [the four-mark taper gain optimization](https://github.com/eliottcassidy2000/abstract-structures/blob/fefd17eb6651ec5bebf703ee899b736d18684151/abstract-concepts/four-mark-taper-optimal-small-span-conditioning.md) separates exact detectability from distance to resonance; [the prime-only Green-energy inverse](https://github.com/eliottcassidy2000/abstract-structures/blob/fbb3869bcf3245ddfadaa2edbd8728ec645c7b5c/abstract-concepts/hardy-littlewood-dyadic-pair-pair-green-energy.md) has a cube-root obstruction for a different reason (concentration in a short arc); [the Pell log-window recovery](https://github.com/eliottcassidy2000/math/blob/d85ab97d08f86b4c85351f5dfd9cce938c984d8a/research/heraclitus-twin-triangle-deficit-two-log-windows-pell-recovery.md) shows how Diophantine near-periods can govern an analytic inverse rather than determine any primality estimate.
