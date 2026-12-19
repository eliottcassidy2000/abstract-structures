# The small Rule 90 distance cells give a zeta ratio at negative orders

The [stabilized totient census](https://github.com/eliottcassidy2000/math/blob/7eb14df1e73ffa2e1a23749168054b91e9e0eea9/research/rule90-distance-exact-small-box-multiplicities.md) yields a negative-moment limit complementary to the [integer positive-order carry matrices](https://github.com/eliottcassidy2000/abstract-structures/blob/681aad501090806c63f65c5f6aaf26aa90f1387a/abstract-concepts/rule90-strip-distance-all-integer-moments-and-largest-cell.md).

Let μ be the half-strip distance law, and let Z_q(n)=Σ_I μ(I)^q over its level-n dyadic cells. For **every s>2**,

    3^(−sn) Z_(−s)(n) → ζ(s−1)/ζ(s).

The difference from the limiting ratio is nonnegative and at most (n+1)^(2−s)/(s−2). At s=2 the normalized moment instead diverges, but subexponentially. Consequently for every real q≤−2 the negative-order dimension is

    D_q = q/(q−1) · log₂ 3.

## Why the finite-depth small masses suffice

Write N_n(k) for the number of mass-k/3^n cells. The backward shear representation starts from (1,0). One child remains there, the other enters (1,1), from which the two addition moves generate each positive coprime pair exactly once in the infinite tree (subtract the smaller coordinate to invert). Hence N_n(1)=1; for k≥2, N_n(k) counts the positive coprime pairs with sum k that can be reached in at most n−1 steps from (1,1). It is nondecreasing in n, at most φ(k), and equals φ(k) for k≤n+1 since each addition raises the sum by at least one.

The normalized negative moment is Σ_k N_n(k)/k^s. For s>2 replace the counts by their eventual φ(k) at cost bounded by Σ_{k>n+1} k^(1−s), giving the stated error by integration. The identity Σ φ(k)/k^s=ζ(s−1)/ζ(s) follows from Σ_{d|k} φ(d)=k and absolute convergence. At s=2 the eventually included partial sums diverge, by the same series identity as s decreases to 2. But every numerator is at most F_(n+2), so Σ_{k≤F_(n+2)} φ(k)/k² = O(n+1). Thus the critical normalized moment has zero exponential rate as well.

Equivalently, if a level-n cell is sampled with weight μ(I)^(−s), for s>2 its mass numerator converges in total variation to the law proportional to φ(k)/k^s. Given a numerator k≥2 and sufficient depth, each one of the φ(k) ordered coprime splittings k=a+b is equally likely. The most geometrically dilute cells therefore stabilize in a different way than the Fibonacci-maximal cell. This is a distribution over public additive spatial cells, not a claim about Rule 30 or prime-input Gilbreath.

## Critical order −2: the sharp n/log n law and the spatial birth mark

At the critical order one can use the [weighted even Stern–Brocot equidistribution theorem of Kesseböhmer and Stratmann](https://arxiv.org/pdf/1009.1823), Theorem 1.1(1). It gives the sharp normalization

    3^(−2n) Z_(−2)(n) ~ n/(2 ln n).

Moreover, sample a level-n distance cell with weight μ(I)^(−2), let x_n be its midpoint, and denote the coprime numerator split of its mass by a+b. Then

    (−log₂(x_n)/n, a/(a+b))  =>  Uniform[0,1] × Uniform[0,1].

In particular the two limiting variables are independent, even though both came from the same distance cell.

### Transfer of the cited theorem

At level n discard the all-zero address temporarily; it contributes just one to the normalized partition sum. Every other address corresponds to a unique positive coprime pair (a,b) of birth generation j≤n, where (1,1) is generation one. The fractions a/(a+b) at a fixed j are exactly the even Stern–Brocot fractions in the cited theorem. Indeed the two pair additions send x=a/(a+b) to x/(1+x) and 1/(2−x). Each full level is symmetric under x↔1−x, so its image under the latter map is precisely its image under 1/(1+x). Together with x/(1+x) these are the two inverse branches of the Farey map; the theorem identifies their iterates from 1/2 with the even Stern–Brocot levels.

For continuous f:[0,1]→R, the theorem gives

    2 ln(j) Σ_(birth j) f(a/(a+b))/(a+b)^2 → ∫ f(x) dx.

Summing the generations up to n proves the normalization, since Σ_(2≤j≤n) 1/ln(j) ~ n/ln(n). Summing only through floor(tn), for fixed 0<t≤1, yields t times the same limiting mass after normalization. Consequently the birth fraction j/n and the projective coordinate a/(a+b) converge jointly to independent uniforms.

The matrices in the distance count are multiplied in emission order, from the least significant bit of the cell address to the most significant. A zero on the most significant end multiplies the terminal vector (1,0) by the shear that fixes it, leaving the pair unchanged. The first 1 from the most significant end instead starts the pair (1,1), after which every remaining bit is one genuine tree step. Thus a birth-j pair in a depth-n address has exactly n−j leading zero bits before its first 1. The midpoint obeys n−j≤−log₂(x_n)≤n−j+1. The omitted all-zero cell's normalized probability tends to zero. This translates the independent birth/projective limit into the claimed spatial law. This is an application of the cited equidistribution theorem, not a new theorem about Stern–Brocot equidistribution.

## Critical weighting is stable under order perturbations of size 1/n

Let S_n(q)=3^(nq) Z_q(n)=Σ k^q be the moment of the integer mass numerators. Let P(θ) be the ordinary Stern–Brocot interval-length pressure, with natural logarithms, as in [Kesseböhmer–Stratmann, Theorem 1.1](https://arxiv.org/abs/math/0509603). For every real q,

    lim_(n→∞) ln S_n(q)/n = P(−q/2).

Under the exactly critical law (q=−2), log(k)/n tends to zero in probability, with exponentially small tails above each positive fixed threshold. Consequently for any fixed L,

    S_n(−2+λ/n) / S_n(−2) → 1     uniformly for |λ|≤L.

The critically weighted cell law, including both marks above, is unchanged in total variation under the same perturbations. The statement concerns perturbations of order 1/n; it does not identify a larger crossover scale.

To prove the pressure identity, group pairs by birth generation as before. The Stern–Brocot intervals one level earlier have adjacent endpoint denominators (a,b) ranging over those same pairs, with lengths 1/(ab). At generation j the ratio max(a,b)/min(a,b) is at most j by induction on additions. Therefore (a+b)/sqrt(ab) lies between 2 and O(sqrt(j)), and the sums of (a+b)^q and (ab)^(q/2) differ by at most polynomial factors in j for fixed q. Their exponential rates agree. Summing j≤n leaves this rate unchanged because P is nonnegative. This gives the identity, including the all-zero address's contribution of one.

The cited pressure is differentiable at θ=1 and is zero on [1,∞), so P(1−η/2)=o(η) for η↓0. For ε>0, apply the exponential Markov bound with a sufficiently small fixed η>0 under the critical law:

    Prob(log(k) ≥ εn) ≤ e^(−ηεn) S_n(−2+η)/S_n(−2).

The pressure identity and critical normalization make the right side exponentially small. The finite Fibonacci maximum shows log(k)/n is uniformly bounded, so the density factor exp(λ log(k)/n) converges to one in mean, uniformly for bounded λ. This proves both the partition ratio and the total-variation claim.

It also distinguishes the three birth-age regimes. For fixed q<−2 the birth generation divided by n tends to zero by the finite-mass totient law. At q=−2 it tends to uniform. For fixed q>−2 the cited pressure is positive at −q/2, and the fraction of mass born by (1−ε)n is exponentially small for every ε>0, so the ratio tends to one.
