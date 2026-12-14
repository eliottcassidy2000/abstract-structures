# A one-shift local alias can hide the sharp binary Hermite gap

Use the [two-period CRT construction and one-edge invariance](https://github.com/eliottcassidy2000/math/commit/fea29c621eb9ad6b58446446f1d2ee569b694d93). For coprime odd squarefree s<t let n=st and use slopes 1 and f with f=+1 mod s, f=−1 mod t. Their paired local data agree after a linked E11 shift. Both valuation lattice Gram determinants are n². The first lattice has shortest squared length 2, and the second has shortest squared length

    min(2s²,(s²+t²)/2).

Thus in units of n the second shortest length is min(2/r,(r+1/r)/2), r=t/s>1. It attains its maximum at r=sqrt(3), where the value is 2/sqrt(3).

This is actually the universal upper constant for a rank-two Gram lattice of determinant n². Take a shortest nonzero vector v. It is primitive, so extend it to a basis and subtract a multiple of v from the second vector w so its projection on v has length at most |v|/2. Since |w|≥|v|, its orthogonal height is at least sqrt(3)|v|/2. The area n is therefore at least sqrt(3)|v|²/2. This also bounds the possible shortest-length difference of two linked integral lattices with shortest norm at least 2; our examples approach the bound asymptotically in units of n.

The ratio sqrt(3) is approachable with the required arithmetic. Take arbitrarily large odd primes s (only infinitude is needed). For any fixed epsilon>0 small enough, the interval ((sqrt(3)−epsilon)s,(sqrt(3)+epsilon)s) lies strictly between s and 2s, so t in it is automatically coprime to s. It contains odd squarefree t for all sufficiently large s: among the odd candidates, removing multiples of q² for odd primes q≤sqrt(2s) costs at most interval-length/2 times sum over q of 1/q² plus O(sqrt(s)); the sum is strictly less than one (bound by the sum over all integers from 3 onward). A diagonal choice of epsilon gives a sequence with the desired ratio.

The minimum isogeny degree also tends to infinity, without using the close-block exact formula. In the same [Hom lattice from the source](https://github.com/eliottcassidy2000/math/commit/fea29c621eb9ad6b58446446f1d2ee569b694d93), a nonzero product ab satisfies s|(b−a) and t|(b+a). At least one of the two sums is nonzero, so |a|+|b|≥s and |ab|≥s−1 for nonzero integral a,b. The degree (ab)² is therefore at least (s−1)². Thus the same hidden local collision simultaneously has a diverging isogeny cost and a shortest-vector discrepancy as large as the binary Hermite bound permits asymptotically. These statements are for the specified two-period family and linked chart.
