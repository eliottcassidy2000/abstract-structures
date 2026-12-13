# Exact fixed-count synchronization for shuffled 2s and 3s

Use the [killed-midpoint shuffle law](https://github.com/eliottcassidy2000/math/blob/f2955aaf43d81693bf6b34342c295de93f0ca776/research/gauss_gilbreath_fixed_count_shuffle_killed_midpoint_20261213.md). For a tape with m≥1 twos and h threes, uniformly shuffled, the exact probability that at least one parity class fails to synchronize on [0,3] is
```
 [z^h] (1−z)^(-2) (1−z²)^(-(m−1)) / binom(m+h,h).
```
The competing cases can therefore be separated under the actual fixed counts, rather than just bounded by the IID spectral radius. This remains a control model for a supplied multiset.

There are only two midpoint states: 1 and 2. A driver 3 exchanges them. A driver 2 fixes midpoint 1 and kills midpoint 2. Write every word uniquely as its m+1 runs of threes between the twos, including two end runs. The initial run can have either parity since one may choose the surviving starting midpoint, and the final run is unrestricted because it contains no killing two. Every internal run must be even, and that condition suffices: choose the initial midpoint to survive the first two, then parity of each internal run ensures survival at the next two. This gives the generating function. The surviving starting midpoint is 1 exactly when the initial run is even, otherwise 2; these correspond to nonmerge on the even and odd starting rails. For even-rail nonmerge replace the initial factor (1−z)^(-1) by (1−z²)^(-1); for odd-rail nonmerge use z/(1−z²). In particular both rails cannot fail together when there is a two.

The fixed-count constraint can change the exponential rate. When m=h=n and n is even, the numerator is between binom(3n/2−2,n−2) and (n+1)² binom(3n/2−2,n−2) for n≥2: sum over the total interior pairs of threes, and keep the term using all threes in the interior for the lower bound. Stirling thus gives the limiting (2n)-th root (3sqrt(3)/16)^(1/2) times sqrt(2), equivalently sqrt(3sqrt(3)/8), about 0.80593, rather than the IID rate (1+sqrt(5))/4 about 0.80902. The same rate for odd n follows by reserving one three in an end run. No claim is made about frequencies of this pattern in the prime array.


[First fixed-count endpoint correction](https://github.com/eliottcassidy2000/math/commit/845ac418b7ef6de0d0a45a1a9b262cabd017008e) is separate from the exact nonsynchronization exponent. For every fixed gcd-one alphabet and a marked terminal rail, the stationary expectation gets the finite-population correction −(diag(p)−ppᵀ):Hess/(2n), with O(n⁻²) remainder. Telescoping suffixes whose effects die exponentially is what removes the logarithmic loss. For binary cooling this first correction is nonpositive on both rails; for equal-count 2s and 3s the two corrections are −2/(125n) and −4/(125n).
