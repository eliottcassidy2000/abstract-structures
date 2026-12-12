# Polar kernels pack translations of a marked gap

**Objects.** A gap e with nonsingular difference w in a quadratic affine graph, and a translation subgroup H that preserves eligibility. The orbit copies are potential insertions, with conflicts defined by a common endpoint or at least three old cross adjacencies.

**Move.** Translate e within a coset of ker B(−,w) in H, where B is the polar form. Within a coset, singular differences contribute just the two parallel cross edges and nonsingular differences contribute at most the two diagonal cross edges. Thus no old edge is doubly charged.

**Exact test over F₃.** If there is any conflict direction h in the full orbit, every affine line parallel to h is a three-clique in the conflict graph. The upper bound per orbit then matches the polar-kernel construction. If there is no conflict, the whole orbit works. In the [81-point polar cover](https://github.com/eliottcassidy2000/math/blob/eb26f0cc51159f0384a13ddd012520decf391e02/05-knowledge/results/erdos600-translation-orbit-isotropic-gap-packing.md) this gives either three or nine compatible translates from a two-plane, with a restricted escape replay forcing the nine case on anisotropic planes.

**Limitation.** This does not manufacture the starting eligible edge or prove that an optimum using several orbits is no larger. It handles added edges with old witnesses; it is not a budget for zero-old-witness additions.
