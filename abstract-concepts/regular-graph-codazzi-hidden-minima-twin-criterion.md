# Which regular graph Lie algebras hide their softest Codazzi modes?

The [three-graph calculation](https://github.com/eliottcassidy2000/math/blob/5e6c578a800d0fe89e199156d912be26e52f3a8a/research/riemann-codazzi-full-spectral-gap-kuratowski-petersen.md) found hidden lowest modes on K₅ and K₃,₃, but not on Petersen. This holds for a structural reason: **for a connected simple d-regular graph, d≥2, the first positive eigenvalue is always attained on the diagonal, and off-diagonal modes tie it iff the graph is complete multipartite.** In the noncomplete multipartite case the parts are of equal size, and there is exactly one extra lowest mode per nonedge. In the complete case there is one per edge. In particular in the cubic case K₄ and K₃,₃ are the only connected examples with hidden minimizers.

This is a theorem for the unweighted graph Lie algebra and the indicated tensor normalization. It does not apply after edge suppression changes conductances; it is also separate from [Kintali's Hexagon integral-drawing preprint](https://hexagonmath.org/2612.03660v1). The related [Codazzi paper](https://arxiv.org/abs/2612.03660) is a different record.

## Raw diagonal root

Use the notation of the three-graph calculation and multiply eigenvalues by eight. The smaller two-by-two eigenvalue at Laplacian eigenvalue l is denoted R_d(l): it is the smaller root of
```
 t² − 2(3d−l+6)t + 12l = 0.
```
Use this definition for 0≤l≤2d. The smaller root increases strictly: increasing l decreases the trace and increases the determinant; equivalently the polynomial's partial derivative in l is 2t+12>0 at a nonnegative root. In the bipartite exceptional l=2d block, only the raw value 2d survives, not an extra mixed mode. The edge-kernel raw value is 12, and the scalar block at l=0 contributes just one zero and its larger positive mode. Thus the raw first positive diagonal eigenvalue is R_d(l₂), where l₂ is the graph's first positive Laplacian eigenvalue. In fact l₂≤d+1 by averaging the nonzero Laplacian eigenvalues (n≥d+1), and R_d(d+1)<4 by evaluating the quadratic at t=4. The l₂-block therefore lies strictly below the edge-kernel, scalar and exceptional modes.

## Nontrivial characters

Double the Koszul coefficients to integers. For symmetric off-diagonal columns use matrices with two entries equal to 1, hence squared norm two. Summing the squares of the doubled defects on unordered inputs then gives raw eigenvalues, i.e. eight times the normalized ones. Give x_i the sign character {i} and z_ij the sign character {i,j}; character addition is symmetric difference. Distinct characters are orthogonal. The following table lists the entire form needed for the minimum. Here a_ij is 1 when ij is an edge, and c_ij is the number of common neighbors.
```
support  basis columns                         raw Gram
{i}      (x_j,z_ij), j~i                       (2d+8) times identity
{i,j}    (x_i,x_j); (z_ik,z_jk), k common      central diagonal 4d−2a_ij,
                                                leaf diagonals 12, spokes ±6,
                                                and no leaf-leaf entries
{i,j,k}  (x_i,z_jk) and cyclic variants          diagonal 2d+6, off-diagonals ±2
{i,j,k,l} disjoint edge-pair columns             12 times identity
```
For substitution, the only nonzero doubled connection entries on an oriented edge ij with center z are L(i,j)=z, L(j,i)=−z, L(i,z)=L(z,i)=−x_j and L(j,z)=L(z,j)=x_i. The column for S is D_S(i,j)=L(i,Sj)−L(j,Si)−S(L(i,j)−L(j,i)). Taking inner products gives the table: in weight two, squared contributions at the vertex column sum to 2(deg i+deg j)−2a_ij. Each common neighbor supplies two central basis entries of squared sum 12 and inner product of absolute value 6 with the vertex column. Distinct common neighbors have disjoint defect coordinates. In weight one different neighbor columns have zero inner product. In weight three two different choices meet with inner product of absolute value 2. Disjoint edge-pair columns have squared norm 12 and zero pairwise inner product. These formulas are orientation-independent up to the signs shown. The rows with weights one, three and four are bounded below by 2d+8, 2d+2 and 12 respectively, using the at most three columns in weight three. None can reach 4.

In the weight-two star, sign changes on leaves make all spokes +6. The minimum at fixed a_ij decreases as c_ij increases. For a nonedge, c_ij≤d, and setting c_ij=d gives exactly R_d(d): the effective block has trace 4d+12 and determinant 12d. For an edge, c_ij≤d−1, and setting c_ij=d−1 gives R_d(d+1) by the same trace and determinant calculation. An isolated central column (no common neighbor) has raw value 4d−2a_ij, and obeys the bounds strictly. Hence the complete graph ties exactly on every pair character.

For a noncomplete regular graph, pick a nonedge i,j. The vector e_i−e_j is orthogonal to the all-ones vector and has adjacency Rayleigh quotient zero, so l₂≤d. Thus the entire off-diagonal sector is strictly above the minimum unless l₂=d and a nonedge has c_ij=d. In fact **if l₂=d, every nonedge is such a twin pair**: adjacency is negative semidefinite on the orthogonal complement of the constants, so an isotropic vector e_i−e_j lies in its kernel on that invariant subspace. This says the adjacency columns at i and j are equal. The relation of being equal or nonadjacent is then an equivalence, and the graph is complete multipartite. Conversely a noncomplete regular complete multipartite graph has l₂=d, and every nonedge is a twin pair. Each of those star blocks contributes one simple lowest eigenvalue. In Petersen l₂=2<3, so the five diagonal modes are all of them. The [archived marked-observer discussion](https://github.com/eliottcassidy2000/abstract-structures/blob/4ca1531f1a5e024a975ea6c092fe22376c48c797/abstract-concepts/kuratowski-petersen-integral-crossing-mark-and-parity.md) has a distinct invariant: these tensor multiplicities are not crossing-parity multiplicities.
