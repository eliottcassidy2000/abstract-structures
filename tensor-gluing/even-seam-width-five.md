# Even seam frames: the exact transition at five ports

Let D_m be the lattice of integer m×m matrices with every row and column sum zero. Let E_m be the sublattice spanned by P−I with P an even permutation matrix. This isolates the even-frame branch of the [unmarked seam comparison](unmarked-seam-difference-lattice.md). These are statement about marked permutations allowed at the middle interface, not involutive automorphisms of tournaments.

- At m=4, D_4/E_4 is (Z/2)^2.
- For every m≥5, E_m=D_m over Z. Consequently the ring-universal *linear* ambiguity of A P B with P even equals that with P arbitrary when at least five middle ports participate, although the two finite product sets need not agree.

## Finite certificate and stabilization

Use the upper left (m−1)×(m−1) block as coordinates on D_m. For m=5, the following 16 even permutations, in row-to-column words, give rows P−I of a determinant-one matrix in these coordinates:
```
23140 10324 14302 10432 02431 13204 12034 21430
34012 43021 24031 24310 04132 03124 12403 31402
```
Verify the determinant by the fraction-free recurrence a[j,k]←(a[i,i]a[j,k]−a[j,i]a[i,k])/previous_pivot with row swaps if a pivot vanishes. This proves D_5=E_5. For larger m, D_m is spanned by unit rectangles (e_i−e_k)(e_j−e_l)^T. Each rectangle is supported on at most four distinct labels, so it fits inside a five-port chart. Extend the even permutations on that chart by fixing every other port. This proves stabilization and works integrally before reduction.

For m=4 use all 12 even permutations including the identity. Fractions are unnecessary: scan the nine columns in order, choose the first nonzero row at or below the active row, swap it into the active position, and apply the Euclidean operations (a,b)→(b,a−trunc(a_j/b_j)b) to the active row a and each row b below it while b_j is nonzero. With rows initially in lexicographic order, the resulting nine pivots are −1,1,1,1,1,−1,−1,2,−2, hence index four. Mod 2 row elimination on the original 12 rows gives rank seven, hence the quotient is elementary with two independent missing bits. After applying A on the left and B on the right, those two bits can disappear but cannot create new quotient directions. If A=B=I, both persist exactly.

## What the switch can and cannot repair

If a four-port physical seam remembers frame parity, enlarging to five ports gives a spare mark that restores every linear seam direction without ever passing through an odd permutation. This is saturation of the *span*, not a procedure for reproducing an arbitrary individual odd matching. It has no dependence on characteristic, in contrast to treating the four-port exception by inverting 2. For a global Frobenius comparison it suggests keeping parity in the small charts and testing whether a spare port is coherently available across all places before dropping the mark.
