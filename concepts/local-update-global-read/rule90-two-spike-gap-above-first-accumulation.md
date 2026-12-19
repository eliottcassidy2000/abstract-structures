# First two-spike Rule 90 rate above 3/2: separations and finite correction

In the two-spike model of [exact overlap budgets](https://github.com/eliottcassidy2000/math/blob/3ae3a02d62c1657128bb51de141ef05c976a48e5/research/euler-rule90-two-spike-exact-overlap-budget.md), let m>0 be the compressed separation (physical separation 2m), and let A(m)=lim_k I_m(k)/3^k. Then the leading retag rate is L(m)=2−2A(m). The exact classification in this slice is:

- L(m)<3/2 iff the odd part of m is 1 or 2^j±1 for j≥1.
- There is no rate in [3/2,43/27). The first rate above 3/2 is 43/27, attained exactly at odd parts 11 and 13.
- Despite their identical leading rates, the exact costs at m=11 and m=13 are (43/27)3^k+19 and (43/27)3^k+25, respectively, for k≥4. At their dyadic dilates 2^s m the corrections are multiplied by 3^s and k≥4+s.

This classifies two-spike equality and distinguishes finite costs; [the concurrent all-seed result](https://github.com/eliottcassidy2000/math/blob/3904e1f5b569d533b53b654c82d782fa9c72175d/research/shannon-rule90-retag-gap-above-first-accumulation.md) is broader on the gap itself. Neither claim bounds the actual prime wall.

In each bit of the two spatial submasks and the row index, spatial difference 0 has three realizations and ±1 have one each. Splitting off the lowest bit therefore gives
A(2m)=A(m), A(2m+1)=(A(m)+A(m+1))/3, A(0)=1.
The second formula at m=0 fixes A(1)=1/2. For odd m≥3 the two arguments on the right are positive, proving inductively that A≤1/2, equality only at powers of two. The first nonpower ceiling is 1/3, at odd part 3 only: this needs adjacent powers of two. The next ceiling is 5/18, at odd parts 5,7 only: a pair attaining this must have one power of two and one thrice a power of two, adjacent only at 2,3 or 3,4. These two ceiling statements follow by induction in the same recurrence.

If an odd m>1 has a power of two among the two neighboring arguments, then m=2^j±1; peeling toward smaller j gives A=1/4+1/(4·3^h) for some nonnegative h. Conversely if neither is a power of two, their odd parts cannot both be 3, since two multiples of 3 are not adjacent. The sum is at most 1/3+5/18, and A≤11/54. Equality requires adjacent integers of odd parts 3 and 5 or 7. One must be odd, so the only pairs are 5,6 and 6,7. Hence m=11 or 13 before dyadic dilation. For the finite corrections multiply the bit matrices from the cited exact overlap formula: the terminal pairs are (u,v)=(7,19) for 11 and (4,25) for 13, with coefficient 2−(2u+v)/81 and constant v. The equality classification and gaps were also checked with the two-state matrices through m=65,535.
