# Exact discounted convex-hull gap from the two-bit entrance 00

This completes the [first-variation example](https://github.com/eliottcassidy2000/abstract-structures/blob/75d0b0b395724d988847bb658b2e940210b0c8ce/abstract-concepts/shannon-gilbreath-discounted-convex-hull-first-variation.md) for every geometric ratio. Let the stride be one, let adjacent windows share two bits, and start at 00. Edges are the eight words abc from ab to bc; U assigns 1/8 to each. The feasible convex hull is the [marked discounted flow polytope](https://github.com/eliottcassidy2000/abstract-structures/blob/e22fbe557cb5bcb17f7fd7e2da83a1f6c50e0acd/abstract-concepts/gilbreath-overlap-discounted-flow-and-balance-gap.md). Put ε=1−q, and let q_* be the root of 7q³=1+q+q² in (1/2,3/4). The minimum TV is
```
(6−7q)/8                                             for 0≤q≤1/2,
(6−7q)/8 + (2q−1)(2−q)/(8(1+q+q²))                 for 1/2≤q≤q_*,
(1−q)(1+q)/(2(1+q²))                                 for q_*≤q<1.
```
The polynomial is strictly increasing on the stated root interval and stays positive above it. The same upper formulas are not asserted for single tapes.

## Proof: a primal and dual certificate in each band

Write Δ_e=μ_e−1/8. The entrance equation is εΔ_000+Δ_001−qΔ_100=3ε/4. Because the signed positive mass is TV and −Δ_100≤1/8, it yields TV≥3ε/4−q/8=(6−7q)/8. For q≤1/2 take μ_000=1/8, μ_001=7ε/8, μ_100=μ_110=0, μ_010=μ_011=a=7qε/[8(2−q²)], μ_101=qa, μ_111=qa/ε. These satisfy balance directly, and all non-001 masses are at most 1/8 because q≤1/2 and 7q(1−q)≤2−q². This attains the bound.

For the middle band set Δ_001=x=(6−7q)/8, Δ_011=y=(2q−1)(2−q)/[8(1+q+q²)], Δ_100=−1/8, Δ_110=−w with w=ε/4−q y, and Δ_101=−z with z=q w+(1−2q)/8; others are zero. Substitution gives balance. Here 0≤w≤1/8 (its numerator after clearance is 2+2q−5q², positive on [1/2,3/4]) and 0≤z≤1/8: its numerator is 1+q+q²−7q³, and z≤q w. For duality take the vertex values f=(0,q(1+q),1+q+q²,(1+q)²) in order 00,01,10,11. The edge test g=f(source)−q f(destination) has minimum −q²(1+q) on the two increased edges, and maximum 1+q−q³ on the two partially decreased edges after excluding edge 100. Edge 100 alone is larger, and its possible decrease is capped at 1/8. Pair g with U−μ: the pairing is fixed by balance, and cannot exceed (nonexceptional range) times TV plus the exceptional excess times 1/8. Equality holds for the displayed correction, proving optimality.

For the final band put Q=1+q+q²+q³. Decrease edges 100 and 110 by the last two amounts, and increase 001 and 011 by the first two:
```
(ε/(4Q)) × (q²+2q+3, q²+2q−1, 1+2q+3q², 1+2q−q²).
```
Others stay at 1/8. Balance follows by substitution, and the largest decrease is at most 1/8 exactly when 7q³≥1+q+q². Use f=(0,q,1,1+q). The same edge test now takes its minimum −q² on both increased edges and its maximum 1 on both decreased edges. Its fixed pairing with U−μ is ε(1+q)/2, so the lower bound is that value divided by 1+q². It is attained.

The two breakpoints separate an entrance-only deficit, a saturated incoming edge, and the unconstrained intermediate-state transport. Compare [the alternating-start exception](https://github.com/eliottcassidy2000/math/blob/1c11e127bbb8282b605fa3fa5057bb8eb61fe170/research/hadamard-gilbreath-long-overlap-flow-bound-strict.md), where the one-step lower bound is attained, and [the short-overlap flow formula](https://github.com/eliottcassidy2000/math/blob/baf94925ec9677b7bd6edcc848c6f3df424dc6b9/research/cauchy-gilbreath-overlap-exact-relaxed-balance.md). The present lower bound applies to prime tapes, with no prime attainment assertion.
