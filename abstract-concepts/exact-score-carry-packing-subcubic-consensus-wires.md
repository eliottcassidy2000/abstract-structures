# Exact score on subcubic caterpillar forests: replacing repeated leaves by consensus paths

The [one-register-per-color reduction](https://github.com/eliottcassidy2000/math/blob/c680a864f15a73c479705b9ddebb78a2d426115a/research/erdos600_exact_score_alphabet_one_register_per_color_20261214.md) and [isolated reservoir refinement](https://github.com/eliottcassidy2000/math/blob/94aa0b9291f0b477ffc3f0dea2913f5da723815a/research/ramanujan_erdos600_star_forest_exact_score_k_plus_two_alphabet_20261214.md) realize consistency registers by high-degree stars. Here the degrees of movable sites are at most three. More precisely, their induced forest consists of paths each bearing a three-edge pendant path at every site, and isolated vertices. This is a subdivided caterpillar forest. Exact balanced unit-resize score is still W[1]-hard in the number of original distinct fiber sizes, with a parsimonious reduction using at most k+4 sizes from multicolored k-Clique, or ceil(k/h)+4 for any fixed positive h.

## Logical registers

Take the linked endpoint-count/first-and-second-moment/pair-check system, including its fixed sum of the selected indicators. Write each indicator as (1−s_j)/2, with s_j in {−1,+1}, and pack per color (or h colors at a time), absorbing the global pair check into the first bundle. We obtain d nonnegative-coefficient equations sum_j a_ij s_j = T_i for i=1,…,d, and known sum_j s_j=Q, where Q=M−2(k+binom(k,2)) and M is the number of candidate variables. Restricting to binary rather than ternary choices does not lose any clique witness; the linked endpoint-variance argument already forces every selected deficit to be one. If Q<0 we can instead construct the same instance with enough unused dummy candidate variables forced +1 by one packed equation (or by including their sum in the first bundle), so that Q≥0. In detail for that padding: append one equation requiring the sum of the new signs to equal their count, pack it into an existing bundle with fresh radix chosen before physical realization, and adjust Q by that count. All coefficients and the total count of physical sites stay F_h(k)N^O(h) for fixed h.

## Physical score construction

For each of the M signed variables use a spine path of the same length L≥2 in vertices, with L at least max_j sum_i a_ij. Every spine vertex has size 3. Its attached movable path is x–y–z–w, where x is the spine site, y is a marker and both z and w have size K. The marker y has size Y=C−10+B^i at a slot allocated to register i and C−10 at a padding slot. On spine j label exactly a_ij slots by i. Set K=B^(d+1). Give every edge between movable vertices its own private size-one page vertex adjacent to both ends. Add two triangles of two fresh size-one vertices each at each spine endpoint. These bring its linear score up to that of an inner spine vertex, without introducing shared pages. The base has one page on every nonisolated edge, and every unit move keeps every fiber positive. Every edge of the base has only one possible third base vertex in a triangle, so each lifted edge's booksize is the current size of that one page fiber. Every unit move therefore respects the original expanded book cap plus one. Append R=3ML+LQ isolated movable sites of size 3.

Let E=M(L−1). Choose C>2E and C≥20. Choose B sufficiently large that every signed digit residual below has absolute value strictly below B for all assignments (a polynomial in the base vertex count, C and the sum of the absolute targets suffices). For a slot at x the exact score contribution, excluding spine-edge products, is:

    (Y+9)x + (K+5)y + (K+Y+2)z + (K+1)w + xy + yz + zw.

Here x,y,z,w now denote unit moves. The two endpoint light triangles add four to its weighted degree, which exactly offsets the missing spine neighbor of size three and its private page of size one. This is why the coefficient of x is Y+9 at both types of slot. The total score adds the product of the two signs on each spine edge.

Define D₀ as the value of all helper-only terms when every y=z=w=+1, including their K contributions. The target is

    D₀ + C·LQ + E + sum_i B^i T_i.

In the difference from this target the K digit is sum(y+z+w)−3ML. At each intermediate power of B it is a signed sum of markers/spine values minus its known target and the helper contribution paid by D₀. The constant digit includes C and all the remaining bounded terms. Divide successively by B after checking zero residue; the strict residual bounds prevent even signed carries. The K digit forces every helper to +1. The lower digits then become

    sum_(i-marked slots) x = T_i,
    C(sum_spine x−LQ) + sum_(spine edges) x_u x_v−E = 0.

The edge sum differs from E by at most 2E<C, so the last equation forces both differences to vanish. Every edge product is thus +1. Since each spine has at least one edge, all its sites carry a single common sign in {−1,+1}. Logical registers and their fixed sum are now exact, and balance forces each of the R zero-score isolated sites to −1. The reverse construction sets precisely these moves for any clique; hence the reduction is parsimonious. The only original sizes are 1, 3, K and at most d+1 marker sizes, giving at most d+4. All dimensions are polynomial in the original graph order with a fixed exponent for fixed h. A direct independent check of the score identity can sum the contribution (size(v)+1)x_u+(size(u)+1)x_v+x_u x_v for every spine/pendant edge and add the four endpoint terms.

## The structural transfer

Packing the target is not the same as transmitting a choice. High-degree stars distribute one choice to many marked leaves by incidence. A subcubic forest distributes it by a path with a nonnegative disagreement budget: E−sum_edges x_u x_v. Extracting its zero-deficit coefficient forces a common sign, not merely common parity or common endpoints. This names a useful analogue for the [Gilbreath cap-free wall recursion](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-cap-free-two-parity-run-inverse.md): a linear observer before the consensus test would erase the internal signs it is supposed to constrain. It does not supply a Gilbreath invariant, a bounded maximum degree theorem for the full expanded graph, or an Erdős #600 extremal separation.
