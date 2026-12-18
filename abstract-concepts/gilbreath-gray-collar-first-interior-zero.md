# The leading and interior first zeros of a Gray collar have different laws

In the [balanced dyadic Gray family](https://github.com/eliottcassidy2000/math/blob/3b1f1fbaf789f2912d6ae606606dfdeefb1bcf6e/research/gilbreath-balanced-collar-maximal-gray-fibers.md), the first zero **anywhere** in the unsigned difference triangle occurs at depth 3 for every collar order and every allowed hidden address. It is born over the four central gaps. This is unlike the first **leading** zero: the [Mersenne Lucas lock](https://github.com/eliottcassidy2000/abstract-structures/blob/d78706798f643220deaf8b48069f4ceafb9c053c/abstract-concepts/gilbreath-dyadic-collar-first-zero-lucas-lock.md) pushes that zero all the way to depth 2r+1, and the [even collar recursion](https://github.com/eliottcassidy2000/math/blob/1bbc820ddd2a7c081d6650700538059dba266395/research/gilbreath-even-gray-collar-earliest-zero-exact-count.md) selects only a square-root subfiber at depth r+1.

Write N=2^r and d=|x−N|, which is positive and odd. The initial row is positive. The first difference row is
```
2,4,…,N/2, d, 2d, d, N/2,…,4,2.
```
For r=1 the exterior blocks are empty. Every adjacent pair of this row has distinct entries: within either exterior they are successive powers of two, where they touch d they have opposite parity, and the middle inequalities are d≠2d. Hence the second row is positive. Its two adjacent central entries are d,d, obtained from the middle d,2d,d. Their difference is zero at depth 3. This also specifies an exact recursive reason: the center carries equal unsigned values before either edge has to see a zero. The claim is invariant under common positive scaling, but concerns the wheel family, not actual consecutive-prime windows.

For an additional parity shortcut, write r=2^(ℓ+1)h+2^ℓ−1, where ℓ is its number of trailing ones. Write any tested depth as t=2^(ℓ+1)u+v. At t≥r, the leading edge is odd exactly if h is a binary submask of u and exactly one of the following holds: the top bit of v is 1, or its bottom ℓ bits are all 1. This is the two-slot Rule 90 mask in coordinates. It identifies possible leading-zero times but says nothing about the actual unsigned interior minimum.
