# The marked Neményi pentagon needs two carry digits when its outputs are added

The [one-field Neményi experiment](https://github.com/eliottcassidy2000/math/blob/ee6d2cc979d4016d3411d22dfeccd0cf547a57c1/05-knowledge/results/nemenyi_mac_lane_conductor_pentagon_20261209/README.md) supplies two readings of the same Airy field: affine pressure along y=1 and a normalized angular deviator on the unit circle. The prescribed angle step 2π/5 has α=2cos(2π/5)=(√5−1)/2. Keep the two sample paths named, but send only the sum of their scalar outputs at each tick. This is a new observation protocol, not a physical assertion that both samples are taken at the same point.

The precise readout model extends linearly: h_j=a+bj+g_j, where g_(j+2)=αg_(j+1)−g_j. Put O=Z_5[π], π²=5, α=(π−1)/2, and δ=α−2, a uniformizer times a unit. Use the marked state (a,b,g_0,g_1) in O⁴ and the joint transport A(2)⊕A(α) in adjacent-sample coordinates.

**Sharp recovery theorem.** Four consecutive summed outputs have Smith factors 1,1,δ,δ. Taking any number of further summed outputs, at any positive or negative times, cannot improve these factors. Modulo π^s this reader therefore identifies precisely a two-dimensional first-digit ambiguity (25 state lifts for every legal output, for s≥1). Two further scalar marks are necessary and sufficient to read the full state at the same precision. One may choose g_0,g_1; alternatively one more digit on each of two consecutive second differences is sufficient without adding new output channels.

**Proof.** The exact read is
```
h_(j+2)−2h_(j+1)+h_j = δ g_(j+1).
```
From h_0,h_1,h_2,h_3 pass integrally to h_0,h_1 and their two consecutive second differences. In the latent state use the unimodular coordinates (h_0,h_1,g_1,g_2): the last two change coordinates from (g_0,g_1) with determinant one, and the first two recover (a,b) after subtraction. In those charts the read is diagonal with the stated entries. Every other h_j is an integral combination of the same first four: the product recurrence (E−1)²(E²−αE+1) annihilates the mixed stream, is monic and has unit constant. Thus no longer history can improve the Smith read. There are two independent missing digits at the ramified prime above 5; neither is the choice of the φ branch. The two scalar marks necessity follows already from rank two modulo π.

**The pentagon closure is a different read.** Group five steps into four blocks of lengths 1,1,1,2. Every Mac Lane associator transports the same flat record on the four-dimensional marked state, keeping every named interface through either bracketing route; this is exactly the comparison rule of the source, now for the mixed stream. But the five-step scalar return h_(j+5)−h_j=5b has two uniformizer digits of suppression. Across all summed outputs the two second differences lose only one digit each. Thus waiting for the pentagon return is strictly worse for recovering a pressure slope than taking local differences *and dividing before reducing*. No rebracketing, nor observing a second complete lap, repairs the masked directions at unchanged precision.

The arithmetic is literal: over the reals δ≠0 so recovery is exact; the modulus enters only in the integral comparison. This tests what the old Neményi pressure/deviator marks must retain, and does not assert any new general existence theorem for isothermal stress nets or an absolute shtuka.
