# Exact cost of repairing a pinned sheet to the optimal score fiber

The [local path criterion](https://github.com/eliottcassidy2000/math/blob/2e105c04f8d93f4a19e61d1aa987c548c00828b6/research/pinned_sheet_universal_balance_local_path_reversal_and_neutral_fibers_20261214.md) supplies a descent. It also gives an exact distance when a path reversal costs one move, regardless of its length.

Fix an initial pinned orientation O with scores s and a realizable optimal labeled score vector t for the same pins. “Optimal” can mean universal convex optimality, or optimality for a fixed separable convex objective F(s)=Σ_v f_v(s_v) with arbitrary vertex-specific convex f_v. The minimum number of free directed path reversals needed to reach **some** orientation with scores t is exactly
```
  (1/4) Σ_v |s_v−t_v|.
```
Furthermore there is a shortest repair on which F never increases. For the common-universal case one may use F=Σ s_v²; every strictly improving move for that objective is weakly improving for every common convex penalty.

Proof: one path transfers two score units, so the displayed L1 distance can fall by at most four. Compare the current orientation with a chosen realization of t. Decompose the disagreeing free arrows into directed cycles and paths outward from vertices with s_v>t_v to vertices with s_v<t_v. While paths remain, their marginal changes can only get worse as they are used: a donor's score only falls, a recipient's only rises, and convexity makes the cost of the next transfer nondecreasing in each of these changes. There must be a path with initial cost ≤0: otherwise reversing the entire decomposition would increase F strictly, contradicting optimality of t. Take that path, which reduces the distance by four, then repeat with the same target t. The paths need not have disjoint endpoints across the repair. Stop at the target scores, not at a prescribed orientation; any remaining directed cycles are irrelevant to this distance. If the current F exceeds the target F, some initial path has strictly negative cost by the same argument. After first reaching equal objective, further repairs, if needed, are neutral.

Minimizing the displayed quantity over the optimal score fiber thus gives the exact distance to the *set* of optimal orientations as well. With vertex-specific penalties, the correct local violation is
```
 f_u(s_u−2)−f_u(s_u) + f_v(s_v+2)−f_v(s_v) < 0
```
on an actual directed free path u→v, not a test based on the raw numerical score gap. The same disagreement decomposition proves global optimality iff no such path exists. In the weighted square case large raw gaps can be harmless and smaller raw gaps can be decisive.

The dictionary is between named free-path moves and their endpoint score transfer, not between arbitrary interval replacements in a prime gap triangle. It still does not prove that any of these orientation moves is physically supplied by the anchored Gilbreath wall.
