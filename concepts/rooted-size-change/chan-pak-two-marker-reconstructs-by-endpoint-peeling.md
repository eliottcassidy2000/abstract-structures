# Two-marker reconstruction by endpoint peeling

The [two-marker seam proof](https://github.com/eliottcassidy2000/abstract-structures/blob/8cce1068f191bc135682239e0536082493b22986/concepts/rooted-size-change/chan-pak-two-marker-seam-recovers-oriented-cut-register.md) recovers H, the start and end vectors s,e, and the oriented two-path cut counts P. Here is a local reconstruction criterion for old arcs, a finite census, and an exact obstruction to a different proposed criterion. The [long-chain reconstruction](https://github.com/eliottcassidy2000/math/blob/2cc87a14b0da98ad8651dc6fce70f5249481994b/research/hardy-chanpak-two-chain-mixed-response-recovers-marked-tournament.md) applies without conditions but uses n−1 new vertices per reading.

## Two sums at each named vertex

A path with an outgoing edge at i factors uniquely into the two paths counted by Pᵢⱼ for its next vertex j. The reversed endpoint statement holds for incoming edges, giving
```
Σ_(i→j) P_ij = H−e_i
Σ_(i→j) P_ji = col_i(P)−H+s_i.
```
Thus the unknown out-neighbor set is a subset solution to *two* exact additive equations with item weights (Pᵢⱼ,Pⱼᵢ). Enumerate the allowable sets at each vertex. When one set is unique, fix all its incident arcs and remove incompatible subsets at other vertices. Iterate. Whenever all sets are determined, the recovered tournament is certified unique from the two-marker reads: no inverse nonlinear path count is needed. More generally any two genuinely indistinguishable tournaments must differ by a vector-balanced reversal, not just the [scalar-balanced cut reversal](https://github.com/eliottcassidy2000/math/blob/e6e8e5001a62e399c9ce87b3ece95977e177c3ed/research/euclid-chan-pak-observation-tower-false-symmetry-and-cycle-cover-cuts.md).

For instance, if the flipped arcs consist of one directed cycle, consecutive ordered weights (Pᵢⱼ,Pⱼᵢ) must be swaps of one another. On an odd cycle every one must be the exact same symmetric pair. On an even cycle they can alternate between a pair and its transpose. This is a necessary condition, not an assertion that reversing such a cycle preserves P.

Exhaustive census by labeled masks through n=6:
```
n    tournaments with at least one ambiguous local list    still ambiguous after peeling
3                              6                                      0
4                             24                                      0
5                            400                                      0
6                         15,360                                      0
```
For replay, compute P by the subset convolution from the parent note; enumerate subsets of V∖{i} and retain those matching the two displayed sums. On each pass take each current singleton mask and filter all other lists at the corresponding bit, using the opposite orientation. Stop when no list shrinks. Thus the two-marker labeled separation at these orders follows even without pairwise testing all candidate completions.

## A falsified shortcut on nine vertices

An alternative sufficient test would require *every* directed cycle to have positive sum of the edge scores (Pᵢⱼ−Pⱼᵢ)/(Pᵢⱼ+Pⱼᵢ). Indeed, any scalar-balanced reversal decomposes into positive weighted directed cycles with weights Pᵢⱼ+Pⱼᵢ, and the global sum of P over actual arcs is (n−1)H, so the total score of the reversed weighted circulation would have to be zero.

But this positivity does not hold. On vertices 0,…,8, take outgoing bit masks
```
[416,253,65,325,237,76,1,108,246].
```
The directed cycle 0→8→7→3→0 has oriented cut pairs (113,3), (24,88), (82,82), (19,55), giving score −1647/15022. All nine vertex subset lists for this example are nevertheless already singletons *before* peeling. The failure is therefore in the scalar cycle certificate, not evidence of a collision in two-marker data.

## Archive connections and remaining step

- [Marked automorphism/rung tests via rooted observations](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/rooted-cycle-observations): preserving a projected scalar flow does not preserve each coordinate of a named object.
- [Matched local choices and global legality](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/joint-switch-legality): an allowable local subset is not a global orientation; the two endpoints must pick opposite incidences.
- [Carry and sparse exceptions](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/sparse-exception-charging): a failed numerical sufficient condition need not be an actual survivor, as the nine-vertex example shows.

We have no proof that peeling always finishes or that two added vertices universally reconstruct all tournaments. Neither reconstruction theorem supplies a positive growth operation realizing a prescribed Chan–Pak count.
