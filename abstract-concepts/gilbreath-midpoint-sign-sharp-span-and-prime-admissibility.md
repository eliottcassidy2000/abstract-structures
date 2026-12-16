# The midpoint sign switch has a sharp realization cost

The [midpoint transport theorem](https://github.com/eliottcassidy2000/math/blob/201bbf9399a6b2aa83fbe3295e63e7755549bb7a/research/gilbreath-one-midpoint-sign-full-interior.md) attains every even interior mask modulo eight at one frozen sign reference. Here is the exact cost of realizing that reference by *strict* absolute differences of positive integer half-gaps. The distinction between a locally admissible offset set and consecutive primes remains essential.

Let P=2H be dyadic, H≥4. In the decreasing orientation studied first here, all comparisons have left parent larger except the first comparison forming row H, which has right parent larger. The minimum sum of the P positive half-gaps is
$$
 2^P-2^H+\binom{2H}{H/2+1}-\binom{H}{H/2-1}.
$$
It is attained uniquely. At P=8,16,32 this is 292, 69,592, 4,322,939,120. Thus the span cost grows asymptotically like 2^P in half-gap units; full binary rank does not mean a short physical packet.

## Backward construction and sharp bound

Let t_r be the rightmost entry of row r, numbered from 0 at the half-gaps to P−1 at the apex. Strict comparisons mean each t_r and every other entry is at least 1. Recover each row by signed suffix summation:
$$
 x_{r,i}=t_r+\sum_{j\ge i} s_{r+1,j}x_{r+1,j},
 qquad s_{H,0}=-1,
$$
with every other sign +1. The only additional positivity test needed, beyond the rightmost entries, is x_{H-1,0}; once that entry is positive all rows below are automatically positive. With every t_r=1 this one entry is zero. The formal baseline source sum B is 2^P−1−2^H: changing that one sign from the all-positive powers-of-two array subtracts 2^H from the first position of row H−1 and thus from the first position only of every earlier row.

Write e=t_{H−1}−1 and z_k=t_{H+k}−1 for 0≤k≤H−1. The change in x_{H−1,0} per unit z_k is D_k=binom(H−1,k+1)−binom(H−1,k), and e contributes one. Other row H−1 positions j=1,…,H receive e and binom(H−j,k+1) per unit z_k, by repeated suffix summation. Their weights in the initial sum are binom(j+H−1,H−1); the weight at j=0 is one. The weighted cost of z_k *off* position 0 is therefore C_k=binom(2H,H−k−1)−binom(H,k+1), by Vandermonde. All these costs are nonnegative. Increasing any t_r below row H−1 costs positive source sum without helping x_{H−1,0}.

If e≥1, the sum is at least B+binom(2H,H), including the necessary x_{H−1,0}≥1. If e=0, some z_k≥1 with D_k>0 is necessary, so the sum is at least B+1+min(C_k : D_k>0). The positive D_k indices are 0≤k≤H/2−2; C_k is strictly decreasing there (the first binomial decreases and the subtracted one increases). This bound is strictly better than the e≥1 bound. Take one unit at k=H/2−2, and D_k−1 units at k=H−1; the latter has D_{H−1}=−1 and zero off-position cost. This gives x_{H−1,0}=1, attains the lower bound, and all the equality conditions force these choices.

## Width eight: the local prime wheel charges another 58 units of span

At P=8 the optimal half-gaps (144,79,37,17,8,4,2,1) have span 584 in prime units but cover all classes mod 3 in their nine prefix offsets. The minimum **prime-admissible** span is **642**, uniquely attained at half-gaps (152,85,42,21,11,6,3,1), or offsets
$$
 (0,304,474,558,600,622,634,640,642).
$$
All are even, and their offset sets occupy respectively 2,4,4 classes modulo 3,5,7. Larger primes cannot be obstructed by just nine offsets.

For exact replay put t=(1+x,1+y,1+l,1+e,1+v,1+w,1+z,1+q). The strict sign test is e+2v−2z−q≥1 and the half-span is 239+70e+54v+22w+2z−q+8x+28y+56l. Substituting the sign inequality bounds the half-span below by 240+69e+52v+22w+4z+8x+28y+56l. To reproduce the cutoff, loop over e,v,z in 0…1, w in 0…3, x in 0…10, y in 0…2, l in 0…1, and q in 0…e+2v−2z−1 (skip empty ranges). Keep only half-span ≤321 and reconstruct using the suffix formula. There are 14 tapes: 12 fail mod 3, one fails mod 5 only after passing mod 3, and the displayed tape passes. Admissibility does not supply a prime translate or exclude intervening primes. The sharp span applies to this one exact orientation, not all full-rank single-negative references.

This prices total span, rather than the separate [maximum-gap Catalan bound](https://github.com/eliottcassidy2000/math/blob/1b53400faaa84e1b27ed2293c8e97fdba24bdb17/research/gilbreath-midpoint-negative-height-catalan-barrier.md). The [general sign-chamber lift](https://github.com/eliottcassidy2000/math/blob/77cd674039774c22c6897db4043cf89304e83a02/research/gilbreath-frozen-sign-chambers-admissible-prime-gap-lift.md) guarantees admissibility via scaling, not minimal span.

For the adjacent atlas idea, compare [hybrid read budgets](https://github.com/eliottcassidy2000/abstract-structures/blob/87251c0b435cec74d6e8bd164e23b40be1d60f9c/abstract-concepts/gilbreath-33331-hybrid-bin-moment-exact-budget.md): an algebraically sufficient menu and the cost of making that menu available on physical inputs are different questions.

## Opposite orientation: smaller integer minimum, larger wheel minimum at width eight

[The prefix-sum realization](https://github.com/eliottcassidy2000/math/blob/83b197935744026546dd4cc2025d0af15656abf5/research/gilbreath-midpoint-positive-gap-lift-and-affine-prime-template.md) uses the opposite convention: right parent larger everywhere except at the first comparison in row H. This is a different actual comparison chamber, not just a reflection of the displayed row (reflection exchanges the two boundary sites). Its integer optimum has sum 2^P−1. Both have the same frozen response rank: negating all gate signs multiplies every path from a fixed gate to the output by the same sign since they all have the same length.

At width eight, the opposite chamber's *prime-admissible* optimum is 654 in prime units. Its unique minimizing half-gap row is (3,4,6,12,23,43,81,155). For a finite certificate, now let t_i be the **minimum** in row i. Reverse by signed prefix summation, subtracting the minimum of each primitive prefix and adding t_i. The location of the minimum is fixed: index 0 except in row 3, where it is index 1. So the half-span is affine in t_i:
```
255 + dot((8,28,56,70,56,28,8,1), (t_i−1)_{i=0…7}).
```
The weights follow by incrementing one t_i at a time in this linear inverse. Enumerate nonnegative excesses t_i−1 with weighted sum ≤72, reconstruct, and reject a prefix offset list if it fills the residue classes modulo 3, 5, or 7. The only admissible list in this budget is (0,6,14,26,50,96,182,344,654). Thus between these two global sign orientations, the shortest integer tape has prime-unit span 510 but the shortest admissible one is the decreasing chamber's 642: the wheel reverses their order. Neither supplies an actual prime translate.
