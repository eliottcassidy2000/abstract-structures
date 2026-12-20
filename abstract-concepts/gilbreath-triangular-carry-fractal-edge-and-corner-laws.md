# The tilted carry fractal has three equal edges and three equal corners

Start from [the backward tilted carry measure](https://github.com/eliottcassidy2000/math/blob/cfd7b199ddde9e83f72ea62b818c5a15ee5e12b8/research/gauss-gilbreath-carry-budget-spatial-fractal-law.md) at subcritical precision. In Pascal coordinates write i+j+m=2^k−1 with i,j,m nonnegative. The valuation of binom(i+j,i) equals
```
 popcount(i)+popcount(j)+popcount(m)−k.
```
Indeed popcount(m)=k−popcount(i+j). Thus the full closed triangle has exact permutation symmetry in its three barycentric coordinates, value by value, not just in its total count. The actual fold board drops the row m=0. This deletes only 2^k valuation-zero positions and is negligible in the subcritical fixed-ratio spatial limit. The limiting tilted measure consequently retains all three reflections and 120-degree rotations in an equilateral embedding.

Let λ be the dominant eigenvalue of T(z)=[[3,z],[1,3z]], 0<z<1. For the limiting barycentric coordinates X,Y,Z, the mass of *any* dyadic edge strip, e.g. X<2^(−r), is exactly
```
 ((2^r)+(λ−3)(2^r−z^r)/(2−z)) / λ^r .
```
The mass of a dyadic corner square, e.g. X,Y<2^(−r), is exactly **(λ−2)/λ^r** for r≥1. Hence the edge exponent is log₂(λ/2), while the corner exponent is log₂λ: the two differ by exactly one throughout the interpolation from Sierpiński to area. These are boundary exponents, not the almost-sure dimension of the measure.

For the proof, fixing the next high bit of X to zero restricts the forward carry matrix to B=[[2,0],[1,z]]. Fixing both high bits to zero restricts it to E=[[1,0],[1,0]], with E^r=E. If ℓ is the positive left Perron vector of T, the backward prefix formula gives the corresponding masses as (ℓ B^r)_0/(ℓ_0 λ^r) and (ℓ E^r)_0/(ℓ_0 λ^r). Since ℓ_1/ℓ_0=λ−3, the displayed formulas follow. This identifies a real triangular symmetry, not a statement about the values of the folds observed on primes.
