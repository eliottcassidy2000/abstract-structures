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
