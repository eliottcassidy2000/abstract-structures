# Closed clock budget from both Gilbreath cap-halving recurrences

The atlas [cap-eight and cap-nine sharp theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/d9d2dd8dadab7da097460d228368b23482ef3726/abstract-concepts/gilbreath-sharp-caps-eight-nine-dyadic-lifetime.md) gives two upper recurrences, and the [cap-ten through cap-fourteen witness](https://github.com/eliottcassidy2000/math/blob/0baa73ead7599585cef0b0d2a745965900b68e15/research/gilbreath_caps_ten_through_fourteen_sharp_dyadic_lifetime_20261214.md) realizes the next plateau. The recurrences themselves have a closed solution for every cap and dyadic length; this is not a claim that every bound is attainable.

For dyadic P≥2, let U(M) be the bound defined by those recurrences with U(0)=0,U(1)=P. For integer M≥1 put

    j = floor(log2(M+1)),
    b = min(j−1, floor(log2(M−2^j+2))).

Then the actual cyclic lifetime L(M,P) is at most U(M), where

    U(M) = max( (j−1)P−j+2,  jP−2(j−1)+b ).

In particular if j≤P (or more generally j−b≤P), the second expression alone suffices. For fixed j in that regime the deficit from jP falls by one each time the cap reaches another threshold 2^j+2^b−2, for b=0,…,j−1. For example the next j=4 tier has threshold caps 15,16,18,22, giving respective upper bounds 4P−6,4P−5,4P−4,4P−3. This makes the concrete next witness tests explicit, rather than treating every cap as an unrelated search.

## Proof by ordering the two seam types

Unroll U(2k)=max(U(k), P−1+U(k−1)) and U(2k+1)=max(P, P−2+U(k), P−1+U(k−1)). Any terminal P can be started at minimal cap 1. A no-time halving step can be erased when finding the least cap for a given elapsed-time budget; removing it can only lower the required preceding cap. A P−1 seam needs minimal new cap 2u+2 when receiving a child cap u≥1: the odd parent 2u+3 is more expensive. A P−2 seam needs new cap 2u+1. A seam ending at child cap zero takes less than P, already dominated by starting one binary clock. Thus the optimization is to concatenate the monotone maps

    S(u)=2u+1, contributing P−2;
    F(u)=2u+2, contributing P−1,

starting with u=1. Conversely each such composition is represented or dominated in the recurrence by monotonicity of U in cap. Monotonicity also follows directly from the recurrence (the even formula always dominates the preceding odd at the shared half caps, and the odd dominates the preceding even, by induction). Therefore the largest time budget with r clocks and b fast seams can appear exactly when the cap reaches the minimum over the two-letter words with those counts.

For adjacent differing seam types, F(S(u))=4u+4 while S(F(u))=4u+5. Put all fast seams **last**, where the extra unit is doubled fewer times. With r−1 total seams this gives minimum cap (2^r−1)+(2^b−1)=2^r+2^b−2. Their time budget is rP−2(r−1)+b. This proves the exact maximum over all r≥1 and 0≤b≤r−1 with that cap threshold. The largest possible r is j; with r<j all-fast is affordable, and the largest such budget is at r=j−1 because P≥2. This yields the stated formula (for j=1 the first entry of the max is harmless). Alternatively check the expression by direct recursion: an integer replay agrees at 799,992 combinations of caps through 100,000 and dyadic periods from 2 through 1024 in eight selected sizes.

## Knowing the budget is not knowing the wrap

At P=8,M=7 the expression gives 20, whereas the published exhaustive and independently reproduced answer is [18](https://github.com/eliottcassidy2000/math/blob/a23c6e69ccf86cbb508b013cd3c26a923165db5c/research/gilbreath_cap_six_sharp_dyadic_lifetime_and_cap_seven_break_20261214.md). The seam list is only an allowed abstract budget: an incoming word may not enter the target parity and amplitude state needed to attain the next bound. The cap-eight and cap-ten proofs carry that concrete state through each wrap. The theorem is a cyclic integer-tape bound, not a cap for actual prime gaps or a proof of Gilbreath.
