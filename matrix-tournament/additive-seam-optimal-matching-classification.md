# Every optimal 16-row additive near-lift has a parallel error matching

**Proved.** The [sharp eight-error theorem](https://github.com/eliottcassidy2000/translations/commit/61b816364d54677437356bf0fef35386ae72a99e) for additive addresses on E=F₂⁴ has a rigid equality case. Every eight-error assignment is a quotient pullback from the eight-row system, plus a homogeneous row codeword. There are exactly **15,360** such assignments with rows and covector coordinates labeled. This classifies near-lifts only; the sixteen-row chart still admits no legal lift.

## The error graph must first be a perfect matching

With eight errors, the correct-clique bound in the cited proof requires a vertex cover of the error graph of size at least seven. A vertex of degree at least three would cover three of the eight edges at once and give a cover of size at most six. Likewise two separate two-edge paths allow two such savings. With maximum degree two, a component of four or more edges admits a cover of size at most its edge count minus two (for paths or cycles). Thus the only nonmatching candidates have precisely one exceptional component: a two-edge path, a three-edge path, or a triangle, and all other edges isolated. Their counts of odd-degree vertices are respectively 14, 12 and 10. The additive degree-parity law allows only 0, 8 or 16. Therefore every minimum error graph is a perfect matching.

## The matching cannot change direction

For row covectors ell_i, adjoin a diagonal one to the binary error matrix:
```
M_ij = 1 + (ell_i+ell_j)(i+j)    for all i,j in E.
```
For a perfect matching, row i is the indicator of its matched pair. Rows from the same pair are equal; rows from different pairs differ on exactly four entries.

Choose one matched pair i,j and put v=i+j. Equality of their two rows means that k↦ell_k(v) is an affine function: expand M_ik+M_jk=0 to isolate it as a linear form in k plus a constant. Now for **any** x, the word k↦M_xk+M_(x+v)k is affine by the same expansion. A nonzero affine binary function on 16 points has weight eight or sixteen, never four. Hence x and x+v cannot belong to different pairs; all matched pairs have the same nonzero direction v.

## Count all assignments in each class

For each v≠0 use a legal additive lift on E/<v> from the [eight-row chart](https://github.com/eliottcassidy2000/math/blob/d4a195fd7619bdd239329f824b4d3ad5084ed710/research/binary_alternating_seam_local_lifts_and_complements_20261213/README.md). Pullback gives exactly the bad pairs x,x+v. The difference of any two assignments with that same error graph obeys the homogeneous equations, so it has the form h_a(x)=ell(x)+B(a,x), with ell linear and B alternating bilinear, by the same linked torsor calculation. Its dimension is 4+C(4,2)=10. There are 15 directions and 2^10 assignments for each, giving 15,360 optima. Distinct directions are observable already in the labeled error graph; the physical coordinates of the near-lift matter.

## A local-to-global bound, superseded at 32 rows

The [subsequent exact 32-row theorem](https://github.com/eliottcassidy2000/math/commit/e86efc075bf0baf25fd99fe6b3d8b3d8bef7c111) gives 48 even without a degree constraint, and classifies every equality case. The proof below is retained as a 16-hyperplane argument, not as the current best bound. Averaging the sharp 32-row result gives 48/496 in all larger dimensions.

On E=F₂⁵ the minimum number of errors is **at least 36** (the eight-row pullback gives 48). This does not assume a degree bound on the row map. Every affine hyperplane is a 16-row chart. There are 62 such hyperplanes and each edge lies in 15 of them, so with B<=35 total errors at least 62−(15B−62·8)>=33 hyperplanes must be optimal. Each such hyperplane has a parallel error matching by the theorem above.

Let b_v be the total bad edges of nonzero direction v in E; b_v<=16. For a hyperplane to be optimal in direction v it descends to an affine hyperplane of E/<v> contained in the b_v marked cosets. If b_v<8 there are none. If 8<=b_v<16 and the unmarked cosets affinely span dimension d, there are at most 2^(4−d)−1 possibilities: a defining nonzero linear functional must be constant on the unmarked cosets, and only the opposite hyperplane can qualify. Consequently the maxima for b_v=8..11, 12..13, 14, 15, 16 are respectively 1,3,7,15,30.

* With no full direction (b_v=16), two directions of size 15 already use 30 edges and give at most 30 optimal hyperplanes. With one such direction the remaining budget 20 gives at most seven more: if another has size at least 14 it is the only other eligible direction, while otherwise there are at most two eligible directions and each gives at most three. With no size-15 direction, at most four eligible directions each give at most seven. All bounds are below 33.
* With two full directions, every hyperplane normal annihilating both is forbidden: it already contains two bad matchings. Each direction loses fourteen of its thirty candidate hyperplanes, and the spare budget is below eight, so there are at most 32 optimal hyperplanes.
* With one full direction v and any other direction w of size at least nine, each hyperplane normal annihilating both v and w rules out both its cosets for v. Indeed at most eight w-edges lie in either coset, so both contain one. Thus v gives at most sixteen optimal hyperplanes, and the other directions, with total budget at most nineteen, contribute at most fifteen. If all other directions have size at most eight, they give at most two optimal hyperplanes, and even the full thirty from v would not reach 33.

These exhaust the possibilities, so B<=35 is impossible. Averaging all affine five-flats in any higher dimension gives the lower bound 36/496 of all comparisons, i.e. ceil(9q(q−1)/248) errors for q>=32. This was an intermediate improvement over one in fifteen; use the exact 32-row theorem linked above for the stronger dimension-free lower bound.
