# Two append caps eliminate the hidden-height mirror without parity

Build on [Lagrange's one-cap decoder with known parity](https://github.com/eliottcassidy2000/math/blob/22f43f11548e99265de1deaed773cfe398a453be/research/gilbreath-full-skyline-hidden-height-mirror-decoder.md) for [the six-gap prime collision](https://github.com/eliottcassidy2000/abstract-structures/blob/aea89cb1af7fbff0252a39c486b17ae0dc488bca/abstract-concepts/gilbreath-actual-prime-full-last-crossing-regeneration-collision.md). Freeze the old unsigned edge to (4,1,x,M,1,14), where M≥23 and x∈{1,...,M}. Give two counterfactual append probes, starting from the same old edge each time, and read only the new maximum, not its location or any parity. **Two probes are necessary and sufficient, and append values 4 and 5 suffice for every M.** These are two reset queries in the integer-edge model; consecutive append operations are different, and only append 5 is actual in the two original prime witnesses.

Let V(u)=max(u,M−u) on 0≤u≤M. For append 5 the first three reported heights are 5,1,0. Reading x and then M gives x,M−x, whose maximum is V(x). For append 4 the first three heights are 4,0,1; the next two are x−1,M−x+1, giving V(x−1). The final fixed 1 and 14 cannot change either maximum: 1 cannot raise a taller state; if the depth-after-1 height is y, then |y−14|≤max(y,14). When V is 12 or 13 (the only potentially dangerous values), the depth just before 1 lies between M−V and V, hence is ≥10. After reading 1 it is at least 9 and at most 12, so the last value is at most 5. This also handles odd M with or without the parity data assumed in the original decoder.

Each cap reports distance to M/2, after subtracting M/2. The second reports distance to M/2+1. Two distinct centers resolve the reflection, and the closed formula from the two caps C4,C5 is
```
x = [M+1+(2C5−M)^2/4−(2C4−M)^2/4]/2.
```
One probe cannot work: for append t≥M, the initial t is always the maximum. For t<M, every height is ≤M, and the pair before and after reading the marked height M supplies a maximum at least ceil(M/2). Thus a single integer cap has at most floor(M/2)+1 distinct outcomes, strictly less than M. A cap together with its maximizing address is a different, richer probe.

## Transfer to other marked edges

The same argument applies to an edge consisting of a fixed prefix, x, a fixed ceiling M, and a tail, when the prefix admits two reset appends with entering carries 0 and 1 and prefix maxima ≤M/2, and all tail heights are also ≤M/2. The post-ceiling tail cannot raise a cap already at least M/2. The two-cap formula and the fixed-one-append counting obstruction hold without change provided all old heights are ≤M. The special edge above even permits tail height 14, by the separate short check. This is a two-anchor reconstruction principle on an exact fold, not a general autonomous Gilbreath receipt.
