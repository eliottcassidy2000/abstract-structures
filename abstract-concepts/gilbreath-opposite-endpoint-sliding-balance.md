# The second dyadic Gilbreath read is fair on opposite-endpoint slides, without a model

[Cauchy proved exact opposite-endpoint fairness in the symmetric Markov model](https://github.com/eliottcassidy2000/math/blob/a67bce08e8241744c5b35d166566a29aa961723a/research/cauchy-gilbreath-markov-bridge-terminal-exact-law.md). The *empirical pooled* opposite-endpoint slice actually has a deterministic conservation law, for every finite sign sequence, and therefore for real consecutive primes.

Let s_i be the mod-4 sign of the ith odd prime (or any sign sequence). Take n=2^m gaps, m≥1, and slide the n+1-sign window across consecutive starts i=a,…,b. Parity of each half-gap has sign s_i s_(i+1). The terminal two right-edge readings have signs

    E_i = s_i s_(i+n),
    B_i = product_(j=1..n) s_(i+j).

Indeed the apex uses all gaps; the preceding right-edge entry uses the gaps at odd offsets 1,3,…,n−1, whose disjoint endpoint pairs cover the last n signs. Write A_i=product_(j=0..n−1) s_(i+j). Then B_i=A_(i+1)=E_i A_i. Consequently

    sum_(i=a..b, E_i=−1) B_i = (A_(b+1)−A_a)/2.

The imbalance is always 0 or ±1. If there are m_− such windows, the empirical TV distance of the second bit from fair, conditioned only on opposite endpoints, is at most 1/(2m_−). This statement gives no analogous bound on the agreeing-endpoint slice. It is an exact consequence of sliding one index at a time and cannot be used on an arbitrary subsample of starts.

## Fixed endpoint orientations

Write G_i=product_(j=1..n−1) s_(i+j) for the open-interior product. On opposite windows, B_i=−s_i G_i. The signed G sums in the (+,−) and (−,+) groups therefore differ by at most one; neither group must itself be fair. The two group sizes differ by half the difference of the first and last endpoint sums, hence by at most n. Under a stationary process those group frequencies and signed G masses are exactly equal, without assuming any reversal invariance or Markov law.

Example using every odd prime through 10,000,000: at n=8, there are 167,096 windows in each opposite orientation; the signed open-interior sum is 462 in each. The raw second read has signed sum zero in the pooled opposite slice, but the open product has a nonzero bias in both ordered slices. For n=4,8,16,64,256,1024,4096 the pooled raw signed sums are respectively 0,0,1,−1,0,1,0. These counts are illustrations; the bound is exact and deterministic. It does not control the agreeing slice where the cap-two terminal audit still needs the second read.

## Pool rotation formulation

For any B dividing n, make B color-lane products over the first n signs. When the start advances by one, those products rotate, with exactly one sign flip on the wrapped coordinate iff E_i=−1. Their total product is A_i. This is why the opposing phase obeys the boundary ledger even when individual lane products are strongly dependent; it is not a proof of joint mixing of longer banks.

## Every power-of-two offset read balances separately; the joint law need not

Number offsets from the apex by d, with d=0 the apex. For each d=2^j<n, the right-edge read at depth n−1−d has sign
```
C_(i+d),     C_i = product_{0≤t<n/d} s_(i+td).
```
Indeed the selected gap sites start at offset d; Lucas's parity criterion gives blocks of d consecutive selected gaps alternating with blocks of d unselected gaps. Telescoping within each selected block leaves the endpoints at relative positions d,2d,…,n. Since C_(i+d)=E_i C_i, summing over opposite-endpoint windows and telescoping on each of the d start residue classes gives imbalance at most d. In particular the third read (d=2) also balances individually to within two over any consecutive run of starts.

**The two individually balanced bits can be maximally dependent.** For n=4, repeat the period-three sign word (−,+,+). Its opposite endpoint windows occur at two of the three starts. The second and third raw reads are (+,−) and (−,+) in those two phases, respectively. Their pooled joint law is at TV 1/2 from the uniform two-bit slice, attaining the maximum possible with two fair marginals. This illustrates why the exact *joint* three-read fairness in [the symmetric Markov model](https://github.com/eliottcassidy2000/math/blob/97c3264e3b58f9e129d1707c2c74e4acda563d95/research/weil-terminal-gilbreath-markov-bridge-exact-rates.md) does not transfer by any model-free argument based on these single-read balances.
