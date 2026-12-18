# Lucas locks the first leading zero on the dyadic Gray collar

Use the [balanced Gray family](https://github.com/eliottcassidy2000/math/blob/3b1f1fbaf789f2912d6ae606606dfdeefb1bcf6e/research/gilbreath-balanced-collar-maximal-gray-fibers.md) of width 2r+2,
```
(2,4,…,2^r, x, 2^(r+1)−x, 2^r,…,4,2),  x odd.
```
Let ℓ be the number of trailing ones in the binary expansion of r, including ℓ=0 for even r. The first unsigned zero **on the leading edge** occurs no earlier than depth r+2^ℓ. In particular at r=2^k−1 it occurs exactly at the apex 2r+1 for every one of the 2^r Gray states. The same holds on the other edge by reflection.

For t<r, the leading differences only see the geometric progression starting at 2. Each unsigned difference returns its left input, so the leading value is 2. At t≥r, reduce mod 2. The sole odd raw entries have indices r and r+1, counting from zero. Thus the leading parity is one iff exactly one of these two indices is a binary submask of t: expand the t-th difference modulo 2, where subtraction and absolute value become XOR, and factor (1+z)^t into the dyadic binomials. At t=r the odd A entry acts alone. For r+1≤t<r+2^ℓ, write t=r+1+u with 0≤u<2^ℓ−1. The low ℓ bits of r+1 are zero, so r+1 is a submask of t; the low ℓ bits of t are not all one, so r is not. This proves the bound. At the Mersenne widths the guaranteed odd interval ends precisely at the apex, already known to be zero by the palindromic first difference row.

This is a full continuum of hidden integer addresses with the same first-zero time at infinitely many widths. It is not the first zero *anywhere* in the triangle, and it is not a law for actual primes. Multiplying by any common positive wheel scale preserves the first-zero time exactly by homogeneity, even if the parity proof itself is then obscured.
