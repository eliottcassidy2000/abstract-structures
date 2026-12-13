# Exact integer toll curl and the wrong-port debt

The [signed Young-area theorem](gilbreath-marked-toll-young-cut.md) prices sibling parity, and the [divisor register](gilbreath-divisor-tier-budget.md) prices the actual chosen route. Here keep the sibling *integer* on every marked route, including routes that do not follow the larger parent. This gives a direct lift of the local swap law without assuming a height cap.

An elementary swap has lower row A,B,C, middle row U=|A−B|, V=|B−C|, and a shared apex |U−V|. The two backward routes to the common endpoint B pay V+A and U+C. Hence their cost difference is exactly
```
(V+A)−(U+C) = 2(min(A,B)−min(C,B)).
```
With a fixed endpoint, replace every Young-diagram box weight by this signed integer half-curl, oriented in the direction of adding the box. The base-route cost plus twice the area is the exact sibling cost along any route. In particular the same maximum-closure/min-cut construction gives both extrema on this exact integer array. Unlike the parity relaxation, large curls can leave holes; for (A,B,C)=(0,3,3) the two costs are 0 and 6.

There is a further exact local identity. At an enlargement on a forward route, let x be its chosen current parent and c its sibling. Its next height is
```
|x−c| = x−c + 2(c−x)_+.
```
Therefore for any fixed source height h and destination height z, the total sibling toll T obeys
```
T = h−z + 2 Σ (c−x)_+.
```
The extra debt is precisely twice the sum of deficits at wrong-port choices, with ties free. It measures how much an off-lineage route fails to certify descent, not a new loss along the true lineage. If the apex z>0 then any route with zero extra debt must follow the unique larger parent at every step: if it encountered a tie, it would go to zero and could never reach a positive apex without a wrong-port move. Consequently among routes to the true source, only the true route minimizes the actual sibling toll; other sources have a strictly positive wrong-port debt. Do not compare raw tolls across source heights: the source term h must be subtracted first.

In the [four-vertex chart](gilbreath-four-tournament-xor-contact.md), the two port orderings are marked arcs; parity cannot see the doubled deficit even when it distinguishes the local states. The lift shows exactly what arithmetic mark to attach: the positive part of the signed comparison, or the signed difference of clipped neighboring values for a swap. This is an identity on the actual height array. Using it as a proof still requires bounding the admissible exact debts on prime data rather than inferring them from parity.
