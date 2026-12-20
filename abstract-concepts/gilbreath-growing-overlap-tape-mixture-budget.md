# Tape budget for growing discounted overlap graphs

[Fixed-width deterministic interior](https://github.com/eliottcassidy2000/math/blob/4751c5f769ec1c67eb13ca9c35a31a8607736abe/research/heraclitus-gilbreath-discounted-flow-deterministic-interior.md) allows one tape near discount one. [Gauss's growing-width limit](https://github.com/eliottcassidy2000/math/blob/0754893e23d53681a29f55e17d5f63e46359f235/research/gauss-gilbreath-long-overlap-exact-geometric-limit.md) gives mixture limit 1−exp(−τ) versus single-tape limit 1 at q=exp(−τ/L). The number of tapes needed to approach that mixture limit within fixed positive error has a sharp order.

For alphabet size A≥2 and L shared blocks, write M=A^(L+1) for the number of edges, U for the uniform edge law, and fix any marked entrance. For an arbitrary mixture of at most K legal tapes with total discounted edge law P, the union of their first T edges has at most KT elements and P-mass at least 1−q^T. Hence
```
TV(P,U) ≥ 1−q^T−KT/M
```
for every positive integer T. If TV≤1−η, take T=ceil(log(2/η)/(−log q)). Then K≥ηM/(2T).

Conversely, there is a uniform mixture of K tapes from the marked entrance satisfying
```
TV(P,U) ≤ 1−q^L + (q^L/2) sqrt((M−1)(1−q)/[K(1+q)]).
```
To see this, choose K independent iid uniform append sequences. Ignore the first L edges of each tape; the first edge of each normalized remaining tail is already a uniform window of L+1 iid symbols. For windows separated by d>0, the probability of equality is 1/M even if they overlap. For d≤L+1, equality on L+1+d symbols imposes period d, leaving exactly d free symbols. For d>L+1 the windows are disjoint. Thus the centered indicator vectors of distinct windows have expected dot product zero, despite overlap. A single such vector has expected squared Euclidean norm 1−1/M. Summing squared geometric weights gives (1−q)/(1+q); averaging K independent tapes divides the variance by K. The expected tail TV is at most half the square root of M times that variance, by Cauchy–Schwarz and Jensen. The discarded prefix has weight 1−q^L, and an outcome no worse than the mean gives the asserted deterministic mixture.

Consequently for any fixed τ>0 and fixed 0<ε<exp(−τ), at q=exp(−τ/L) the minimum number of tapes required for TV≤1−exp(−τ)+ε is Θ(A^(L+1)/L), with bounds uniform over the marked entrance. Equivalently, approximating the unrestricted mixture optimum within a fixed error in this range has this same order, using Gauss's limit. The lower bound allows arbitrary weights, and the upper bound uses equal weights. No construction of consecutive-prime tapes or proof of the integer wall is asserted.

## Transfers tested against the historical archive

- [Tie-refined tournament orbits](https://github.com/eliottcassidy2000/math/blob/e6b93311eeb95d9363292ccf8a17bfc0f620cf60/04-computation/trienerment_iso_count.py): a sole total orbit count loses the tie-coordinate distribution. Here use the number of *named edges* sampled before taking any quotient; a uniform law on orbits would require a new orbit-size bound rather than M.
- [Two-charge Laurent return](https://github.com/eliottcassidy2000/math/blob/292ace8830025dc849d18f2c6b2450c7533a1000/01-canon/theorems/THM-1840-the-functional-agnostic-both-signs-single-character-nonvanishing.md): exact diagonal isolation removes off-diagonal terms. Here isolated terms are same-time matches; overlapping different-time pairs cancel in the centered dot product by a period-d count, not by independence.
- [Resumable Collatz parity census](https://github.com/eliottcassidy2000/math/blob/f46c5e6967cae6aa5b83038aff49a6e8a54175ef/04-computation/experiments/collatz_census_dense_resumable_checked_20261016.py): the archived forward/reverse checksum distinguishes the finite prefix from the carried summary. Here explicitly retain the geometric prefix weight q^T; replacing it with a nominal length can erase the whole finite-support obstruction.
