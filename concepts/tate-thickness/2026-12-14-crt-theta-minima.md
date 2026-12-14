# One linked edge shift can hide exponentially many different shortest cycles

Take the [exact local rank-one shift rule](https://github.com/eliottcassidy2000/math/commit/0b5a1e3b522a52d142e00d04482294fe9421da53) as input. Let c be a product of r≥2 distinct odd primes, a0=floor(c/4), and D=c a0−1. For each solution b²≡1 mod c choose its representative 1≤b≤(c−1)/2 up to a single global sign. There are exactly 2^(r−1) of these. Put
```
a_b = a0 + (b²−1)/c,
M_b = [[a_b,b],[b,c]].
```
All determinants are D. They give the same linked (M,M+E11) data at every coefficient prime, because at each prime dividing c every b is independently a sign. Yet the positive integral quadratic forms are pairwise nonisometric even without the link. Their shortest nonzero squared lengths are the distinct integers a_b.

To prove the last assertion, a vector with second coordinate zero has least positive norm a_b. Completing the square gives norm at least D/a_b for any vector with second coordinate nonzero. Since b≤(c−1)/2,
a_b≤a0+c/4−1/2−3/(4c)≤c/2−1/2.
Also a0≥(c−3)/4. Thus D≥c(c−3)/4−1; this coarse bound alone is not needed when c≡3 mod 4: in that case a_b≤c/2−5/4, and for c≡1 mod 4 we have a_b≤c/2−3/4. In either case D>a_b² for c≥15, by direct substitution. The inequality is strict and a_b increases with b.

The displayed basis is not asserted to give positive theta edge lengths for every b. The linked chart is tied to this basis; the theorem is about linked forms, with distinct shortest integral lengths.
