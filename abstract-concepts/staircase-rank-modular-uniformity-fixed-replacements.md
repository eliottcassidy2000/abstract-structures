# Exact modular uniformity at a fixed replacement count

A uniform state of the opposite-star staircase interval on m rows is a uniform subset of {1,…,m}; the subset size counts replacements and its sum counts distance. This extends the [unconditioned rank clock](https://github.com/eliottcassidy2000/math/blob/69b01ed73a8c51e3bdfca630bf24a4bdc5d26437/research/gauss-opposite-star-staircase-rank-clock.md) using the [fixed-replacement Ferrers projection](https://github.com/eliottcassidy2000/math/blob/699c59957e2895288eed2741d43612fbb555769d/research/euler-opposite-star-uniform-state-staircase-clock.md).

Condition on exactly r replacements. Then distance is exactly uniform mod b if and only if
```
r mod d > m mod d   for every divisor d>1 of b.
```
In particular conditioning can make an odd modulus uniform. For 12 rows and one replacement, the distance is uniform mod every divisor of 12. For a nontrivial example, m=12,r=5 is uniform mod 6 but not mod 4.

At a primitive d-th root ζ, write m=ad+s and r=hd+j, 0≤s,j<d. The Fourier numerator is the coefficient of z^r in ∏_{i=1}^m(1+z ζ^i). Each complete period contributes 1−(−z)^d, so the coefficient is zero if j>s, and otherwise is a nonzero integer binomial times the coefficient of z^j in the final incomplete product. The latter coefficient equals ζ^{j(j+1)/2}∏_{i=1}^j (1−ζ^{s-j+i})/(1−ζ^i), by the elementary finite product recursion splitting off the last factor. All exponents in the fraction lie strictly between 0 and d, so it is nonzero. Since h≤a, the prefactor is also nonzero. Apply the Fourier uniformity test for every character order dividing b. This concerns uniformly sampled states, not path sampling.
