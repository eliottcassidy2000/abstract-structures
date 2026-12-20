# Long adjacency wheels have a Poisson cutoff for the surviving holes

Build on [Hadamard's exact pure-death tail](https://github.com/eliottcassidy2000/math/blob/bf78cb2d73520593e74272e7dea043c6a86491e5/research/hadamard-gilbreath-adjacency-wheel-pure-death-tail.md). Fix a marked offset template with k marks, span D, and a phase through B≥D leaving j unguarded holes. Independently for every B<p≤Y prime choose a uniformly random phase avoiding the marks. This is an exact CRT-phase experiment, not sampling actual primes. All offsets are distinct modulo these primes, so any named hole is hit with probability a_p=1/(p−k) and at most one hole is hit at each prime.

Let X count the surviving holes and q=∏(1−a_p). Tracking each ordered r-tuple gives the factorial moments

    E[(X)_r]=(j)_r ∏(1−r a_p).

In particular E X=jq and the pair covariance is nonpositive. If B≥2k and B→∞, then for every fixed r,

    ∏(1−r a_p)=q^r(1+O_r(1/B)),

uniformly in Y: the per-prime difference of logarithms is O_r(a_p²), and Σ_{p>B}a_p²≤Σ_{n>B}4/n². This needs no prime distribution result.

**Poisson transition:** if j→∞ and jq→λ<∞, the factorial moments tend to λ^r, so X tends to Poisson(λ). In particular full guarding has limiting probability exp(−λ), also directly by the two finite Bonferroni bounds followed by increasing truncation depth. If jq→∞, Var X≤E X implies the full-guard probability tends to zero; if jq→0 it tends to one by Markov. Conditional on the number of survivors, their labels are uniform among subsets of the original j holes, by exchangeability of each tail step.

**Mixed starting phase:** if the initial phase is random, q→0 and J_B q converges in distribution to Λ, then the full-guard fraction tends to E exp(−Λ) (and the count converges to the corresponding mixed Poisson law). Indeed the fixed-r factorial-moment estimates for conditional distributions are uniform on compact ranges of J_B q away from zero, the near-zero range is controlled by Markov, and tightness handles the remaining tail. Replacing the random J_B by its mean can therefore misprice coverage in the transition regime.

The threshold is at order-one expected survivors. This is not a theorem about the first actual consecutive-prime occurrence.
