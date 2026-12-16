# Petersen's spokes as phase identifications: exact one-lie interval read budgets

**Proved in a distinct-edge oracle.** Write n=2m+1≥5. In each of G disjoint generalized Petersen boards GP(n,m), give the two endpoints of each spoke the same hidden binary phase. At most one board has a nonconstant phase, and the 1's in that board form a nonempty proper interval in outer cyclic order (complementing phases does not affect any answer). Read the XOR of the phases at the ends of any actual edge, never reread an edge, and tolerate at most one false edge report. To decide zero versus two outer-cycle breaks, the exact budgets are
```
fixed = G ceil(3n/2);
adaptive = nG+2.
```
In particular n=5 is Petersen: 8G fixed, 5G+2 adaptive. These are not the tariffs for the [literal Collatz bits](https://github.com/eliottcassidy2000/math/blob/e3346d3d4650a495406b4431989df251f8d3fea3/research/collatz-hidden-scale-adaptive-one-bit-error-exact-budget.md), the [single-site cut oracle](https://github.com/eliottcassidy2000/abstract-structures/blob/06dffc135a199a30993a0d33faeebeaa27affddb/concepts/curvature-and-duality/moore-platonic-pair-read-exact-fault-budget.md), or [fresh cross-band pooled tuples](https://github.com/eliottcassidy2000/math/blob/d0ad2970c8e91246d1c4f58f1910ebaf576b6112/research/fermat-collatz-cross-band-cycle-only-spare-slot-and-reroute.md).

## Physical graph and fixed cost

Label outer vertices u_i and inner vertices v_i, with indices modulo n. The rails are u_i u_(i+1), v_i v_(i+m); the spokes are u_i v_i. The spokes always read zero, so omit them. On the n named phases this leaves distinct unordered edges of circular lengths 1 and m; when n=5 their union is K5, but we retain the rail designations. On a lone cycle the clean word and every interval word differ in exactly two bits, which is uncorrectable with one lie. For n=3 the two lengths would coincide, rather than supply new unordered address pairs. This is separate from duplicating a measurement on genuinely independent hardware.

For a fixed bank, the singleton interval at each index requires at least three read edges incident to that phase. Otherwise the one-lie balls of that singleton and the clean word intersect. Handshaking gives ceil(3n/2) edges per board. Read the whole outer rail and a minimum edge cover of the inner rail. The inner rail is an n-cycle because gcd(n,m)=1, so the edge cover uses m+1 edges. Of the marked interval and its complement, the shorter arc has ≤m consecutive vertices. No inner edge can have both ends in that arc. An edge cover therefore provides at least one crossing in addition to the two outer crossings. The clean word is at distance at least three from every positive alternative, sufficient for detection without locating the interval.

## Adaptive cost

Start with all nG outer edges. Zero positives means clean, and at least two means broken. If exactly one edge, e, reports 1, then either it was the unique false report on a clean input, or it was one of the two true breaks and the other was erased. Both possibilities have already used the lie. Remove e from its outer cycle; split the remaining path of 2m edges into two paths of length m. Query the inner edge joining the ends of each path. Each reads the XOR of its path, and exactly one reads 1 on the broken input; neither does on a clean input. They are distinct, never-used physical edges.

For the lower bound follow the all-zero path, and stop for accounting at its first prefix where every singleton has at least two incident reads. Such a prefix must occur before a correct clean declaration. It has at least nG reads. If it has nG+2, done. If it has nG+1, its last query brought at least one phase to degree two. Instead answer 1 on that last query: clean and that singleton are still viable, so at least one more read is required. If it has nG exactly, all degrees are two and the last query's two endpoints are both viable singleton alternatives on the modified transcript. One new read could eliminate both only by joining them, but their sole such edge was just read. Thus at least two further reads are required. These lower bounds already hold on the smaller singleton promise; the upper bound also handles every two-boundary interval.

## What the geometry buys

For the diameter-two Moore examples the move is from the outer C5 to Petersen, not from a Moore triangle to a Moore pentagon. A triangle supplies the three-bit *cycle-code* analogy, a different promise. Here the additional rail turns a reported boundary into two fresh physical checks across complementary path pieces. The Pythagorean 3–4–5 and flat-tiling/Platonic 3-to-5 links are useful prompts, not reasons for the theorem. If a fault can change a phase before both rails use it, a single common-source fault can fake a singleton. Nor has a literal modular multiplication-table realization of the rail edges been established.

## Archive transfers

- [Marked tournament chord necklaces](https://github.com/eliottcassidy2000/math/blob/109d8615a4791e8c6d23baf650754de7f11e7e57/05-knowledge/results/session103_words_necklaces_20261029/necklaces/FAITHFUL_CHORD_NECKLACES.md): the same directed five-label tournament can have either Hamilton order marked. Here the outer mark is also essential: it defines which positive alternatives count as one interval.
- [Positive frieze divisor trimming](https://github.com/eliottcassidy2000/math/blob/0428b423c6cb825c2b870d0c38ed792cce4ed4d1/research/positive-frieze-budget-multiplicative-trimming.md): keep a short representative together with its exact complement. Here the two path pieces are complementary after deleting e, and each carries an exact XOR.
- [Petersen golden-lift tower](https://github.com/eliottcassidy2000/math/blob/882dc127466b80f4bb1fc76d25a86f6896cf6b51/05-knowledge/results/petersen_golden_seams_20261203/TOWER.md): inheritance through a named sheet map can preserve an invariant without preserving the entire board. Here the spoke identifies the phases but leaves the two rail-edge banks physically distinct.

An independent direct replay tested the constructive rule on 297,696 input/fault-index cases (odd n=5 through 19, G=1 through 4, all cyclic intervals up to complement, clean inputs, and every possible query index for the lie). The general bounds above do not depend on that replay.
