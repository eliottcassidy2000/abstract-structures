# The first handle: the exact Heawood bound and its unique lengths

This sharpens the [logarithmic genus estimate](https://github.com/eliottcassidy2000/math/blob/5eea923b9517573bbc310ca899865eb0d892f0c3/research/parity-holder-surface-cycle-codes-log-genus-gap.md) at genus one and identifies an exact rigidity certificate. In the positive weighted binary cycle code of a graph, let d be the minimum nonzero word cost and beta the minimum support cost per dimension of a nonzero subcode.

* For graphs embeddable in the torus, max d/beta = 16/7. Unit-weight Heawood realizes equality.
* Every equality witness has a rank-eight shortening. On the Heawood graph itself, equality requires all 21 edge lengths to be equal.
* For graphs embeddable in the projective plane, the maximum is exactly 2, already at rank six by Petersen. The dodecahedron-to-Petersen fold appears here literally, as opposed to a numerical analogy.

## The rank-eight threshold

Replace any optimizing subcode by the full shortening on its support, delete bridges, and choose a connected component with at least the ratio of the whole shortening. This is possible because d j/A on a union of components is an average of their d j_i/A_i with weights A_i/A. For a connected rank-j component of total cost A and cellular genus g', the F=j+1−2g' face boundaries charge each edge at most twice in total. When F≥2 each is a nonzero binary cycle word: the dual graph is connected and every face sees a different face across some edge. So d j/A ≤ 2j/F.

On the torus, for j≥9 this gives at most 2j/(j−1) ≤ 9/4. For j≤8, the published sharp weighted graph systole values of [Kennard, Wiemeler and Wilking, Theorem B](https://arxiv.org/pdf/2212.08152) give the bounds
`1, 4/3, 3/2, 16/9, 15/8, 2, 21/10, 16/7` for d j/A, respectively. This proves both the upper bound and the rank-eight witness condition. The same paper records the Heawood torus embedding. For an explicit embedding, use the bipartite graph with i on the left joined to i+d on the right for d in {0,1,3} mod 7; equip both shores with cyclic order (0,1,3) on these edge marks. A facial walk takes six steps before returning to its starting dart: after two steps the mark advances twice, and after six all three marks have been used once in each direction. This gives seven faces, hence an orientable torus. The incidence graph has rank 8, 21 edges and girth 6. Thus the ratio from its whole support is 6·8/21=16/7.

## The 28 hexagons recover every edge length

Use the Fano plane model of the Heawood incidence graph; the offset set {0,1,3} above is a difference set mod 7, so every two points share exactly one line. Each noncollinear triple of points determines a 6-cycle, and these are exactly the 28 hexagons (35 triples minus 7 lines). Every edge lies in eight of them: for a flag (P,L), choose one of the other two points Q on L and one of the four points R off L. Consequently their mean length is 8A/28=2A/7. If equality holds for Heawood, the optimizing rank-eight shortening must have full support (every edge lies in a cycle), and all 28 hexagons must have length 2A/7.

Let x(P,L) be the flag length and let w(P,Q)=x(P,PQ)+x(Q,PQ), where PQ denotes the unique line through the points. The 28 equations are now that all noncollinear triangles have the same w-perimeter. For distinct a,b, put f(i)=w(a,i)−w(b,i) on the five remaining points. Draw an edge i−j when neither aij nor bij is collinear. Subtracting the two triangle perimeters gives f(i)+f(j)=0 on each such edge. The third point on ab is adjacent to the other four: a line through that point and either a or b is ab itself. Among the four others at most four of the six pairs are forbidden (two lines through a other than ab, two through b). Hence the comparison graph is connected and contains a triangle. It follows that f=0 over the reals. As a,b were arbitrary, all pair lengths w are equal. On each line the three pair sums determine the three flag lengths (e.g. 2x(P,L)=w(P,Q)+w(P,R)−w(Q,R)), giving uniform edge lengths.

The same comparison argument works in any characteristic other than 2. For the homogeneous equations it forces uniform lengths and then 6x=0. Thus the 28-by-21 hexagon incidence matrix has rank 21 in characteristic other than 2 or 3, and rank 20 in characteristic 3, with kernel the constant vectors.

## The crosscap and the Platonic fold

A connected shortening of a projective-plane graph has a capped neighborhood either spherical or projective-planar. It therefore has at least j faces; for j≥2 the same charge gives d j/A≤2, and rank one has ratio 1. The [antipodal dodecahedron quotient](https://people.math.binghamton.edu/zaslav/Tpapers/petersen.pdf) gives Petersen in the projective plane: 20 vertices, 30 edges and 12 pentagons fold to 10, 15 and 6. Its unit girth is 5, giving 5·6/15=2. Thus the crosscap cancels the sphere's extra face but cannot raise the ratio above 2. The orientable handle can raise it; the sharp example is the next cubic Moore configuration, the incidence graph of the Fano plane (the bipartite girth-six Moore bound). It is not a new diameter-two Moore graph.

The gluing analogue is exact at the code level: on the torus the seven faces span six independent boundary words; the rank-eight cycle space retains two further homology bits. The genus estimate and the 28 measurement equations show that losing two independent facial checks does not mean losing all geometric control. These facts concern the random parity certificate, not the deterministic prime cancellation needed for Hardy–Littlewood.
