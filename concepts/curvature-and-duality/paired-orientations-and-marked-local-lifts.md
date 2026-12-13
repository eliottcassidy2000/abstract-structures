# Paired orientations and marked local lifts

Use this card **before** choosing a quotient. Ask separately what its
states are, which moves are allowed on them, and which marked slot
still carries a lift. Equal state counts are not a dictionary.

| Case | State chart | Extra transport or mark |
|---|---|---|
| Dodecahedron | Antipodal vertex pairs are duads on five cubes; edges give the Petersen fifteen | Physical faces pick one of two parity classes, exchanged by an odd relabeling |
| Geometric elliptic 5-torsion | Fifteen unordered line pairs, split by their Klein-four stabilizers | Projective action is in S5; a 15-clock is extra motion, not an element of S5 |
| Selfridge’s cover | Binary parity, binary mod-four cut, two ternary levels | Product of row and leaf orientation signs separates the two dihedral orbits |
| Simplex dimensions 2·3^j | Zero/unit residue classes, and nine mod-27 witnesses for the two-unit sums | Mark one input with derivative of valuation one; a coefficientwise congruence preserves it at every larger j |

**Proofs on math/main:** [Petersen and torsion](https://github.com/eliottcassidy2000/math/commit/19c7041ea75667908807204124a516ee5d5129ab), [Selfridge trie](https://github.com/eliottcassidy2000/math/commit/a68e8999e6006b3e97eb620cffd91d74a8987146), [uniform simplex lift](https://github.com/eliottcassidy2000/math/commit/08c95688e4aea9084fce3863bb7270fc9286bf63).

**Use this atlas with three other kinds of witness:**
- [Neményi seam](https://github.com/eliottcassidy2000/math/blob/4bc940cf989e677dad6a0f71942af9b70dc98052/05-knowledge/results/nemenyi_seam_64_tilings_cubic_4_in_27_catalan_20261212.md):
  a change of involution can keep all vertices but change what an
  unmarked observer can recover. Test seam motion, not just the count.
- [Ogg prime layers and cubic branch ports](https://github.com/eliottcassidy2000/math/blob/4bc940cf989e677dad6a0f71942af9b70dc98052/05-knowledge/results/cubic_ogg_cycle_ports_20261130/OGG.md):
  group-order prime layers 6,5,4 label an arithmetic square-sum tree.
  A tree has no monodromy until the chord generators are specified.
  Do not conflate those prime labels with geometric torsion line pairs.
- [Smooth dimension and simplex ledgers](https://github.com/eliottcassidy2000/math/blob/4bc940cf989e677dad6a0f71942af9b70dc98052/05-knowledge/results/simplex_spc_cover_ledgers_20261208/README.md):
  the rank ledger and the cone-angle ledger can agree on reciprocal
  budget while giving different arithmetic gaps. Local simplex
  surjectivity is not a solution to Pollock.

See nearby [Petersen seam repair](petersen-global-seam-repair.md) and
[ternary fiber circuits](../../abstract-concepts/petersen-fiber-circuits-and-ternary-lifts.md).

**Sharp follow-through.** [Five seams repair one chiral atlas plus all triangles](https://github.com/eliottcassidy2000/math/commit/8f9dda247b99686fd0e75311041ef461e65ba24d), with the unique bad pentagon forced into the other atlas. [Six bits are necessary for an equivariant Selfridge check](https://github.com/eliottcassidy2000/math/commit/24013560c285da73a99df23ba82991fbbbf2b8ac): the required detector is a primitive ninth-root representation. Both cases keep the same states and change the requirement on transport.
