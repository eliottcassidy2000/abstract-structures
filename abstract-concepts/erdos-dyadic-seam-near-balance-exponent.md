# Near-balance on the dyadic seam has a sharp power-law exponent

Start at the marked row (0,1,1), i.e. (integer part, first bit)=(0,1) in the [exact balanced-language classification](https://github.com/eliottcassidy2000/math/blob/e915bf231cf9c5942b243a721bf99d82848d2654/research/erdos-omission-four-label-exactly-balanced-dyadic-seams.md). Use its repeat A and switch B row maps, and normalize its scalar discrepancy by the middle coordinate:

    D(u,v,w)=|2u-3v+2w|/v.

This is a quantitative statement about the scalar test, not a claim about total variation of the full reflected laws.

**Claim.** Every word with (0<D<2/5) ends in (BA^jB) with (j ≥ 1). On every such suffix, whether its discrepancy is small or not,

    (3/8)(2/3)^j ≤ D ≤ 9(2/3)^j.

The threshold (2/5) is sharp for this suffix criterion: the word (AB^4) attains (2/5) and lacks that suffix.

**Proof.** With (t=u/v,s=w/v), use the invariant (0 ≤ t ≤ 3/2,0 ≤ s ≤ 1,t+s ≥ 1/6) from the exact classification. An A ending gives (D=|8t-16|/6 ≥ 2/3), with (t) taken before the last letter. For a trailing B run after the last A, its input has (s=1/6). For runs of length 2,3,4,5 the signed ratio is linear-fractional in (t), with positive denominator and no interior zero. Evaluating at (0,3/2) gives minimum absolute ratios (2/3,7/16,2/5,20/13), respectively. For any B run of length at least 6, apply six switches last: its signed numerator and denominator on the remaining input row have coefficient columns ((-640,-576,-896)) and ((768,320,512)), hence (D ≥ 5/6). A word with only B letters and length under 6 has discrepancy (1,5/2,1,7/4,9/5,5/6) for lengths 0 through 5. Thus a small discrepancy must end in one B immediately after a maximal A run.

If no B precedes that run, (t=0) all along it and the discrepancy is exactly zero. Otherwise (t_0), just after the preceding B, belongs to ([1/10,3/2]), since the switch sends (t) to (1/[4(t+s)]). Just before the last B we have (s=1/6, t=t_0(2/3)^j); just after it the signed numerator is (-4u), so (D=t/(t+1/6)). This gives both bounds.

**Counting consequence.** For a uniform (L)-letter word the suffix (BA^jB) has probability (2^{-j-2}) for (1 ≤ j ≤ L-2); these suffix events are disjoint. Let (α=log 2/log(3/2)). There are absolute constants in

    P(0<D ≤ ε) ≍  ε^α
    for 9(2/3)^{L-2} ≤ ε<2/5.

The lower bound uses the single suffix with (j=⌈log(9/ε)/log(3/2)⌉); the upper bound sums the geometric series for (j ≥ log((3/8)/ε)/log(3/2)). Exact equality is separate: only (A^{L-1}B) (for (L ≥ 2)). This extends the zero-language result from exact matches to approximate scalar matches. The rates come from the reset to (s=1/6) and the contraction (t ↦ (2/3)t), not from any assumption of independence among page counts.

Scope: reference omission-host model only. Neither unrestricted Erdős problem is resolved.

## Conditional total variation inherits the same exponent

The [two-profile law](https://github.com/eliottcassidy2000/math/blob/9dd1d10ebd3c842040a67e31a7ad8c93de9b3cb9/research/erdos-omission-four-label-all-dyadic-seam-two-profile-law.md) and [marked coefficient columns](https://github.com/eliottcassidy2000/math/blob/c2552af547cebac480b055e5250694243b73d0bb/research/hadamard-erdos-balanced-seam-common-zoom-and-mass-spectrum.md) give common F coefficient b=16u+4v and G coefficients a₁=6v, a₂=4(u+w), up to interchanging sides. Put λ=(27/13)(2/3)^k at relative zoom k≥2 and τ=TV(F,G). After normalization the two mixture weights of G are λaᵢ/(b+λaᵢ). Therefore the *conditional* TV distance between reflected sides is exactly

    τ λ b · 2vD / [(b+λa₁)(b+λa₂)].

In the invariant region, b/v lies between 4 and 28 and the aᵢ/v are bounded by 10. Since τ≥1/4 (the first half-cell test), the distance is comparable to (2/3)^k D with absolute two-sided constants independent of L and k. Thus the fair-digit TV tail has the same exponent α for the rescaled conditional distance (3/2)^k TV, uniformly in k, wherever the corresponding thresholds are above the finite-depth cutoff and below a fixed positive constant. This concerns differences of probability profiles, not unnormalized mass.

[Gauss's refinement](https://github.com/eliottcassidy2000/math/blob/195f475cc8e6a47f960860f3db180f6efb43bc00/research/gauss-erdos-omission-rescaled-seam-defect-spectrum.md) gives the corresponding scalar atoms when L is sent to infinity at the smallest nonzero scale.
