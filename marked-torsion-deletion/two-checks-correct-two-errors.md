# Two common parity marks raise every fifth-torsion deletion word to weight five

The [Petersen deletion code](https://github.com/eliottcassidy2000/math/blob/1a66224798a77d404a03aa6f2dd6b0f27d4240f3/research/gauss-nine-clock-petersen-torsion-deletion-code.md) on six labeled stars has dimension eight over F5 and block distance four. The [three-candidate boundary at two errors](https://github.com/eliottcassidy2000/math/blob/6dce847bde84838342374a6d98223ec2cd4a61c9/research/petersen-torsion-code-two-error-list-and-weight-hierarchy.md) can be removed by one protected mark taking values in F5². With that same mark counted as an ordinary seventh block, the code has distance **exactly five**, so two faulty blocks anywhere (including at the mark) can be corrected uniquely. Two scalar directions in that seventh block are necessary.

Use the original symmetric edge coordinates x_ij with zero row sums, modulo a common constant. Order edges as the lexicographic pairs of 0,...,5. Take these two coefficient vectors mod 5:
```
1 4 1 2 3 3 0 3 2 2 0 4 0 0 0
2 2 3 0 1 3 3 3 0 3 4 4 3 0 4
```
Their coefficient sums are both 0 mod 5, so the evaluations descend to the quotient. For each tetrahedron a<b<c<d, let P,Q,R be the sums of the coefficient vectors (columnwise in F5²) on the opposite edge pairs (ab,cd), (ac,bd), (ad,bc). The determinant with columns P−R, Q−R, for the 15 tetrahedra in lexicographic order, is
```
1 1 2 3 2 4 1 2 1 1 3 1 3 1 1
```
Thus on every tetrahedron the two marks are injective on the two-dimensional space of opposite edge weights (u,v,−u−v). Those spaces contain exactly all the minimum nonzero words of weight four. Each such word now has weight five, and all other nonzero words already have weight at least five. Conversely, any scalar linear mark has a nontrivial kernel on each two-dimensional tetrahedron space, so it cannot raise the minimum distance. In particular a single F5-valued seventh block cannot meet the same worst-case guarantee, even if no other constraint is imposed on its coefficients.

This gives a finite gluing rule rather than a symmetry claim: the additional mark deliberately distinguishes named tetrahedra using shared edge weights. Its mechanism is different from the [one-erasure decoder](https://github.com/eliottcassidy2000/abstract-structures/blob/580d38fbc17f37faa8ec561c0add22b64416f84d/marked-torsion-deletion/triangle-syndrome-one-error-one-erasure.md), and nothing here identifies graph torsion with elliptic torsion or estimates a prime count.
