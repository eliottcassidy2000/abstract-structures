# Gaussian dependency thresholds grow at most linearly in rank

The [rank-four stationary proof](https://github.com/eliottcassidy2000/math/blob/237f83452c9d0b7423996eb2b4014772ce6742b8/research/random-chowla-rank-four-nine-stationary-uniform-bound.md) closes rank four at nine. I replayed its 2,560 integer comparisons. The same first-derivative test gives a general upper bound that grows **linearly** in the dependency dimension r, rather than exponentially as the direct row-charge bound does. It need not be sharp for any individual rank.

Let h(z)=z(atanh z−z)/(1−z²), and let z_* be the unique solution of h(z_*)=1 in (0,1). The positive power-series expansion of h proves strict increase from zero to infinity. Define c_*=(log 2)/log(1/z_*), numerically about 3.80738. For every r≥1 the independent-sign Gaussian proxy works for all weights and frozen signs if the minimum nonzero dependency size d satisfies

    d ≥ 4 + ((r−1)log 2 + log 3)/log(1/z_*).

One can replace c_* by an explicit rational constant slightly larger than it if desired; the claim concerns the exact implicit constant above.

**Proof.** Use the positive Fourier envelope from the rank-four proof. At any positive maximizing largest coordinate z, stationarity gives h(z)≤B/(1+B)<1, where B is the sum of incident support products. There are at most 2^(r−1) incident checks, so B≤2^(r−1) z^d. Thus z<z_*. The displayed sufficient inequality gives B≤z^4/3≤h(z) by the first positive Taylor term. Since B/(1+B)<B for positive B, no positive maximum is possible. The stated leading coefficient c_* is unchanged; the explicit sufficient inequality is the latter one, including the additive log 3 term.

There is also an exact one-dimensional characterization of what the crude incident cap can certify at each rank: require h(z)>2^(r−1)z^d/(1+2^(r−1)z^d) on (0,z_*). For fixed z<z_*, the necessary inequality on d to pass this test is

    d > [(r−1)log 2 + log((1−h(z))/h(z))]/log(1/z).

Its supremum divided by r tends to c_*: the explicit upper bound supplies limsup, and evaluating at any fixed z<z_* then letting z approach z_* supplies liminf. This is a limit of the stationary **certificate**, not the true sharp Gaussian threshold. Row-incidence structure, as in the exact rank-four argument, can improve the certificate.

This is only a statement for abstract random signs. It does not estimate actual Chowla correlations or assert that extremal dependency codes arise in arithmetic banks.
