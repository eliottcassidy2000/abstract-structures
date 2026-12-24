# Antipodal cycle-opening score collision

[Proof](https://github.com/eliottcassidy2000/each-problem/commit/a5a0a7070b989b7559b21fc378ca362bb8be7dc5), [S297 cyclic-frame source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session297_parity_cutoff_20261113/CYCLIC.md).

**Typed mechanism:** complement the non-cycle chords of a directed cycle once, then change one closing arc for each origin. Antipodal blue opening gives two arc flips at disjoint reflected pairs. Triangle-count difference becomes the two tail centered-score difference. Under the literal anti-reflection chord-mask distribution, one cross chord doubles, the other paired cross chords cancel, all remaining 2(n−5) signs are independent. Thus equal triangles and scores have exactly binomial central-neighbor probability, decaying as 1/sqrt(pi(n−5)).

**Quotient:** every marked reflection-self-converse cyclic class contributes exactly two blue rooted masks, so the probability is the exact secondary-edge frequency. Actual isomorphism loops are a subset (strict at n=6,8).

**Boundary:** the cycle-marked distribution is not uniform over unmarked tournaments. The result does not decide all loops, Hamilton extrema, or A000568.
