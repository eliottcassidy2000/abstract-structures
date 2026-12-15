# First integral failure of the tournament triangle read bank

[Hadamard's incidence result](https://github.com/eliottcassidy2000/math/blob/1902b70e146e3c94573af8ba25210c55898b2618/research/project11-mixed-depth-good-reduction-layer-factorization.md) gives good reduction at all primes for edge differences of vertex labels. [Hardy's triangle bank](https://github.com/eliottcassidy2000/math/blob/289b3bc2fcdd89f0ad2d9c3df92e4fe1256b1e11/research/tournament-triangle-parity-entropy-switching-gilbreath-circuit.md) motivates the next coboundary: signed triangular marks of *edge* labels. These are not the same matrix, and perfect digit-layer separation already fails at six vertices. The edge values in this extension are arbitrary lifts, not independently realized positive tournament orientations.

Orient every edge of the complete graph from lower to higher index for signs. Mark a triangle ijk by x_jk−x_ik+x_ij. The marks are unchanged by adding a vertex difference to each edge, so set all edges incident with vertex 1 to zero, by a gauge change. The remaining coefficient vectors of the marks are the triangle boundaries written in the integral fundamental cycle basis of the rooted star. This basis is integral: delete the tree edges, and each chosen value on a non-tree edge extends uniquely to an integral circulation after the tree coefficients are solved.

## Six vertices, one missing low digit

Select the ten faces
```text
123 124 135 146 156 236 245 256 345 346
```
on the fifteen edges. After the five unit rows from the faces containing 1 are eliminated, the homogeneous system on (x25,x26,x34,x36,x45) is
```text
 x36−x26 = 0
 x45−x25 = 0
 x25−x26 = 0
 x34+x36 = 0
 x34−x36 = 0.
```
The first four equations eliminate by unit pivots; the last becomes −2x36=0. The full Smith diagonal is nine ones and 2. Therefore the joint triangular mark retains exactly 10h−1 binary digits on uniform edge lifts modulo 2^h, not the 9h predicted by copying its field rank layer by layer. The extra h−1 digits belong to the row with multiplier 2. For odd primes there is no loss. At mod 4 this is 19 digits rather than 18, without changing the named witness. The face list gives the usual six-vertex projective-plane triangulation, but the arithmetic calculation does not require that identification. These are selected triple addresses, not the restriction to triples that are directed cycles of one tournament.

## Minimality, and the exact topological criterion

For any selected face set let X have the complete 1-skeleton and those 2-faces. The cokernel of the transposed root-gauged mark matrix is H_1(X;Z)=ker ∂_1/im ∂_2. Hence its nonzero Smith factors lose rank mod p exactly when H_1 has p-primary torsion. For at most five vertices, X is a subcomplex of the boundary of the 4-simplex, a 3-sphere. [Alexander duality](https://pi.math.cornell.edu/~hatcher/AT/AT.pdf), Corollary 3.45, makes H²(X;Z) a reduced H_0 of the complement, which is torsion-free. The universal coefficient exact sequence embeds Ext(H_1(X;Z),Z) into that H², so H_1 has no torsion. This proves minimality over **every** prime and for **every** chosen face set on at most five vertices. It is a marked finite obstruction, not a construction of an integral Project 11 frame or an absolute shtuka.
