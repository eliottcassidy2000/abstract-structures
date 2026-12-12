# Large error budgets force a Sidon-type condition on fan fingerprints

In the [modular fan orientation decoder](modular-fan-arbitrary-error-depth.md), let r extra fans supply each of the n old reference ports a fingerprint f_i in F₂^r. Keep all old measurements and allow all extra-to-extra reads. For e errors, and every integer h≥1 with 4h²≤2e, one must have
```
2^r ≥ binom(n−2h,h).
```
In particular r≥⌊√(e/2)⌋ log₂ n−O_e(1) for each fixed e≥2. This improves the repeated-label lower coefficient as the error budget grows, but it does not claim a matching upper coefficient.

Call a nonempty even set U of at most 2h old labels dependent if its fingerprints sum to zero. Two disjoint dependent sets U,V give a measured old difference supported on the complete bipartite graph between them. Both sizes are even, so each vertex has even degree. It is a physical difference of regular tournaments by the [Eulerian realization lemma](https://github.com/eliottcassidy2000/math/commit/3266c0d75555dc3fca546198fe0ce37ecb1f521e) in the invertible binary frame. In coordinates its matrix is 1_U 1_Vᵀ+1_V 1_Uᵀ. It kills every extra fan vector, since both of their subset sums vanish, and then kills every extra-to-extra probe as well. Its old weight is at most 4h²≤2e, violating the distance required to correct e errors.

If there is one dependent set, remove its at most 2h vertices. The remaining labels contain no dependent sets of size at most 2h. If none exists initially, no removal is needed. Now take all h-subsets of the remaining labels. Their fingerprint sums must be distinct: equal sums from two distinct subsets would give a nonempty even symmetric difference of size at most 2h. There are at least binom(n−2h,h) such sums, giving the bound.

For e≥8, h=2 is allowed. Pair sums after deleting at most four vertices must be distinct, the binary Sidon condition. Thus the previous log₂ n lower bound jumps to at least 2log₂ n−O(1) at eight wrong bits. This obstruction uses the physical comparison pattern K_(|U|,|V|), not a generic information bound that forgets legal fan measurements. It is distinct from the constant-size exact-valued decoder.
