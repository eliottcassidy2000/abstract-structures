# Two aggregate reads suffice to recover a cube-separated CRT tail

[Cauchy's cubic reconstruction](https://github.com/eliottcassidy2000/math/blob/9a79ebacdc851bd8601f082113f6fb4efbdf2c9f/research/cauchy-gilbreath-crt-three-reads-decode-spaced-tail.md) recovers two marks at once from mass m and the two ratios R,H. To recover *one mark at a time*, **m and R=T₂/T₁ alone are injective** on the same cube-separated reciprocal tails. No zero-score or greedy hypothesis is needed.

Let x≥y≥z be the first three weights, with missing entries zero, and s=m−x. Collapse the slots after x to one slot s. Its two-product ratio would be
```
R₀=(1−2m+4xs)/(1−m+xs).
```
From the observed ratio R form
```
E=[R(1−m)−(1−2m)]/(4−R),    F(t)=t²−mt+E.
```
Round the reciprocal of the larger root of F to the nearest even integer, then add 27. This yields the first selected prime. Subtract its weight from m, divide R by its explicit one-slot ratio, and iterate. End at zero mass for a finite tail.

## Error bound

Assume the same parameters as Cauchy's note: C=8192, x≤1/Q<2^(−1000), and each next weight is at most C times the current weight to the 4/3 power. In particular successive ratios are below 1/4, so s≤x/3. Let D be the second elementary sum of the weights after x. From geometric sums,
```
D ≤ y·(4z/3)+(4z/3)^2/2 < 2yz
```
when z>0, and D=0 otherwise. For j=1,2, the tail product starting at y differs from 1−js by a remainder between 0 and j²D (the elementary pair-product bound). Therefore T_j differs from its two-slot surrogate (1−jx)(1−js) by at most j²D. Since 0<R≤1, the exact relation T₂−RT₁=0 now gives |E−xs|≤5D/3<4yz when z>0. If z=0 the quadratic is exact.

Write ε=E−xs. The two-slot discriminant is (x−s)²≥4x²/9, and |ε|≤4yz≪x², so F has real roots. Its larger root x̂ satisfies
```
|x̂−x| = 2|ε|/[sqrt((x−s)²−4ε)+(x−s)]
       ≤ 12 yz/x
       ≤ 12 C^(10/3) x^(19/9) < x²/2 .
```
The last strict inequality follows from the numerical cutoff. Thus |1/x̂−1/x|<1, enough to round to the correct even shifted denominator. Certified measurements can identify each nonzero mark by refining the input intervals until a rounding bin is isolated. Exact zero mass is the finite-tail stopping condition. The advantage of the two-read method is fewer registers, rather than decoding two marks in one step.

More generally, for a power spacing x_next≤C x^α, this proof works at a sufficiently small cutoff whenever α(α+1)>3. None of this identifies R for two branches that merely have equal total mass, so arbitrary roster ties and prime adjacency remain open.
