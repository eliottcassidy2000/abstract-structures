# One linked edge shift can hide exponentially many different shortest cycles

Take the [exact local rank-one shift rule](https://github.com/eliottcassidy2000/math/commit/0b5a1e3b522a52d142e00d04482294fe9421da53) as input. Let c be a product of r≥2 distinct odd primes, a0=ceil(c/4), and D=c a0−1. For each solution b²≡1 mod c choose its representative 1≤b≤(c−1)/2 up to a single global sign. There are exactly 2^(r−1) of these. Put
```
a_b = a0 + (b²−1)/c,
M_b = [[a_b,b],[b,c]].
```
All determinants are D. They give the same linked (M,M+E11) data at every coefficient prime, because at each prime dividing c every b is independently a sign. Yet the positive integral quadratic forms are pairwise nonisometric even without the link. Their shortest nonzero squared lengths are the distinct integers a_b.

The displayed forms actually give positive integral theta lengths (a_b−b,c−b,b). Indeed D/c=a0−1/c>c/4≥b(c−b)/c, so a_b−b>0. The other two lengths are positive by construction.

To prove the shortest-length assertion, write the norm as c(y+bx/c)^2+(D/c)x². For x=±1 the nearest integer y to −bx/c is zero, so the minimum is a_b. For x=0 and y≠0 the norm is at least c. For |x|≥2 the norm is at least 4D/c>c. Finally a_b<c because a0≤(c+3)/4 and b<c/2. Thus the shortest integral length is a_b, attained by the first coordinate vector; in the theta graph this is the shortest cycle as well, since a_b<c and a_b<(a_b−b)+(c−b) by 2b<c. The strict increase in b proves that all these integral lengths differ. In contrast, every local linked comparison sees only independently rescalable signs.
