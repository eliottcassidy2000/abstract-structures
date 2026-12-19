# One-tail Chan–Pak boards: a log 2 coverage ceiling despite complete dyadic residues

Use the [exact common-tail path formula](https://github.com/eliottcassidy2000/math/blob/b4e94f6e1bd067c4d84bf6f806d4fd3604f769dc/research/weil-chan-pak-one-marked-tail-exact-count-and-dyadic-clock.md) on strong words w_1…w_n with w_1=1,w_n=0. Combine it with the [two-ended product limit](https://github.com/eliottcassidy2000/math/blob/880ea4c440ba5a35d87fa7c505ebe9799a03a968/research/chan-pak-two-back-edges-shared-endpoint-exact-seven-lane.md#any-number-of-reversals-at-a-common-tail-a-two-sided-limiting-shape) before deduplicating lengths.

**Theorem.** The number W(X) of strong words of all lengths with full count at most X is X log 2 + O(sqrt X), where log is natural. The number of distinct counts is at most (log 2) X/2 + O(sqrt X). Thus the family omits at least 1−log 2 = 30.685…% of odd integers asymptotically, even though it reaches every odd residue modulo every 2^s. This does not bound the omitted fraction of primes.

## Word count and exact cancellation of the length oscillation

Let U(w)=sum_i w_i 2^(−i), and V(w)=sum_j (1−w_j) 2^(−(n−j+1)). The terms i<j in U(w)V(w) are precisely the leading binary terms of H(w)/2^n. The omitted triangle and the extra adjacent-pair terms cost O(n/2^n). The first floor(n/2) digits on each side are independent fair bits except for the prescribed leading 1 on each side. Complete these with fresh independent fair digits to get independent continuous uniforms U,V on [1/2,1]. This couples H/2^n and UV with uniform error O(2^(−floor(n/2))). Because the product CDF F has bounded density, uniformly in X the n-th layer contributes

    2^(n−2) F(X/2^n) + O(2^(n/2)).

Write X=t 2^m with 1≤t<2. The endpoint pair alone gives H≥1+2^(n−2) for n≥3, so no n≥m+3 contributes. Summing n≤m gives 2^(m−1)+O(2^(m/2)). The other two layers use F(t/2) and F(t/4), with the exact product-area formulas

    F(t/2) = −3+2t−2t log(t/2),
    F(t/4) = 1−t+t log t.

Thus 2^(−m) W(X) = 1/2 + F(t/2)/2 + F(t/4) + O(2^(−m/2)) = t log 2 + O(2^(−m/2)). The three binary length layers cancel the log-periodic phase exactly in the main term.

For deduplication, reversing the word and complementing every bit preserves the count (equivalently, take the tournament converse). The word involution has only O(sqrt X) fixed words under the length cutoff: it has none at odd length and at most 2^(n/2) at even length. There is therefore at most one distinct count per two words, up to an O(sqrt X) correction.

## Finite check

Via the prefix recurrence P←2P+b, H←H+P+last just before updating P whenever b=0, with P=last=0 and H=1 initially. I counted every strong word of length through 22, which covers every height ≤2^20 by the endpoint bound.

| X | Words | Distinct odd heights |
|---:|---:|---:|
|1024|709|283|
|4096|2835|1088|
|16384|11359|4199|
|65536|45427|16518|
|262144|181719|65517|
|1048576|726841|261128|

At 2^20 the coverage is 49.806% of the odds, well below the proven ceiling because of additional collisions. The observed number is not an asymptotic claim.
