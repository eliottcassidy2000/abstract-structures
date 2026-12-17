# A one-ratio prime-pair variance equivalent to the Hardy–Littlewood triangle bound

The [compact-window Hardy–Littlewood calculation](https://github.com/eliottcassidy2000/math/blob/c52976e529b842c9faaafb1ae74cb1c4041688f5/05-knowledge/results/tournament_grh_prime_pair_model_original_window_20261208.md) establishes that the model cancels the X log X term but leaves a compulsory order-X residual at low conductors. Here is a different sufficient arithmetic target: a *positive second moment of raw, unsmoothed prime counts* on just the ratio-two intervals. No pointwise raw-prime square-root estimate and no conjecture about each individual gap are needed.

Fix a primitive Dirichlet character chi of conductor q, with the zeta case included. Write delta=1 for the zeta case, zero otherwise. Set
     
    E(t)=psi(2t,chi)−psi(t,chi)−delta*t.

**Equivalence.** The bound integral_X^(2X) |E(t)|² dt/t = O_chi(X) is equivalent to the corresponding RH (all the nontrivial zeros of L(s,chi) are on the line). In particular it implies the O_q(X) compact-window triangle bound after testing all primitive characters of conductor q. Under RH the stronger statement below also gives the exact log-average of this normalized variance.

## Exact prime-pair read and the triangle bridge

Write a_n=Lambda(n)chi(n). In the square of the raw count, the coefficient of a_n conjugate(a_m) is
     
    max(0, log(U/L)),
    L=max(X,n/2,m/2), U=min(2X,n,m),

where a reversed or empty interval contributes zero. This is just the overlap in the *same* starting height t: the n-th arrival is visible exactly for t in [n/2,n). The main-term subtraction also uses this same interval, and must be done before squaring. This is a macroscopic relative-interval Selberg-integral problem, in the tradition of [Saffari–Vaughan](https://www.numdam.org/articles/10.5802/aif.649/), not the individual-gap Hardy–Littlewood asymptotic or the Goldston–Montgomery small-interval equivalence conditional on RH.

The exact bridge to the old ramp W is
     
    sum_n a_n W(n/X) = (1/X) integral_0^X (E(u)−F(u)) du,
    F(u)=psi(u,chi)−delta*u = sum_(j≥1) E(u/2^j).

Integrate psi(2u) and 2 psi(u) termwise; their main terms cancel. The second identity telescopes down toward zero. On a dyadic block below X, Cauchy–Schwarz gives integral_Y^(2Y) |E(u)| du = O_chi(Y^(3/2)) from the proposed variance. Thus A(Y)=integral_0^Y |E(u)| du is O_chi(Y^(3/2)), also for Y≤1 since there are no arrivals there except at an endpoint. The contribution of F is at most sum_(j≥1) 2^j A(X/2^j) = O_chi(X^(3/2)). Dividing by X bounds the ramp by O_chi(sqrt X). Conductor projection and the score compiler then give the triangle bound as in the [primitive cube register](https://github.com/eliottcassidy2000/math/blob/c52976e529b842c9faaafb1ae74cb1c4041688f5/05-knowledge/results/primitive_cube_tournament_grh_20261208.md). The variance has a one-sided, nonnegative target even though its prime-pair expansion must be canceled in signed form.

## Why the variance sees every off-line zero

The same dyadic Cauchy–Schwarz estimate makes integral_1^infinity E(t)t^(−s−1)dt holomorphic on Re s>1/2. For Re s>1, its meromorphic expression has zero-sensitive term
     
    (2^s−1)/s * (−L'/L)(s).

The finite lower-end integral is entire away from the explicit harmless s=0 notation, and subtracting delta*t cancels the pole at 1. The multiplier never vanishes at a point with positive real part. Thus no zero with real part >1/2 can occur. For complex characters the functional equation and conjugation imply the zero set for this character is itself invariant under rho↦1−conjugate(rho). This yields the stated converse for one character, not just for a paired family.

## Why RH gives the variance without a log loss

Use the classical [Dirichlet explicit formula](https://wrap.warwick.ac.uk/id/eprint/92816/1/WRAP-orderings-weakly-correlated-random-variables-contestants-Harper-2017.pdf#page=8) in log height v=log t. On RH the normalized nontrivial-zero part is the exponential series with coefficients
     
    c_gamma = −m_gamma (2^(1/2+i gamma)−1)/(1/2+i gamma),

grouping each ordinate with its multiplicity m_gamma. The other terms of the explicit formula are O_chi((1+v)e^(−v/2)) for v≥1, and jumps at prime powers affect no integral. Here is the useful norm estimate, valid with no independence or pair-spacing hypothesis. For a finite frequency sum with coefficients b_gamma and an interval J of any fixed length, use a translated smooth nonnegative majorant of 1_J whose Fourier transform decays quadratically. Setting B_j=sum_{j≤gamma<j+1}|b_gamma| gives
     
    integral_J |sum_gamma b_gamma exp(i gamma v)|² dv  <=  C_J sum_j B_j².

Indeed the cross terms between bins i,j cost at most C_J*(1+|i−j|)^−2 B_i B_j, and this convolution has bounded l¹ norm. Translating J changes no constant. The classical local zero count O_chi(log(|j|+2)) gives B_j = O_chi(log(|j|+2)/(1+|j|)) for c_gamma. Their squares are summable. Thus the truncated explicit formulas converge in L² on every such interval with a *uniform translated tail bound*. The series identifies the normalized prime error almost everywhere by the symmetric explicit formula at points of continuity (or by distributional convergence). Taking |J|=log 2 gives the claimed O_chi(X) bound directly.

The same argument yields the exact no-LI log mean
     
    lim_{Y→∞} (1/log Y) integral_1^Y |E(t)|² dt/t²
         = sum_gamma |c_gamma|².

For finitely many distinct ordinates the mixed products vanish under the long log average; the uniform translated tail bound permits passage to the limit. In a real residue-vector version cross-character mixed terms survive precisely at shared ordinates, so retain those common frequencies before forgetting the character labels. This is the analytic version of the marked shift / Gram distinction: never average squares of the bins independently until the cross-bin bound has been paid.

This proves equivalence and gives the limiting constant conditional on RH. It does not prove the unconditional $O(X)$ fixed-conductor variance. The old deterministic singular series and fixed-gap pair asymptotics by themselves do not supply a uniformly aggregated estimate over this kernel.
