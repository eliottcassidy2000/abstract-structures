# The dyadic norm obstruction vanishes at the next quaternion rung

[Hadamard's dyadic Latin comparison](https://github.com/eliottcassidy2000/math/blob/4cd5de9fce4c2211587a128fd1680ad3afd2f7d8/research/latin-tournament-dyadic-dihedral-quaternion-port-vs-lattice-rank.md) separates the dihedral and generalized quaternion groups by permutation ports and global rational rank. At order eight the quaternion primitive frame is obstructed both at 2 and over the reals. Those obstructions have different behavior under refinement: **from Q16 onward the marked primitive quaternion frame exists integrally at every finite prime, but never in one global rational frame.**

Use m=2^s, s≥2, a of order m and conjugation b a b⁻¹=a⁻¹. Let b²=a^(m/2). Put O=Z[ζ_m] and write bar for inversion of ζ_m. In the primitive scalar frame a(x)=ζ_m x, any b covering bar is b(x)=c bar(x), and the gluing equation is c bar(c)=−1. A unit c gives an integral frame on O⊗Z_p.

**At 2:** for m≥8, i=ζ_m^(m/4), and √2=ζ_8+ζ_8⁻¹ lies in the fixed ring. Choose α∈Z₂ with α²=−13/3, possible because −13/3≡1 mod 8 (odd squares in Z₂ are exactly the units congruent to 1 mod 8). An explicit coefficient is

    c = (1−i√2)(α+2i).
    c bar(c) = (1+2)(α²+4) = −1.

This is a unit in O⊗Z₂, since its inverse is −bar(c). The representation is faithful: its central involution a^(m/2) is −I, and every nontrivial normal subgroup contains that involution. Indeed, a nontrivial subgroup of the rotations contains it, and an element outside the rotations squares to it. The degree φ(m) is necessary over Q₂ because Φ_m(X)=X^(m/2)+1 becomes Eisenstein after X↦X+1, and faithfulness forces a primitive eigenvalue. For m=4 the old obstruction is precisely x²+y²=−1 in Q₂; clearing a negative minimal valuation would give a primitive sum of two squares equal to zero mod 4, while with integral coordinates the target is 3 mod 4. Thus the dyadic rank is 4 at Q8 and φ(m) at all higher rungs (the rank-four Q8 model uses two Gaussian lines).

**At odd primes:** Φ_m is separable mod p. The integral algebra O⊗Z_p is a product of unramified integer rings, on which bar either swaps two factors or is a nontrivial involution of one factor (a primitive root cannot equal its inverse). In a swapped pair use the coefficients (1,−1). In a stable factor the residue norm is onto, so choose a unit with residue norm −1. For its lift u, the fixed unit −1/(u bar(u)) is 1 mod p; take its square root in the fixed ring by Hensel and multiply u by that root. This keeps the full marked rank φ(m); it makes no claim that this full rank is minimal at an odd place.

**Globally:** any rational primitive block of dimension φ(m) is one cyclotomic line. Under every complex embedding c bar(c) is |c|², so no such frame exists. Two lines work integrally via b(x,y)=(-bar(y),bar(x)), as in the original comparison. Thus at m≥8 no finite-place test of existence on this full primitive lattice can distinguish the quaternion return from the dihedral one. The archimedean sign can. This is not a claim that real representations of the full group have minimum rank 2φ(m); that is the rational rank.

## Archive dictionary

- [Marked Neményi return](https://github.com/eliottcassidy2000/abstract-structures/blob/139179747c2dc6505f6d7b5de8d77ad579f72153/research/) and the archived [Mac Lane conductor/pentagon notes](https://github.com/eliottcassidy2000/math/blob/4cd5de9fce4c2211587a128fd1680ad3afd2f7d8/05-knowledge/results/nemenyi_mac_lane_conductor_pentagon_20261209/README.md): the pentagon rebrackets numbers in already composable transport, but does not solve the norm equation for a common frame.
- [Marked Hurwitz crossing](https://github.com/eliottcassidy2000/abstract-structures/blob/f87fa7147d57e55438bf08c863e5f1fedcbbbef8/research/): mark the returning operator, not just its additive output. Here the mixed read is the square of a semilinear operator. The two Latin tournaments still agree in their additive Smith data as in the source above; changing the comparison prime does not restore an omitted real norm test.

This is an explicit local/global obstruction for a candidate comparison register, not a proof about geometric shtukas.
