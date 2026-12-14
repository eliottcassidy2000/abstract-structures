# Parity surcharge on named binary cuts

Start with a weighted graph of pairs that must be distinguished: no edges within a decoding class, and a positive weight on every pair whose required separation is at least 2s+1. Every physical query cuts a set of these edges. The final reply words also have well-defined parity even if this parity is not a physical query.

If a pair has the same parity, its distance is even, so it needs **one more** separation than the odd target. Hence the weighted separation demand is at least `(2s+1)W + W−MaxCut(G)`. Equivalently, append an analytic parity coordinate and charge its cut back out. Do not append it to a physical bank: it is just a certificate.

For the complete multipartite quotient graph with sixteen groups of four, there are 1,920 edges and arbitrary cuts pay at most 1,024. Thus at least 896 pairs pay the extra separation. With Littlewood's [nonnegative circular-lag weights](https://github.com/eliottcassidy2000/math/blob/ebf7dbdaa27a1f9e940650e2960170814560c986/research/fermat_phase_weighted_physical_gap_cut_lower_bounds_20261214.md) use `896·min(weight)` as a guaranteed surcharge; this works even when the parity depends on both CRT rails. For arbitrary quotient labels or a tournament endpoint-fault model the penalty must be recomputed on the actual named pairs and is not the count of erased coordinates.

The transfer is the binary parity-extension step behind a Plotkin bound, sharpened for a retained bank and for **distinct** physical slots: after counting the surcharge, sum the largest available cut scores without replacement. [Exact finite replay](https://github.com/eliottcassidy2000/math/blob/31e6771752f5091b2a5df8e6a6c90cbf8823a6c8/research/fermat_phase_parity_cut_finite_brackets_replay_20261214.cjs).
