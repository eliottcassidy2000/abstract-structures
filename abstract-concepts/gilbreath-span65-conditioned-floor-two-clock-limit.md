# Unequal thresholds give a shared-clock limit at the span-65 floors

[Littlewood's equal-threshold result](https://github.com/eliottcassidy2000/math/blob/6689ad9bb0f79f90b3c00d8b896ced4cdf421f24/research/littlewood-gilbreath-span65-low-weight-tail-dependence.md) pins compatible small-prime spacing residues and obtains near-floor logarithmic exponents 50 for either orientation and 71 jointly. The unequal-threshold calculation identifies the entire two-variable scaling law. It distinguishes positive extreme clustering from the [negative unconditioned central correlation](https://github.com/eliottcassidy2000/abstract-structures/blob/9f679a57984b68caf6ce9107783d572448319c8a/abstract-concepts/gilbreath-span65-orientation-negative-covariance.md).

With notation of the cited result, let Z_±≥0 be the log weights above the two conditioned floors, and L=log(1/ε). For any **fixed** a,b>0, the asymptotic joint frequency over spacings is

    P(Z_+ ≤ ε^a, Z_− ≤ ε^b)
          ~ K_Y(71) L^(−71) min(a,b)^(−21) max(a,b)^(−50).

As before this also holds for upper and lower limiting spacing densities if an exact threshold density is not known. The constant is Littlewood's K_Y(71), the CRT/Mertens constant for avoiding all 71 cross-collision addresses above the pinned prime cutoff Y.

## Proof

The 50 addresses per orientation split as 21 private for each and 29 shared. Put R_a=ε^(−a), R_b=ε^(−b). For a lower bound, require no hits for each orientation through its own cutoff. Below min(R_a,R_b) this means avoiding 71 addresses; between the two cutoffs it means avoiding just the 50 addresses of the stricter orientation. CRT gives the exact finite probability. The Mertens product (used as in the linked equal-threshold proof) gives

    K_Y(71) (min(a,b)L)^(−71) · (max(a,b)/min(a,b))^(−50).

For each orientation its tail above its cutoff, conditional on this bank, still has average O(1/(R_i log R_i)). Between R_i and the other cutoff it pays at most the unconditional hit bound divided by 1−50/p, because the other orientation's avoidance merely restricts the same residue at that one prime. Above both cutoffs no restriction remains. The tail estimates for actual spacing averages follow by counting each residue progression as in the linked result, with the whole finite bank fixed before the spacing limit. Markov then loses only O(1/L) of the surviving bank for both constraints together. For the upper bound any hit through R_i/2 rules out that orientation's threshold, so avoid the same two sets with cutoffs halved. This has the same asymptotic by Mertens. Thus no assumption of independence between the two orders is needed; only CRT independence between distinct primes is used.

## Law of the extreme overshoots

Condition on both Z's ≤ε. Define U_±=log(log(1/Z_±)/L). The joint survival law of (U_+,U_−) converges on u,v≥0 to

    exp(−21u−21v−29 max(u,v)).

Equivalently, take three independent exponential clocks with rates 21, 21, 29; each order stops at its own private clock or at the shared clock, whichever is earlier. In the limit the diagonal has mass 29/71, the probability that the shared clock rings first. This is a singular part of the **limiting scaled law**, not a claim that the two exact Euler weights are equal on a set of positive density. Each marginal limit is exponential with rate 50 and the limiting law itself has correlation 29/71. These are statistics of modeled local marked-site weights over integer spacings, not frequencies of real consecutive-prime runs.

The [Armstrong residual covariance partition](https://github.com/eliottcassidy2000/math/blob/53c533d02614b5d957c0cafe8cd3ad522bfc4990/research/heraclitus-narcissistic-quadratic-residual-covariance-signs.md) motivates pinning the first obstructing primes; the [ideal-moment CRT frontier](https://github.com/eliottcassidy2000/abstract-structures/blob/3926be886a30ae1792bfda1a23f3bc727d70c895/abstract-concepts/gilbreath-ideal-moment-split-frontier-matching-loss.md) shows another way to keep shared address classes instead of multiplying separate marginal budgets; and the [Collatz–aliquot phase seams](https://github.com/eliottcassidy2000/math/blob/1c57c70210b839d62119fe159971ed117902d7a7/research/aliquot-collatz-shadow-prime-rays-and-phase-seams.md) are a distinct analogy for separating shared and private transitions. None of those metaphors transfers a dynamics theorem to prime gaps.
