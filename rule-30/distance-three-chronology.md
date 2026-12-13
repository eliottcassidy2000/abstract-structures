# Distance-three arcs carry payload without obscuring one-sided chronology

**Proved.** Given a finite chain or a chain of order type omega, orient its tournament forward except for arbitrary choices on pairs at one fixed distance d. For d>=3 the original order is intrinsic. For d=2 it can fail already on three vertices. For d=3 it can also fail on a **two-sided** chain of order type Z, although every finite prefix of a one-sided chain remains rigid. This is a payload primitive for the [Rule 30 row tower](five-vertex-scaffold-rigid-row-tower.md), not yet a smaller complete tower.

## Finite and one-sided proof

Any inverted pair between two candidate orders must lie at distance d in at least one order: otherwise both would prescribe opposite forced arcs. If the second order differs, some pair of consecutive original labels i,i+1 must be inverted. It is then at distance d in the candidate order. Any intermediate label smaller than i must be inverted against i+1, at candidate distance less than d, so it can only be i+1−d. Similarly any intermediate label greater than i+1 can only be i+d, by using its inversion against i. Therefore d−1<=2. This excludes d>=4.

For d=3 the two intermediate labels must occur as i−2,i+3, in that order because their true distance is five and their candidate distance is one. At candidate positions a,a+1,a+2,a+3 we have
```
i+1, i−2, i+3, i.
```
The label i−1 must lie outside this block. If it came after the block, inversion against i would require its candidate position to be a+6; inversion against i+1 would then have true distance two and candidate distance six, impossible. Thus i−1 lies before the block, so the adjacent original pair i−2,i−1 is an earlier inversion. Choosing the least adjacent inversion gives a contradiction on any chain bounded below. The same proof applies to a chain bounded above after reversing both orders. At d=2, reversing the outer edge of a three-vertex chain makes a directed triangle, whose rotations destroy uniqueness.

## A two-sided symmetry that no finite prefix has

On Z at d=3, take the tournament in the usual order with exactly the arcs from each even i to i+3 reversed. Reassign positions by f(i)=i+3 for even i and f(i)=i−1 for odd i. This bijection inverts precisely the pairs with even smaller endpoint and odd larger endpoint, at original distance 1 or 3. Original distance-three inversions become forward pairs at candidate distance one; original distance-one inversions become reversed pairs at candidate distance three, again starting at even position. All other prescribed directions agree. Thus the new order has the same parity payload, and f is a nonidentity tournament automorphism. The predecessor-free propagation of adjacent inversions is real, not just a missing step in the finite proof.

## Application boundary

Every new row at t>=3 can store one binary bit on its arc to the row three steps earlier without losing the chronological order **once the row role is identified**. This suggests moving a port bit into the row chain to try for t+5 rather than t+6 vertices. It does not itself recover the row role, or handle the four fresh bits already present at time 2.
