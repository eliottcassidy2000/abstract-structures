# Erdős #25: exact Haar-dependent two-pressure envelope

**Unconditional convex transport theorem for the ordered subsequential coupling; no general arithmetic pressure identity asserted.** Combines [Erdős's single soft-pressure rigidity](https://github.com/eliottcassidy2000/math/blob/42df66298cfbcc5988a32449980ea621f4235629/research/erdos25-single-thinning-annealed-joint-multiplicity-rigidity.md) with [Hardy's fixed Haar-tail mismatch envelope](https://github.com/eliottcassidy2000/math/blob/cd89ada0929c09b760927e3fe9c077ebf38fafb1/research/hardy-erdos25-haar-adapted-pressure-mismatch-envelope.md).

On a cylinder B, let m_j=μ(B∩{W=j}), j>=0, with W Haar witness count. The empirical limiting count satisfies V>=W (including infinity). Set 0<q<p<1, a=1-p, b=1-q, so 0<a<b<1. Fix p-pressure defect δ=∫_B(a^W-a^V). We calculate the EXACT minimum and maximum possible q-pressure defect D=∫_B(b^W-b^V) among all abstract ordered couplings with the given Haar marginal and exact δ. Here ∞ contributes 0 to the exponentials, and W=∞ contributes no defect. Range 0<=δ<=Σ m_j a^j.

## Upper envelope: jump all the way to infinity

At W=j, put x=a^j-a^V. Then b^j-b^V=b^j-(a^j-x)^α, α=log(b)/log(a)∈(0,1). This is convex on 0<=x<=a^j, bounded ABOVE by its chord joining (0,0) to (a^j,b^j). Consequently the entire q-pressure defect obeys
    D <= Σ (b/a)^j x_j,   0<=x_j<=m_j a^j,   Σ x_j=δ,
where x_j is the integrated p-defect on the layer. The ratios (b/a)^j increase strictly, so the maximizer buys largest j first. Every chosen j-layer or fraction of it is sent directly from j to ∞, all others left unchanged. This exactly realizes the chord bound and any required fractional amount. Thus the maximum is the piecewise-linear envelope through
    (X_k,Y_k) = (Σ_(j>=k) m_j a^j, Σ_(j>=k) m_j b^j)
for k=0,1,..., with limit (0,0). Zero mass layers simply repeat vertices.

## Lower envelope: purchase low one-step increments first

Telescoping gives
    δ = Σ_(ell>=0) p a^ell u_ell,
    D = Σ_(ell>=0) q b^ell u_ell,
where u_ell=ν(B,W<=ell<V) is bounded by M_ell=Σ_(j<=ell)m_j. The slope ratio (q/p)(b/a)^ell increases strictly with ell. To minimize D at prescribed δ buy smallest ell first up to capacity M_ell. Unlike the upper-tail allocation of unrelated increments, this allocation is actually compatible with an ordered V: fully bought levels ell<h are realized by raising all finite W<h to h, leaving larger W unchanged. Purchase a fraction of the next level h among W<=h by increasing V from h to h+1 on that fraction. Thus the exact lower envelope is piecewise linear through
    (L_h,N_h)=(Σ_(ell<h) p a^ell M_ell, Σ_(ell<h) q b^ell M_ell), h>=0,
and their limit (X_0,Y_0). The common Haar marginal can be split using an independent randomized coupling. Every intermediate value between the two envelopes is realized by mixing their attaining couplings with fixed δ.

If q>p, exchange upper and lower constructions: α>1 makes the chord a lower bound, and the one-step likelihood ratios decrease, so the low steps now give the maximum. When p=q both envelopes are the identity. This identifies the whole two-pressure convex region, not just its power-law boundary.

## Rate improved by Haar-tail information

If μ(B∩{k<W<∞})<=C exp(-c k), split the jump-to-infinity upper bound at k. The low layers contribute <=(b/a)^k δ; the high layers contribute at most b^k μ(B∩{k<W<∞}) <= C exp(-(c+|log b|)k). Taking k approximately log(1/δ)/(c+|log a|) proves
    D = O(δ^((c+|log b|)/(c+|log a|))).
This exponent is strictly larger than α=|log b|/|log a| when c>0; unlike the unqualified geometric bound the improvement is controlled by the actual finite-count tail. For an exact geometric Haar law m_j=(1-r)r^j on B of mass one (abstract, 0<r<1), the attaining upper breakpoints are
    δ_k=(1-r)(ra)^k/(1-ra), D_k=(1-r)(rb)^k/(1-rb),
so the new exponent log(rb)/log(ra) is sharp along these budgets. These are examples of ordered probability laws, not constructions of arithmetic delayed congruence systems.

## Three historical lenses
- [A000568 one-tail Burnside quotient](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/a000568-the-second-quotient-is-the-one-tail.md): separates the universal fixed-point tail from the core kernel. Here the complete finite-count Haar tail, not only total cylinder mass, governs the sharp pressure edge.
- [August anchored Gamma fifth-order transport scout](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/arbitrary-anchored-product-gamma-order5-transport-circuit-codex-20260802.md): distinguishes forward and reverse majorization allocations, with a residual signed circuit instead of naive total positivity. Here convex-chord and one-step allocations genuinely reverse when the pressure parameter changes order; this is an exact independent transport proof.
- [June baby-Hodge moment/permanent reflection](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/baby-hodge-is-the-det-permanent-wall-read-through-the-moment-problem.md): continuous moment admissibility does not itself show integral tournament realization. Likewise the sharp convex region is exact for abstract monotone couplings, but the delayed residue-family realization remains a distinct arithmetic question.

The original Erdős #25 identity is still open in general; no positive arithmetic excess or general vanishing theorem is asserted.
