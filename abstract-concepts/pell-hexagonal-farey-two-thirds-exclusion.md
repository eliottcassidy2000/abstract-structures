# The square and hexagonal Pell ladders disagree on at least two thirds of the rungs

Let R_j+S_j√2=(3+2√2)^j. These are the primitive [snapped Gauss octant chords](https://github.com/eliottcassidy2000/math/blob/d928023fbfe7e53a33c2b85615c899f39cd79278/research/littlewood-pell-octant-chord-young-cap-chan-pak-144.md), with corresponding valuation-two Collatz drop size S_j². The [hexagonal Farey square-sum criterion](https://github.com/eliottcassidy2000/math/blob/dbb4448e679c66160c557e70c3455cbb6e18b4a3/research/cauchy-first-25-hexagonal-farey-square-sum-quartic-test.md) needs S_j⁴−3 to be a sum of two squares if S_j² is the total of two determinant-one hexagonal ray norms. That condition fails on **every even j and every multiple of three**.

For even j, multiplication by the Pell unit gives S_{j+2}≡2S_j mod 3, so 3 divides S_j. Hence the valuation of S_j⁴−3 at 3 is exactly one.

For odd multiples of three, write j=3+6t. Modulo 121 the Pell unit's third power has coordinates (99,70), and its sixth power has coordinates (−1,66). Thus R_j remains zero mod 11 and S_j changes sign mod 121 on each increment by six: the term 66R_j vanishes mod 121. Directly 70⁴−3≡88 mod 121, so throughout these progressions the valuation at 11 is exactly one.

A prime congruent to 3 mod 4 dividing a sum of two squares has even valuation in it. This excludes the four residue classes 0,2,3,4 mod 6. It does not show that either remaining class survives, only that the success density is at most one third. Rung 1 has S_1=2 and hexagonal label pair (1,3); the 144 rung has S_2=12 and is excluded. The exact quadratic norm-one condition for a square-lattice endpoint does not transport to an independently marked hexagonal Farey basis.
