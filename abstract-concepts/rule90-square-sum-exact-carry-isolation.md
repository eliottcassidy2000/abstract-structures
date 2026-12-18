# Rule 90 on square-sum edges: the exact isolated fraction is 23/32

Call an edge i+j=s² carry-free if i&j=0. Equivalently, the binary support of i lies in that of s². We allow all square-sum edges here, not only primitive Farey parents.

**Theorem.** In the infinite carry-free graph, the nonisolated positive vertices are precisely
`i ≡ 0 or 1 (mod 8), or i ≡ 4 (mod 32)`.
Thus their density is 9/32, and the permanently isolated fraction is 23/32. Any Hamilton path of the full graph on 1,...,n has at least `I(n)` carrying edges, for n≥2, where I(n) is the exact count of the other residue classes in that prefix. This is at least (23/32)n−O(1).

Proof. If s is odd, s² has low three bits 001, so i modulo 8 must be 0 or 1. If s is 2 mod 4, the low five bits of s² are 00100, so i≡0 or 4 mod 32. If 4 divides s, the low four bits of s² vanish, requiring i≡0 mod16, already included. Conversely choose L≥5 with 2^L>i. For i≡0 mod8 choose an odd square s²≡i+1 mod2^L, and for i≡1 mod8 choose s²≡i mod2^L. The chosen right side is 1 mod8, hence an odd square modulo 2^L: the elementary lift adjusts a root by 2^(k−1) to choose either lift from 2^k to 2^(k+1), starting at k=3. For i≡4 mod32, solve u²≡i/4 mod 2^(L−2) by the same argument and take s=2u. In each case lift a fixed residue solution to arbitrarily large s. Then j=s²−i is positive, distinct from i, and subtraction borrows no bits because i's support is contained in s². The carry-free edges used by a Hamilton path form a forest on at most n−I(n) vertices, and hence there are at most n−I(n)−1 such edges. Subtract from n−1 to obtain the bound.

At n=25, the only four actual carry-free edges are 1–8, 1–24, 8–17 and 9–16. The full path census realizes all four in three paths and exactly three in the other seven. The sharp minimum carrying count there is therefore 20, not just the bound 17 from the permanently isolated classes.

**Primitive subgraph.** If additionally gcd(i,j)=1, an even square total is impossible on a carry-free edge: an even sum with disjoint support forces both parents even. The odd-square construction above can impose gcd(i,s)=1 by CRT, by choosing s≡1 at each odd prime dividing i, so the eligible primitive vertices are exactly i≡0 or 1 mod8. This sharpens the exact one-row example at 25: the carry deleted at 7–18 is a persistent vertex issue, not a rare boundary artifact. It also distinguishes removing carries from safely recording their position.

[Hardy’s first-25 Farey/Rule 90 atlas](https://github.com/eliottcassidy2000/numerology/blob/ad625185ee630bee58e992165cc0922357c1e8d2/atlases/first-25-farey-parents-square-sums-rule90.md) · [Seam and degree proof](https://github.com/eliottcassidy2000/math/blob/ec3217ae2898e935b070f4846ea63ecf3fc72e9e/research/first-25-square-sum-seam-and-beatty-degree-threshold.md)
