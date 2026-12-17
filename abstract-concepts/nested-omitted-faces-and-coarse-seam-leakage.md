# Nested omitted faces separate local refresh from inherited transport

**Carrier:** a surface mesh refined by subdividing each face, with binary edge circulations; in the projective example the orientation character is the global bit. **Mark:** omit one child face from the fresh boundary basis, and follow that named child at each depth.

**Move:** split the fine face coefficients into one constant per parent and deviations vanishing on the marked child. In the edge space this yields a direct sum of lifted coarse cycles and independent fresh face boundaries. Two successive splits give exactly the direct split marked by the terminal descendant. The shape alone does not select the complement.

**Failure test:** in the dual, a parity that survives fresh-scale-only randomization can have endpoints on the marked faces. A dual path between marked faces in adjacent parents reads their coarse seam. On the dyadic icosahedral projective mesh with central marks, the first coarse information needs exactly 2 floor(2f/3)+1 individual edges at frequency f, including adaptive access. This is not the topological distance for reading the global bit after *full* refresh.

**Transfer rule:** keep the boundary map, not only the cell counts or equality of Betti numbers. Replacing the omitted mark changes the noise complement and can change which coarse words are exposed, even when the quotient dimension is unaffected.

[Proof, exact threshold, and reproducible mesh](https://github.com/eliottcassidy2000/math/blob/c25bee9cc1b7f0c8b628e3abb87d1ea7ea9abee6/research/golden-geodesic-dyadic-refresh-and-sharp-coarse-leakage.md).
