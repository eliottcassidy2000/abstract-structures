# Adaptive length, exact covering, and the entropy barrier

December 25, 2026. **Proved finite certificate and iteration**, not Collatz descent.

[Adaptive prefix-cover proof](https://github.com/eliottcassidy2000/math/commit/a2df37726f49f1be76ee1dfb7ebd2952307b7eb5): for the shadow inverse tokens I_t(u)=(2^tu−2^{e(t)})/3, every marked u≡1 mod3 has an exit-marked prefix of length k≤21 costing ≤13k/6. The finite ternary trie closes, then concatenation plus one free final pad yields a fixed duration and cost ceil(13(s−1)/6)+41. A successful prefix is stable under deeper cylinder refinement. This is a precise compactness/finite-cover mechanism, unlike a frequency estimate.

## Dictionary and reuse

* **Refinement / local section:** a cell may be discharged at its own depth, provided the discharge certificate lifts unchanged to every descendant. In the shadow trie, the exit mark is the interface reused by the next block. It is neither an orbit merger nor a common input witness for different physical diagrams.
* **Cost / average:** the minimax stopping rule supplies a global cap even on exceptional cylinders. Haar average Bellman costs cannot substitute for that cap. Conversely [finite-height ordinary inverse counting](https://github.com/eliottcassidy2000/each-problem/commit/e37485cc2f7c79b26e93a49f5d51062f731c8845) bounds the *fraction* of physical shrinking rivals rather than constructing them.
* **Phase lift:** [the affine-plane repair test](https://github.com/eliottcassidy2000/each-problem/commit/668c21c532f5dfd2a740bdc8f0d593061fd583d6) is another instance: all named bins must be covered, and a full average line count is not that certificate. In both models a partial cover leaves explicit finite residuals, but only the shadow prefix cover currently closes.
* **Torsion / reflections:** [the archived 343-site affine clock](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/05-knowledge/results/square15_endpoints_and_343_split_clock_20261209.md) has distinct orbit, incidence, and endpoint-closure partitions. Analogously distinguish shadows, marked legal words, and true Collatz paths. In the dial the exact cyclic phase has size 3^k (division by four on principal units); in the square-sum board the phase eight and tick seven are independent, not the same action.

Open: obtain a lower bound for uniform variable-length policy rate, find a sharper finite covering, and determine what additional information is needed to turn shadow legality into actual physical descent. A cost above log2(3) is not enough to contract the ordinary positive inverse orbit.


## Stronger finite cover and exact valuation sheet

[19/9 adaptive cover](https://github.com/eliottcassidy2000/math/commit/6b6ae108738086be8e4d43923a7a5728bc42585d) closes all residual cylinders at depth 26, improving 13/6 and the intervening 17/8 certificate. For standalone positive even u=2^e x, e=1 or 2, the shadow token is exactly I_t(u)=2^{e(t)}(2^{t+e−e(t)}x−1)/3, so the retained valuation sheet supplies a literal odd-to-odd inverse path. The telescoping physical halving sum is T+e_initial−e_final. Two reserve tokens calibrate total halving sum, but the multiplier remains expanding at this rate. This does not resolve the pair-difference/common-input or descending-rival issue.

A related context-safe composition occurs in [the sparse tournament transfer](https://github.com/eliottcassidy2000/math/commit/96fc38a02675d171f2f263bd3c79fd09e29e825c): each skipped interval pays at least (5/4)^q in *any* surrounding positive boundary transfer context, via a 3-state entrywise inequality. The precise common structure is a local, verified substitution rule that remains valid under arbitrary compatible composition. Its exact minimum and the inverse dial cost are distinct quantities.
