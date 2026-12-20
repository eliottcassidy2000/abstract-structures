# Logarithmic Hausdorff gauges for the fixed-mass CRT score Cantor set

The [fixed-mass score Cantor set](https://github.com/eliottcassidy2000/abstract-structures/blob/8abc040a7974d84f516e7bde3567031a6d99af72/abstract-concepts/gilbreath-crt-fixed-mass-score-cantor-set.md) has dimension zero. Using [Riemann's second-or-third choice](https://github.com/eliottcassidy2000/abstract-structures/blob/7ee31dcd38d292e04828481cf238abc1954fbd4b/abstract-concepts/gilbreath-crt-mass-fiber-logarithmic-resolution.md) gives a stronger measure statement for the raw score, not only a covering count. Put h_s(r)=[log(1/r)]^(−s) for small r. Then
```
Hausdorff measure in gauge h₁ is positive;
Hausdorff measure in gauge h_(log 2/log(4/3)) is finite.
```
The exact logarithmic Hausdorff exponent between these bounds is not identified.

Use the second or third largest eligible reciprocal at each node. For small enough residual t, each choice leaves residual between c t² and C t^(4/3). The upper bound comes from the consecutive cube intervals; the lower uses the intervening first eligible reciprocal, its gap of at least two in even shifted denominators, and the fact that all three reciprocals are comparable to t. Uniformly along every branch, iterating gives
```
exp(−B·2ⁿ) ≤ t_n ≤ exp(−A·(4/3)ⁿ)
```
for positive A,B depending on the initial mass and cutoff. The binary mass construction still fixes every branch's total mass.

Two distinct length-n cylinders split at a node with residual t_j for j<n. By the [quantitative score ordering](https://github.com/eliottcassidy2000/abstract-structures/blob/9b25c90328b35e6790141ee8c937073f28d83eaa/abstract-concepts/gilbreath-crt-spaced-trades-cannot-reverse.md), the score gap across that split is at least a constant times t_j³: the larger leading reciprocal is comparable to t_j; the collapsed pair difference is at least a constant times its cube; the neglected higher terms are smaller. The normalization by the positive first background product is uniformly harmless because the eligible shared backgrounds have bounded total mass and bounded small weights. Hence different length-n cylinders are separated by at least exp(−B'2ⁿ) for one B'>0. On the other side, their diameters are at most A' exp(−A(4/3)ⁿ) by the fixed-mass score bound.

Push the fair Bernoulli measure on the branch bits to the score set. An interval shorter than exp(−B'2ⁿ) meets at most one length-n cylinder, so its measure is at most 2⁻ⁿ. Choosing the largest such n gives measure at most a constant times 1/log(1/r) for interval length r. Summing this bound over arbitrary small covers proves positive h₁-Hausdorff measure. For the upper statement use the 2ⁿ cylinder covers: 2ⁿ h_s(A' exp(−A(4/3)ⁿ)) stays bounded at s=log 2/log(4/3). As usual, smaller s then gives infinite measure below 1 and larger s gives zero above the upper exponent.

The shape reflects a lower lattice gap and an upper short-prime-interval bound, not a theorem about the optimizer set or the whole fixed-mass fiber.
