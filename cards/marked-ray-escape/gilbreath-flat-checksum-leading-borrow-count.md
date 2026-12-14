# The leading flat checksum count comes from isolated borrows

Extend the [arbitrary-depth checksum theorem](https://github.com/eliottcassidy2000/math/blob/dfc0d3a86fac67f15ffc28d31da3b420a7f897e4/research/gilbreath_arbitrary_depth_endpoint_checksum_binary_runs_20261214.md). Set N=n+1>0, h=popcount(N), r=the number of zero bits immediately below a one, and K=b−2≥1 for modulus 2^b. Let W_b(n) be the count of necessary variable-label reads in the uniform odd-label flat model. Uniformly in N at fixed b,

`W_b(n) = 2^(h−K) binom(r,K) + O_b(2^h (1+h)^(K−1)).`

The main term counts j with exactly K isolated one-column borrows when subtracting j from N: select K of the r transitions, which are pairwise disjoint, and choose arbitrary submask bits on the other h−K one positions. Every other index with at most K total borrows has at most K−1 borrow runs. Each run ends at a one of N, its length is at most K, and there are O_b((1+h)^(K−1)) endpoint and length choices. Each choice allows at most 2^(h+K) index words. The exclusions j=0,1 cost at most two reads.

In the flat checksum coefficient, the unshifted binomial at j=i+1 is followed by shifted binomials at j+u with an extra factor 2^u. A shifted term can change support mod 2^(K+1) only where the shifted index has at most K−u borrows. The same run count bounds the union over all u≥1 by O_b(2^h (1+h)^(K−1)). Off this exceptional set the overlay neither creates nor erases support. Thus the leading count does not need an independence assumption about cancellations among shifts. This is a carry refinement of the marked four-vertex principle: a projected XOR does not certify absence of the underlying joint contribution; here a count of the possible collision addresses controls the error.

For a uniform s-bit address, r/s tends to 1/4 in probability. Consequently W_b(n)/(2^h s^K) tends to **1/(8^K K!)** in probability. For the arithmetic mean (exclude N=0), selecting K nonoverlapping adjacent transitions among s bits gives binom(s−K,K) placements. At each such placement the probability is 4^(−K), the forced bits contribute 2^K to 2^h, and all remaining bits contribute (3/2)^(s−2K) in weighted expectation. This gives

`E W_b(n) = (3/2)^s [binom(s−K,K)/9^K + O_b(s^(K−1))].`

Here n=0 can be included with zero variable reads. For b=3 we recover the leading s/9 in the mean; for b=4 the typical constant is 1/128 and the mean leading coefficient is 1/162. The probability space is binary addresses, not consecutive-prime signs. The signed term and the wall-height question are separate.
