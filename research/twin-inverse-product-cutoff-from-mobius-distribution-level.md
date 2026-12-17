# How a Möbius distribution level moves the twin inverse cutoff

The [unconditional cube-root argument](https://github.com/eliottcassidy2000/abstract-structures/blob/8ee89a3816c35a6ecfa1efebfa8f2d1d694e2994/research/twin-inverse-discrepancy-unconditional-cube-root-divisor-shores.md) works on a larger set of boxes than simply min(a,b)≤X^(1/3)/log^K X. It discards each dyadic box a≈A, b≈L, A≤L, whenever A≤L^(1/2)/log^F L. Replace this level by a hypothetical exponent θ. Combining the exact box set, not just a uniform small-divisor threshold, with the [two trilinear wedges](https://github.com/eliottcassidy2000/math/blob/4448aaba07a188756e1fb46193388025a982fad5/research/hardy-littlewood-inverse-discrepancy-trilinear-wedge.md) yields a clean interpolation to a different open problem.

Assume unshifted Möbius distribution at level θ in reduced progressions, in the maximal Bombieri–Vinogradov sense: for any J, summed maximal absolute Möbius progression errors up to moduli Y^θ/log^F Y are O(Y/log^J Y), with F sufficiently large. This is explicitly **not** the usual prime Elliott–Halberstam conjecture and **not** the shifted Möbius conjecture on primes. For 1/2≤θ≤1 define

    r(θ) = max { 20(1+θ)/(17(1+θ)+5), 16(1+θ)/(8(1+θ)+15) }.

Then the entire twin inverse range ab≤X^(r(θ)−ε) is negligible for each fixed ε>0, uniformly in both cutoffs, whenever the range is nonempty. No GRH is used in this conditional implication. The cutoff has a substantive range above the original X/log^B X as soon as θ>2/3. At a full Elliott–Halberstam-type level for μ, meaning bounds at every fixed θ<1, the resulting full-product cutoff is 32/31 minus any fixed margin. This matches the known balanced-box cutoff across all aspect ratios, not a proof of the full twin asymptotic.

## Proof

Let P=AL. The exact inverse-chart variation and maximal-progression argument remove all boxes A≤L^θ/log^F L, irrespective of the aspect. For the rest, L<<(P log^F X)^(1/(1+θ)). Thus the two [Bettin–Chandee and Dong–Robles–Zeindler bounds as applied in the wedge note](https://github.com/eliottcassidy2000/math/blob/4448aaba07a188756e1fb46193388025a982fad5/research/hardy-littlewood-inverse-discrepancy-trilinear-wedge.md) are bounded, up to fixed logs, by

    P^(17/20+1/(4(1+θ))) and P^(1/2+15/(16(1+θ))).

A fixed ε slack makes the better one save a power of X, and summing the boxes plus the two partial summations restores the original weighted determinant test. If the assumed Möbius level is stated only for strict exponents below θ instead of the logarithmic endpoint, use a slightly smaller exponent and absorb the difference in ε.

The first expression for r wins until θ=27/28, with the second larger thereafter (cross-multiply the positive denominators). This distinguishes a gain on moduli from a gain on the inverse phase: they change different regions, and neither by itself resolves both-large divisors. The moment countermodels do not contradict this because multiplying by the exact arithmetic Möbius weights and imposing the determinant seam uses more than single-prime residue marginals.

For perspective, [Murty–Vatwani](https://mrammurty-ai.github.io/TwinPrimes-Parity.pdf#page=4) use a genuinely *shifted* Möbius distribution hypothesis with prime weights and ordinary prime EH. Their Theorem 1.1(a) conditionally identifies the twin main term with a fixed-shift Möbius-on-primes cancellation conjecture. The present input is unshifted and the conclusion smaller: it prunes the same tournament target at the divisor level, but leaves the complementary product uv≪X^(2−r(θ)+ε) to analyze. No implication between those two Möbius distribution hypotheses is asserted.

## Update: paired endpoints raise the full-level cutoff to 28/27

The [paired-endpoint estimate](https://github.com/eliottcassidy2000/math/blob/bf5335fb501df21b391aaf0c509b6c3f52558be3/research/hardy-littlewood-inverse-paired-endpoint-frequency-gain.md) keeps the signed difference of the two Fourier phases before taking absolute values. Combine it with the same level-θ shore removal. Put s=1+θ and P=AL. For P≥X and on the surviving boxes L≪P^(1/s) times fixed logs, the Bettin–Chandee scales are bounded by

    X^(3/20) P^(7/10+1/(4s)) and P^(7/8+1/(8s)),

and the Dong–Robles–Zeindler scale by

    X^(1/8) P^(3/8+15/(16s)).

The Bettin–Chandee second scale gives endpoint 8s/(7s+1), strictly larger than the first endpoint 17s/(14s+5) on 3/2≤s≤2, so it does not bind. The new full-range exponent is therefore

    max { 17(1+θ)/(14(1+θ)+5), 14(1+θ)/(6(1+θ)+15) }.

For P≤X the same branch of the unpaired bounds saves a power whenever its improved endpoint is greater than one; for exponents below one the range is vacuous for large X since D=X/log^B X. The corrected trilinear theorem's numerator range is inherited from the paired-endpoint note, as the threshold is never above 28/27. The branches switch at θ=91/94. Thus a near-full unshifted Möbius distribution level now gives **28/27** across all aspect ratios (and quotient cutoff 26/27), with fixed slack and no GRH. Distribution level 3/4 alone gives 119/118 by the first branch. The threshold for any extension beyond P=X stays θ>2/3. The remaining high-product sum is not controlled.
