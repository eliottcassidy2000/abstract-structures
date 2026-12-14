# Complement a wide guard; concentrate slack at one vertex

**Carrier:** Every row omits one vertex; every guard omits two. Complementation turns the containment incidence into the unsigned vertex-edge incidence of a complete labelled graph. The costs become products of reciprocal slot weights times one global product.

**Move:** Push every excess degree to the cheapest endpoint. After taking out that vertex, edge cover becomes degree-at-most-one matching with a mass ceiling, and the prices are products of shifted reciprocals minus a fixed charge per edge. Reverse matching and the odd middle triangle still work on the sorted shifted prefixes. Add the forced star edges to invert the reduction. Saturating every used vertex after the original hypergraph projectivization is not equivalent.

**Boundary:** For prime reciprocals of 2,3,5,7,11 the optimum triple bank costs 51 in product units; the best smaller saturated prefix costs 52, and the full saturated prefix costs 115/2. The right invariant is the complement pair, not guard width by itself. A three-vertex complement is a hypergraph, where moving surplus to one vertex need not preserve the requisite incidences. This does not solve Erdős #25.

[Proof and 737 exact cover checks](https://github.com/eliottcassidy2000/math/commit/dc524a61b97396459e3b4ebdb805ed42610e9b08).