# The exact 4/3 words are indexed by other perfect matchings

The [Petersen collar identity](https://github.com/eliottcassidy2000/abstract-structures/blob/0349dfd3c70bcc3af69a5596fae6e0a756344ef9/research/petersen-perfect-matching-collar-matrix-stretch.md) gives W_r(x)=4·3^(r−1)|x|−C₂(x), with C₂ the count of vertices using both nonmatching ports. The [oriented two-factor characterization](https://github.com/eliottcassidy2000/math/blob/416de1fc68370aab63404b621a8337aedb4885fc/research/petersen-four-thirds-oriented-two-factor-matrix-collar.md) locates the zero-slack words among alternating cycles. There is an exact matrix counter for all of them, and a small local tensor that prices the nonsaturating words.

## A perfect matching bijection

On a cubic graph G with a fixed perfect matching M, a nonzero even word reaches stretch 4/3 at every depth iff x=M△M' for a perfect matching M'≠M. Indeed C₂(x)=0 iff at every visited vertex one used edge is in M and one outside it. Toggle those used edges in M: every visited vertex loses one matched edge and gains exactly one; untouched vertices retain theirs. Conversely the difference of two perfect matchings has exactly that marked port pattern. Thus the number of nonzero tight words is exactly the number of perfect matchings minus one, independent of the collar depth. In Petersen this gives five tight words. Moreover `4·3^(r−1)|x|−W_r(x)` counts the degree-three vertices in the tentative edge set M△x: every vertex has degree one or three, and a vertex using both nonmatching edges leaves all three. Therefore this defect is detected by one specific local port pattern, not by a bare arc total.

## Contract the marked matching to compute the whole profile

Contract M to a four-regular multigraph but preserve its two named pairs of ports at each contracted vertex. Choose a binary word y on the nonmatching edges. It extends uniquely to an even word x iff the four chosen bits at each contracted vertex have even sum; its matching bit is the common parity of the two port pairs. The collar weight is then read from the following complete local table, where a,b∈{0,1,2} are the numbers of chosen edges on the two shores. Sum the contributions to C₁ and C₂ over the contracted vertices:
```
(a,b)       (0,0)  (1,1)  (2,0)  (0,2)  (2,2)
C₁             0      1      0      0      0
C₂             0      0      1      1      2
```
All other pairs are forbidden. Multiplying the corresponding monomials u^C₁ v^C₂ on shared binary edge labels and summing yields the exact bivariate enumerator. Since |x|=2C₁+C₂ the same tensor prices every depth. Cutting the graph into pieces gives matrices indexed by the same exposed bits on both sides; gluing sums over that common index. Forgetting which ports form a pair confuses (1,1) with (2,0): same total two, different signature. This is precisely the failure mode in the [marked matrix product dictionary](https://github.com/eliottcassidy2000/math/commit/313f190b3d17f60e3245921a39d1e4cb3fde3ac6), here with explicit collar weights.

This is a property of the specified two-phase collar schedule, not a universal assertion about every optimal nonlocal section.
