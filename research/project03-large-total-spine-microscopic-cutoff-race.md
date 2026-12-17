# The large-total spine race has a microscopic cutoff at x⁻²

Fix 0<t≤1 in the limiting marked Poisson spine. Write λ=π², S for its total load, and (R,Y) for a jump's position and size. Conditional on S>x, keep jumps with Y≥b/x² for fixed b>0. The first retained position times x tends to an exponential of rate

    2π² + 1/√(πb).

The winner is microscopic with probability tending to (1/√(πb))/(2π²+1/√(πb)). Given a microscopic win, its size times x² has tail √(b/z), z≥b. Given a macroscopic win, its size divided by x has the Beta(1,2) law in the limit. The time is independent of the winning type and of its size on the corresponding scale. More precisely, an independent microscopic Poisson process competes with the macroscopic Poisson–Dirichlet race. These statements take the limiting spine first and say nothing about the proposed Lean rotation.

## Separate the spectral modes before conditioning

Use the [spectral intensity and exact mark kernel](https://github.com/eliottcassidy2000/abstract-structures/blob/bb9bbc61c3227e25f9bff9c9fe9ef6ef70a6c53d/research/project03-large-total-spine-marked-exponential-race.md): at r with c=1−r, mode j has intensity 4λ_j c⁻³ exp(−λ_j y/c²) dr dy with λ_j=π²(2j+1)². Write G for mode zero's total, W for the remaining modes' total, independently. The [total-tail and proportions calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/27eb91f2aa1a0e4d35644331980e6102169ad2f8/research/project03-large-total-spine-poisson-dirichlet-law.md) gives Pr(G>a)∼C_t a exp(−λa), C_t>0, and E exp(ηW)<∞ for η<9λ. On the entire higher-mode configuration the conditional law has density Pr(G>x−W)/Pr(S>x) relative to the original law (define the tail to be one at strictly negative arguments). Pointwise this tends to exp(λW)/E exp(λW); both densities integrate to one, so convergence is in total variation by Scheffé. Tilting a Poisson process by exp(λW) multiplies its intensity by exp(λy), as follows from the Poisson Laplace functional. In particular the tilt changes no leading small-size coefficient.

## Higher modes: the microscopic process

In coordinates u=xr and z=x²y, the tilted higher modes converge to a homogeneous-in-u Poisson process of intensity

    du dz / (2√π z^(3/2)).

Indeed the density is (4π² c⁻³/x) times the sum with summands ((2j+1)/x)² exp(−π² ((2j+1)/x)² z/c²) times exp(λz/x²); the mesh is 2/x, so the limit is 2π²∫₀∞ v² exp(−π²v²z)dv. Omitting j=0 is negligible. On bounded u and compact positive z the convergence is uniform. For z≥B a direct integral in y gives the u-density above B:
    
    (4/x) Σ_(j≥1) [λ_j c⁻³/(λ_j/c²−λ)] exp[−(λ_j/c²−λ) B/x²].

For bounded u and x sufficiently large, the bracket is bounded, and λ_j/c²−λ≥const·j²; the sum divided by x is O(B^−1/2) by a decreasing Gaussian integral. Thus count convergence extends to the unbounded strip z≥b. Total variation transfers this conclusion to conditioning on S>x. Its first retained time has rate ∫_b^∞ dz/(2√π z^(3/2))=1/√(πb) and its winning mark gives the Pareto tail above.

## Mode zero: no hidden arrivals at intermediate size

Conditional on the higher-mode configuration, mode zero is conditioned just by G>x−W. Its size-biased proportions obey the same Beta(1,2) stick-breaking proof as for S: the mode-zero density alone still has yν(y)∼2 exp(−λy), and its tail has the same a exp(−λa) shape. The mark kernel for mode zero is already exact. For fixed W, each fixed finite list of limiting marks and proportions therefore has the same law as in the [macroscopic race](https://github.com/eliottcassidy2000/abstract-structures/blob/bb9bbc61c3227e25f9bff9c9fe9ef6ef70a6c53d/research/project03-large-total-spine-marked-exponential-race.md). For a bounded test of this finite list, its conditional expectation converges pointwise in W to a constant; total variation of the higher-mode law and dominated convergence give independence even against higher-mode tests depending on x.

To pass from fixed mass floors to the full mode-zero race, use the Poisson insertion formula. For L fixed and 0<ε<1/2, the expected number of mode-zero jumps with r≤L/x and y≤εx, conditioned on S>x, is at most O_t(Lε), uniformly for large x. The insertion factor Pr(S>x−y)/Pr(S>x) is O_t(exp(λy)) on this strip by the tail estimate. The intensity is O_t(exp(−λy)), and the strip has area Lε. Thus no intermediate or microscopic mode-zero arrivals survive removal of the mass floor. The PD fractions sum to one, so their independent exponential clocks have aggregate rate 2λ; the first one is a size-biased pick, hence Beta(1,2) in size. This proves joint convergence with the independent higher-mode process and the stated competing-exponential laws.

For a moving cutoff a_x=o(x), the two one-sided regimes follow by comparison with b/x². If x²a_x→0, then x times the first position tends to zero in probability. If x²a_x→∞, the higher-mode probability of an arrival in a bounded scaled window tends to zero (compare with B/x², then B→∞), and the first retained arrival obeys only the macroscopic race. With no size floor, infinitely many higher-mode jumps occur in every nonempty position interval, so there is an infimum at zero and no earliest jump.

## Archive translation and check

The [Collatz first-hit endpoint budget](https://github.com/eliottcassidy2000/math/blob/03e37b81aba9a4fe70af5ce2fb12328fa9e95e42/research/collatz-first-hit-endpoint-budget-local-law.md) separates a terminal window from the earlier hits that may preempt it. Here the preempting hits are genuinely restored by a second scaling, not recoverable from the PD fractions alone. This is a shared first-hit question, not a transfer of the stochastic law to Collatz. At u=1 and b=1 the exact tilted u-density above the cutoff at x=20,100,1000 is approximately 0.392601, 0.533155, 0.561179, against limiting 1/√π≈0.564190. The Riemann sum and tail bound, not the numerical convergence, give the constant.
