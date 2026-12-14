# Maximal fresh-lane repair has a star

**Carrier:** old parity buckets and r≥3 independent new raw read rows. Each output has an r-bit membership tag. Nonzero tag differences inside a bucket are the legal weight-two pair corrections. An odd bucket may already choose any one of its tags at no cost.

**Protected operation:** after erasing one fresh row, a gain of 2(r−1) is possible only when every retained odd bucket is unsplit, the distinct projected pair tags form a basis, and the requested correction is their sum. Requiring this simultaneously for all losses makes the full pair basis invert the individual erasure coordinates into edges of a tree on r+1 vertices. Compatibility of all required projected sums forces that tree to be a star.

**Exact physical forms:** the split supports are disjoint, with all requested bits 1, or there is one parent support containing all other supports as disjoint children, with a nonempty parent-only atom. Parent and child induce the same split in a shared bucket. The child requests are 1 and the parent request is r+1 mod2. Odd buckets may never split. No arbitrary three-coordinate constraints have been turned into a graph.

**Finite companion:** a 52-lane candidate with exactly three reads outside the 54-lane scaffold requires five scaffold omissions. In the tight old-loss shell where the old parity word has 29 or 30 payments but none has less, the *intact* three-row maximum requires a basis of pair tags. The exact gates reject all 9,339 survivors; 30 loose old deletion sets and larger redesigns remain. The published 51–53 fixed-extension bracket is unchanged, and this says nothing about the all-depth prime wall.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/ef598de38019bc91807f8ab3dcee3e0a2a1a9897/research/weil_gilbreath_pascal_maximal_repair_star_rigidity_and_52_tight_shell_20261214.md) · [old bucket shared pivots](pascal-shared-erasure-basis-repair.md) · [two-spare dimension bound](pascal-two-spare-erasure-defect-forest.md).
