# Euler-prefix construction gives the exact half-discount gap

The [eight-state example](https://github.com/eliottcassidy2000/math/blob/967199c9e054e86c49d7f34b8dd8bae024a2aabc/research/lagrange-gilbreath-oriented-discounted-overlap-potential.md) extends to every binary overlap graph and, more generally, any finite strongly connected Eulerian digraph with E=2^K distinguished edges and E−K≥V vertices. From every marked entrance, the exact minimum total variation from the uniform edge law, on one walk at geometric ratio q=1/2, is

    1 − (K+1)/E.

The first K edges of any walk can cover at most K uniform caps of mass 1/E each, and all later edges combined have mass 1/E. So overlap with uniform is at most (K+1)/E.

For attainment choose a directed Euler circuit from the entrance and follow its first K edges. Each is distinct and receives at least 1/E. The unused suffix contains E−K edges and at least V+1 vertex visits by hypothesis, hence a repeated vertex. Follow the suffix until that repetition, then continue forever on its intervening cycle. None of these edges were in the first K. Their entire combined discounted mass is 1/E, so no such edge exceeds its own uniform cap. The first K caps plus the entire tail attain the upper bound.

For the binary stride graph with shared-state width d and stride m, V=2^d and E=2^(d+m), and the hypothesis holds whenever d≥1 and m≥1, except the trivial d=0 case outside this chart. Thus the exact gap is 1−(d+m+1)/2^(d+m), independently of the entrance, giving 1/2 and 11/16 in the two small stride-one examples. Attainment is on arbitrary tapes, not on primes.

## An exact atom-excess branch with no loop hypothesis

For arbitrary E≥V+1 in the same Eulerian graph, the same argument gives, whenever q^(E−V)≤1/E,

    minimum TV = Σ_(j≥0) max{0,(1−q)q^j−1/E}.

In any walk, merging atoms on one edge cannot decrease the sum of excesses over its uniform cap, proving the lower bound. Follow the first T=E−V edges of an Euler circuit, all distinct. The remaining suffix has V edges, so there is an accessible unused cycle on which to continue. All tail mass q^T is at most 1/E, so its assignment produces no new excess and no individual tail atom exceeds a cap. The first T drops occupy separate edges, which gives equality. This drops the entrance-loop hypothesis from [the Euler atom regime](https://github.com/eliottcassidy2000/abstract-structures/blob/4834735ee9477895a98fe665adc7adb84309f3c4/abstract-concepts/shannon-gilbreath-deterministic-overlap-atom-regime.md), at the cost of the slightly smaller ratio threshold E^(-1/(E−V)).
