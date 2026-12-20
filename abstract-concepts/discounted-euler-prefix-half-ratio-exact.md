# Euler-prefix construction gives the exact half-discount gap

The [eight-state example](https://github.com/eliottcassidy2000/math/blob/967199c9e054e86c49d7f34b8dd8bae024a2aabc/research/lagrange-gilbreath-oriented-discounted-overlap-potential.md) extends to every binary overlap graph and, more generally, any finite strongly connected Eulerian digraph with E=2^K distinguished edges and E−K≥V vertices. From every marked entrance, the exact minimum total variation from the uniform edge law, on one walk at geometric ratio q=1/2, is

    1 − (K+1)/E.

The first K edges of any walk can cover at most K uniform caps of mass 1/E each, and all later edges combined have mass 1/E. So overlap with uniform is at most (K+1)/E.

For attainment choose a directed Euler circuit from the entrance and follow its first K edges. Each is distinct and receives at least 1/E. The unused suffix contains E−K edges and at least V+1 vertex visits by hypothesis, hence a repeated vertex. Follow the suffix until that repetition, then continue forever on its intervening cycle. None of these edges were in the first K. Their entire combined discounted mass is 1/E, so no such edge exceeds its own uniform cap. The first K caps plus the entire tail attain the upper bound.

For the binary stride graph with shared-state width d and stride m, V=2^d and E=2^(d+m), and the hypothesis holds whenever d≥1 and m≥1, except the trivial d=0 case outside this chart. Thus the exact gap is 1−(d+m+1)/2^(d+m), independently of the entrance, giving 1/2 and 11/16 in the two small stride-one examples. Attainment is on arbitrary tapes, not on primes.
