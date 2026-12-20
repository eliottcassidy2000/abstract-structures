# Unit axes and signed imbalance

**Carrier.** An integer positive-semidefinite Gram matrix with zero row sums; it has off-diagonal ones inside each named nontrivial block. In the [swap application](https://github.com/eliottcassidy2000/math/blob/a28b2ccc67c0621cc0335c5ad8293f088d8472bb/research/heraclitus-gilbreath-integer-multipartite-swap-signed-imbalance.md) it is the defect L−kI+J.

**Operation.** The norm-one Gram vectors lie on pairwise orthogonal axes (up to sign), because their mutual dot products are integers. Pick a sign for each axis and project. In a block containing a unit vector, every slot shares its signed unit contribution; other coordinates are bounded by excess squared norm. In a block without unit vectors, every slot already spends at least one unit of excess, which pays for rounding that block to either sign. The total trace excess therefore bounds the minimum signed block imbalance.

**Preserves and forgets.** The bound survives general noncollinear integer optimizers. It forgets geometry after fixing the signed imbalance; if there are too few singleton slots it does not guarantee an attaining schedule. Over real coefficients the unit vectors can close a noncollinear polygon at lower cost. In the 2+2+2 example, the real budget is 18, while the integer budget is 19.

**Neighbor.** [Marked probes and edit budgets](./marked-probe-and-edit-budgets.md) uses other rigidity certificates; the common move is to retain the named constraint when compressing. No transfer to prime adjacency is claimed.