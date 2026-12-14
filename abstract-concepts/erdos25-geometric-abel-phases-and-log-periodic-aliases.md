# Sparse Abel sampling for Erdős #25: infinitely many phases suffice and finitely many do not

The [activated-board Abel criterion](https://github.com/eliottcassidy2000/abstract-structures/blob/c8245de383136dfc695a34af8bee1f6898978613/abstract-concepts/erdos25-abel-residue-limit-and-quintic-sharp-cutoff.md) is about the actual survivor indicator, not the full residue cylinders at time zero. The [Bring sparse-knot argument](https://github.com/eliottcassidy2000/abstract-structures/commit/975d2a5cae325bde7c813d14b5e9fe309ed3eadc) motivates testing fewer scales, but its chord estimate is a different mechanism.

Let 0≤b(n)≤1, let A(s)=s Σ b(n)n^(−1−s), and fix q>1. Call c∈[1,q) the phase of the geometric probes c q^(−j).

**Theorem.** If A(c q^(−j)) has a limit at every c in an infinite set of distinct phases, the integer log-scale measures
```
ν_j = (1/q^j) Σ_(n≥1) (b(n)/n) δ_(log n/q^j)
```
converge vaguely to f(u)du for some 0≤f≤1 with f(qu)=f(u) a.e. If the reported phase limits all equal h, then f=h a.e., A(s)→h for all s↓0, and b has logarithmic density h. This supplies a sparse sufficient condition for Erdős #25, not those phase limits. Conversely, *every finite set of phases* admits a genuine integer-set indicator for which all those probes converge to 1/2 but logarithmic density does not exist. This example is not asserted realizable by an activated residue board.

**Uniqueness and phase closure.** With b=1 the measures converge vaguely to Lebesgue measure by ordinary harmonic sums on exponential windows. Thus all subsequential limits for 0≤b≤1 are dominated by Lebesgue measure; extract them by compactness on bounded intervals. The same domination at finite j up to a bounded endpoint error controls the Laplace tails uniformly, since the mass of any interval [r,r+1] is at most 1+O(q^(−j)). For any limit ν, the observed limit at c is c∫exp(−cu)dν. The Laplace transforms of all possible ν are holomorphic in Re(c)>0. Infinitely many distinct c in [1,q) have an accumulation point in [1,q], interior to that complex half-plane. The identity theorem and uniqueness of the Laplace transform give one ν. For the latter uniqueness, apply polynomial approximation after u↦exp(−u) to the finite measure with weight exp(−u). Since ν_(j+1)(B)=q^(−1)ν_j(qB), the unique limit has the asserted scale invariance. Common limits h identify ν=h du. For arbitrary s↓0 write s=c q^(−j) with c in the compact interval [1,q]. Convergence of the Laplace averages there is uniform by the same tail bound and equicontinuity in c; it follows that A(s)→h. Alternatively the rescaled sharp harmonic mass at X=exp(vq^j) tends to ∫_0^v f(u)du/v for each fixed v∈[1,q]. The known Abel/log equivalence now gives the claim.

**Finite-phase alias.** Fix r phases and choose a nonzero real, zero-mean trigonometric polynomial g of period log q whose values under the r linear functionals
```
g ↦ ∫_0^∞ e^(−u) g(log u−log c)du
```
all vanish. Such a g exists by taking more than r Fourier degrees of freedom. Define weights w(n)=1/2+εg(log log n) for n≥2 and ε>0 small enough that 0≤w≤1. For one fixed phase c and s=c q^(−j), integrate w(t)t^(−1−s), substituting u=s log t. The leading term of A(s) is 1/2 plus ε times the displayed functional; the sum-integral error after multiplying by s tends to zero by bounded variation of w(t)t^(−1−s) on t≥2, uniformly in 0<s≤1. In contrast the sharp harmonic average at X has leading value
```
1/2 + ε∫_0^1 g(log log X + log v)dv.
```
This is nonconstant in log log X: each nonzero Fourier coefficient at frequency τ is multiplied by 1/(1+iτ), never zero. Finally round w to a true indicator by b(n)=floor(Σ_(m≤n)w(m))−floor(Σ_(m<n)w(m)), with w(1)=0. Its unweighted prefix discrepancy relative to w has absolute value <1; summation by parts changes the normalized Abel and harmonic observations by o(1). This proves the finite-phase failure with a genuine subset of integers.

## Three archive comparisons

- [Harmonic runner wall budgets](https://github.com/eliottcassidy2000/math/blob/18b25c6cd3b10bada97b22cd54c3b00a9a9edaaf/07-reflections/lrc14-euler-mascheroni-wall-budget-codex-20260628.md): even accurate scalar masses can collide across named boundary types. Here the finite phase alias is an explicit analogue, not a claim about runner intervals.
- [The real cyclic cubic inequality](https://github.com/eliottcassidy2000/math/blob/3b7d443834420639600fd84d6fdcae2098dcbea3/05-knowledge/results/continuing15_20260909_universal_cubic_bound.md): conjugation is an extra restriction on spectral lists. Here analytic dependence on phase is the extra restriction turning infinitely many scalar readings into identification.
- [Converse thresholds and the Hoffman–Singleton model](https://github.com/eliottcassidy2000/math/blob/1028e5d1b7733e1ca6d3c24d978cb4f4df10c111/05-knowledge/results/five_thresholds_hoffman_singleton_20261124/README.md): a native mark and a symmetric blow-up need not share realizability. The finite-phase hostile is a genuine indicator, but it has not been lifted to the much narrower class of activated residue boards.

[Sharp peak for the all-phase sine witness](https://github.com/eliottcassidy2000/math/commit/6291338b1ef6ce6cbdc8eab869eaf5d338f2631b): the exact probe difference at phase s is a tilted Poisson-difference mass; the strongest phase is near 2N/√3 on [1/2,3/2], with size asymptotic to a constant times √N(2−√3)^N. This refines the measurement obstruction without realizing it by #25 arithmetic rules.
