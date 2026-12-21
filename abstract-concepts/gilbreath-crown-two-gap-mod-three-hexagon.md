# An arithmetic third shore for the Gilbreath crown

The [eight-color torsion hexagon](https://github.com/eliottcassidy2000/math/blob/13850037acd10cebb2650523ff116d6d2eba5768/research/fermat-gilbreath-linear-three-shore-torsion.md) occurs in the [six accepted corners of the cap-six crown](https://github.com/eliottcassidy2000/math/blob/3bc3f96c0614160dbb7e9d573a030d9753653982/research/riemann-gilbreath-cap-six-full-crown-determinant-two.md), with an arithmetic third coordinate rather than an assigned edge color.

At root 271 mod 1155 the prefixes are 3263,3245,3623 and the suffixes are 453436,615436,633436. In each concatenated word number the half-gaps from 1. Let x be half-gap 3 modulo 3 and y be half-gap 6 modulo 3. Their respective shore values are (0,1,2) and (2,1,0). Define z=x−y mod 3. The candidate table is

```
  1 2 0
  2 0 1
  0 1 2
```

Exactly the six nonzero entries emit the identical fourth-row word 111111, with half-span 39 and the same terminal state. Thus the observed alternatives have labels (x,y,z) with z=x−y in {1,2}. No pair of the three coordinates is repeated. The 1 and 2 entries alternate around the bipartite hexagon.

## Integral and arithmetic distinctions

Use one generator u_x, v_y and w_z per color and impose u_x+v_y+w_z=0 for each of the six triples. Subtract the two equations for a fixed x. This makes the cyclic consecutive differences of v equal to w_2−w_1 (up to one global sign). Eliminating the three u's and two v's leaves exactly one relation, 3(w_2−w_1)=0, together with two free generators. The torsion is therefore cyclic of order three. The plain two-shore incidence already had determinant two; it is not the presentation just computed.

The modular reduction is essential to this particular two-gap construction. Over the integers an additive read f(x)+g(y) has the same sum on the two alternating matchings, since both use each vertex once. It cannot be constant with different values on the two matchings. Modulo 3 the same calculation only requires three times their difference to vanish. The literal raw signed read is half-gap 3 minus half-gap 6.

[Littlewood's single-parameter 99-form certificate](https://github.com/eliottcassidy2000/math/blob/f93766a878982b3de7ef72c0b3a600a8571c3e87/research/littlewood-gilbreath-crown-admissible-99-tuple-shore-guards.md) uses exactly these nine corners, forces every skipped odd point composite, and proves that the retained forms are jointly admissible. No additional guard is needed for this third label: it is invariant under translating a tape. Under Dickson all six alternatives therefore occur together at different roots of one progression parameter; no prime occurrence is asserted. This realizes the three-shore relation on the six named alternatives, not on every tape in the full wheel fiber.
