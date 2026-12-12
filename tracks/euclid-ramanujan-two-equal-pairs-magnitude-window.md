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

The same transcendental equation gives the first uniform clamped-free beam constant in the [NASA vibration reference, Table 3-124](https://ntrs.nasa.gov/api/citations/19760066879/downloads/19760066879.pdf#page=141). That is an equation-level coincidence, not a relation between local representations and beam motion. The proof move here is instead a phase compactness test: the only way to avoid all high-power returns is to approach a rational phase on the observation scale, then inspect its slow subsequence. This complements the [local coefficient-window filter](./euclid-ramanujan-local-coefficient-filter.md), which keeps complex coefficients rather than throwing away their phases.
