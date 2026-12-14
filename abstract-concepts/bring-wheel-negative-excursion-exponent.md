# The negative excursions alone locate the rightmost Bring zeros

Read with [Hadamard's rational area](https://github.com/eliottcassidy2000/math/commit/3e7c8946b97cea69d8675d4c5196656b2dbc5cb5), [quartic sampling](https://github.com/eliottcassidy2000/math/commit/7ce3607d31d8903cbbfb71365efdff4c1ca447b8) and [Cauchy's two-sided one-log growth exponent](https://github.com/eliottcassidy2000/math/commit/1e2c3a8b861ce9648a8a3e27e63458b1a6e724bc). Here the statistic is rational and sampled, and the result uses only its negative part, not absolute growth.

Let W_p be the number of misses of x⁴(x+1) over F_p and w_p=30W_p−11p. For E=50.a3 in arithmetic normalization set beta_* = sup Re(rho) over its nontrivial zeros. Write
```
H(X)=sum_{5<p≤X} (w_p/p)(1−p/X);
H_−(X)=max(0,−H(X)).
```
Then unconditionally
```
limsup_(n→infinity) log(1+H_−(n^4))/log(n^4) = beta_*−1.
```
In particular bounded negative excursions at these knots characterize RH. For every delta≥0, H(n⁴)≥−C n^(4 delta) eventually for some finite C implies that the half-plane Re(s)>1+delta is zero-free. In the opposite direction, such a zero-free half-plane implies the same lower bound with delta+epsilon for every epsilon>0. The epsilon at the boundary is not asserted removable in general.

**Upper bound.** First put a factor log p in H, forming F(X)/X with F as in Hadamard's proof. For any fixed sigma>max(0,beta_*−1), shift the smoothed Mellin contour with kernel X^u/[u(u+1)] for the full logarithmic derivative of E to Re(u)=sigma. This line is to the right of all nontrivial zeros, and the usual fixed-distance log-derivative bound O_sigma(log(2+|Im u|)) there makes the quadratic kernel integrable. The square and higher prime powers are absolutely convergent in Re(u)>0, as are the bounded branch terms weighted by log p from the wheel identity. Equivalently one can shift the prime-only series directly after removing these holomorphic, bounded-in-height corrections. Thus F(X)=O_sigma(X^(1+sigma)). The exact deweighting identity of the rational-area proof, twice integrating against (X−t)/log t, gives H(X)=O_sigma(X^sigma). This bounds either sign at all X. If beta_*=1, it is sufficient to conclude the asserted exponent is at most zero.

**One-sided lower bound on quartic knots.** Suppose H(n⁴)≥−C(n⁴)^delta eventually. Put G(X)=X H(X), which is piecewise affine with slope jumps w_p/p=O(p^−1/2) by Hasse and the bounded branch term. Between neighboring knots at scale X their gap h is O(X^(3/4)). Every older affine summand cancels against its chord. Each intervening summand bends it by at most O(h/√X), and there are at most h+1 of them. The chord error is therefore O(X), so the given one-sided bound extends to H(X)≥−C'X^delta for all large X, including delta=0.

Add C'X^delta and modify on a bounded initial interval to get a nonnegative function. Its Mellin transform differs from
```
[sum_{p>5} w_p/p^(1+u)]/[u(u+1)]
```
by a pole only at u=delta and an entire function. In Re(u)>0 the prime series is locally log L(E,1+u) plus a holomorphic function, since all other prime powers and branch terms converge absolutely there (different analytic branches do not alter the local log singularity). If an off-line zero has Re(rho)>1+delta, the abscissa of convergence of the nonnegative transform must be at least Re(rho)−1. Otherwise convergence would give a holomorphic transform across that zero, contradicting its logarithmic singularity, by continuation from the initial half-plane along a path avoiding the discrete zeros. Landau's theorem now requires a real singularity at the positive abscissa, strictly to the right of delta. If L is nonzero there, the transform extends and that is impossible. If it vanishes there to positive order, the transform tends to minus infinity along the real axis from the right, again impossible for the transform of a nonnegative function. Therefore there is no such zero.

For the exponent, any strict underestimate of beta_*−1 would give the forbidden polynomial lower bound on the knot values with a delta between the two exponents. The rational knot statistic thus sees the maximal real-part error on its negative side alone. This strengthens a sign equivalence quantitatively but supplies neither its signs nor a zero-free region unconditionally.
