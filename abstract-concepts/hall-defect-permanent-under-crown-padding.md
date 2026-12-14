# A Hall defect that survives adding arbitrarily many labels

A near-optimal mask for a capped triangle lift is a cover of three pair blocks by retained rectangles. A *completion* asks for synchronized omitted perfect matchings. Pin one matching and the two other interfaces reduce to one bipartite matching of row names to available labels.

The first defect is not a loss of capacity. Two rows have the same sole allowed label. Padding all three blocks with new crown labels raises the page cap by the number of added labels, but each added label is joined to both rows and is therefore unavailable to both. The original defect and its two-edge price stay fixed.

[All-cap proof](https://github.com/eliottcassidy2000/math/blob/75e0036ef1e8585593b146a45a2dffc820a3ae14/research/erdos600_crown_sharp_completion_threshold_all_caps_20261214.md). The dual comparison is [Frobenius residue-interval gluing](https://github.com/eliottcassidy2000/abstract-structures/blob/b1776aa61426b9ad5782287ebd1d9349280bd395/cards/marked-ray-escape/frobenius-all-prime-residue-intervals.md): extra stock fills the available interval but not the residues with no address.

Local and global alignment are separate. After local completion, the omitted bijection on each old edge is a permutation-valued transport. The product is the identity on each old triangle; a common global labeling exists if and only if the product is identity along every old cycle (choose labels at a root and transport along a spanning tree). Since a cap-one host's triangle edges are disjoint, the old cycle space generally has other directions. In particular two pagewise crowns need not glue to a single categorical product even with zero local deficit.
