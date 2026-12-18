# Short appends cannot preserve maximal fragmentation of the depth-118 tape

The [24-site admissible bank](https://github.com/eliottcassidy2000/abstract-structures/blob/c7f44c414ef75b169faa985a642c4f5509413d7c/abstract-concepts/gilbreath-depth118-irregular-launch-exact-small-window-frontier.md) survives the residue tests for four or six marks. It cannot preserve the existing minimum-mass maximal-fragmentation design. The obstruction is in the actual absolute-difference driver, not in a larger wheel.

Let G be the old rightmost half-gap. Append h positive half-gaps x₁,…,xₕ in chronological order. Write c_j for the leftmost entry at row j of the absolute-difference triangle rooted at (x₁,…,xₕ), for j=0,…,h−1. Put B=∑c_j. In the triangle rooted at (G,x₁,…,xₕ), the new left boundary is obtained from G by folding against these c_j in order. Consequently if G≥B, the driver in row h at the newly appended right edge is **G−B**: row h has a single entry, so its left and right boundaries agree. In particular, if all x_i≤L and G≥hL, it is at least G−hL, since absolute difference preserves the box [0,L]. This is an exact insertion formula for the driver. It uses the named old gap and all newly appended gaps, not the parity of either side.

The [maximal-fragmentation criterion](https://github.com/eliottcassidy2000/abstract-structures/blob/dbffca96d46bc55d30d5c72697518d86aace5d27/abstract-concepts/gilbreath-maximal-fragmentation-all-deficits-minimum-mass.md) requires every suffix deficit to be at least two. For a driver prefix reaching row h this includes b₀≥b_h+2. But b₀=xₕ≤L. Thus a necessary condition for this type of launch is
```
G ≤ (h+1)L−2.
```
Indeed, if G<hL the displayed condition holds for L≥2 (the current window); if G≥hL, combine b_h≥G−hL with b₀≤L. For L=1 the same obstruction holds whenever G≥hL; outside that regime all x_i=1 and b₀ cannot meet the deficit condition anyway.

On the old depth-118 coordinate, G=332306998946228968225951765070086145. Every candidate with four or six marks by +144 has L≤72. All are excluded as *right* append launches preserving maximal fragmentation, independently of signs chosen at the lower gates. For the winning six-mark shape in the small-window survey, offsets (30,60,72,90,102,132) yield half-gaps (15,15,6,9,6,15), with c=(15,0,9,3,3,3). The delayed giant driver is exactly G−33. The earliest six-mark placement has B=6.

This does not exclude sieve-admissible offsets, another launch direction that changes the old tape, or a weaker fragmentation target. In particular it does not imply anything about the leading prime-2 column in Gilbreath’s conjecture.
