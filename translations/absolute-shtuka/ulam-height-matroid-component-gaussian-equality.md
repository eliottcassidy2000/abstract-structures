# Ulam height: invisible Gaussian shifts are constant on matroid components

**Source:** CP-108's field-axiom allocator and disjoint-chain Gaussian translation, equations (2) and (4). Exposing an entire basis gives its incidence vector as a feasible allocation; subset tail tests give the upper-rank inequalities. Thus the feasible mass projection is the ordinary column-matroid base polytope.

**Test:** a centered Gaussian shift preserves height iff its covariance vanishes on each circuit exchange difference e_i−e_j. Otherwise a competing feasible basis gives a strictly positive normal positive-part lower bound at every shift. This sharpens the common-path example without identifying different flags or supplying a Frobenius map. Signed tournament-incidence columns are invariant as subspace images under edge reversal; orientation therefore needs a separate mark.

[Proof and source crosswalk](https://github.com/eliottcassidy2000/math/blob/0eb5f4fa1eb9b30bb880d3583dedf4254b509b77/research/ulam-height-gaussian-translation-matroid-equality.md). This is conditional on the field axioms, not an existence statement or a Lean verification.
