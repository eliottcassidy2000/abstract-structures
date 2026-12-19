# Rule 180 close runs have directional length marks

Use uniform labeled rings and the same exceptional-sector convention as the [fixed-size cluster law](https://github.com/eliottcassidy2000/math/blob/75cfd1b19a1cd493d0ce173ce92b076487b1fedb/research/heraclitus-rule180-minimum-seam-k-clusters.md). Let s=2B+1 and fix k≥2. For a cluster of k long starts, record both its gap offsets u_i (the actual clockwise gaps are s+u_i) and its ordered chain-length excesses r_i above B. The limiting cluster law at n/2^(kB)→λ retains *direction*: the last mark is geometric, while an interior mark is constrained by the gap immediately following it.

Put g_v=0 for v<0 and g_v=(2+(-1/2)^v)/3 for v≥0. Write h_v=g_v−g_(v−2)/2. For any finite collection of distinct exact gap-and-mark words, their counts converge jointly to independent Poisson variables, with means

    λ · (2^(−r_k)/6) · product_{i<k} [2^(−r_i−1) h_(u_i−2r_i)].

Thus conditional on the gap word in the limiting marked intensity, the excesses are independent. The terminal excess r_k has law G(r)=2^(−r−1). The preceding mark at offset u instead has law

    P_u(r) = 2^(−r) h_(u−2r) / g_u,  r=0,1,2,...

In particular all the preceding marks vanish on a run of minimum gaps, but the terminal mark does not. At offset 2 the preceding excess is 1 with probability 2/3, not 1/4 as in G. At offset 3 this probability is 2/5. Conditioning on a gap just two or three cells past the minimum can therefore *favor* a longer outgoing chain.

## Exact kernel and convergence

If a start has exact chain length l, its first-block series is a_l=2^l z^(2l+1)/(1-z). Multiplying by 1/(1-A), where A is the unrestricted block series, gives

    a_l/(1-A) = 2^l z^(2l+1)(1-2z²)/((1-2z)(1+z)).

The normalized coefficient at distance 2l+1+v is 2^(−l−1) h_v. It is zero below the minimum and tends to 2^(−l)/6 at large v since h_v→1/3. Multiplying these kernels around fixed starts gives the exact marked joint probability. Summing over l≥B gives back the [unmarked kernel](https://github.com/eliottcassidy2000/math/blob/f84d3ef19d9ebe73c5f9a361466145dc4bcd21b8/research/rule180-long-chain-exact-short-range-covariance.md); in particular the proposed conditional probabilities sum to one.

For mixed factorial moments, group anchor starts within C log n as in the unmarked cluster proof, with C large relative to the run span. Separated anchors number n^m+O(n^(m−1) log n) and give the product of marked intensities by the exact kernel. For g<m groups there are O(n^g (log n)^(m−g)) placements and at least kg+1 distinct starts in every nonzero term. Two counted words on identical positions either agree in all marks, hence cannot repeat within a factorial moment, or are incompatible. Bounding by the unmarked law gives O(2^(−(kg+1)B)) per placement. These terms vanish, proving convergence. Summed tail means for large terminal excess tend to zero geometrically by the tail kernel, so finite-mark truncation does not lose intensity.

## Sharp parity penalty when replacing the preceding mark by G

For u=2m+1, each P_u(r) for 0≤r≤m exceeds G(r); all larger marks are forbidden. Hence total variation is 2^(−m−1). For u=2m, the discrepancy is positive only at r=m: when v≥1, h_v=(1−(-1/2)^v)/3, while h_0=1. Consequently total variation equals

    2^(−m) · (3/(2+4^(−m)) − 1/2).

This is another exact short-gap parity effect beyond the already known covariance sign. Direct marker decoding of all binary rings of lengths 6–15 checked 1,520 named gap-and-length cases (239 nonzero), using each length up to four; all agreed with the two-kernel formula. A Gilbreath comparison should similarly distinguish the incoming mark constrained by a gap from the outgoing mark after it, rather than presuming that their histograms are interchangeable. The result does not establish such a law for primes or resolve any Rule 30 prize.
