# The tetrahedral XOR seam: Rule 90 overlap and the tournament mark it erases

The [depth-127 overlap card](https://github.com/eliottcassidy2000/abstract-structures/blob/86f02ff6bea3081dfc0c84c479afc41d96c2a01b/abstract-concepts/collatz-27-rule-90-overlap-depth-127-extreme-marks.md) computes the XOR of overlapping Pascal cones and separates it from signed integer transport. Here is the exact four-vertex microcosm and its effect on the four-node tiling counts. The standard switching terminology and oriented two-graph connection are from [Babai–Cameron](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v7i1r38).

## 1. A tetrahedron is the local XOR gate with a visible spare bit

Fix a marked baseline orientation of K4. Label each edge by the bit indicating whether the tournament reverses it relative to baseline. Put f_ijk=e_ij⊕e_ik⊕e_jk on its triangular face (this is not the indicator that the triangle is directed cyclic). Then
```
f_012 ⊕ f_013 = e_02 ⊕ e_12 ⊕ e_03 ⊕ e_13 = f_023 ⊕ f_123.
```
Each shared diagonal cancels. Thus both pairs triangulate the same XOR boundary. An input pair u,v gives output u⊕v but leaves one choice of face split, (0,u⊕v) or (1,1⊕u⊕v). If u⊕v=1 an unmarked swap of the two output face coordinates interchanges the two choices, so the seam relation alone does not prefer a split. Every even four-face word occurs. The map has kernel of dimension three: the edge differences that equal x_i⊕x_j, precisely the vertex switches up to global complement. Hence every face word has eight labelled tournament lifts.

For the half-gap parity tape b, let A_d(i)=(1+S)^d b_i, with S the site shift (Rule 90 in moving coordinates). Use u=A_d(i), v=A_d(i+1). The seam is the exact recurrence A_(d+1)(i)=u⊕v. A common hinge with one page per site models all local seams; it is not necessary to identify every board globally without marks. At d=2^m−1 adjacent Pascal cones use 2^m input cells each, sharing 2^m−1. Their common interior cancels and the seam output becomes b_i⊕b_(i+2^m), since (1+S)^(2^m)=1+S^(2^m). For m=7 this is the 127-cell overlap. The 64 boards, eight labelled face words, and two XOR outputs are different observations.

## 2. Exact tiling loss and cheapest arrow repair

Root the labelled board at vertex 0. In each switching class there is exactly one board with 0 beating all three other vertices. Write a,b,c for the three switch bits on vertices 1,2,3 relative to that representative. Up to permuting those vertices there are two cases.

- The normalized triple is transitive (six labelled face words). With order 1>2>3, the eight boards split four transitive and four strongly connected: tiling counts 1 versus 5. In order abc=000,100,010,110,001,101,011,111, the strong indicator is **01110100**, equivalently a⊕b⊕b(a⊕c). Read root edge b first. If b=0, read a; if b=1, read c and complement it. No two fixed edge reads suffice: any two linear reads on the three switch bits have a common nonzero kernel direction, while the displayed Boolean function has no nonzero translation period. To check the last fact, its quadratic polar radical is span(1,0,1), and translation by that vector flips the function. Thus exactly two adaptive or three fixed arrow reads are needed.
- The normalized triple is cyclic (two labelled face words). The boards split four cycle-plus-source and four cycle-plus-sink: both have tiling count 1, but the orientation types differ. The source indicator is 1⊕a⊕b⊕c. A physical edge reads one switch bit or the sum of two (up to known constant). No single edge reads all three. One root edge and its opposite edge do, using XOR. Thus exact type costs two fixed or adaptive arrow reads; tiling count alone needs none.

The tables follow by toggling the cuts for the eight switch assignments and reading the sorted outdegrees: (0,1,2,3) transitive, (1,1,2,2) strong, (1,1,1,3) source, (0,2,2,2) sink. The full labelled census is 24,24,8,8 respectively. This is a switching quotient of labelled boards, not the graph of Hamilton-path exchanges and not the converse-folded metagraph.

## 3. The first actual integer carry

The spare face bit can hold a comparison mark but does not determine it. If the integer parents are X,Y, write z=Y−X. Then |z|≡z+2·1[z<0]·(z mod 2) mod 4. Thus, given the parent residues mod four, XOR loses one genuinely necessary comparison bit at an opposite-parity edge and none at an equal-parity edge. For instance parents (1,2) and (5,2) have identical mod-four residues and opposite comparisons; their outputs are 1 and 3. This is an integer-tape falsifier, not a claim that either pair is an actual prime collar. Higher digits or a Gilbreath wall proof require arithmetic information beyond these tournament marks.

Three checked archive draws:
- [Five-vertex trees versus the converse-folded four-tournament board](https://github.com/eliottcassidy2000/math/blob/a3027fba2f7b1e8f0a9c45e59d78317a22b7b865/05-knowledge/results/trees5_tournaments4_erdos_sos_20261005.md) keeps a different Klein marking, the source/sink defect. The new switching quotient instead sees triangle parity while forgetting the 1-versus-5 tiling split.
- [Guy and midpoint quadruples](https://github.com/eliottcassidy2000/math/blob/e096a4aa1a7c340e454d0d020035816eea5ca4e2/01-canon/theorems/THM-900-guy-square-triangular-bothclean.md) distinguishes cyclic interleaving from additive equality. Here a marked four-cycle boundary is likewise a different observation from knowing either diagonal.
- [The old Sierpiński retention experiment](https://github.com/eliottcassidy2000/math/blob/3e430e34e8d0bc9ad6a98d582a94a4085e8a39e3/05-knowledge/results/fractal_meta_s116m.out) paired a 3/4 area fraction with a tournament frequency. The operation here is exact boundary cancellation and composes at every depth; no equality of those fractions is used.
