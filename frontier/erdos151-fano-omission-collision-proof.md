# The Fano omission obstruction without a census

Omit precisely the seven Fano lines from the triples of K7. No red/blue coloring can make all remaining triples mixed. More generally, this holds if the entire omitted family on seven labels is linear and intersecting: every two distinct omitted triples meet in exactly one vertex (hence there are at most seven omissions, by pair counting).

Let M be the number of monochromatic triples in a hypothetical coloring, with R red and B blue. They are all omissions. If d_v is the red degree, mixed corners give
```
2M = 7 + sum_v (d_v−3)^2.
```
Thus 4≤M≤7. At v let r_v,b_v count incident red and blue monochromatic triples. Linearity implies d_v≥2r_v and 6−d_v≥2b_v, with r_v+b_v≤3. Therefore
```
(d_v−3)^2 ≥ choose(r_v,2)+choose(b_v,2).
```
For two same-color triples the left side is at least one; for three it is nine. Every two same-colored monochromatic triples meet at exactly one vertex, so summing gives
```
2M−7 ≥ choose(R,2)+choose(B,2).
```
For M=4,5,6,7 the minimum right sides are respectively 2,4,6,9, strictly greater than 1,3,5,7 on the left. This is the contradiction.

For the literal Fano omissions 012,034,056,135,146,236,245, deleting ANY additional allowed triple restores a selector. Nonline triples are all equivalent: label 0,…,6 by a,b,a+b,c,a+c,b+c,a+b+c in F2^3; each nonline triple is a basis, and invertible linear maps act transitively on bases. For 013 as the one new omission, use red pairs 05,06,14,16,23,24,25,36,45. The mono triples are exactly 012,013,034,135,245, all now omitted. So this is an inclusion-minimal obstruction of maximum triangle incidence twelve, and every six-site subset still has at least two omissions (in fact four).

This uses the mixed-corner scalar bound, but the essential new charge is the named collision of same-color Fano lines. It gives a hand proof of one example in the larger seven-vertex obstruction census, and does not disprove the unrestricted graph clique-transversal conjecture.
