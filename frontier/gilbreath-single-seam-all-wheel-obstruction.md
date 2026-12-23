# A single broken wrap rail defeats every fixed Gilbreath wheel

This is a standalone statement about consecutive-prime gap models, not a new instance of Gilbreath. It complements [Cauchy's finite cap-14/17 horizons](https://github.com/eliottcassidy2000/math/commit/96ddcb5bdb9504729eae82548a6b699f82b97070). For every finite odd prime wheel containing 3, there is a fixed cap whose marked gap language survives that wheel at every depth. For this witness family, the *all-prime-admissible* cutoff still has an exact arithmetic formula.

## Construction and marked apex

Let L≥6 be divisible by 3, put M=L−1, and take R≥2 alternating half-gaps from {1,M}, ending in M. Append one half-gap M−1. The R first differences consist of R−1 copies of M−1 followed by a single 1. One more differencing produces all zeros except the final entry M−2. By induction this nonzero entry survives at the right edge until the apex. Thus the depth-R apex is exactly M−2, and the word satisfies the C_M grammar.

Measure prime positions in half-gap units and put zero just before the appended step. The positions in the alternating part, read backward, are −jL for i=2j≤R and 1−(j+1)L for i=2j+1≤R; the additional point is L−2. For any odd p|L these positions occupy at most {0,1,−2}; at p=3 the last two residues coincide. Therefore if W is the product of the wheel primes, L=W works for R arbitrarily large (use L=6 when W=3). Conversely, if an odd wheel prime does not divide L, the even-index backward positions alone cover every residue by depth 2p−2. So W|L is necessary and sufficient for unlimited depth in this family. The parity class of the physical prime positions is already common, so p=2 never obstructs it.

## Exact local retirement time

For an odd prime p∤L let a in {1,…,p−1} be L inverse modulo p. After scaling the positions by a, the step at which a residue v first appears among the backward positions is min(2[−v]_p, 2[a−1−v]_p+1), where brackets give the least nonnegative residue. The appended point already supplies v=1−2a. Consequently the first depth at which p rules out the word is exactly

    rho_p(L) = max( 2(p−a) − 2 · 1[3a ≡ 1 (mod p)],  2a−3 ).

Proof: substitute j=[−v]_p, excluding j=[2a−1]_p. Before the wrap in j+a−1, the minimum is 2j, increasing up to j=p−a. After the wrap it is 2(j+a−1−p)+1, increasing up to j=p−1. The excluded j removes the first maximum precisely when 3a≡1; it never removes the second maximum. When a=1 the second interval is empty and its formal contribution −1 is harmless.

The first all-prime obstruction is min over odd p∤L of rho_p(L); at and above that depth the word is not admissible, and below it the word is admissible. This minimum is effectively finite: p can only obstruct a given depth R if p≤R+2. For instance, taking L the odd primorial through 5, 7, 11, 13, 17, 19 or 23 gives last admissible depth 11, 17, 13, 22, 30, 30, 38, respectively. In the third case p=13 stops it earlier than merely increasing the wheel size would suggest; in the last case the winning prime is 31, not the first omitted prime 29. These are exact for the named family, not global maxima or realized consecutive-prime windows. Since any prime at most P divides the odd primorial through P, there are all-prime-admissible examples at unbounded depths as caps increase.

Independent direct residue-set enumeration checked the local identity for all 1,134 pairs (p,a) with 3≤p≤101. To replay: start the set at {1−2a} modulo p, add −j at time 2j or a−1−j at time 2j+1, and assert that the first time its size reaches p equals rho_p(L).

## Removing the starting-prime cutoff in the small-cap census

A separate implication of the all-prime word census is that the large wheel-bound starting cutoffs are unnecessary. If the longest admissible C_M word has B gaps, a physical C_M word starting above B+2 cannot have B+1 gaps: that prefix would have B+2 prime positions, all greater than any prime that could obstruct their admissibility. Shorter physical words with such starts are admissible by the same observation. Check the finite starts 3<p≤B+2 directly. For cap M=5,8,11,14,17 the input values B=31,36,68,102,91 come from [Cauchy's first census](https://github.com/eliottcassidy2000/math/commit/ff1e7bb64944db039e5f201c14e8491a9f95ba68) and the cap-14/17 census. The direct scan finds at most seven gaps in any C_M word with those early starts, and no depth ≥2 with apex M−2. Therefore the cap-specific ceilings ≤M−3 at depths ≥31,34,65,102,88 respectively hold for *every* start above 3. This uses no assumption on prime distribution or adjacency. To audit the early scan, generate the primes through 15,002 by trial division. At each eligible starting prime continue while there is a next gap at most 2M and successive half-gaps differ by either 1 or M−1; apply ordinary absolute differences to each prefix of length at least three. Every early scan breaks well within this prime list.

## Archive links

- [July dressed-pentagon Pisano clock](https://github.com/eliottcassidy2000/math/commit/0c22e280cd34ff294301a020c5498273836a094c): the local periods split by CRT; here whether the clock moves at all is the divisibility test p|L.
- [March metagraph-to-Eulerian fundamental-cycle dictionary](https://github.com/eliottcassidy2000/math/commit/a4440d59e2cfc9d1a1c727dfb6624934a879f267): keep the named non-tree mark, not just the underlying circle. One final ordinary edge switches the otherwise constant wrap row into a persistent nonzero boundary.
- [Diameter-twelve Petersen marked-path queries](https://github.com/eliottcassidy2000/math/commit/ffb363dbab64a686527d582c8dc3cbdb640638a2): the named terminal read distinguishes identical unmarked lengths. Here it has a measurable cost: it removes one residue from the maximization, sometimes advancing extinction by exactly two steps.
