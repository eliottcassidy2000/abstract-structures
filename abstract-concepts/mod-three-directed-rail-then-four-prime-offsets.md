# Signed mod-three high plateaux

For half-gap cap H, alternating positive heights a,b with b-a≥H/2 and 3∤a, the mod-three signed pair register has two possible cycle components and can switch between them at most once. Each cycle lifts to a true integer period-four gap word. Its four prime offsets have an alternating half-turn relation; the least odd prime not dividing the period sum gives at most (3+o(1))log H gaps per rail. Thus at most (6+o(1))log H overall for all-wheel admissible words or prime blocks starting above 8H+1. This does not handle the all-divisible case (including (15,96) at cap 153) or prove Gilbreath.

[Proof and six-state replay](https://github.com/eliottcassidy2000/math/blob/deb789cfade6e709f21ba9678205ebf66a626905/research/gilbreath-high-positive-plateau-mod3-two-rails.md)

General mechanism: mark both the phase and the reference residue. A finite-state cycle lifts to a physical return only after checking signed carry. For the translated orbit of read locations, preserve the affine relation before forgetting order; it bounds the largest blind arc. Compare the mod-three OR gate, signed Fermat–Collatz tables, and the named prime-ending flow register linked in the proof.
