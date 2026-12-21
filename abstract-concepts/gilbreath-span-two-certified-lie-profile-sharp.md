# Span-two Gilbreath apex: exact certified-lie profile in the local bank

Use the six unknown endpoint bits and fifteen legal reads of the [raw span-two strategy](https://github.com/eliottcassidy2000/math/blob/9ade404b41e9eeb837f8db0a06dc0f8b951eef91/research/erdos-gilbreath-raw-span-two-lies-tightened-bounds.md). The target is the difference bit at endpoints 2 and 3. The transaction cost depends on the **minimally certified** number d of lies, not on the hidden number actually issued. The preceding profile (5,8,10) for d=0,1,2 improves to (5,7,10). It is lexicographically optimal in exactly this bank with no rereads. The profile leaves the prior unrestricted worst-case bracket unchanged.

## Certificate and check

Keep masks A,B,C of assignments with exactly zero, one, two inconsistencies and an unread-query mask U. For an answer with compatible mask V and incompatible mask W exchange state by
```
(A & V, (B & V) | (A & W), (C & V) | (B & W)).
```
A nonempty state is a legal stop only when the union has constant target. Its minimum surviving index d determines which cap applies. You can prune a state over cap[d] even when d might rise later: a surviving assignment at that index can answer honestly from that point onward, making d remain fixed. A node with differing targets is winnable exactly when some unused query has both children winnable.

Reproduce with the linked `find` function, replacing its footer by:
```js
const low = find([5, 6, 15]);
const best = find([5, 7, 10]);
const short = find([9, 9, 9]);
if (low.ok || !best.ok || short.ok ||
    best.replay !== 3584 || best.by.join() !== "5,7,10")
  throw Error(JSON.stringify({low,best,short}));
```
The first vector fails in 16,616 nonterminal memo states, while the winning one uses 42,494 and replays all 3,584 local assignments/error masks. The former allows all fifteen reads on the two-certified-lie branches, so the one-lie lower does not depend on having already optimized those branches. An honest branch needs at least five reads: each endpoint must have at least three incident reads or a single-vertex flip fits two lies; the pair shares at most one read. The third test is the previously observed lower bound of ten guaranteed reads.

## Disjoint blocks read one at a time

For m isolated pairs in this strict local architecture, the attained profile is
```
5m   if d = 0
5m+2 if d = 1
5m+5 if d = 2.
```
Here total certified expenditure sums over the disjoint completed areas. With two lies available use the new tree. Once one has been certified, the usual direct edge and two length-two alternatives give local caps (3,5) for zero or one further certified lie: first use the edge and one path, and read the last path on disagreement. Two agreeing reports alone do not certify an inconsistency. With no lies use the direct edge. Summing, the honest maximum is 5m; a single certified lie is costliest if first certified in the last block; and two cost most if both are first certified in the last block. When certifying one in each of two blocks the total overhead is at most 2, because the one-lie block uses at most five reads and all later blocks cost one each. No strict sequential strategy in these local banks can improve lexicographically: previous honest blocks cost at least five while two lies remain possible. At the final block the local lower bounds then force the overheads +2 and +5 after optimizing the honest cap. Cross-block querying or wider neighborhoods are not excluded.

For two, four, eight, and sixteen pairs the one-certified-lie budgets are 12,22,42,82. These are upper bounds on that transcript stratum only, not a new worst-case upper bound and not an improvement in prime-2 wall or the infinite conjecture.

Historical comparisons: the [Farey violation ladder](https://github.com/eliottcassidy2000/math/blob/a3540cc1666092182e26ea3c68434fdcc7836332/01-canon/theorems/THM-841-violation-ladder-order-statistic-profiles.md) prices the number of nested violated conditions rather than a single yes/no flag, motivating the separate d strata. The [Fano obstacle/optimizer notebook](https://github.com/eliottcassidy2000/math/blob/43a4a6c876e0687d570125c7302d87beda08dcdb/agents/broadcast/MSG-231-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s100.md) suggests testing the same incidence system both as obstruction and as strategy; here endpoint degrees prove the honest lower while the exact same incidence map drives the decision tree. The [Petersen/frieze replay](https://github.com/eliottcassidy2000/math/blob/20ed23a0d7bb7ea6c1542d827168c5f0fe08d5c1/05-knowledge/results/petersen_frieze_345_20261206/replay.js) separates a spectral contrast from the named short path that certifies it, just as minimizing a certified expenditure is distinct from claiming the hidden error path is known.
