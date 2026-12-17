# The Hardy–Littlewood triangle deficit: one signed Fourier coefficient, and a wheel obstruction

## Target

[Neményi's append-only triangle tower](https://github.com/eliottcassidy2000/math/blob/1e2e3bf3b7b3b9ea83ad8c81896149a23b87e1da/research/dirichlet-grh-unlabelled-optimal-triangle-defect-tower.md) uses A(x), the number of primes p≤x with p+2 prime, and B(x)=floor(S₂∫₂ˣ dt/log²t), where S₂=2∏_{p>2}(1−1/(p−1)²). Its order is N=2(A+B)+3 and its cyclic-triangle deficit is |A−B|(|A−B|+1)/2. The target Δ=o(N²) is exactly A/B→1. The original prime-pair context is [Hardy and Littlewood, Partitio Numerorum III](https://doi.org/10.1007/BF02403921).

## Exact analytic reduction

Write e(t)=exp(2πit) and Pₓ(α)=∑_{n≤x}Λ(n)e(nα). Orthogonality gives
`∫_{R/Z}|Pₓ(α)|²e(2α)dα=∑_{n+2≤x}Λ(n)Λ(n+2)`.
Prime powers other than primes contribute O(√x log³x). Partial summation in each direction converts weighted asymptotic S₂x into A(x)∼B(x); allowing a right endpoint x+2 changes the weighted result by O(log²x).

For fixed integer Q, let Mₓ(Q) be the union of circular intervals of radius Q/x about reduced a/q with 1≤q≤Q. They are disjoint for sufficiently large x. The fixed-modulus prime number theorem and partial summation give, uniformly for |u|≤Q,
`Pₓ(a/q+u/x)/x → (μ(q)/φ(q))∫₀¹e(ut)dt`.
Indeed the normalized sum in each reduced residue class converges to φ(q)^{-1} times Lebesgue measure; prime powers in nonunit classes contribute o(x). Uniformity in u follows from bounded Lipschitz constants or the partial-summation formula.

Thus the normalized major-arc integral tends to
`(∫_{−Q}^Q |∫₀¹e(ut)dt|² du) · ∑_{q≤Q} μ(q)²c_q(2)/φ(q)²`,
where c_q denotes the Ramanujan sum. Plancherel gives limit 1 for the integral as Q grows. The sum converges absolutely (at squarefree q, |c_q(2)|=1), and its Euler factors are 2 at p=2 and 1−1/(p−1)² for p>2. Therefore the triangle bound is equivalent to
`lim_{Q→∞} limsup_{x→∞} x⁻¹ |∫_{(R/Z)\Mₓ(Q)} |Pₓ(α)|²e(2α)dα|=0`.
This is only the signed Fourier coefficient at lag two. An unsigned estimate of that strength is impossible: Parseval and the prime number theorem give total energy ∼x log x, of which only O_Q(x) is on those fixed major arcs.

## Explicit separation from all fixed-modulus marginal tests

For each real K≥0 there is a set E of positive integers having both:

1. For every fixed q and reduced a, |E∩[2,x]∩(a mod q)| = Li₂(x)/φ(q) + O_q(√x log x). Nonreduced classes contain only finitely many E-elements.
2. If K>0, the number A_E(x) of gap-two pairs is ∼ K S₂ x/log²x. If K=0 there are no gap-two pairs at all.

Construction: only allow the two sites in each block (6k−1,6k+1) for positive k. All possible gap-two pairs are internal to one block. Partition the blocks into epochs by 2ʲ≤6k−1<2^{j+1}. In epoch j take Wⱼ the largest primorial ≤√j, discarding the finitely many early epochs with Wⱼ<6 or with probabilities below not yet feasible. Allow a site n only if gcd(n,Wⱼ)=1; give it marginal probability αₙ=Wⱼ/(φ(Wⱼ)log n). Set the joint probability when both sites are allowed to Kαₙαₙ₊₂. The four outcome probabilities are this joint mass, the two marginals minus the joint mass, and their complement. They are nonnegative eventually since α≤√j/log(2ʲ)→0. Choose independently between blocks. The one-site marginal laws do not depend on K.

For fixed q, eventually q's prime divisors occur in Wⱼ. Among n≡a mod q, the density of allowed sites for reduced a is
`(1/q)∏_{p|Wⱼ,p∤q}(1−1/p)`.
Multiplication by Wⱼ/φ(Wⱼ) gives exactly 1/φ(q). The epoch boundary for a right site may differ from its left partner by two; there are only O(log x) such exceptions. Periodic summation over periods ≤qWⱼ and partial summation against 1/log n bound the accumulated expectation error by a power of log x (for fixed q). Nonreduced classes are eventually excluded.

The density of allowed left endpoints with both sites allowed is ∏_{p|Wⱼ}(1−νₚ/p), with ν₂=1 and νₚ=2 for p>2. In particular the p=3 test already forces n≡−1 mod 6. Multiplying by (Wⱼ/φ(Wⱼ))² gives exactly the truncated S₂ product. The same periodic summation against 1/(log n log(n+2)) gives a polylogarithmic expectation error. The truncated factors converge to S₂, so summing the epochs gives the stated asymptotic expectation. Finally each count is a sum of independent block variables in [0,2]. Hoeffding gives summable failure probabilities for deviations √x log x at integer x. Borel–Cantelli for each fixed (q,a), and then a countable intersection, proves existence simultaneously for every progression and the pair count.

Consequently K=0 and K=1 pass the same fixed-modulus square-root-scale marginal tests and all eventually enforced local divisibility exclusions. Yet for K=0 the tower's Δ/N²→1/8, and for K=1 it tends to zero. More generally the limit is (K−1)²/[8(K+1)²]. This separates the *information in those estimates*; it makes no claim about logical implication from GRH supplemented with multiplicativity, von Mangoldt identities, or other arithmetic input.

## Structural translation

The tower squares a signed discrepancy, exactly as the [Dirichlet triangle board](https://github.com/eliottcassidy2000/math/blob/7490ff944f4592eba1b9e9e81e79e71325f9249f/research/dirichlet-grh-one-unweighted-tournament-triangle-deficit.md) does. But the first input is a fixed-lag correlation, not a first moment. The separation is analogous to the [Gilbreath named-lag replay](https://github.com/eliottcassidy2000/math/blob/d05b3e61fea16fcb2319696ebeb1f192e82f6d7c/research/littlewood-gilbreath-near-dyadic-three-window-rank-and-triangle-board.md#a-lag-control-that-holds-both-full-word-marginals-fixed): preserving marginal distributions does not preserve the named overlap. The actual lag here is two in integer coordinates, not a lag in the ordered prime indices. The signed minor-arc estimate remains open; its proof would transfer directly to the triangle tower.
