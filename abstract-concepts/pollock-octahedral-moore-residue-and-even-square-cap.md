# Two other Pollock lanes: the only octahedral Moore residue graph, and the sharp even square cap

The five-term tetrahedral and seven-term octahedral assertions should be kept separate. [Brady](https://arxiv.org/abs/1509.04316) proves seven positive octahedrals suffice above exp(10^7), not an all-height result. In the other Platonic lanes [Basak, Dong, Saettone and Zaharescu, Theorems 1.5–1.8](https://arxiv.org/html/2608.08019v1#S1) prove that the original 13/21 claims are false; the sharp replacements are 15/22, with only the stated finite exceptions to 13/21. Their effective bridge (§9) combines reflection pairs, a ternary quadratic representation, and control of singleton residues and their sizes. It is the size control, not just modular existence, that is relevant to the remaining two conjectures.

## The octahedral Cayley graph

For O(x)=(2x³+x)/3 let A_m be its integer value set modulo m, including zero, and join vertices a,b of Z/m when b−a is a nonzero member of A_m. The set is symmetric since O is odd. Use the set of values, rather than assuming the index is a function of its residue modulo m at 3. The [earlier local Pollock atlas](https://github.com/eliottcassidy2000/math/blob/05d03d909b4dfc75c271d3d8a716c8f0c8274494/05-knowledge/results/paley27_moore_seven_pyramidal_pollock_20261209.md) already proves two summands suffice modulo any modulus. We get the exact port counts and Moore classification.

For p>3 put s=χ_p(−3). For f=3O and distinct x,y, the equation f(x)=f(y) is equivalent to x²+xy+y²=−1/2. Completing the square yields the nonzero norm shell (2x+y)²+3y²=−2, which has p−s points by the split product count or the finite-field norm count. Let r be the number of diagonal points; these are the critical points. Each gives a two-point fiber (the double root has a distinct simple companion −2x). Distinct critical points have distinct values, since the cubic is odd and a nonzero critical point has nonzero value. Every two-point fiber arises this way. With N_j the number of j-point fibers, N₂=r and 2N₂+6N₃=p−s−r. It follows that
```
|A_p|=(2p+s)/3.
```
Every attained value has a simple preimage, giving all its lifts at every power p^k. The octahedral map is bijective at 2^k by its unit derivative and identity modulo 2. At 3, the identity O(x+3^(k+1)t)≡O(x)+3^k t (mod 3^(k+1)) yields surjectivity at every power starting from the vacuous modulus one. CRT therefore preserves the local value sets, using index precision k+1 at 3 and k elsewhere. Every residue is a sum of two values; for p>3 this also follows from |A_p|>p/2, then lifts.

At m=5 the graph is exactly the Moore cycle C5, since A_5={0,±1}. For every other m≥3 the graph has a triangle. For primes p≥7 the nonzero image has more than p/2 elements, so for any nonzero image element a the nonzero image intersects its translate by a; this gives a triangle. At powers p^k with p≥5 and k≥2 the zero residue cylinder contains a complete p-vertex subgraph. At 2^k and 3^k the graph is complete, and with two distinct prime factors CRT gives a triangle using two nonzero axial generators and their difference. Thus there is no degree-three Moore graph anywhere in this octahedral series. This is modular saturation with collisions, and does not imply a positive integer representation in the required height range.

## Sharp four-pair height constant at even residuals

For a cubic H and a center m,
```
H(m+a)+H(m−a)=2H(m)+H''(m)a².
```
So r balanced pairs give the sum of r squares in units H''(m), under a common coordinate cap determined by positivity. For three pairs the Legendre obstruction 4^j(8l+7) persists. Even Legendre-admissible values just above cap² can fail: when the cap is 2^j−1, all representations of 4^j by three squares come from (±2^j,0,0) by permutation, since mod 4 forces all coordinates even at every descent.

For four pairs, **every even k≤(3/2)M² is a sum of four integer squares with all coordinates at most M in absolute value**, and the leading constant 3/2 is sharp. By Lagrange take a≥b≥c≥d≥0 with norm k. If a≤√(2k/3), there is nothing to do. Otherwise apply the order-four Hadamard matrix with sign rows ++++, ++−−, +−+−, +−−+ to (a,b,c,−d), then divide by two. Each output is integral because the parity of the sum of the inputs equals that of k. The norm is unchanged and the largest output in absolute value is at most
```
(a+b+c−d)/2 ≤ (a+√(2(k−a²)))/2 ≤ √(2k/3).
```
The final function decreases above a=√(2k/3). For sharpness use k=6·4^j and M=2^(j+1)−1. Modulo 8 every four-square representation at a positive rung has all entries even; the only absolute profile at norm 6 is (2,1,1,0), so a coordinate of size M+1 is unavoidable. The ratio k/M² approaches 3/2. For positive indices take the cap one below the ordinary center; for shifted tetrahedrals reduce it by two.

This gives an exact common-centered eight-term band, not coverage by five or seven or unrestricted coverage by eight. It separates the square-shell height repair from the still-open choice of centers and bounded singleton indices.
