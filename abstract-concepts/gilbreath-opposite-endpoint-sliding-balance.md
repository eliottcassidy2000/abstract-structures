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
