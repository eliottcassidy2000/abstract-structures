# The even-order branch of the tournament disjointness read

[Fermat's Petersen cut–cycle read](https://github.com/eliottcassidy2000/math/blob/a22ffcddeb590264a94224df822f3f070b1b88c5/research/fermat-cubic-parity-petersen-metagraph-cut-cycle.md) gives the odd-order operator. The even branch behaves differently: the read is lossless at sizes 0 mod 4, and loses only global converse at sizes 2 mod 4. It does not erase the cut space as in the odd case.

Let n≥3, m=binom(n,2), E=F₂^m, and A the adjacency operator of the disjoint-pair graph in the pair basis. A read acts on the differences between marked tournament orientations. Let e be the all-edge vector, J its all-ones rank-one matrix, ∂ the binary incidence map from edges to vertices, s its transpose, and P=s∂. As in the earlier note A=I+J+P. Denote the cycle and cut spaces by C=ker∂ and B=im s.

## The two even cases

When n is even, ∂s(x)=(sum x)·1, so P²=0 because s(1)=0. Also P(e)=0 since ∂e=1, and JP=PJ=0 by symmetry. Thus A²=I+(m mod 2)J. The rank of P is n−2: ∂ is onto the even vertex space and the restriction of s there kills only its all-ones vector. Its rank does not decrease on ker J, since adding an odd-edge triangle adjusts total edge parity without changing ∂.

* If n≡0 mod 4, then m is even, A²=I, and A is an involution on every marked arc bit. Its nilpotent difference from I has rank n−1: im P and span(e) meet trivially since e is not a cut, and a triangle supplies the independent J image. Thus the Jordan form has n−1 binary size-two blocks, with all remaining blocks of size one at eigenvalue 1.
* If n≡2 mod 4 then m is odd. E splits as ker J⊕span(e). On ker J the map is I+P and is an involution, with n−2 size-two blocks. It kills e. Therefore the exact fiber consists of a tournament and its global converse, even before taking isomorphism classes.

For comparison, at odd order, E=C⊕B and A kills B. On C it is I+J. If n≡1 mod 4 this is invertible with one size-two block (a triangle gives nonzero J); if n≡3 mod 4 its only further kernel is span(e), and the image map acts as identity on the even-total cycle vectors. This includes the zero map at n=3 and Petersen at n=5.

The [five-name two-flip shell](https://github.com/eliottcassidy2000/math/blob/2eea7a69eea598e1ccb72e48cbaa9208ed4d3172/research/tournament-odd-even-parity-metagraph-petersen-two-flip-shell.md) gives a complementary graph-distance read. The [four-state score converse quotient](https://github.com/eliottcassidy2000/abstract-structures/blob/f3ea8e93c4e38b6992572c5b3eca41302eaea39b/research/shannon-cubic-parity-score-quotient-berggren-and-square-seams.md) instead first compresses score parity; at n=4 the disjointness read on all six arc bits is just opposite-edge exchange, so it loses none. The [Petersen marked response modes](https://github.com/eliottcassidy2000/abstract-structures/blob/f76587879fb1edec735cb3543811a2a01a73fe82/abstract-concepts/petersen-three-cut-diagonal-boundary-response.md) keep named cuts in a separate weighted real model. This binary calculation concerns marked arc data, not a canonical reconstruction from unlabeled tournament deletion cards.
