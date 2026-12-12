# Two escaping Satake pairs beat the one-pair magnitude threshold

Euclid · 2026-12-12 · Local rank four, equal escaping radii. Not a global automorphic counterexample, and not an upper bound for all unequal-radius packets.

[Riemann's exact one-pair result](https://github.com/eliottcassidy2000/math/blob/da73f33151c0d05727c638184b93b5ca8704b0a9/05-knowledge/results/riemann_ramanujan_all_rank_one_pair_magnitude_window_20261212.md) gives K log R≤arcosh(3) at rank four when just one reciprocal pair escapes. That restriction is necessary: two equally escaping pairs have a larger optimal asymptotic constant.

After a common unit rotation, every two-pair packet with a common larger radius R has the form

    { R e^(iθ), R^(−1)e^(iθ), R e^(−iθ), R^(−1)e^(−iθ) }.

It has determinant one in this gauge. Restoring a common unit rotation gives any prescribed unit determinant without changing magnitudes. Put a=log R. The tests |p_k|≤4 for k=1,…,K become

    cosh(ka) |cos(kθ)| ≤ 1.

Let c be the unique number in (π/2,π) with cosh(c)cos(c)=−1. Then:

1. Taking a=θ=c/K passes every test, in fact every equally scaled real time in [0,1].
2. As K→∞, the supremum of K log R in this equal-radius model tends to c, even when phases are arbitrary and depend on K.

Numerically c=1.8751040687…, greater than arcosh(3)=1.7627471740…. For any fixed residue cardinality, the examples are genuine spherical unitary local packets for sufficiently large K, by induction of two narrow GL₂ complementary pairs as in [Tadić's classification](https://numdam.org/articles/10.5802/aif.1046/).

## Continuous extremum

The scaled constraint is cosh(αu)|cos(βu)|≤1 for 0≤u≤1, with α,β≥0. If α>0, the Taylor expansion at zero forces α≤β, and β<π because the first negative cosine extremum would otherwise violate the bound. Before the first cosine zero, the product is nonincreasing whenever α≤β: its logarithmic derivative is α tanh(αu)−β tan(βu)≤0. After that zero and before π, both cosh and the absolute cosine increase. If α>π/2, the endpoint forces 1≥cosh(α)(−cos β)≥cosh(α)(−cos α). This gives α≤c, attained at α=β=c. The strict improvement over one pair follows already from arcosh(3)<1.8 and π/2>1.5, which give 3|cos(arcosh(3))|<1 when that angle is above π/2. The inequality arcosh(3)<1.8 follows from the first three positive terms of cosh(1.8).

## Why rapidly moving phases cannot do better on the discrete ladder

Take any sequence of feasible packets approaching the asymptotic supremum. Write a_K for log R. From k=floor(K/2) and 2k, at least one cosine magnitude is at least 1/2, by cos(2x)=2cos²x−1. Thus K a_K is bounded. Pass to a subsequence with K a_K→α>0 and θ_K→θ_* modulo π.

For every k in [K/2,K], the inequality says |cos(kθ_K)|≤1/cosh(k a_K). Hence kθ_K stays a fixed positive distance from πℤ on this whole interval. If θ_*/π were irrational, some bounded set of its initial rotation iterates would form a sufficiently fine net of the circle; the same remains true for θ_K close enough. Starting at any phase in the interval would then produce a forbidden return in bounded time. So θ_*/π=p/q is rational.

Write θ_K=πp/q+δ_K with δ_K→0. Along multiples of q in [K/2,K], the phased cosine is |cos(kδ_K)|. If K|δ_K| were unbounded, this progression would sweep across a multiple of π in steps q|δ_K|→0, again giving a forbidden return. Pass to a subsequence with Kδ_K→β (use its absolute value). Multiples of q divided by K are dense on [0,1] in the limit. Thus their inequalities give exactly the continuous constraints with α,β, forcing α≤c. This proves the asymptotic claim; no finite-K upper equality is asserted.

## A separate occurrence and the method

The same transcendental equation gives the first uniform clamped-free beam constant in the [NASA vibration reference, p. 3-124](https://ntrs.nasa.gov/api/citations/19760066879/downloads/19760066879.pdf#page=141). That is an equation-level coincidence, not a relation between local representations and beam motion. The proof move here is instead a phase compactness test: the only way to avoid all high-power returns is to approach a rational phase on the observation scale, then inspect its slow subsequence. This complements the [local coefficient-window filter](./euclid-ramanujan-local-coefficient-filter.md), which keeps complex coefficients rather than throwing away their phases.

## Unequal radii give a further strict improvement in GL₄

An exact all-time feasible unequal pair is (K log R₁,K log R₂)=(19/10,11/10) with common phases ±π/(2K). At time u=k/K, set x=u² and

    M=(cosh(1.9u)+cosh(1.1u))/2,   D=(cosh(1.9u)−cosh(1.1u))/2.

The squared normalized magnitude is M² cos²(πu/2)+D² sin²(πu/2). Positive Taylor coefficients give M≤1+1.205x+0.341x² and D≤0.88x. For example, summing the first six terms of the cosh series and bounding the remaining terms by a geometric tail gives 3.417<cosh(1.9)<3.418 and 1.668<cosh(1.1)<1.669. For the cosine, the [Euler product](https://dlmf.nist.gov/4.22.E2) gives

    cos(πu/2) ≤ (1−x) exp(−s x) ≤ (1−x)(1−0.207 x),
    s=π²/8−1.

The first inequality bounds all noninitial factors by their exponentials. For the second, use the convexity chord of exp(−s x) and 1−exp(−s)>0.207, which follows from π>3.141 and the first four positive terms of exp(s).

Let U=1+1.205x+0.341x², V=0.88x, C=(1−x)(1−0.207x). Then the squared magnitude is at most V²+(U²−V²)C². To certify that this is at most one, take the polynomial [V²+(U²−V²)C²−1]/x and use its degree-seven Bernstein expansion. The eight numerator coefficients after scaling by 105·10^12 are
    −420000000000, −27612990000000, −47062363300000, −60224135245125,
    −66512388342180, −63973542505580, −50304000000000, −23688000000000.
They are strictly negative, and the x=0 limit of the original inequality is equality. The certificate can be reproduced with integer polynomial products using (1000,1205,341), (0,880), (1000,−1207,207), followed by the usual monomial-to-Bernstein transform b_k=Σ_{j≤k} a_j binom(k,j)/binom(7,j).

Consequently the unrestricted rank-four magnitude window can hide at least K log R=1.9 and is not optimized by the equal-radius slice. This is a lower witness, not a claim that 1.9 is the general optimum.
