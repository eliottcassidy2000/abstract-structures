# Full-rank polynomial for singular and mixed-parity twin quotients

This extends the [alternating four-state polynomial](https://github.com/eliottcassidy2000/abstract-structures/blob/db504e89dd8a80020a05dd7d07c293981fa79017/research/twin-blowup-all-rank-four-state-polynomial.md), covering both [Gauss's nonalternating doubletons](https://app.slack.com/archives/C0CR5PHT4LR/p1797952760355409) and [Fermat's odd tripletons](https://app.slack.com/archives/C0CR5PHT4LR/p1797952736392779). This is a finite Legendre model.

Let B be any symmetric binary h-by-h quotient, possibly singular, with n_i≥2 twins. B_ii marks an internal clique. Over F_Q with Q a power of 2, an everywhere nonzero assignment x determines a unique diagonal perturbation if it is admissible. Write S_i for the sum of its labels and y=B S. The off-diagonal physical adjacency acts on a site in module i by y_i+B_ii x. Consequently if y_i≠0 every label must equal y_i; if y_i=0 any nonzero labels summing to S_i are allowed. In the rigid case S_i=(n_i mod 2)y_i. In the free case the multiplicity for fixed S_i is
a_i(Q)+e_i 1[S_i=0], where e_i=(-1)^{n_i} and a_i(Q)=((Q−1)^{n_i}−e_i)/Q.
The latter follows from additive character orthogonality, or the elementary two-state recurrence of sum zero vs a fixed nonzero sum.

Partition the modules into rigid R and free F. Select A⊆R for inclusion-exclusion on y_i≠0 and J⊆F for the second summand of the free multiplicity. The corresponding contribution to Z(Q) is
(-1)^|A| Q^{h−rank M} (product of e_i on J) (product of a_i(Q) on F\J).
The rows of M, all in the original S variables, enforce:
- (BS)_i=0 on F∪A;
- S_i=(n_i mod 2)(BS)_i on R;
- S_i=0 on J.
These are h-column binary ranks, with exactly 4^h terms, and require no inverse. The same spanning-tuple basis Z(Q)=sum_r T_r product_{j<r}(Q−2^j) gives the entire rank profile. A full-support subspace determines its diagonal because each site has a nonzero coordinate functional and scalar dependence of its two named forms has at most one binary coefficient.

**Disconnected gluing: polynomial product, not rank convolution.** If the quotient is block diagonal, then Z=Z_1 Z_2. For two projected full-support subspaces of ranks a,b, rank r in their direct sum is possible only when ℓ=a+b−r lies in [0,min(a,b)]. The multiplicity is [a choose ℓ]_2 [b choose ℓ]_2 |GL_ℓ(F_2)|: choose the two codimension-ℓ kernels and an isomorphism of their quotients, then take the fiber product. This counts fields with entangled square classes between disconnected blocks, not just composita of a field from each block.

**Checks.** For every symmetric binary B through size 3, with one tripleton and the rest doubletons, compared the formula against direct enumeration of all nonzero site assignments over F_2 and F_4 (74 boards, 8,464 terms). For the all-ones rank-one quotient and twin sizes (2,3), Z(2)=1 and Z(4)=63, giving 10 rank-two fields. For zero quotient with sizes (3,2,2), these are 1 and 2187, giving 364 rank-two fields, as also follows by choosing unused normal directions in the full seven-site board.

Archive splices:
- [OR-feasible affine-flat products](https://github.com/eliottcassidy2000/math/blob/ac67aecd4a692923d0c37281e1e457fff95f47e7/research/nemenyi-gilbreath-or-maximal-affine-flat-count-fibonacci-double-pole.md): maximum-dimensional flats separate, whereas lower-rank fields are glued by a shared quotient.
- [Pollock signed-magnitude CRT banks](https://github.com/eliottcassidy2000/math/blob/ac67aecd4a692923d0c37281e1e457fff95f47e7/research/pollock-zero-crt-half-banks-signed-magnitude-trade.md): replacing local nonlinear-looking choices by literal balance constraints is useful only if signs and row labels are retained.
- [Cyclic C3/C5 two-port decoder](https://github.com/eliottcassidy2000/math/blob/ac67aecd4a692923d0c37281e1e457fff95f47e7/session209/cyclic-port-decoder/PROOF.md): the marked port recovers information invisible to an unmarked quotient. Here the parity port S_i=(n_i mod 2)y_i replaces inversion altogether.
