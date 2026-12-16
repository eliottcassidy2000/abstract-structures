# Quotient baseline versus strip flip

**Carrier.** A hidden table is selected from pairs of odd moduli (m,m+g). A query is a literal product P. Normalizing its residue parity by the known P parity gives the wrap quotient parity.

**Two different projections.** The change between the two entries of a pair records which strips are active. It forgets the common value in every pair that is inactive. If the target is a partition of the *pairs*, the common value can be exactly the answer. If the target is the *side* of the pair, it is useless. The two projections have different kernels.

**Composition and fault price.** For affine families of moduli, intersect the quotient intervals for both sides of each pair. An open interval in P divided by the root order supplies as many distinct diagonal square products as any fixed fault budget requires. This is stable majority, not a second reading of the same product. On two actual Collatz rails this technique reads two Petersen pentagon splits with 3 or 5 cells for 1 or 2 faults. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/e8ce32ff30a98503b8f7f4126fc4b664813eef6d/research/collatz-petersen-raw-parity-three-five-square-locators.md).

**Boundary.** This recovers neither the exact hidden scale nor the history within it. It is not the [cycle indicator model](odd-cycle-missing-color-triangle-petersen-fault-reads.md). Compare [exact versus noisy traces](../concepts/exact-vs-noisy-traces/README.md): the loss occurs in choosing the physical observable, before applying error correction.
