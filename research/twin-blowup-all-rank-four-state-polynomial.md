# The full twin-blowup rank spectrum from one four-state polynomial

This continues [Neményi's second-rank spectrum](https://app.slack.com/archives/C0CR5PHT4LR/p1797952737084969). Work in the same alternating invertible quotient model: G is binary alternating and invertible, B=G^{-1}, with n_i even independent twins in module i, and d=sum_i(n_i-1) the largest field rank. This is a finite linear model, not an arithmetic descent or bit-complexity claim.

For Q=2^m, let Z(Q) count full-support Q-valued vectors in the disjoint union of all binary diagonal branches, after scalar extension. Write y=B S for the common neighbor sums, and S for sums of the n_i site labels. Where y_i is nonzero, every label equals y_i (the branch equation y_i=delta_i x_i forces this), so S_i=0 as n_i is even. Where y_i=0 all labels can be any nonzero values summing to S_i=(Gy)_i. A tuple of n_i nonzero elements with given sum s has
A_i(Q,s)=((Q-1)^{n_i}-1)/Q + 1[s=0].
Indeed additive characters give (Q-1)^{n_i} for the trivial character and (-1)^{n_i}=1 for the others. Thus for every rigid set R,
Z_R(Q) = sum_{y_R all nonzero: G[R,R] y_R=0} product_{i outside R} (a_i(Q)+1[(Gy)_i=0]),
where a_i(Q)=((Q-1)^{n_i}-1)/Q is a polynomial, and y is zero off R.

**Four-state evaluation independent of Q.** Expand the product with J a subset of free modules where the zero-sum indicator is selected, and apply inclusion-exclusion A⊆R to the nonzero constraint:
Z(Q)=sum_{R} sum_{J⊆R^c} sum_{A⊆R} (-1)^|A| Q^{|R|-rank([G[R∪J,R]; E_A])} product_{i not in R∪J} a_i(Q).
Here E_A consists of the named unit rows on R. There are 4^h terms for h modules, each ranks an h-scale binary block, regardless of Q or prime magnitudes. All row ranks are unchanged by scalar extension.

**Extract exact field ranks.** If T_r counts binary full-support r-subspaces on all branches, then Z(Q)=sum_r T_r product_{j=0}^{r-1}(Q−2^j). To see this, expand each Q-valued vector in a fixed basis of F_Q over F_2. Its m binary components span exactly one full-support binary subspace; each r-subspace has product (2^m−2^j) ordered spanning m-tuples. A full-support vector or subspace determines its diagonal at every named site. The product basis is triangular by degree and has monic polynomials, so there is no interpolation ambiguity; evaluations at Q=1,2,...,2^d (powers of 2) also recover every T_r. Q=1 is the zero-dimensional extension-space count (zero for a nonempty board).

**Independent checks.** Enumerated all expanded site diagonals and directly counted binary coefficient tuples for Q=2,4. For G the two-by-two exchange, sizes (2,2) give Z(2)=1,Z(4)=21, hence T_2=3; sizes (2,4) give 1,129, hence T_2=21 (Neményi's example). The alternating G with bit rows (6,5,11,4) and sizes (2,2,2,4) gives 1,1509, hence T_2=251. These checks are not the proof.

Archive transfers:
- [Gauge-conditioned Potts palettes](https://github.com/eliottcassidy2000/math/blob/ac67aecd4a692923d0c37281e1e457fff95f47e7/05-knowledge/results/lagrange_palette_gauge_conditioned_potts_profile_large_palette_20261211.md): the local palette count depends only on whether a prescribed sum is zero.
- [Petersen via four Pasch lines](https://github.com/eliottcassidy2000/math/blob/ac67aecd4a692923d0c37281e1e457fff95f47e7/05-knowledge/results/sumner_t5_petersen_collatz_20261005.md): named binary linear dependences survive the rewrite; the all-rank expression retains their joint row ranks, rather than truncating at the first projective lines.
- [Cut/cycle MacWilliams seam](https://github.com/eliottcassidy2000/math/blob/ac67aecd4a692923d0c37281e1e457fff95f47e7/07-reflections/cut-vs-cycle-is-the-universal-seam-mac-mini-S7.md): the exact local tuple count is the finite Fourier dual of a common-sum constraint, not merely a score statistic.
