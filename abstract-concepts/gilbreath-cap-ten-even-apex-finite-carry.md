# Gap cap ten: exact even-apex carry from a bounded local bank

This is the even-height counterpart to [Riemann's cap-ten height-three gate and wheel replay](https://github.com/eliottcassidy2000/math/blob/f4cc266b7ad736bcb7c7203b8e8c2035bca4d237/research/riemann-gilbreath-real-prime-caps-eight-ten.md). It uses the [cap-three Boolean carry classification](https://github.com/eliottcassidy2000/abstract-structures/blob/3cce6e1c9d40a2bf4a1d42cb92ec591a7d5acc30/abstract-concepts/gilbreath-cap-three-all-parity-fibers-exact-degree.md), with the crucial extra condition that each marked cone has to come from small actual prime gaps.

Let a be n≥3 half-gaps from consecutive primes above 17, all ordinary gaps ≤10. Write B=Da, Q=D²a for ordinary absolute differences. The mod-3 rule gives B in {0,1,2,4} and Q in {0,1,2,3}: difference 3 in B requires adjacent raw half-gaps in the same nonzero mod-3 class; a 4 in Q would require a zero next to a 4 in B, repeating one of the extreme half-gaps 1 and 5, also forbidden. For a binary vector u of width l write P(u) for the XOR of u_j with j a binary submask of l−1.

Define a marker M on any nonempty interval w of B: M(w)=1 iff w uses only 1 and 4 and P([w=4])=1. For intervals of length at least two this is exactly the test that the corresponding apex is 3, by Riemann's saturation lemma (all ancestors of a maximum in a capped row must be at the two extremes). The mod 3,5,7,11,13,17 graph in that note excludes every marker supported on more than 32 original half-gaps.

Run the linear Pascal parity triangle starting on Q mod 2, and let s be the first depth at least 2 (in the original triangle) where the row is identically even; take s absent if there is no such row. The exact original half-gap apex is:

- absent: 1+2 M(B).
- s=2: 2 P(Q/2).
- s≥3: 2 P(m), where m_j=M(B[j .. j+s−2]) for j=0,...,n−s.

Indeed if s≥3 the previous parity row was identically one: its consecutive parities agree because the next row is zero, and it could not already be zero by minimality. Every entry there is therefore 1 or 3. Subtract its uniform 1 baseline, divide by 2, and take a binary Pascal read. Its height-three occurrences are exactly the marked length-(s−1) intervals of B. If s≥33 the marks all vanish by the wheel bound, so the even apex is exactly zero. If parity never dies and n≥33 the apex is exactly one. What remains for a height-two obstruction is an early or initial even row followed by a nonzero Pascal read of local marks. This limits the necessary nonlinear window to at most 32 half-gaps; it does not bound the width of the final XOR or prove the prime-2 wall.

Checked against full integer triangles for 37,325 cap-ten windows of at least three gaps starting above 17 and ending below 2,000,000. The primes 59351,59357,59359,59369,59377,59387,59393,59399,59407,59417,59419 give s=4 and previous row (1,3,1,1,1,1,3); the Pascal read selects positions 0,2,4,6, so their half-gap apex is 2. This example has ordinary gaps 8 and 10; the cap-eight islands do not suffice. The scan also sees s=8 with apex 2 at 39181,39191,39199,39209,39217,39227,39229,39233,39239,39241. No optimality is claimed for the bound 32 on carry width.
