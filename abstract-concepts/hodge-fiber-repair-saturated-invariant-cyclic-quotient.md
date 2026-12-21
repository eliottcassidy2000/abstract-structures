# Fiber repair: one cyclic quotient on the full saturated tensor register

The [canonical fiber repair](https://github.com/eliottcassidy2000/math/blob/02c86e3d3ef8ea1b1aa9c99c8c2a840a2cb263e8/research/hardy-hodge-elliptic-k3-fibre-canonical-unimodular-repair.md) embeds the elliptic–elliptic transcendental lattice L into the unimodular marked lattice U_f with cyclic quotient of order h, the primitive fiber divisibility. The comparison is a lattice inclusion on the elliptic side; do not substitute the rational Chow graph to the K3 as an integral map.

For either lattice let P be its pairing span in degree twelve, write S for the sum of the named pairings, and ε for a primitive volume form. Let I be the saturation of P+Zε in the multilinear tensor lattice. Then the pullback
```
I(U_f) → I(L)
```
has quotient **Z/h**, with slot permutations acting by their sign. This is a statement on the full pairing-plus-orientation tensor lattice, not just the determinant line. At full special orthogonal Hodge group it is the integral lattice of Hodge tensors in the named degree-twelve sector.

## Odd primes do not create additional gluing

The [two-primary computation](https://github.com/eliottcassidy2000/math/blob/939b9b702e5dc7a965920ec3db094d4f860d5518/research/nemenyi-hodge-elliptic-even-fiber-shifts-the-index-two-defect.md) locates one factor of two in I/(P+Zε), in either the orientation or the pairing span depending on h. At an odd prime the rank of the reduction of the pairing on L is at least ten: its radical dimension is the generator number of the primary discriminant group modulo that prime, and this group is also the discriminant group of a rank-two Picard lattice. The reduction on U_f is nondegenerate. Over an algebraic closure in odd characteristic, choose six mutually orthogonal vectors of norm one from the nondegenerate part. Put the same vector at both ends of each edge of a designated perfect matching, using one vector per edge. This isolates that matching, proving independence of the pairing tensors in both lattices modulo every odd prime. A reflection in any of the six vectors, acting trivially on its orthogonal complement (including the radical), fixes the pairing span but negates the nonzero primitive volume reduction. So orientation is independent of the matching span there. Thus there are no additional odd factors in the saturation quotient.

## Pullback on the saturated bases

The pairing tensors pull back individually, and ε on U_f pulls back to hε on L after choosing compatible orientation signs. In U_f the extra integral generator is g=(ε−S)/2.

- **Odd h.** The elliptic lattice has the same half-orientation generator g_L. The pullback sends g to h g_L + ((h−1)/2)S. Modulo the unchanged pairing span it multiplies by h. An odd slot permutation sends g_L to −g_L−S, giving sign on the cyclic quotient.
- **Even h.** The extra integral generator on L is u=S/2 in the pairing span, while ε_L is primitive in the complementary quotient. First quotient by the image of the original pairing tensors: the remaining generators are ε_L of infinite order and u of order two. The image of g imposes (h/2)ε_L−u=0. Eliminating u leaves exactly hε_L=0. The generator ε_L transforms by sign.

This gives the named same-index comparison without claiming identity of the two integral periods. It extends the marked Prym lesson that the location of the gluing matters: the determinant line alone sees h in both cases, but the full invariant lattice changes which half-tensor accounts for the prime two.
