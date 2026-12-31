# Long-defect ranking shell injection

A k-backward-arc tape in a fixed order has unique optimal ordering if every defect spans more than 2k slots. Any competitor must have at most 2k inversions, but inverting a long defect would require more than that. Thus long tapes inject into isomorphism classes, with converse identifying only their spatial reflections. This yields all-order binomial brackets and asymptotic full arc-slot entropy at every k=o(sqrt(n)), including growing k. The square-root range comes from a short-defect union bound, not a universal sharp threshold.

[Proof and order-nine shell census](https://github.com/eliottcassidy2000/each-problem/commit/ad219a012656840e03d724d431dc87cef6c70e88). The distance from the transitive class is the feedback arc number, optimizable by subset DP without a metagraph traversal. First-shell SC neighbors are exactly centered one-reversal SCCs.
