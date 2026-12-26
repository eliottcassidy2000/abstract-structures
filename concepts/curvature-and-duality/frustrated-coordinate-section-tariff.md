# Pair-stabilizer reversal and the cubical section tariff

**Exact theorem**, [proof](https://github.com/eliottcassidy2000/math/commit/a1ed52ead5be349b6b749de017a3f5ea3fc2c055).

**Operation:** For a subgroup H of S_n mark every unordered pair exchanged by its stabilizer. In the signed tournament cube every such coordinate is forced to zero at an H-fixed point. All others can be oriented equivariantly. The minimum carrier-face dimension is literally the number of marked coordinates f(H).

**Graph layer:** the graph orbifold extension splits over H precisely for f(H)≤1; the group is odd-order or the direct product of a specified transposition with an odd-order complement action. This refines the [non-split global extension](https://github.com/eliottcassidy2000/each-problem/commit/7215c403c1230ce3a040cf22adc5bfdf4a0503fa).

**Higher layer:** partition n into distinct binary powers and use independent elementary abelian regular translations on the blocks. That group forces F(n)=Σ binom(2^r,2) coordinates. Below this skeleton dimension every cell stabilizer is proper. The product of nonzero linear characters of the elementary abelian group kills cell cohomology, so a power kills the filtered equivariant cohomology; a section would inject the polynomial ring, contradiction. At powers of two this forbids a Borel section on every proper skeleton, even though π1 is already repaired at dimension two. The bound is exact for the Sylow-2 restriction at all n; arbitrary-n global sharpness is open.

**Past lenses:** [orientation/refinement retraction](https://github.com/eliottcassidy2000/math/blob/2ef336a84d496e5f1250702fa461a0099599f538/research/ramanujan-tournament-orientation-refinement-retraction-and-hypergraph-archive.md) and [golden geodesic orientation tags](https://github.com/eliottcassidy2000/math/blob/2ef336a84d496e5f1250702fa461a0099599f538/research/golden-geodesic-exact-local-inverse-symmetry-and-orientation-tags.md): the same reversal mark obstructs an edge-chain inverse and requires a cubical interior coordinate. These are distinct topological objects, not an identification with physical genus of a simple quotient or a projective surface.
