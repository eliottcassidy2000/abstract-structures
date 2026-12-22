# A uniform score gap for the frustrated anti-repunit seam

This quantifies the [exact even-lane one-defect orbit](https://github.com/eliottcassidy2000/math/commit/b9332dfa2d394964d4a51384f42174f0015ea5fb). Retain the even radix B≥4, even r, N=B^r+1 and the notation E,κ in [the spectral-gap note](./odd-antirepunit-convolution-eventual-extremizing-residues.md). For the leading cosine optimization the gap from the 2r minimizing configurations to every other configuration is at least

    δ_B = π² / [64(B+1)^4].

Thus the one-defect maxima are already the exact set of convolution maxima at every odd fold m with m > log(N/δ_B)/(κE). The centered residue is also the unique minimum once m>3log(N)/(κE), by the leading cosine maximum at zero; that part does not require r to be odd.

## Gap in the orbit magnitudes

Write a=1/[2(B+1)] and C(t)=1−cos(2πt). Centering the runner against the antipodal half-shift, the magnitudes γ_i obey ordinary constraints Bγ_i+γ_(i+1)≥1/2 and a constraint Bγ_i−γ_(i+1)≥1/2 at each same-sign seam. There are no zero coordinates on the half-shifted odd-denominator grid. Because r is even, each runner has at least one same-sign seam; keep one and relax all others to ordinary constraints. Put the retained seam last. The exact one-seam candidate (all these inequalities tight) is
    Γ_(r−1−j) = a + T(−1/B)^j,   T=B^(r−1)/[(B+1)N].
It attains the expected one-seam runner after restoring alternating signs at every ordinary edge. Set ε=1/[8(B+1)^2].

A runner whose every magnitude lies strictly within ε of Γ must itself be a minimizing runner. The relaxed slacks are then <(B+1)ε. If there were another same-sign seam, its relaxed ordinary slack would be at least 2γ_(i+1), which is larger because min Γ≥7a/8. Thus the retained seam is the only actual seam. At all actual seams the left sides are half-integers, hence their nonnegative slacks are integers. Each is <1, so each vanishes. The cyclic linear system with all slacks zero has the unique solution Γ, and the signs have just two global choices. For any other runner at least one named magnitude differs from Γ by ≥ε. This is the separation step that avoids tracking the denominator N.

## Turning separation into energy

Let λ be the solution to the positive multiplier equations
    Bλ_i+e_(i−1)λ_(i−1)=C′(Γ_i),
with e=−1 at the retained last seam and +1 elsewhere. The linear fixed-point contraction gives |λ_i|≤max C′/(B−1). The ratio min C′/max C′ is at least (1−2/B²)/(1+2/B)>1/(B−1), by the bound on min/max Γ and concavity of sin on their range. Hence λ_i>0. The objective excess is the sum of weighted slacks plus the individual tangent remainders.

At every regular site Γ_i≤5/48 (for B=4 use Γ_i≤a+T/B², excluding the last site; at B≥6 every site satisfies it). For t≤1/6 its tangent remainder is at least π²(t−Γ_i)². For t∈[1/6,1/2] the remainder has minimum at one endpoint because C′ increases and then decreases. The 1/6 endpoint is ≥π²/256, and the other is ≥2−2π²Γ_i(1−Γ_i)>π²/256. Hence any regular site separated by ε contributes at least π²ε².

The sole special site is the last one at B=4, where A=Γ_last∈[.1,.15]. For t≤1/6 use the same quadratic bound; through .25 the remainder is increasing for t≥1/6 and has reached ≥π²/3600. Beyond .25, its actual slack is ≥4t−1, and λ_last≥C′(A)/6 by the contraction estimate. Add that portion of its slack to the remainder. The adjusted function is concave on [.25,.5]; at .25 it is still ≥π²/3600, and at .5 it is ≥2−C(A)−C′(A)(1/3−A)≥2−.155π²>π²/3600. All other site terms stay nonnegative. Since ε≤1/200, also this special site pays at least π²ε² when separated. This proves the uniform score gap.

The leading pairwise Fourier comparison is at least 2ρ^mδ_B/N; the total higher-frequency comparison error is at most 2ρ^m exp(−mκE), which gives the displayed onset bound. It is sufficient, not the exact first-excess cutoff.

Historical analogues: [Collatz critical-flow edge debts](https://github.com/eliottcassidy2000/math/blob/7563fdcecdff0dbaca5624ea5be048310314e602/05-knowledge/results/collatz_three_bits_critical_flow_20261005.md), [the Mittenpunkt chamber norm](https://github.com/eliottcassidy2000/math/blob/7563fdcecdff0dbaca5624ea5be048310314e602/05-knowledge/results/pollock_gauss_circle_gap_spectrum_20261129/PLATONIC-MITTENPUNKT.md), [Giuga block lattice index jumps](https://github.com/eliottcassidy2000/math/blob/7563fdcecdff0dbaca5624ea5be048310314e602/05-knowledge/results/giuga_block_lattice_20261014f.md). This is a finite digit-convolution analysis and does not produce approximations to late π tails. AI-assisted.
