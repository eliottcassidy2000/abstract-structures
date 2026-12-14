# Three quadrant tents fill the transverse quadratic octagon over the integers

Take the edge lattice of [the integral transverse quadratic calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/5518e30c6b4e4fc05b7a4988b8c9f8455545cc73/abstract-concepts/gilbreath-depth-two-transverse-quadratic-smith-defect.md) with its eighteen free coordinates. Add [Hadamard's three physical tents](https://github.com/eliottcassidy2000/math/blob/ef1b008d2972cbf63e20331d180ae52f400f15a6/research/gilbreath_physical_octagon_three_tent_minimal_rational_repair_20261214.md): in each of quadrants (+,+), (−,+), (+,−), the corresponding tent is 2 min(|u|,|v|) and is zero off that quadrant. Their jumps pass the original repaired seams; we do not alter the edge lattice.

**Exact integral result in the transverse slice and degree two.** Products alone, even with all three tents, leave Z² ⊕ Z/4 ⊕ (Z/2)^3. Adding the divided read at the prime 2 fills the entire degree-two edge lattice integrally. This eliminates the quadratic free directions and every finite-index defect in this degree; it does not prove higher integral degrees are filled.

Form the eight linear generators in order (u,v,|u|,|v|,A,tent_{++},tent_{-+},tent_{+-}). Take the 36 products of pairs i≤j. Then append the six δ₂ columns for the generators starting at |u|, skipping the first two common coordinates which have δ₂=0 on this slice. The degree-two closure argument in the preceding card applies unchanged. The following columns encode the whole computation (18 rows with the same base and jump coordinates). Exact Smith diagonal for the products is twelve 1s, three 2s, one 4; with the extra columns it is eighteen 1s.
```
1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
1 0 0 0 0 0 0 0 0 0 0 2 0 0 0 0 0 0
0 1 0 0 0 0 0 0 -1 0 0 0 0 0 0 0 0 1
1 -1 0 0 -1 -1 0 0 1 0 1 -2 0 1 0 0 0 -1
0 2 0 0 1 0 0 0 0 0 0 0 0 0 0 0 0 1
0 0 0 0 0 1 0 0 -1 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 2 0 -1 0 0 0 1
0 0 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 1 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0
0 0 1 0 0 0 0 0 0 0 0 0 0 0 0 0 2 0
0 1 -1 2 -1 0 -1 0 0 -2 1 0 -1 0 1 0 -2 0
0 0 2 -2 1 0 0 0 0 0 0 0 0 0 0 0 2 0
0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 1 0 -1 0 2 0
1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 1 0 0 0 0 0 0 1 0 0 0 -1 0 0 0 0 1
1 -1 0 0 -1 1 0 0 -1 0 -1 0 -1 1 0 0 0 -1
0 2 0 0 1 0 0 0 0 0 0 0 0 0 0 0 0 1
0 0 0 0 0 -1 0 0 1 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 2 0 -1 0 0 0 1
0 0 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 1 -1 2 -1 0 -1 0 1 2 -1 0 1 0 -1 0 0 1
0 0 2 -2 1 0 0 0 0 0 0 0 0 0 0 0 2 0
0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 -1 0 1 0 -2 0
1 -2 1 0 0 0 0 0 -2 0 0 0 2 0 0 0 0 -2
0 2 -2 2 -2 0 0 0 0 0 0 0 0 0 0 0 -2 1
0 0 0 0 0 1 -1 0 1 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 -2 -1 1 -1 0 2 1
0 0 4 -4 4 0 0 0 0 0 0 0 0 0 0 0 4 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 -2 2 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 4 0 -2 2 0 -4 0
0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0
0 1 -1 1 -1 0 0 -1 1 -1 1 -1 -1 0 0 1 -1 1
0 0 -1 1 -1 0 0 0 0 0 0 0 0 0 0 0 -1 0
0 0 0 0 0 1 -1 1 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 -1 0 1 -1 -1 3 0
```
The finite Smith assertion uses integral columns and operations, not ranks over residue fields. It is a local gluing result without an integer-height consequence for Gilbreath.
