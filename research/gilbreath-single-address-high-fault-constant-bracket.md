# Single-address guarded products: a high-fault constant bracket

At the full address s=4M−1 with factors 4i, let R_min(M,D) be the least length of a fixed guard bank of Hamming distance D. Repetitions are allowed. For M≥1024,
```
R_min(M,D) ≥ ceil(15D/11).
```
When M tends to infinity and D much exceeds M/log M, a single-address fixed bank attains
```
R_min(M,D) ≤ (3/2+o(1))D.
```
The upper bound can use exact ratios or one common prime modulus of O(M/log M) bits. The lower bound continues to hold after any modular reduction but is only for this one address and for fixed banks. It is not an adaptive lower bound.

## The biased guard

Improve the [fair-guard antichain argument](https://github.com/eliottcassidy2000/abstract-structures/blob/dcf9850e3e133b1d29a1439459646a80d49c60e3/research/gilbreath-guarded-mask-high-fault-one-address-antichain.md) by retaining each factor independently with probability 2/3. For any signed mask difference, pick three differing sites if possible and condition on all other retained sites. In the triple, two selections with equal signed sums of logarithms cannot differ at one position (the weights are nonzero) or at two (their absolute values are distinct). Thus each fiber is a singleton or a complementary pair. A singleton has probability at most 8/27 and any complementary pair has probability at most 1/3; this bound does not require any relation among the factors. For supports of size one or two the zero-sum event requires that all differing sites be omitted, with probability at most 1/3. So every differing pair is separated with probability at least 2/3.

We still have the stronger O(1/√s) collision bound at support size s. Condition outside the more numerous sign class and apply the antichain estimate within it: all weights there have the same sign, and biased antichain measure is at most the maximum point probability of Binomial(ceil(s/2),2/3), up to using the actual class size. Equivalently use the LYM inequality (the expected intersection with a uniform chain is at most one) and the maximum binomial point mass. The number of supports at most √M is exp(O(√M log M)). For R=(3/2+δ)D, with δ tending to zero slowly enough that δ²D≫√M log M, the binomial lower-tail bound and a union bound handle all small supports. For larger supports, failing distance D needs at least R−D+1 collisions of probability O(M^(-1/4)) each; a union bound over their positions and all 3^M signed differences is exp(−Ω(D log M)+O(M))=o(1). The common modulus preserving the exact output pool is the one in the earlier one-address proof.

## A six-site certificate beyond the three-factor bound

Use the six sites i=1,4,16,64,256,1024. Their factors are 4^1 through 4^6. On these sites and with outside bits zero, the exact report is determined by the sum of retained exponents. Encode six-bit test masks as integers (site 1 is the low bit). Give the following mask pairs the indicated nonnegative integer weights:
```
[[0,1,3],[0,4,4],[6,16,2],[0,16,3],[0,32,3],[17,32,1],[0,8,3],[24,36,1],[12,33,1],[0,2,4],[10,32,2],[3,4,2],[9,16,1]]
```
The weights total 30. Every guard separates pairs of total weight at most 22, so a bank separating every pair in at least D rows must have 22R≥30D. This is an integer certificate, not a floating LP bound. The maximum is verified exhaustively by:
```js
const W=[[0,1,3],[0,4,4],[6,16,2],[0,16,3],[0,32,3],[17,32,1],[0,8,3],[24,36,1],[12,33,1],[0,2,4],[10,32,2],[3,4,2],[9,16,1]];
function wt(g){let s=0;for(let j=0;j<6;j++)if(g>>j&1)s+=j+1;return s;}
const hit=Array.from({length:64},(_,g)=>
 W.reduce((s,[a,b,w])=>s+w*(wt(g&a)!==wt(g&b)),0));
if(W.reduce((s,x)=>s+x[2],0)!==30 || Math.max(...hit)!==22)
 throw Error("weighted cover");
```
For comparison a three-factor relation plus its three singleton tests yields only 4/3: for every guard at least one of those four pairs collides. The six-site gadget uses overlapping exact product identities to strengthen it. Closing the gap between 15/11 and 3/2 remains a separate optimization problem.

The [guarded computation atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-computation/README.md) keeps legal local queries distinct from total information. Archive draws: [fractional F5 packing](https://github.com/eliottcassidy2000/math/commit/b275cbfdf2dc5f2aeb15d4145a0c2dc764d03c97) illustrates weighting failures instead of counting query types; [fractional shift packing](https://github.com/eliottcassidy2000/math/commit/661ab38be36130b6b5971488e8ac122d1d315b42) suggests separating support scales before the union bound; [Pascal last-zero collision supports](https://github.com/eliottcassidy2000/math/commit/ff23e14ab221d7406173bee357fc15ad82b45878) distinguish a small obstruction witness from the full ambient register. No result asserts that the arbitrary bit masks occur among consecutive primes.
