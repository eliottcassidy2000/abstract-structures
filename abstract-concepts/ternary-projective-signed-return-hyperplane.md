# Signed zero returns in the ternary projective seam

Companion to [the free-mask rank-three certificate](https://github.com/eliottcassidy2000/math/commit/c7c961263fa47f9fc165d3a8cb35d9cf3f4f586e). For k distinct projective directions S in F_3^s, choose a representative for each. The number of signings of these representatives summing to zero is

    3^(−s) [2^k + 2 Σ_H (−1)^(k−|S∩H|) 2^|S∩H|],

where H ranges over all projective hyperplanes. Orthogonality of additive characters proves this: each direction annihilated by the character contributes 2, and each remaining direction contributes ω+ω²=−1. Each hyperplane corresponds to two nontrivial characters. Signs of the representatives do not enter the formula. Thus the full relative phase is captured by the hyperplane intersection histogram for this particular return count.

In the ternary projective plane this gives a direct proof that every support of size at least 8 has a zero return, without searching its signings. For k>=9, each of the 13 lines meets S in at most four points, and the entire possible negative contribution has magnitude at most 2·13·16=416<2^k. For k=8, a negative term has line intersection h=1 or 3, so its contribution before the outer factor two is at most (8/3)h. Each selected point lies on four lines, so the sum of all line intersections is 32. The total negative contribution is therefore at most 512/3<256. This proves the upper support-size threshold independently of the finite subspace certificate. It does not prove the separate dimension-four bound for subspaces avoiding the supports.
