# The consecutive-power obstruction also controls growing degree

The [marked center formula](one-unmatched-slot-consecutive-powers.md) excludes all sufficiently long progressions in every fixed degree. In fact no rational progression of the indicated shape balances when k≥3 and k²≤5m(m+1), so the exponent can grow linearly with the number m of reflected pairs. In particular the user's diagonal family with k vs k−1 terms cannot be made out of consecutive equally spaced bases at any k≥3: it has m=k−1, which automatically satisfies this bound. This is not an obstruction to choosing positions independently, as the cubic and quartic witnesses show.

Let A=m(m+1), c=(k−1)(k−2)/(12k), x the positive normalized root, and δ=x−kA. The r=3 contribution to δ is c(kA/x)². The higher contributions are nonnegative and, evaluated at x≥kA, total at most c/[20(m+1)²−1] by the ratio estimate in the linked proof. Thus δ≤(80/79)c<2c. Since 1−(1+t)^−2≤2t for t≥0,
```
|δ−c| ≤ 2cδ/(kA) + c/[20(m+1)^2−1]
       < k/(36A) + k/(228A)
       < k/(30A).
```
Here c≤k/12 and 20(m+1)²−1≥19A. The number c is (k−3)/12+1/(6k). Its distance to the nearest integer is at least 1/(6k): when (k−3)/12 is integral this holds directly, and otherwise the distance is at least 1/12−1/(6k) for k≥4. Thus k²≤5A ensures |δ−c|<1/(6k), which excludes integral x. The signed balance polynomial is monic integral, so it excludes rational x as well.

A geometric moral: the main paired moment scales with kA and can be removed by an integral translation; the cubic moment leaves an offset that stays off the lattice by an amount of order at least 1/k. Controlling the entire higher-moment tail, rather than fitting a single observed power, is what makes this growing-dimensional exclusion possible.
