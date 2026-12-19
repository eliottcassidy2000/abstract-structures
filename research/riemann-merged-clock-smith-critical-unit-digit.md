# The critical Smith layer of a merged clock sees the unit part of q

The [integral cumulant congruence](https://github.com/eliottcassidy2000/math/blob/fa6af408ff5bbc2b65c12600f0ebcbdc7137baef/research/erdos-merged-grid-normalized-moments-integral-cumulant-smith.md) gives the merged-clock Smith valuations strictly below 2 v_p(q). The first missing layer has an exact residual matrix. The unit q/p^t really matters there, even for a symmetric three-site integer clock.

Let M_j(q) be the merged moments and k_j the one-axis integral cumulants. Write B_(j,2) for the sum of products k_|S| k_|T| over unordered two-block partitions {S,T} of j labeled positions into nonempty blocks. The integral moment–cumulant expansion via set partitions gives

    M_j(q)/q = k_j + q B_(j,2) mod q²       (j>0).

Indeed a partition with r blocks contributes q^r times its product of cumulants: the merged cumulants are q k_j. After the unit pivot at M_0=1, divide the residual Hankel block by q. For i,j≥1 it is

    H = C + q B mod q²,
    C_ij = k_(i+j),    B_ij = B_(i+j,2) − k_i k_j.

The subtraction removes one distinguished two-block partition, the split into the i and j input groups. Every other two-block partition remains.

## Exact multiplicity at the critical valuation

Put t=v_p(q)≥1 and u=q/p^t. Over Z_p choose Smith changes U,V on C so that UCV is diagonal. Split off its r factors of valuation strictly below t. Let D be the remaining diagonal block, including zero factors, and let B' be the remaining corner of UBV. Then the number of merged Smith factors of valuation exactly 2t is

    rank over F_p of (D/p^t + u B') mod p.

For the proof work modulo p^(t+1) in the normalized block. Its low corner is a diagonal block with maximum inverse denominator p^(t−1), perturbed by p^t times an integral matrix. Factoring off the diagonal shows the low corner retains its low valuations and has the same denominator bound for its inverse. Both off-diagonal rectangles have order at least p^t, so their Schur correction to the residual corner has order at least p^(2t−(t−1))=p^(t+1). Thus it does not enter the displayed rank. The low corner may be eliminated over Z_p since each cross rectangle times its inverse is integral. Restoring the factor q shifts normalized valuation t to merged valuation 2t.

## An actual symmetric-clock example at p=7

Use the matrix
```
0 1 0
1 0 3
0 3 0
```
with the first basis vector as its mark. Its first four positive moments are 0,1,0,10, so its cumulants through degree four are 0,1,0,7. On indices 0,1,2 the merged Hankel block after the unit pivot is exactly diagonal with entries q and 7q+2q². Thus for q=7 the nonunit valuations at 7 are (1,2); for q=21 they are (1,3). Both have t=1 and one low layer in common. The critical valuation 2 appears for the first and disappears for the second, precisely because 1+2(q/7) changes from nonzero to zero modulo 7. The example concerns a finite integral walk record, not an identification with a VOA or a global shtuka.

## Unbounded jump at fixed v_p(q), with an unweighted graph

The unit effect is not just a one-layer discrepancy. Choose any odd prime p and t≥1, and use the unweighted star of degree D=p^t+3, marked at a leaf. The one-axis odd moments vanish, m_2=1 and m_4=D: the first two steps reach any one of D leaves, and the last two return to the mark. Thus k_4=D−3=p^t and the post-pivot entries on the same three-by-three Hankel truncation are q and q(p^t+2q).

For q=p^t the two nonunit valuations are (t,2t) if p≠3 (at p=3 choose q=2p^t instead, since 1+4=5). For any N>t choose the positive integer q=(p^N−p^t)/2; then v_p(q)=t but p^t+2q=p^N. The two nonunit valuations are (t,t+N). This arbitrarily delays one factor while holding the clock, p and t fixed. The rank never changes at these positive q; only the surviving precision does. For example, the seven-vertex star at p=3,t=1 gives an unweighted witness for arbitrarily large N.
