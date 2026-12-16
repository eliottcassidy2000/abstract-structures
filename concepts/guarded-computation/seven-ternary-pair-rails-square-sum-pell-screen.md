# The adjacent pairs at 7, 21, 63: square-sum edges and the missed return at 21

Set L_k=(7·3^k−1)/2 and U_k=L_k+1 for k≥0. These give (3,4), (10,11), (31,32), then (94,95). The common marked coordinate is S_k=7·3^k=2L_k+1=2U_k−1; differently colored rails matter.

## Literal square-sum graph

No lower endpoint has *any* edge to a member of the two ladders.

* Lower–lower sums are −1 mod 7.
* Mixed sums of equal rung have valuation one at 7. For a gap d>0, the sum is 7·3^i(1+3^d)/2, where i is the smaller index. To be a square, i must be even, and 3^d must be −1 mod 7. Hence d≡3 mod 6, in particular d is odd. Cancelling the square 3^i and one factor 7 forces 1+3^d=14s². Modulo 8 the left side is 4 and the right side is 0 or 6.

For upper–upper, 2x²=7(3^i+3^j)+2 implies both indices are even: modulo 8 the right side would be 4 for two odd indices or 6 for mixed parity, both impossible. Write the gap as 2d and i=2r. Then the exact edge criterion is

    x²−D_d y²=1,   D_d=7(1+9^d)/2,   y=3^r.

Each fixed positive gap permits **at most one edge**. Namely compute the fundamental positive Pell solution (x₁,y₁). The edge exists iff y₁ itself is a power of 3, and then r=v₃(y₁). Here D_d is nonsquare since 9 has order three mod 7 and 7 occurs exactly once in D_d. Also D_d≡2 mod3. Put α=x₁+y₁√D_d. The Pell y-coordinate y_m of α^m is divisible by y₁. Even m gives an even y_m by the double-angle identity, so it is out. If y₁=1, then x₁≡0 mod3 and for odd m the reduction of α^m in F₉ has nonzero √D_d coordinate (α²≡−1); no y_m beyond y₁ can be a power of 3. If y₁ is a positive power of 3 divisible by 3, unramified 3-adic lifting gives v₃(y_m/y₁)=v₃(m): apply LTE to α and α⁻¹, whose difference is 2y₁√D_d. Equivalently expand powers prime to 3 modulo the next digit and iterate cubing. For m>1, binomial expansion gives y_m/y₁≥m x₁^{m−1}>m, so it cannot equal 3^{v₃(m)}. This proves the criterion.

Gap two has (D,x₁,y₁)=(35,6,1), hence **4–32 is its only edge anywhere**. Continued fractions for d=2,…,8 give no power of 3 in the fundamental denominator, so no additional edge at any rung gap up to 16. This does not settle all gaps. Independently, scanning the first 32 rungs returned only 4–32.

Every marked adjacent pair has graph distance exactly **three**, not infinity. There is no common neighbor since positive squares never differ by one. For arbitrarily large even a put c=(a²−S_k−1)/2 and choose the two intermediates a²−L_k and c²−U_k. The three sums are a²,(c+1)²,c². Smallest possible maximum vertex in the first three paths is respectively 13, 38, 32, witnessed by (3,13,12,4), (10,26,38,11), (31,5,4,32); exhaustive square-neighbor checks through one below each cap prove minimum. In particular the shortest path from 31 to 32 uses the earlier tower endpoint 4, even though the two marked endpoints never meet by a tower edge.

## Three different ways to read 7/21/63

* **Zsigmondy:** 7 is primitive in 2³−1; 63=2⁶−1=7·3² has no primitive prime at exponent 6, the [classical exceptional exponent](https://doi.org/10.1017/prm.2020.6), Theorem 2.2. The middle number 21 is Φ₃(4) and a divisor of 63, but it is never gcd(63,2^m−1): seeing 3 and 7 forces m divisible by 6 and then 9 is already visible. The gcd can be only 1,3,7,63. More generally the order of 2 modulo 7·3^k is 3 for k=0, 6 for k=1, and 2·3^{k−1} for k≥2. For k≥1 the order modulo 3^k is 2·3^{k−1}, by v₃(4^j−1)=1+v₃(j), and the 7-part has order 3. This binary clock is not a stopping-time clock.
* **Chan–Pak:** their [Conjecture 6.2](https://www.math.ucla.edu/~pak/papers/DominoPermanent16.pdf#page=17) names 7 and 21. The archive records proofs of those two exclusions via the strong-component bound and finite census, not a proof that all other odd counts occur. An explicit 8-vertex fixture with count 63 has outgoing bitmasks [6,8,10,145,231,207,143,7] (0-indexed vertices, bit j means arc to j). Replay the standard subset recurrence F(S,j)=Σ F(S−{j},i) over arcs i→j with F({j},j)=1. Appending k directed triangles with all arcs forward between blocks realizes every later rung 63·3^k. An ordinal sum has no return to an earlier component, so its count multiplies. This proves existence on this ladder, not that the missing rungs follow from Zsigmondy.
* **Collatz:** the affine identities L_{k+1}=3L_k+1 and U_{k+1}=3U_k−1 are exact. The positive plus rule uses that ascent only when k is even (L_k odd); the minus rule uses it only when k is odd (U_k odd). The other endpoint halves. Each pair therefore flips which rail has the legal ascent. Following every rung on one rail is not a legal Collatz orbit.

## Archive draws

* [Path-homology write-up](https://github.com/eliottcassidy2000/math/blob/efa9a183e3e217a4d600071dddb80038ed9596fa/06-writeups/research-document-for-mathematicians.md): the Paley(7) chain dimensions actually contain 7,21,63. These are dimensions, not Hamilton counts or primitive divisors. The same source distinguishes the two excluded counts from the 63 witness.
* [Berggren decorated-return ledger](https://github.com/eliottcassidy2000/math/blob/efa9a183e3e217a4d600071dddb80038ed9596fa/05-knowledge/results/berggren_target_return_20261111/INHERITANCE.md): an exact 3H+2 scalar return is not automatically stackable after forgetting its endpoint data. Compare the exact affine L/U rules here: they still need a parity mark to compose legally.
* [Checkerboard and signed Collatz hexagon](https://github.com/eliottcassidy2000/math/blob/efa9a183e3e217a4d600071dddb80038ed9596fa/05-knowledge/results/chess_tempo_nine_tiling_collatz_hexagon_20261204/README.md): its modular inverse ports require 3 to be a unit and explicitly fail at 63. The binary-order clock above does exist at 63 because 2 is invertible. Two clocks on the same residue board do not inherit each other's invertibility.
