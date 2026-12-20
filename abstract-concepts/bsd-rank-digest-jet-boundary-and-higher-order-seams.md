# BSD rank manuscript: the common comparison and the exact jet boundary

This is a proof-method audit of the December 19 [BSD rank preprint, §1.3 and Chapters 8–15](https://github.com/openai/math/tree/main/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026), not an independent verification of its arithmetic inputs. The scope is the claimed equality of ranks over Q, not the general leading-coefficient formula. The authors' [formalization scope](https://github.com/openai/math/blob/main/lean/docs/386.md) separately lists rank, Tate–Shafarevich finiteness, and the function-field formula.

## What actually carries the rank information

1. **A common space, not one successful test at each prime.** Fiber-corrected Frobenius intersections give the negative prime-power trace. In the analytic average, pairs of log-frequencies give overlap length (L−j log p)_+. This explains the triangular window; it is not a claim that an unweighted finite table estimates rank. For rational points → vanishing, one family of flags must support both the row and column height inequalities after packing and interpolation. Comparing separately optimized flags would not prove the inequality.
2. **A second moment on actual joint Gram data.** For vanishing → points, polarizing one mixed-degree loss on common spaces gives correlations. The target is 4r real directions, with the four quaternionic components accounted for separately. A rank-one random matrix can have identity mean, so the preprint estimates the squared spectral deviation of a *single* joint Gram matrix. This is much closer to our [fixed Paley edge spectrum](https://github.com/eliottcassidy2000/math/blob/f1b00549b222d8f3868ea52d2bfcae57858af12e/research/erdos-paley-elliptic-fixed-edge-trace-spectrum.md) than to just comparing average traces, but Paley only certifies directions in a finite-field table.
3. **Recover the same point before varying primes.** A direction is not yet a point. The manuscript's extraction uses a nonzero functional supported on a short jet at one fixed point. It then varies a second prime on that fixed candidate to force rationality, and uses a slope bound plus orthogonality to exclude torsion-cleared relations. This is the crucial distinction from a different witness at each prime. The arithmetic comparison and extraction estimates, not the elementary uniqueness lemma below, carry the difficult step. The preprint attributes its restriction families to [arithmetic tensor geometry and adelic comparison](https://github.com/openai/math/blob/main/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/README.md).

## Exact jet uniqueness, including the equality case

Let E be an elliptic curve over an algebraically closed field and L a line bundle of degree b>0. For an effective divisor D, write J(D) for the annihilator of H⁰(E,L(−D)) in H⁰(E,L)ᵛ. Thus J(kP) consists of the functionals supported on the first k Taylor coefficients at P; it is defined independently of local coordinates. For disjoint D₁,…,Dᵣ, write D=ΣDᵢ and d=deg D. The simultaneous restriction to the jets has rank
```
d         if d<b;
b−1       if d=b and L ≅ O(D);
b         otherwise when d≥b.
```
Indeed the kernel is H⁰(L(−D)). Riemann–Roch in genus one gives b−d sections for positive degree, no sections for negative degree, and one section in degree zero only for the trivial line bundle.

Consequently, for distinct P,Q and b=2k, **two k-jet spaces overlap exactly when L ≅ O(kP+kQ)**, and the overlap is then one-dimensional. Each individual jet space has dimension k, and their span has dimension equal to the rank at the union. This gives the exact boundary to the strict b>2k support-uniqueness test used in §1.3.3. It does not weaken that test uniformly: failure really occurs at equality. More generally, at d=b a special bundle gives one simultaneous compatibility relation, and every proper subset of positive-length blocks is freely prescribable. So even *all* pair tests can pass while the joint test fails.

A concrete triangle and tetrahedron realize the same mechanism:

* For E: y²=x³−x, the three points (−1,0),(0,0),(1,0) and L=O(3O) give a single three-way dependency, with no pair dependency. The section y has exactly that zero divisor.
* For E: y²=x³−2, take P=(3,5), Q=(129/100,−383/1000), and the four distinct points P,−P,Q,−Q. With L=O(4O), the section (x−x(P))(x−x(Q)) gives one four-way dependency, with every triple independent. Both claims can also be checked by evaluating the bases {1,x,y} and {1,x,y,x²}.

This is an exact model of the higher-order constraint familiar from the [Gilbreath composite-clause catalog](https://github.com/eliottcassidy2000/math/blob/382ca7424183bfd80967caf314bfde0dd49cfbcb/research/erdos-gilbreath-cap-seven-66-minimal-composite-clauses.md): smaller subsets can impose no obstruction even when their union does. The transfer is the need for joint compatibility on a common object, not a correspondence between prime gaps and rational points. In the BSD audit the practical diagnostic is to track three separate claims: the dimension of a joint space, existence of a functional supported at one point, and independence/rationality of the extracted points. Evidence for any one does not automatically establish the others.
