# From unsigned cyclic triples to the anchored cut clock

**Read the October packet first.** [Klein's intransitivity atlas](https://github.com/eliottcassidy2000/math/blob/cfcc2cc550c421d6f594604a7038bac238ac4e8a/05-knowledge/results/a000568_intransitivity_families_20261026/INTRANSITIVITY.md) already gives the labeled unsigned C3 fiber size 2^p·∏k_v!, every induced ordered path-cover count, and the census 11,208,8563 at orders 4,5,6. It also documents the correction that ordinary automorphism order need not be preserved (the order-12 81/27 pair). The [December noisy orientation read](https://github.com/eliottcassidy2000/math/commit/2060cd031e6a5ac533675e645b8cce5d576e8130) gives a different contribution: the cost of unforgetting the orientation choices, including noisy reads.

**Exact map between the two reports.** The [anchored triangle read](https://github.com/eliottcassidy2000/abstract-structures/commit/c2e89f45539f65d0f39a75ce39c5a051ab83f909) has one fiber per circular ordering of the strong components with the internal labeled tournaments retained. In skew signs its anchor triangles recover every signed triangle sum by adding the three anchor-face sums with their induced orientations. Taking absolute value and asking for 3 gives the unsigned cyclic triple. Hence every anchored report maps to exactly one unsigned report.

For an unsigned report, let p count prime nodes; k_v be the arity at each transitive node; and let m be the number of strong components, read directly as the connected components of the cyclic-triple hypergraph (including isolates). Then the number of *anchored reports over that unsigned report* is precisely

    (2^p · ∏_v k_v!) / m.

The numerator counts boards from the October theorem. Inside each anchored report exactly m candidate boards remain: rotating the ordered top components freely. Those candidates necessarily belong to the same unsigned report. Thus when the root is transitive the local root factorial m! becomes (m−1)!, while every internal factorial and every prime flip bit stays visible in the refinement. When the board is strong, m=1 and the anchored read is already injective on boards.

**K₄ microcosm.** Of the 11 unsigned reports, four have two anchored reports above them, six have four, and one has six: 4·2+6·4+1·6=38. The empty report is the last case: its 24 orders reduce to six circular orders of four singleton components. With every labeled board enumerated, the histograms (anchored reports above a fixed unsigned report : number of unsigned reports) are:

    n=3: 2:2
    n=4: 2:4, 4:6, 6:1
    n=5: 2:132, 4:50, 8:15, 12:10, 24:1
    n=6: 2:5952, 4:2050, 8:390, 12:80, 16:15, 24:60, 48:15, 120:1

Replay: enumerate the 2^binom(n,2) orientation bit words; compute signed sums over oriented triples. Hash their absolute-value-3 indicators, and for each hash count distinct vectors of signed sums on triples containing vertex zero. This verifies the totals 4,38,728,26704 without changing the labels.

**Use in future sessions.** Keep three registers distinct: unsigned cyclic-deck orientation moves, anchored signed-trace circular order, and mod-2 face XOR. Their invariants and repair costs are not interchangeable. The move that is invisible here is a rotation at the transitive root, not arbitrary reordering at every transitive node.
