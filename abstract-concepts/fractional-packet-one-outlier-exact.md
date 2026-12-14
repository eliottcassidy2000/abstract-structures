# One exceptional packet weight: exact fractional saturation threshold

Complement [the universal cap obstruction](https://github.com/eliottcassidy2000/math/commit/bc6bb5ca0b282af58510508fb434f2bc5c25f469) and [the diffuse sufficient cap](https://github.com/eliottcassidy2000/math/commit/0149658db61d248260a5b16931811da0b48f3df7). For n>k>r≥1, take n−1 weights equal to a>0 and one weight b>0, with total at most 1 as in the divisor model. The constant fractional purchase 1/binom(k,r) gives the exact optimum e_r(w)/binom(k,r) **if and only if**

    b/a ≤ (n−r)/(k−r).

Indeed complementary slackness makes equality equivalent to a nonnegative dual saturating every r-set capacity. Average any dual solution over permutations of the equal weights. There are only two variables left: Y, assigned to each k-set missing the exceptional slot, and Z, assigned to each k-set containing it. An r-set containing that slot gives

    binom(n−r,k−r) Z = b a^(r−1).

An r-set not containing the slot gives

    binom(n−r−1,k−r) Y + binom(n−r−1,k−r−1) Z = a^r.

The first coefficient of Y is positive because n>k. Substitute Z and use the ratio (k−r)/(n−r) for the coefficient of Z after normalization. This gives exactly the claimed threshold. A boundary solution has Y=0 and uses only k-sets containing the exceptional slot. With n=k equality instead requires all r-products equal, hence all weights equal. With r=2,k=3,n=4 one gets b≤2a, as in the independent four-weight classification.

A two-class extension needs only k+1 variables: if the packet has N_0 and N_1 sites in the two classes, let z_j be the weight on each k-set meeting class 1 in j sites. For each feasible r-set count i, exact saturation is equivalent to
     
    Σ_j binom(N_1−i,j−i) binom(N_0−r+i,k−j−r+i) z_j = b^i a^(r−i),

with z_j≥0 and impossible binomial coefficients zero. Symmetrization proves necessity and sufficiency. This makes the near-equal cap obstruction a finite marginal problem with all coefficients exposed. Exact equal-weight classes are a model, not distinct prime reciprocals; strict infeasibility is stable under small perturbations because this finite dual feasibility cone is closed. In particular the threshold above is exact in this symmetric slice, not a universal cap or an unrestricted #25 result.
