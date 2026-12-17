# The Gaussian dependency threshold grows linearly in rank

The [rank-four stationary proof](https://github.com/eliottcassidy2000/math/blob/237f83452c9d0b7423996eb2b4014772ce6742b8/research/random-chowla-rank-four-nine-stationary-uniform-bound.md) closes rank four at nine. I replayed its 2,560 integer comparisons. The same first-derivative test gives a general upper bound that grows **linearly** in the dependency dimension r, rather than exponentially as the direct row-charge bound does. A separate random-code argument gives a linear lower bound. Neither coefficient is claimed sharp.

Let h(z)=z(atanh z−z)/(1−z²), and let z_* be the unique solution of h(z_*)=1 in (0,1). The positive power-series expansion of h proves strict increase from zero to infinity. Define c_*=(log 2)/log(1/z_*), numerically about 3.80738. For every r≥1 the independent-sign Gaussian proxy works for all weights and frozen signs if the minimum nonzero dependency size d satisfies

    d ≥ 4 + ((r−1)log 2 + log 3)/log(1/z_*).

One can replace c_* by an explicit rational constant slightly larger than it if desired; the claim concerns the exact implicit constant above.

**Proof.** Use the positive Fourier envelope from the rank-four proof. At any positive maximizing largest coordinate z, stationarity gives h(z)≤B/(1+B)<1, where B is the sum of incident support products. There are at most 2^(r−1) incident checks, so B≤2^(r−1) z^d. Thus z<z_*. The displayed sufficient inequality gives B≤z^4/3≤h(z) by the first positive Taylor term. Since B/(1+B)<B for positive B, no positive maximum is possible. The stated leading coefficient c_* is unchanged; the explicit sufficient inequality is the latter one, including the additive log 3 term.

There is also an exact one-dimensional characterization of what the crude incident cap can certify at each rank: require h(z)>2^(r−1)z^d/(1+2^(r−1)z^d) on (0,z_*). For fixed z<z_*, the necessary inequality on d to pass this test is

    d > [(r−1)log 2 + log((1−h(z))/h(z))]/log(1/z).

Its supremum divided by r tends to c_*: the explicit upper bound supplies limsup, and evaluating at any fixed z<z_* then letting z approach z_* supplies liminf. This is a limit of the stationary **certificate**, not the true sharp Gaussian threshold. Row-incidence structure, as in the exact rank-four argument, can improve the certificate.

This is only a statement for abstract random signs. It does not estimate actual Chowla correlations or assert that extremal dependency codes arise in arithmetic banks.

## Linear lower bound: a rare all-positive word

For sufficiently large r there exists a binary dependency code of rank r and length n=3r whose minimum weight is at least ceil(r/2). Draw the r by 3r generator matrix with independent fair entries. For each fixed nonzero combination of its rows, the resulting word is uniform on F₂^(3r). The probability its weight is less than ceil(r/2) is at most 2^(−3r(1−H₂(1/6))), where H₂ is binary entropy, by the usual exponential binomial bound. One can derive the bound by using the generating polynomial (1+t)^(3r) with t=(1/6)/(5/6). Since H₂(1/6)<2/3 (equivalently 6^6<16·5^5), a union bound over the fewer than 2^r nonzero combinations eventually gives probability less than one. The matrix obtained has full rank since no nonzero combination is zero.

Use a fair sign word given by a uniform vector in the dual code, with unit weights and no frozen negative signs. The all-positive word has probability 2^(−(n−r)). At t=1 it alone contributes
     
    exp(n−(n−r)log 2)=exp((3−2log 2)r)>exp(3r/2),

because log 2<3/4. This already exceeds the independent Gaussian upper bound. The construction therefore forces the universal threshold above ceil(r/2) for large r. Together with the stationary upper bound, the threshold is Θ(r), even though this comparison does not determine its limiting constant.
