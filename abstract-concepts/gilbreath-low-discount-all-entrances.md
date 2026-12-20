# Exact single-tape low-discount balance at every block width and entrance

For an aligned overlap, write the observed word as ℓ symbols over an alphabet of size A≥2. The graph has all words of length ℓ−1 as vertices and A^ℓ words as edges, with the usual shift. Fix **any** marked entrance, including one without a loop. For every 0<q≤1/A, the exact minimum distance of one discounted walk to the uniform edge law is
```
TV_min = sum_{j≥0} ((1−q)q^j − A^(−ℓ))_+
       = 1−q^t−t/A^ℓ,
t = number of j≥0 with (1−q)q^j>A^(−ℓ).
```
In particular at q=1/A the minimum is **1−(ℓ+1)/A^ℓ**, independently of entrance. This extends [Lagrange's eight-state single-tape example](https://github.com/eliottcassidy2000/math/blob/967199c9e054e86c49d7f34b8dd8bae024a2aabc/research/lagrange-gilbreath-oriented-discounted-overlap-potential.md) to every aligned width and entrance. [Shannon's last-loop construction](https://github.com/eliottcassidy2000/abstract-structures/blob/4834735ee9477895a98fe665adc7adb84309f3c4/abstract-concepts/shannon-gilbreath-deterministic-overlap-atom-regime.md) covers larger ratios when the marked entrance itself has a loop; no such hypothesis is needed here.

## Proof

Put u=A^(−ℓ). Assigning several time weights to one edge cannot reduce the excess guaranteed by each weight individually: (a+b−u)_+≥(a−u)_++(b−u)_+. Summing over edge bins gives the lower bound.

Take an Euler circuit from the marked entrance. Use any two different constant vertices; changing from one to the other needs at least ℓ−1 shifts. For a nonconstant entrance the first of these two vertices is reached after at least one step, so the second is first reached only after at least ℓ distinct edges. If the entrance is constant, choose it as the first constant vertex and start the circuit with its loop; the second vertex is again reached after at least ℓ distinct edges. Follow the circuit until that first visit to the second vertex, then stay on its loop. The final loop was not used earlier. The ℓ=1 case is the one-vertex graph and simply uses different loop labels for the first and final edge.

Thus the first ℓ time weights can land on distinct edges, with the whole remaining tail avoiding those edges and with no repeats before the final loop. For q≤1/A, the mass of that tail is q^ℓ≤u. Consequently every later edge stays within cap, and the exact individual excess is the total distance. At q=1/A the first ℓ weights are each at least u and the tail has mass u, giving the stated formula, including the tied last heavy weight when A=2.

This is for arbitrary symbol tapes under the overlap model. In particular it gives a lower bound for filtered prime residues but does not assert that those residues can follow the attaining Euler itinerary.

## A wider exact range, with no alignment or loop hypothesis

The unused-Euler-suffix argument from [Riemann's half-ratio result](https://github.com/eliottcassidy2000/abstract-structures/blob/03201a3637c77a99f4bd0aeaa6f9c94b1ad2def3/abstract-concepts/discounted-euler-prefix-half-ratio-exact.md) gives a stronger threshold. In any finite strongly connected Eulerian graph with M>V edges versus vertices, from any marked entrance the exact uniform-target gap is
```
sum_{j≥0} ((1−q)q^j − 1/M)_+
```
at least throughout **q≤M^(−1/(M−V))**.

Use the first M−V edges of an Euler circuit, keeping them distinct. The unused suffix has V edges, hence repeats a vertex. Follow the suffix up to the first repeated vertex and then repeat the intervening closed walk forever, without using any initial edge. The entire tail after the first M−V edges weighs at most 1/M by the stated threshold. Thus the early individual excesses are precisely the excesses of the final histogram. In a nonaligned binary word graph with word length d and stride m<d, one can take M=2^d and V=2^(d−m); the threshold approaches one with d. This is not a matching claim up to the eventual near-flat deterministic-attainment range, and a loop at the entrance can improve the threshold further.
