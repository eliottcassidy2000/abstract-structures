# Exact noisy read budget with one newcomer

The [noisy cell theorem](https://github.com/eliottcassidy2000/math/commit/ac07cad0b08561f2513aad2d78502f1e4d359fe0) gives a sharp one-batch cost for legal cells. The [newcomer read](https://github.com/eliottcassidy2000/abstract-structures/commit/52b5f991949e10d4273234acc8c20cf84cc3cc66) gives each cell as the Hamiltonian-path count (1 or 3) of a marked triple. Requiring a **single representative per old strong component** and a single fixed contact word changes the noisy answer on odd clocks.

Let m≥2, let each component have one fixed representative, and choose the newcomer's contact with each representative once. Read only the triples made of the newcomer and two distinct representatives. Under s wrong answers and e marked erasures, put D=2s+e+1. Repeated requests are allowed, each fault charged separately. The exact nonadaptive budget is
```
D · ceil(m/2).
```
For m=1 the budget is zero. In particular with five cuts and one incorrect answer, the unrestricted eight-cell budget becomes **nine** triples in this representative model.

If two representatives have agreeing contacts their triple is constant. Otherwise it is the corresponding single-cell probe, toggling on the two component boundaries. All informative probes form a bipartite chord multigraph using the two contact signs as colors. Adjacently placed cuts are distinguished only by reads incident to their shared boundary, so every boundary must have degree ≥D even with erasures. Since each chord contributes exactly one incidence to each side, the number of reads is at least D times the larger color class, hence at least D ceil(m/2).

For equality, start with the opposite-boundary half-turn matching for even m; for odd m use the merged matching (one two-edge path and the remaining disjoint edges). This graph is bipartite and its clean answer words distinguish every state. Choose the contact word to give that bipartition and repeat each read D times. Distinct answer words now have distance at least D, which corrects the stated errors and erasures. The construction does not ask an unrestricted subset of states or assume stochastic noise.

The representative condition is material: if both contact signs can be placed inside every component using different representatives, the logical chord graph can be nonbipartite and the unrestricted cell budget becomes achievable. The odd penalty is thus a cost of compressing a component to a single physical port before the noisy gluing.
