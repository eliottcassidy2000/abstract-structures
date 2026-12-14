# Moving CRT anchors for Erdős #25

The [prime-local phase screen theorem](https://github.com/eliottcassidy2000/math/commit/83dddd4a221e2f5ae771e1bb30e963dd715cec99) uses fixed anchors and summable protected widths. Here the anchor may change with cutoff. There can be divergent first-digit disagreement with **every** fixed finite anchor bank, without affecting the logarithmic density.

Take distinct moduli m with residues r_m, activated only at n≥m, and let U be the activated union. Let μ be the Haar mass of the full unactivated union. At each cutoff X choose any integer a_X. Let
```
D(X)=Σ_(m≤X: a_X≠r_m mod m) 1/m,
θ(X)=min(1, log(2+|a_X|)/log X).
```
Assume that every fixed prefix is eventually aligned; this holds in particular if D(X)→0. Then, with H_U(X)=Σ_(n≤X, n∈U)1/n divided by log X,
```
H_U(X) ≤ μ + (1−μ) θ(X) + D(X) + o(1).
```
The o(1) is uniform over such anchors after any specified finite prefix has aligned. In particular, if D(X)→0 and |a_X|=X^o(1) in the logarithmic sense, then H_U(X)→μ. The same limit holds in each fixed periodic chart, with μ replaced by the chart's intersection mass. The bound also applies unchanged if some activations are later than their moduli. Thus any positive excess δ along a subsequence with exact anchors and μ<1 forces minimum CRT height at least X^(δ/(1−μ)−o(1)) there. This is a restricted theorem, not an estimate proving an anchor exists on arbitrary boards.

## Proof

Misaligned rules cost at most D(X)H_X before normalization: after activation the j-th positive hit of modulus m is at least jm.

For the agreeing modulus family M_X, its zero-centered union has Haar mass μ_X≤μ, because translating by a_X maps it into the original profinite union. The harmonic count of its multiples up to Y is ≤μ_X H_Y by the product-geometric-exponent argument in the cited phase-screen note (the conditioning n≤Y is decreasing and a multiples union is increasing).

**Uniform shifted cutoff.** For A=|a_X|<X/2, discard n≤2A at cost H_(2A). For remaining aligned hits, y=n−a_X is a positive multiple of an agreeing modulus and A<y≤X+A, and changing the harmonic weights costs O(1) uniformly, since Σ_(n>2A)|1/n−1/(n−a_X)|=O(1). The positive multiple count up to X+A is bounded by μ H_(X+A), and the subtracted interval through A contains the zero-centered finite prefix. A finite periodic family of Haar mass at least μ−ε contributes ≥(μ−ε)log(2+A)−O_J(1) harmonically. Thus the early loss is at most (1−μ+ε)log(2+A)+O_J(1), plus D(X)H_X. For A≥X/2 the bound is trivial up to O(1/log X). First take the cutoff to infinity, then ε to zero. Arbitrarily large finite *activated* subunions give the lower limit μ. For any fixed periodic chart, the same finite lower bound holds within the chart; applying it also in the complement and using the total upper bound gives equality in the chart.

The displayed estimate with exactly D(X) is asserted when every fixed prefix is eventually aligned, in particular whenever D(X)→0. More generally the same proof for arbitrary varying anchors gives an additional term D(X)θ(X): a fixed-prefix agreeing mass is at least μ−ε−D(X), by charging the *missing* cylinders in that prefix. This weaker all-anchor bound is uniform.

## A coherent example outside summable first-digit screening

Take successive finite disjoint blocks P_j of odd primes, with Σ_(p∈P_j)1/p≥1. Before choosing P_j, choose a strictly increasing positive even integer a_j congruent to the previous a_(j−1) modulo every old modulus. Require new primes to exceed a_j^j and the previous block's maximum. Such a finite block exists by divergence of the prime reciprocal sum. Give modulus 2p residue a_j for p∈P_j. All rules are coherent. Up to any X whose latest used block is j, a_j matches every active modulus and is at most X^(1/j). For any fixed integer a, all sufficiently late blocks give p∤a_j−a, so disagreement modulo p has divergent reciprocal mass, even against any finite palette. Yet all rules are even and, within that chart, the independent prime tests of probabilities 1/p have divergent sum. The exact logarithmic and Haar hit density is therefore 1/2.

## Archive checks

- [The LRC finish map](https://github.com/eliottcassidy2000/math/blob/5c6219bceff693a0629cf4d78614f3756a906809/00-navigation/LRC14-FINISH-MAP-2026-07-11.md) distinguishes a verified finite modulus ladder from an unbounded parameter obligation. Here a finite agreement prefix is enough for the lower bound, not for the upper bound without an anchor-height estimate.
- [Central Keller extinction](https://github.com/eliottcassidy2000/math/blob/5bc89fd9894ca8608169213b7bd6c1962b3a738a/01-canon/theorems/THM-4294-lambda-zero-central-keller-extinction.md) retains a vertical order through degeneration before concluding conservation. Here the retained quantity is the harmonic mass removed by translation; estimating only the final width would lose that term.
- [Paired tournament digits with fixed backwards arcs](https://github.com/eliottcassidy2000/math/blob/db122aca3c8d8adfe2ffa3dfdc0bef7dc1d820f6/05-knowledge/results/fourth_digit_41_287_20261130/REUSE.md) change the core while preserving old marked comparisons. Each moving CRT anchor similarly preserves all past rules when the construction adds a new block. There is no tournament or Keller proof transfer.

[Singleton for bounded-overlap mixtures](https://github.com/eliottcassidy2000/math/commit/06060d91a91cb24061d4239540cf8e3b974d4129): approximate first hits uniformly over profinite centers, then recover witness thresholds by coloring rows instead of delaying activation. [Haar charge](https://github.com/eliottcassidy2000/math/commit/53994e89dcf2fc602e9ffc4c44ecf36bc2685598) makes the argument stable across countable mixtures with summable local costs. [Critical-window upward transport](https://github.com/eliottcassidy2000/math/commit/0455781a3b98f2ce5a326757c387be2ac9c33395) with [guarded Hall deadlines](https://github.com/eliottcassidy2000/math/commit/7fce0565ebaecc0d9c26aecd7edb0071fcb55c4b) describes a different regime, windows placed arbitrarily with cutoff cL log L. Its spatial profiles do not contradict uniform fixed-origin limits.
