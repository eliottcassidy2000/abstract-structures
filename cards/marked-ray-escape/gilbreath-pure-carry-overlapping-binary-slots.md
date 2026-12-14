# Pure Pascal gate interaction with overlapping binary slots

Starting point: [the base-four gate construction](https://github.com/eliottcassidy2000/math/blob/1bd4a2ef2ec849fe38a08698d3a4d963b50cc695/research/gilbreath_all_order_pure_gate_carries_20261214.md), and the atlas's [mod-16 query card](gilbreath-mod16-top-bit-quadratic-query-rank.md). This is a frozen signed Pascal cone, not an assertion of independent prime comparisons.

For r marks, use successive rail increments (1,0), then (2^h,2^(h-1)) for h=1,…,r. Mark the intervening vertices. The terminal rails are X=2^(r+1)-1 and Y=2^r-1, hence depth 3·2^r-2 rather than 2·4^r-2. Put source weight 2 and use gate signs 1-2m_i. In an unbroken adjacent segment the two rail increments have disjoint support, so its binomial count is odd. Joining any string of L≥2 segments instead gives exactly L binary carries: for segments i,…,j the common bits occupy i,…,j-1, and their carry propagates once more through the x-only bit at j. No carry enters the common run from below; no higher bit is occupied. This also covers i=0.

Expand the gate signs. For a monomial retaining s marks, let b be the number of consecutive runs of omitted marks among the r ordered marks. Its exact coefficient valuation is 1+s+(r-s)+b=r+1+b: each run of h omitted marks merges h+1 segments. Thus after division by 2^(r+1), the parity is exactly AND of the r gate bits, and the *entire next bit off the all-one input* is given by the following address rule:

* Let a and z be the first and last zero among m_1,…,m_r (one-based).
* At precision mod 2^(r+3) the normalized output off all ones is 2·[a(r-z+1) mod 2] mod 4. Indeed the only surviving monomials omit a single interval, which must contain all zero positions. The count of these intervals is a(r-z+1).
* On the all-one word, add the normalized full coefficient (-1)^r times the product of the odd adjacent bridge counts, and replace the interval count by r(r+1)/2.

This construction has optimal exponential scale for a weight-2 single source in the flat gauge: purity with zero flat term mod 2^(r+2) requires v₂(binomial(N,X))≥r+1. For N>0 the number of carries is at most floor(log₂N), giving N≥2^(r+1). Our depth is less than 3/2 of this lower bound. The bound does not apply to multi-source cancellation or to purity after subtracting a nonzero flat term.

The two-bit AND is the hidden 11 state in the marked K₄ duad chart: the XOR read identifies 00 and 11, while the two directed-triangle witnesses distinguish them. Here ordered joins make the next digit depend only on the *extreme* zero marks, even though the leading interaction is of arbitrarily high degree. This is an exact rule for which marked data must survive gluing, not a proof about the prime-2 wall or an absolute shtuka.

Replay: 454 bridge valuations through r=12, 126 direct cone evaluations through r=6 at both digit levels. At r=3 the depth is 22 and source index is 15.
