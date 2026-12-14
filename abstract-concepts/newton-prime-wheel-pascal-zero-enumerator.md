# The small-prime Newton wheel is a radix weight enumerator

This extends [the explicit large-prime factors for constant-row Gilbreath masks](https://github.com/eliottcassidy2000/math/blob/ec370ef0da4720aa630a4e00ed324debe94c71c8/05-knowledge/results/shannon_gilbreath_rare_turn_exact_period_and_frequency_20261214.md). No prime-selection estimate is needed for this exact local computation.

At prime p, take Newton polynomials f(i)=sum_{j<d} u_j binom(i,j) with independent u_j in F_p. Let p^h>=d and use a whole period 0<=i<p^h; Lucas's theorem shows it is a period. Write W_(h,d)(z) for the sum of z^(number of zero evaluations) over the coefficient vectors. Allow d=0, in which case W_(h,0)=z^(p^h). At h=0 one has W_(0,1)=p−1+z.

Put n=p^(h−1), d=a n+b with 0<=b<n. For i=v+n t, 0<=v<n and 0<=t<p, Lucas gives

    f(v+n t)=sum_(j<a) A_j(v) binom(t,j) + C(v) binom(t,a).

The A_j range independently over all functions of v: the lower digit Pascal evaluation matrix is unit triangular. The coefficient function C ranges over the lower-depth Newton code with b columns. If a=p (full code), use W=(p−1+z)^(p^h) directly. Otherwise, independently for each v, the zero enumerator of its t-slice is B_a(z) when C(v) is nonzero and Z_a(z) when C(v)=0. Here B_a is for degree a with a fixed nonzero top coefficient and Z_a is for degrees less than a with free coefficients. The exact recursion is the homogeneous substitution

    W_(h,d)(z)=B_a(z)^n W_(h−1,b)( Z_a(z)/B_a(z) ),

interpreted polynomially, including at zeros of B_a. Scaling removes dependence on the particular nonzero coefficient. The explicit one-digit factors are

    B_a(z)=sum_(j=0)^a binom(p,j) p^(a−j) (z−1)^j,
    Z_a(z)=sum_(j=0)^p binom(p,j) p^(max(a−j,0)) (z−1)^j.

To see these, expand z^(number of zeros) as the product of 1+(z−1) over zero sites. Specifying j distinct zeros imposes j independent evaluation equations until the number of coefficients is exhausted. A nonzero degree-a polynomial cannot vanish at more than a sites. For degree less than a the only solution for j>=a is the zero polynomial. These descriptions also include a=0: B_0=1 and Z_0=z^p.

The surviving coefficient fraction for any prefix spanning a full period is W_(h,d)(0)/p^d. Multiply by (1−1/p)^(−m) for the singular-series factor of an m-label prefix; repeated labels mod the period repeat prime forms locally but do not change the zero-avoidance numerator.

## Initial prefix, not necessarily a whole period

The same recursion works with two variables to retain the split between the complete v-blocks and one partial block. More directly, for the prefix length L<=p^h, slice v sees exactly r_v=max(0,1+floor((L−1−v)/n)) values of t. Replace binom(p,j) in each factor by binom(r_v,j) and multiply those factors over v, choosing B or Z according to the marks of C(v). Since r_v takes at most two consecutive values, a joint zero enumerator on two groups of lower indices suffices at this step. Unlike substituting d or p alone, this keeps the truncated boundary and prime-base carry exact.

## First moment that detects dependence

On a full period N=p^e, the dimension-D Newton code and dimension-(N−D) code are dual. The first zero-count binomial moment that differs from independent sites is the smallest dual support. Its size is min over digit indices i≥D of the product of (1+digit); the first excess is the number of minimum dual words divided by p to that support size. A prefix must contain an actual dual support, and conditioning on the first gap is another constraint. [Proof and example](https://github.com/eliottcassidy2000/math/blob/main/research/gilbreath_newton_wheel_first_nonbinomial_moment_20261214.md).
