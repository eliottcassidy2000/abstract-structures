# Double-cover gluing for a matrix seam can lose a bit

This extends the [scalar exact gluing](https://github.com/eliottcassidy2000/abstract-structures/blob/f0577f8ba4e4559880f79691e74c9634bf13c0d0/abstract-concepts/signed-cycle-double-cover-exact-integral-gluing.md) using the matrix seams of [Fermat](https://github.com/eliottcassidy2000/math/blob/b504c8ebbb6256255a75c96dbcbd65adc13fdae9/research/fermat-koizumi-all-height-integral-monodromy-window-smith.md) and [Gauss](https://github.com/eliottcassidy2000/math/blob/60150c910a99b91f99d6af0414cc51d4428b06f0/research/gauss-koizumi-twisted-cycle-power-and-norm.md).

Let V=Z^k, T∈GL(V), R_T(m)=V[w]/(w^m I−T), and Q_T(m,n) be its quotient by multiplication by L_n(w)=1+⋯+w^(n−1). The two small seams T and −T glue over the doubled circumference with seam T². The exact sequence now is
```
ker(L_n on R_T(m)⊕R_−T(m))
  → ker(L_n on R_T(m)/2) → Q_(T²)(2m,n)
  → Q_T(m,n)⊕Q_−T(m,n) → Q_T(m,n)/2 → 0.
```
Agreement mod two still determines existence of a lift, but not uniqueness. The set of lifts, if nonempty, is a coset of the indicated quotient of the mod-two kernel. In particular all invisible classes have order two.

For the proof, split a polynomial on the doubled circumference as a+w^m b, with a,b of degree less than m. The two restrictions give a+Tb and a−Tb. Since T is an integral automorphism, the image is exactly the pairs with the same reduction mod two. Apply the kernel–cokernel sequence to multiplication by L_n on this short exact sequence of w-modules.

## Exact physical counterexample

Take m=3, n=2, T=J where J(x,y)=(-y,x). This is a signed permutation, not just an abstract integral matrix. Since L_2=1+w, set w=-I in every presentation. The upstairs seam is J²=−I, and w^6=I, so upstairs the relation is 2I and the group is (Z/2)^2. Downstairs w³=−I, giving the groups coker(I+J) and coker(I−J), each Z/2. Each quotient is the parity of x+y because (I±J)V is the lattice with equal coordinate parity. Hence the map sends (x,y) to (x+y,x+y). The two downstairs tests agree exactly when a lift exists, but each compatible pair has two lifts, differing by the nonzero upstairs class (1,1). This cannot occur in the scalar signed-cycle theorem.

More generally at n=2 and m odd the ambiguity is ((I−T)V ∩ (I+T)V)/(I−T²)V. This follows directly by intersecting the two null lattices after w=-I. For J on a direct sum of k quarter-turn blocks there are exactly k invisible binary directions.
