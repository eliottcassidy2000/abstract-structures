# Exact worst inputs and their count for the dyadic Pascal reserve

[The one-child Pascal decoder](https://github.com/eliottcassidy2000/abstract-structures/blob/21d1744c51cf03752dc72097ac38f5148d25dbb9/abstract-concepts/gilbreath-binary-aftershock-cap-one-pascal-decoder.md) computes the reserve for one named input. Here we classify all inputs that maximize that reserve, for every dyadic width N and horizon k. This is a worst-input theorem for the binary cap-one model, not a bound on which inputs occur in a prime array.

Write d_{N,k}(B) for the distance of the transformed target B to the first k Pascal columns. The covering radius is the maximum of this distance. If k=N it is zero and all inputs are extremal. If 0≤k<N, set m=N−k and let N' be the smallest power of two at least m. Then:

* If m=N', the covering radius is N'. There are 2^(N−N') extremal targets.
* Otherwise, the covering radius is N'/2. Put k'=N'−m and Q equal to the first power of two at least k'. There are exactly
     
      2^(N−N') binom(N'/Q, N'/(2Q))^Q

  extremal targets. After folding to width N', they are precisely the targets with half zeros and half ones in each coordinate class modulo Q.

For cap-one aftershocks, B=D^k times the original row, with D the inclusive prefix XOR. This is an invertible change of coordinates, so the same counts hold for original binary tails. The reduction below gives a test for a marked input in linear time after that transform.

## Proof

At width 2M with k≥M, the high-bit split is (u,u+v) where u is arbitrary and v belongs to C_(k−M)(M); this formula includes k=M. Consequently distance is exactly the distance of the XOR of the two target halves to the smaller code: if v matches that XOR at a pair there need be no mismatch, and otherwise exactly one mismatch is necessary and sufficient. The XOR map has fibers of size 2^M, so repeated folding makes the width N' and leaves deficiency m invariant, multiplying the fiber sizes to 2^(N−N').

At k'=0 the only codeword is zero and the unique extremal input at that width is all ones. Otherwise 0<k'<N'/2, and the code contains both constant words, hence distance is at most N'/2. A target achieves equality iff its signed dot product with every signed codeword is zero: complements occur together, so any nonzero dot product supplies a closer choice. For each coordinate i, let g_i be its binary vector of Pascal-column entries. The signed codeword of coefficient vector a takes value (-1)^(a·g_i). Group the target's signs by g_i. The dot products with all signed codewords are the full Walsh transform of the grouped signed counts, with empty bins filled by zero. They vanish exactly when every group balances.

Lucas's formula shows the g_i are periodic modulo Q: the column indices are all below Q. They are distinct within a period because the columns indexed by 1,2,4,…,Q/2 are present and read precisely those address bits. Q=1 has a single group. Thus every group has even size N'/Q (since Q≤N'/2), balancing is attainable, and multiplying the binomial choices proves the census.

The distinction is between a worst-case reserve over all target tapes and the reserve of the actual marked tape. In particular the formula classifies which targets hit the cap frontier but supplies no forward cap on prime gaps.
