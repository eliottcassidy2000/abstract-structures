# Odd lane quotas and the exact cyclic-window radius

**Carrier:** binary Newton words with order Q(B−1), Q and B powers of two, B≥2. Each lane modulo Q has odd cardinality in a period QB. The joint weight-and-switch extremizers are single cyclic Q-runs.

**Operation:** nearest joint extremizer is the rolling Q-window with most retained labels. At any allowed total weight W, even with individual odd lane quotas prescribed, the worst nearest distance is W+Q−2(floor(W/B)+1). To attain it, allot each lane the next consecutive block indices in a common round-robin. Away from the wrap, every adjacent difference of prefix counts is nonpositive; at the wrap it is at most one. If every window had its integer average, the word would have period Q and every lane count would be even.

At minimum weight Q there are extra sharp run-conditioned formulas: 2(Q−ceil(Q/R)) when B≥4 and R<B, and Q−2ceil(Q/(2R)) when B=2,Q≥2, where R counts cyclic minority runs. The latter uses a reflected walking balance rather than a lane realignment. [Proof and 70,502 enumeration checks](https://github.com/eliottcassidy2000/math/blob/52aa62d94f2b49dfbadd790f263d66c2aa289dc4/research/fermat_gilbreath_singleton_lane_exact_joint_extremizer_cover_20261214.md).

**Lost information:** this does not bound actual prime residue patterns or show that a given word can persist. For general orders the lane has more than one independent Newton constraint, not merely an odd quota; the round-robin transport then needs a new legality test.
