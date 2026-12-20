# Shared loss tape separates the two staircase flanks

**Carrier:** a reverse absolute-difference triangle, rooted at its apex.

**Mark:** the larger-parent turn word and the actual sibling-loss tape, including the unused deficit at the base. An unmarked staircase address is insufficient.

**Move:** fixing both marks determines every marked pair. Outward reconstruction on each side reads only that side's old entries and the appropriate central seed. Any independently legal left and right histories glue.

**Read:** for a balanced endpoint objective, maximize on the two conditional flanks separately, then take the smaller maximum. Optimize over the shared tape only after this step. This is conditional factorization, not independence after marginalizing the tape. Compare [staircase address versus survival](gilbreath-staircase-address-survival.md) and [joint switch legality](../concepts/joint-switch-legality/README.md).

**Defect:** replacing the shared tape by its simplex vertices loses exact optima: depth 15 allows normalized score 35 on two equal losses, versus at most 20 at any vertex under the stable-cap hypothesis. Nor does the cap permit an automatic extension in depth: the exact unit score drops from 46 to 40 between depths 17 and 18.

**Scope:** [proof, witnesses and exact replay](https://github.com/eliottcassidy2000/math/blob/fe389df29ef3612a87b9ab1fbc8404c7fe98b5d5/research/nemenyi-gilbreath-marked-loss-independent-flank-exact-replay.md). Positive-base tests do not yet impose prime adjacency or the prime-2 wall.
