# One extra noisy parity read: pairs plus one projective packet

This extends the [tight matching criterion](https://github.com/eliottcassidy2000/abstract-structures/blob/3bc86a4507ab21897dcd3fce7cea614653a5622b/abstract-concepts/kummer-noisy-parity-tight-bank-matching.md) by one slot. Work at common top 2-adic depth e, with free lifts of each slot's allowed parity rows, and no slot permitting the pure marked parity (1,0). Fix target distance D=2t+f+1 for t wrong and f erased reports.

**Exact menu criterion at 2D+1 slots.** A successful installation exists iff the chosen slots can be split into opposite-mark pairs on identical nonzero nuisance rows, together with one of:
1. One expendable zero row, with D pairs.
2. A packet indexed by all nonzero vectors b of a binary subspace V of dimension r≥1. Its marked coefficients are a(b)=1+b·y0 for a common y0. The number of pairs is D+1−2^(r−1).

The packet has 1, 3, 7, 15, … rows, never 5. Its first nontrivial cases are a projective line and the Fano plane. This is the same point set as the standard binary simplex generator (see [the projective-code construction](https://www.sciencedirect.com/science/article/pii/S1071579718300832)); the signed affine packet, and its necessity under one extra physical read, are the claims here.

## Why the packet is forced

On top-socle rivals with a nonzero target difference, the report weight is W(y)=sum_i [a_i+b_i·y=1]. Every y must have W(y)≥D. If z rows are zero, E W=(2D+1−z)/2 forces z≤1. With one zero row the weight is constant, so Walsh inversion gives exactly D canceling pairs.

With no zero rows let S=2D+1−2W=sum_b h_b χ_b with integer imbalances h_b, and let F=(1−S)/2. This nonnegative function has mean 1/2. Thus each nonzero-frequency coefficient has magnitude |h_b|/2≤1/2. Whenever h_b≠0, equality in the triangle inequality says the character χ_b is constant wherever F is positive. Conversely every character constant there saturates the bound. These characters (including zero) form a subspace V, and for any y0 in the support their signs are χ_b(y0). Inversion gives F=2^(r−1) times the indicator of y0+V^⊥, so r≥1 by integrality, and h_b=−χ_b(y0) on the nonzero points of V. Cancel every opposite-sign pair within each b; precisely the announced packet remains. Its binary weights are 2^r−1 at y0+V^⊥ and 2^(r−1)−1 elsewhere.

## Lifting the packet to full top depth

Choose lifts B_i of a basis of V and lifts c_i of its evaluations at y0. For nonzero v in {0,1}^r use the row whose reading on a difference (x,y) is L_v=x+sum_i v_i(B_i·y−c_i x) mod 2^e. This has exactly the authorized binary parity. If x≠0, at least 2^(r−1) of the readings including v=0 are nonzero: take the smallest valuation of x and the increments B_i·y−c_i x, divide by that power of 2, then reduce mod 2. If some increment is odd, half the v give an odd answer; otherwise x is odd and all do. Deleting v=0 leaves at least 2^(r−1)−1 unequal readings. Lift each paired block with equal nuisance coefficients and target coefficients differing by one, so it contributes at least one more unequal report. The total is at least D. Distinct selecting primes are available under the same Kummer and Chebotarev hypotheses as the tight matching result. No estimate of least selecting prime is claimed.

## Replay and dictionary

Exhaustively checked the unordered parity-row multisets with three nuisance bits and 3, 5 or 7 slots (14 nonzero-nuisance row types and one zero type): 128,588 cases, 2,801 passing. After cancellation the remaining nonzero packet sizes were 0, 1, 3, 7, with counts 119, 1,666, 1,008, 8 respectively. Replay by comparing the minimum W(y) over the eight y with the criterion: pair opposite marks, check whether the remaining nuisances plus zero are closed under XOR and the remaining signs equal 1+b·y0 for some y0.

The paired singleton-verifier step becomes a true projective incidence constraint after one extra read. The Fano analogy is literal for the rank-three packet; unlike a tournament relabeling result, no condition on arc orientation is used. Carry-aware lifts, not just binary parity, preserve distance for differences of unequal 2-adic depth. This classifies fixed chosen menus with free lifts at the stated size, not the performance of a preselected bank of primes, arbitrary additional slack, or the Gilbreath prime-gap problem.
