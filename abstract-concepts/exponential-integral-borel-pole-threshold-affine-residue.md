# The exponential-integral pole threshold and the endpoint defect

Source: Long and Le Blanc, [A Short Proof of the Exponential Integral Theorem](https://hexagonmath.org/abs/2612.03322v1), §§1–4; the division input is [Beukers, Proposition 4.1](https://arxiv.org/abs/math/0405549). The manuscript passes from an algebraic zero ξ≠0 to the Borel transform of U/(z−ξ). Regular singularity kills homogeneous monodromy proportional to exp(−ξt); the surviving lateral jump is algebraic. The argument then examines dh+ξh dt=−λ dA on the *same* normalized cover. The following local pole claim is independent of the transcendence theorem.

## Sharp local claim

Let X be a smooth connected projective complex curve, t a nonconstant meromorphic function, and A meromorphic with no pole over finite t. At each pole of t of order m, suppose A has pole order at most m. If h is meromorphic and dh+ξh dt=−λ dA with ξ,λ nonzero, then h is constant, and A is affine in t.

Over finite t a pole of h is impossible: dh would have one higher pole order, while dt is holomorphic there. At a pole of t, if ord h=k<0 then h dt has order k−m−1, strictly below both k−1=ord dh and the lower bound −m−1 for ord dA. Thus h is holomorphic everywhere and therefore constant. Substitution gives A=−ξh t/λ+c. If the pole bound on A is strictly below m at every pole of t, the constant h must be zero and A must be constant. The equality example is A=t, h=−λ/ξ.

## Exact critical-degree defect for the evaluated relation

Here use the manuscript's reduced-degree transfer theorem. For each q_j of degree n_j≥2, allow a polynomial density s_j of degree ≤n_j−1 rather than ≤n_j−2. There are unique a_j in the coefficient field and reduced densities r_j with s_j=r_j+a_j q'_j. Define C(z) as the finite exponential sum made from the weighted endpoint contributions of the a_j q'_j terms, including the original coefficients of the integrals. Because every chain's boundary has degree zero, C(0)=0. If F_red is the sum of the r_j integrals, then

    U(z)=F_red(z)+P(z)+C(z)/z.

At fixed nonzero algebraic ξ, apply the reduced theorem to F_red(ξ)+(P+C/ξ)(ξ), collecting repeated endpoint exponents first. One gets the precise equivalence

    U(ξ)=0  iff  F_red≡0 and P≡−C/ξ.

Thus the only possible nontrivial relation under point evaluation at this critical degree is the explicit entire function U=(1/z−1/ξ)C(z), interpreted by its removable value at zero. It vanishes identically exactly when the marked endpoint sum C cancels. For q=x² on the path 0 to 1 with density 2x, take ξ=1 and P=1−exp(z). Then U(1)=0 but U(0)=1. This is a counterexample to extending the reduced-degree point-to-identity rule unchanged, not to the manuscript's theorem.

The complementary-pair lookup in the [chorded Young atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/b1d9b04f788c39786b7116abc80f325577d31d5d/abstract-concepts/chorded-young-gauss-octant-collatz-height.md) is a structural parallel only: crossing the threshold loses exactly a named correction, which cannot be recovered from a scalar observation without retaining endpoint data. This does not establish a statement about ordinary periods or absolute shtukas.
