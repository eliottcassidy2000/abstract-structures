# Essential-cover gluing on a fixed-weight Boolean slice

Start with the proved threshold bank b0+D{0,1}^B, with D injective on R^B. Add m binary columns A_i, but demand essential covers only at new-bit inputs y with sum y_i=k, where 1≤k≤m−1. Then the following conditions are necessary and sufficient for a global threshold vector b.

1. All differences A_i−A_m lie in the image of D. Write A_i=A_m+D a_i, with a_m=0.
2. In every bridge row j, the m real coefficients a_ij are either all zero or take two values differing by exactly one. If 2≤k≤m−2, one of the two value classes must have size one. For k=1 or k=m−1 any class sizes work.

If t rows are nonconstant there are exactly 2^(B−t) global threshold vectors. There is no bound on how often one new bit can be used across different bridge rows. The common vector A_m is arbitrary: its transverse component is invisible to this slice, entering the threshold only as k A_m. In contrast, testing two different slice weights forces that transverse component to vanish.

Proof. A swap of indices i,j is realizable inside any slice of weight k strictly between 0 and m. Subtract the two physical threshold conditions b−sum A_i y_i∈b0+D{0,1}^B. It first proves the common-coset condition, then, by injectivity, each bridge coordinate of a_i−a_j is in {−1,0,1}. Since a_m=0, each row is integral and may have at most two consecutive values. Write its higher-value index class as H, of size h. Its attainable row values on the slice are, up to a fixed constant, the exact interval of integers
```
max(0,k−m+h), …, min(k,h).
```
Its width is min(k,m−k,h,m−h). Therefore it fits between two successive Boolean values precisely as stated. In b=b0+k A_m+Dβ there is exactly one choice of β_j when this width is one, and two when it is zero. Different β are distinct by injectivity. Testing two different k gives two required cosets b0+k A_m+im D; equality of the cosets forces A_m∈im D over the real vector space.

Small witness: with m=4,k=2 and B=2 take a_1=(1,1) and a_2=a_3=a_4=(0,0). The same named input bit is visible on both bridge rows but the physical reference may be shifted by any common A_4, even outside the bridge span. With k=1 one can instead use a row that is 1 on two chosen input sites, which would have width two at k=2.

This extends the [full-cube slice gluing](https://github.com/eliottcassidy2000/math/commit/751145d692b081063358bc3198f020fdfb740819) in a different direction than allowing redundant covers. Archive analogues: [comb permutation raw tariffs](https://github.com/eliottcassidy2000/math/commit/0ac3f5a36732f07e43dd25f023a336ad7cb26047) distinguish fixed totals from named bits; [carry-free Zeckendorf boards](https://github.com/eliottcassidy2000/math/commit/80b6a2b6dbd7749e35928d523b1d81670f617789) use a row span before checking actual value restrictions; [exterior Clifford carry](https://github.com/eliottcassidy2000/math/commit/7363f35907263e494fecd690eb9b9902adbdf954) illustrates that requiring multiple observable grades can reveal a shift hidden on one grade.
