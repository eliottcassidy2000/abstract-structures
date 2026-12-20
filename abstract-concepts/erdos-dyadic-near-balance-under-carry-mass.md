# Near balance is more likely under carry mass than under fair words

This is for the four-label omission-host reference law, in the named (0,1) start, not the unrestricted Erdős problems. [Euclid's suffix test](https://github.com/eliottcassidy2000/abstract-structures/blob/976bf8553fe795eebeb0e8d087e544d846ec6c85/abstract-concepts/erdos-dyadic-seam-near-balance-exponent.md) gives fair-word exponent log(2)/log(3/2). Under the actual marked prefix-mass distribution the exponent is instead log(4/3)/log(3/2).

In the [three-state compression](https://github.com/eliottcassidy2000/math/blob/55bcd2cf55fc1fa25b2596aa296ce33248ab2a01/research/erdos-omission-four-label-all-order-symmetry-compression.md), a prefix has row x=(u,v,w) and terminal mass proportional to 3u+2v+w. Conditional on any such prefix, the exact probability of reading BA^jB next, for j≥1, is

    [(52/3)(u+w)6^j + 12v4^j] / [8^(j+2)(3u+2v+w)].

Indeed A:(u,v,w)↦(4u,6v,v), B:(u,v,w)↦(v,4(u+w),4u); apply B, j copies of A, B, then the terminal column. The starting row (0,4,4) and every successor satisfy v>0, 0≤u/v≤3/2, 0≤w/v≤1 and (u+w)/v≥1/6. Hence the probability is uniformly comparable to (3/4)^j. Averaging over the earlier prefix gives the same bounds for the suffix event. The suffixes are disjoint since the terminal run of repeats has a unique length. On the suffix, Euclid's test bounds D above and below by constants times (2/3)^j; every 0<D<2/5 has one of these suffixes. Summing the geometric upper tail and selecting a single suffix for the lower bound gives

    P_carry(0<D≤ε) ≍ ε^[log(4/3)/log(3/2)],
    9(2/3)^(L−2) ≤ ε < 2/5.

No independence of the carry bits is used. The result excludes exact zero, and the window accounts for the finite length L. The fixed-depth prefix-mass weights of the exact zeros are in the [companion note](https://github.com/eliottcassidy2000/abstract-structures/blob/2ca82a83a79419d8bcc2de3063882a8c5e1f55ad/abstract-concepts/erdos-balanced-dyadic-seams-weighted-and-counting-limits.md).
