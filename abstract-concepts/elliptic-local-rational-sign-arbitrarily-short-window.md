# Arbitrarily short rational RH windows with an effective counterterm

The previous [short unmarked Bring window](https://github.com/eliottcassidy2000/math/commit/2e4ea47a4babfdfaa25a2809de3d6d5415a12863) retains the original wheel coefficients. The [conductor-only counterterm](https://github.com/eliottcassidy2000/math/commit/c41c6b40c58a55a78e5af6bc0c76b8d104d94b5e) handles finite families but uses a full prefix. Together with a scaled Hadamard estimate, one can make the support arbitrarily short at explicit extra cost. This is a criterion, not an unconditional positivity result.

Let E_1,...,E_m be elliptic curves over Q, of conductors N_i, with arithmetic center 1. Choose an integer L≥2, let a=1−1/L, and set
```
K(t) = (1−t)_+ − (1+a)(1−t/a)_+ + a(1−t/a²)_+,
C = 6L sum_i [11 + ceil(log_2 N_i) + ceil(log_2(L+1))].
```
Use common good primes and the rational statistic
```
J(X)=sum_(p good) ( C + sum_i a_(i,p) ) K(p/X)/p.
```
Then all the curves satisfy RH if and only if J(n⁴)≥0 for all sufficiently large n. Only p in [a²X,X] enter, a relative window of length less than 2X/L. The curve family is fixed. The conductor-only threshold thus grows at most on the order of L times the sum of log N_i and log L, rather than quadratically in the inverse window length. For the Bring curve one can replace its a_p by the unmarked 30W_p−11p, since the bounded branch trace has Chebotarev mean zero and its prime series is holomorphic to the right of the center. This is not an arbitrarily short window for the **unmodified** coefficients.

## RH and the scaled zero budget

The nonnegative triangular kernel has Mellin multiplier
```
M(u)=(1−a^u)(1−a^(1+u))/(u(u+1)),
M_0=M(0)=(1−a) log(1/a).
```
It has no zeros for Re u>0. At u=i gamma, |M(i gamma)|≤M_0 by nonnegativity; also |M(i gamma)|≤2(1+a)/gamma² for gamma≠0. Hence, using either bound in the respective term,
```
|M(i gamma)|(L²+gamma²) ≤ M_0 L² + 2(1+a) ≤ 6.
```
Indeed 1/L² ≤ M_0 ≤ 2/L². Under RH the centered paired Hadamard formula at s=1+L gives
```
sum_rho L/(L²+gamma²) = Lambda'_E(1+L)/Lambda_E(1+L)
                         ≤ (log N)/2 + log(L+1) + 10.
```
Include central zeros with multiplicity. The bound uses the gamma logarithmic derivative ≤log(L+1), and the same absolutely convergent Hasse bound for L'/L to the right of s=2 as in the linked conductor-only proof. Thus the sum of absolute smoothed zero terms for the family is at most (6/L) sum_i[(log N_i)/2+log(L+1)+10]. The conductor-only C above makes C M_0 strictly larger. This step avoids a small-ordinate computation and does not need analytic ranks or a CM check.

For the statistic with an extra log p, the standard compact Mellin explicit formula now gives C M_0 for the constant term, an additional positive m M_0/2 from removing prime squares (diagonal Rankin–Selberg prime number theorem, also for CM), the bounded nontrivial zero sum, and o(1). The kernel is quadratic in its denominator, so the zero sum is absolutely summable. Hence under RH this log-weighted statistic is eventually bounded below by a positive constant.

Removing log p does not lose that sign. As in the linked compact-window argument, compare J with its log-weighted version divided by log X. The difference pairs the signed distributional second derivative of K(t)[1/log(Xt)−1/log X] against the log-weighted full-prefix area F(Xt)/X. That derivative has total variation O_L(log^−2 X); the known full-prefix asymptotic F(Xt)/X = A t log X + o(log X) holds uniformly on [a²,1] under RH (A=C+m/2 minus the sum of analytic ranks). The term linear in t pairs to zero by compact support, so the remaining error is o(1/log X). This proves positivity for all sufficiently large real X under RH.

## Converse with only quartic samples

The Mellin transform of J is M(u) times the first-prime Dirichlet series in Re u>1/2. In Re u>0 it is locally M(u) sum_i log L(E_i,1+u) plus a holomorphic function. Neither the rational constant counterterm nor the omitted prime powers can cancel an off-line singularity. M(u) is nonvanishing there and strictly positive on the positive real axis.

The area XJ(X) is a fixed linear combination of three piecewise-affine prime areas at scaled cutoffs. On consecutive quartic knots their chord error is O_L(X) by Hasse and the trivial number of integers in each scaled interval of length O_L(X^(3/4)). Thus eventual nonnegativity at the knots implies J(X)≥−D for all sufficiently large real X and some fixed D. Adding D moves the transform only by a center-boundary pole. The Landau argument then excludes a real singularity in Re u>0, since real logarithmic singularities from the elliptic zeros tend to minus infinity and cannot be approached by a transform of a nonnegative function. A nonreal off-line singularity would force a real abscissa singularity. Hence none exists and each RH follows by symmetry.
