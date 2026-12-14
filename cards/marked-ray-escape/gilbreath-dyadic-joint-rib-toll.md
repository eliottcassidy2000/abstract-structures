# Sharp joint Pascal toll at a dyadic rib pair

Combine [Shannon's two-rib parity accounting](https://github.com/eliottcassidy2000/math/commit/e29be53b6b40aa4532deb1a61d72e95866e8ddab) and the [atlas's active-event exit counter](gilbreath-two-height-rib-counter.md). The opposite-edge reads are not independent. Their exact weighted joint minimum has a simple recursion.

Let n=2^k and take a top binary word a of length n with odd weight. Write L and R for the left and right edge parity words in the adjacent-XOR triangle, in order of depth, from 0 to n−1. Here XOR is precisely the four-vertex comparison in the cap-two chart. For positive real α,β,

    min (α wt(L)+β wt(R)) = min_{0≤j≤k} (α 2^j + β 2^(k−j)).

In particular the unweighted minimum is 2^(floor(k/2))+2^(ceil(k/2)), of order sqrt(n). Odd total parity is essential: an all-zero top would have zero cost. This statement is about the two full inner parity words, not about how much of either rib a single real spine must traverse.

## Proof

Index a word by subsets of k bits. Lucas's theorem in its binary form follows from (1+z)^(2^i)=1+z^(2^i) over F2. Thus L is the lower subset transform of a and L[n−1] is the total parity. Reversing the physical top replaces each subset by its complement; the right edge R is the lower subset transform of that reversed top. In one bit, the lower subset transform sends (a0,a1) to (a0,a0+a1), is its own inverse, and conjugates reversal to the upper transform (b0,b1)↦(b0+b1,b1). Tensoring yields R=ZL, where (Zb)[S]=sum_{T⊇S} b[T] in F2.

Let M_k(α,β) be the weighted minimum for (b,Zb) with last bit b[n−1]=1. Split b=(u,v), so v ends in 1 and Zb=(Z'(u+v),Z'v). If u ends in 0, then u+v and v both end in 1. Their weights individually do not exceed wt(u)+wt(v), so averaging the two lower-rank costs with weights (α,2β) gives the lower bound M_(k−1)(α,2β). If u ends in 1, u and v both end in 1. Now each of wt(Z'u) and wt(Z'v) is at most wt(Z'(u+v))+wt(Z'v). Averaging the costs with weights (2α,β) gives M_(k−1)(2α,β). Both branches attain their optimum: set u=0 or u=v respectively. Since M_0=α+β, iteration gives the formula. The extremizers produced by this proof have b the indicator of a coordinate face through the all-ones index. Equivalently the extremizing physical top a can be chosen with a single odd position.

## What this pays for

In a two-height m,2m block with odd total normalized parity, from depth one onward every inner boundary bit 1 costs m on a preserved rib. Removing the two depth-zero bits reduces the unweighted lower bound by at most two. Therefore at least one of the two ribs receives at least half the resulting count of active events by closure. For a pair of protected ribs, keeping both through closure has a deterministic sqrt(n) lower bound on the summed charge. This does not force a wall path to use the expensive side, and it does not assume real prime runs have only two heights. On arbitrary positive m-multiple inputs each parity-one cell still charges at least m, so the lower bound on the parity contribution itself needs no bound on the heights.
