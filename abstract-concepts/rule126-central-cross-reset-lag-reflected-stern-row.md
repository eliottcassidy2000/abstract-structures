# Rule 126 central crossing lag has a reflected Stern row

For the single-cell seed, let the last block have length 2X, X a power of two. The crossing triples with lag X have precisely these counts by positive column x=X+k, 0≤k<X:

    s(2 min(k,X−1−k)+1),

where s is Stern's diatomic sequence. This resolves the entire column row behind the [central block total](https://github.com/eliottcassidy2000/math/blob/086dbc7bac32b09943665342e642a7c8f45ca3b3/research/rule126-cross-reset-triples-exact-lag-counts.md), using the [column offset test](https://github.com/eliottcassidy2000/abstract-structures/blob/3d97ecfc4434b551e60cce30ed9ef11282c1b393/abstract-concepts/rule126-cross-reset-lag-stabilization-and-stern-center.md).

At central lag the previous offset and last offset are the same z, and the middle offset is X+z. The support test is z≤min(k,X−1−k) and z & floor((k−z)/2)=0. To see why there is no extra high-bit test, z<X/2, so neither the X bit of the middle offset nor the X/2 bit added to the other two masks has a partner.

Write k=z+2u+ε with ε either zero or one and u,z disjoint. The bound k+z≤X−1 is equivalent to z+u<X/2; this limits all hyperbinary digits to the low log₂(X)−1 places. For k<X/2 that bound is automatic. Their counts for the two choices of ε are s(k+1) and s(k), whose sum is s(2k+1). Complement each digit 0↔2, fixing 1, and replace ε by 1−ε. This sends k to X−1−k, proving reflection. For X=1 there is no low digit and exactly one triple; the same formula gives one. For X≥2 summing the ternary digit choices and the two parities gives 2·3^(log₂X−1), the block total.

A direct check of the central formula in each column in blocks X=1,2,…,256 restricted to powers of two matched all 511 counts. This is a finite-seed elementary automaton result and does not prove a prime-gap assertion.
