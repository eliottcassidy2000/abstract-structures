# The first surviving binary Smith layer of a merged dyadic grid

The [rank-one mod-2 clock on an equal square](https://github.com/eliottcassidy2000/abstract-structures/blob/3c6d190c641e4a7dec926ca14a91aada81254e3d/abstract-concepts/moonshine-separate-axes-and-diagonal-moment-collapse.md) and [higher-bit first-wall test](https://github.com/eliottcassidy2000/math/blob/b3eba93bfd5f01e97665b8d4cfdc2fe499548fc8/research/littlewood-merged-grid-first-wall-catalan-valuation.md) concern different parts of the same moment record. Here is the exact first nonzero layer of the entire Hankel matrix, not just the first wall.

**Result.** Use an even number q of identical path axes of side n=2^a−1, a≥2. Merge the axes by summing their transfers and take the corner moment. Write t=v₂(q). There is one unit Smith factor, none with valuation 1 through t−1, and exactly R−1 with valuation t, where

    R = max(4,2^a−2).

All other factors are divisible by 2^(t+1) or zero. Take the Hankel block on indices 0,...,N−1 for any N≥R. On the 7×7 square this gives five factors of valuation exactly one, even though the first-wall moment itself vanishes modulo four.

## A p-fold clock loses a digit at a time

Let the normalized one-axis moment sequence have m₀=1, and let M_r(q) be the rth merged moment for q identical copies (multinomial convolution of the sequences). For any prime p and any r>0,
    
    M_r(q) ≡ (q/p) M_r(p)  (mod p^(t+1)),   t=v_p(q)≥1.

For q=p the p-divisibility comes from cyclically rotating the p exponent slots in the multinomial. The only fixed nonzero exponent vector has all exponents j>0 equal, and the corresponding multinomial is itself divisible by p. Now assume the positive moments of a p^(t−1)-axis block are divisible by p^(t−1), t≥2. In the next p-fold merge a term with one positive exponent contributes to p M_r(p^(t−1)). Terms with at least two positive exponents get at least 2(t−1) valuation from the moments and one further factor p: either their cyclic orbit has size p or the constant-exponent multinomial is p-divisible. Since 2(t−1)+1≥t+1, they disappear at the displayed precision. This proves the claim for powers, together with divisibility by p^t. Merging q/p^t blocks then has the same single-positive-exponent rule mod p^(t+1), because all terms with two positive exponents carry p^(2t). The norm stays 1.

## What the first surviving bit reads on two axes

At a corner on the path n=2^a−1, the odd-order moments vanish and the set of half-indices of odd-valued even moments is I={2^j−1:0≤j<a}. This follows from the Catalan parity test and A_n^n=0 mod 2, as in the linked dyadic note. For a square, pair the terms of the merged moment at order 2h by i↔h−i and divide by 2. The first-bit formula is
    
    M_(2h)(2)/2 ≡
      #{i<j : i+j=h, i,j∈I, i & j=0}
      + [h even, h is a power of 2, h/2∈I]     (mod 2), h>0.

Indeed the off-center terms use the parity of binomial(2h,2i), and the possible center uses half of binomial(2h,h), which is odd exactly when h has one set bit. Two positive members of I share their low 1 bit and cannot contribute off center. The only surviving center is h=2. The nonzero bits are therefore precisely at physical orders 4 and 2(2^j−1) for 1≤j<a. Their largest index is R. By the p-fold congruence, dividing positive q-axis moments by 2^t reproduces the same first surviving bit.

## Read the Smith factors, not just the moments

Use the unit norm in the top-left of the Hankel matrix to eliminate row and column zero over the integers. The remaining entries are M_(i+j)(q)−M_i(q) M_j(q), i,j≥1. Divide this residual block by 2^t. The product term vanishes mod 2, leaving the first-bit sequence above. On indices 1,...,R−1 the block is anti-triangular with a unit anti-diagonal, and rows indexed R or higher vanish. Thus its rank mod 2 is exactly R−1. This proves the Smith-factor count, allowing singular factors. Literal walk recurrence mod 4 matched every square from side 3 to side 63 on the dyadic ladder.

The mechanism distinguishes off-center carry-free Pascal pairs from the single surviving central carry. It is a separate calculation from the first wall and does not infer anything about Gilbreath's actual prime inputs or the Moonshine VOA.
