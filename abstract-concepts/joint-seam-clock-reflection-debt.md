# Separate seam clocks can force a joint debt

**Carrier.** Odd-to-odd signed Collatz hops whose endpoint table labels share mod 5 or mod 9.

**Move.** Preserve the mod-5 label across the intervening mod-9 run. A minimal marked hop rotates that label by 3. Increasing its halving depth by six replaces the rotation with a reflection. The marked connector into the run has its own clock mod 6; calling every connector a free reset loses information.

**Exact consequence.** With one unmarked connector between a mod-5 hop and an r-hop mod-9 run returning to a mod-5 hop, the minimum has a six-halving penalty unless r=2 mod 5. The penalty can be charged on disjoint interiors. Both rails realize every finite minimal template by a dyadic cylinder and the CRT. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/6ffe44a4aac2ca28f1ee8135e1c18814018a0aa8/research/collatz-mod-five-nine-joint-seam-clock.md). This is not an orbit recurrence proof.
