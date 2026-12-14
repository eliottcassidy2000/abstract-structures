# A rank-one target forces every edge of one star

The [edge-probe theorem](https://github.com/eliottcassidy2000/math/commit/0ab889c7b23a827e89d4ec445a49d427dcac4985) gives full fixed-bank cost but at most g−1 target-conditioned edge bits. There is a sharp geometric witness to the latter claim for **every** irreducible binary symmetric anchor in **every** rank g≥2, not just dimension five.

Use the [finite ambiguity formula](https://github.com/eliottcassidy2000/abstract-structures/commit/d5c88e8d8ed3c04eb34b4099f6a8f69583d27a92) with one coordinate whose reduction is Q=e_i e_i^T for a labeled coordinate i. Write F=F_2[D] and B∈F. The error is

    [B,Q] = (B e_i)e_i^T + e_i(B e_i)^T.

It has no nonzero entries except on edges incident to i, and those entries are exactly the coordinates of B e_i away from i. The evaluation map B ↦ B e_i is a linear isomorphism from F to the whole binary vertex space: it is injective because every nonzero field multiplier is invertible, and the dimensions agree. After discarding i, the visible error space is therefore exactly the full binary space on the g−1 edges of the star. Every one of those edges is mandatory, even for adaptive single-edge strategies: an unqueried star edge can be altered alone. The star is the unique minimum resolving edge set for this target.

In K5 this gives five extreme targets, one forcing each four-edge star. The union of the stars is all ten edges, so these five explicit targets alone certify the universal fixed-bank lower bound without needing full commutator surjectivity. The proof also isolates a literal three-way dictionary: one chosen root, its tournament star, and the quotient F/F_2 giving the g−1 phase bits. It is about the dyadic linked comparison, not Hamilton-path counts for the resulting orientations.
