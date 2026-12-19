# The sharp dimension-dependent CDF tolerance for a hidden sum atom

Combining the [two-axis finite rank grid](https://github.com/eliottcassidy2000/math/blob/176daf7320540960afdc474d888e94481e13c8dc/research/sum-filtration-finite-rank-grid-exact-hidden-jump.md) with the [sharp multiway atom under exact lower ranks](https://github.com/eliottcassidy2000/abstract-structures/blob/1c16615a6f2529b02cae760b62d89857e03c2893/abstract-concepts/filtration-sum-sharp-atom-invisible-to-all-proper-ranks.md) gives a sharp exponent for the full joint rank observer.

For r>=2 let a law mu on [0,1)^r have uniform marginals. Let delta be the supremum error of its joint CDF compared with the uniform product CDF. At any fixed threshold c the atom at sum=c satisfies

    mu{sum=c} <= C_r delta^(1/r).

No larger exponent works, even with every proper joint marginal exactly product and all k-grid reads exactly product. At c=r/2 an explicit law with delta<=k^(-r) has atom A_r/k, where A_r is the probability that the sum of r-1 independent uniforms is in (r/2-1,r/2]. In particular A_3=3/4.

## Upper bound

Partition into k equal bins on each axis. Uniform marginals put zero mass on every grid plane. For each choice of the first r-1 bin indices, at most r+1 final bins can intersect the hyperplane sum=c: the first r-1 coordinates' possible sums are in a band of width (r-1)/k. Each cell has mass at most k^(-r)+2^r delta by the alternating corner formula. The total is at most (r+1)(1/k+2^r delta k^(r-1)). Choose k=ceil(delta^(-1/r)) when delta>0; when delta=0 let k grow.

## Sharp construction

Sample U_1,...,U_(r-1) independent uniform in [0,1), and J independent uniform on {0,...,k-1}. Put S=sum U_i and

    X_r = (J + fractional_part(k(c-S)))/k.

The r box indices are mutually independent and uniform. Conditional on any chosen box, the first r-1 fine coordinates are product uniforms. The last fine coordinate is a shifted negative sum of those coordinates modulo one. Omitting any one fine coordinate restores independent uniforms by conditioning on all other input coordinates and using translation invariance on [0,1) modulo one. Consequently all proper marginals match product exactly, both in each box and globally. An anchored CDF rectangle can differ from product only inside the one box it cuts in all r axes. Its mass is k^(-r), proving the claimed discrepancy bound.

For any realized S, equality of the total sum with c occurs iff J=floor(k(c-S)), up to null endpoints. This fixes a legal J iff c-1<S<=c. Conditional equality therefore has probability exactly 1/k on that band, giving the stated mass. As in the measure-algebra sum model the atom is the entire loss of the raw join at c: each individual split intersects the seam in a null singleton. Thus the exponent is for the actual rank repair as well.

This is a scalar quantitative stability law. It does not repair the separate finite-vector-space associator obstruction or supply cross-prime descent.
