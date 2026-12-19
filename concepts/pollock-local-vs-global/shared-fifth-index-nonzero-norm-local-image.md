# Varying the norm clears shared-target obstructions away from 2 and 3

**Correction.** The original draft halved the quartet total. The formula and local conclusions below replace it.

This complements the [shared-index zero-norm fibers](https://github.com/eliottcassidy2000/abstract-structures/blob/011696a6e7c43062dbfad014c68a0b0074445767/concepts/pollock-local-vs-global/shared-fifth-index-joint-target-fibers.md). Use the same five shifted indices for tetrahedral and octahedral totals T,O. With registered sum h=O−4T, put f(t)=(t³−t)/6 and N=Q/4, an Eisenstein norm. The actual tetrahedral total is
`G_h(a,N) = (28a³−4a)/3 + 4aN + f(h−8a)`.
Indeed one pair at center a contributes (a³−a)/3 + ax², and the pair at center 3a contributes (27a³−3a)/3 + 3ay². The octahedral total follows from O=4T+h.

**p≥5.** The joint local image is full. Choose a mod p nonzero outside roots of G_h(a,0)−T, then solve for the unit N. Every unit is a norm modulo any p-power: in the split algebra it is a product, in the inert algebra the finite-field norm is surjective; in either case a nonsingular pair lifts. The cubic coefficient in G_h(a,0) is −76, so unless p=19 the excluded polynomial is nonzero of degree at most three, leaving a nonzero choice. At p=19 one can use any norm, even a nonunit: the algebra splits, so a unit first factor and arbitrary second factor give it. In particular unit norms need not suffice at 19 when h≡T≡0.

**p=2.** For fixed h the exact image is T≡f(h) mod 4, not merely mod 2. The baseline is divisible by 4, as is the singleton shift. Put P=(G−f(h))/4, a polynomial over the 2-adic integers. Modulo two, P≡a(N+1−h), and its derivative is 7a²−(h−8a)²+N. To lift an odd P use odd a and pick N≡h mod 2; to lift an even P use even a and pick N≡1−h. In each case the derivative is odd and the parity class lifts to every compatible target. The choices N=1,4 suffice. When only the residue of h is registered, choose a compatible lift of h before applying this assertion.

**p=3.** There is a genuine first-digit obstruction, so no unrestricted lifting at this prime is asserted here. If h≡1 mod 9, the norm N modulo 3 is in {0,1}, and G modulo 3 depends only on a mod 3 and N mod 3. Its values for a=0,1,2 are respectively {0}, {0,1}, {0,1}; thus T≡2 mod 3 is impossible at that registered h. Positive local certificates at primes p≥5 and compatible binary phases can be combined by CRT as usual, but they do not match exact integer heights.
