# Elliptic normalization of reciprocal budgets

**Proof and scope:** [Sharp exterior-trace bounds in arbitrary rank](https://github.com/eliottcassidy2000/math/blob/d29d2ad7f83a550906e587a2f16651c78b4ff212/05-knowledge/results/kaczynski_ramanujan_all_rank_sharp_exterior_trace_budgets_20261212.md), for one anchor only.

**Object.** A conjugate-reciprocal monic polynomial. Paired coefficients have conjugate phases (after removing half the determinant phase), while their evaluations at a marked real radius have different real and imaginary gains.

**Operation.** Rescale the two axes by the cosh and sinh gains of the leading/trailing pair. That pair now has norm exactly one. Each interior coefficient pair is an ellipse whose horizontal axis strictly dominates its vertical axis; the sum of their horizontal maxima is both a bound and an attainable extremum. Keep the single common phase, rather than maximizing a complex term separately in the two axes.

**Transfer test.** Check that the same axis is largest for *every* paired coefficient. If the axes differ by chart, separate sharp bounds need not be jointly attainable. The end of the rank-four transition is a root of the resulting Chebyshev polynomial crossing −1. The result gives no automatic bound at another anchor, because the same packet would need to saturate both.

**Concrete consequence.** For the standard bounds C_j=binom(n,j), the sharp powered-radius extremizer is the positive root of 2(R^n+1)=(R+1)^n (take R=1 when n≤2). This follows by substituting the binomial expansion. The endpoint polynomial is 2(z^n+1)−(z+1)^n, and R grows like n/log 2: all ordinary exterior dimension bounds at a single anchor still have a rank-dependent blind radius.
