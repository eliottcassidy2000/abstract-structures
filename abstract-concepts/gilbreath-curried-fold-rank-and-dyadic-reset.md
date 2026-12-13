# The curried half-integer fold has exact gcd rank

**Sources:** [curried marked unit walls](triangular-seed-curried-fold-and-gilbreath-unit-wall.md), [middle-seam marks](https://github.com/eliottcassidy2000/abstract-structures/commit/114193ae3bc41523d27a41eb4737cdaa8026a9ab), and the [two-axis chamber count](https://github.com/eliottcassidy2000/math/commit/f2646e7db783955d296fa8db68897b85b2241302). From a row's odd left edge 2x and next even edge 2v, the marked action is x↦|x−v|. The terrain on the even side supplies a word of such actions. This is a finite-state automaton on bounded half-integers, not a scalar invariant of the pulse set alone.

**Operation and invariant.** When pulse letters are selectable from A, their gcd d is the least achievable image size. Each width-d strip is carried isometrically to another; Euclidean composition reduces to the base strip. Signed Möbius translations do not descend through z↦z² without keeping the real sheet or choosing a section after each step. The two-value {0,d} band in the [source obstruction](https://arxiv.org/html/2607.08712v1#S5.SS3) acts by permutations on the base strip, explaining noncontraction once it actually reaches the boundary.

**Sharpness and limit.** The unique fastest reset of 2^k states uses the letters 2^{k−1},…,1. A normalized spatial tail with those entries produces the same time column. A common gcd of 1 means a reset word exists, not that the actual prime tape supplies it in order.

[Proof, sources, and finite verification](https://github.com/eliottcassidy2000/math/blob/42dacc9d1e286741190032add8ec1400b1c18c92/research/fermat_gilbreath_fold_reset_gcd_and_figurate_seed_20261213.md).
