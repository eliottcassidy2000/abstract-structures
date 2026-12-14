# Two free edges and marked link paths

Start from the [book-page budget dictionary](book-page-budgets-to-clique-transversals.md) and [the one-free-edge endpoint argument](https://github.com/eliottcassidy2000/math/commit/da9a39a1beed0b86eab3d639ba94b022793440b8). With two edges in no triangle, an aggregate budget can leave a path in a maximum-degree link. Keep the endpoints marked instead of ruling out the path locally.

In the [two-edge proof](https://github.com/eliottcassidy2000/math/commit/a511ca198716e137223b9290c311b2ac201cff05), the path must be P₄ or P₅. If the free edges are disjoint, both marks are its endpoints, and neither maximum-degree site in the link can see both. If they share one endpoint, the mark is a path leaf, so at most one maximum-degree site in the link can see it. An ordinary exterior witness would need too many incidences into precisely those scarce sites or into degree-deficient sites. This removes the path globally.

The result gives a safe (d+1)-set for d≥8 and n≥floor(d²/2), with no restriction on the placement of the two free edges. At d=9,n=40 it gives a safe ten-set. It does not settle unrestricted Erdős #151.
