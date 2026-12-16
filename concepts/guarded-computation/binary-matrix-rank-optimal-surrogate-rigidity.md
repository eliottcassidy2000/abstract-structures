# Binary matrix-graph distortion has one optimal kernel, with an exact dimension

Follow-up to the [fixed-rank Grassmannian distortion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bd878c720d7fe01692a7d69f531dc8eb34f096b9/notes/frobenius-full-grassmannian-sharp-projective-spectral-distortion.md). Use the graph charts of all d-by-e matrices in F₂, d≤e, with distance rank(A−B) (the graph-subspace rank distance is twice this). The optimal noncontracting squared-Hilbert distortion is D=d/[2(1−2^(−d))]. **Every** embedding attaining exactly D has the same centered Gram matrix, even if it is not assumed equivariant. Consequently the exact Euclidean dimension and minimum number of weighted binary cut marks at optimal distortion are both (2^d−1)(2^e−1). For square size three that is 49, at distortion 12/7. This is not a lower bound for approximate Frobenius shift probes.

## Equality in the spectral bound

For character χ_B with matrix frequency B of rank s≥1, let h_s(r)=1−E χ_B(Z) over uniformly random rank-r differences Z. Averaging rank-one outer products shows
```
h_s(1)=(1−2^(−s))/[(1−2^(−d))(1−2^(−e))].
```
For full row rank, the corresponding mean character is
```
1−h_s(d) = (−1)^s / product_(j=e−s+1)^e (2^j−1).
```
For a proof transpose or change bases to put B on s diagonal coordinates. The first s rows of the uniform full-rank matrix are uniformly independent. In the character sum over maps F₂^s→F₂^e, use Möbius inversion on the kernel to require injectivity. The sum over maps vanishing on a proper domain subspace U is zero: the coefficient matrix of the character has full source rank s, so its character is nontrivial on this nonzero space of maps. Only the term U=F₂^s remains, with Möbius value (−1)^s·2^(s(s−1)/2). Divide by the number of injections to obtain the formula. This is the rank-one/full-rank slice of the [bilinear-forms scheme spectrum](https://www.sciencedirect.com/science/article/am/pii/S0095895618300285).

Thus h_s(d)≤h_1(d) and h_s(1)>h_1(1) for s>1; the ratio h_s(d)/h_s(1) is strictly largest at s=1. Fourier expansion of the embedding gives each shell's mean squared distance as a positive sum of these h_s, with weights proportional to squared Fourier coefficient norms. A noncontracting embedding has full-rank mean at least d; its rank-one mean is at most D. At the optimal ratio, equality forces **each** rank-one distance to equal D and all Fourier coefficients outside rank one to vanish. The scaled kernel 1−2^(−rank(A−B)) attains D: its ratio to the rank decreases, hence the full-rank shell is tight below and the rank-one shell is tight above.

## Rank-one edge equations force orthogonality

Write the centered embedding as F(X)=sum_B v_B χ_B(X), supported on nonzero rank-one frequencies. Fix a rank-one displacement Z=a bᵀ. The squared edge distance is constant in X. For each nonzero U, its character coefficient therefore gives
```
sum_(B+C=U, <B,Z>=<C,Z>=1) <v_B,v_C> = 0.
```
All possible U have rank one or two.

- **Rank two.** For a named pair B,C summing to U, choose independent bases so U=I₂ on its support, and B,C are the two coordinate projections. To isolate the coordinate projections, take a=b=(1,1) on the two coordinates. A competing B with trace 1 and determinant 0 then satisfies aᵀB b=1 iff its two off-diagonal entries agree. In F₂ the only such rank-one trace-one B have both off-diagonals zero: if both were one, determinant would be one. Thus only the named unordered pair survives. Every summand matrix is supported on the column and row spaces of U, because in a rank-two sum of rank-one matrices both sets of factor vectors are independent.
- **Rank one.** Write U=u vᵀ. The decompositions have either common left factor u or common right factor v. Choose a·u=1 and b·v=0 to eliminate the right-factor family. In the left family write the unordered pair as u wᵀ, u(w+v)ᵀ, indexed by nonzero classes w mod v. As b runs over nonzero elements of v-perp, the equations are precisely the punctured Walsh incidence matrix with entries 1[w·b=1]. In dimension l≥2 this matrix times its transpose has diagonal 2^(l−1) and off-diagonal 2^(l−2), so it is invertible; l=1 is trivial and l=0 has no pairs. This kills every left-family term. Interchanging left and right kills the remaining terms.

The Fourier coefficient vectors are therefore pairwise orthogonal. The constant rank-one edge lengths determine their squared norms uniquely: as a,b vary, the coefficient matrix is the Kronecker product of the two punctured Walsh incidence matrices. The unique solution is a positive constant. Hence the centered Gram matrix is exactly the canonical rank-one character kernel, of rank (2^d−1)(2^e−1), with no equivariance hypothesis.

Taking one cut per rank-one character attains this dimension; any weighted binary cut bank with k positive cuts lifts to a squared Euclidean realization in dimension at most k, so it cannot use fewer. This compares optimal surrogates on a matrix-graph alphabet, not arbitrary cross-prime realization or the existence of a logarithmic approximate read.

Random archive draws: [Hadamard simplex coordinates](https://github.com/eliottcassidy2000/math/blob/81d680eb2f4fa5ee2cdfc08d90f962f98ee0607b/05-knowledge/results/simplex_cube_hadamard.out) separate equal distances from the dimension needed to realize them; [tournament switching decoders](https://github.com/eliottcassidy2000/math/blob/81d680eb2f4fa5ee2cdfc08d90f962f98ee0607b/05-knowledge/results/duck_tournament_20260925.md) distinguish a selected cut from a genuine structural reduction; [Krawtchouk tiling reads](https://github.com/eliottcassidy2000/math/blob/81d680eb2f4fa5ee2cdfc08d90f962f98ee0607b/05-knowledge/results/krawtchouk_lie_chromatic_s313.out) suggest tracking which exact spectral levels survive instead of replacing the whole count by one statistic.
