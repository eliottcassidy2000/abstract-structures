# Exact Gilbreath lag extrema and shuffle baseline at fixed residue counts

The [three-window Rule 90 calculation](https://github.com/eliottcassidy2000/math/blob/2a8cbcbfca6c5625f98f87b341e01b833e176ca6/research/littlewood-gilbreath-near-dyadic-three-window-rank-and-triangle-board.md) showed that two named index windows cannot be replaced by separate prime counts. Its [fixed-word histogram control](https://github.com/eliottcassidy2000/math/blob/d05b3e61fea16fcb2319696ebeb1f192e82f6d7c/research/littlewood-gilbreath-near-dyadic-three-window-rank-and-triangle-board.md#a-lag-control-that-holds-both-full-word-marginals-fixed) retains more than a scalar histogram. Here is the exact weaker baseline retaining just the total counts, including the full attainable extremes rather than a synthetic pair.

Let a binary tape have N sites, m ones, and chosen index lag L with 1≤L≤N. Let W count unequal pairs at lag L, without circular wrap. The lag graph is the disjoint union of L paths with lengths l_j (in vertices). Put b=min(m,N−m), B=Σ_j floor((l_j−1)/2), and E=#{j:l_j even}.

**Sharp maximum:** min(2b, B+b, 2B+E). On a path of l vertices with k ones the maximum is min(2k,2(l−k),l−1): place isolated minority bits, then alternate up to an endpoint. In each path the first floor((l−1)/2) ones contribute two disagreements apiece; if l is even there is then one extra gain of one. Fill the twos across all paths before the ones. If b exceeds B+E, no loss is needed: distribute spare ones among the odd-length paths up to their upper middle occupancy. This covers b≤floor(N/2) and proves the formula. Paths of length one are allowed.

**Sharp minimum:** zero if m is a sum of some whole path lengths, otherwise one. Zero requires constant bits on every path. For the upper bound of one, fill entire paths in any order up to the required count, then fill a contiguous prefix of at most one path. To check the zero case in O(L), write N=aL+r. Choosing k whole paths gives every integer k·a+j where max(0,k−(L−r))≤j≤min(k,r).

**Uniform-shuffle exact mean and variance:** retain m but choose uniformly the occupied sites. Write F=N−m, M=N−L (the number of edges), A=max(N−2L,0) (the number of unordered adjacent edge pairs), and let p=2mF/(N)₂, q=4(m)₂(F)₂/(N)₄, with falling factorial notation. For N≥4,
```
E[W] = Mp.
Var(W) = Mp(1−p) + 2A(p/2−p²) + 2(C(M,2)−A)(q−p²).
```
An adjacent edge pair requires the alternating patterns 010 or 101, giving joint probability p/2. A disjoint edge pair requires two ones and two zeros in four orientations, giving q. The law is not a binomial assumption. For exact tails if wanted, issue a factor z for each occupied site and u for each transition. Start a path with endpoint-state vector (1,z), then extend with the matrix [[1,zu],[u,z]] in row-vector convention. Sum endpoint states, multiply over paths, extract [z^m u^w], and divide by the binomial coefficient. This law deliberately does NOT preserve run histograms, prime value windows, sieve admissibility, or the prime-generating process.

## Replay at the shared prime lag

Sieve odds below 10,000,000; encode p as ((p−1)/2) mod 2 and take L=1024. Exact outputs: N=664,578; m=332,398; B=331,776; E=2; W=331,935. Holding just N,m fixed allows W as small as 1 or as large as 663,554. The exact shuffle mean is about 331,777.464 and its standard deviation about 407.294: the observed lag weight is 0.387 shuffle standard deviations above its mean. This is one finite comparison, not a p-value or an inference that primes are exchangeable. At dyadic L the lag word equals Δ^L of this tape in F₂; parity gives no height control for the actual absolute-difference triangle. Via the disjoint-arc compiler in the cited three-window paper, W is also an unweighted triangle deficit.

Both sharp bounds were checked by enumerating all binary tapes of lengths through 12, for every positive lag at most the length and every occupancy (728 cases). To repeat the prime scan, sieve p<10⁷, append `(p>>1)&1` for each odd prime, and sum `b[i]^b[i+1024]` for i+1024<b.length. For each j=0,…,1023 use l_j=1+floor((N−1−j)/1024).

## Three archive transfers

- [March's tournament quotient order](https://github.com/eliottcassidy2000/math/blob/593eee73dc25d7bd18775fe10abfe313c9bc5067/05-knowledge/results/gn_quotientope_bruhat_s239.out) checks order-theoretic joins before replacing an orientation board by an invariant value. Likewise a fixed residue count leaves many edge arrangements on the ordered lag carrier; neither the sharp max nor the sharp min is read from splitting independently at every edge.
- [July's metric slack versus circuit and Smith stages](https://github.com/eliottcassidy2000/math/blob/332298680cb521dbda07b9c9c51da2212827d476/07-reflections/metric-slack-circuit-holotopy-and-smith-barcode-boundary-codex-20260730.md) separates support feasibility from an exact quantitative margin. Here the presence of even one transition at fixed occupancy is a subset-sum obstruction, while the fluctuation scale comes from distinguishing shared from disjoint edges.
- [October's Gold chain-prefix attachments](https://github.com/eliottcassidy2000/math/blob/a937818e8924f4270d9d1bc63baa2bb42dc7cd5f/05-knowledge/results/gold_prefix_side_poset_20261019.md) preserves an ordered binary interleaving under a concrete injection, not just its totals. The lag proof uses a contiguous prefix to attain one transition; using arbitrary exchanges of positions with no chain marks would lose this construction.

This advances the negative comparison with marginal-count GRH encodings. It gives no estimate in the ensemble of actual consecutive primes as N or L grows and no proof of Gilbreath.
