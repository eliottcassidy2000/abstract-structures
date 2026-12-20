# The last two nontrivial proper-bank switches at every dyadic size

The eight-slot [trace and refresh proof](https://github.com/eliottcassidy2000/abstract-structures/blob/ba2df97ffad65b78b611cd67be93c43c60960c91/concepts/exact-vs-noisy-traces/markov-pascal-eight-slot-five-six-read-mask-switch.md) extends verbatim to any dyadic period B≥8 with k=B−3 or B−2 reads. Its polynomial space requires multiplicity B−k at X=1, excluding odd weights; the same argument as in the eight-slot case gives the two extremal candidates.

1. Among words of weight two (or their complements), choose the smallest cyclic separation d, where d=4 for k=B−3 and d=2 for k=B−2. The exact trace is T(2) minus b²(1−b²)(1−r)²(1−r^(d−1))(1−r^(B−d−1)).
2. Every remaining nonconstant word has smaller weight at least four after complementation. Its trace is at most T(4), attained by four contiguous ones because their polynomial is (1+X)^3.

Here T(h)=1+r^B−(1−b²)(1−r^h)(1−r^(B−h)). The two-slot candidate wins exactly when

    b²(1−r)²(1−r^(d−1))(1−r^(B−d−1))
       ≤ (1−r²)(r²−r^(B−4)).

Proof of the exact correction: for two marked word slots, the cyclic list of refreshed slots has four sign changes exactly when both word-one slots refresh and each intervening run of zeros contains at least one refresh. Their four independent probabilities give the correction from b² to b⁴ in the trace. The two zero-run lengths add to B−2; for r in (0,1) the product of their refresh probabilities is minimized at the shortest permissible separation. For other weights, the two-symbol trace bound holds with equality for contiguous ones and convexity gives the bound T(4). The stationary model interpretation and determinant comparison are the same as in the linked proof. This does not estimate prime correlations.
