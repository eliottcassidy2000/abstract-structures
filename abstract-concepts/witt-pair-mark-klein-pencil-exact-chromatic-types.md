# The Klein quadric classifies fixed Witt pair-mark banks

The [universal chromatic budget](https://github.com/eliottcassidy2000/abstract-structures/blob/9832b9f23d612be7895b86a2b20b08e1dfae6e89/abstract-concepts/witt-pair-mark-budget-chromatic-thresholds-even-fields.md) optimizes over all alternating banks. Fix the pencil instead. For a two-dimensional subspace L of alternating forms on F_q^4, q even, join two projective points if some form in L evaluates nonzero on them. Both the clique and chromatic numbers of this graph are as follows.

| Projective pencil | Number of singular rays | Clique = chromatic |
|---|---:|---:|
| Contained in the Klein quadric | q+1 | q²+1; common radical, so excluded in reduced dimension four |
| Tangent | 1 | q(q+1) |
| Secant | 2 | (q+1)² |
| External | 0 | q²+1 |

In particular the one-singular case does not need the additional radical color from the universal estimate. Every graph with chromatic number at most the entry fits this particular bank as a graph homomorphism (color it, then use a clique), and no graph of larger chromatic number fits.

## Tangent: absorb each radical point rather than charging a new color

Take the unique singular form A and a nonsingular form B. The plane R=rad(A) is B-isotropic, since in coordinates A=e₁∧e₂ the mixed coefficient of Pf(B+tA) is B₃₄ and the root at infinity is double. Thus B pairs V/R perfectly with R. The q+1 projected lines partition the nonradical projective points. In each line choose a representative a and normalize lifts as a+r, r∈R. The A-read within a group is zero, while the B-read between two lifts is B(a,r+r′), so the q colors given by B(a,r) suffice. Distinct projected lines always give a nonzero A-read. Choosing one lift of each of the q colors in each group therefore yields a clique of size q(q+1).

For each projective ray [r₀] in R there is exactly one projected line annihilating r₀ for B, since V/R and R pair perfectly. The radical point is nonadjacent to every lift of that projected line, and can use its zero color. The correspondence between radical rays and projected lines is bijective, so this placement needs no new color.

## Other three types

* Secant: the two rank-two forms are determinants on complementary two-planes. Use the pair of their projective line colors, assigning a zero projection any color. Taking one nonzero representative from each line in each plane supplies the full (q+1)² clique.
* External: the irreducible Pfaffian pencil gives an F_(q²)-structure by the self-adjoint operator argument in the linked budget proof. Its one-dimensional F_(q²)-spaces are the common isotropic planes. Conversely if two independent F_(q²)-directions paired to zero for both B and A=B T, the first vector would pair to zero for B against the entire other F_(q²)-line, as well as against its own line. This contradicts nonsingularity. The graph is therefore complete multipartite on q²+1 parts.
* Contained: the forms can be written f∧g and f∧h, where f,g,h are independent. Projection onto their three coordinates forgets exactly the common radical. The f=0 points form an independent part, and rays with f≠0 normalize to (1,g,h), with q² possible pairs. The latter give a clique, and adjoining any f=0 point not in the common radical enlarges it by one. The radical point itself is isolated.

## Count the banks without enumerating matrices

The singular projective forms are decomposable covector wedges, the [Klein quadric](https://research-information.bris.ac.uk/ws/portalfiles/portal/93405312/1407.0426v5#page=8). Its point count is M=[4 choose 2]_q=(q²+1)(q²+q+1), by choosing a covector two-plane. A contained line corresponds to planes between a fixed one-plane and a fixed three-plane: for two decomposable wedges their entire span is decomposable iff the two-planes intersect in a line. Let L_i be the number of pencils with i singular rays, where i ranges over 0,1,2,q+1. Then
```
L_(q+1) = (q+1) M
L_2     = binom(M,2) − L_(q+1) binom(q+1,2)
L_1     = M[5 choose 1]_q − 2 L_2 − (q+1)L_(q+1)
L_0     = [6 choose 2]_q − L_1 − L_2 − L_(q+1).
```
Secants count pairs of singular points; tangents count the remaining incidences with singular points. At q=2 the counts are 105 contained, 210 tangent, 280 secant, and 56 external, totaling 651. An independent binary calculation applying every ordered basis change of F₂⁴ to the form pairs gave four orbits of those sizes and checked clique/color values 5,6,9,5 directly. Thus, for example, only 280 of the 546 reduced four-variable pencils support nine colors. This is a classification of fixed finite banks, not a statement about the original absolute-shtuka witnesses.
