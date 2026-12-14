# A repeated fold packet has an eventual linear fiber law of period at most two

Start with the [active-coordinate inverse count](https://github.com/eliottcassidy2000/math/blob/2ba221e088e9f370baa6c6bc978572b97c5da130/research/gilbreath_inverse_drift_active_coordinate_20261214.md) and the [signed return core](gilbreath-inverse-reflection-core.md). This removes the balanced-drift hypothesis for a **fixed** packet and gives the exact period and slope. Unlike the balanced estimate, its transient and slope can depend on the largest center.

Let F be the forward composition of a fixed nonempty ordered packet of folds x↦|x−a|, with nonnegative integer centers, largest center M and sum of centers S. Its integer active interval A=[0,M] is invariant. Outside A each point has exactly one outside preimage under F, at y+S, because the forward map computes x−S on every trajectory that stays outside. A trajectory may first enter A during a packet and then stays there. Define the first-entry list E={x>M : F(x)∈A}, with endpoint marks F(x). In fact E is exactly the list M+1,...,M+S: if x>M+S no fold can reduce it far enough; otherwise subtraction must enter A by the end of the packet. For S=0 the list is empty.

For every 0≤v≤M and repetition count m≥0 there is an exact formula for the cardinality of the nonnegative fiber:

    # F^(−m)(v) = #{x∈A : F^m(x)=v}
                  + Σ_(j=0)^(m−1) #{x∈E : F^j(F(x))=v}.

An initially exterior point enters the active interval after exactly one of the m packet steps, along a unique exterior chain that translates by S each time. This proves the formula without counting any inverse word twice. For a target outside A the count is always one.

The crucial extra constraint is that **every cycle of F|_A has length one or two**. Each fold, and hence F, is 1-Lipschitz on the line. On any finite cycle, every distance between two cycle points stays constant under one application: it is nonincreasing and must return to its original value. A finite line isometry on the cycle points either fixes or swaps its extremes and is then uniquely determined (identity or reflection). Thus after at most M active iterates every state has reached a cycle and F^(j+2)=F^j on A for j≥M.

Consequently the fiber count is constant eventually if v is not periodic. If v is on a cycle C of length q=1 or 2, then for m≥M the increment from m to m+q is exactly

    #{x∈[M+1,M+S] : the forward orbit of F(x) eventually enters C}.

A first-entry point in that basin contributes exactly once per q iterates to each specified v∈C; other entry points do not contribute. For v=0 the positive-only count subtracts the indicator F^m(0)=0, which is already q-periodic whenever v is periodic and is eventually zero otherwise. Thus the same eventual increments apply to positive fibers. This gives a direct finite functional-graph computation of the slopes and a uniform transient bound in M even for an unbalanced packet.

There is no contradiction with quadratic growth for alternating A,A+1 when the largest center grows with depth. A repetition count below the fixed-M transient can show that growth. The new conclusion concerns a fixed packet, not actual prime frequency, and is not an improved prime-wall certificate.


## Moving the first fold and pricing the transient

[Cyclic transport and two-center formulas](https://github.com/eliottcassidy2000/math/blob/14c7ccf55b6e23ab8ed47bab5ba9c0fbb8b57646/research/gilbreath_periodic_fold_cycle_slopes_rotation_and_pair_transient_20261214.md): moving an initial block of total shift S_H to the end translates each cycle's exterior basin residues by −S_H modulo the full sum. Eventual fiber increments per cycle are preserved even though first-entry representatives and times can change; reversing the packet need not preserve them. The two centers a,a+b take exactly ceil(a/b) repeats to reach the attracting interval in either cyclic order, and the first-entry weight is one everywhere plus one on the points 1 through a−1. A nondegenerate all-reflection interval of a drift-balanced packet is the full attractor.
