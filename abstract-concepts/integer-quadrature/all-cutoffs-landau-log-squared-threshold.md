# Retain the paired Landau limits at every cutoff with nearly log² many original sites

Use the local count and positive Poisson formula from [Arithmetic tensor curve XX, paired Landau lemma](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L915-L1000) under its hypotheses. This is a different fidelity question from [exact polynomial packet moments](https://github.com/eliottcassidy2000/abstract-structures/commit/8e5c5bb33e3c02b211de2e9eb7b0af5a175e9afa). We require the entire **one** compressed sequence to work at every real cutoff, not a fresh compression depending on the queried T.

Write N for the original counting measure on positive ordinates. For any nondecreasing divergent function f≥1, there is an integer reweighting N' on a subset of the original sites such that:

1. Mass is exact on each dyadic shell. At every real T going to infinity, simultaneously for each **fixed** integer m≥1,

       ∫_(0,T] exp(i x log m) d(N'−N)(x) = o_m(T).

   At m=1 this measures the count discrepancy.
2. The number of distinct retained sites up to T is O((log T)² f(log₂ T)).
3. Conversely every locally finite positive atomic sequence with exact dyadic masses and this error even at one fixed m≥2 needs **ω((log T)²)** sites through T. The same holds if exact dyadic masses are replaced by the m=1 error condition.

## Construction

On (2^s,2^(s+1)] take b=max(1,floor(min(s,√f(s)))) and partition into sb equal length intervals (s≥1). Keep the finite initial segment unchanged. Each packet has mass O((1+2^s/(sb))s)=O(2^s/b) by the source's unit count. In the packet take the weighted barycenter of the vectors

    (cos(x log m), sin(x log m)) for m=2,...,b+1.

This lies in the convex hull of at most 2b+1 of the **actual** vectors: any longer convex combination admits a nonzero affine dependence along which one can move the coefficients until a weight first hits zero, retaining positivity of those left. Scale by packet mass, round down, then add one to as many nonintegral entries as needed to restore mass. All multiplicities are nonnegative integers. For every included frequency the absolute packet error is ≤2b+1. Empty packets cost nothing.

The shell uses O(sb²) nodes. With S=floor(log₂ T), this sums to O(S² f(S)). For fixed m, omit a fixed initial set of shells in the estimate, since b→∞. All completed packets together cost O_m(1+S⁴), and the **single** cut packet costs O(2^S/b(S)) by mass. This proves the assertion for every T. Thus each fixed d_m and downstream deductions from all these limits survive on the source hypotheses. This is not a fast algorithm from approximate zeros, a finite-prefix inverse, a preservation of microscopic statistics, or a claim that the new measure itself comes from an L-function.

## Why two logarithms are necessary

For completeness the source hypotheses imply shell mass ≍2^s s in positive rank. The upper bound is the local count. For R=2^s integrate the source's positive kernel sum at fixed a>0 (take σ>1) over [5R/4,7R/4]; it gives ≫R log R. Ordinates outside (R,2R] cost O(log R/R) pointwise there by summing the unit bound against the inverse-square tails, thus only O(log R) after integration. Each remaining ordinate contributes at most π. This proves the lower bound.

Let D(t) be the unnormalized discrepancy at the fixed frequency and η_s=sup_{R≤t≤2R}|D(t)|/R, which tends to zero. At a retained site x in (R,2R] the discrepancy jump has modulus exactly |N'{x}−N{x}|, since the multiplier has modulus one. Both one-sided values cost at most η_s R. Therefore N'{x}≤2η_s R+O(s)=o(R) uniformly. The shell needs ω(s) sites to supply its mass. Summing complete shells through S−1 gives the claimed strict lower bound. Requiring just one chosen terminal cutoff per shell would invalidate the jump argument.
