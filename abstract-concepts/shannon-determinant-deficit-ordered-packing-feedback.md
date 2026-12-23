# Ordered cycle packing determinant deficit

[Historical S137](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session137_overnight_proof_frontiers_20261102/discriminant/GLOBAL_PROOF.md) · [extension](https://github.com/eliottcassidy2000/each-problem/commit/3bc29a74a9edc6de01be8868ac1c17e3fbd9f0f2).

Delta=H-det(I+A)-|det A| prices all proper cycles plus each disjoint packing of r>=2 odd cycles by 2^(r-1), and a packing with one even cycle by that factor times the exact exponential-race probability that the even cycle's minimum label is last. Ordered vertex-cycle recursion proves it. Weighted independent rounding transports this bound and a final named star contributes max incident variance (peer Neményi S137). Ordinary n>=4 yields nu_triangle<=floor(log_3(2Delta+1)), with a feedback vertex set of size <=3nu, and weighted sampling gives E[3^nu]<=1+2(Delta-maxstar).

Typed joins: S134 positive deletion budget, S130 signed packing, S125 pair-arrival forest, peer #151 cone syndromes. No global Chan–Pak coverage, no arbitrary unweighted-to-weighted Jensen transfer.