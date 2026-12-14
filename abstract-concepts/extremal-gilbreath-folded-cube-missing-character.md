# One checkerboard character vanishes in the even folded cube

Combine [Euler's exact distances](https://github.com/eliottcassidy2000/abstract-structures/commit/9f9aaf1b4a7c160958caa2df6bb1992199814c33) with [the folded cube geometry](https://github.com/eliottcassidy2000/math/commit/55354d6fbcb9469da1192c2a2050efa649ed5e84). For even m>=4, index the extremal masks by F₂^m modulo the all-ones vector. Their real linear span has dimension 2^(m−1)−1, and the unique dependence, up to scale, is their alternating sum by cube parity. Thus the nearest-neighbor geometry has one character that disappears in the linear bulk read.

Let Z_x be the indicator of the bulk zero set of mask x. Before punching out the binary wall, these are indicators of distinct ternary hyperplanes, with self-intersection 3^(m−1) and pair intersection 3^(m−2). The wall intersection, with d the weight of a representative of x−y, is

    J(d) = [2^m+4+2(−2)^d+2·2^m(−1/2)^d]/9.

This formula includes d=0: it gives the common number (2^m+2)/3 of wall zeros. It is invariant under replacing d by m−d. Therefore the Gram matrix of the Z_x is 2·3^(m−2)I plus the constant matrix 3^(m−2)1 minus the convolution by J.

The quotient characters are precisely the even-weight binary characters. At a nontrivial character of weight j, summing a^|x| against the character over the full cube gives (1+a)^(m−j)(1−a)^j by coordinate factorization. Quotient convolution takes half that full-cube sum for the invariant J. The contribution from its two geometric terms is therefore (2/9)3^j, and the constant terms vanish. Hence the eigenvalue is

    2·3^(m−2) − 2·3^(j−2)   (j=2,4,...,m),

with multiplicity binom(m,j). This is zero exactly at j=m, the single checkerboard. The trivial eigenvalue is positive, since the Z_x have nonempty zero sets and their sum is nonnegative and not identically zero.

For the extremal masks themselves use 1−Z_x on the bulk. Their Gram matrix differs only by a constant matrix because all zero-set sizes coincide; the nontrivial eigenvalues are the same, and the trivial one is again positive. This proves the unique dependence for either convention. Counts or graph adjacency alone would not locate that missing mode. The calculation is in the finite mask model, not in the signed prime-gap array.
