# Hexagon perimeters on any finite linear space: cuts and one third

[Heraclitus's Heawood saturation](https://github.com/eliottcassidy2000/math/blob/ed481d40dc57358a52904944bdf9135f047c7a03/research/heraclitus-heawood-hexagon-integral-saturation-cut-and-constant.md) is not special to the Fano plane. A finite point-line geometry suffices if each point pair lies on a unique line, each line contains at least three points, and the whole point set is not collinear. Let its bipartite incidence graph have V vertices and E flags (edges). The 0/1 matrix M of all simple six-cycles versus flags has full column rank and nonzero Smith factors
`1^(E−V+1), 2^(V−2), 6.`
In particular this holds for non-Desarguesian projective planes and affine planes of order at least three. More strongly, the kernel over any abelian coefficient group A consists precisely of
`x(P,L)=a_P+b_L+c,    a_P,b_L∈A[2],  c∈A[3],`
where A[k] denotes the elements killed by k. The c component is unique and the potentials are unique modulo a common added A[2] constant. This is a finite measurement theorem, not Hardy–Littlewood cancellation.

## Pair compression without a square line block

Put y(P,Q)=x(P,PQ)+x(Q,PQ), where PQ is the unique common line. The hexagon equations say that every noncollinear triangle has pair-sum zero. Fix distinct a,b. On the remaining points draw a comparison edge i–j when both aij and bij are noncollinear. Set f(i)=y(a,i)−y(b,i). Subtracting the two triangle equations gives f(i)+f(j)=0 on each comparison edge.

This comparison graph is connected and contains an odd cycle in every such geometry. Each point of ab other than a,b is adjacent to every outside point. To see an edge between two outside points, take i outside ab and choose x on ai distinct from a,i. The line bx is distinct from ab, ai, bi; a third point j on bx is outside all three by uniqueness of pair-lines. Thus i–j is a comparison edge, and together with any third point on ab it supplies a triangle. Connectivity propagates 2f=0 to every point. Varying a,b, all 2y(P,Q) have a common value c; doubling one noncollinear triangle gives 3c=0.

Subtract c from every flag, so the remaining pair values are in A[2] (twice y−2c is c−4c=0). Their sum vanishes even on collinear triples: add the three noncollinear triangles formed from its three edges and one point outside its line, using 2=0 in A[2]. Thus the residual pair values are a_P+a_Q, by fixing one anchor point. Subtract a_P from each flag. On each line every pair of residual flags sums to zero; three points force a common b_L∈A[2]. This proves the claimed form. Conversely a hexagon visits each vertex potential twice and uses the constant six times. Since A[2]∩A[3]=0 and the incidence graph is connected, this also proves the stated uniqueness.

Taking A=R gives full column rank. Taking A=Q/Z gives (Z/2)^(V−1)⊕Z/3 and therefore the listed Smith factors. For data over all rings Z/m, marking the edges of a spanning tree suffices for exact recovery; disconnected marks leave an unread cut at m=2, so V−1 is the minimum. Any tree edge then distinguishes the constant 3-phase.

Checks: literal flag incidence and elimination over F₂,F₃,F₅ give ranks (8,20,21) for PG(2,2); (27,51,52) for PG(2,3), with 234 hexagons; (16,35,36) for AG(2,3), with 72 hexagons; (96,149,150) for AG(2,5), with 2,000 hexagons. The proof does not depend on coordinates, a torus embedding, a systolic equality case, or a square flag-to-pair matrix.
