# Prime indices plus prime residues: an affine blocking test

**Object.** The named pair (prime residue p_n mod q, address n mod q), not an unmarked residue multiset.

**Operation.** Test that an anchored model T_n=3+A(p_n−3)+B(n−1) never vanishes mod prime q>3 at marked addresses. Naming the index retains the coefficient B. Every competing coefficient pair vanishes on an affine line avoiding the anchor; the original prime coordinate has no zeros at permitted marks.

**Exact witness.** A sharp minimum 2q−3 marks forces (A,B) to (0,0) or (1,0). Add the anchor and one forbidden-residue point to reach the planar blocking bound. Conversely take the punctured vertical line at the anchor and one point on each other nonzero vertical. Shiu realizes each chosen address/residue pair arbitrarily late. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/d9c6bbf01e1dcd6efc2675813a176e576eb6ef7a/research/gilbreath_affine_fiber_prime_wheel_blocking_number.md).

**What is lost.** A fixed wheel does not distinguish all integer lifts of the surviving classes; bounded coefficients or arbitrarily many moduli do. The positivity-growth hypothesis is needed to interpret prime labels as nonzero mod q at late indices. The unrestricted prime-gap fold need not stay in the affine family.

**Next test.** Study how the minimum actual-prefix cutoff compares with the first cross-shaped certificate, or isolate a specific nonlinear sign-fiber branch whose candidate set has useful algebraic dimension.
