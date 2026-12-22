# Carry interface width and planar crossings

**Exact in the weighted balance relaxation.** [Width theorem](https://github.com/eliottcassidy2000/math/commit/52e065c660c36e021afd2844a0c4812b041d0fc0), [planar refinement](https://github.com/eliottcassidy2000/math/commit/a3c4953523b6f602aeaa96eed0adb7df4b5ce2e7). Extends [carry quotient](carry-component-charge-quotient.md).

- Width two: enumerate genuine regional lifts by flow, compile forbidden pairs to 2-SAT, even on cyclic region incidence graphs.
- Width three: NP-complete for every radix b>=2 at degree b+1; a split/merge buffer forces one bit on b low-scale routes and isolates all ordinary region sites. The ternary local constraint is x=y+z over Boolean bits.
- For b>=3, unequal-scale wires cross through a degree-four vertex with UΔx+VΔy=0, forcing each Δ separately zero. At equal scales split one wire to b smaller strands, cross, merge. Planar and bipartite hardness survives with width three, polynomial weights and a single feedback edge.
- This supplies the exact distinction between geometric crossing and shared information; it does not settle the planar cubic dyadic case or actual tournament J realizability.
- Cross-links: [rooted size change](../rooted-size-change/README.md), [period-vs-cokernel](../period-vs-cokernel/README.md), [Golay affine centroids](../golay-affine-centroids/README.md).
