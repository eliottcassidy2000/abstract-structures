# Pay the central order in each prime coefficient

Extends [the compact rational Bring window](https://github.com/eliottcassidy2000/math/blob/3d2e531ea752ec3891f364157881c9c825911db9/research/hadamard_gilbreath_quintic_compact_rational_rh_window_20261214.md) beyond rank zero. Let E/Q be a non-CM elliptic curve, let r be its analytic rank, and let a_p be its trace at the good primes. Use its same rational triangular kernel K for a sufficiently large integer c. Then RH for L(E,s) is equivalent to eventual nonnegativity of

    J_r(X)=sum_good (a_p+r) K(p/X)/p.

No logarithms are in this final statistic. A bounded correction d_p with sum_{p<=t} d_p log p = o(t) may also be included (for example the trace of a fixed virtual Artin representation with no trivial summand). It changes neither direction. Adding r, rather than switching the sign of the whole statistic, is important: it pays the central zero without reversing the signs of the off-line singularities.

## Forward under RH

For the log-weighted window the central zero contributes −r M(0), where M is the Mellin transform of K. Removing prime squares contributes +M(0)/2 by [Sato–Tate](https://arxiv.org/abs/0912.1054); the correction +r per prime contributes +r M(0) by the prime number theorem. Higher powers and d_p contribute o(1). The remaining noncentral zeros contribute −sum X^(i gamma) M(i gamma). The sum is bounded independently of c>=2 by

    4 sum_(gamma!=0) 1/(|gamma| sqrt(1+gamma²)),

including multiplicities, since each exponential difference in the Mellin numerator is bounded by 2. The sum is finite by the isolated central zero and order-one zero counting. Meanwhile M(0)=(1−1/c) log c grows without bound. Choose c so the bound is less than M(0)/2.

To remove the log, use the full-prefix log-weighted area F(Y)=sum (a_p+r+d_p)(log p)(Y−p)_+/p. The same contour as in the rational prefix argument gives F(Y)/Y=(1/2)log Y+o(log Y): at u=0 the central logarithmic derivative and the simple kernel pole give −r log Y, which the +r prime term cancels. The square term supplies the remaining half. For fixed c, the second derivative of K(t)(1/log(Xt)−1/log X) has total variation O_c((log X)^−2); its integral against the linear leading term (t/2)log X vanishes. This gives J_r(X)=J_(r,log)(X)/log X+o(1/log X), preserving the strict margin.

## Converse and scope

For Re(u)>0 the extra first-prime series from r+d_p is absolutely convergent. As in the Bring proof, M(u) has no zeros there, and on the positive real axis it is positive. The only possible real singularities are thus negative logarithmic divergences at real zeros of L(E,1+u), incompatible with eventual positivity by Landau. This rules out every off-line zero. The proof needs a fixed curve and analytic rank (or any fixed shift exceeding r−1/2, with correspondingly large c); it does not compute ranks, prove signs, or give a conductor-uniform window. If one wants integral coefficients, any known integer upper bound for r also gives a valid shift.
