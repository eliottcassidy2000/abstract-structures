# Two breaks: cancel the middle, then color the possible endpoints

**Shared move.** A pair of adjacent marked edges has two exposed outer ends under incidence parity. A common middle cancels. A pair of disjoint marked edges has four exposed ends.

**Distance-three test.** After all vertex-star parities, one wrong report is correctable for zero versus two marks iff fixed supplemental cut signatures distinguish every pair of possible outer ends. These pairs are edges of the common-neighbor graph. In a triangle-free diameter-two graph the palette consists of matched edges and unmatched singleton vertices.

**Geometric change.** A pentagon needs three colors (two extra bits). Petersen, from the antipodal quotient of the dodecahedron, needs five (three bits). Both need only one additional adaptive cut: on a singleton star report at v, the possible hidden end cannot be adjacent to v, and the fault is already spent. Cut across v plus any neighbor. [Proof and scope](https://github.com/eliottcassidy2000/math/blob/3c93901903d0352656f87677585f674bdd05b78c/research/moore-cycle-to-petersen-one-fault-cut-checks.md).

**Physical boundary.** This relies on independently available pooled cut reads. Computing their XOR from individual merger-band bits is not a cheaper physical query. See [local edits versus reads](../../concepts/local-update-global-read/README.md) and the [physical Collatz budget](https://github.com/eliottcassidy2000/math/blob/e3346d3d4650a495406b4431989df251f8d3fea3/research/collatz-hidden-scale-adaptive-one-bit-error-exact-budget.md).
