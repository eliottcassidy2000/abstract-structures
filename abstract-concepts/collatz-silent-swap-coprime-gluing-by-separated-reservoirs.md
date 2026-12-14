# Coprime Collatz readouts glue when legal swaps separate in position

A local prime-wise optimum need not glue to a single Boolean assignment. For disjoint adjacent swaps of unlike Collatz branches, there is an exact sufficient mechanism: late edges produce the mod-27 choices; a vertex-disjoint early reservoir vanishes mod 27 but covers the other modulus. The resulting endpoint fibers are products without treating the switch values as arbitrary integers.

On the first 128 shortcut parity bits of seeds 27 and 127, the late reservoir admits respectively 12 and 9 endpoint classes mod 27. Each class pairs with all 127 residues of the other clock. At most two early swaps cover mod 127, while at most three late swaps choose the mod-27 residue. Exact minimum-cost DP shows five switches are sometimes needed on either full tape. Every pair has a positive seed realizing the edited tape in the corresponding original seed class modulo 27·127. This endpoint congruence is not common integer endpoint equality. The depth-127 Rule 90 bit is fixed throughout.

[Proof, classes, and exact replay](https://github.com/eliottcassidy2000/math/blob/32f17d237b5f7e13faa29bdcde31e36d0e583769/research/collatz_27_127_joint_boolean_swap_fibers_exact_cost_20261214.md).
