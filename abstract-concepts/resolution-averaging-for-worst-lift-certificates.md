# Averaging resolutions instead of averaging time

**Object.** On the b-adic digit tree with uniform product law m, let P choose a prefix-preserving isometry E⁻¹ with probability a<1, otherwise a similarity onto a first-digit cell, contracting by 1/b. Here the maps are bijections onto their indicated images, affine on the b-adic integers with unit residual slope. Suppose every cell has a positive branch probability. Write L for the action on densities and f_j for the stationary density on depth j cylinders. Shared draws couple at depth j after j contractions.

**Move.** For Uv=v∘E, the isometric term uses j+1 input digits when reading at depth j+1. Every contracting term uses only j. Thus f_{j+1}=a U f_{j+1}+(L−aU) f_j and

    (L−I) Σ_{j<N} f_j = (I−aU)(f_N−1).

The finite sum uses only N−1 digits. If stationary cylinder ratios are bounded by R, its own ratio is ≤R and its relative residual is ≤(1+a)(R−1)/N. No rate for convergence of individual densities is assumed. Conversely, normalized positive finite-depth v with Lv≤(1+δ)v differ from stationarity at fixed depth j by at most jδ/(1−a) in total variation: use the measure inequality to bound one-step variation and sum the coupling tail. Hence the best limiting ratio is the supremum of the actual cylinder ratios.

**Failure case.** [Alternating Grundy returns](https://github.com/eliottcassidy2000/each-problem/commit/857603640f9b1cc6e17bf643e15cf2fddc1814bc) have a=27/64. Even if their ratios prove bounded, [no single finite depth](https://github.com/eliottcassidy2000/each-problem/commit/cd2056438b71440476caab0918ad032bdae0ac50) works with zero residual. The relevant profile is the return-time density, not the [individual-step law](https://github.com/eliottcassidy2000/each-problem/commit/f71e273f389eedab624bb1293a68dd4a34463bef). The telescoping argument also fails unchanged for a mixture of different digit losses: then the terms need separate shifts.

**Test.** Seek summability of positive increments of log max f_j and of −log min f_j; these telescope and exactly test bounded ratios. Small mean variation between levels by itself does not suffice: a sparse nested chain can have large density while its mass shrinks.
