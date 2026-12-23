# Rank-two conference trades are exact signed bipartite flips

Let S and S' be Seidel matrices of conference colorings, S1=S'1=0 and S²=S'²=nI−J. Put D=(S'−S)/2. The rank of D is always even. If it is two, there are disjoint nonempty sets X,Y of even sizes x,y and sign vectors a,b on those sets (zero outside), each with zero sum, such that
```
D = a b^T + b a^T,
S a = h a − x b,       S b = −y a − h b,
h² + xy = n,          |h| ≤ min(x−1,y−1).
```
The integer h is odd. Conversely such a choice in a conference matrix S, with cross block S_XY=−ab^T, gives a rank-two trade by flipping exactly that cross block. In fact the cross-block condition follows from the two displayed eigenvector relations: each off-shore dot product attains its maximal absolute value, so its summands have the required common sign. The criterion is purely finite graph algebra.

## Proof

The identity SD+DS=−2D² makes U=im D invariant under both S and S'. Both square to nI on U. On its orthogonal complement D is zero. Since tr D=0, the two involutions on U have the same number p of positive eigenvalues. They cannot share a positive or a negative eigenvector on U, since D is nonsingular there. If dim U=r, the intersection dimensions imply both 2p≤r and 2(r−p)≤r, so r=2p.

At rank two, write D as the difference of its two eigenprojectors with equal eigenvalue magnitude, because its trace vanishes. The zero diagonal implies the two eigenvectors have identical coordinate magnitudes. Their sum and difference have disjoint supports. This rewrites D as a symmetric off-diagonal rank-one block. All entries in the nonzero block are ±1, so after normalizing its factors they are both sign vectors. D1=0 makes both factors balanced. The sign of the actual flipped block is opposite S, and S-invariance of the span of a,b gives the two equations, where h and the off-shore coefficients come by taking dot products on the corresponding shores. The trace of S on this span is zero by the preceding dimension argument. The internal equation on X shows h is an integer with parity x−1, and similarly for Y. The norm condition gives h²+xy=n; the diagonal is absent, giving the bound on |h|.

Conversely the two vector equations imply SD+DS=−2D² by expansion. The cross block reverses sign, the row sums stay zero, and the square identity is preserved. These conditions recover the original conference graph parameters. Thus the proposed flip is valid.

More generally, on the changed vertex set T, the principal submatrix has an invariant rank(D)-dimensional subspace on which every eigenvalue has magnitude sqrt(n). The sum-of-squares bound |T|(|T|−1)≥n rank(D) therefore has a stronger floor 4n unless the exact rank-two signed rectangle occurs. This improves on using a single changed column; the alternative rank-two format gives an actual recognition test instead of only a support bound.

The archive connections are the signed two-shore rectangle, the marked Petersen partner register, and the compound-rank deletion kernel. The result concerns conference coloring trades, not arbitrary triangle palettes.
