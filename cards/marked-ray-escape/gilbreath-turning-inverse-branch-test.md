# Turning inverse paths: the old boundary determines every legal branch

The [straight-route factorial budget](https://github.com/eliottcassidy2000/math/blob/532ef5bceb0b695b5394d2bacbfc657f02255b18/research/gilbreath_straight_inverse_full_branching_factorial_budget_20261214.md) tests when the full inverse sign count is attained on a straight route. The [marked path code](gilbreath-path-triangular-sibling-code.md) explains why one endpoint is the new variable at each step. Combining them gives an exact saturation test for a specified turning route before counting actual prime realizations.

At stage t≥2, fix the already reconstructed positive top gaps in their physical order, and choose the side for the new gap. The sibling at the next step consists of this new gap and t−1 old gaps, so remove the farthest old gap first. In the resulting old block of length t−1, read its absolute-difference boundary contiguous to the newly added gap. Call the read a_0,...,a_(t−2), in increasing depth. Let v be the prescribed new sibling height. The new outer boundary is x_0,...,x_(t−1) with

    x_(t−1)=v,   x_j = a_j ± x_(j+1)   (j=t−2,...,0).

Recover a positive new gap iff all x_j≥0 and x_0>0. The matrix indices and boundary must be reflected together when the forward route turns. This gives an exact one-dimensional branch recursion; zero driver merges the two choices. Different admissible strings with all drivers positive give different new gaps because the forward boundary from a given gap is deterministic.

For this fixed old block all 2^(t−1) new gaps occur iff

    v>0, and a_j > v + sum_(j<h≤t−2) a_h  for every j.

Proof: algebraically the maximum possible x_(j+1) is the sum of all a_h after j plus v, reached by taking plus throughout the suffix. Then choosing minus at j attains the displayed worst case. A negative value is invalid; zero at j=0 violates positivity; zero at j>0 kills a choice at j−1. Conversely all signs are distinct and valid when all inequalities hold. Stage t=1 has just the new sibling singleton, so requires v>0. Consequently the full triangular inverse multiplicity for an arbitrary fixed route and bill is achieved iff every earlier tape passes the strict test at each extension. No independence between the left-facing and right-facing old arrays is used.

A usable upper bound when full branching fails: if a_j is at most v, the suffix with all plus from the driver down to depth j+1 forces one failure or coalescence. More generally, after only a suffix has been processed, if its positive x_(j+1) is greater than or equal to a_j, at most one **distinct extendible** choice remains at node j (at equality, either zero is forbidden directly or it causes the next signs to coincide). Equivalently in the equality case one may still keep a zero state, but never give it weight two when its next inverse step is taken. This provides a direct enumeration and certificates for arbitrary turns. It does not show a quantitative loss of inverse entropy uniformly over the prime sieve’s cheap bills.
