# Arc symmetry can preserve, rather than erase, a Frobenius obstruction

**Source and replay:** [Paley marked path charts](https://github.com/eliottcassidy2000/math/blob/482d1ce86190d2e5ef5e1fed2a5b6e7541891f26/research/paley_marked_path_frobenius_carry_and_equivariance_20261212.md). The earlier [cyclic five-vertex chart](https://github.com/eliottcassidy2000/math/blob/829c8c7982aa94dcf15d7f5025a51f7ee314356a/research/chan_pak_five_vertex_frobenius_lift_obstruction.md) exhibits the first-order mechanism.

**Typed map.** Start with a marked two-half binary orientation chart, restrict to arc variables of the tournament it encodes, and form the squarefree Hamilton path polynomial P. In the Laurent hypersurface P=0 over Z/p^r, test whether an endomorphism reducing to x↦x^p commutes with a specified arc permutation group. At the synchronized special-fiber point, the visible data are H=P(1), the first derivative orbit, and their p-adic valuations. The map forgets all other coefficients and local ideals, so its output is an obstruction, not a lift or a reconstruction.

**Invariant.** For an arc-transitive board, every arc derivative is 2H/n. If v_p(H)=1 and each derivative vanishes mod p, there is no lift mod p². With v=v_p(H)>1 and the same derivative vanishing, equivariance makes the images of the arc variables agree at the marked point modulo p^v. Homogeneous scaling cannot cancel the leading carry, so there is no equivariant lift mod p^(v+1).

**Hostile controls.** At p=3, Paley(7) has no mod-9 obstruction at either F3-rational singular torus point, yet no equivariant lift mod 81. At p=7 the same board has v_7(H)=1 but its derivatives are nonzero mod 7, so the first test does not apply. Neither case classifies nonsymmetric lifts or glues distinct places.

**Next step.** Compute the full carry class in the Jacobian quotient at bad primes, not just its value on rational points. Compare paired charts that deliberately retain the residue of the carry instead of forcing an equivariant same-chart self-map. No Schanuel assumption is required for this finite gate.
