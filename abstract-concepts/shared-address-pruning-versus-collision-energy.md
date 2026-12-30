# One shared address, two different ways to combine paths

**Operation.** Suppose several rooted trees map to one nested family of residue partitions. The same path label can be read as a set, or as a complex amplitude. Which operation is allowed after matching addresses?

* **Union.** An already covered prefix pays for all of its descendants, even those on a different tree, provided their addresses refine that prefix in the same coordinate. If weight is conserved down each tree and majorizes cylinder volume at the stopping nodes, charge the covered union once and subtract the weight of the first prunable nodes of each tree from its remaining budget. Prefix-freeness is needed within a tree. Across trees one needs agreement of the physical label, not independence.
* **Square norm.** Under character summation on every lift, distinct addresses become orthogonal. Equal addresses must be added before squaring. For equal-norm transported inputs, the loss from replacing phases by their maximally aligned value is half the weighted sum of squared mutual distances within each address. No representative can be silently discarded.

## Tests and failure conditions

- [Shared Collatz starts](https://github.com/eliottcassidy2000/each-problem/commit/477beb81dd453839303fb67e7deed6061c0c10c7): translate the labels of the negative 1-, 2- and 7-cycle trees into X rather than the three starts X−1, X−5 and X−17. Pruning inside all three trees at the first covered X prefix makes the total upper bound less than 7/8. Summing the separate bounds is useless. This is a concrete application of [nested Kraft pricing](https://github.com/eliottcassidy2000/math/commit/3439be7e2d5347a04c76ef508ddca9e9e75d2917).
- [First exit](https://github.com/eliottcassidy2000/each-problem/commit/2dd1db32c7dc9be9e2480e3ff1f8897b4db36fc5): a dyadic progression preserves the previous simultaneous counting lower bound yet forces new smaller competitors on two exits. The horizon, not just the residue, is part of the assertion.
- [Syracuse block energy](https://github.com/eliottcassidy2000/each-problem/commit/26aa93b8ab99f660427006c9741bf5bb7ae6711b): in the Fourier version, [coset Parseval](https://github.com/eliottcassidy2000/math/commit/01b4b38c7c41a12e773142ab6874c870c47aaf96) keeps all lifts, grouping equal offsets into a collision probability. Conditioning on the same offset does not align phases for an arbitrary input, though a designed doubling progression approaches the upper bound for every common twist.
- [Four-grid anchors](https://github.com/eliottcassidy2000/math/commit/327a54277aead2e73d7e1ac4905e5a3ec20097da): the joint mask of one runner cannot be replaced by independently chosen masks at each resolution. This is the shared-label condition before either aggregation.

**Next discriminator.** After changing the chart at an exit, explicitly rederive the transported labels. A positive measure of surviving finite windows is not evidence of one infinite positive orbit.
