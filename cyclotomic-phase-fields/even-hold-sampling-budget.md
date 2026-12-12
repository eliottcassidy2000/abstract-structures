# Recover a bounded heat signature from B−1 exact hold derivatives

In the [zero-hold derivative model](https://github.com/eliottcassidy2000/math/commit/4d8e83a903d71d94a629e0b9f0bf173b12062ea7), suppose the visible fixed mass of each candidate is at most the integer B. Then the values L(1),…,L(B−1) determine the reduced signature. Take L(0)=0 for free from the derivative formula. This halves the elementary 2B recurrence budget by keeping the sign pairing of the Fourier modes.

Each positive reduced conductor k costs at least k visible sites. Its function is even and k-periodic, hence spanned by the constant and the (k−1)/2 cosine modes cos(2πas/k), 1≤a≤(k−1)/2. For two nonempty candidate signatures with conductor sets K and K′, the union of their nonconstant signed modes has size at most
```
Σ_(k∈K) (k−1)/2 + Σ_(k∈K′) (k−1)/2 ≤ B−1.
```
If one candidate is empty the bound is stronger; if both are empty there is nothing to recover. Coincident reduced frequencies count only once. Thus their difference has at most B distinct modes including the constant. For each mode put x=cos(2πa/k), choosing the representative angle in [0,π]. These x are distinct. The samples at s=0,…,B−1 evaluate the Chebyshev polynomials T_s at these nodes. The first as many rows as there are nodes are invertible: the degrees rise consecutively from zero, so the determinant is a nonzero Vandermonde times the leading coefficients. Hence equality at the sampled s forces equality for every s. The linked primitive block inverse recovers the full reduced signature.

This is an exact uniqueness result, not a claim of optimality, stable inversion, or recovery of original fixed block sizes collapsed by the common filter. It requires the normalized derivative sequence on the marked axis, not raw unnormalized experimental samples.
