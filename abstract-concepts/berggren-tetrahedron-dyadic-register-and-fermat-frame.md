# The literal Berggren tetrahedron and its lost Boolean geometry

**Inputs.** [Berggren / Platonic / Petersen duality](https://github.com/eliottcassidy2000/math/blob/edce9d042782c1ee339fcec8bd79480e33591e1e/05-knowledge/results/three_to_five_duality_berggren_platonic_petersen_faces_20261208.md), [the rooted Moore simplex](https://github.com/eliottcassidy2000/math/blob/edce9d042782c1ee339fcec8bd79480e33591e1e/05-knowledge/results/rooted_moore_simplex_berggren_zsigmondy_27_20261208.md), [Fermat packets](https://github.com/eliottcassidy2000/math/blob/edce9d042782c1ee339fcec8bd79480e33591e1e/05-knowledge/results/fermat_pythagorean_moore_packets_20261204/README.md), and [four-tournament / Rule 90 gluing](four-tournament-gluing-rule90-and-cyclic-sign-descent.md). Kőszegová, Csókási and Hirjak study the three-child triangles in [Structure of Primitive Pythagorean Triples in Generating Trees](https://www.ejpam.com/ejpam/article/view/5323). Here the parent is added as the fourth point and the marked modular depth is computed.

## 1. An actual, nonregular tetrahedron

Let T(m,n) = (m²−n², 2mn, m²+n²), with coprime m>n>0 of opposite parity. Use the parent P=T(m,n) and children A=T(2m−n,m), B=T(2m+n,m), C=T(m+2n,n). The four raw side-length vectors form a tetrahedron with exactly

    6 Volume(P,A,B,C) = 32 m n² (m−n)² (m+n).

For a quick determinant compute in the linear coordinates (c−a,b,c+a) = (2n²,2mn,2m²), whose determinant in absolute value is 2. The displacements C−P and B−A lie in the plane where the first coordinate vanishes. In the two remaining coordinates they are (4n²,8n(m+n)) and (4mn,16mn), giving a two-by-two determinant of magnitude 32mn²(m−n). The first coordinate of A−P is 2(m²−n²). Multiply and divide by two. At the root (m,n)=(2,1) the volume is 32. These tetrahedra are not regular: B−P strictly dominates A−P in each positive coordinate. If the hypotenuse is normalized to one, the four points lie on the unit-circle arc in the plane c=1, so their affine tetrahedral volume is lost entirely. They were raw points on a cone, not merely directions.

## 2. Exact marked dyadic register

Modulo 2 the four triples all read (1,0,1). This is the same reason weights 3 and 5 give the same weighted Boolean stencil: both act by 1 on F₂, hence they can differ only in data that the reduction forgets. They already differ by 2 mod 4; in the diagonal gluing form replacing a 3 by a 5 adds x²/4 mod 1, invisible to Boolean coefficients but not to the lift phase.

Modulo 4 the tetrahedron has exactly two coincident pairs, P=C and A=B, separated by the odd-leg residue. The first coordinate changes sign between pairs because m and n have opposite parity. Writing v₂ of a difference vector for the minimum of its coordinate valuations gives exactly

    v₂(B−A) = 2+v₂(mn),     v₂(C−P) = 2+v₂(n).

For B−A its coordinates are (8mn,4mn,8mn). For C−P they are (4n(m+n),4n²,4n(m+n)), and m+n is odd. Consequently if e is the even Euclidean parameter, the least modulus of the form 2^k that distinguishes all four vertices is exactly 8·2^v₂(e). There is no uniform finite modulus of any kind: given M, take n=2M and m=n+1; then both P=C and A=B mod M. This is a precise loss of marked geometry under any fixed finite read, not a claim that the infinite tree lacks a finite description.

The affine rank itself has another sharp prime signature. An odd prime p gives nonzero determinant precisely away from the four projective slopes m/n∈{0,∞,1,−1}; there are p−3 good slopes. At p=3 no tetrahedron survives; at p=5 the two good slopes are ±2, and precisely there the parent's hypotenuse m²+n² vanishes mod 5. So the full affine frame mod 5 is available exactly on the slopes where the parent's normalization by the hypotenuse is unavailable.

## 3. Fermat frames, curvature, and the Moore distinction

For F_j=2^(2^j)+1 with j≥1 take (m,n)=(2^(2^(j−1)),1). The parent hypotenuse is then F_j, and the determinant is a unit modulo F_j **whether F_j is prime or composite**: F_j=m²+1 is coprime to 32m(m²−1)(m−1). Thus the whole four-point frame has full affine rank in the residue-ring sense, yet the normalized parent direction cannot be read in that same ring. The dyadic register depths for the known Fermat-prime hypotenuses 5,17,257,65537 are respectively k=4,5,7,11. The first Fermat prime 3 is instead the odd leg of the root (3,4,5). This detects a distinction between a frame and a projective chart, not primality or how many Fermat primes exist.

For literal regular tiles {p,q}, the angle deficit at a vertex has sign given by 1/p+1/q−1/2. The flat triangular and hexagonal cases {3,6} and {6,3} are dual; the square {4,4} is self-dual. The positive cases are {3,3}, {3,4}, {4,3}, {3,5}, {5,3}. At valence q=3, p=3 and p=5 are the only odd spherical face sizes, p=4 is the even one, and p=6 is the flat cutoff. Thus 3 and 5 are exactly the Fermat-prime sizes which can occur in regular trivalent spherical cells. The other known Fermat primes are on the hyperbolic side if used as face sizes there. The list of five Platonic types follows from an integer angle bound and cannot prove a bound on Fermat primes.

The rooted star of the cubic Petersen Moore graph has center plus three neighbors, so it gives the same four-point *local* count as the Berggren parent plus children, as in the rooted chart above. At degree two the rooted star is a triangle. But after an incoming edge a cubic vertex has two unused exits, whereas a nonroot Berggren vertex has three children plus its own incoming edge, hence underlying valence four. The tetrahedral complete graph is also only the geometry of the four marked points, not the local edge pattern of the Berggren tree.
