# From tiling fibers to a two-way extension ledger

**Start here:** the [terminal-mark card](terminal-mark-metagraph-growth-and-arithmetic-guards.md) and the [rolling-overlap card](tournament-rolling-overlaps-golden-memory-and-label-gauges.md) use different moves on the same carrier. The former appends without deleting, the latter shifts the window. The [cross-topic register](marked-register-cross-topic-index.md) supplies a third comparison: a quotient can preserve a statistic while losing the gluing witness. Here is the exact reverse ledger for append, followed by separating tests for its arithmetic variants.

## What the fiber counts

For a tournament T the fiber of fixed-spine tilings has size H(T)/|Aut(T)|: an ordered directed Hamilton path gives the spine, and the automorphism action is free on full ordered paths. At four vertices the pairs (H, |Aut|) are (1,1), (3,3), (3,3), (5,1), hence 1,1,1,5. With backward bits in chord order 13,14,24 (least significant first), complementation pairs m with 7−m, giving three singleton-to-strong edges and a strong loop (two incidences). These are not one-chord flips or path-edge exchanges.

On the board with only chord 14 backward, paths 1234, 2341, 2413, 3412, 4123 have terminal labels 4,1,3,2,3. Thus the five strong tilings give four terminal states of weights 1,1,2,1 in endpoint order. The sorted multisets of the eight possible children’s Hamilton counts, in the same order, are
```
5 9  9  9  9 11 13 15
5 9  9  9  9 11 11 13
5 9 11 11 13 13 15 15
5 9 11 11 11 13 13 15
```
Replay: for each x force x→5, enumerate the other three contacts, and count paths by the subset recurrence `D(S,v) = sum of D(S − {v},u) over u in S − {v} with u → v`, with singleton value 1. See the [independent replay](https://github.com/eliottcassidy2000/math/blob/e116f3764b5e7610518b57579f61f6a5df22e1ba/research/metagraph_four_fibers_endpoint_growth_square_graceful_20261213.md).

## Forward and reverse

With terminal x, append z by forcing x→z and choosing the other n−1 arcs freely. The class of (T,x) suffices for the full pointed child law and is minimal: exactly one contact choice makes z have indegree one, and that child recovers (T,x) by deleting z and marking its sole inneighbor.

Write E_W(x) for the number of Hamilton paths of W ending at x. For a fixed pointed child (V,z), the previous terminal under a uniform spine ending at z has the exact law
```
P(previous terminal = x | V, z) = E_(V-z)(x) / E_V(z),  x → z.
```
Here choose the named representative and then a uniform path; for isomorphism-invariant observations sum over each relevant orbit. This follows by deleting the final step; the pointed child need not determine which earlier terminal was used. Uniformity carries to pointed tiling frames because the rooted automorphism action on full paths is free.

For unrooted U,V of successive sizes the integer ledger is
```
M(U,V) = [sum over z with V-z ≅ U of sum over x→z of E_(V-z)(x)] / |Aut(V)|.
```
Its row sum is 2^(n−1) H(U)/|Aut(U)|, its column sum H(V)/|Aut(V)|. Counting from the child explains the column sum; counting all free contacts in every parent frame explains the row sum. This counts tiles and reconciles totals; it is **not** an unrooted transition law valid for arbitrary distributions on parent frames.

## Which marks do arithmetic guards force?

* **Square-sum append:** distinct numeric endpoint labels x,y can always be separated by a future label: choose large k and z=k²−x above every used label. Then x+z is square, while y+z differs from k² by the fixed nonzero number y−x, smaller in absolute value than either neighboring square gap. Thus every literal endpoint label matters to an observer allowed to test all future labels. A terminal orbit suffices for free orientation contacts, not for a literal square-sum query.
* **Distinct-difference tree append:** terminal x and occupied set S alone do not suffice. Keep the used color set D: a leaf label z is legal iff z is not in S and |z−x| is not in D. At the same root 2 with S={2,3,5}, the paths 2–3–5 and 2–5–3 have respective palettes {1,2} and {2,3}. Appending label 1 at the root is forbidden in the first and permitted in the second. This is the local rainbow guard, not a claim about extending either path to a graceful tree on a prescribed consecutive interval.
* **Existence versus actual costs:** the [forest selector construction](https://github.com/eliottcassidy2000/abstract-structures/commit/921dc966de759d03bc915ee34d94401b588f2715) can add an induced square-sum realization while preserving any prescribed rank order. The [sparse exact-length family](https://github.com/eliottcassidy2000/abstract-structures/commit/72f05822234dc14f763ae4c9d29fa4a5eefcfd9f) additionally keeps actual length colors at selected orders. These are different guarantees; neither implies both guards on the consecutive labels.

## Reuse the test

For a proposed quotient, ask which one-step completion uniquely exposes the discarded mark. If no such completion is available, find a pair with identical observed data and different legal continuations, or quantify the residual attachment instead of claiming the quotient is faithful. For an instance elsewhere in the atlas: [the fixed-sevenfold quotient cofiber](https://github.com/eliottcassidy2000/abstract-structures/commit/454b9b28bf315a65ff5a7fa18b22bfd11f18f897) keeps two separate degree-seven attaching maps despite the simpler source and target; the wedge splitting is proved, not inferred solely from homology. That comparison is methodological, not an equivalence between the two quotient operations.
