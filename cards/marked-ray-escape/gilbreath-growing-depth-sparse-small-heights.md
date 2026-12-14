# Isolated small heights are sparse at a growing Gilbreath depth

The [growing-depth catalog sieve](https://github.com/eliottcassidy2000/math/blob/fc6e82214b3a551cc9d66575a052f8e9247839a3/research/gilbreath_actual_prime_loglog_depth_small_alphabet_sieve_20261214.md) bounds a whole low-complexity run. That does not by itself control isolated zeros. Here is a version that does. This supplies a growing-depth positivity input for the [local resonance moat](gilbreath-multiple-late-resonance-density.md), though it does not localize the resulting defects at the wall.

Fix ε,c₀,δ>0 with δ≤1, and 0≤θ<1. Put L=log X, γ=δ(1−θ). Take a physical prime interval as in the catalog theorem, of width X^ε≤H≤X and with at least c₀H/L consecutive odd-prime half-gaps. Uniformly for 1≤d≤γ log L/100, at most (δ+o(1)) of the complete row-d columns have height ≤L^θ. Counts of zeros are included. The o(1) is uniform for fixed ε,c₀,δ,θ. No assumptions about the ordering of those small heights.

## Proof by blocks with freely chosen exceptional positions

Set k=max(d,ceil(100/γ)), s=d+k+1, β=γ/100, and cap all input gaps at B=ceil(L^(1+β)). In a k-output cone each retained output is at most B. The loss from cones containing a cap-violating input is O(sH/B)=o(H/L). A block rich in small outputs has at least j=ceil(δk) such positions. Choose j of them at cost at most 2^k. Prescribe their values at cost O(L^θ)^j and allow every other output anywhere in [0,B]. Fix the initial d−1 shape coordinates after extracting the common shift of all gaps. The same newest-gap inverse costs at most 2^d per prescribed output, even for these arbitrarily scattered positions. Thus all the bounded-gap shapes cost at most
```
 (2B+1)^(d−1) · 2^(dk+k) · O(L^θ)^j · (B+1)^(k−j).
```
Apply the uniform Selberg estimate and common-shift average from the linked theorem. The main term has an additional factor B L^(−s) times exp(O_ε(s log(2s))), with its polynomial-in-s factors absorbed. In base L the net exponent is at most
```
 −1 + β(d+k) − (1+β−θ)j + dk log(2)/log L + o(s).
```
Here β(d+k)≤.02γk, the negative term is at least γk in magnitude, and the inverse cost is at most .007γk. Since s≤2k+1, the remainder is uniformly o(k) and for large X the total is at most −1−γk/2. The H^(3/10) Selberg error times exp(O((log L)^2)) is negligible. Thus the number of rich k-blocks is o(H/L), counting also the discarded gaps.

Partition the consecutive complete row into disjoint k-blocks (discard the last fewer than k). In nonrich blocks the small heights occupy less than a δ fraction. For rich blocks we need the little-o to absorb a factor k: the displayed bounded-gap saving does so, and the cap loss times k is O(skH/L^(1+β))=o(H/L). The discarded fringe is negligible relative to c₀H/L. This proves the assertion without replacing the unknown pattern by a consecutive zero run.

For any fixed number of neighboring eligible depths one can take the union of the exceptional sets, yielding large heights on a common set by choosing a smaller δ first. The result reaches a depth constant proportional to δ(1−θ) times log log X; the assertion is not uniform as δ→0 or θ→1. It neither controls unrestricted depths nor a specified wall position. The marked information kept here is where the tested small outputs occur, not just a scalar alphabet size.
