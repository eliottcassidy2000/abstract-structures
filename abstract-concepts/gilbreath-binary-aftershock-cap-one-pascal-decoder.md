# Exact Pascal decoding for a run of binary Gilbreath aftershocks

Extend [the extreme two-driver recursion](https://github.com/eliottcassidy2000/abstract-structures/blob/cf727f18e998456f91ffcc5d6f26a6530672b237/concepts/exact-vs-noisy-traces/gilbreath-binary-tail-multishock-two-extreme-branches.md). If k successive caps are 1, the worst terminal number of ones can be computed without exploring 2^k branches. It is a nearest-codeword problem with a one-child recursion. This concerns the binary-tail model with independent caps, not a claim that genuine prime appends keep their caps at one.

Use coordinates i=0,...,n−1 and binary arithmetic. Let S be the zero-padded shift toward increasing indices, and D=(I+S)^(-1) be inclusive prefix XOR. With driver x in {0,1} every emission is binary and the whole seam is retained. One round sends B to D B+x 1. Thus k rounds give exactly the affine code
```
D^k B + C_k(n),
C_k(n) = span{ (binom(i,r) mod 2)_i : 0≤r<k }.
```
Indeed D^j 1 has entries binom(i+j,j) mod 2. Vandermonde expands it as Σ_(r≤j) binom(j,r)binom(i,r), with triangular change of basis and diagonal 1. The Pascal columns are independent through rank min(k,n).

Consequently the exact worst terminal weight is the Hamming distance of D^k B from C_k(n). The following counts are immediate:
- At k≥n the adversary can reach the zero tail.
- For n=2^m and k=n/2, the worst weight is the number of ones in the *original second half* of B. Indeed C_k repeats its first half, and D^k=I+S^k at this size, so disagreement between the two transformed halves equals the original second half.
- For n=2^m≥2 and k=n−1, the worst weight is the *original last bit*. All Pascal columns but the last have even weight; D^(n−1)=I+S, whose output parity is the last input bit.

## Exact decoder, including non-dyadic lengths and weights

Pad to the next power of two N, with zero price on the new coordinates. Projection of C_k(N) to the original coordinates is exactly C_k(n), so padding creates no artificial improvement. For N=2M, Lucas' theorem at the high bit gives
```
k≤M: C_k(2M) = {(u,u) : u∈C_k(M)}.
k>M: C_k(2M) = {(u,u+v) : u∈F₂^M, v∈C_(k−M)(M)}.
```
Allow coordinate costs c_i(0),c_i(1) (Hamming distance uses costs 0 and 1 according to the transformed target). In the first case pool the two costs at corresponding positions for each possible u_i. In the second case, for each v_i separately minimize c_i(u_i)+c_(i+M)(u_i+v_i) over u_i=0,1. Both leave a single smaller weighted decoding problem. Stop at k=0 or full dimension. The decoder uses O(N) arithmetic after forming D^k B; the latter needs at most O(N log N) operations by binary strides, since D^(2^j)=(I+S^(2^j))^(-1) and D^N=I. After any prefix of larger caps, an entire final run of cap-one rounds can be decoded in this way instead of branching.

A first next cap H following only cap-one rounds can cause loss of binarity exactly when H exceeds one plus this decoded minimum: a driver x>1 needs x−1 ones to reach 1, and any driver already binary remains binary. The decoder therefore also gives the largest safe *next* cap after the whole run. This failure criterion does not assert that the next post-fold tail has a large budget.

## Arbitrary horizons in the inverse-Pascal reserve

The same decoder replaces the exponential Walsh step of [Weil's inverse-prefix model](https://github.com/eliottcassidy2000/math/blob/ad7d94d2e5656c2bc4ecfb831ce00c05db9f3d43/research/weil-gilbreath-exact-pascal-inverse-prefix-reserve.md), at **every** horizon  k, not only powers of two. The equations in that reserve constrain (I+S)^k z only at coordinates i≥k. Choose the first k entries of the right side to be zero to form one solution D^k of the modified old row; changing those k free entries supplies a k-dimensional kernel of the truncated constraints. The Pascal columns of degree less than k belong to that kernel: one backward difference turns binom(i,r) into binom(i−1,r−1), and the k-fold difference vanishes wherever the stencil fits. Independence shows this is exactly C_k(n). Thus the same minimum applies with the chosen particular solution instead of D^k B in the cap-one model.

For a prefix scan at fixed k choose a single padded N at the start, with zero costs at unread far-right positions. Each newly appended target changes just one physical coordinate-pair at each decoder level, so its exact optimum can be updated in O(log N) arithmetic by caching the contracted cost arrays. Generate the new particular-solution bit in O(popcount(k)) XORs via the stride prefix recurrences for D^(2^j). This gives O(N log N) for the sweep, including all candidate ends, with O(N) storage. The choice of padded extension is immaterial since later old-row bits cannot change earlier particular-solution bits.

A replay of 4,096 binary tail/horizon pairs through length eight agrees with the complete cap-one branch tree. For the actual prime 38873, the inverse-prefix starting tail is length 4091 and starts at address 3. With half-gap cap 128 the certified cuts are `240,503,775,1043,1318,1587,1872,2163,2458,2744,3045,3347,3638,3945`: the same thirteen cuts and one further cut, 3945. The next fourteen actual gaps have maximum 26, hence all lie within the cap 256. The same starting tail certifies 25 appends at full-gap cap 128 and 42 at full-gap cap 64 as hypothetical uniform cap statements. These are finite certificates; no indefinitely valid prime-gap cap follows.

## Archive connections

- [The 90-phase Nim register](https://github.com/eliottcassidy2000/math/blob/70947f071b9654667489376821909272f8902bba/05-knowledge/results/nim39_fraction_dynamics_20261210/FRACTION-PHASE-NIM.md) motivates keeping the phase rather than the one-count; here the full phase family is an explicit affine code.
- [Mixed-refinement cycle registers](https://github.com/eliottcassidy2000/abstract-structures/blob/f6e7ad5a13ace7f2b1c34c0b0dc72cd5bdec4352/research/golden-geodesic-two-overlapping-scale-dependent-read-squares.md) price the cost when symmetric two-route masks differ. Here the recursion exploits the disjoint high-bit mask exactly, rather than asserting the two halves commute as fold operations.
- [Sixteen/fourteen physical triangle boundaries](https://github.com/eliottcassidy2000/abstract-structures/blob/7e3d86ba28fabe1ff96effe9926231345b983fe6/research/carousel-seven-names-exact-error-erasure-frontier.md) distinguish a code from its available reads. Here the tail really evolves by prefix XOR, and padding changes only decoder costs, never the physical tail.
