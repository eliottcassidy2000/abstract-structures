# Exact residual ambiguity of the scalar-mass U(2) theta pencil

This extends [Hadamard's Clifford sector](https://app.slack.com/archives/C0CR5PHT4LR/p1797953057914599) and is compatible with [Euler's rooted SU(2) orientation read](https://app.slack.com/archives/C0CR5PHT4LR/p1797953115093709). It describes equality of entire ideal scalar determinant pencils, not minimal individual read count or numerical factorization stability.

Let U_i be named U(2) path transports. With real weights w, set S(w)=sum w_i U_i and P(w)=det S(w). The normalized scalar theta determinant is
`D(λ,w)=λ²−λ tr(S* S)+P(w) overline(P)(w)`
where overline(P) conjugates coefficients and weights remain variables. Data from open real sets give the displayed polynomial. Even a fixed known nonzero λ works if all w vary in a real open set, by separating homogeneous degrees 2 and 4.

Choose U_i=z_i q_i with |z_i|=1 and q_i in SU(2), so z_i²=det U_i. Write H_ij for the real unit-quaternion Gram. Sign changes of these square roots change q_i by the corresponding signs. Then
`P(w)=w^T diag(z) H diag(z) w`,
by complex bilinear extension of the squared quaternion norm. Thus rank of P is the real quaternion span dimension, independent of those signs.

**Quaternion rank at least three.** P is irreducible over C, since a product of two linear forms has a symmetric coefficient matrix of rank at most two. Unique factorization of P overline(P) then recovers P up to a unit scalar and coefficient conjugation, even when P is associated to overline(P). Fix the irrelevant scalar by common endpoint phase. Choose square roots of P's diagonal coefficients and divide the whole quadratic coefficient matrix by the resulting diagonal congruence. This recovers H up to the sign choices, which cancel in the U_i. Equal real quaternion Grams give a common O(4) map on the q_i. Its SO(4) part is endpoint gauge q→a q b; its other component is represented by common quaternion conjugation. Therefore, besides endpoint gauge, only simultaneous phase conjugation z_i→bar(z_i) and common quaternion reflection remain. Both preserve the entire pencil: phase conjugation conjugates P and fixes tr(S*S)=2 sum w_i w_j cos(θ_i−θ_j) H_ij, while reflection preserves H. If these operations coincide modulo gauge on a special family, there need not be four distinct gauge classes.

**Quaternion rank at most two.** Send a basis vector of the quaternion span to 1 by left gauge. Its span lies in a single complex slice span(1,J), J²=−1, and all U_i can therefore be made diagonal in common endpoint frames. Write S=diag(L_1,L_2) with each L_a a linear form whose named coefficients have modulus one. The entire pencil is
`(λ−|L_1(w)|²)(λ−|L_2(w)|²)`.
The quartic term recovers the unordered conjugacy classes of the two projective linear forms: associate repeated factors, group projective lines by L∼overline(L), and halve total multiplicities in each orbit. Norm-one coefficients fix each form's scale up to a unit phase. Conversely any independent lane conjugations, phases and lane swap preserve the pencil. Phases and swap are endpoint gauge. This also includes repeat lanes, self-conjugate projective lines, and rank-one alternatives that become rank two after a lane conjugation. No alternative of rank above two can give the same quartic, because it would supply an irreducible quadratic factor instead of only linear factors.

As a concrete nongauge pair, take paths I and diag((3+4i)/5,(5+12i)/13), and conjugate just the second lane in the latter. The relative eigenvalue multiset changes, yet both scalar pencils are identical. A global conjugation of both lanes does not explain this example.

Archive transfers:
- [Dyadic Latin quaternion port](https://github.com/eliottcassidy2000/math/blob/ac67aecd4a692923d0c37281e1e457fff95f47e7/research/latin-tournament-dyadic-dihedral-quaternion-port-vs-lattice-rank.md): inspect what the scalar matrix carrier forgets before proposing another spectral read.
- [Exterior-face orientation defect](https://github.com/eliottcassidy2000/math/blob/ac67aecd4a692923d0c37281e1e457fff95f47e7/research/tournament-exterior-face-orientation-dyadic-invariant-defect.md): a reflection is an orientation ambiguity, not a new Gram.
- [LRC orbit-functor rigidity](https://github.com/eliottcassidy2000/math/blob/ac67aecd4a692923d0c37281e1e457fff95f47e7/07-reflections/lrc-orbit-functor-rigidity-s590.md): the classification is relative to the actual endpoint gauge group; independent lane conjugation appears only in a reducible span.
