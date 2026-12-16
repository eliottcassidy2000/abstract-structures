# Unread faces as a ground vertex

A physical edge fault toggles its two endpoint face reports in the dual. Omitting a face is therefore not the same as independently erasing one vote: all omitted vertices become one ground vertex for projected boundaries. The ambiguity cost for two proposed endpoints is the shortest path in the contracted dual. This also gives the exact minimum cost of a prescribed visible even syndrome by a minimum T-join (include ground in the terminal set when required by parity).

**Preserves:** whether a fault is shared, the actual incidence relation, and the minimum number of distinct faulty edges producing a projected signature. **Loses:** physical paths inside the contracted ground set and any metadata naming which unobserved face was touched.

For antipodal distance D in a dual satisfying complementary distances, the worst pair has projected distance D minus the diameter of the omitted set. Compare 3 (dodecahedron faces' dual) and 5 (icosahedron faces' dual): one and two shared faults, respectively, remain correctable. Exact icosahedron costs: 19 fixed, 16 adaptive. For multiple bands the fixed cost adds; the single-band adaptive policy does not automatically tensor.

**Falsification test for table transport:** Before transferring a bound, give an actual family of table-product faults whose report signatures are the dual edge-boundaries. Check both that no smaller extra signature enters and that the required shortest paths are realizable with distinct physical faults. A pooled XOR written down after separate reads is not a literal cell.

[Proof, source comparison, and replay](https://github.com/eliottcassidy2000/math/blob/fa06f8b103419757595427128676e35a21ca697d/research/heraclitus_icosahedron_face_two_shared_faults_exact_budget.md)
